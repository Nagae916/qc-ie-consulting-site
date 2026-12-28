import type { TermReviewData } from "@/lib/term-review";
import TermReview from "./TermReview";
import practical from "@/components/guide/PracticalGuide.module.css";
import Image from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { ReactNode } from "react";
import { UnitSteps, type Unit } from "./LearningRoute";
import { KeywordConnections } from "./KeywordConnections";
import { LessonMascot } from "./LessonMascot";
import { RelatedWords } from "./RelatedWords";
import { MeanBars } from "./MeanBars";
import { LessonText } from "./LessonText";
import { JourneyMiniBar } from "./JourneyMap";
import type { JourneyMini } from "@/data/keyword-journey";
import stations from "../../../public/images/fields/stations.json";
import { DomainBadges } from "./DomainBadges";
import type { DialogueFigure, KeywordPlatform } from "@/data/keyword-platform";
import type { TermDetail } from "@/data/term-hierarchy";
import { AvailabilityExperiment } from "./KeywordActivities";
import type { B03Workbench } from "./B03Experiment";
import type { B04Workbench } from "./B04Experiment";
import styles from "./KeywordLesson.module.css";
import { DefinitionFormula, PointSummary, QuestQuestion } from "./LessonQuest";
import quest from "./EoqLesson.module.css";
import { EoqFormula, EoqHint } from "./EoqLesson";
const EoqExperiment = dynamic(() => import("./EoqExperiment").then(m => m.EoqExperiment));
const MttrExperiment = dynamic(() => import("./MttrExperiment"));
const MtbfExperiment = dynamic(() => import("./MtbfExperiment"));
const ControlChartExperiment = dynamic(() => import("./ControlChartExperiment"));
const InventoryOptimizationExperiment = dynamic(() => import("./InventoryOptimizationExperiment"));
const SmedExperiment = dynamic(() => import("./SmedExperiment"));
const BullwhipExperiment = dynamic(() => import("./BullwhipExperiment"));
const ProcessCapabilityExperiment = dynamic(() => import("./ProcessCapabilityExperiment"));
const OeeExperiment = dynamic(() => import("./OeeExperiment"));
const QualityCostExperiment = dynamic(() => import("./QualityCostExperiment"));
const BatchExperiment = dynamic(() => import("./BatchExperiment"));
const B03Experiment = dynamic(() => import("./B03Experiment"));
const B04Experiment = dynamic(() => import("./B04Experiment"));
const InventoryExperiment = dynamic(() => import("./InventoryExperiment"));
const b03Workbenches = new Set<string>([
  "kanban",
  "variance-std-dev",
  "coefficient-of-variation",
  "boxplot-five-number",
  "safety-risk-assessment",
  "frequency-severity-rate",
]);
const b04Workbenches = new Set<string>([
  "histogram",
  "pareto-chart",
]);
const isB03Workbench = (kind: NonNullable<KeywordPlatform["workbench"]>): kind is B03Workbench => b03Workbenches.has(kind);
const isB04Workbench = (kind: NonNullable<KeywordPlatform["workbench"]>): kind is B04Workbench => b04Workbenches.has(kind);

type LessonLink = { href: string; label: string };
function TermGuideLink({ link }: { link: LessonLink | undefined }) {
  return link ? <p className={practical.crosslink}>
    <Link href={link.href}>詳しい用語解説・確認クイズはこちら → {link.label}</Link>
  </p> : null;
}

type Props = {
  anchorLinks?: Record<string, LessonLink>;
  review?: TermReviewData | undefined;
  journey?: JourneyMini;
  lesson: KeywordPlatform;
  term: TermDetail;
  links: { prerequisites: LessonLink[]; extensions: LessonLink[] };
  unit?: Unit;
  sketchSizes:Record<string,[number,number]>;
  children?: ReactNode;
};

function Chapter({ title, lead, id, headingId, children }: {
  title: string; lead?: string | undefined; id?: string; headingId: string; children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={headingId}>
      <h2 id={headingId} className={quest.band}><span aria-hidden="true">◆</span> {title}</h2>
      {lead && <p className={styles.dialogueLead}>{lead}</p>}
      {children}
    </section>
  );
}

