import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import type { KeywordPlatform } from "@/data/keyword-platform";
import type { DomainId } from "@/data/keywords-summary";
import type { TermDetail } from "@/data/term-hierarchy";
import { journeyPosition, questPath, type JourneyMini } from "@/data/keyword-journey";
import { JourneyMiniBar } from "./JourneyMap";
import { KeywordMetaBar } from "./KeywordMetaBar";
import { DomainBadges } from "./DomainBadges";
import { LessonMascot } from "./LessonMascot";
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

function QuestQuestion({ quiz, number }: { quiz: KeywordPlatform["quizzes"][number]; number: number }) {
  const name = useId();
  const [selected, select] = useState<number | null>(null);
  const correct = selected === quiz.answerIndex;
  const outcome = selected === null ? undefined : correct ? "correct" : "incorrect";
  return <fieldset data-outcome={outcome}>
    <legend><span>Q{number}</span>{quiz.question}</legend>
    <div className={s.commands}>
      {quiz.choices.map((choice, index) => (
        <label key={choice}>
          <input type="radio" name={name} checked={selected === index} onChange={() => select(index)} />
          <span>{String.fromCharCode(65 + index)}.</span>{choice}
        </label>
      ))}
    </div>
    <div role="status" aria-atomic="true">
      {selected !== null && <div key={selected} className={s.feedback} data-result={outcome}>
        <strong>{correct ? "✦ QUEST CLEAR ✦" : "✦ もう一歩！ヒント ✦"}</strong>
        {correct ? <div>
          <LessonMascot name="kyu" expression="happy" size={52} />
          <p><LessonText text={quiz.explanation} /></p>
          <LessonMascot name="ai" expression="happy" size={52} />
        </div> : <div>
          <LessonMascot name="kyu" expression="worry" size={52} />
          <p>惜しいキュ！上の<a href="#inventory-simulator">『動く図解』</a>／<a href="#eoq-formula"
            onClick={() => document.getElementById("eoq-formula")?.setAttribute("open", "")}>『公式と定義』</a>を見直してみてキュ！</p>
        </div>}
      </div>}
    </div>
  </fieldset>;
}

function EoqTree({ lesson, questDomains }: Pick<Props, "lesson" | "questDomains">) {
  const groups = lesson.atlas ?? [];
  const levels = [
    ...groups.filter(group => group.label === "前提"),
    { label: "現在地", nodes: null },
    ...groups.filter(group => group.label !== "前提"),
  ];
  return <nav aria-label="用語のつながり">
    <ol className={s.tree}>
      {levels.map(({ label, nodes }) => (
        <li key={label}>
          <h3>{label === "対比・関連" ? "関連・対比" : label}</h3>
          {nodes ? <ul>
            {nodes.map(node => (
              <li key={node.href ?? node.label}>
                {node.href ? <>
                  <Link href={node.href} prefetch={false}>{node.label}</Link>
                  <DomainBadges {...questDomains[node.href]!} />
                </> : <span className={s.pending}>{node.label}</span>}
              </li>
            ))}
          </ul> : <strong aria-current="page" className={s.current}>{lesson.term}</strong>}
        </li>
      ))}
    </ol>
  </nav>;
}

function JourneyNav({ journey }: { journey: JourneyMini }) {
  const { steps, current, coreCount, mode } = journey;
  const previous = steps[current - 1];
  const next = current + 1 < coreCount ? steps[current + 1] : undefined;
  return <nav className={s.journey} aria-label="学習ステップの前後移動">
    <Link className={s.map} href={questPath(journey) + "?step=" + (current + 1)}>
      {journey.title}<wbr />（{journeyPosition(current, coreCount, mode).hud}）
    </Link>
    {previous?.href && <Link className={s.prev} href={previous.href} title={previous.label}>← 前のステップへ</Link>}
    {next?.href && <Link className={s.next} href={next.href} title={next.label}>次のステップへ →</Link>}
  </nav>;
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
      <div className={s.meta}><KeywordMetaBar term={{ ...term, processTags: [] }} /></div>
    </header>
    <p className={s.lead} id="図で理解する" role="note" aria-label="要点と図解">{lesson.plainSummary}</p>

    <details id="eoq-formula" className={s.formula}>
      <summary><span aria-hidden="true">▶</span> 公式と定義を確認する<wbr /><b>（JIS Z 8141 ／ Harrisモデル）</b></summary>
      <p><LessonText text={lesson.formalDefinition} /></p>
      <dl>
        <div><dt>D</dt><dd>年間需要量（10,000個）</dd></div>
        <div><dt>S</dt><dd>1回あたりの発注費（5,000円）</dd></div>
        <div><dt>H</dt><dd>1個あたりの年間保管費（100円）</dd></div>
      </dl>
      <small>出典：{lesson.definitionSource}</small>
    </details>

    <section id="使用シーン">
      <h2 className={s.band} id="chapter-01"><span aria-hidden="true">◆</span> {pair.perspective}</h2>
      <dl className={s.cast} id="chapter-02">
        <div><Guide name="kyu" /><dd>{pair.cueQuestion}</dd></div>
        <div><Guide name="ai" /><dd><strong>{answer}</strong><br />{detail}</dd></div>
      </dl>
    </section>

    <section id="計算と結果の読み方">
      <h2 className={s.band} id="inventory-simulator"><span aria-hidden="true">◆</span> 動く図解で理解する</h2>
      <EoqExperiment />
    </section>

    <section>
      <h2 className={s.band}><span aria-hidden="true">◆</span> ここが“トリノメ”！</h2>
      <ol className={s.points}>
        {pair.points?.map((point, i) => {
          const [title, body = ""] = point.split("：");
          const [before, focus, after] = body.split("==");
          return <li key={title}><h3><span>0{i + 1}</span>{title}</h3><p>{before}<strong>{focus}</strong>{after}</p></li>;
        })}
      </ol>
    </section>

    <section>
      <h2 className={s.band} id="chapter-03"><span aria-hidden="true">◆</span> QUEST CLEAR チャレンジ</h2>
      <div className={s.quiz}>
        {lesson.quizzes.map((quiz, i) => <QuestQuestion key={quiz.question} quiz={quiz} number={i+1} />)}
      </div>
    </section>

    <section id="関連用語">
      <h2 className={s.band} id="glossary-related"><span aria-hidden="true">◆</span> 関連キーワード（スキルツリー）</h2>
      <EoqTree lesson={lesson} questDomains={questDomains} />
      {journey && <JourneyNav journey={journey} />}
      <nav className={s.returns} aria-label="用語の探索に戻る">
        <Link href={domainUrl}>← 生産・工場のキーワード一覧へ</Link>
        <Link href="/#process-board">トップの7領域マップへ戻る</Link>
      </nav>
    </section>
    {children}
  </main>;
}
