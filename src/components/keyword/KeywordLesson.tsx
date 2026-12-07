import Image from "next/image";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { ReactNode } from "react";
import { UnitSteps, SkillTree, type Tree, type Unit } from "./LearningRoute";
import { MeanBars } from "./MeanBars";
import { LessonText } from "./LessonText";
import { JourneyMiniBar } from "./JourneyMap";
import type { JourneyMini } from "@/data/keyword-journey";
import domains from "@/data/domains.json";
import gaugeLayout from "@/data/gauge-sketch-layout.json";
import type { DialogueFigure, KeywordPlatform } from "@/data/keyword-platform";
import { glossaryIndexHref, indexHref, processTags, termCategories, themes, type TermDetail } from "@/data/term-hierarchy";
import { DomainPanorama, domainMapHref } from "./DomainPanorama";
import { AvailabilityExperiment, LessonQuestion } from "./KeywordActivities";
import styles from "./KeywordLesson.module.css";
const BatchExperiment = dynamic(() => import("./BatchExperiment"));
const InventoryExperiment = dynamic(() => import("./InventoryExperiment"));

type LessonLink = { href: string; label: string };
type Props = {
  journey?: JourneyMini;
  lesson: KeywordPlatform;
  term: TermDetail;
  links: { prerequisites: LessonLink[]; extensions: LessonLink[] };
  unit?: Unit;
  tree?: Tree;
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

function Sketch({ figure }: { figure: DialogueFigure }) {
  const rows = (gaugeLayout.rows as Partial<Record<string, number>>)[figure.asset];
  return <dd className={styles.sketch}><Image src={`/images/keyword/${figure.asset}.svg`}
    alt={figure.alt} width={rows ? gaugeLayout.width : 360}
    height={rows ? rows * gaugeLayout.rowHeight + gaugeLayout.footerHeight : 216}
    data-pixel-gauge={rows ? true : undefined} unoptimized /></dd>;
}

function ExchangePoints({items}:{items:string[]}) {
  return <div className={styles.checklist}>
    <h4>ここがポイント！</h4>
    <ul>{items.map(item=><li key={item}><ReviewCheckIcon /><span><LessonText text={item}/></span></li>)}</ul>
  </div>;
}

function Answer({text,link}:{text:string; link?:LessonLink | undefined}) {
  if (!link) return <LessonText text={text}/>;
  const [before,after] = text.split(link.label);
  return <>{before}<a className={styles.answerLink} href={link.href}>{link.label}</a>{after}</>;
}

function MetricComparison({rows,current,headings}:{rows: NonNullable<KeywordPlatform["comparison"]>; current: string; headings?:KeywordPlatform["tableHeadings"]}) {
  const indicator=(label:string,href:string|null)=>href===null ? <strong>{label}</strong> : href===current
    ? <strong className={styles.currentIndicator} aria-current="page">{label}</strong>
    : <Link href={href}>{label}</Link>;
  return <div className={styles.metrics} data-inventory={headings ? true : undefined}>
    <table className={styles.comparison}>
      <caption>関連指標の比較</caption>
      <thead><tr>{(headings ?? ["指標","対象","意味","単位"]).map(label=><th key={label} scope="col">{label}</th>)}</tr></thead>
      <tbody>{rows.map(([name,target,meaning,unit,href])=><tr key={name}><th scope="row">{indicator(name,href)}</th>
        <td>{target}</td><td>{meaning}</td><td>{unit}</td></tr>)}</tbody>
    </table>
    <div className={styles.metricList}><h3>関連指標の比較</h3>
      <ul>{rows.map(([name,target,meaning,unit,href])=><li key={name}>
        {headings ? <><div>{indicator(name,href)}</div>{[target,meaning,unit].map((cell,i)=><p key={i}><b>{headings[i+1]}：</b>{cell}</p>)}</> : <><div>{indicator(name,href)}<small>{target} ・ {unit}</small></div><p>{meaning}</p></>}
      </li>)}</ul>
    </div>
  </div>;
}

function RelatedList({ title, items }: { title: string; items: LessonLink[] }) {
  if (!items.length) return null;
  return <div><h3>{title}</h3><ul>{items.map(link => <li key={link.href}>
    <Link href={link.href}><span aria-hidden="true">→</span>{link.label}</Link>
  </li>)}</ul></div>;
}

export default function KeywordLesson({ lesson, term, links, unit, tree, journey, children }: Props) {
  const domain = term.domainId;
  const domainName = domain && (lesson.atlas ? ({"design-qa":"設計・品保",data:"データ・統計",csr:"CSR・倫理"} as Partial<typeof domains>)[domain] ?? domains[domain] : domains[domain]);
  const availability = term.termId === "term-013";
  const single = !!lesson.dialogue[0].perspective;
  const { simulator } = lesson;
  return (
    <main className={styles.main} data-reading={single ? "column" : undefined}>
      {domain && <DomainPanorama domain={domain} />}
      <div className={styles.sheet}>
        <nav aria-label="パンくずリスト" className={styles.crumbs} data-batch={lesson.atlas ? true : undefined}>
          {!single && <small>学習上の現在地</small>}
          {lesson.atlas && domain ? <ol><li><Link href="/">トップ</Link></li><li><Link href={domainMapHref(domain)}>{domainName}</Link></li><li aria-current="page">{lesson.term}</li></ol> : <ol><li><Link href="/">経営工学</Link></li>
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
            <p className={styles.english} lang="en">{lesson.english}</p>
            {lesson.reading && <p className={styles.meta}>読み：{lesson.reading}</p>}
            {!!lesson.alias?.length && <p className={styles.meta}>別名：{lesson.alias.join("、")}</p>}
          </div>
          <div><p className={styles.definition}><LessonText text={lesson.formalDefinition}/></p>
            {lesson.definitionSource && <p className={styles.source}>{lesson.definitionSource}</p>}
          </div>
          <div role="note" aria-label="要点と図解" className={styles.memo} id="図で理解する">
            <p><LessonText text={lesson.plainSummary}/></p>
            <Diagram diagram={lesson.diagram} availability={availability} />
          </div>
          <ul className={styles.tags} aria-label="工程・テーマ・関連資格">
            {term.processTags.map(process => <li key={process}><Link href={glossaryIndexHref({ process })}>{processTags[process]}</Link></li>)}
            {lesson.certifications.map(c => <li key={c}>{c}</li>)}
          </ul>
        </header>
        {lesson.workbench && <Chapter title="数値を動かして確かめる" headingId="batch-simulator">
          <BatchExperiment key={lesson.workbench} kind={lesson.workbench}/>
          {lesson.comparison && <MetricComparison rows={lesson.comparison} headings={lesson.tableHeadings} current={term.href}/>}
        </Chapter>}
        {lesson.inventory && <Chapter title="数値を動かして確かめる" headingId="inventory-simulator">
          <InventoryExperiment experiment={lesson.inventory} />
          {lesson.comparison && <MetricComparison rows={lesson.comparison} headings={lesson.tableHeadings} current={term.href} />}
        </Chapter>}
        {simulator && <Chapter title="数値を動かして確かめる" id="計算と結果の読み方" headingId="chapter-02">
          <AvailabilityExperiment simulator={simulator} />
          {lesson.comparison && <MetricComparison rows={lesson.comparison} current={term.href} />}
        </Chapter>}
        <Chapter emblem={single} title="ここが”トリノメ”！" lead={lesson.dialogueLead} id={simulator ? "トリノメのポイント" : "計算と結果の読み方"} headingId="chapter-01">
          <div id="使用シーン">
            {lesson.dialogue.map((pair, i) => {
              return <div className={styles.exchange} key={pair.cueQuestion} id={i === 0 ? (simulator ? "chapter-03" : "chapter-02") : undefined}>
                {pair.perspective && <h3 className={styles.perspective}>{pair.perspective}</h3>}
                <dl className={styles.dialogue}>
                  <div><dt><Image src="/images/mascots/v4/kyu_worry.png" alt="" width={58} height={58} />キュー</dt>
                    <dd>{pair.cueQuestion}</dd>{pair.questionFigure && <Sketch figure={pair.questionFigure} />}{pair.questionConclusion && <dd className={styles.sketch}><details className={styles.conclusion}><summary>結論</summary><strong>{pair.questionConclusion}</strong></details></dd>}</div>
                  <div><dt><Image src="/images/mascots/v4/ai_idea.png" alt="" width={58} height={58} />アイ</dt>
                    <dd><Answer text={pair.aiAnswer} link={pair.answerLink} /></dd>{pair.answerFigure && <Sketch figure={pair.answerFigure} />}</div>
                </dl>
                {pair.points && <ExchangePoints items={pair.points} />}
              </div>;
            })}
          </div>
        </Chapter>
        <Chapter emblem={single} title="確認クイズ" {...(availability ? {id:"availability-practice"} : {})} headingId={simulator ? "chapter-04" : "chapter-03"}>
          {lesson.quizzes.map((quiz, i) => <LessonQuestion key={i} quiz={quiz} number={i + 1} lettered={single} />)}
        </Chapter>
        <Chapter title={tree || lesson.atlas ? "関連用語（スキルツリー）" : "学習の道すじ"} id="関連用語" headingId="glossary-related">
          {lesson.atlas ? <nav className={styles.atlas} aria-label="関連用語（スキルツリー）"><strong aria-current="page">▶ {lesson.term}</strong>{lesson.atlas.map(g=><div key={g.label}><b>{g.label}</b><ul>{g.nodes.map(n=><li key={n.label}>{n.href ? <Link href={n.href}>{n.label}</Link> : n.label}</li>)}</ul></div>)}</nav> : tree ? <SkillTree tree={tree} /> : <div className={styles.related}>
            <RelatedList title="基礎・構成要素" items={links.prerequisites} />
            <p className={styles.currentTerm}><small>現在地</small>{lesson.term}</p>
            <RelatedList title="実務・応用へ広げる" items={links.extensions} />
          </div>}
          <nav id={availability ? "次に見るページ" : undefined} className={styles.returnLinks} aria-label="用語の探索に戻る">
            {domain && <Link href={domainMapHref(domain)}>← {domainName}の地図{single ? "へ" : "に"}戻る</Link>}
            {(tree || lesson.atlas) ? <Link href="/#process-board">トップの7領域マップへ戻る</Link> : <Link href={glossaryIndexHref()}>用語索引に戻る</Link>}
          </nav>
        </Chapter>
        {children}
      </div>
    </main>
  );
}
