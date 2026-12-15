import Link from "next/link";
import { JourneyNav, QuestTree, type QuestDomains } from "./LessonQuest";
import type { JourneyMini } from "@/data/keyword-journey";
import stations from "../../../public/images/fields/stations.json";
import quest from "./EoqLesson.module.css";
import domains from "@/data/domains.json";
import type { KeywordPlatform } from "@/data/keyword-platform";
import { displayTerm, type TermDetail } from "@/data/term-hierarchy";
import { domainMapHref } from "./DomainPanorama";
import { SkillTree, type Tree } from "./LearningRoute";
import styles from "./LearningRoute.module.css";

const roles = { prerequisite: "前提", companion: "対比・関連", next: "発展" } as const;

function connections(term: TermDetail): Tree {
  const current = { href: term.href, label: displayTerm(term.label) };
  const entries = Object.entries(roles).map(([role, label]) => ({
    label, nodes: term.related.filter(r => r.role === role)
  }));
  const routes = entries.flatMap(({ label, nodes }) => {
    const stations = nodes.filter(n => n.href !== current.href).map(n => ({ href: n.href ?? null, label: n.label }));
    if (!stations.length) return [];
    return [label === "前提"
      ? { sources: stations, relation: label, targets: [current] }
      : { sources: [current], relation: label, targets: stations }];
  });
  return { current: current.href, routes };
}

export function KeywordConnections({ term, tree, lesson, questDomains, journey }: {
  term: TermDetail;
  tree?: Tree | undefined;
  lesson?: KeywordPlatform;
  questDomains?: QuestDomains | undefined;
  journey?: JourneyMini | undefined;
}) {
  const { domainId } = term;
  if (lesson) return <section id="関連用語" aria-labelledby="glossary-related">
    <h2 id="glossary-related" className={quest.band}><span id={lesson.workbench === "mttr" ? "関連用語を学ぶ" : undefined} aria-hidden="true">◆</span> 関連キーワード（スキルツリー）</h2>
    {tree ? <SkillTree tree={tree} /> : lesson.atlas && questDomains
      ? <QuestTree lesson={lesson} questDomains={questDomains} currentHref={term.href} />
      : <SkillTree tree={connections(term)} />}
    {journey && <JourneyNav journey={journey} />}
    <nav id={term.termId === "term-013" ? "次に見るページ" : undefined} className={quest.returns} aria-label="用語の探索に戻る">
      {domainId && <Link href={`/journeys/${domainId}#keywords`}>← {stations[domainId].name}のキーワード一覧へ</Link>}
      <Link href="/#process-board">トップの7領域マップへ戻る</Link>
    </nav>
  </section>;

  return <section id="関連用語" className={styles.connections} aria-labelledby="glossary-related">
    <h2 id="glossary-related">関連用語（スキルツリー）</h2>
    <SkillTree tree={connections(term)} />
    <nav id={term.termId === "term-013" ? "次に見るページ" : undefined} className={styles.returns} aria-label="用語の探索に戻る">
      {domainId && <Link href={domainMapHref(domainId)}>← {domains[domainId]}の地図へ戻る</Link>}
      <Link href="/#process-board">トップの7領域マップへ戻る</Link>
    </nav>
  </section>;
}
