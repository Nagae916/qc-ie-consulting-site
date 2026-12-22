import { keywordsSummary } from "@/data/keywords-summary";
import type { TermDetail, TermQuiz } from "@/data/term-hierarchy";
import semantic from "../../data/semantic-neighbors.json";

const availability = { href: "/tools/availability-simulator", title: "可用性シミュレーターで稼働率を確かめる" };

type Pilot = {
  title: string;
  next: { href: string; title: string };
  related?: [string, string, string];
  prerequisite: string;
  contrast: string;
  questions?: TermQuiz[];
};

const pilots: Record<string, Pilot | undefined> = {
  "/guides/engineer/psi-management": {
    title: "PSI管理", related: ["term-020", "term-095", "term-019"],
    prerequisite: "term-020", contrast: "term-095",
    next: { href: "/journeys/production", title: "生産・工場の学習マップで計画と工程をつなぐ" },
    questions: [
      {
        question: "月末在庫は十分なのに月の途中で欠品するとき、何を確認しますか。",
        choices: ["月末の在庫合計だけを見る", "完成日と出荷日をそろえて日ごとの残高を見る", "販売予測に全受注をそのまま足す"],
        answerIndex: 1, explanation: "週や日ごとの入出庫を追うと、出荷が生産より先になる時点を特定できます。",
      },
      {
        question: "期末の在庫が平均何日分の販売をまかなえるか、何を使って求めますか。",
        choices: ["直近の月間生産能力", "受注した品目の種類数", "一日当たりの平均販売数"],
        answerIndex: 2, explanation: "在庫数を同じ単位の日平均販売数で割ります。販売がない品目は別に確認します。",
      },
    ],
  },
  "/guides/stat/anova": {
    title: "分散分析", related: ["term-017", "ancova", "term-055"],
    prerequisite: "term-017", contrast: "ancova",
    next: { href: "/guides/stat/f-distribution-reciprocal-lower-tail", title: "対話教材 S04 でF分布の上側と下側を読み解く" },
    questions: [
      {
        question: "一元配置の分散分析で有意な結果を得たとき、何が言えますか。",
        choices: ["すべての群の母平均が異なる", "少なくとも一組の母平均に差があると判断する", "すべての群の分散が等しい"],
        answerIndex: 1, explanation: "すべての母平均が等しいという仮説が棄却されます。どの組に差があるかは多重比較などで調べます。",
      },
      {
        question: "独立した群の平均差を調べたいとき、等分散の仮定が難しければ何を検討しますか。",
        choices: ["ウェルチの一元配置分散分析", "すべての組で補正せず検定を繰り返す", "同じ群の測定値だけを増やす"],
        answerIndex: 0, explanation: "Welchの方法では群ごとに異なる分散を許して母平均を検定できます。",
      },
    ],
  },
  "/guides/qc/mttf": {
    title: "MTTF", prerequisite: "term-009", contrast: "term-011",
    next: { href: "/guides/qc/reliability#l02", title: "対話教材 L02 で故障率と信頼度の関係を確かめる" },
  },
  "/guides/qc/mtbf": {
    title: "MTBF", prerequisite: "term-010", contrast: "term-047", next: availability,
  },
  "/guides/engineer/group-technology": {
    title: "グループテクノロジー", prerequisite: "term-001", contrast: "cell-production",
    next: { href: "/journeys/production", title: "生産・工場の学習マップで工程設計を深める" },
    questions: [{
      question: "形状は似ていても使う設備が異なる部品を、生産用に分類するときは何を調べますか。",
      choices: ["品番の末尾だけをそろえる", "加工順序と使用設備の共通性を調べる", "販売先の地域だけで分ける"],
      answerIndex: 1, explanation: "加工経路をたどると、設備や段取りを共通化できる部品群を見つけられます。",
    }],
  },
};

// Only guides without a glossary ID use editorial links instead of ranked neighbors.
export function buildTermReview(path: string, term?: TermDetail) {
  const pilot = pilots[path];
  if (!pilot) return;
  const { neighbors } = semantic;
  const ids = pilot.related ?? (term && neighbors[term.termId as keyof typeof neighbors]?.slice(0, 3));
  if (!ids) throw new Error("Missing neighbor source: " + path);
  if (new Set(ids).size !== 3) throw new Error("Expected three distinct neighbors: " + path);
  const links = ids.map(id => {
    const target = id === "ancova" ? { title: "共分散分析（ANCOVA）", href: "/guides/stat/ancova" }
      : keywordsSummary.find(t => t.id === id);
    if (!target || target.href === path) throw new Error("Invalid neighbor: " + id);
    const role = id === pilot.prerequisite ? "前提概念" : id === pilot.contrast ? "混同しやすい用語" : "次の実務ステップ";
    return { id, title: target.title, href: target.href, role };
  });
  const questions = pilot.questions ? [...(term?.quiz ? [term.quiz] : []), ...pilot.questions] : [];
  if (pilot.questions && questions.length !== 2) throw new Error("Expected two review questions: " + path);
  const summary = keywordsSummary.find(t => t.id === term?.termId)?.summary;
  return { title: pilot.title, summary: summary ?? null, links, questions, next: pilot.next };
}

export type TermReviewData = NonNullable<ReturnType<typeof buildTermReview>>;
