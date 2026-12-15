import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { SiteMeta } from "@/components/site/SiteMeta";
import { Terms } from "@/components/site/FieldUpdates";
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
  return <main id="main-content" className={styles.entry}>
    <SiteMeta title={note.title} description={paragraphs[0] ?? note.title} path={"/notes/" + note.id} type="article" />
    <Link href={"/notes#note-" + note.id}>← トリノメ日記</Link>
    <article>
      <time dateTime={note.publishDate}>{note.publishDate}</time>
      <h1>{note.title}</h1>
      {paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
      <Terms terms={note.terms} />
    </article>
  </main>;
}
