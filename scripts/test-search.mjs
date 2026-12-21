import assert from "node:assert/strict";
import {existsSync, readFileSync} from "node:fs";
import {prepareSearch, searchTerms, loadSearchIndex} from "../src/lib/searchTerms.ts";

const read = path => JSON.parse(readFileSync(path, "utf8"));
const terms = read("public/search-index.json");
const source = read("src/data/.catalog/summaries.json");
assert.deepEqual(terms.map(({id, summary, href}) => [id, summary, href]).sort(),
  source.map(({id, summary, href}) => [id, summary, href]).sort());

const cachePath = "data/semantic-neighbors.json";
const cache = existsSync(cachePath) ? read(cachePath) : null;
const enabled = cache && cache.digest === read("src/data/.catalog/search-corpus.json").digest;
const ids = new Set(terms.map(t => t.id));
for (const {id, semanticNeighbors} of terms) {
  assert.deepEqual(semanticNeighbors, enabled ? cache.neighbors[id] : [], id);
  assert.equal(semanticNeighbors.length, enabled ? 6 : 0, id);
  assert.equal(new Set(semanticNeighbors).size, semanticNeighbors.length, id);
  assert.ok(semanticNeighbors.every(other => other !== id && ids.has(other)), id);
}
console.log(enabled ? "semantic neighbors enabled: " + cache.model : "lexical fallback");

const index = prepareSearch(terms);
for (const term of terms) assert.equal(searchTerms(index, term.title)[0]?.id, term.id);
for (const [query, expected] of [
  ["Ｏ.Ｅ.Ｅ", "term-047"], ["Ｆｍｅａ", "term-074"], ["４Ｍ", "four-m"],
  ["特性要因図", "fishbone-diagram"],
  ["半受注生産", "assemble-to-order"], ["はんじゅちゅうせいさん", "assemble-to-order"],
  ["あんどん", "andon"], ["ｱﾝﾄﾞﾝ", "andon"], ["Mean Time To Repair", "term-010"],
  ["ラインが止まる", "term-047"], ["お客さんの声を図にする", "voc"],
  ["不良が客先に出る確率", "qa-network"], ["当たり前品質", "must-be-quality"],
  ["故障と修理の時間", "term-013"],
]) assert.equal(searchTerms(index, query)[0]?.id, expected, query);
assert.deepEqual(searchTerms(index, "　…"), []);

// A semantic-only neighbor can surface, but cannot replace the exact hit.
const seed = terms.find(t => t.title === "OEE");
const other = terms.find(t => t.id === "voc");
const sample = prepareSearch([{...seed, semanticNeighbors:[other.id]}, {...other, semanticNeighbors:[]}]);
assert.deepEqual(searchTerms(sample, "OEE").map(t => t.id), [seed.id, other.id]);

let requests = 0;
globalThis.fetch = async path => {
  assert.equal(path, "/search-index.json");
  if (++requests === 1) throw Error("offline");
  return Response.json(terms);
};
await assert.rejects(loadSearchIndex(), /offline/);
const [a, b] = await Promise.all([loadSearchIndex(), loadSearchIndex()]);
assert.equal(requests, 2);
assert.equal(a, b);
console.log("Search tests passed:", terms.length, "terms");
