import Link from "next/link";
import data from "@/data/stats-map-and-cases.json";
import { DialogueBubble } from "./DialogueSheet";
import { ChangeGraph, ControlCharts, Capability } from "./StatisticsFigures";
import s from "./IndustrialStatistics.module.css";

const { entryMap: map, foodCase: food, spinningSpcCase: yarn, spinningProductionConnection: floor } = data;

function EntryMap() {
  return <>
    <div className={s.hooks}>
      {map.openingHooks.map(hook => <Link key={hook.id}
        href={`/guides/${hook.targetSlug === food.slug ? "stat" : "qc"}/${hook.targetSlug}`}>
        <strong>{hook.quote}</strong>{hook.firstQuestion}
      </Link>)}
    </div>
    <h2>目的から選ぶ</h2>
    {map.purposeBranches.map(row => <details key={row.purpose}>
      <summary>{row.purpose}｜{row.question}</summary>
      <dl><dt>最初の確認</dt><dd>{row.firstCheck}</dd><dt>示すもの</dt><dd>{row.output}</dd></dl>
    </details>)}
    <h2>分析前の4つの問い</h2>
    <ol>{map.fourPreQuestions.map(q => <li key={q}>{q}</li>)}</ol>
    <h2>手法早見表</h2>
    {map.quickReferenceCollapsible.map(row => <details key={row.outcomeType}>
      <summary>{row.outcomeType}</summary>
      <p><strong>{row.independentExample}</strong></p><p>{row.notes}</p>
    </details>)}
  </>;
}

function Check({ item }: { item: typeof food.checkQuestion }) {
  return <>
    <h2>確認問題</h2><p>{item.question}</p>
    <details><summary>解答を確認する</summary>
      <p><strong>{item.answer}</strong></p><p>{item.explanation}</p>
    </details>
  </>;
}

function Food() {
  return <>
    <p>{food.doubt}</p>
    <div className={s.scroll} tabIndex={0} role="region" aria-label="食品の比較">
      <table><thead><tr><th>群</th><th>開始時</th><th>8週後</th><th>変化量</th></tr></thead>
        <tbody>{food.table.map(r => <tr key={r.group}><th scope="row">{r.group}</th>
          <td>{r.baseline}点</td><td>{r.week8}点</td><td>＋{r.change}点</td></tr>)}</tbody>
      </table>
    </div>
    {food.bodyParagraphs.slice(0,2).map(p => <p key={p}>{p}</p>)}
    <ChangeGraph />
    <p>{food.bodyParagraphs[2]}</p>
  </>;
}

function Spinning() {
  return <>
    <p>{yarn.doubt}</p><p>{yarn.unitNote}</p>
    <div className={s.scroll} tabIndex={0} role="region" aria-label="時刻別の切断強度">
      <table><caption>切断強度（cN/tex）</caption>
        <thead><tr><th>採取</th>{yarn.measurements[0]?.values.map((_, i) => <th key={i}>{i+1}本目</th>)}<th>平均</th><th>R</th></tr></thead>
        <tbody>{yarn.measurements.map(row => <tr key={row.time}><th scope="row">{row.time}</th>
          {row.values.map((v, i) => <td key={i}>{v.toFixed(1)}</td>)}<td>{row.mean.toFixed(2)}</td><td>{row.range}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <ControlCharts />
    <Capability />
  </>;
}

function Shopfloor() {
  return <>
    <Link href={`/guides/qc/${yarn.slug}`}>11時の管理図を確認する</Link>
    <h2>現場の5ステップ</h2>
    <ol>{floor.fiveStepShopfloorActions.map(step => {
      const [title, body] = step.split("：");
      return <li key={step}><strong>{title}：</strong>{body}</li>;
    })}</ol>
    <h2>交絡クイズ</h2>
    <p>{floor.confoundingQuiz.question}</p>
    <details><summary>判定と理由</summary>
      <p><strong>{floor.confoundingQuiz.answer}</strong></p><p>{floor.confoundingQuiz.explanation}</p>
    </details>
  </>;
}

type Page = "entryMap" | "foodCase" | "spinningSpcCase" | "spinningProductionConnection";

export default function IndustrialStatistics({ page }: { page: Page }) {
  const item = data[page];
  return <div className={s.paper}>
    <p className={s.meta}>{item.domainTag} ／ {item.linkedExams.join("・")} ／ 教材用の仮想例</p>
    {page === "entryMap" && <EntryMap />}
    {page === "foodCase" && <Food />}
    {page === "spinningSpcCase" && <Spinning />}
    {page === "spinningProductionConnection" && <Shopfloor />}
    {"dialogue" in item && <>
      <DialogueBubble speaker="kyu">{item.dialogue.kyu}</DialogueBubble>
      <DialogueBubble speaker="ai">{item.dialogue.ai}</DialogueBubble>
      <Check item={item.checkQuestion} />
    </>}
    {"relatedKeywords" in item && <p className={s.meta}>関連キーワード：{item.relatedKeywords.join(" ／ ")}</p>}
  </div>;
}
