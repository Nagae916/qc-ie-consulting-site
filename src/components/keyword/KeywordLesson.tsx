import Image from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { ReactNode } from "react";
import { UnitSteps, type Tree, type Unit } from "./LearningRoute";
import { KeywordConnections } from "./KeywordConnections";
import { KeywordMetaBar } from "./KeywordMetaBar";
import { LessonMascot } from "./LessonMascot";
import { RelatedWords } from "./RelatedWords";
import { MeanBars } from "./MeanBars";
import { LessonText } from "./LessonText";
import { JourneyMiniBar } from "./JourneyMap";
import type { JourneyMini } from "@/data/keyword-journey";
import domains from "@/data/domains.json";
import type { DialogueFigure, KeywordPlatform } from "@/data/keyword-platform";
import { glossaryIndexHref, indexHref, termCategories, themes, type TermDetail } from "@/data/term-hierarchy";
import { DomainPanorama, domainMapHref } from "./DomainPanorama";
import { AvailabilityExperiment, LessonQuestion } from "./KeywordActivities";
import type { B03Workbench } from "./B03Experiment";
import type { B04Workbench } from "./B04Experiment";
import styles from "./KeywordLesson.module.css";
import type { QuestDomains } from "./EoqLesson";
const EoqLesson = dynamic(() => import("./EoqLesson"));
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
type Props = {
  questDomains?: QuestDomains;
  journey?: JourneyMini;
  lesson: KeywordPlatform;
  term: TermDetail;
  links: { prerequisites: LessonLink[]; extensions: LessonLink[] };
  unit?: Unit;
  tree?: Tree;
  sketchSizes:Record<string,[number,number]>;
  children?: ReactNode;
};

function Chapter({ title, emblem, lead, id, headingId, children }: {
  title: string; emblem?: boolean; lead?: string | undefined; id?: string; headingId: string; children: ReactNode;
}) {
  return (
    <section id={id} className={styles.chapter} aria-labelledby={headingId}>
      <div><h2 id={headingId} className={emblem ? styles.emblem : undefined}>{emblem && <svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30" fill="currentColor" shapeRendering="crispEdges">
        <path fillRule="evenodd" d="M11 4h10v2h4v3h2v4h1v6h-1v4h-2v3h-4v2H11v-2H7v-3H5v-4H4v-6h1V9h2V6h4z M11 6v2H8v3H6v10h2v3h3v2h10v-2h3v-3h2V11h-2V8h-3V6z"/>
        <path d="M15 0h2v10h-2zM15 22h2v10h-2zM0 15h10v2H0zM22 15h10v2H22z"/>
        <path fillRule="evenodd" d="M15 9h2v2h2v2h2v2h2v2h-2v2h-2v2h-2v2h-2v-2h-2v-2h-2v-2H9v-2h2v-2h2v-2h2z M15 12v2h-2v4h2v2h2v-2h2v-4h-2v-2z"/>
      </svg>}{title}</h2>{lead && <p className={styles.dialogueLead}>{lead}</p>}</div>
      <div className={styles.chapterBody}>{children}</div>
    </section>
  );
}

function Diagram({ diagram, availability }: { diagram: KeywordPlatform["diagram"]; availability: boolean }) {
  if(diagram.kind==="illustration") return <figure><figcaption>{diagram.lead}</figcaption><Image className={styles.conceptArt} src={`/images/keyword/${diagram.asset}.svg`} alt={diagram.lead} width={360} height={216} unoptimized /></figure>;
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
    <rect x="1" y="3" width="12" height="12" fill="#1A1A1A" />
    <rect x="3" y="5" width="8" height="8" fill="#FFFFFF" />
    <path fill="#F97316" d="M3 8h2v2h2V8h2V6h2V4h2V1h2v5h-2v2h-2v2H9v2H7v1H5v-2H3z" />
  </svg>;
}

