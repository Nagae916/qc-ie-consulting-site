import Link from "next/link";
import styles from "./FieldUpdates.module.css";

type Entry = { title: string; publishDate: string; terms: { title: string; href: string }[] };
type Updates = {
  notes: { id: string; title: string; publishDate: string; tags?: string[] }[];
  news: (Entry & { source: string; url: string })[];
};

export function DiaryTags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;
  return <span className={styles.tags}>
    {tags.map(tag => <span key={tag}>{tag}</span>)}
  </span>;
}

export function Terms({ terms }: Pick<Entry, "terms">) {
  if (!terms.length) return null;
  return <span className={styles.terms}>関連：
    {terms.map(term => <Link key={term.href} href={term.href} prefetch={false}>{term.title} →</Link>)}
  </span>;
}

export function FieldUpdates({ notes, news, archive = false }: Updates & { archive?: boolean }) {
  const Heading = archive ? "h1" : "h2";
  const diary = <section aria-labelledby="field-notes">
    <Heading id="field-notes">トリノメ日記</Heading>
    <p className={styles.intro}>経営工学の話題をメインに、仕事やプライベートをつらつらと。運営者の考えを残していきます。</p>
    <ul>{notes.map(note => <li key={note.id} id={"note-" + note.id}>
      <Link className={styles.diary} href={"/notes/" + note.id} prefetch={false}>
        <time dateTime={note.publishDate}>{note.publishDate}</time>
        <span>{note.title}{archive && note.tags && <DiaryTags tags={note.tags} />}</span>
      </Link>
    </li>)}</ul>
    {!archive && <Link className={styles.more} href="/notes">すべての日記を見る →</Link>}
  </section>;
  return <div className={archive ? styles.updates : `${styles.updates} ${styles.home}`}>
    {archive && diary}
    <section aria-labelledby="industry-news" className={styles.news}>
      <h2 id="industry-news">経営工学・品質ニュース</h2>
      <ul>{news.map(item => <li key={item.url}>
        <div className={styles.source}><time dateTime={item.publishDate}>{item.publishDate}</time>{item.source}<Terms terms={item.terms} /></div>
        <a className={styles.headline} href={item.url} target="_blank" rel="noopener noreferrer">
          {item.title} <span aria-hidden="true">↗</span>
        </a>
      </li>)}</ul>
      {!archive && news.length > 0 && <Link className={styles.more} href="/notes#industry-news">ニュース一覧へ →</Link>}
    </section>
    {!archive && diary}
  </div>;
}
