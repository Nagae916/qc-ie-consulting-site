import assert from "node:assert/strict";
import fs from "node:fs";

const read = path => JSON.parse(fs.readFileSync(path, "utf8"));
const catalog = "src/data/.catalog/";
const terms = new Map(read(catalog + "summaries.json").map(({ id, title, href }) => [id, { title, href }]));
const { homeItems, maxItems } = read("data/news-config.json");
const today = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(new Date());
const ids = new Set();

const highlights = read("data/sns-highlights.json");
for (const [name, host] of [["X", "x.com"], ["Instagram", "instagram.com"]]) {
  const { title, href, publishedAt, image } = highlights[name];
  assert.ok(title.trim(), name + ": missing highlight title");
  if (href) {
    const url = new URL(href);
    assert.ok(url.protocol === "https:" && [host, "www." + host].includes(url.hostname), name + ": invalid highlight URL");
  }
  if (publishedAt) {
    assert.ok(href, name + ": a date requires a post URL");
    assert.match(publishedAt, /^\d{4}-\d\d-\d\d(?:T\d\d:\d\d\+09:00)?$/);
    assert.ok(Number.isFinite(Date.parse(publishedAt)), name + ": invalid highlight date");
  }
  if (image) {
    assert.ok(image.startsWith("/images/") && !image.includes("..") && fs.statSync("public" + image).isFile(),
      name + ": invalid highlight image");
  }
}

function links(entry) {
  assert.match(entry.publishDate, /^\d{4}-\d\d-\d\d$/);
  assert.equal(new Date(entry.publishDate).toISOString().slice(0, 10), entry.publishDate);
  assert.ok(entry.title.trim());
  return entry.relatedTermIds.map(id => {
    assert.ok(terms.has(id), "Unknown relatedTermId: " + id);
    return terms.get(id);
  });
}

const latest = (a, b) => b.publishDate.localeCompare(a.publishDate);
const notes = read("data/field-notes.json").map(note => {
  const { id, title, body, publishDate, tags, relatedLinks = [] } = note;
  assert.ok(/^[a-z0-9-]+$/.test(id) && !ids.has(id), "Invalid or duplicate field note: " + id);
  ids.add(id);
  assert.ok(Array.isArray(tags) && tags.every(tag => typeof tag === "string"));
  assert.ok(Array.isArray(relatedLinks), "Invalid relatedLinks: " + id);
  for (const link of relatedLinks) {
    assert.ok(typeof link?.label === "string" && link.label.trim(), "Missing link label: " + id);
    assert.ok(typeof link.href === "string" && /^\/(?!\/)[^\s\\?#]+$/.test(link.href),
      "Expected an internal page path: " + id);
  }
  // The three original notes are intentionally shorter than the editorial minimum.
  const minimum = ["capability", "buffer", "design-review"].includes(id) ? 1 : 100;
  assert.ok([...body.trim()].length >= minimum, "Invalid note length: " + id);
  for (const paragraph of body.split(/\r?\n\r?\n/)) {
    assert.ok(paragraph.trim() && [...paragraph].length <= 250, "Invalid paragraph length: " + id);
  }
  return { id, title, body, publishDate, tags, relatedLinks, terms: links(note) };
}).filter(note => note.publishDate <= today).sort(latest);

assert.ok(Number.isInteger(homeItems) && Number.isInteger(maxItems) && homeItems > 0 && homeItems <= maxItems);
const news = read("data/industry-news.json").sort(latest).slice(0, maxItems).map(item => {
  const { title, source, publishDate, url } = item;
  assert.ok(source.trim() && ["http:", "https:"].includes(new URL(url).protocol));
  assert.ok(item.relatedTermIds.length <= 2);
  return { title, source, publishDate, url, terms: links(item) };
});

// Only the bounded public snapshot is imported by the home bundle.
fs.writeFileSync(catalog + "home-updates.json", JSON.stringify({ notes: notes.slice(0, 3).map(({ id, title, publishDate }) => ({ id, title, publishDate })), news: news.slice(0, homeItems) }));
fs.writeFileSync(catalog + "updates.json", JSON.stringify({ notes, news }));
if (process.argv.includes("--record")) {
  fs.writeFileSync("data/published-note-ids.json", JSON.stringify(notes.map(n => n.id), null, 2) + "\n");
}
console.log("JST", today, "published notes:", notes.length, "news:", news.length);
