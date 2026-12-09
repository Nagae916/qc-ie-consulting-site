export type RelatedNote = {
  title: string;
  description: string;
  url: string;
  badge?: string;
};

// A profile-relative article path keeps the account ID in the SNS configuration.
export function resolveRelatedNotes(source: unknown, profile: string, context: string): RelatedNote[] {
  const invalid = (reason: string): never => { throw new Error(context + ".relatedNotes: " + reason); };
  if (source === undefined) return [];
  if (!Array.isArray(source)) return invalid("expected an array");
  const seen = new Set<string>();
  return source.map((item: unknown, index: number) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) return invalid("invalid item " + index);
    const row = item as Record<string, unknown>;
    const text = (key: string): string => {
      const value = row[key];
      if (typeof value !== "string" || !value.trim()) return invalid("missing " + key + " at " + index);
      return value;
    };
    for (const key of Object.keys(row)) {
      if (!["title", "description", "url", "badge"].includes(key)) return invalid("unexpected field " + key);
    }
    const raw = text("url");
    const articlePath = raw.startsWith(profile + "/") ? raw.slice(profile.length) : raw;
    if (!/^\/n\/n[0-9a-f]{12}$/u.test(articlePath)) return invalid("expected a note article under " + profile);
    const url = profile + articlePath;
    if (seen.has(url)) return invalid("duplicate article URL");
    seen.add(url);
    return { title: text("title"), description: text("description"), url,
      ...(row.badge !== undefined ? { badge: text("badge") } : {}) };
  });
}
