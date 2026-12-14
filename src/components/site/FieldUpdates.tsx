import Link from "next/link";
import styles from "./FieldUpdates.module.css";

type Entry = { title: string; publishDate: string; terms: { title: string; href: string }[] };
type Updates = {
  notes: (Entry & { id: string; body: string })[];
  news: (Entry & { source: string; url: string })[];
};

function Terms({ terms }: Pick<Entry, "terms">) {
  if (!terms.length) return null;
  return <div className={styles.terms}>
    {terms.map(term => <Link key={term.href} href={term.href} prefetch={false}>{term.title}</Link>)}
  </div>;
}

export function FieldUpdates({ notes, news, archive = false }: Updates & { archive?: boolean }) {
  const Heading = archive ? "h1" : "h2";
  const Title = archive ? "h2" : "h3";
  return <div className={styles.updates}>
    <section aria-labelledby="field-notes">
      <Heading id="field-notes">サイト運営者の気づきメモ</Heading>
      {notes.map(note => <article key={note.id} id={"note-" + note.id}>
        <time dateTime={note.publishDate}>{note.publishDate}</time>
        <Title>{note.title}</Title>
        <p>{note.body}</p>
        <Terms terms={note.terms} />
      </article>)}
      {!archive && <Link className={styles.more} href="/notes">すべてのメモを見る →</Link>}
    </section>
    <section aria-labelledby="industry-news" className={styles.news}>
      <h2 id="industry-news">経営工学・品質ニュース</h2>
      <ul>{news.map(item => <li key={item.url}>
        <div className={styles.source}><time dateTime={item.publishDate}>{item.publishDate}</time>{item.source}</div>
        <a className={styles.headline} href={item.url} target="_blank" rel="noopener noreferrer">
          {item.title} <span aria-hidden="true">↗</span>
        </a>
        <Terms terms={item.terms} />
      </li>)}</ul>
      {!archive && news.length > 0 && <Link className={styles.more} href="/notes#industry-news">ニュース一覧へ →</Link>}
    </section>
  </div>;
}
