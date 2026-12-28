import practical from "@/components/guide/PracticalGuide.module.css";
import { siteIdentity } from "@/data/n-ie-lab";
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import dynamic from "next/dynamic";
import { LearningArticleHeader } from "@/components/guide/EditorialLearning";
import editorial from "@/components/guide/EditorialLearning.module.css";
import { buildPeAnswerReviews } from "@/lib/pe-answer-reviews";
import type { KeywordBrief } from "@/data/keyword-platform";
import termStyle from "@/components/guide/TermGuide.module.css";
import { themes, indexHref, displayTerm, termCategories, themeTags, glossaryIndexHref, type TermDetail, type TermIndexItem } from "@/data/term-hierarchy";
import { termLocationFragment, useTermReturnFocus } from "@/components/guide/useTermReturnFocus";
import { buildTermIndex, keywordsSummary, standalonePaths } from "@/data/keywords-summary";
import { pageLessons } from "@/lib/keyword-detail";
import { basicPracticeLinks } from "@/lib/basic-practice";
import { productionDialogues } from "@/lib/production-dialogue";
import type { Exercise } from "@/components/guide/BasicPractice";
import { resolveRelatedNotes, type RelatedNote } from "@/lib/related-notes";
import { NOTE_PROFILE_URL } from "@/data/social";
import { DomainIcon } from "@/components/site/DomainIcon";
import Link from "next/link";
import * as React from "react";
import { allGuides, type Guide } from "contentlayer/generated";
import { getMDXComponent } from "next-contentlayer2/hooks";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkRehype from "remark-rehype";
import rehypeKatex from "rehype-katex";
import rehypeSanitize from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeStringify from "rehype-stringify";

import { GUIDE_COMPONENTS, type GuideComponentMap } from "@/components/guide/registry.client";
import { SiteMeta } from "@/components/site/SiteMeta";
import {miniFor} from "@/lib/journeys";
import type {JourneyMini} from "@/data/keyword-journey";
const JourneyMiniBar=dynamic(()=>import("@/components/keyword/JourneyMap").then(m=>m.JourneyMiniBar));
import { isPublishedGuideStatus } from "@/lib/frontmatter-normalization";

// PR #32: 2027年1月まで凍結。既存の次ステップ導線と計測を維持する。
const frozenPilotPaths = new Set([
  "/guides/engineer/psi-management",
  "/guides/stat/anova",
  "/guides/qc/mttf",
  "/guides/qc/mtbf",
  "/guides/engineer/group-technology",
]);

const PeStudyLinks = dynamic(() => import("@/components/keyword/PeStudyLinks"));
const KeywordMetaBar = dynamic(() => import("@/components/keyword/KeywordMetaBar").then(m=>m.KeywordMetaBar));
import { buildTermReview, type TermReviewData } from "@/lib/term-review";
const TermReview = dynamic(() => import("@/components/keyword/TermReview"));
const EmbeddedKeywordQuiz = dynamic(() => import("@/components/guide/GuideQuiz").then(m=>m.EmbeddedKeywordQuiz));
const DialogueSheet = dynamic(() => import("@/components/guide/DialogueSheet"));
const ReliabilityDialogue = dynamic(() => import("@/components/guide/ReliabilityDialogue"));
const WorkshopTermIndex = dynamic(() => import("@/components/guide/WorkshopTermIndex"));
const BriefContent = dynamic(() => import("@/components/keyword/BriefContent"));
const GlossaryStudy = dynamic(() => import("@/components/guide/GlossaryStudy"));
const KeywordLesson = dynamic(() => import("@/components/keyword/KeywordLesson"));
const RelatedNotes = dynamic(() => import("@/components/guide/RelatedNotes"));
const StatisticsPractice = dynamic(() => import("@/components/guide/StatisticsPractice"));
const BasicPractice = dynamic(() => import("@/components/guide/BasicPractice"));

const practiceQuestions: Record<string, number> = {
  "/guides/stat/mean-median-mode": 1,
  "/guides/stat/variance-standard-deviation": 3,
  "/guides/engineer/coefficient-of-variation": 4,
};
type LessonPage = NonNullable<Awaited<ReturnType<typeof pageLessons>>[number]["lessonPage"]>;

type ExamKey = "qc" | "stat" | "engineer";
type GuidePageData = Pick<Guide,"title"|"exam"|"slug"|"description"|"layout"|"version"> & {_raw:{flattenedPath:string}};
type KnowledgeRelationKind = "prerequisite" | "together" | "application";
type KnowledgeRelation = {
  relation: KnowledgeRelationKind;
  href: string;
  title: string;
};

