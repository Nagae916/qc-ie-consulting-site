import type { ReactNode } from "react";
import Link from "next/link";
import type { KeywordPlatform } from "@/data/keyword-platform";
import type { DomainId } from "@/data/keywords-summary";
import type { TermDetail } from "@/data/term-hierarchy";
import type { JourneyMini } from "@/data/keyword-journey";
import { JourneyMiniBar } from "./JourneyMap";
import { KeywordMetaBar } from "./KeywordMetaBar";
import { DomainBadges } from "./DomainBadges";
import { LessonQuestion } from "./KeywordActivities";
import { LessonText } from "./LessonText";
import { EoqExperiment } from "./EoqExperiment";
import s from "./EoqLesson.module.css";

export type QuestDomains = Record<string, { domainId: DomainId; secondaryDomains: DomainId[] }>;
type Props = {
  term: TermDetail;
  lesson: KeywordPlatform;
  questDomains: QuestDomains;
  journey: JourneyMini | undefined;
  children?: ReactNode;
};

function Guide({ name }: { name: "kyu" | "ai" }) {
  return <dt aria-label={name === "kyu" ? "キュー" : "アイ"}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={`/images/cast/domains/${name}_domain_02_production.png`} width="96" height="96" alt="" />
  </dt>;
}

export default function EoqLesson({ lesson, term, journey, questDomains, children }: Props) {
  const pair = lesson.dialogue[0];
  const [answer, detail] = pair.aiAnswer.split("\n");
  const domainUrl = "/journeys/production#keywords";
  return <main className={s.page} id="main-content">
    <nav className={s.crumb} aria-label="パンくずリスト">
      <Link href="/">トップ</Link> / <Link href={domainUrl}>02 生産・工場</Link> / <span aria-current="page">{lesson.term}</span>
    </nav>
    {journey && <div className={s.route}><JourneyMiniBar journey={journey} currentHref={term.href} /></div>}

    <header className={s.hero}>
      <div><h1>{lesson.term}</h1><p lang="en">{lesson.english}</p></div>
      <div className={s.meta}><KeywordMetaBar term={term} /></div>
    </header>
    <p className={s.lead} id="図で理解する" role="note" aria-label="要点と図解">{lesson.plainSummary}</p>

    <section id="使用シーン">
      <h2 className={s.band} id="chapter-01" data-number="02">{pair.perspective}</h2>
      <dl className={s.cast} id="chapter-02">
        <div><Guide name="kyu" /><dd>{pair.cueQuestion}</dd></div>
        <div><Guide name="ai" /><dd><strong>{answer}</strong><br />{detail}</dd></div>
      </dl>
    </section>

    <section id="計算と結果の読み方">
      <h2 className={s.band} id="inventory-simulator" data-number="03">数値シミュレーション例</h2>
      <EoqExperiment />
    </section>

    <section>
      <h2 className={s.band} data-number="04">3つの基本ポイント＆公式・使いどころ</h2>
      <ol className={s.points}>
        {pair.points?.map((point, i) => {
          const [title, body] = point.split("：");
          return <li key={title}><h3><span>0{i + 1}</span>{title}</h3><p>{body}</p></li>;
        })}
      </ol>
      <details className={s.formula}>
        <summary>公式と定義</summary>
        <p><LessonText text={lesson.formalDefinition} /></p>
        <dl>
          <div><dt>D</dt><dd>年間需要量（10,000個）</dd></div>
          <div><dt>S</dt><dd>1回あたりの発注費（5,000円）</dd></div>
          <div><dt>H</dt><dd>1個あたりの年間保管費（100円）</dd></div>
        </dl>
        <small>出典：{lesson.definitionSource}</small>
      </details>
    </section>

    <section>
      <h2 className={s.band} id="chapter-03" data-number="05">QUEST CLEAR チャレンジ</h2>
      <div className={s.quiz}>
        {lesson.quizzes.map((quiz, i) => <LessonQuestion key={quiz.question} quiz={quiz} number={i+1} lettered success="正解！ QUEST CLEAR" />)}
      </div>
    </section>

    <section id="関連用語">
      <h2 className={s.next} id="glossary-related">次の関連クエスト</h2>
      <div className={s.quests} aria-label="用語のつながり">
        <div className={s.current}><small>現在地</small><strong>{lesson.term}</strong></div>
        {lesson.atlas?.flatMap(group => group.nodes.map(node => (
          <article key={node.href}>
            <small>{group.label}</small>
            <Link href={node.href!} prefetch={false}>{node.label}<span aria-hidden="true">→</span></Link>
            <DomainBadges {...questDomains[node.href!]!} />
          </article>
        )))}
      </div>
      <nav className={s.returns} aria-label="用語の探索に戻る">
        <Link href={domainUrl}>← 生産・工場のキーワード一覧へ</Link>
        <Link href="/#process-board">トップの7領域マップへ戻る</Link>
      </nav>
    </section>
    <div className={s.extra}>{children}</div>
  </main>;
}
