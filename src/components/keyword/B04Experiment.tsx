import { ExperimentShell, Point, type Story } from "./ExperimentShell";

export type B04Workbench = "histogram" | "pareto-chart";

const ink = "#1c3b2b";
const inkSoft = "#c4d7ca";
const inkPale = "#eef4ee";
const warm = "#6c5640";
const accent = "#796019";
const accentLight = "#f2e8cf";
const muted = "#85998a";
const otherBar = "#b7c2b9";
const gridLine = "#d4dbd1";

const stories: Record<B04Workbench, Story> = {
  histogram: {
    frames: [
      {
        name: "絶壁型",
        value: 0,
        caption: "絶壁型：規格外を全数選別で抜いた不自然な切り落とし",
      },
      {
        name: "双峰型",
        value: 1,
        caption: "双峰型：2台の機械や材料ロットなど異質データが混在",
      },
      {
        name: "離れ小島型",
        value: 2,
        caption: "離れ小島型：一時的な設備異常や測定ミスが混入",
      },
      {
        name: "一般型（着地）",
        value: 3,
        caption: "一般型（着地）：安定した工程は左右対称の釣鐘型に収まる",
      },
    ],
    conclusion:
      "平均値だけでなく「山の形」と「規格線の位置」を重ねて見ることで、層別・異常調査・選別見抜きが可能になる。",
  },
  "pareto-chart": {
    frames: [
      {
        name: "均等分散型",
        value: 0,
        caption: "均等分散型：どの原因も横並びだと層別の切り口見直しが必要",
      },
      {
        name: "重点対策後",
        value: 1,
        caption: "重点対策後：上位1項目を潰すだけで総不良数が40%減！",
      },
      {
        name: "一般的な形（着地）",
        value: 2,
        caption: "一般的な形（着地）：上位少数の項目が全体の大半を占める",
      },
    ],
    conclusion:
      "すべての原因を均等に直すのではなく、累積8割を占める上位1〜2項目へ資源を集中するのが最短の改善ルート。",
  },
};

// 22 classes covering [42, 64) with bin width 1.0 (centers 42.5 .. 63.5).
// LSL = 46.0 (exact edge before index 4), USL = 54.0 (exact edge after index 11).
const HIST_MIN = 42;
const HIST_BINS = 22;
const HIST_LSL = 46;
const HIST_USL = 54;

