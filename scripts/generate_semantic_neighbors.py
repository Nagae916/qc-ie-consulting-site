"""Offline, optional. See docs/search.md for model preparation and update steps."""
import argparse
import csv
import json
from html.parser import HTMLParser
from numbers import Integral, Real
from pathlib import Path
from urllib.parse import unquote, urljoin

ROOT = Path(__file__).resolve().parents[1]
MODEL = "cl-nagoya/ruri-v3-30m"
REVISIONS = {
    MODEL: "24899e5de370b56d179604a007c0d727bf144504",
    "intfloat/multilingual-e5-small": "614241f622f53c4eeff9890bdc4f31cfecc418b3",
}
THRESHOLD = 0.72


def document_prefix(model_id):
    name = model_id.rstrip("/").split("/")[-1].lower()
    if name.startswith("ruri-v3-"):
        return "検索文書: "
    if name.startswith("multilingual-e5-"):
        return "passage: "
    return ""


def json_number(value):
    # Accept NumPy integer and floating scalars without truncating similarities.
    if isinstance(value, Integral):
        return int(value)
    if isinstance(value, Real):
        return float(value)
    raise TypeError(f"Unsupported JSON type: {type(value).__name__}")


class PageLinks(HTMLParser):
    """Also catch links added by React components, e.g. the equipment skill tree."""

    def __init__(self, doc, by_href):
        super().__init__()
        self.doc = doc
        self.by_href = by_href

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            href = dict(attrs).get("href")
            if href:
                target = self.by_href.get(unquote(urljoin(self.doc["href"], href)))
                if target and target not in self.doc["links"]:
                    self.doc["links"].append(target)


def prepare_chunks(documents, tokenizer, max_length, prefix):
    reserved = len(tokenizer.encode(prefix, add_special_tokens=False))
    size = min(384, max_length - tokenizer.num_special_tokens_to_add(pair=False) - reserved)
    if size < 1:
        raise ValueError("Model context too short for document prefix")
    chunks, offsets = [], [0]
    for document in documents:
        tokens = tokenizer.encode(document["text"], add_special_tokens=False, truncation=False)
        for start in range(0, len(tokens), size):
            chunks.append(prefix + tokenizer.decode(tokens[start:start + size], skip_special_tokens=True))
        offsets.append(len(chunks))
    return chunks, offsets


def embed(documents, model_id):
    import numpy as np
    from sentence_transformers import SentenceTransformer

    model = SentenceTransformer(model_id, revision=REVISIONS.get(model_id), trust_remote_code=False)
    chunks, offsets = prepare_chunks(documents, model.tokenizer, model.max_seq_length,
                                     document_prefix(model_id))
    vectors = model.encode(chunks, batch_size=8, normalize_embeddings=True,
                           convert_to_numpy=True, show_progress_bar=True)
    # Include the whole lesson rather than letting the encoder truncate long guides.
    means = np.stack([vectors[a:b].mean(axis=0) for a, b in zip(offsets, offsets[1:])])
    lengths = np.linalg.norm(means, axis=1, keepdims=True)
    if not np.isfinite(lengths).all() or (lengths == 0).any():
        raise ValueError("Invalid document embedding")
    unit = means / lengths
    return unit @ unit.T


def rank(documents, scores):
    neighbors, candidates = {}, []
    for i, source in enumerate(documents):
        row = scores[i]
        others = (j for j in range(len(documents)) if j != i)
        ordered = sorted(others, key=lambda j: (-row[j], documents[j]["id"]))
        neighbors[source["id"]] = [documents[j]["id"] for j in ordered[:6]]
        # Audit all unordered pairs, not just those in the six search neighbors.
        for j in ordered:
            similarity = float(row[j])
            if similarity < THRESHOLD:
                break
            target = documents[j]
            if j < i or target["id"] in source["links"] or source["id"] in target["links"]:
                continue
            candidates.append((similarity, source, target))
    candidates.sort(key=lambda row: -row[0])
    return neighbors, candidates


def preserve_pilot(neighbors):
    """Keep PR #32's displayed order during the observation window only."""
    for term, pinned in {
        "term-011": ["term-010", "term-047", "term-013"],
        "term-012": ["term-011", "term-010", "term-009"],
        "term-098": ["term-001", "term-006", "cell-production"],
    }.items():
        original = neighbors[term]
        if not all(target in neighbors for target in pinned):
            raise ValueError(f"Missing pilot neighbor for {term}")
        if original[:3] != pinned:
            neighbors[term] = list(dict.fromkeys(pinned + original))[:6]
            print(f"{term}: model {original} -> pilot {neighbors[term]}")


def generate(root, encoder=embed, *, model_id=MODEL, preserve_seo_pilot=False):
    corpus = json.loads((root / "src/data/.catalog/search-corpus.json").read_text(encoding="utf-8"))
    docs = corpus["documents"]
    by_href = {doc["href"]: doc["id"] for doc in docs}
    rendered = 0
    for doc in docs:
        route = doc["href"].split("#")[0].lstrip("/")
        page = root / ".next/server/pages" / (route + ".html")
        if page.exists():
            PageLinks(doc, by_href).feed(page.read_text(encoding="utf-8"))
            rendered += 1
    print(f"Supplemented catalog links with built HTML for {rendered}/{len(docs)} terms")
    neighbors, candidates = rank(docs, encoder(docs, model_id))
    if preserve_seo_pilot:
        preserve_pilot(neighbors)
    report = root / "reports/unlinked_similar_candidates.csv"
    report.parent.mkdir(exist_ok=True)
    with report.open("w", encoding="utf-8-sig", newline="") as out:
        writer = csv.writer(out)
        writer.writerow(["cosine", "id_a", "title_a", "href_a", "id_b", "title_b", "href_b"])
        for score, a, b in candidates:
            writer.writerow([f"{score:.6f}", a["id"], a["title"], a["href"],
                             b["id"], b["title"], b["href"]])
    cache = root / "data/semantic-neighbors.json"
    cache.parent.mkdir(exist_ok=True)
    data = {"model": model_id, "revision": REVISIONS.get(model_id),
            "digest": corpus["digest"], "neighbors": neighbors}
    tmp = cache.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, default=json_number,
                              allow_nan=False, indent=2) + "\n", encoding="utf-8")
    tmp.replace(cache)
    print(f"{len(neighbors)} terms, {len(candidates)} candidates. Run node scripts/build-search-index.mjs")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", default=MODEL, help="SentenceTransformer ID (default: %(default)s)")
    parser.add_argument("--preserve-seo-pilot", action="store_true", help="Keep PR #32's top three links")
    args = parser.parse_args()
    generate(ROOT, model_id=args.model, preserve_seo_pilot=args.preserve_seo_pilot)
