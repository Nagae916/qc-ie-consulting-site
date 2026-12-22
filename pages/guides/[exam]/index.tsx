import hub from "@/components/guide/GuideDirectory.module.css";
import practical from "@/components/guide/PracticalGuide.module.css";
import Link from "next/link";
import { buildExamRoadmap, type RoadmapAxisData } from "@/lib/roadmap-hub";
import { RoadmapAxis } from "@/components/roadmaps/RoadmapAxis";
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import type { Guide } from "contentlayer/generated";
import { breadcrumbList, SiteMeta } from "@/components/site/SiteMeta";
import { classifyContent, classificationLabels, type ContentClassification } from "@/lib/content-classification";
import { isPublishedGuideStatus, normalizeGuideStatus } from "@/lib/frontmatter-normalization";

type ExamKey = "qc" | "stat" | "engineer";
type GuideStatus = "published" | "draft" | "planned" | "needs-review" | "wip";

const EXAM_LABEL: Record<ExamKey, string> = {
  qc: "品質管理",
  stat: "統計",
  engineer: "技術士",
};

const EXAM_DESCRIPTION: Record<ExamKey, string> = {
  qc: "QC検定、品質管理、QMS改善、品質工学を学ぶためのガイド一覧です。",
  stat: "統計検定 データサイエンス発展、統計学習、品質管理、経営工学をつなげて学ぶためのガイド一覧です。",
  engineer: "技術士第二次試験、経営工学、生産管理、QMS改善を学ぶためのガイド一覧です。",
};



const THEME: Record<
  ExamKey,
  { border: string; accent: string; title: string; pillBg: string; pillBorder: string; btn: string; btnHover: string }
> = {
  qc: {
    border: "", accent: "hidden", title: "text-[#1c3b2b]",
    pillBg: "", pillBorder: "", btn: "", btnHover: "",
  },
  stat: {
    border: "border-sky-200",
    accent: "bg-sky-300/70",
    title: "text-sky-800",
    pillBg: "bg-sky-50 text-sky-800",
    pillBorder: "border-sky-200",
    btn: "bg-sky-600",
    btnHover: "hover:bg-sky-700",
  },
  engineer: {
    border: "border-emerald-200",
    accent: "bg-emerald-300/70",
    title: "text-emerald-800",
    pillBg: "bg-emerald-50 text-emerald-800",
    pillBorder: "border-emerald-200",
    btn: "bg-emerald-600",
    btnHover: "hover:bg-emerald-700",
  },
};

const statLearningSteps = [
  {
    title: "統計学習ロードマップ",
    description: "データサイエンス、品質管理、技術士答案をつなぐ全体像を確認する",
    href: "/guides/stat/data-science-stat-roadmap",
    status: "公開中",
  },
  {
    title: "データの種類と尺度",
    description: "観測値、変数、数値・カテゴリ、尺度水準を整理し、手法選択の土台を作る",
    href: "/guides/stat/data-types-and-scales",
    status: "公開中",
  },
  {
    title: "記述統計",
    description: "平均、中央値、標準偏差、ヒストグラムでデータの全体像を読む",
    href: "/guides/stat/descriptive-statistics",
    status: "公開中",
  },
  {
    title: "ばらつきと分布",
    description: "標準偏差、ヒストグラム、正規分布を品質管理の見方へ接続する",
    href: "/guides/stat/variance-standard-deviation",
    status: "学習候補",
  },
  {
    title: "推定・検定",
    description: "標本から母集団を推測し、改善効果や差を判断する考え方を学ぶ",
    href: "/guides/stat/hypothesis-testing",
    status: "学習候補",
  },
  {
    title: "相関・回帰",
    description: "関係性、予測、要因分析を品質改善やデータ分析へつなげる",
    href: "/guides/stat/correlation",
    status: "学習候補",
  },
];

const engineerPrimaryHrefs = [
  "/guides/engineer/how-to-study",
  "/guides/engineer/past-exam-trend-map",
  "/guides/engineer/answer-structure-builder",
  "/guides/engineer/practice",
];

const engineerSupportHrefs = [
  "/guides/engineer/past-exam-question-patterns",
  "/guides/engineer/whitepaper-keyword-map",
  "/guides/engineer/model-answer-examples",
  "/guides/engineer/keywords",
  "/guides/engineer/keyword-priority-100",
];

