import { DomainBadges } from "@/components/keyword/DomainBadges";
import { SiteMeta } from "@/components/site/SiteMeta";
import { keywordsSummary, type KeywordSummary } from "@/data/keywords-summary";
import styles from "./Glossary.module.css";

const kana = [
  "あいうえお", "かきくけこ", "さしすせそ", "たちつてと", "なにぬねの",
  "はひふへほ", "まみむめも", "やゆよ", "らりるれろ", "わをん",
];
const latin = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ", "0-9"];
type Entry = Pick<KeywordSummary, "title" | "href" | "summary" | "domainId" | "secondaryDomains">;
type Group = { label: string; entries: Entry[]; numbers: {title:string; reading:string; href:string}[] };

function kanaRow(reading: string) {
  // Ignore dakuten and handakuten for the row, but retain them when sorting.
  const initial = reading.normalize("NFD").charAt(0);
  const row = kana.find(chars => chars.includes(initial));
  if (!row) throw new Error("Invalid glossary reading: " + reading);
  return row.charAt(0);
}

export function getStaticProps() {
  const groups: Group[] = [...kana.map(row => row.charAt(0)), ...latin]
    .map(label => ({ label, entries: [], numbers: [] }));
  const byLabel = new Map(groups.map(g => [g.label, g]));
  const collator = new Intl.Collator("ja", { numeric: true });
  const sorted = keywordsSummary.map(term => {
    const name = term.title.normalize("NFKC");
    const key = /^[A-Za-z0-9]/.test(name) ? name : term.reading!;
    return { term, key };
  }).sort((a,b) => collator.compare(a.key,b.key) || collator.compare(a.term.title,b.term.title));

  for (const {term, key} of sorted) {
    const {title, href, summary, domainId, secondaryDomains, reading} = term;
    const label = /^[0-9]/.test(key) ? "0-9" : /^[a-z]/i.test(key) ? key.charAt(0).toUpperCase() : kanaRow(key);
    byLabel.get(label)!.entries.push({title, href, summary, domainId, ...(secondaryDomains && {secondaryDomains})});
    if (label === "0-9" && reading) {
      byLabel.get(kanaRow(reading))!.numbers.push({title, reading, href});
    }
  }
  return { props: {groups, count: sorted.length} };
}

export default function Glossary({groups, count}: {groups:Group[]; count:number}) {
  const jumps = (items:Group[]) => items.map(({label,entries,numbers}) =>
    entries.length || numbers.length
      ? <a key={label} href={"#group-"+label}>{label}</a>
      : <span key={label} aria-disabled="true">{label}</span>);
  return <main id="main-content" className={styles.page}>
    <SiteMeta title="用語索引（五十音・英数字順）" path="/glossary"
      description="経営工学の用語を五十音・英数字順に収録。品質・生産・物流など7領域の定義と図解を探せます。" />
    <header id="index" className={styles.heading}>
      <h1>用語索引</h1>
      <p>五十音・英数字順　全{count}語</p>
    </header>
    <nav className={styles.jump} aria-label="頭文字から探す">
      <div>{jumps(groups.slice(0,kana.length))}</div>
      <div>{jumps(groups.slice(kana.length))}</div>
    </nav>
    {groups.filter(g=>g.entries.length || g.numbers.length).map(({label,entries,numbers}) =>
      <section className={styles.group} id={"group-"+label} key={label}>
        <header>
          <h2>{label}{latin.includes(label) ? "" : "行"}</h2>
          <a href="#index">索引へ戻る ↑</a>
        </header>
        {numbers.map(n=><p className={styles.alias} key={n.href}>
          <a href={n.href}>{n.title}（{n.reading}）</a>　<a href="#group-0-9">0-9 の項へ →</a>
        </p>)}
        <ul>{entries.map(t=><li key={t.href}>
          <div><a href={t.href}>{t.title}</a>
            <DomainBadges domainId={t.domainId} secondaryDomains={t.secondaryDomains ?? []} />
          </div>
          <p>{t.summary}</p>
        </li>)}</ul>
      </section>)}
  </main>;
}
