import { useId, useState, type ReactNode } from "react";
import Link from "next/link";
import type { KeywordPlatform } from "@/data/keyword-platform";
import type { DomainId } from "@/data/keywords-summary";
import type { TermDetail } from "@/data/term-hierarchy";
import type { JourneyMini } from "@/data/keyword-journey";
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
  return <fieldset>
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
      {selected !== null && <div key={selected} className={s.feedback} data-result={correct ? "correct" : "incorrect"}>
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
      <h2 className={s.band} id="glossary-related"><span aria-hidden="true">◆</span> 次の関連クエスト</h2>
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
