import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { SiteMeta } from "@/components/site/SiteMeta";
import { DiaryTags } from "@/components/site/FieldUpdates";
import updates from "@/data/.catalog/updates.json";
import styles from "@/components/site/FieldUpdates.module.css";

type Note = typeof updates.notes[number];

export const getStaticPaths: GetStaticPaths = () => ({
  paths: updates.notes.map(({ id }) => ({ params: { id } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<{ note: Note }> = ({ params }) => {
  const note = updates.notes.find(item => item.id === params?.id);
  return note ? { props: { note } } : { notFound: true };
};

export default function DiaryEntry({ note }: { note: Note }) {
  const paragraphs = note.body.split(/\r?\n\r?\n/);
  const back = <Link className={styles.back} href={"/notes#note-" + note.id}>← トリノメ日記</Link>;
  const links = [
    ...note.terms.map(({ title, href }) => ({ label: title, href })),
    ...note.relatedLinks,
  ];
  return <main id="main-content" className={styles.entry}>
    <SiteMeta title={note.title} description={paragraphs[0] ?? note.title} path={"/notes/" + note.id} type="article" />
    {back}
    <article>
      <div className={styles.meta}>
        <time dateTime={note.publishDate}>{note.publishDate}</time>
        <DiaryTags tags={note.tags} />
      </div>
      <h1>{note.title}</h1>
      {paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
      {links.length > 0 && <nav className={styles.related} aria-label="関連リンク">
        <h2>関連リンク</h2>
        <ul>{links.map(({ label, href }) => <li key={href}>
          <Link href={href} prefetch={false}>{label}<span aria-hidden="true">→</span></Link>
        </li>)}</ul>
      </nav>}
    </article>
    {back}
  </main>;
}