function Diagram({ diagram, availability, qfd }: { diagram: KeywordPlatform["diagram"]; availability: boolean; qfd: boolean }) {
  if (diagram.kind === "motion") return null;
  if (diagram.kind === "illustration") {
    const src = `/images/keyword/${diagram.asset}.svg`;
    const art = <Image className={styles.conceptArt} src={src} alt={diagram.alt ?? diagram.lead} width={720} height={400} unoptimized />;
    const expandable = ["fmea-flow", "fta-tree", "qc-seven-tools", "hypothesis-rejection", "mrp", "scm", "toc",
      "capa", "quality-fraud-prevention", "engineering-ethics", "jit", "kpi-management", "dx",
      "abc-analysis", "design-review", "standardization"].includes(diagram.asset);
    return <figure id={qfd ? "qfd-table" : diagram.asset === "bom-tree" ? "図で理解する台車を親から子へたどる" : undefined}>
      {!diagram.formula && <figcaption id={qfd ? "qfd-example-title" : diagram.asset === "kpi-management" ? "ロジックモデルで因果を確認する" : undefined}>{diagram.lead}</figcaption>}
      {expandable
        ? <a className={styles.expandArt} href={src} target="_blank" rel="noopener noreferrer" title="図を原寸で開く（新しいタブ）">{art}</a>
        : art}
    </figure>;
  }
  const timeline = diagram.kind === "timeline";
  return (
    <figure>
      <figcaption id={availability ? "availability-concept-title" : undefined}>{diagram.lead}</figcaption>
      {diagram.kind === "mean-bars" ? <MeanBars segments={diagram.segments} unit={diagram.unit} axisLabel={diagram.axisLabel} meanLabel={diagram.meanLabel ?? "平均"} /> : <div className={styles.drawing}>
        {timeline && <div className={styles.track} aria-hidden="true">
          {diagram.segments.map((s, i) => <span key={i} data-kind={s.kind}
            style={{ flex: (s.value ?? 1) + " 1 0%" }} />)}
        </div>}
        <ol className={timeline ? styles.legend : styles.flow} aria-label={timeline ? "時間順の区間" : "工程の順序"}>
          {diagram.segments.map((s, i) => <li key={i}>
            <small data-kind={s.kind}>{String(i + 1).padStart(2, "0")}</small>
            <strong>{s.label}</strong>
            {s.value !== undefined && <span>{s.value}{diagram.unit}</span>}
          </li>)}
        </ol>
      </div>}
      {diagram.formula && <p>{diagram.formula}</p>}
    </figure>
  );
}

function ReviewCheckIcon() {
  return <svg aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" shapeRendering="crispEdges">
    <rect x="1" y="3" width="12" height="12" fill="#1C3B2B" />
    <rect x="3" y="5" width="8" height="8" fill="#F2E8CF" />
    <path fill="#E2C15A" d="M3 8h2v2h2V8h2V6h2V4h2V1h2v5h-2v2h-2v2H9v2H7v1H5v-2H3z" />
  </svg>;
}

function Sketch({ figure, size, conclusion }: {figure:DialogueFigure; size:[number,number]; conclusion?:string|undefined}) {
  return <dd className={styles.sketch}><Image src={`/images/keyword/${figure.asset}.svg`}
    alt={figure.alt} width={size[0]} height={size[1]} unoptimized />
    {figure.caption && <p className={styles.caption}>{figure.caption}</p>}
    {conclusion && <p className={styles.conclusion}><strong>{conclusion}</strong></p>}</dd>;
}

function ExchangePoints({items}:{items:string[]}) {
  return <PointSummary>
    <ul>{items.map(item=><li key={item}><ReviewCheckIcon /><span><LessonText text={item}/></span></li>)}</ul>
  </PointSummary>;
}

function Speech({ text }: { text: string }) {
  return <>{text.split(/((?:ピヨ|キュ)[。！？!?]」?)/u).map((part, i) => i % 2
    ? <span className={styles.ending} key={i}>{part}</span>
    : <LessonText key={i} text={part} />)}</>;
}

