import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { AtlasCorners } from "@/components/site/AtlasCorners";
import { DialogueTurn } from "@/components/site/DialogueTurn";
import { SiteMeta } from "@/components/site/SiteMeta";
import { keywordsSummary, type DomainId, type KeywordSummary } from "@/data/keywords-summary";
import { worldStations } from "@/data/world-stations";
import { questPath, type KeywordJourney } from "@/data/keyword-journey";
import { journeys } from "@/lib/journeys";
import stations from "public/images/fields/stations.json";
import s from "@/components/keyword/DomainHub.module.css";

type Entry = Pick<KeywordSummary, "title" | "href">;
type Step = Pick<KeywordJourney, "domain" | "id" | "group" | "goal"> & { count: number; hazard: string };
type Props = {
  domain: DomainId;
  costume: string;
  steps: Step[];
  primary: Entry[];
  related: Entry[];
};

export const getStaticPaths: GetStaticPaths = () => ({
  paths: Object.keys(stations).map(domain => ({ params: { domain } })),
  fallback: false,
});

// Keep the heading order independent of the collator's default script order.
function indexKey(term: KeywordSummary) {
  const name = term.title.normalize("NFKC");
  if (/^[0-9]/.test(name)) return { group: 1, key: name };
  if (/^[A-Za-z]/.test(name)) return { group: 2, key: name };
  return { group: 0, key: term.reading ?? name };
}

export const getStaticProps: GetStaticProps<Props> = ({ params }) => {
  const station = worldStations.find(item => item.domainId === params?.domain);
  if (!station) return { notFound: true };
  const { domainId: domain, costume } = station;
  const steps = journeys.filter(q => q.domain === domain).map(({ id, group, goal, members, hazards }) => ({
    domain, id, group, goal, count: members.length, hazard: hazards[0] ?? "",
  }));
  const collator = new Intl.Collator("ja", { numeric: true });
  const entries = keywordsSummary
    .filter(term => term.domainId === domain || term.secondaryDomains?.includes(domain))
    .map(term => ({ term, ...indexKey(term) }))
    .sort((a, b) => a.group - b.group || collator.compare(a.key, b.key)
      || collator.compare(a.term.title, b.term.title));
  const primary: Entry[] = [];
  const related: Entry[] = [];
  for (const { term: { title, href, domainId } } of entries) {
    const list = domainId === domain ? primary : related;
    list.push({ title, href });
  }
  return { props: { domain, costume, steps, primary, related } };
};

function TermList({ entries, related = false }: { entries: Entry[]; related?: boolean }) {
  return <details>
    <summary>{related ? "関連領域" : "主領域"}（{entries.length}語）</summary>
    <ul>
      {entries.map(({ title, href }) => (
        <li key={href}>
          <a href={href}>{title}</a>
          {related && <small>関連領域</small>}
        </li>
      ))}
    </ul>
  </details>;
}

export default function DomainQuests({ domain, costume, steps, primary, related }: Props) {
  const { name, number } = stations[domain];
  const title = number + " " + name + "の学習拠点";
  return <main id="main-content" className={s.page}>
    <SiteMeta title={title} path={"/journeys/" + domain} />
    <Link className={s.back} href="/#process-board">← 経営工学ワールドマップへ戻る</Link>
    <nav className={s.tabs} aria-label="エリア切替">
      {Object.entries(stations).map(([id, area]) => (
        <Link key={id} href={"/journeys/" + id} aria-current={domain === id ? "page" : undefined}>
          <span>{area.number}</span> {area.name}
        </Link>
      ))}
    </nav>

    <header className={s.hero}>
      <AtlasCorners kind="plate" />
      <h1>{title}</h1>
      <p>学習ステップ {steps.length}件 ／ 収録キーワード {primary.length + related.length}語</p>
    </header>
    <aside className={s.dialogue} aria-label="キューとアイの案内">
      <DialogueTurn speaker="kyu" costume={costume}>「{name}」のエリアに来たキュ！ここでは何から順番に学べばいいキュ？</DialogueTurn>
      <DialogueTurn speaker="ai" costume={costume}>
        <strong>まずは下の「学習ステップ」から気になるテーマを1つ選んで進めるのがおすすめ<span className={s.ending}>ピヨ！</span></strong><br />
        用語を一覧で探したいときは、ページ下の収録キーワードも活用してみて<span className={s.ending}>ピヨ。</span>
      </DialogueTurn>
    </aside>

    <section aria-labelledby="steps">
      <h2 id="steps"><span aria-hidden="true">◆</span> この領域の学習ステップ</h2>
      <ol className={s.steps}>
        {steps.map((step, i) => (
          <li key={step.id}>
            <div className={s.step}>
              <div className={s.info}>
                <b>STEP {String(i + 1).padStart(2, "0")}</b>
                <small>収録 {step.count}語{!step.count && "（準備中）"}</small>
              </div>
              <div>
                <h3>{step.group}</h3>
                <p>{step.goal}</p>
                {step.hazard && <p className={s.hazard}><strong>つまずきやすいポイント</strong>{step.hazard}</p>}
              </div>
              <Link href={questPath(step)} aria-label={step.group + "のステップを見る →"}>ステップを見る →</Link>
            </div>
          </li>
        ))}
      </ol>
    </section>

    <section id="keywords" className={s.keywords} aria-labelledby="terms">
      <h2 id="terms"><span aria-hidden="true">◆</span> この領域の収録キーワード</h2>
      <TermList entries={primary} />
      <TermList entries={related} related />
    </section>
  </main>;
}
