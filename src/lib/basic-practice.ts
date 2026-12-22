import { allGuides } from "contentlayer/generated";
import { keywordsSummary } from "@/data/keywords-summary";

// Resolve editorial labels once at build time. Only page-specific links reach the client.
const byId = new Map(keywordsSummary.map(t => [t.id, t.href]));
const byTitle = new Map(keywordsSummary.map(t => [t.title, t.id]));
const aliases: Record<string, string> = {
  "本質的安全設計": "inherently-safe-design",
  "リスク低減の3ステップ": "inherently-safe-design",
  "労働安全衛生マネジメント": "ohs-management",
  "ライン生産": "line-production",
  "セル生産": "cell-production",
  "工程能力指数": "term-054",
  "発注点": "reorder-point",
  "フェイルセーフ": "fail-safe",
  "MTBF": "term-011",
  "不偏分散": "variance-std-dev",
  "正規分布": "normal-distribution",
  "ラインバランシング": "line-balancing",
  "OEE（設備総合効率）": "term-047",
  "TOC（制約理論）": "term-094",
  "線形計画法（LP）": "term-099",
  "ライフサイクルコスト（LCC）": "term-080",
};
const exercises: Record<string, string> = {
  "リトルの法則": "littles-law-basic",
  "ALARPの原理": "alarp-principle",
  "標準時間と余裕率": "standard-time-allowance",
  "経済性工学": "engineering-economy-sunk-cost",
};

function resolve(label: string) {
  const id = byTitle.get(label) ?? aliases[label];
  if (id) {
    const href = byId.get(id);
    if (!href) throw Error("Missing practice keyword: " + id);
    return href;
  }
  return exercises[label] ? "/guides/engineer/" + exercises[label] : null;
}

const lessons = allGuides.filter(g => g.layout === "basic-practice" && g.status === "published")
  .map(g => ({
    href: g.url, title: g.title, field: g.section ?? "", tags: g.tags as string[],
    terms: ((g.relatedKeywords ?? []) as string[]).map(label => ({label, href: resolve(label)})),
  }));

export function basicPracticeLinks(path: string) {
  const lesson = lessons.find(l => l.href === path);
  if (lesson) return { exercise: { field: lesson.field, tags: lesson.tags, terms: lesson.terms } };
  const exercises = lessons.filter(l => l.terms.some(t => t.href === path))
    .map(({href, title}) => ({href, title}));
  return exercises.length ? { exercises } : {};
}
