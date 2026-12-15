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
import stations from "../../../public/images/fields/stations.json";
import { DomainBadges } from "./DomainBadges";
import type { DialogueFigure, KeywordPlatform } from "@/data/keyword-platform";
import type { TermDetail } from "@/data/term-hierarchy";
import { AvailabilityExperiment } from "./KeywordActivities";
import type { B03Workbench } from "./B03Experiment";
import type { B04Workbench } from "./B04Experiment";
import styles from "./KeywordLesson.module.css";
import { QuestQuestion, type QuestDomains } from "./LessonQuest";
import quest from "./EoqLesson.module.css";
const EoqLesson = dynamic(() => import("./EoqLesson"));
const MttrExperiment = dynamic(() => import("./MttrExperiment"));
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

function Diagram({ diagram, availability }: { diagram: KeywordPlatform["diagram"]; availability: boolean }) {
  if (diagram.kind === "illustration") return <figure>
    {!diagram.formula && <figcaption>{diagram.lead}</figcaption>}
    <Image className={styles.conceptArt} src={`/images/keyword/${diagram.asset}.svg`} alt={diagram.alt ?? diagram.lead} width={360} height={216} unoptimized />
    {diagram.formula && <figcaption className={styles.formula}><strong>{diagram.lead}</strong>{diagram.formula}</figcaption>}
  </figure>;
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
  return <div className={styles.checklist}>
    <h4>ここがポイント！</h4>
    <LessonMascot name="ai" expression="pointing" size={96} />
    <ul>{items.map(item=><li key={item}><ReviewCheckIcon /><span><LessonText text={item}/></span></li>)}</ul>
  </div>;
}

function Speech({ text }: { text: string }) {
  return <>{text.split(/((?:ピヨ|キュ)[。！？!?])/u).map((part, i) => i % 2
    ? <span className={styles.ending} key={i}>{part}</span>
    : <LessonText key={i} text={part} />)}</>;
}

function DialogueText({ text, link }: { text: string; link?: LessonLink | undefined }) {
  const end = text.search(/[。！？]/u);
  const lead = end < 0 ? text : text.slice(0, end + 1);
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

export default function KeywordLesson({ lesson, term, unit, tree, journey, sketchSizes, children, questDomains }: Props) {
  if (lesson.inventory?.kind === "eoq") {
    if (!questDomains) throw new Error("Missing EOQ quest domains");
    return <EoqLesson lesson={lesson} term={term} journey={journey} questDomains={questDomains}>{children}</EoqLesson>;
  }
  const domain = term.domainId;
  const station = domain && stations[domain];
  const availability = term.termId === "term-013";
  const repair = lesson.workbench === "mttr";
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
    <main className={`${quest.page} ${styles.lesson}`} id="main-content" data-repair={repair || undefined}>
      {/* Recolor warm warning ink only in legacy illustrations. Preserve source SVGs and transparency. */}
      <svg aria-hidden="true" width="0" height="0" className={styles.palette}>
        <defs>
          <filter id="lesson-sepia" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="
              0 .66 0 0 .35
              0 .72 0 0 .26
              0 .68 0 0 .17
              22 -22 0 0 -.35" />
            <feComposite in2="SourceGraphic" operator="atop" />
          </filter>
        </defs>
      </svg>
      <nav className={quest.crumb} aria-label="パンくずリスト">
        <Link href="/">トップ</Link> / {station && <><Link href={`/journeys/${domain}#keywords`}>{station.number} {station.name}</Link> / </>}
        <span aria-current="page">{lesson.term}</span>
      </nav>
      {journey && <div className={quest.route}><JourneyMiniBar journey={journey} currentHref={term.href}/></div>}
      {unit && station && <UnitSteps unit={unit} domain={station.name} />}
      <header className={quest.hero}>
        <div>
          <h1>{lesson.term}</h1>
          <p lang="en">{lesson.english}</p>
          {lesson.reading && <small>読み：{lesson.reading}</small>}
          {!!lesson.alias?.length && <small>別名：{lesson.alias.join("、")}</small>}
        </div>
        <div className={quest.meta}>
          {domain && !term.secondaryDomains?.length && <DomainBadges domainId={domain} />}
          <KeywordMetaBar term={term} />
        </div>
      </header>
      <div role="note" aria-label="要点と図解" id="図で理解する">
        <p className={quest.lead}><LessonText text={lesson.plainSummary}/></p>
        <div className={styles.definition}>
          <p><LessonText text={lesson.formalDefinition}/></p>
          {lesson.definitionSource && <small>{lesson.definitionSource}</small>}
        </div>
        {!samePlot ? <Diagram diagram={lesson.diagram} availability={availability} /> : availability && <div id="availability-concept-title" className={styles.memoExplanation}>
          <p>{lesson.diagram.lead}</p>{lesson.diagram.formula && <p>{lesson.diagram.formula}</p>}
        </div>}
      </div>
      {lesson.workbench && <Chapter title={simulationHeading} headingId="batch-simulator" {...(repair ? {id:"計算と結果の読み方"} : {})}>
        {lesson.workbench === "mttr" ? <MttrExperiment /> : isB04Workbench(lesson.workbench)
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
      <Chapter title="ここが“トリノメ”！" lead={lesson.dialogueLead} id={repair ? "事例で理解する" : simulator ? "トリノメのポイント" : "計算と結果の読み方"} headingId="chapter-01">
        <div id="使用シーン">
          {lesson.dialogue.map((pair, i) => {
            return <div className={styles.exchange} key={pair.cueQuestion} id={i === 0 ? (repair ? "修復にかかった時間を探る" : simulator ? "chapter-03" : "chapter-02") : undefined}>
              {pair.perspective && <Perspective text={pair.perspective} />}
              <dl className={`${quest.cast} ${styles.dialogue}`}>
                <div><dt><LessonMascot size={88} name="kyu" expression="worry" />キュー</dt>
                  <dd><DialogueText text={pair.cueQuestion} /></dd>{pair.questionFigure && <Sketch figure={pair.questionFigure} size={sketchSizes[pair.questionFigure.asset]!} conclusion={pair.questionConclusion} />}</div>
                <div><dt><LessonMascot size={88} name="ai" expression="magnifying" />アイ</dt>
                  <dd><DialogueText text={pair.aiAnswer} link={pair.answerLink} /></dd>{pair.answerFigure && <Sketch figure={pair.answerFigure} size={sketchSizes[pair.answerFigure.asset]!} />}</div>
              </dl>
              {pair.points && <ExchangePoints items={pair.points} />}
            </div>;
          })}
        </div>
      </Chapter>
      {lesson.practice && <Chapter title="実務での使いどころ" headingId="practice">
        <ol className={quest.points}>
          {lesson.practice.map((item, i) => {
            const [title, body = ""] = item.split("：");
            const [before, focus, after] = body.split("==");
            return <li key={title}><h3><span>0{i + 1}</span>{title}</h3><p>{before}<strong>{focus}</strong>{after}</p></li>;
          })}
        </ol>
      </Chapter>}
      <Chapter title="QUEST CLEAR チャレンジ" {...(availability ? {id:"availability-practice"} : {})} headingId={simulator ? "chapter-04" : "chapter-03"}>
        <div className={quest.quiz}>
          {lesson.quizzes.map((quiz, i) => <QuestQuestion key={quiz.question} quiz={quiz} number={i + 1} />)}
        </div>
      </Chapter>
      <KeywordConnections term={term} tree={tree} lesson={lesson} questDomains={questDomains} journey={journey} />
      {children}
    </main>
  );
}