function DialogueText({ text, link }: { text: string; link?: LessonLink | undefined }) {
  // Explicit manuscript breaks take priority over punctuation inside quoted speech.
  const lead = text.includes("\n") ? text.split("\n", 1)[0]! : text.match(/^[^。！？]*[。！？]」?/u)?.[0] ?? text;
  const rest = text.slice(lead.length);
  function inline(part: string) {
    const at = link ? part.indexOf(link.label) : -1;
    if (!link || at < 0) return <Speech text={part} />;
    return <><Speech text={part.slice(0, at)} /><a className={styles.answerLink} href={link.href}>{link.label}</a><Speech text={part.slice(at + link.label.length)} /></>;
  }
  return <><strong>{inline(lead)}</strong>
    {rest.trim() && <span className={styles.dialogueSupport}>{inline(rest.trimStart())}</span>}</>;
}

function Perspective({text}:{text:string}) {
  const match=/^(視点[0-9０-９]+)([：:])\s*(.+)$/u.exec(text);
  return <h3 className={styles.perspective}>{match
    ? <><span className={styles.viewBadge}>{match[1]}<span className="sr-only">{match[2]}</span></span><span>{match[3]}</span></> : text}</h3>;
}

const simulationHeading = "数値シミュレーション例";

// Preserve MDX permalinks and the anchors for terms sharing one lesson.
const titleAnchors: Record<string, string> = {
  "term-027": "abc分析", "term-024": "在庫最適化", "term-073": "デザインレビュー", "term-045": "標準化",
  "term-048": "jit", "term-016": "smed", "term-064": "kpiマネジメント", "term-056": "dx",
  "term-015": "是正処置予防処置capa", "term-096": "品質不正防止", "term-097": "技術者倫理",
  "term-019": "mrp", "term-020": "scm", "term-094": "toc理論", "term-101": "ブルウィップ効果",
  "term-052": "qc七つ道具", "term-054": "工程能力", "term-017": "仮説検定スタディガイド",
  "term-074": "fmea", "term-075": "fta", "term-047": "oee",
  "term-087": "bcp", "term-008": "管理図",
  "term-255": "tqmスタディガイド", "term-006": "生産計画スタディガイド",
};
const perspectiveAnchors: Record<string, [string, string]> = {
  "term-004": ["required-quality", "design-quality"],
  "term-006": ["process-control", "labor-capacity"],
};

