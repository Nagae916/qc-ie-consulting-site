import fs from "node:fs";
import { execFileSync } from "node:child_process";
import Parser from "rss-parser";

const read = file => JSON.parse(fs.readFileSync(file, "utf8"));
const config = read("data/news-config.json");
const output = "data/industry-news.json";
const catalog = "src/data/.catalog/index-rows.json";
if (!fs.existsSync(catalog)) execFileSync(process.execPath, ["scripts/validate-data.ts"]);
const parser = new Parser({ customFields: { item: ["source"] } });
const jst = new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" });
const normalize = text => text.normalize("NFKC").toLowerCase().replace(/\s+/g, " ").trim();
const exclude = config.excludeWords.map(normalize);
const names = read(catalog).flatMap(({ termId, label, aliases }) => {
  const terms = [label, ...aliases].flatMap(name => normalize(name).split(/\s+\/\s+/));
  return [...new Set(terms.flatMap(name => [name, name.split("(")[0].trim()]))]
    .filter(name => name.length >= 2)
    .map(name => ({ termId, name, pattern: new RegExp(
      (/^[a-z0-9]/.test(name) ? "(?<![a-z0-9])" : "") +
      name.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replaceAll(" ", "\\s*") +
      (/[a-z0-9]$/.test(name) ? "(?![a-z0-9])" : "")
    ) }));
}).sort((a, b) => b.name.length - a.name.length);

function related(title) {
  const text = normalize(title);
  return [...new Set(names.filter(n => n.pattern.test(text)).map(n => n.termId))].slice(0, 2);
}

async function loadFeed({ url, query, source }) {
  const address = new URL(url);
  if (address.protocol !== "https:") throw new Error("Expected HTTPS feed");
  if (query) address.searchParams.set("q", query);
  const response = await fetch(address, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(address.hostname + ": HTTP " + response.status);
  const feed = await parser.parseString(await response.text());
  const articles = [];
  for (const item of feed.items) {
    const time = Date.parse(item.isoDate || item.pubDate);
    if (!Number.isFinite(time) || time > Date.now() || Date.now() - time > config.maxAgeDays * 86400000) continue;
    const publisher = (source || item.source?._ || item.source || feed.title)?.toString().trim();
    if (!publisher || !item.title || !URL.canParse(item.link)) continue;
    const link = new URL(item.link);
    if (!["http:", "https:"].includes(link.protocol) || link.username || link.password) continue;
    for (const key of [...link.searchParams.keys()]) {
      if (/^(utm_|fbclid$|gclid$)/i.test(key)) link.searchParams.delete(key);
    }
    const suffix = " - " + publisher;
    const title = (item.title.endsWith(suffix) ? item.title.slice(0, -suffix.length) : item.title).trim();
    if (!title || exclude.some(word => normalize(title).includes(word))) continue;
    articles.push({ time, title, source: publisher, url: link.href });
  }
  return articles;
}

const results = await Promise.allSettled(config.feeds.map(loadFeed));
const titles = new Set(), urls = new Set(), news = [];
const candidates = results.flatMap(result => {
  if (result.status === "fulfilled") return result.value;
  console.warn("RSS:", result.reason.message);
  return [];
});
for (const { time, title, source, url } of candidates.sort((a, b) => b.time - a.time)) {
  if (news.length >= config.maxItems) break;
  const key = normalize(title);
  if (titles.has(key) || urls.has(url)) continue;
  titles.add(key);
  urls.add(url);
  news.push({ title, source, url, publishDate: jst.format(time), relatedTermIds: related(title) });
}

if (!news.length || results.some(result => result.status === "rejected")) {
  console.warn("Incomplete or empty feeds. Keeping the previous news snapshot.");
} else {
  fs.writeFileSync(output + ".tmp", JSON.stringify(news, null, 2) + "\n");
  fs.renameSync(output + ".tmp", output);
  console.log("Articles:", news.length, "with keyword links:", news.filter(n => n.relatedTermIds.length).length);
}
