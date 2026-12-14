// src/lib/feeds.ts
import Parser from "rss-parser";
import { NOTE_PROFILE_URL, SNS_ID } from "../data/social";

export type FeedKey = "news" | "blog" | "note" | "instagram" | "x";

export type NormalizedFeedItem = {
  title: string;
  link: string;
  source: string;
  pubDate: string | null; // ISO8601 or null
  excerpt?: string;       // 存在する時のみ付与
};

const env = {
  NEWS_RSS_URL: process.env.NEWS_RSS_URL || "",
  BLOG_RSS_URL: process.env.BLOG_RSS_URL || "",
  NOTE_RSS_URL: process.env.NOTE_RSS_URL ?? `${NOTE_PROFILE_URL}/rss/`,
  INSTAGRAM_RSS_URL: process.env.INSTAGRAM_RSS_URL ?? `https://rsshub.app/instagram/user/${SNS_ID}`,
  X_RSS_URL: process.env.X_RSS_URL ?? `https://nitter.net/${SNS_ID}/rss`,
};

function pickUrl(key: FeedKey): string {
  switch (key) {
    case "news":
      return env.NEWS_RSS_URL;
    case "blog":
      return env.BLOG_RSS_URL;
    case "note":
      return env.NOTE_RSS_URL;
    case "instagram":
      return env.INSTAGRAM_RSS_URL;
    case "x":
      return env.X_RSS_URL;
  }
}

function toISO(v: unknown): string | null {
  if (typeof v !== "string" || !v) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

function hostOf(url: string) {
  try {
    const h = new URL(url).hostname;
    return h.startsWith("www.") ? h.slice(4) : h;
  } catch {
    return "";
  }
}

/** URL直指定：RSSを最小情報に正規化 */
export async function fetchFeedByUrl(url: string, limit = 10): Promise<NormalizedFeedItem[]> {
  if (!url) return [];

  const parser = new Parser();
  const feed = await parser.parseURL(url).catch(() => ({ title: "", items: [] as any[] }));
  const src = feed.title ?? "";

  const mapped: Array<NormalizedFeedItem | null> = (feed.items ?? []).map((raw: any) => {
    const title = String(raw?.title || "").trim();
    const link =
      (typeof raw?.link === "string" && raw.link) ||
      (typeof raw?.guid === "string" && raw.guid) ||
      "";
    if (!title || !link) return null;

    const iso = toISO(raw?.isoDate ?? raw?.pubDate ?? (raw as any)?.date);
    const excerptRaw =
      typeof raw?.contentSnippet === "string"
        ? raw.contentSnippet
        : typeof raw?.summary === "string"
        ? raw.summary
        : typeof raw?.description === "string"
        ? raw.description
        : undefined;

    const item: NormalizedFeedItem = {
      title,
      link,
      source: src || hostOf(link),
      pubDate: iso,
    };
    if (typeof excerptRaw === "string") item.excerpt = excerptRaw; // undefined を入れない

    return item;
  });

  const items: NormalizedFeedItem[] = mapped
    .filter((x: NormalizedFeedItem | null): x is NormalizedFeedItem => x !== null)
    .sort(
      (a, b) =>
        new Date(b.pubDate || 0).getTime() - new Date(a.pubDate || 0).getTime()
    )
    .slice(0, limit);

  return items;
}

/** キー指定：環境変数のURLを使用 */
export async function fetchFeed(key: FeedKey, limit = 10): Promise<NormalizedFeedItem[]> {
  const url = pickUrl(key);
  if (!url) return [];
  return fetchFeedByUrl(url, limit);
}
