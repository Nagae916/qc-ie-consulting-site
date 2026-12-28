"""Offline regression test: no model, network, or inference dependencies."""
import csv
import json
import tempfile
from pathlib import Path

from generate_semantic_neighbors import MODEL, REVISIONS, document_prefix, generate, prepare_chunks, preserve_pilot


class Tokenizer:
    def encode(self, text, **kwargs):
        return list(text)

    def decode(self, tokens, **kwargs):
        return "".join(tokens)

    def num_special_tokens_to_add(self, pair):
        return 2


assert MODEL == "cl-nagoya/ruri-v3-30m"
e5 = "intfloat/multilingual-e5-small"
for model, prefix in [(MODEL, "検索文書: "), (e5, "passage: "), ("other", "")]:
    assert document_prefix(model) == prefix
    chunks, offsets = prepare_chunks([{"text": "abcdef"}], Tokenizer(), len(prefix) + 5, prefix)
    assert chunks == [prefix + "abc", prefix + "def"] and offsets == [0, 2]


pilot = {key: [] for key in ("term-001", "term-010", "term-047", "term-013", "term-009")}
pilot.update({
    "term-011": ["term-010", "term-047", "term-013", "a", "b", "c"],
    "term-012": ["term-011", "term-010", "term-009", "a", "b", "c"],
    "term-098": ["term-006", "cell-production", "a", "b", "c", "d"],
    "term-006": [], "cell-production": [],
})
preserve_pilot(pilot)
assert pilot["term-098"] == ["term-001", "term-006", "cell-production", "a", "b", "c"]


def fixture_scores(docs, model_id):
    assert model_id == e5
    scores = [[0.71999] * len(docs) for _ in docs]
    first = scores[0]
    for i, row in enumerate(scores):
        row[i] = 1
        if 0 < i <= 9:
            first[i] = row[0] = 0.72 if i == 9 else 0.9
    return scores


with tempfile.TemporaryDirectory() as tmp:
    root = Path(tmp)
    for directory in ("src/data/.catalog", "data", ".next/server/pages"):
        (root / directory).mkdir(parents=True)
    docs = [dict(id=str(i), title="Test, " + str(i), href="/" + str(i), links=[]) for i in range(12)]
    docs[0]["links"].append("1")
    docs[2]["links"].append("0")
    (root / ".next/server/pages/3.html").write_text('<a href="/0">Test</a>', encoding="utf-8")
    (root / "src/data/.catalog/search-corpus.json").write_text(
        json.dumps(dict(documents=docs, digest="test")), encoding="utf-8")
    generate(root, fixture_scores, model_id=e5)
    cache = json.loads((root / "data/semantic-neighbors.json").read_text(encoding="utf-8"))
    assert cache["model"] == e5 and cache["revision"] == REVISIONS[e5]
    neighbors = cache["neighbors"]
    assert all(len(row) == 6 and key not in row for key, row in neighbors.items())
    with (root / "reports/unlinked_similar_candidates.csv").open(encoding="utf-8-sig", newline="") as f:
        pairs = list(csv.DictReader(f))
    assert [(r["id_a"], r["id_b"]) for r in pairs] == [("0", str(i)) for i in range(4, 10)]
    assert pairs[-1]["cosine"] == "0.720000"
    print("PASS: unique pairs, reverse/HTML links, top 6, threshold and CSV quoting")