function Sketch({ figure, size, conclusion }: {figure:DialogueFigure; size:[number,number]; conclusion?:string|undefined}) {
  return <dd className={styles.sketch}><Image src={`/images/keyword/${figure.asset}.svg`}
    alt={figure.alt} width={size[0]} height={size[1]} style={{maxWidth:size[0]}} unoptimized />{conclusion && <p className={styles.conclusion}><strong>{conclusion}</strong></p>}</dd>;
}

function ExchangePoints({items}:{items:string[]}) {
  return <div className={styles.checklist}>
    <h4>ここがポイント！</h4>
    <ul>{items.map(item=><li key={item}><ReviewCheckIcon /><span><LessonText text={item}/></span></li>)}</ul>
  </div>;
}

function DialogueText({ text, link }: { text: string; link?: LessonLink | undefined }) {
  const end = text.search(/[。！？]/u);
  const lead = end < 0 ? text : text.slice(0, end + 1);
  const rest = text.slice(lead.length);
  function inline(part: string) {
    const at = link ? part.indexOf(link.label) : -1;
    if (!link || at < 0) return <LessonText text={part} />;
    return <><LessonText text={part.slice(0, at)} /><a className={styles.answerLink} href={link.href}>{link.label}</a><LessonText text={part.slice(at + link.label.length)} /></>;
  }
  return <><strong className={styles.dialogueLeadSentence}>{inline(lead)}</strong>
    {rest.trim() && <span className={styles.dialogueSupport}>{inline(rest.trimStart())}</span>}</>;
}

function Perspective({text}:{text:string}) {
  const match=/^(視点[0-9０-９]+)([：:])\s*(.+)$/u.exec(text);
  return <h3 className={styles.perspective}>{match
    ? <><span className={styles.viewBadge}>{match[1]}<span className="sr-only">{match[2]}</span></span><span>{match[3]}</span></> : text}</h3>;
}

const simulationHeading = "数値シミュレーション例";