const EXAM_LABEL: Record<ExamKey, string> = {
  qc: "品質管理・QMS",
  stat: "統計・データ分析",
  engineer: "経営工学・技術士",
};

const THEME: Record<ExamKey, { accent: string; link: string; title: string; border: string; panel: string }> = {
  qc: {
    accent: "bg-[var(--tm-gold)]",
    link: "text-[var(--tm-muted)] hover:text-[var(--tm-ink)]",
    title: "text-[var(--tm-ink)]",
    border: "border-[var(--guide-rule)]",
    panel: "bg-transparent",
  },
  stat: {
    accent: "bg-sky-300/70",
    link: "text-sky-700 hover:text-sky-800",
    title: "text-sky-800",
    border: "border-sky-200",
    panel: "bg-sky-50",
  },
  engineer: {
    accent: "bg-emerald-300/70",
    link: "text-emerald-700 hover:text-emerald-800",
    title: "text-emerald-800",
    border: "border-emerald-200",
    panel: "bg-emerald-50",
  },
};

const knowledgeRelationLabels: Record<KnowledgeRelationKind, string> = {
  prerequisite: "先に理解する",
  together: "併せて理解する",
  application: "判断・適用に使う",
};

const normalizeKnowledgeRelations = (value: unknown, publishedUrls: Set<string>): KnowledgeRelation[] => {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const values = item as { relation?: unknown; href?: unknown; title?: unknown };
      const relation = String(values.relation ?? "") as KnowledgeRelationKind;
      const href = String(values.href ?? "").trim();
      const title = String(values.title ?? "").trim();
      if (!(relation in knowledgeRelationLabels) || !href.startsWith("/guides/") || !title || !publishedUrls.has(href)) return null;
      return { relation, href, title };
    })
    .filter((item): item is KnowledgeRelation => item !== null)
    .slice(0, 3);
};

const toExamKey = (v: unknown): ExamKey | null => {
  const s = String(v ?? "").toLowerCase().trim();
  if (s === "qc") return "qc";
  if (s === "stat" || s === "stats" || s === "statistics") return "stat";
  if (s === "engineer" || s === "pe" || s === "eng") return "engineer";
  return null;
};

function stablePath(g: GuidePageData): { exam: ExamKey; slug: string; url: string } {
  const raw = String(g._raw?.flattenedPath ?? "");
  const parts = raw.split("/");
  const rawExam = parts[1] ?? "";
  const rawSlug = parts[parts.length - 1] ?? "";
  const values = g as { exam?: unknown; slug?: unknown };
  const exam = toExamKey(values.exam) ?? toExamKey(rawExam) ?? "qc";
  const slug = String(values.slug ?? rawSlug).trim();
  return { exam, slug, url: `/guides/${exam}/${slug}` };
}

function formatYMD(v1?: unknown, v2?: unknown): string {
  const s = String(v1 ?? v2 ?? "").trim();
  if (!s) return "";
  const m = s.match(/^(\d{4})[-/](\d{2})[-/](\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  const t = Date.parse(s);
  if (!Number.isFinite(t)) return "";
  const d = new Date(t);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}

async function mdToHtml(mdxRaw: string): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkMath)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeKatex)
    .use(rehypeSanitize)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, { behavior: "wrap" })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(mdxRaw);
  return String(file);
}

