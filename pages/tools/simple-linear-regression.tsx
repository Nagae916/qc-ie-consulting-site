import practical from "@/components/guide/PracticalGuide.module.css";
// pages/tools/simple-linear-regression.tsx
import { useMemo, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";

import { breadcrumbList, SiteMeta } from "@/components/site/SiteMeta";

// Chart.js を先に動的ロードしてから Scatter を返す（登録漏れ防止）
const Scatter = dynamic(
  async () => {
    await import("chart.js/auto"); // scales/elements/controllers を一括登録
    const m = await import("react-chartjs-2");
    return m.Scatter;
  },
  { ssr: false, loading: () => <div className="text-gray-500">Loading chart…</div> }
);

type Pt = { x: number; y: number };

// テキストから (x,y) 配列を読み取る（CSV/空白/タブ/カンマ対応）
function parsePoints(s: string): Pt[] {
  return s
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [a, b] = line.split(/[,\s\t]+/);
      const x = Number(a), y = Number(b);
      return Number.isFinite(x) && Number.isFinite(y) ? { x, y } : null;
    })
    .filter((v): v is Pt => v !== null);
}

function stats(points: Pt[]) {
  const n = points.length;
  if (n < 2) return { n, ok: false as const };

  const sx = points.reduce((s, p) => s + p.x, 0);
  const sy = points.reduce((s, p) => s + p.y, 0);
  const xbar = sx / n;
  const ybar = sy / n;

  let Sxx = 0, Sxy = 0, Syy = 0;
  for (const p of points) {
    const dx = p.x - xbar;
    const dy = p.y - ybar;
    Sxx += dx * dx;
    Sxy += dx * dy;
    Syy += dy * dy;
  }
  if (Sxx <= 0) return { n, ok: false as const };

  const b1 = Sxy / Sxx;
  const b0 = ybar - b1 * xbar;

  // 参考：yhat はグラフ用などに使うので残す
  const yhat = points.map((p) => b0 + b1 * p.x);

  // ANOVA
  const SST = Syy;
  // 等式: SSR = b1 * Sxy（= Sxy^2 / Sxx）
  const SSR = b1 * Sxy;
  // 等式: SSE = SST - SSR（丸め誤差で負微小になったら 0 に丸め）
  const SSE = Math.max(0, SST - SSR);

  const R2 = SST > 0 ? SSR / SST : NaN;
  const df1 = 1;
  const df2 = Math.max(0, n - 2);
  const MSR = SSR / df1;
  const MSE = df2 > 0 ? SSE / df2 : NaN;
  const F   = df2 > 0 && MSE > 0 ? MSR / MSE : NaN;

  return {
    n, ok: true as const,
    xbar, ybar, Sxx, Sxy, Syy,
    b0, b1, R2, SSR, SSE, SST, MSR, MSE, F, df1, df2,
    yhat,
  };
}

