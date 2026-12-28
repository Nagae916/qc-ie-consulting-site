import Link from "next/link";

export default function GuideBackLinks({
  exam,
  examLabel,
  currentUrl,
  theme,
}: {
  exam: "qc" | "stat" | "engineer";
  examLabel: string;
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
      title: `${examLabel}のガイド一覧へ戻る`,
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
