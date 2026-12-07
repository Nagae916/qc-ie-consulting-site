import type { FutureTerm } from "../data/keyword-platform";

// Use the canonical URL, including any fragment, never a URL guessed from the ID.
export function resolveFutureTerm(ref:FutureTerm, catalog:ReadonlyMap<string,{href:string}>) {
  return {termId:ref.termId, label:ref.label, href:catalog.get(ref.termId)?.href ?? null};
}
