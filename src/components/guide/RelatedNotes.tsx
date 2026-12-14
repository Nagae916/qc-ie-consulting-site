import type { RelatedNote } from "@/lib/related-notes";

export default function RelatedNotes({ notes }: { notes: RelatedNote[] }) {
  if (!notes.length) return null;
  return (
    <section aria-labelledby="related-notes-title" className="mx-auto mt-8 w-full max-w-3xl text-[#1C3B2B]">
      <h2 id="related-notes-title" className="text-lg font-bold">実体験・演習を深掘りする</h2>
      <ul className="mt-3 grid list-none gap-3 p-0">
        {notes.map(({ url, title, description, badge }) => (
          <li key={url} className="min-w-0">
            <a href={url} target="_blank" rel="noopener noreferrer"
              className="block border-l-2 border-[#1C3B2B] bg-[#FAF9F5] px-4 py-3 [overflow-wrap:anywhere] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
              {badge && <span className="block text-xs font-bold">{badge}</span>}
              <strong className="underline underline-offset-4">{title}</strong>
              <span aria-hidden="true"> ↗</span><span className="sr-only">（新しいタブで開く）</span>
              <span className="mt-1 block text-sm leading-6">{description}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