export default function KeywordLesson({ lesson, term, unit, tree, journey, sketchSizes, children, questDomains }: Props) {
  if (lesson.inventory?.kind === "eoq") {
    if (!questDomains) throw new Error("Missing EOQ quest domains");
    return <EoqLesson lesson={lesson} term={term} journey={journey} questDomains={questDomains}>{children}</EoqLesson>;
  }
  const domain = term.domainId;
  const trail = journey?.domain ?? domain;
  const domainName = trail && (({"design-qa":"設計・品保",data:"データ・統計",csr:"CSR・倫理"} as Partial<typeof domains>)[trail] ?? domains[trail]);
  const availability = term.termId === "term-013";
  const single = !!lesson.dialogue[0].perspective;
  const { simulator } = lesson;
  // Sawtooth timing diagrams and the XYZ matrix teach a different view from the motion plot.
  const samePlot = simulator?.formulaId === "availability"
    || lesson.workbench === "safety-stock"
    || lesson.workbench === "coefficient-of-variation"
    || lesson.workbench === "boxplot-five-number"
    || lesson.workbench === "safety-risk-assessment"
    || lesson.workbench === "histogram"
    || lesson.workbench === "pareto-chart";
  return (
    <main className={styles.main} data-reading={single ? "column" : undefined}>
      {domain && <DomainPanorama domain={domain} />}
      <div className={styles.sheet}>
        <nav aria-label="パンくずリスト" className={styles.crumbs} data-batch={lesson.atlas ? true : undefined}>
          {!single && <small>学習上の現在地</small>}
          {lesson.atlas && trail ? <ol><li><Link href="/">トップ</Link></li><li><Link href={domainMapHref(trail)}>{domainName}</Link></li><li aria-current="page">{lesson.term}</li></ol> : <ol><li><Link href="/">経営工学</Link></li>
            <li><Link href={glossaryIndexHref()}>用語索引</Link></li>
            <li><Link href={glossaryIndexHref({ category: term.category })}>{termCategories[term.category]}</Link></li>
            {term.theme && themes[term.theme] && <li><Link href={indexHref(term.field, term.theme)}>{themes[term.theme]?.name}</Link></li>}
            <li aria-current="page">{lesson.term}</li></ol>}
        </nav>
        {journey && <JourneyMiniBar journey={journey} currentHref={term.href}/>}
        {unit && domain && <UnitSteps unit={unit} domain={domains[domain]} />}
        <header className={styles.header}>
          <div className={styles.identity}>
            <h1>{lesson.term}</h1>
            <KeywordMetaBar term={term} />
            <p className={styles.english} lang="en">{lesson.english}</p>
            {lesson.reading && <p className={styles.meta}>読み：{lesson.reading}</p>}
            {!!lesson.alias?.length && <p className={styles.meta}>別名：{lesson.alias.join("、")}</p>}
          </div>
          <div><p className={styles.definition}><LessonText text={lesson.formalDefinition}/></p>
            {lesson.definitionSource && <p className={styles.source}>{lesson.definitionSource}</p>}
          </div>
          <div role="note" aria-label="要点と図解" className={styles.memo} id="図で理解する">
            <p><LessonText text={lesson.plainSummary}/></p>
            {!samePlot ? <Diagram diagram={lesson.diagram} availability={availability} /> : availability && <div id="availability-concept-title" className={styles.memoExplanation}>
              <p>{lesson.diagram.lead}</p>{lesson.diagram.formula && <p>{lesson.diagram.formula}</p>}
            </div>}
          </div>
        </header>
        {lesson.workbench && <Chapter title={simulationHeading} headingId="batch-simulator">
          {isB04Workbench(lesson.workbench)
            ? <B04Experiment key={lesson.workbench} kind={lesson.workbench} />
            : isB03Workbench(lesson.workbench)
              ? <B03Experiment key={lesson.workbench} kind={lesson.workbench} />
              : <BatchExperiment key={lesson.workbench} kind={lesson.workbench} />}
          <RelatedWords lesson={lesson} current={term.href} />
        </Chapter>}
        {lesson.inventory && <Chapter title={simulationHeading} headingId="inventory-simulator">
          <InventoryExperiment kind={lesson.inventory.kind} />
          <RelatedWords lesson={lesson} current={term.href} />
        </Chapter>}
        {simulator && <Chapter title={simulationHeading} id="計算と結果の読み方" headingId="chapter-02">
          <AvailabilityExperiment simulator={simulator} />
          <RelatedWords lesson={lesson} current={term.href} />
        </Chapter>}
        <Chapter emblem={single} title="ここが”トリノメ”！" lead={lesson.dialogueLead} id={simulator ? "トリノメのポイント" : "計算と結果の読み方"} headingId="chapter-01">
          <div id="使用シーン">
            {lesson.dialogue.map((pair, i) => {
              return <div className={styles.exchange} key={pair.cueQuestion} id={i === 0 ? (simulator ? "chapter-03" : "chapter-02") : undefined}>
                {pair.perspective && <Perspective text={pair.perspective} />}
                <dl className={styles.dialogue}>
                  <div><dt><LessonMascot name="kyu" expression="worry" />キュー</dt>
                    <dd><DialogueText text={pair.cueQuestion} /></dd>{pair.questionFigure && <Sketch figure={pair.questionFigure} size={sketchSizes[pair.questionFigure.asset]!} conclusion={pair.questionConclusion} />}</div>
                  <div><dt><LessonMascot name="ai" expression="idea" />アイ</dt>
                    <dd><DialogueText text={pair.aiAnswer} link={pair.answerLink} /></dd>{pair.answerFigure && <Sketch figure={pair.answerFigure} size={sketchSizes[pair.answerFigure.asset]!} />}</div>
                </dl>
                {pair.points && <ExchangePoints items={pair.points} />}
              </div>;
            })}
          </div>
        </Chapter>
        <Chapter emblem={single} title="確認クイズ" {...(availability ? {id:"availability-practice"} : {})} headingId={simulator ? "chapter-04" : "chapter-03"}>
          {lesson.quizzes.map((quiz, i) => <LessonQuestion key={i} quiz={quiz} number={i + 1} lettered={single} />)}
        </Chapter>
        <KeywordConnections term={term} tree={tree} groups={lesson.atlas} />
        {children}
      </div>
    </main>
  );
}