const toExamKey = (v: unknown): ExamKey | null => {
  const s = String(v ?? "").toLowerCase().trim();
  if (s === "qc") return "qc";
  if (s === "stat" || s === "stats" || s === "statistics") return "stat";
  if (s === "engineer" || s === "pe" || s === "eng") return "engineer";
  return null;
};

const safeTags = (v: unknown): string[] => {
  if (Array.isArray(v)) return v.map((x) => String(x ?? "")).filter(Boolean);
  if (typeof v === "string") return v.split(/[,\s]+/).map((s) => s.trim()).filter(Boolean);
  return [];
};

const formatYMD = (v1?: unknown, v2?: unknown): string => {
  const s = String(v1 ?? v2 ?? "").trim();
  if (!s) return "";
  const m = s.match(/^(\d{4})[-/](\d{2})[-/](\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  const t = Date.parse(s);
  if (!Number.isFinite(t)) return "";
  const d = new Date(t);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
};

const guideHref = (g: Guide, fallbackExam: ExamKey) => {
  const maybeUrl = (g as { url?: unknown }).url;
  if (typeof maybeUrl === "string" && maybeUrl.startsWith("/guides/")) return maybeUrl;
  const exam = toExamKey((g as { exam?: unknown }).exam) ?? fallbackExam;
  const rawSlug = (g as { slug?: unknown }).slug;
  const slug = String(rawSlug ?? g._raw?.flattenedPath?.split("/").pop() ?? "").trim();
  return `/guides/${exam}/${slug}`;
};

const timeKey = (g: Guide): number => {
  const values = g as { updatedAtAuto?: unknown; updatedAt?: unknown; date?: unknown };
  return Date.parse(String(values.updatedAtAuto ?? values.updatedAt ?? values.date ?? "")) || 0;
};

const uniqByHref = <T extends { href: string }>(arr: T[]): T[] => {
  const seen = new Set<string>();
  return arr.filter((item) => {
    if (!item.href || seen.has(item.href)) return false;
    seen.add(item.href);
    return true;
  });
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: (["qc", "stat", "engineer"] as ExamKey[]).map((exam) => ({ params: { exam } })),
  fallback: false,
});

type Card = {
  id: string;
  href: string;
  tags: string[];
  updatedYmd: string;
  title: string;
  description?: string;
  section?: string;
  status: GuideStatus;
  classification: ContentClassification;
};

type ExamIndexProps = {
  exam: ExamKey;
  guides: Card[];
  roadmap: RoadmapAxisData;
};

export const getStaticProps: GetStaticProps<ExamIndexProps> = async ({ params }) => {
  const exam = toExamKey(params?.exam);
  if (!exam) return { notFound: true };

  const { allGuides } = await import("contentlayer/generated");
  const guidesEnriched = allGuides
    .filter((g) => toExamKey((g as { exam?: unknown }).exam) === exam && isPublishedGuideStatus((g as { status?: unknown }).status))
    .sort((a, b) => {
      const aSection = String((a as { section?: unknown }).section ?? "");
      const bSection = String((b as { section?: unknown }).section ?? "");
      const secCmp = aSection.localeCompare(bSection);
      if (secCmp !== 0) return secCmp;
      return timeKey(b) - timeKey(a);
    })
    .map((g): Card => {
      const values = g as {
        tags?: unknown;
        updatedAtAuto?: unknown;
        updatedAt?: unknown;
        date?: unknown;
        title?: unknown;
        description?: unknown;
        section?: unknown;
        status?: unknown;
      };
      const href = guideHref(g, exam);
      const tags = safeTags(values.tags).slice(0, 4);
      const updatedYmd = formatYMD(values.updatedAtAuto ?? values.updatedAt, values.date);
      const title = String(values.title ?? "(no title)");
      const description = typeof values.description === "string" ? values.description : undefined;
      const section = typeof values.section === "string" ? values.section : undefined;
      const status = normalizeGuideStatus(values.status);
      const classification = classifyContent({ slug: href.split("/").pop(), href });

      return {
        id: g._id,
        href,
        tags,
        updatedYmd,
        title,
        status,
        classification,
        ...(description ? { description } : {}),
        ...(section ? { section } : {}),
      };
    });

  return { props: { exam, guides: uniqByHref<Card>(guidesEnriched), roadmap:buildExamRoadmap(exam) }, revalidate: 1800 };
};

export default function ExamIndex({ exam, guides, roadmap }: InferGetStaticPropsType<typeof getStaticProps>) {
  const themeGuides = guides.filter((guide) => guide.classification === "guide");
  const learningRoutes = guides.filter((guide) => guide.classification === "learning-route");
  const tools = guides.filter((guide) => guide.classification === "tool");
  const guideByHref = new Map(guides.map((guide) => [guide.href, guide]));
  const engineerPrimaryLinks = new Set([...engineerPrimaryHrefs, ...engineerSupportHrefs]);
  const engineerPrimaryItems = engineerPrimaryHrefs.map((href) => guideByHref.get(href)).filter((item): item is Card => !!item);
  const engineerSupportItems = engineerSupportHrefs.map((href) => guideByHref.get(href)).filter((item): item is Card => !!item);
  const visibleThemeGuides = exam === "engineer"
    ? themeGuides.filter((guide) => !engineerPrimaryLinks.has(guide.href)).slice(0, 6)
    : themeGuides;
  const t = THEME[exam];

  return (
    <>
      {exam === "stat" ? (
        <SiteMeta
          title="統計手法の選び方早見表｜比較・予測・因果・経時データ"
          description="平均値を比べたい、数値を予測したい、同じ対象の変化を追いたい。分析の目的とデータの取り方から統計手法を選べる早見表です。分散分析、共分散分析、MMRM、単回帰分析ツールに進み、品質管理の実務例や計算方法を確認できます。"
          path="/guides/stat"
          jsonLd={breadcrumbList([["トップ", "/"], ["ガイド", "/guides"], ["統計", "/guides/stat"]])}
        />
      ) : (
        <SiteMeta title={`${EXAM_LABEL[exam]}ガイド一覧`} description={EXAM_DESCRIPTION[exam]} path={`/guides/${exam}`} />
      )}

      <main className={`mx-auto max-w-6xl px-4 py-10 ${exam === "stat" ? practical.paper : exam === "qc" ? hub.paper : ""}`}>
        <div className="text-sm text-gray-500">
          <Link href="/" className="underline">トップ</Link> / <Link href="/guides" className="underline">ガイド</Link> / {EXAM_LABEL[exam]}
        </div>

        <section className={exam === "qc" ? hub.lead : `mt-4 rounded-2xl border bg-white p-6 ${t.border}`}>
          <div className={`h-1 w-24 rounded-full ${t.accent}`} />
          <h1 className={`mt-4 text-2xl font-extrabold md:text-3xl ${t.title}`}>{EXAM_LABEL[exam]}ガイド一覧</h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-700">
            {exam === "stat" ? "どんな違いを知りたいか、何を繰り返し測ったかを手がかりに、分析方法を選びます。" : exam === "engineer"
              ? "このページは、技術士第二次試験・経営工学部門の学習入口です。過去問傾向、設問形式、答案骨子、白書・キーワード、模範答案例、答案型別練習を順に使い、合格答案に近い構成で書く力を養います。"
              : `${EXAM_DESCRIPTION[exam]} ここでは個別テーマを学ぶページを主表示にし、ロードマップや演習ツールは補助枠に分けています。`}
          </p>
        </section>

        {exam === "engineer" ? <EngineerEntryNavigation primaryItems={engineerPrimaryItems} supportItems={engineerSupportItems} /> : null}

        {exam !== "engineer" && <p className="my-5 font-semibold text-[#1C3B2B] underline underline-offset-4">
          {exam === "stat"
            ? <Link href="/guides/stat/statistical-analysis-map">統計解析マップ｜平均を出したあと、何と比べますか？</Link>
            : <Link href="/guides/qc/control-limits-vs-spec-limits">QC検定1級・手法｜管理限界と規格限界</Link>}
        </p>}
        {exam === "stat" ? <><MethodSelector /><StatLearningPath /></> : null}

        <section className="mt-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-500">Theme guides</p>
              <h2 className="text-2xl font-bold text-slate-900">{exam === "engineer" ? "個別キーワードの例" : "個別テーマガイド"}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                {exam === "engineer"
                  ? "個別キーワードは大量に並べず、まずキーワードマップから探す構成にしています。ここでは代表例だけを表示します。"
                  : "用語、手法、考え方を1テーマずつ学ぶコンテンツです。"}
              </p>
            </div>
            <span className="text-sm text-slate-500">{themeGuides.length}件</span>
          </div>
        </section>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleThemeGuides.map(({ id, href, tags, updatedYmd, title, description, section }) => (
            <article key={id} className={exam === "qc" ? hub.item : `rounded-2xl border bg-white shadow-sm ${t.border}`}>
              <div className={`h-1 w-full rounded-t-2xl ${t.accent}`} />
              <div className={exam === "qc" ? undefined : "p-5"}>
                <h2 className="text-lg font-bold leading-snug">
                  <Link href={href} className={`${t.title} hover:underline`}>{title}</Link>
                </h2>

                {(section || tags.length > 0) && (
                  <div className="mt-2 flex flex-wrap gap-2">

                    {section && (
                      <span className={exam === "qc" ? hub.tag : `inline-flex items-center rounded-full ${t.pillBg} ${t.pillBorder} border px-2 py-0.5 text-xs`}>
                        {section}
                      </span>
                    )}
                    {tags.map((tag) => (
                      <span key={tag} className={exam === "qc" ? hub.tag : `inline-flex items-center rounded-full ${t.pillBg} ${t.pillBorder} border px-2 py-0.5 text-xs`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                {description && <p className="mt-3 line-clamp-3 text-sm text-gray-700">{description}</p>}

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-gray-500" suppressHydrationWarning>
                    {updatedYmd ? `更新: ${updatedYmd}` : ""}
                  </span>
                  <Link href={href} className={exam === "qc" ? hub.open : `inline-block rounded-full ${t.btn} ${t.btnHover} px-3 py-1.5 text-sm font-semibold text-white`}>
                    開く
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {exam === "engineer" ? (
          <div className="mt-4 rounded-2xl border border-emerald-100 bg-emerald-50 p-5 text-sm leading-7 text-emerald-950">
            個別キーワードをすべて探す場合は、まず
            <Link href="/guides/engineer/keywords" className="font-bold underline">キーワードマップ</Link>
            または
            <Link href="/guides/engineer/keyword-priority-100" className="font-bold underline">最重要キーワード100</Link>
            から確認してください。
          </div>
        ) : null}

        {themeGuides.length === 0 && <p className="mt-6 text-gray-500">公開中の個別テーマガイドはまだありません。</p>}

        {(learningRoutes.length > 0 || tools.length > 0) && (
          <section className="mt-10 grid gap-6 lg:grid-cols-2">
            <AuxiliaryLinks paper={exam === "qc"} title="学習方針" description="学ぶ順番や全体像を確認するページです。" items={learningRoutes} themeLink={t.title} />
            <AuxiliaryLinks paper={exam === "qc"} title="演習・ツール" description="入力、選択、可視化で理解する教材です。" items={tools} themeLink={t.title} />
          </section>
        )}
        <div className="mt-12"><RoadmapAxis axis={roadmap} /></div>
      </main>
    </>
  );
}

const engineerPrimaryLabels: Record<string, { label: string; lead: string }> = {
  "/guides/engineer/how-to-study": {
    label: "初めての人",
    lead: "学習順序を見る",
  },
  "/guides/engineer/past-exam-trend-map": {
    label: "出題傾向を知りたい",
    lead: "過去問傾向を見る",
  },
  "/guides/engineer/answer-structure-builder": {
    label: "答案を書きたい",
    lead: "答案骨子を作る",
  },
  "/guides/engineer/practice": {
    label: "練習したい",
    lead: "問題演習に進む",
  },
};

const engineerSupportLabels: Record<string, string> = {
  "/guides/engineer/past-exam-question-patterns": "設問形式の違いを確認する",
  "/guides/engineer/whitepaper-keyword-map": "白書背景とキーワードで答案を補強する",
  "/guides/engineer/model-answer-examples": "模範答案例で書き方を見る",
  "/guides/engineer/keywords": "経営工学キーワードを探す",
  "/guides/engineer/keyword-priority-100": "頻出キーワードを優先復習する",
};

function EngineerEntryNavigation({ primaryItems, supportItems }: { primaryItems: Card[]; supportItems: Card[] }) {
  return (
    <section className="mt-6 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-emerald-700">次にやることを選ぶ</p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">目的別に4つだけ表示しています</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-700">
            詳しい説明は各ページに任せ、この入口では「何をしたいか」から次のページを選べるようにしています。
          </p>
        </div>
        <Link href="/guides/engineer/how-to-study" className="text-sm font-semibold text-emerald-800 underline">
          学習順序を詳しく見る
        </Link>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {primaryItems.map((item) => {
          const label = engineerPrimaryLabels[item.href] ?? { label: item.title, lead: "ページを開く" };
          return (
            <Link key={item.href} href={item.href} className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 hover:border-emerald-500">
              <span className="block text-xs font-bold text-emerald-700">{label.label}</span>
              <span className="mt-1 block text-base font-bold text-emerald-950">{label.lead}</span>
              {item.description ? <span className="mt-2 line-clamp-2 block text-sm leading-6 text-emerald-900">{item.description}</span> : null}
            </Link>
          );
        })}
      </div>

      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-bold text-slate-900">補助ページ</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {supportItems.map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 hover:border-emerald-400 hover:text-emerald-800">
              {engineerSupportLabels[item.href] ?? item.title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function AuxiliaryLinks({ title, description, items, themeLink, paper }: { paper: boolean; title: string; description: string; items: Card[]; themeLink: string }) {
  if (items.length === 0) {
    return (
      <section className={paper ? hub.secondary : "rounded-2xl border border-slate-200 bg-slate-50 p-5"}>
        <h2 className="font-bold text-slate-900">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
        <p className="mt-4 text-sm text-slate-500">該当ページはまだありません。</p>
      </section>
    );
  }

  return (
    <section className={paper ? hub.secondary : "rounded-2xl border border-slate-200 bg-white p-5"}>
      <h2 className="font-bold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <div className="mt-4 grid gap-3">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className={paper ? undefined : "rounded-xl border border-slate-200 p-4 hover:border-slate-400"}>
            <span className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">{classificationLabels[item.classification]}</span>

            </span>
            <span className={`mt-1 block text-sm font-bold ${themeLink}`}>{item.title}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function MethodSelector() {
  return (
    <section id="method-selector" aria-labelledby="method-title" className="mt-8">
      <h2 id="method-title" className="text-xl font-bold">目的別・統計手法の選び方早見表</h2>
      <table className={practical.comparison} aria-labelledby="method-title">
        <thead><tr><th>目的</th><th>データと問い</th><th>手法・ツール</th></tr></thead>
        <tbody>
          <tr><th scope="row">比較</th><td>3本のラインで平均寸法に差があるか</td><td><Link href="/guides/stat/anova">分散分析（ANOVA）</Link></td></tr>
          <tr><th scope="row">調整</th><td>処理前の値の違いを調整して群を比べたい</td><td><Link href="/guides/stat/ancova">共分散分析（ANCOVA）</Link></td></tr>
          <tr><th scope="row">予測</th><td>温度と寸法の関係を直線で表したい</td><td><Link href="/tools/simple-linear-regression">単回帰分析ツール</Link></td></tr>
          <tr><th scope="row">因果</th><td>温度を変えた効果を他の要因と切り分けたい</td><td><Link href="/guides/engineer/design-of-experiments">実験計画法</Link></td></tr>
          <tr><th scope="row">経時</th><td>同じ試料を繰り返し測り、群ごとの変化を比べたい</td><td><Link href="/guides/stat/mmrm">反復測定混合モデル（MMRM）</Link></td></tr>
        </tbody>
      </table>
      <p className="text-sm">相関だけでは因果関係を判断できません。条件の割り付けや、ほかの要因の影響も確認します。</p>
    </section>
  );
}

function StatLearningPath() {
  return (
    <section className="mt-6 rounded-2xl border border-sky-200 bg-sky-50 p-5">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold text-sky-700">おすすめ学習順</p>
          <h2 className="mt-1 text-xl font-bold text-slate-900">データを読む力から、検定・回帰・品質改善へ進む</h2>
          <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-700">
            統計検定 データサイエンス発展、統計検定、QC検定、技術士答案に共通する統計の土台を、迷わず進める順番に並べています。
          </p>
        </div>
        <Link href="/guides/stat/data-science-stat-roadmap" className="text-sm font-semibold text-sky-800 underline">
          ロードマップを見る
        </Link>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {statLearningSteps.map((step, index) => (
          <Link key={step.href} href={step.href} className="rounded-xl border border-sky-100 bg-white p-4 hover:border-sky-400">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold text-sky-700">STEP {index + 1}</span>
              <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">{step.status}</span>
            </div>
            <h3 className="mt-2 font-bold text-slate-900">{step.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