export default function KeywordLesson({ anchorLinks, lesson, review, term, unit, journey, sketchSizes, children }: Props) {
  const eoq = lesson.inventory?.kind === "eoq";
  const domain = term.domainId;
  const station = domain && stations[domain];
  const availability = term.termId === "term-013";
  const repair = lesson.workbench === "mttr";
  const motion = lesson.diagram.kind === "motion";
  const compact = lesson.format === "compact";
  const { simulator } = lesson;
  const bcp = term.termId === "term-087";
  const qfd = term.termId === "term-004";
  const studyGuide = ["term-255", "term-006", "term-017"].includes(term.termId);
  const bom = term.termId === "term-018";
  const numbered = [
    "term-074", "term-075", "term-047", "term-052", "term-054", "term-019",
    "term-020", "term-094", "term-101", "term-015", "term-096", "term-097",
    "term-048", "term-016", "term-064", "term-056",
    "term-027", "term-024", "term-073", "term-045",
  ].includes(term.termId) || bcp || bom || lesson.workbench === "control-chart";
  const perspectives = numbered ? ["5-実務上の問題点3つ", "6-対策改善策"]
    : perspectiveAnchors[term.termId]
    ?? [repair ? "修復にかかった時間を探る" : simulator ? "chapter-03" : "chapter-02"];
  // Sawtooth timing diagrams and the XYZ matrix teach a different view from the motion plot.
  const samePlot = eoq || simulator?.formulaId === "availability"
    || lesson.workbench === "safety-stock"
    || lesson.workbench === "coefficient-of-variation"
    || lesson.workbench === "boxplot-five-number"
    || lesson.workbench === "safety-risk-assessment"
    || lesson.workbench === "histogram"
    || lesson.workbench === "pareto-chart";
  return (
    <main className={`${quest.page} ${styles.lesson}`} id="main-content" data-term={term.termId} data-format={lesson.format}>
      <nav className={quest.crumb} aria-label="パンくずリスト">
        <Link href="/">トップ</Link> / {station && <><Link href={`/journeys/${domain}#keywords`}>{station.number} {station.name}</Link> / </>}
        <span aria-current="page">{lesson.term}</span>
      </nav>
      {journey && <div className={quest.route}><JourneyMiniBar journey={journey} currentHref={term.href}/></div>}
      {unit && station && <UnitSteps unit={unit} domain={station.name} />}
      <header className={quest.hero}>
        <div>
          <h1 id={titleAnchors[term.termId]}>{lesson.term}</h1>
          <p lang="en">{lesson.english}</p>
          {lesson.reading && <small>読み：{lesson.reading}</small>}
          {!!lesson.alias?.length && <small>別名：{lesson.alias.join("、")}</small>}
        </div>
        <div className={quest.meta}>
          {domain && <DomainBadges domainId={domain} secondaryDomains={term.secondaryDomains ?? []} />}
        </div>
      </header>
      <div role="note" aria-label="要点と図解" id="図で理解する">
        <p className={quest.lead} id={numbered ? "1-このキーワードの位置付け" : studyGuide ? "何を理解するキーワードか" : undefined}><LessonText text={review?.summary ? `${lesson.term}は、${review.summary}` : lesson.plainSummary}/></p>
        {eoq ? <EoqFormula lesson={lesson} /> : <DefinitionFormula lesson={lesson} numbered={numbered} bcp={bcp}>
          {lesson.diagram.kind === "illustration" && lesson.diagram.formula &&
            <p className={styles.formula}><strong>{lesson.diagram.lead}</strong>{lesson.diagram.formula}</p>}
          {availability && <div id="availability-concept-title" className={styles.memoExplanation}>
            <p>{lesson.diagram.lead}</p>{lesson.diagram.formula && <strong>{lesson.diagram.formula}</strong>}
          </div>}
        </DefinitionFormula>}
        {!samePlot && <Diagram diagram={lesson.diagram} availability={availability} qfd={qfd} />}
        {qfd && <TermGuideLink link={anchorLinks?.["qfd-example-title"]} />}
      </div>
      {term.termId === "term-012" && <div className={styles.reliability}>
        <p>全数が故障した場合のMTTFは、故障までの時間の合計を個数で割ります。電球の例では（720 ＋ 840 ＋ 900）÷ 3 ＝ 820時間です。</p>
        <Link href="/tools/availability-simulator">修復できる設備の稼働率をシミュレーターで確認する →</Link>
        <p>故障率が一定の指数分布を仮定した場合、1 FIT は10億時間当たり1件の故障に相当し、MTTF（時間）＝10<sup>9</sup> ÷ FIT値です。平均であって、個々の製品の保証寿命ではありません。</p>
        <p>交換品の寿命を表すMTTFと異なり、平均復旧時間（平均修復時間・MTTR）は故障後に設備を再び使えるようにするまでの時間の平均です。</p>
      </div>}
      {lesson.workbench && <Chapter title={simulationHeading} headingId="batch-simulator" {...(repair || motion ? {id:"計算と結果の読み方"} : {})}>
        {lesson.workbench === "inventory-optimization" ? <InventoryOptimizationExperiment conclusion={lesson.diagram.lead} />
          : lesson.workbench === "smed" ? <SmedExperiment conclusion={lesson.diagram.lead} />
          : lesson.workbench === "bullwhip-effect" ? <BullwhipExperiment conclusion={lesson.diagram.lead} />
          : lesson.workbench === "process-capability" ? <ProcessCapabilityExperiment conclusion={lesson.diagram.lead} />
          : lesson.workbench === "oee" ? <OeeExperiment conclusion={lesson.diagram.lead} />
          : lesson.workbench === "cost-of-quality" ? <QualityCostExperiment conclusion={lesson.diagram.lead} />
          : lesson.workbench === "control-chart" ? <ControlChartExperiment conclusion={lesson.diagram.lead} />
          : lesson.workbench === "mtbf" ? <MtbfExperiment conclusion={lesson.diagram.lead} />
          : lesson.workbench === "mttr" ? <MttrExperiment /> : isB04Workbench(lesson.workbench)
          ? <B04Experiment key={lesson.workbench} kind={lesson.workbench} />
          : isB03Workbench(lesson.workbench)
            ? <B03Experiment key={lesson.workbench} kind={lesson.workbench} />
            : <BatchExperiment key={lesson.workbench} kind={lesson.workbench} />}
        {lesson.workbench === "mtbf" && <div className={styles.reliability}>
          <Link href="/tools/availability-simulator">MTBFとMTTRを変えて稼働率を試す →</Link>
          <p>平均復旧時間（平均修復時間・MTTR）を使うと、故障と修復だけを考えた固有稼働率は MTBF ÷（MTBF ＋ MTTR）です。</p>
          <p>計画時間を基準にした設備稼働率は、実稼働時間を計画稼働時間で割ります。段取りや材料待ちも停止に含める場合、故障がなくてもこの値は下がります。</p>
        </div>}
        {!motion && <RelatedWords lesson={lesson} current={term.href} />}
      </Chapter>}
      {lesson.inventory && <Chapter title={simulationHeading} headingId="inventory-simulator" {...(eoq ? {id:"計算と結果の読み方"} : {})}>
        {lesson.inventory.kind === "eoq" ? <EoqExperiment /> : <>
          <InventoryExperiment kind={lesson.inventory.kind} />
          <RelatedWords lesson={lesson} current={term.href} />
        </>}
      </Chapter>}
      {simulator && <Chapter title={simulationHeading} id="計算と結果の読み方" headingId="chapter-02">
        <AvailabilityExperiment simulator={simulator} />
        <RelatedWords lesson={lesson} current={term.href} />
      </Chapter>}
      {term.termId === "term-012" && (
        <Chapter title="MTTFとMTBFの違い" headingId="mttf-vs-mtbf">
          <table className={practical.comparison} aria-labelledby="mttf-vs-mtbf">
            <thead><tr><th>比較</th><th>MTTF<br/>平均故障時間</th><th><Link href="/guides/qc/mtbf">MTBF<br/>平均故障間隔</Link></th></tr></thead>
            <tbody>
              <tr><th scope="row">対象例</th><td>故障したら交換する電球</td><td>修理して使い続ける包装機</td></tr>
              <tr><th scope="row">区間</th><td>使い始めから最初の故障まで</td><td>稼働開始・復旧から次の故障まで。修復時間を除く</td></tr>
              <tr><th scope="row">計算例</th><td>全数が故障した電球の寿命の合計 ÷ 個数</td><td>包装機の総稼働時間 ÷ 故障回数</td></tr>
            </tbody>
          </table>
        </Chapter>
      )}
      {term.termId === "term-011" && (
        <p className={practical.crosslink}><Link href="/guides/qc/mttf#mttf-vs-mtbf">MTTFとMTBFの違いを比較表で確認する</Link></p>
      )}
      <Chapter title="ここが“トリノメ”！" lead={lesson.dialogueLead} id={repair || motion || eoq ? "事例で理解する" : simulator ? "トリノメのポイント" : "計算と結果の読み方"} headingId="chapter-01">
        <div id="使用シーン">
          {qfd && <span id="読み方と使い方" />}
          {studyGuide && <span id="学習の観点" />}
          {lesson.dialogue.map((pair, i) => {
            return <div className={styles.exchange} key={pair.cueQuestion} id={perspectives[i]}>
              {pair.perspective && <Perspective text={pair.perspective} />}
              <dl className={`${quest.cast} ${styles.dialogue}`}>
                <div><dt><LessonMascot size={88} name="kyu" expression="worry" />キュー</dt>
                  <dd><DialogueText text={pair.cueQuestion} /></dd>{pair.questionFigure && <Sketch figure={pair.questionFigure} size={sketchSizes[pair.questionFigure.asset]!} conclusion={pair.questionConclusion} />}</div>
                <div><dt><LessonMascot size={88} name="ai" expression={compact ? "idea" : "magnifying"} />アイ</dt>
                  <dd><DialogueText text={pair.aiAnswer} link={pair.answerLink} /></dd>{pair.answerFigure && <Sketch figure={pair.answerFigure} size={sketchSizes[pair.answerFigure.asset]!} />}</div>
              </dl>
              {pair.points && <ExchangePoints items={pair.points} />}
              {anchorLinks && <TermGuideLink link={anchorLinks[perspectives[i]!]} />}
            </div>;
          })}
        </div>
      </Chapter>
      {bom && <span id="実務で押さえるポイント" />}
      {lesson.practice && <Chapter title="実務での使いどころ" headingId="practice" {...(numbered ? {id:"7-応用例企業事例"} : qfd || studyGuide ? {id:"実務試験での使い方"} : {})}>
        <ol className={quest.points} id={numbered ? "8-今後の展望" : qfd ? "どんな場面で使うか" : undefined}>
          {lesson.practice.map((item, i) => {
            const anchor = lesson.practiceAnchors?.[i];
            const [title, ...body] = item.split("：");
            const [before, focus, after] = body.join("：").split("==");
            return <li key={title} id={bom && i === 0 ? "どんな場面で使うか" : numbered && i === 2 ? "4-技術士答案で使うときの論点" : undefined}>
              {term.termId === "term-020" && i === 1 && <span id="ポストポーンメントで差別化を遅らせる" />}
              <h3 id={anchor ?? undefined}><span>0{i + 1}</span>{title}</h3>
              <p id={numbered && i === 2 ? "9-600字答案例" : undefined}>{before}<strong>{focus}</strong>{after}</p>
              {anchor && <TermGuideLink link={anchorLinks?.[anchor]} />}
            </li>;
          })}
        </ol>
      </Chapter>}
      {review ? <TermReview review={review} path={term.href} questions={lesson.quizzes}>
        <KeywordConnections term={term} lesson={lesson} journey={journey} />
        {children}
      </TermReview> : <>
        <Chapter title="QUEST CLEAR チャレンジ" {...(availability ? {id:"availability-practice"} : {})} headingId={simulator ? "chapter-04" : "chapter-03"}>
          <div className={quest.quiz}>
            {lesson.quizzes.map((quiz, i) => <QuestQuestion key={quiz.question} quiz={quiz} number={i + 1} openDefinition={compact} hint={eoq ? <EoqHint /> : undefined} />)}
          </div>
        </Chapter>
        {(qfd || studyGuide) && <span id="関連づけて覚える" />}
        {numbered && !bcp && <span id="10-関連キーワード" />}
        <KeywordConnections term={term} lesson={lesson} journey={journey} />
        {term.termId === "term-064" && <nav id="11-参考資料" aria-label="参考資料" className={quest.returns}>
          <a href="https://www.cdc.gov/tb-programs/php/evaluation/logic-model.html" target="_blank" rel="noopener noreferrer">CDC: Logic Models</a>
        </nav>}
        {term.termId === "term-020" && <nav id="11-参考資料" aria-label="参考資料" className={quest.returns}>
          <a href="https://sheffi.mit.edu/sites/sheffi.mit.edu/files/2021-12/Building%20a%20Resilient%20Supply%20Chain_2007.pdf" target="_blank" rel="noopener noreferrer">
            MIT Center for Transportation and Logistics: Building a Resilient Supply Chain
          </a>
        </nav>}
        {term.termId === "term-017" && <nav id="関連リンク" aria-label="関連リンク" className={quest.returns}>
          <Link href="/guides/stat/anova">ANOVA（分散分析）</Link>
          <Link href="/guides/stat/ancova">ANCOVA（共分散分析）</Link>
          <Link href="/guides/stat/mmrm">MMRM（反復測定混合モデル）</Link>
        </nav>}
        {children}
      </>}
    </main>
  );
}