const histStops: readonly (readonly number[])[] = [
  // 0: 絶壁型 (clipped sharply at LSL=46.0, apparent out-of-spec 0.0%, mean 48.5)
  [0, 0, 0, 0, 24, 23, 19, 14, 10, 6, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  // 1: 双峰型 (two groups around 46.75 & 53.25, diff ~6.5, overall mean 50.0)
  [0, 0, 3, 10, 17, 13, 6, 1, 1, 6, 13, 17, 10, 3, 0, 0, 0, 0, 0, 0, 0, 0],
  // 2: 離れ小島型 (main group around 50.0 + isolated island around 61.0)
  [0, 0, 0, 0, 2, 9, 16, 19, 19, 16, 9, 2, 0, 0, 0, 0, 0, 1, 3, 3, 1, 0],
  // 3: 一般型（着地）(symmetric bell centered at 50.0 inside [46, 54] with clear spec margin)
  [0, 0, 0, 0, 0, 4, 17, 29, 29, 17, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];

// Hidden screened-out tail below LSL=46.0 shown faintly during Step 1 (絶壁型)
const cliffGhostCounts: readonly number[] = [2, 6, 13, 20];

function readHistogram(t: number) {
  const clamped = Math.max(0, Math.min(3, t));
  const idx = Math.min(2, Math.floor(clamped));
  const frac = clamped - idx;
  const fromStop = histStops[idx] ?? histStops[0]!;
  const toStop = histStops[idx + 1] ?? histStops[3]!;

  let total = 0;
  let weightedSum = 0;
  let outOfSpec = 0;
  const counts: number[] = [];

  for (let i = 0; i < HIST_BINS; i++) {
    const a = fromStop[i] ?? 0;
    const b = toStop[i] ?? 0;
    const c = a + (b - a) * frac;
    const center = HIST_MIN + i + 0.5;
    counts.push(c);
    total += c;
    weightedSum += c * center;
    if (center < HIST_LSL || center > HIST_USL) {
      outOfSpec += c;
    }
  }

  const mean = total > 0 ? weightedSum / total : 50;
  let sqDiffSum = 0;
  for (let i = 0; i < HIST_BINS; i++) {
    const c = counts[i] ?? 0;
    const center = HIST_MIN + i + 0.5;
    sqDiffSum += c * (center - mean) * (center - mean);
  }
  const sd = total > 0 ? Math.sqrt(sqDiffSum / total) : 0;
  const outPct = total > 0 ? (outOfSpec / total) * 100 : 0;

  const stage =
    clamped < 0.5
      ? { short: "絶壁", badge: "見かけ0.0%・選別除去あり", color: warm }
      : clamped < 1.5
        ? { short: "双峰", badge: "平均50.0・2群混在", color: accent }
        : clamped < 2.5
          ? { short: "小島", badge: "異常群混入・規格外発生", color: accent }
          : { short: "一般", badge: "安定・規格内余裕あり", color: ink };

  const plotLeft = 30;
  const binW = 12;
  const plotRight = plotLeft + HIST_BINS * binW; // 294
  const plotBottom = 136;
  const maxCount = 30;
  const maxBarH = 78;
  const xPos = (val: number) => plotLeft + (val - HIST_MIN) * binW;
  const barH = (cnt: number) => (cnt / maxCount) * maxBarH;

  const lslX = xPos(HIST_LSL); // 78
  const uslX = xPos(HIST_USL); // 174
  const meanX = xPos(mean);
  const ghostOpacity = clamped < 0.65 ? Math.max(0, 1 - clamped / 0.65) : 0;
  const marginOpacity = clamped > 2.65 ? Math.min(1, (clamped - 2.65) / 0.35) : 0;

  return {
    input: "平均値 / 標準偏差",
    inputValue: `${mean.toFixed(1)} / σ${sd.toFixed(1)}`,
    output: "規格外率 / 形状診断",
    outputValue: `${outPct.toFixed(1)}% / ${stage.short}`,
    graph: (
      <svg
        viewBox="0 0 320 184"
        role="img"
        aria-label="ヒストグラムの形状変化（絶壁型・双峰型・離れ小島型・一般型）と規格上下限の比較"
      >
        <text x="12" y="14" fontSize="10.5" fontWeight="600">
          度数分布（n=100）
        </text>
        <text x="304" y="14" textAnchor="end" fontSize="10" fontWeight="600" fill={stage.color}>
          {stage.badge}
        </text>

        <rect x={lslX} y="36" width={uslX - lslX} height={plotBottom - 36} fill={inkPale} />

        {[10, 20, 30].map((tick) => {
          const y = plotBottom - barH(tick);
          return (
            <g key={tick}>
              <path d={`M${plotLeft} ${y}H${plotRight}`} stroke={gridLine} strokeWidth="0.8" />
              <text x={plotLeft - 4} y={y + 3} textAnchor="end" fontSize="10">
                {tick}
              </text>
            </g>
          );
        })}
        <text x={plotLeft - 4} y={plotBottom + 3} textAnchor="end" fontSize="10">
          0
        </text>

        {ghostOpacity > 0.02 &&
          cliffGhostCounts.map((cnt, i) => {
            const h = barH(cnt);
            return (
              <rect
                key={`ghost-${i}`}
                x={plotLeft + i * binW}
                y={plotBottom - h}
                width={binW}
                height={h}
                fill={accentLight}
                fillOpacity={0.55 * ghostOpacity}
                stroke={accent}
                strokeOpacity={0.75 * ghostOpacity}
                strokeWidth="0.9"
                strokeDasharray="2 2"
              />
            );
          })}

        {counts.map((cnt, i) => {
          if (cnt <= 0.05) return null;
          const h = barH(cnt);
          const center = HIST_MIN + i + 0.5;
          const isOut = center < HIST_LSL || center > HIST_USL;
          return (
            <rect
              key={i}
              x={plotLeft + i * binW}
              y={plotBottom - h}
              width={binW}
              height={h}
              fill={isOut ? accent : ink}
              stroke="#faf9f5"
              strokeWidth="0.6"
            />
          );
        })}

        <path d={`M${plotLeft} 36V${plotBottom}H${plotRight}`} fill="none" stroke={muted} />

        <path d={`M${lslX} 35V${plotBottom}`} stroke={accent} strokeDasharray="4 3" strokeWidth="1.5" />
        <path d={`M${uslX} 35V${plotBottom}`} stroke={accent} strokeDasharray="4 3" strokeWidth="1.5" />
        <text x={lslX - 3} y="30" textAnchor="end" fontSize="10" fill={accent} fontWeight="600">
          LSL 46
        </text>
        <text x={uslX + 3} y="30" textAnchor="start" fontSize="10" fill={accent} fontWeight="600">
          USL 54
        </text>

        <path d={`M${meanX.toFixed(1)} 38V${plotBottom}`} stroke={ink} strokeWidth="1.6" />
        <text x={meanX.toFixed(1)} y="30" textAnchor="middle" fontSize="10" fill={ink} fontWeight="600">
          平均
        </text>
        <Point x={meanX} y={42} />

        {marginOpacity > 0.02 && (
          <g opacity={marginOpacity}>
            <path d={`M${lslX + 3} 53H${meanX - 4}`} stroke={ink} strokeWidth="1.4" />
            <path d={`M${lslX + 7} 50L${lslX + 2} 53L${lslX + 7} 56`} fill="none" stroke={ink} strokeWidth="1.3" />
            <path d={`M${meanX + 4} 53H${uslX - 3}`} stroke={ink} strokeWidth="1.4" />
            <path d={`M${uslX - 7} 50L${uslX - 2} 53L${uslX - 7} 56`} fill="none" stroke={ink} strokeWidth="1.3" />
            <text x={uslX + 8} y="56" fontSize="10" fill={ink} fontWeight="600">
              ← 規格内に余裕あり
            </text>
          </g>
        )}

        {[42, 46, 50, 54, 58, 62].map((tick) => (
          <text
            key={tick}
            x={xPos(tick)}
            y="150"
            textAnchor="middle"
            fontSize="10"
            fill={tick === HIST_LSL || tick === HIST_USL ? accent : undefined}
          >
            {tick}
          </text>
        ))}

        <rect x="14" y="164" width="9" height="8" fill={ink} />
        <text x="27" y="172" fontSize="10">
          規格内
        </text>
        <rect x="74" y="164" width="9" height="8" fill={accent} />
        <text x="87" y="172" fontSize="10">
          規格外
        </text>
        <path d="M134 168H148" stroke={accent} strokeDasharray="4 2" strokeWidth="1.5" />
        <text x="152" y="172" fontSize="10">
          LSL/USL
        </text>
        <path d="M214 168H228" stroke={ink} strokeWidth="1.6" />
        <text x="232" y="172" fontSize="10">
          平均線
        </text>
      </svg>
    ),
  };
}

type ParetoItemId = "scratch" | "stain" | "dimension" | "chip" | "other";

type ParetoStop = Record<ParetoItemId, number>;

const paretoLabels: Record<ParetoItemId, string> = {
  scratch: "キズ",
  stain: "汚れ",
  dimension: "寸法ズレ",
  chip: "欠け",
  other: "その他",
};

const paretoMainIds: readonly Exclude<ParetoItemId, "other">[] = [
  "scratch",
  "stain",
  "dimension",
  "chip",
];

const paretoStops: readonly ParetoStop[] = [
  // 0: 均等分散型 (total 100)
  { scratch: 22, stain: 21, dimension: 20, chip: 19, other: 18 },
  // 1: 重点対策後 (キズ 52->12, total 100->60, -40% on fixed left scale)
  { scratch: 12, stain: 28, dimension: 10, chip: 6, other: 4 },
  // 2: 一般的な形（着地）(top 2 = 80%, total 100)
  { scratch: 52, stain: 28, dimension: 10, chip: 6, other: 4 },
];

function readPareto(t: number) {
  const clamped = Math.max(0, Math.min(2, t));
  const idx = Math.min(1, Math.floor(clamped));
  const frac = clamped - idx;
  const fromStop = paretoStops[idx] ?? paretoStops[0]!;
  const toStop = paretoStops[idx + 1] ?? paretoStops[2]!;

  const interp = (id: ParetoItemId) => fromStop[id] + (toStop[id] - fromStop[id]) * frac;

  // Always keep main categories sorted descending and "その他" fixed at the rightmost slot.
  const mainItems = paretoMainIds
    .map((id) => ({ id, label: paretoLabels[id], value: interp(id), isOther: false }))
    .sort((a, b) => b.value - a.value);
  const items = [
    ...mainItems,
    { id: "other" as const, label: paretoLabels.other, value: interp("other"), isOther: true },
  ];

  const total = items.reduce((sum, item) => sum + item.value, 0);
  let running = 0;
  let reach80Count = items.length;
  const cumPcts: number[] = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    running += item ? item.value : 0;
    const pct = total > 0 ? (running / total) * 100 : 0;
    cumPcts.push(pct);
    if (reach80Count === items.length && pct >= 79.95) {
      reach80Count = i + 1;
    }
  }

  const top2Pct = cumPcts[1] ?? 0;
  const isFlat = top2Pct < 55;
  const status =
    clamped < 0.5
      ? { text: "全棒横並び・切り口要見直し", color: warm }
      : clamped < 1.5
        ? { text: "キズ52→12件・総不良-40%", color: ink }
        : { text: "上位2項目で80%（Aランク重点）", color: ink };

  const plotLeft = 36;
  const barW = 48;
  const plotRight = plotLeft + barW * items.length; // 276
  const plotTop = 42;
  const plotBottom = 142;
  const plotH = plotBottom - plotTop; // 100 (1px = 1件 on left, 1px = 1% on right)
  const yCount = (c: number) => plotBottom - (c / 100) * plotH;
  const yPct = (p: number) => plotBottom - (p / 100) * plotH;

  const polyPoints = [
    `${plotLeft},${plotBottom}`,
    ...cumPcts.map((pct, i) => `${plotLeft + (i + 1) * barW},${yPct(pct).toFixed(1)}`),
  ].join(" ");

  const focusOpacity = clamped > 1.75 ? Math.min(1, (clamped - 1.75) / 0.25) : 0;

  return {
    input: "総不良件数",
    inputValue: `${Math.round(total)} 件`,
    output: "上位2項目累積 / 80%到達",
    outputValue: `${top2Pct.toFixed(0)}% / ${reach80Count}項目`,
    graph: (
      <svg
        viewBox="0 0 320 192"
        role="img"
        aria-label="パレート図の棒グラフと累積構成比折れ線・80%重点ラインの推移"
      >
        <text x="10" y="13" fontSize="10" fontWeight="600">
          不良件数
        </text>
        <text x="156" y="13" textAnchor="middle" fontSize="10" fontWeight="600" fill={status.color}>
          {status.text}
        </text>
        <text x="310" y="13" textAnchor="end" fontSize="10" fontWeight="600">
          累積比
        </text>

        {[50, 100].map((v) => {
          const y = yCount(v);
          return <path key={v} d={`M${plotLeft} ${y}H${plotRight}`} stroke={gridLine} strokeWidth="0.8" />;
        })}

        <path d={`M${plotLeft} ${yPct(80)}H${plotRight}`} stroke={accent} strokeDasharray="4 3" strokeWidth="1.4" />

        {items.map((item, i) => {
          const x = plotLeft + i * barW;
          const h = (item.value / 100) * plotH;
          const y = plotBottom - h;
          const isTop = !item.isOther && i < 2;
          const fill = item.isOther ? otherBar : isTop && !isFlat ? ink : inkSoft;
          const inside = h >= 15;
          const labelFill = inside && isTop && !isFlat ? "#faf9f5" : "#16382c";
          return (
            <g key={item.id}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={h}
                fill={fill}
                stroke="#faf9f5"
                strokeWidth="1"
              />
              <text
                x={x + barW / 2}
                y={inside ? plotBottom - 4 : y - 3}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="600"
                fill={labelFill}
              >
                {Math.round(item.value)}
              </text>
              <text x={x + barW / 2} y={plotBottom + 14} textAnchor="middle" fontSize="10">
                {item.label}
              </text>
            </g>
          );
        })}

        <path
          d={`M${plotLeft} ${plotTop}V${plotBottom}H${plotRight}V${plotTop}`}
          fill="none"
          stroke={muted}
        />

        <polyline points={polyPoints} fill="none" stroke={warm} strokeWidth="2.2" />
        {cumPcts.map((pct, i) => (
          <circle
            key={i}
            cx={plotLeft + (i + 1) * barW}
            cy={yPct(pct)}
            r="2.6"
            fill={warm}
          />
        ))}
        <Point x={plotLeft + 2 * barW} y={yPct(top2Pct)} />

        {focusOpacity > 0.02 && (
          <g opacity={focusOpacity}>
            <rect
              x={plotLeft - 2}
              y={plotTop - 7}
              width={barW * 2 + 4}
              height={plotH + 9}
              rx="3"
              fill="none"
              stroke={ink}
              strokeWidth="1.8"
            />
            <text
              x={plotLeft + barW}
              y={plotTop - 11}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="700"
              fill={ink}
            >
              Aランク重点(80%)
            </text>
          </g>
        )}

        <text x={plotLeft - 4} y={plotTop + 3} textAnchor="end" fontSize="10">
          100
        </text>
        <text x={plotLeft - 4} y={yCount(50) + 3} textAnchor="end" fontSize="10">
          50
        </text>
        <text x={plotLeft - 4} y={plotBottom + 3} textAnchor="end" fontSize="10">
          0
        </text>

        <text x={plotRight + 4} y={plotTop + 3} fontSize="10">
          100%
        </text>
        <text x={plotRight + 4} y={yPct(80) + 3} fontSize="10" fill={accent} fontWeight="600">
          80%
        </text>
        <text x={plotRight + 4} y={yPct(50) + 3} fontSize="10">
          50%
        </text>
        <text x={plotRight + 4} y={plotBottom + 3} fontSize="10">
          0%
        </text>

        <rect x="12" y="174" width="9" height="8" fill={ink} />
        <text x="24" y="182" fontSize="10">
          重点項目
        </text>
        <rect x="76" y="174" width="9" height="8" fill={otherBar} />
        <text x="88" y="182" fontSize="10">
          その他(右端)
        </text>
        <path d="M160 178H174" stroke={warm} strokeWidth="2.2" />
        <text x="178" y="182" fontSize="10">
          累積比
        </text>
        <path d="M222 178H236" stroke={accent} strokeDasharray="4 2" strokeWidth="1.5" />
        <text x="240" y="182" fontSize="10">
          80%目安
        </text>
      </svg>
    ),
  };
}

export default function B04Experiment({ kind }: { kind: B04Workbench }) {
  return (
    <ExperimentShell
      story={stories[kind]}
      read={(value) => {
        switch (kind) {
          case "histogram":
            return readHistogram(value);
          case "pareto-chart":
            return readPareto(value);
        }
      }}
    />
  );
}