export const getStaticPaths: GetStaticPaths = async () => {
  const seen = new Set<string>();
  const paths = allGuides
    .filter((g) => isPublishedGuideStatus((g as { status?: unknown }).status))
    .map((g) => stablePath(g))
    .filter(({ exam, slug }) => {
      const key = `${exam}/${slug}`;
      if (!exam || !slug || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .map(({ exam, slug }) => ({ params: { exam, slug } }));
  for(const href of standalonePaths){
    const [, ,exam,slug]=href.split("/");
    if(!slug || (exam!=="engineer" && exam!=="qc") || allGuides.some(g=>stablePath(g).url===href)) throw new Error("Conflicting standalone keyword (including drafts): "+href);
    paths.push({params:{exam,slug}});
  }
  return { paths, fallback: false };
};

export const getStaticProps: GetStaticProps<{
  guide: GuidePageData;
  exam: ExamKey;
  mdxCode: string | null;
  html: string | null;
  brief?: KeywordBrief;
  publishedYmd: string;
  updatedYmd: string;
  termIndex?: TermIndexItem[];
  pageTerms?: TermDetail[];
  exercise?: Exercise;
  exercises?: {href: string; title: string}[];
  lessonPage?: LessonPage;
  review?: TermReviewData;
  termJourneys?:Record<string,JourneyMini>;
  relatedKnowledge: KnowledgeRelation[];
  guideNotes?: RelatedNote[];
  doeSteps?: { href: string; label: string }[];
  caseLinks?: { href: string; title: string }[];
  reviewSeries?: { href: string; label: string; result: string | null }[];
}> = async ({ params }) => {
  const examParam = toExamKey(params?.exam);
  const slugParam = String(params?.slug ?? "").trim().toLowerCase();
  if (!examParam || !slugParam) return { notFound: true };

  const guide =
    allGuides.find((candidate) => {
      if (!isPublishedGuideStatus((candidate as { status?: unknown }).status)) return false;
      const { exam, slug } = stablePath(candidate);
      return exam === examParam && slug.toLowerCase() === slugParam;
    }) ?? null;

  const pathname="/guides/"+examParam+"/"+slugParam;
  if(!guide && !standalonePaths.includes(pathname)) return {notFound:true};
  const lessons=await pageLessons(pathname);
  const pageTerms=lessons.map(item=>item.term);
  const practiceProps = basicPracticeLinks(pathname);
  const primary=lessons.find(item=>item.term.href===pathname);
  const guideJourney=lessons.length===0?miniFor(pathname):undefined;
    const lessonProps=primary?.lessonPage ? {lessonPage:primary.lessonPage} : lessons.some(l=>l.journey) && !["/guides/engineer/keywords","/guides/engineer/keyword-priority-100"].includes(pathname)
    ? {termJourneys:Object.fromEntries(lessons.flatMap(l=>l.journey?[[l.term.href,l.journey]]:[]))} : guideJourney?{termJourneys:{[pathname]:guideJourney}}:{};
  if(!guide){
    const summary=keywordsSummary.find(item=>item.href===pathname);
    const body=primary?.body;
    if(!summary || (!body && !primary?.lessonPage)) throw new Error("Missing standalone guide: "+pathname);
    return {props:{...lessonProps, ...practiceProps,guide:{title:summary.title,exam:examParam,slug:slugParam,description:summary.summary,layout:"glossary",version:"1.0",_raw:{flattenedPath:pathname.slice(1)}},exam:examParam,mdxCode:null,html:typeof body === "string" ? await mdToHtml(body) : null,...(typeof body === "object" ? {brief:body} : {}),pageTerms,publishedYmd:summary.registeredOn??"",updatedYmd:"",relatedKnowledge:[]}};
  }

  // Complete lessons replace their MDX, including any embedded exercises.
  const isIndex = guide.url === "/guides/engineer/keywords";
  const replaced = isIndex || primary?.lessonPage?.lesson.inventory?.kind === "eoq"
    || primary?.lessonPage?.lesson.workbench === "mttr" || primary?.term.termId === "term-086"
    || primary?.lessonPage?.lesson.format === "compact";
  const mdxCode = replaced ? null : (guide as { body?: { code?: string } })?.body?.code ?? null;
  const html = replaced || mdxCode ? null : await mdToHtml(guide.body.raw);
  const guideDates = guide as {
    publishedAt?: unknown;
    updatedAtAuto?: unknown;
    updatedAt?: unknown;
    date?: unknown;
  };
  const publishedYmd = formatYMD(guideDates.publishedAt, guideDates.date);
  const updatedYmd = formatYMD(guideDates.updatedAtAuto ?? guideDates.updatedAt, guideDates.date);
  const publishedUrls = new Set(
    allGuides
      .filter((candidate) => isPublishedGuideStatus((candidate as { status?: unknown }).status))
      .map((candidate) => stablePath(candidate).url),
  );
  const relatedKnowledge = normalizeKnowledgeRelations(
    (guide as { knowledgeRelations?: unknown }).knowledgeRelations,
    publishedUrls,
  );

  const guideNotes = resolveRelatedNotes((guide as {relatedNotes?: unknown}).relatedNotes, NOTE_PROFILE_URL, pathname);
  const {title,exam,slug,description,layout,version,_raw} = guide;
  const pageGuide: GuidePageData = {title,exam,slug,description:description??"",layout:layout??"",version,_raw:{flattenedPath:_raw.flattenedPath}};
  const reviewSeries = layout === "editorial-learning" ? buildPeAnswerReviews().flatMap(group =>
    group.articles.filter(article => article.href.startsWith("/guides/engineer/2026-"))
      .map(article => ({ href: article.href, label: group.label, result: article.result }))
  ) : undefined;
  // The statistics dialogues and these cases can be released independently.
  const spc = "/guides/qc/control-limits-vs-spec-limits";
  const dialogues = [
    "/guides/stat/sum-of-squares-df-chi-square-variance",
    "/guides/stat/slr-sum-of-squares-and-f-t-test",
  ];
  const sources = [...dialogues, "/guides/stat/variance-covariance-correlation", "/guides/qc/reliability",
    "/guides/qc/stat-methods", "/guides/engineer/control-chart", "/guides/engineer/process-capability"];
  const targets = pathname === spc ? [...dialogues] : sources.includes(pathname) ? [spc] : [];
  const doe = [
    { href: "/guides/qc/one-way-anova-and-experimental-error", label: "D01｜一元配置" },
    { href: "/guides/qc/two-way-anova-interaction-pooling-random-model", label: "D02｜二元配置" },
    { href: "/guides/qc/effective-replications", label: "D03｜有効反復数" },
    { href: "/guides/qc/randomized-block-and-split-plot-design", label: "D04｜乱塊法・分割法" },
    { href: "/guides/qc/orthogonal-array-l8-confounding-and-ne", label: "D05｜直交配列表" },
  ];
  const doeSteps = doe.some(step => step.href === pathname) ? doe : undefined;
  const fDistribution = "/guides/stat/f-distribution-reciprocal-lower-tail";
  if (doeSteps) {
    // D03 already links to S01 and R03 in its original text.
    if (pathname !== "/guides/qc/effective-replications") targets.push(...dialogues);
    targets.push(fDistribution);
  } else if (pathname === fDistribution || dialogues.includes(pathname) || pathname === "/guides/qc/stat-methods") {
    for (const { href } of doe) {
      if (dialogues.includes(pathname) && href === "/guides/qc/effective-replications") continue;
      targets.push(href);
    }
  }
  for (const { href, reviews } of Object.values(productionDialogues)) {
    if (reviews.includes(pathname)) targets.push(href);
  }
  const caseLinks = targets.flatMap(href => {
    const target = allGuides.find(g => stablePath(g).url === href && isPublishedGuideStatus(g.status));
    return target ? [{ href, title: target.title }] : [];
  });
  const review = buildTermReview(pathname, primary?.term);
  const indexProps = isIndex ? {termIndex:buildTermIndex()} : pageTerms.length ? {pageTerms} : {};
  return { props: { ...indexProps, ...lessonProps, ...practiceProps, ...(review ? { review } : {}), ...(doeSteps ? { doeSteps } : {}), ...(caseLinks.length ? { caseLinks } : {}), ...(reviewSeries ? { reviewSeries } : {}), guide:pageGuide, exam: examParam, mdxCode, html, publishedYmd, updatedYmd, relatedKnowledge,
    ...(guideNotes.length ? {guideNotes} : {}) }, revalidate: 60 };
};

export default function GuidePage({
  guide,
  exam,
  mdxCode,
  html,
  brief,
  publishedYmd,
  updatedYmd,
  relatedKnowledge,
  guideNotes,
  caseLinks,
  doeSteps,
  reviewSeries,
  termIndex,
  pageTerms,
  exercise,
  exercises,
  lessonPage,
  review,
  termJourneys,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const { url } = stablePath(guide);
  // Preserve the SEO pilot's original theme while the other study guides share the paper palette.
  const theme = exam === "stat" && !review ? THEME.qc : THEME[exam];
  const guideMeta = guide as { slug?: unknown; description?: unknown; version?: unknown; status?: unknown; layout?: unknown };
  const lessonLayout = ["/guides/qc/mttr", "/guides/qc/mtbf", "/guides/qc/mttf", "/guides/qc/availability", "/guides/engineer/control-chart", "/guides/engineer/qfd", "/guides/engineer/bom"].includes(url);
  useTermReturnFocus(url);
  const [fragment,setFragment]=React.useState("");
  React.useEffect(()=>{
    function read(){setFragment(termLocationFragment(location.hash))}
    read();window.addEventListener("hashchange",read);return ()=>window.removeEventListener("hashchange",read);
  },[url]);
  const pageTerm = pageTerms?.find(t=>t.href===url);
  const selectedTerm = pageTerms?.find(t=>t.href===url+"#"+fragment) ?? pageTerm;

  // Selecting an alias can reflow the breadcrumb and tags after the browser's initial hash scroll.
  React.useEffect(() => {
    if (!fragment || !selectedTerm?.href.endsWith("#" + fragment) || lessonPage) return;
    const target = document.getElementById(fragment);
    if (target) target.scrollIntoView({ block: "start", behavior: "instant" });
  }, [fragment, selectedTerm?.href, lessonPage]);
  const notes = [...new Map([...(selectedTerm?.relatedNotes ?? []), ...(guideNotes ?? [])].map(note => [note.url, note])).values()];
  const noteSection = notes.length ? <RelatedNotes notes={notes} /> : null;
  const term = selectedTerm ?? (pageTerms?.length===1 ? pageTerms[0] : undefined);
  // Keep historical MDX title fragments on the single page heading.
  const articleAnchors: Record<string, string> = {
    "/guides/engineer/psi-management": "psi管理",
    "/guides/engineer/group-technology": "gtグループテクノロジー",
    "/guides/stat/anova": "anova分散分析",
    "/guides/stat/mmrm": "mmrm反復測定混合モデル",
  };
  const qualityStandards = url === "/guides/qc/how-to-set-quality-standards";
  const isStatisticsPractice = guide.layout === "statistics-practice";
  const crumbs: [string, string][] | null = exercise ? [
    ["資格ロードマップ", "/roadmaps/pe-ie"],
    ...(exercise.terms.length ? [[exercise.field, "/guides/engineer/basic-practice#" + exercise.field] as [string, string]] : []),
    [guide.title, url]
  ] : isStatisticsPractice ? [
    ["トップ", "/"], ["資格マップ", "/#exam-quest"], ["統計検定の学習ロードマップ", "/roadmaps/statistics"], [guide.title, url]
  ] : qualityStandards ? [
    ["ホーム", "/"], ["ガイド", "/guides"], ["品質管理", "/guides/qc"], [guide.title, url]
  ] : reviewSeries ? [
    ["ホーム", "/"], ["資格マップ", "/#exam-quest"], ["技術士（経営工学部門）の学習ロードマップ", "/roadmaps/pe-ie"], [guide.title, url]
  ] : term && lessonPage?.lesson.inventory?.kind === "eoq" ? [
    ["トップ","/"],["02 生産・工場","/journeys/production#keywords"],[term.label,term.href]
  ] : term ? [
    ["ホーム","/"],["用語索引",indexHref()],
    [termCategories[term.category],glossaryIndexHref({category:term.category})],[displayTerm(term.label),term.href]
  ] : null;
  const legacyExamHref=exam==="qc"?indexHref("quality","qms"):`/guides/${exam}`;
  const result = reviewSeries?.find(article => article.href === url)?.result ?? null;
  const description = typeof guideMeta.description === "string" ? guideMeta.description : "";
  const isEditorialLearning = guideMeta.layout === "editorial-learning";

  const MDX = React.useMemo(()=>mdxCode ? getMDXComponent(mdxCode) : ()=>null,[mdxCode]);
  const components = React.useMemo(() => (term ? {...GUIDE_COMPONENTS, GuideQuiz:EmbeddedKeywordQuiz} : GUIDE_COMPONENTS) as GuideComponentMap, [term]);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: guide.title,
      description,
      datePublished: publishedYmd || undefined,
      dateModified: updatedYmd || undefined,
      author: { "@type": "Organization", name: siteIdentity.name },
      publisher: { "@type": "Organization", name: siteIdentity.name },
      mainEntityOfPage: `https://n-ie-qclab.com${url}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs ? crumbs.map(([name,href],i)=>({"@type":"ListItem",position:i+1,name,item:"https://n-ie-qclab.com"+href})) : [
        { "@type": "ListItem", position: 1, name: "ホーム", item: "https://n-ie-qclab.com/" },
        { "@type": "ListItem", position: 2, name: "ガイド", item: "https://n-ie-qclab.com/guides" },
        { "@type": "ListItem", position: 3, name: EXAM_LABEL[exam], item: "https://n-ie-qclab.com"+legacyExamHref },
        { "@type": "ListItem", position: 4, name: guide.title, item: `https://n-ie-qclab.com${url}` },
      ],
    },
  ];

  const caseNav = caseLinks && <nav aria-label="関連事例・対話教材" className="mx-auto my-6 max-w-3xl">
    {caseLinks.map(({ href, title }) => <Link key={href} href={href}
      className="block font-semibold text-[#1c3b2b] underline underline-offset-4">{title}</Link>)}
  </nav>;

  if (guide.layout === "dialogue-sheet") {
    return <>
      <SiteMeta title={guide.title} description={description} path={url} type="article" jsonLd={jsonLd} />
      <DialogueSheet title={guide.title} exam={exam}>
        <MDX components={components} />
        {doeSteps && <nav aria-label="実験計画法の学習順">
          {doeSteps.map(step => step.href === url
            ? <strong key={step.href} aria-current="page">{step.label}</strong>
            : <Link key={step.href} href={step.href}>{step.label}</Link>)}
        </nav>}
        {caseNav}
      </DialogueSheet>
    </>;
  }

  if (termIndex) {
    return <main id="main-content">
      <SiteMeta title="キーワード検索" path={url} description="経営工学の用語を名称・略称や7つの領域から検索できます。" />
      <WorkshopTermIndex entries={termIndex} />
    </main>;
  }

  if (exercise) {
    return <>
      <SiteMeta title={guide.title} description={description} path={url} type="article" jsonLd={jsonLd} />
      <BasicPractice title={guide.title} exercise={exercise}>
        <MDX components={components} />
        {caseNav}
      </BasicPractice>
    </>;
  }

  if (isStatisticsPractice && crumbs) {
    return <>
      <SiteMeta title={guide.title} description={description} path={url} type="article" jsonLd={jsonLd} />
      <StatisticsPractice title={guide.title} crumbs={crumbs}><MDX components={components} /></StatisticsPractice>
    </>;
  }

  const basicLinks = exercises && <nav aria-label="この用語を使う基礎演習" className="mx-auto my-8 max-w-3xl border-t border-[#6c5640] pt-4">
    <h2 className="font-bold text-[#1c3b2b]">この用語を使う基礎演習</h2>
    {exercises.map(e => <Link key={e.href} href={e.href} className="mt-2 block text-[#4a6252] underline">{e.title}</Link>)}
  </nav>;
  const question = practiceQuestions[url];
  const peStudyLinks = pageTerm?.certifications?.some(c => c.certId === "pe-ie")
    && !frozenPilotPaths.has(url) && <PeStudyLinks source={url} />;
  const practiceLink = question && <nav aria-label="関連演習" className="mx-auto my-6 max-w-3xl">
    <Link className="font-semibold text-[#1c3b2b] underline underline-offset-4" href={`/guides/stat/grade2-original-practice#q${question}`}>
      統計検定2級 オリジナル練習問題（Q{question}）
    </Link>
  </nav>;

  // Keep the original sibling positions for React-generated quiz IDs on the pilot pages.
  const studyLinks = peStudyLinks ? <>{peStudyLinks}{practiceLink}</> : practiceLink;

  if (lessonPage && pageTerm) {
    return <>
      <SiteMeta title={guide.title} description={description} path={url} type="article" jsonLd={jsonLd} />
      <KeywordLesson review={review} key={pageTerm.termId} {...lessonPage} term={pageTerm}>
        {(mdxCode || html) && <aside aria-label="補足資料と出典" className="prose max-w-none">
          {mdxCode && !lessonPage.inlineSupplement ? <details><summary>補足資料と出典</summary><MDX components={{...components,h1:"h2"}} /></details> : mdxCode ? <MDX components={components} /> : <div dangerouslySetInnerHTML={{__html:html ?? ""}} />}
        </aside>}
        {(!lessonPage.lesson.dialogue[0].perspective || lessonPage.lesson.workbench === "mttr" || lessonPage.lesson.practiceAnchors || lessonPage.lesson.format === "compact") &&
          <GlossaryStudy key={selectedTerm?.termId} term={selectedTerm ?? pageTerm} recordOnly />}
        {studyLinks}
        {basicLinks}
        {caseNav}
        <KnowledgeRelations items={relatedKnowledge} />
        {noteSection}
      </KeywordLesson>
    </>;
  }

  if (isEditorialLearning) {
    return (
      <main id="main-content" className={editorial.page}>
        <SiteMeta title={result ? `${guide.title}｜${result}` : guide.title} description={description} path={url} type="article" jsonLd={jsonLd} />
        <div className={editorial.meta}>
          <nav aria-label="パンくず">
            {crumbs?.map(([name, href], index) => (
              <React.Fragment key={href}>
                {index > 0 && <span aria-hidden="true"> / </span>}
                {href === url ? <span aria-current="page">{name}</span> : <Link href={href}>{name}</Link>}
              </React.Fragment>
            ))}
          </nav>
          <p>{updatedYmd && `更新 ${updatedYmd}`}{guideMeta.version ? ` / v${String(guideMeta.version)}` : ""}</p>
        </div>
        <LearningArticleHeader title={guide.title} result={result} />
        {guide.slug === "study-strategy" ? (
          <article className={editorial.strategy}><MDX components={components} /></article>
        ) : mdxCode ? <MDX components={components} /> : <div dangerouslySetInnerHTML={{ __html: html ?? "" }} />}
        <nav className={editorial.series} aria-label="2026年度の復元答案レビュー">
          {reviewSeries?.map(({ href, label }) => href === url
            ? <span key={href} aria-current="page">{label}</span>
            : <Link key={href} href={href}>{label}</Link>
          )}
          <Link href="/roadmaps/pe-ie#answer-reviews">技術士の学習ロードマップへ戻る</Link>
        </nav>
        <KnowledgeRelations items={relatedKnowledge} />
        {noteSection}
      </main>
    );
  }

  return (
    <main className={`mx-auto max-w-3xl px-4 py-8 ${brief ? `${practical.paper} ${termStyle.briefPage}` : qualityStandards || articleAnchors[url] ? practical.paper : ""} ${lessonLayout ? termStyle.maintenance : ""}`}>
      <SiteMeta
        title={url === "/guides/engineer/psi" ? "PSI管理スタディガイド｜技術士試験の要点" : guide.title}
        description={description}
        path={url}
        type="article"
        jsonLd={jsonLd}
      />

      {crumbs ? <nav aria-label="パンくず" className="mb-4 flex flex-wrap gap-x-2 text-sm leading-6">{crumbs.map(([name,href],i)=><React.Fragment key={i}>{i>0&&<span aria-hidden="true">›</span>}{i===crumbs.length-1?<span aria-current="page">{name}</span>:<a href={href} className="text-teal-800 underline">{name}</a>}</React.Fragment>)}</nav> : <Breadcrumb exam={exam} title={guide.title} themeLink={theme.link} />}

      {termJourneys?.[term?.href??url] && <JourneyMiniBar journey={termJourneys[term?.href??url]!} currentHref={term?.href??url}/>}
      {!brief && !lessonLayout && <div className={`mb-3 h-1 w-full rounded-t-2xl ${theme.accent}`} />}
      <h1 id={url === "/guides/engineer/control-chart" ? "管理図" : articleAnchors[url]} className={`text-2xl font-extrabold md:text-3xl ${theme.title}`}>{term?.domainId && <span className="mr-2"><DomainIcon domain={term.domainId} size={28}/></span>}{lessonLayout && /(?:時間|間隔)（.*）$/u.test(guide.title) ? <>{guide.title.replace(/(時間|間隔)（.*$/u, "")}<wbr/><span>{guide.title.match(/(時間|間隔)（.*$/u)?.[0]}</span></> : lessonLayout && pageTerm ? displayTerm(pageTerm.label) : guide.title}</h1>

      {term && <KeywordMetaBar term={term} />}
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">
        {term && <nav aria-label="用語の分類" className={lessonLayout ? termStyle.tags : "flex flex-wrap gap-x-3 gap-y-1 text-sm text-teal-800 underline"}>
          <a data-primary href={glossaryIndexHref({category:term.category})}>{termCategories[term.category]}</a>
          {term.themeTags.map(tag=><a key={tag} href={glossaryIndexHref({tag})}>{themeTags[tag]}</a>)}
          {term.theme && <a href={indexHref(term.field,term.theme)}>{themes[term.theme]!.name}</a>}
        </nav>}
        <span suppressHydrationWarning>{updatedYmd ? `更新: ${updatedYmd}` : ""}</span>
        {guideMeta.version ? <span className="ml-2">v{String(guideMeta.version)}</span> : null}
      </div>

      <article className={`prose prose-neutral mt-6 max-w-none ${(lessonLayout || term?.theme==="reliability") ? termStyle.lesson : ""} ${guideMeta.layout==="glossary" ? termStyle.glossary : ""}`}>
        {url === "/guides/engineer/group-technology" && <>
          <p><strong>グループテクノロジー（GT）は、似た部品を部品ファミリーにまとめ、工程や治工具を共用して多品種少量生産の段取り替えを減らす手法です。</strong></p>
          <dl>
            <dt>分類コード</dt>
            <dd>Opitz法などで形状や寸法、材質などを符号化し、設計を流用できる部品を探します。</dd>
            <dt>加工経路分析</dt>
            <dd>各部品がどの設備をどの順序で通るかを調べ、加工の共通性から部品ファミリーを作ります。</dd>
            <dt>セル生産</dt>
            <dd>部品群に必要な設備を近くに配置し、移動や待ちを減らします。GTは分類の考え方で、セル生産はその応用の一つです。</dd>
          </dl>
          <p><Link href="/guides/production">生産管理ガイドで工程設計の全体像を見る</Link></p>
        </>}
        {brief ? <BriefContent brief={brief} summary={description} />
          : mdxCode ? <MDX components={components} /> : <div dangerouslySetInnerHTML={{ __html: html ?? "" }} />}
      </article>

      {url === "/guides/qc/reliability" && <ReliabilityDialogue />}
      {term && !review && <GlossaryStudy key={term.termId} term={term} />}
      {studyLinks}
      {basicLinks}
      {caseNav}
      <KnowledgeRelations items={relatedKnowledge} />
      {noteSection}

      {review && <TermReview key={url} path={url} review={review}>
        {term && <GlossaryStudy term={term} showQuiz={false} />}
      </TermReview>}
      {!term && !review && <GuideBackLinks exam={exam} currentUrl={url} theme={theme} />}
    </main>
  );
}

function KnowledgeRelations({ items }: { items: KnowledgeRelation[] }) {
  if (items.length === 0) return null;
  return (
    <aside className="mx-auto mt-10 max-w-3xl border-y border-slate-200 py-6" aria-labelledby="related-knowledge-title">
      <h2 id="related-knowledge-title" className="text-lg font-bold text-slate-900">関連する知識</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">今の内容とどうつながるかを確認しながら、次に読む知識を選べます。</p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {items.map((item) => (
          <li key={`${item.relation}-${item.href}`}>
            <span className="block text-xs font-bold text-slate-500">{knowledgeRelationLabels[item.relation]}</span>
            <Link href={item.href} className="mt-1 inline-block text-sm font-bold text-teal-700 underline decoration-teal-200 underline-offset-4">
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function Breadcrumb({ exam, title, themeLink }: { exam: ExamKey; title: string; themeLink: string }) {
  return (
    <nav className="mb-4 text-sm text-gray-500" aria-label="パンくず">
      <Link href="/" className="underline">
        ホーム
      </Link>
      <span aria-hidden="true"> / </span>
      <Link href="/guides" className="underline">
        ガイド
      </Link>
      <span aria-hidden="true"> / </span>
      <Link href={exam==="qc"?indexHref("quality","qms"):`/guides/${exam}`} className={`underline ${themeLink}`}>
        {EXAM_LABEL[exam]}
      </Link>
      <span aria-hidden="true"> / </span>
      <span className="text-gray-700">{title}</span>
    </nav>
  );
}

function GuideBackLinks({
  exam,
  currentUrl,
  theme,
}: {
  exam: ExamKey;
  currentUrl: string;
  theme: { border: string; panel: string; link: string };
}) {
  const learningMapHref = "/guides/engineer/learning-map";
  const isLearningMapPage = currentUrl === learningMapHref;
  const links = [
    {
      title: isLearningMapPage ? "経営工学 学習マップを見直す" : "経営工学 学習マップへ戻る",
      description: "品質管理・統計・技術士演習のつながりを確認する",
      href: learningMapHref,
    },
    {
      title: `${EXAM_LABEL[exam]}のガイド一覧へ戻る`,
      description: "同じカテゴリのガイドへ戻る",
      href: `/guides/${exam}`,
    },
    {
      title: "トップページへ戻る",
      description: "当ラボの入口へ戻る",
      href: "/",
    },
  ];

  return (
    <section className={`mt-10 rounded-2xl border ${theme.border} ${theme.panel} p-5`}>
      <h2 className="text-lg font-bold text-slate-900">次に見るページ</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        学習中に迷ったら、学習マップ・カテゴリ一覧・トップページへ戻れます。
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {links.map((item) => (
          <Link key={item.href} href={item.href} className="rounded-lg border border-[var(--guide-rule)] bg-transparent p-4 hover:border-[var(--tm-muted)]">
            <span className={`text-sm font-bold ${theme.link}`}>{item.title}</span>
            <span className="mt-2 block text-xs leading-5 text-slate-600">{item.description}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
