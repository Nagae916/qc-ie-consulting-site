export type SearchTerm = {
  id: string;
  slug: string;
  href: string;
  title: string;
  english: string;
  domain: string;
  summary: string;
  aliases: string[];
  semanticNeighbors: string[];
};

function fold(text: string) {
  return text.normalize("NFKC").toLowerCase()
    .replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 96))
    .replace(/[\s\p{P}\p{S}]+/gu, " ").trim();
}

const key = (text: string) => fold(text).replaceAll(" ", "");

export function prepareSearch(terms: SearchTerm[]) {
  return terms.map(term => ({
    term,
    names: [term.title, term.english, term.slug].map(key).filter(Boolean),
    aliases: term.aliases.map(key).filter(Boolean),
    summary: key(term.summary),
  }));
}

type Index = ReturnType<typeof prepareSearch>;
let pending: Promise<Index> | undefined;

export function loadSearchIndex() {
  // Share the first request across focus/input and client-side page changes.
  return pending ??= fetch("/search-index.json").then(async response => {
    if (!response.ok) throw Error("Search unavailable");
    return prepareSearch(await response.json());
  }).catch(error => {
    pending = undefined;
    throw error;
  });
}

function tokensFor(query: string) {
  const words = query.split(/(?:から|まで|より|の|を|に|が|は|と|で|へ|や|も| )+/);
  const tokens = new Set(words
    .filter(t => t.length >= 2 && !/^(する|なる|したい|です)$/.test(t)));
  for (const word of query.split(" ")) {
    for (let i = 0; i < word.length - 1; i++) {
      const pair = word.slice(i, i + 2);
      if (!/^(?:[ぁ-ゖ]+|[a-z0-9]+)$/.test(pair)) tokens.add(pair);
    }
  }
  return [...tokens];
}

export function searchTerms(index: Index, input: string, limit = 6): SearchTerm[] {
  const query = key(input);
  if (!query) return [];
  const acronym = /^[a-z0-9]{2,5}$/.test(query);
  const tokens = acronym ? [] : tokensFor(fold(input));
  const ranked = index.map(({term, names, aliases, summary}) => {
    const title = names[0]!;
    const exact = names.includes(query);
    const alias = aliases.includes(query);
    const direct = exact ? 1000
      : alias && /^[a-z0-9]+$/.test(query) ? 950
      : names.some(n => n.startsWith(query)) ? 800
      : alias ? 700
      : title.includes(query) ? 600
      : acronym ? 0
      : aliases.some(a => a.includes(query)) ? 500
      : names.some(n => n.includes(query)) ? 400 : 0;
    // Score each distinct token only once so verbose summaries cannot dominate.
    let score = 0;
    let hits = 0;
    for (const token of tokens) {
      // Prefer word starts over incidental fragments scattered across many aliases.
      const weight = title.startsWith(token) || aliases.some(a => a.startsWith(token)) ? 7
        : title.includes(token) ? 4 : aliases.some(a => a.includes(token)) ? 3
        : summary.includes(token) ? 1 : 0;
      if (weight) hits++;
      score += weight * Math.min(token.length, 5);
    }
    if (tokens.length >= 4 && hits < 2) score = 0;
    if (aliases.some(a => a.length >= 3 && query.includes(a))) score += 14;
    return {term, score: direct + Math.min(90, score)};
  });
  const byScore = (a: typeof ranked[number], b: typeof ranked[number]) => b.score - a.score;
  const matches = new Map(ranked.map(item => [item.term.id, item]));
  const seeds = ranked.filter(item => item.score > 0).sort(byScore).slice(0, 3);
  // Only lexical hits seed a single hop. Keep the boost below direct matches.
  seeds.forEach(({term}, rank) => {
    term.semanticNeighbors.forEach((id, position) => {
      const target = matches.get(id);
      if (target && !seeds.includes(target)) target.score += (6 - position) / (rank + 1);
    });
  });
  return ranked.filter(item => item.score > 0).sort(byScore).slice(0, limit).map(item => item.term);
}
