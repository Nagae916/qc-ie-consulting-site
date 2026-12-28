import fs from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

process.chdir(fileURLToPath(new URL("../", import.meta.url)));
const read = path => fs.readFileSync(path, "utf8");
const json = path => JSON.parse(read(path));
function save(path, value) {
  const data = JSON.stringify(value) + "\n";
  if (!fs.existsSync(path) || read(path) !== data) fs.writeFileSync(path, data);
}

// Search vocabulary only. Never substitute these strings for a published summary.
const vocabulary = json("data/search-aliases.json");
const domains = {
  "design-qa": "設計・品質保証", production: "生産・工場", logistics: "物流・SCM",
  management: "経営", "customer-service": "顧客サービス", data: "統計・データ", csr: "CSR",
};
const readings = json("src/data/glossary-readings.json");
const terms = fs.readdirSync("src/data/guides").filter(name => name.endsWith(".ts")).sort().map(name => {
  // Same JSON-only contract as validate-data.ts; don't evaluate content as code.
  const source = read("src/data/guides/" + name);
  return JSON.parse(/^export default ([\s\S]+);\s*$/.exec(source)[1]);
});
const byTitle = new Map(terms.map(t => [t.title, t.id]));
const byHref = new Map(terms.map(t => [t.href, t.id]));
const ids = new Set(terms.map(t => t.id));

function documentFor({id, title, href, summary, platform: p, body, related}) {
  const file = "content" + href.split("#")[0] + ".mdx";
  const mdx = fs.existsSync(file) ? read(file).replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "") : "";
  const prose = typeof body === "object"
    ? [...body.practicalPoints, body.dialogue.kyu, body.dialogue.ai, body.birdEyeTakeaway].join("\n")
    : body;
  const text = p ? [p.formalDefinition, p.plainSummary, ...p.dialogue.flatMap(d =>
    [d.perspective, d.cueQuestion, d.aiAnswer, ...(d.points ?? [])]), ...(p.practice ?? [])].join("\n")
    : prose || mdx.replace(/<[^>]+>/g, " ").replace(/\]\([^)]+\)/g, "]");
  if (!text.trim()) throw Error("No lesson text: " + id);
  const links = new Set(related.map(r => r.id));
  if (typeof body === "object") {
    for (const node of body.skillTree ?? []) links.add(node.id);
  }
  if (p) {
    for (const target of [...p.related.prerequisites, ...p.related.extensions]) links.add(target);
    for (const {nodes} of p.atlas ?? []) {
      for (const n of nodes) links.add(n.termId ?? byHref.get(n.href) ?? byTitle.get(n.label));
    }
    for (const route of p.skillTree?.routes ?? []) {
      for (const n of [...route.sources, ...route.targets]) links.add(typeof n === "string" ? n : n.termId);
    }
    for (const row of p.comparison ?? []) links.add(byHref.get(row[4]));
    for (const d of p.dialogue) links.add(byHref.get(d.answerLink?.href));
  }
  for (const [url] of (prose || mdx).matchAll(/\/guides\/[\w-]+\/[\w-]+(?:#[\w\p{L}-]+)?/gu)) {
    links.add(byHref.get(url));
  }
  return {id, title, href, text: [title, summary, text].join("\n").replace(/\r\n/g, "\n"),
    links: [...links].filter(target => target !== id && ids.has(target)).sort()};
}

const documents = terms.map(documentFor);
const digest = createHash("sha256").update(JSON.stringify(documents)).digest("hex");
fs.mkdirSync("src/data/.catalog", {recursive: true});
save("src/data/.catalog/search-corpus.json", {digest, documents});
const path = "data/semantic-neighbors.json";
const cache = fs.existsSync(path) ? json(path) : null;
const neighbors = cache?.digest === digest ? cache.neighbors : null;
if (cache && !neighbors) console.warn("Search corpus changed; ignoring outdated semantic neighbors.");
const pending = new Set(Object.keys(vocabulary));
const index = terms.map(({id, title, href, domainId, summary, platform, index}) => {
  const slug = href.split("/").at(-1);
  pending.delete(slug);
  const extra = vocabulary[slug] ?? [];
  if (!Array.isArray(extra) || extra.some(a => typeof a !== "string" || !a.trim())) {
    throw Error("Invalid search aliases: " + slug);
  }
  const aliases = [...new Set([...index.aliases, ...(platform?.alias ?? []), readings[id],
    platform?.reading, ...extra].filter(Boolean))];
  const semanticNeighbors = neighbors ? neighbors[id] : [];
  if (!domains[domainId] || (neighbors && (new Set(semanticNeighbors).size !== 6 ||
      semanticNeighbors.length !== 6 || semanticNeighbors.some(n => n === id || !ids.has(n))))) {
    throw Error("Invalid search data for " + id);
  }
  return {id, slug, href, title,
    english: platform?.english ?? aliases.find(a => /^[a-z][\x20-\x7e]*$/i.test(a)) ?? "",
    domain: domains[domainId], summary, aliases, semanticNeighbors};
});
if (pending.size) throw Error("Unknown search slugs: " + [...pending].join(", "));
save("public/search-index.json", index);
if (process.argv.includes("--export-remaining")) {
  const remaining = index.filter(t => !vocabulary[t.slug]?.length);
  const lines = remaining.map(({slug, title, domain, summary}, i) =>
    [i + 1, slug, title, domain, summary].join(" | "));
  fs.mkdirSync("tmp", {recursive: true});
  fs.writeFileSync("tmp/remaining_terms_for_aliases.txt", lines.join("\n") + (lines.length ? "\n" : ""));
  console.log("Search aliases:", index.length - remaining.length, "registered,", lines.length, "remaining");
}
console.log("Search:", index.length, "terms;", neighbors ? "semantic neighbors enabled" : "lexical fallback");