export default function SimpleLinearRegressionTool() {
  const [raw, setRaw] = useState<string>([
    "1 2.0",
    "2 2.4",
    "3 2.8",
    "4 3.5",
    "5 3.7",
    "6 4.1",
    "7 4.6",
    "8 4.9",
    "9 5.2",
    "10 5.6"
  ].join("\n"));

  const points = useMemo(() => parsePoints(raw), [raw]);
  const st = useMemo(() => stats(points), [points]);

  // 回帰直線（最小/最大 x で 2 点生成）
  const line = useMemo(() => {
    if (!st || !st.ok || points.length === 0) return null;
    const xs = points.map((p) => p.x);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    return [
      { x: minX, y: st.b0 + st.b1 * minX },
      { x: maxX, y: st.b0 + st.b1 * maxX },
    ];
  }, [st, points]);

  const chartData = useMemo(() => {
    if (!points.length) return { datasets: [] as any[] };
    return {
      datasets: [
        {
          type: "scatter" as const,
          label: "観測点",
          data: points,
          borderColor: "#6C5640",
          backgroundColor: "rgba(108,86,64,.35)",
          pointRadius: 4,
        },
        ...(line
          ? [{
              type: "line" as const,
              label: "回帰直線",
              data: line,
              borderColor: "#1C3B2B",
              backgroundColor: "rgba(28,59,43,.2)",
              borderWidth: 2,
              pointRadius: 0,
              tension: 0,
            }]
          : []),
      ],
    };
  }, [points, line]);

  const chartOptions = useMemo(() => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: "top" as const } },
    scales: {
      x: { title: { display: true, text: "x" } },
      y: { title: { display: true, text: "y" } },
    },
  }), []);

  return (
    <>
      <SiteMeta
        title="単回帰分析ツール｜ブラウザで無料計算・グラフ作成"
        description="単回帰分析をブラウザで無料計算できるツールです。Excelなどから説明変数と目的変数を貼り付けると、散布図と回帰直線のグラフを作成。傾き・切片・決定係数に加え、分散分析の平方和や自由度、F比までまとめて確認できます。"
        jsonLd={breadcrumbList([["トップ", "/"], ["ツール", "/tools"], ["単回帰分析", "/tools/simple-linear-regression"]])}
        path="/tools/simple-linear-regression"
      />

      <main className={`mx-auto max-w-5xl px-4 py-8 ${practical.paper}`}>
        <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">単回帰分析ツール</h1>
        <p className="text-gray-600 mb-6">
          入力欄に <code>x y</code> 形式（空白/タブ/カンマ区切り）でデータを貼り付けると、散布図・回帰直線・ANOVA が更新されます。
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div>
            <label htmlFor="points" className="block text-sm font-semibold mb-2">データ入力（1行に x y）</label>
            <textarea id="points"
              value={raw}
              onChange={(e) => setRaw(e.target.value)}
              className="w-full h-64 p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono text-sm"
              placeholder="例: 1 2.0\n2 2.4\n3 2.8"
            />
          </div>

          <div>
            <div className="h-64 rounded-xl border border-gray-200 p-2 bg-white">
              {/* @ts-ignore: Scatter は dynamic import 済み */}
              <Scatter data={chartData as any} options={chartOptions as any} />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              {st && st.ok ? (
                <>
                  <div className="p-3 bg-white border rounded-lg">
                    <div className="font-semibold">推定値</div>
                    <div>傾き b₁ = {st.b1.toFixed(4)}</div>
                    <div>切片 b₀ = {st.b0.toFixed(4)}</div>
                    <div>R² = {st.R2.toFixed(4)}</div>
                  </div>
                  <div className="p-3 bg-white border rounded-lg">
                    <div className="font-semibold">ANOVA</div>
                    <div>SSR = {st.SSR.toFixed(4)}</div>
                    <div>SSE = {st.SSE.toFixed(4)}</div>
                    <div>SST = {st.SST.toFixed(4)}</div>
                  </div>
                  <div className="p-3 bg-white border rounded-lg">
                    <div className="font-semibold">分散</div>
                    <div>MSR = {st.MSR.toFixed(4)}</div>
                    <div>MSE = {st.MSE.toFixed(4)}</div>
                  </div>
                  <div className="p-3 bg-white border rounded-lg">
                    <div className="font-semibold">F 検定</div>
                    <div>F = {Number.isFinite(st.F) ? st.F.toFixed(4) : "-"}</div>
                    <div>df = {st.df1}, {st.df2}</div>
                  </div>
                </>
              ) : (
                <div className="col-span-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <div className="font-semibold text-amber-800">注意</div>
                  <div className="text-amber-800">
                    有効なデータが不足しています（少なくとも 2 点、かつ x の分散 &gt; 0 が必要）。
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
        <p className={practical.crosslink}>
          平均値の差を比べたい場合は<Link href="/guides/stat/anova">分散分析</Link>へ。
          <Link href="/guides/stat#method-selector">目的別に統計手法を選ぶ</Link>
        </p>
      </main>
    </>
  );
}
