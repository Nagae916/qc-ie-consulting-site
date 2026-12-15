import { ExperimentShell, Point, type Story } from "./ExperimentShell";

export type B03Workbench =
  | "kanban"
  | "variance-std-dev"
  | "coefficient-of-variation"
  | "boxplot-five-number"
  | "safety-risk-assessment"
  | "frequency-severity-rate";

const ink = "#1c3b2b";
const inkLight = "#c9ddcf";
const warm = "#6c5640";
const accent = "#796019";
const accentLight = "#F0E7CF";
const muted = "#85998a";
const gridLine = "#d4dbd1";
const bgBar = "#e3e8de";

const fmt = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 0 });
const fmtClean = (v: number) => (Math.abs(v - Math.round(v)) < 0.05 ? String(Math.round(v)) : v.toFixed(1));

const stories: Record<B03Workbench, Story> = {
  kanban: {
    frames: [
      {
        name: "長い補充LT",
        value: 2.5,
        caption: "補充に2.5日かかると、22枚のかんばん（最大1,100個）を循環させる必要があります。",
      },
      {
        name: "標準運用",
        value: 1.5,
        caption: "標準のLT1.5日（日量400個・安全率10%・50個/箱）では14枚・最大700個です。",
      },
      {
        name: "LT短縮",
        value: 0.5,
        caption: "LTを0.5日へ短縮すると5枚・最大250個まで減り、標準比で64%の在庫削減になります。",
      },
    ],
    conclusion:
      "必要枚数は切り上げ(日量×LT×(1+安全率)÷収容数)。LTを1.5日から0.5日へ縮めると14枚から5枚（-64%）へ減少。",
  },
  "variance-std-dev": {
    frames: [
      {
        name: "極小標本 n=3",
        value: 3,
        caption: "n=3では標本平均の偏りが大きく、÷nは不偏分散より33.3%も小さく出ます。",
      },
      {
        name: "小標本 n=5",
        value: 5,
        caption: "抜き取りn=5でも÷nは常に20.0%の過小評価。÷(n−1)の補正が不可欠です。",
      },
      {
        name: "大標本 n=20",
        value: 20,
        caption: "n=20まで増えると差は5.0%へ縮小し、÷nと不偏分散がほぼ一致します。",
      },
    ],
    conclusion:
      "標本数nが小さいほど÷nは母分散を-100/n%過小評価。n=5で-20%、n=20で-5%へ収束し、推定には÷(n−1)を使う。",
  },
  "coefficient-of-variation": {
    frames: [
      {
        name: "同等の安定度",
        value: 2,
        caption: "商品Bの標準偏差が2個ならCVは0.10となり、主力品A（平均1,000・σ100）と同じXランクです。",
      },
      {
        name: "Bの乱高下（Z）",
        value: 14,
        caption: "標準偏差14個でも平均20個に対してはCV=0.70（70%）となり、不安定なZランクへ跳ね上がります。",
      },
      {
        name: "標準比較（逆転）",
        value: 10,
        caption: "標準偏差はB(10個)がA(100個)の1/10でも、CVではB(0.50)がA(0.10)の5倍不安定と逆転します。",
      },
    ],
    conclusion:
      "変動係数CV＝標準偏差÷平均。A(100÷1,000=0.10・X)より、B(10÷20=0.50・Z)の方が相対的に5倍ばらつく。",
  },
  "boxplot-five-number": {
    frames: [
      {
        name: "安定ライン",
        value: 54,
        caption: "最大値が54までは上限フェンス（Q3＋1.5×IQR＝54）以内で、外れ値はありません。",
      },
      {
        name: "フェンス超過",
        value: 60,
        caption: "最大値が54を超えると右ひげは52で止まり、60は赤点（外れ値）として分離されます。",
      },
      {
        name: "外れ値72でも箱は不動",
        value: 72,
        caption: "最大値が72まで伸びても、箱（Q1=49〜Q3=51）と中央値50は一切動きません。",
      },
    ],
    conclusion:
      "外れ値基準はQ3＋1.5×IQR（ここでは54）。最大値が72へ跳ねても、四分位数と中央値50は影響を受けない。",
  },
  "safety-risk-assessment": {
    frames: [
      {
        name: "対策前（回転体）",
        value: 0,
        caption: "むき出しの回転体は重篤度4×可能性3＝12点（高リスク）。直ちに対策が必要です。",
      },
      {
        name: "注意喚起のみ",
        value: 1,
        caption: "貼り紙や教育だけでは可能性が2へ下がる程度で8点（中）。うっかりの残留リスクが残ります。",
      },
      {
        name: "工学的防護",
        value: 2,
        caption: "安全カバーとインターロックで物理遮断すると可能性1へ下がり4点（低）まで低減します。",
      },
      {
        name: "本質安全設計",
        value: 3,
        caption: "危険源そのものを除去・低出力化すると重篤度1×可能性1＝1点となり、最も確実に安全化します。",
      },
    ],
    conclusion:
      "対策は①本質安全→②工学的防護→③管理的対策の順。注意喚起(8点)より防護(4点)・本質安全(1点)が確実。",
  },
  "frequency-severity-rate": {
    frames: [
      {
        name: "軽傷多発型",
        value: 0,
        caption: "軽傷が6件/100万h続くと強度率0.024でも度数率6.00となり、重大災害の予備軍です。",
      },
      {
        name: "重大1件型",
        value: 1,
        caption: "度数率1.00と低くても、重大障害1件（損失1,500日）で強度率は1.500へ跳ね上がります。",
      },
      {
        name: "安全優良型",
        value: 2,
        caption: "200万hで軽傷1件なら度数率0.50・強度率0.003。左下の安全優良ゾーンへ着地します。",
      },
    ],
    conclusion:
      "度数率(頻度)と強度率(重さ)は必ず2軸で監視。軽傷多発(6.00/0.024)も重大1件(1.00/1.500)も避け左下を目指す。",
  },
};

const kanbanCount = (lt: number) => Math.ceil((400 * lt * 11) / 500 - 1e-9);
const kanbanCurve = Array.from({ length: 41 }, (_, i) => {
  const t = 0.5 + (2 * i) / 40;
  const x = 28 + ((t - 0.5) / 2) * 276;
  const y = 126 - (kanbanCount(t) / 24) * 58;
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}).join(" ");

function readKanban(lt: number) {
  const count = kanbanCount(lt);
  const stock = count * 50;
  const px = 28 + ((lt - 0.5) / 2) * 276;
  const py = 126 - (count / 24) * 58;
  const stdX = 28 + ((1.5 - 0.5) / 2) * 276;
  const stdY = 126 - (14 / 24) * 58;
  return {
    input: "補充リードタイム（LT）",
    inputValue: `${lt.toFixed(1)} 日`,
    output: "必要かんばん / 最大在庫",
    outputValue: `${count}枚 / ${fmt.format(stock)}個`,
    graph: (
      <svg viewBox="0 0 320 168" role="img" aria-label="補充リードタイムとかんばん必要枚数・循環カードの推移">
        <text x="12" y="14" fontSize="11">
          循環かんばん（22枠中 {count}枚稼働）
        </text>
        {Array.from({ length: 22 }, (_, i) => {
          const row = Math.floor(i / 11);
          const col = i % 11;
          const x = 12 + col * 27;
          const y = 22 + row * 18;
          const active = i < count;
          return (
            <g key={i}>
              <rect
                x={x}
                y={y}
                width="22"
                height="13"
                rx="2"
                fill={active ? ink : "#ecefe8"}
                stroke={active ? ink : "#c7d1c8"}
                strokeDasharray={active ? undefined : "2 2"}
              />
              {active && <rect x={x} y={y} width="22" height="3" rx="1" fill={warm} />}
            </g>
          );
        })}
        <path d="M28 66V126H304" fill="none" stroke={muted} />
        <polyline points={kanbanCurve} fill="none" stroke={ink} strokeWidth="2" />
        <circle cx={stdX} cy={stdY} r="3" fill="#faf9f5" stroke={muted} strokeWidth="1.5" />
        <path d={`M${px} 126V${py}`} stroke={muted} strokeDasharray="2 3" />
        <Point x={px} y={py} />
        <text x="24" y="72" textAnchor="end" fontSize="10">
          24
        </text>
        <text x="24" y="126" textAnchor="end" fontSize="10">
          0
        </text>
        <text x="30" y="142" fontSize="10">
          0.5日
        </text>
        <text x="166" y="142" textAnchor="middle" fontSize="10">
          1.5日(標準)
        </text>
        <text x="304" y="142" textAnchor="end" fontSize="10">
          2.5日
        </text>
        <rect x="12" y="153" width="9" height="8" fill={ink} />
        <text x="25" y="161" fontSize="10">
          稼働かんばん
        </text>
        <rect x="104" y="153" width="9" height="8" fill="#ecefe8" stroke="#c7d1c8" />
        <text x="117" y="161" fontSize="10">
          削減できた枠
        </text>
        <text x="304" y="161" textAnchor="end" fontSize="10">
          D=400・α=10%・C=50
        </text>
      </svg>
    ),
  };
}

const varianceCurve = Array.from({ length: 35 }, (_, i) => {
  const n = 3 + (17 * i) / 34;
  const ratio = (n - 1) / n;
  const x = 36 + ((n - 3) / 17) * 268;
  const y = 134 - ((ratio - 0.6) / 0.4) * 56;
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}).join(" ");

function readVariance(n: number) {
  const ratio = (n - 1) / n;
  const sampleVar = 10 * ratio;
  const biasPct = -100 / n;
  const unbiasedSd = Math.sqrt(10);
  const px = 36 + ((n - 3) / 17) * 268;
  const py = 134 - ((ratio - 0.6) / 0.4) * 56;
  const sampleBarW = 170 * ratio;
  return {
    input: "標本サイズ（n）",
    inputValue: `n = ${fmtClean(n)} 個`,
    output: "÷nの過小評価率 / 不偏s",
    outputValue: `${biasPct.toFixed(1)}% / ${unbiasedSd.toFixed(2)}`,
    graph: (
      <svg viewBox="0 0 320 178" role="img" aria-label="標本サイズnによる標本分散と不偏分散の差の収束">
        <text x="12" y="21" fontSize="11">
          不偏 ÷(n−1)
        </text>
        <rect x="92" y="11" width="170" height="13" fill={ink} />
        <text x="268" y="21" fontSize="11">
          10.0
        </text>
        <text x="12" y="43" fontSize="11">
          標本 ÷n
        </text>
        <rect x="92" y="33" width="170" height="13" fill={accentLight} />
        <rect x="92" y="33" width={sampleBarW} height="13" fill={warm} />
        <text x="268" y="43" fontSize="11" fill={accent}>
          {sampleVar.toFixed(1)}
        </text>
        <path d="M12 58H308" stroke={gridLine} />
        <path d="M36 74V134H304" fill="none" stroke={muted} />
        <path d="M36 78H304" stroke={ink} strokeDasharray="5 3" strokeWidth="1.5" />
        <polyline points={varianceCurve} fill="none" stroke={accent} strokeWidth="2.2" />
        <path d={`M${px} 134V${py}`} stroke={muted} strokeDasharray="2 3" />
        <Point x={px} y={py} />
        <text x="32" y="81" textAnchor="end" fontSize="10">
          100%
        </text>
        <text x="32" y="109" textAnchor="end" fontSize="10">
          80%
        </text>
        <text x="32" y="137" textAnchor="end" fontSize="10">
          60%
        </text>
        <text x="36" y="152" fontSize="10">
          n=3
        </text>
        <text x="146" y="152" textAnchor="middle" fontSize="10">
          n=10
        </text>
        <text x="304" y="152" textAnchor="end" fontSize="10">
          n=20
        </text>
        <path d="M12 167H28" stroke={ink} strokeDasharray="5 3" strokeWidth="1.5" />
        <text x="32" y="171" fontSize="10">
          真の母分散(100%)
        </text>
        <path d="M150 167H166" stroke={accent} strokeWidth="2" />
        <text x="170" y="171" fontSize="10">
          ÷nの比率 (n−1)/n
        </text>
      </svg>
    ),
  };
}

function readCv(sigmaB: number) {
  const cvA = 0.1;
  const cvB = sigmaB / 20;
  const rank = cvB < 0.25 ? "X" : cvB < 0.5 ? "Y" : "Z";
  const bColor = cvB < 0.25 ? ink : cvB < 0.5 ? warm : accent;
  const cvX = (c: number) => 68 + (c / 0.8) * 190;
  return {
    input: "商品Bの標準偏差（平均20個）",
    inputValue: `${sigmaB.toFixed(1)} 個`,
    output: "商品BのCV（vs A: 0.10）",
    outputValue: `${cvB.toFixed(2)} / ${rank}`,
    graph: (
      <svg viewBox="0 0 320 180" role="img" aria-label="商品Aと商品Bの標準偏差と変動係数CVの比較">
        <text x="12" y="15" fontSize="11" fontWeight="600">
          標準偏差 σ（絶対値：Aが大きく見える）
        </text>
        <text x="12" y="34" fontSize="11">
          商品A
        </text>
        <rect x="68" y="24" width="190" height="12" fill={muted} />
        <text x="264" y="34" fontSize="11">
          100個
        </text>
        <text x="12" y="54" fontSize="11">
          商品B
        </text>
        <rect x="68" y="44" width="190" height="12" fill={bgBar} />
        <rect x="68" y="44" width={190 * (sigmaB / 100)} height="12" fill={warm} />
        <text x="264" y="54" fontSize="11">
          {sigmaB.toFixed(1)}個
        </text>
        <path d="M12 68H308" stroke={gridLine} />
        <text x="12" y="85" fontSize="11" fontWeight="600">
          変動係数 CV（平均で割ると評価が逆転）
        </text>
        <path d={`M${cvX(0.25)} 93V138`} stroke={muted} strokeDasharray="3 3" />
        <path d={`M${cvX(0.5)} 93V138`} stroke={accent} strokeDasharray="3 3" />
        <text x="12" y="106" fontSize="11">
          商品A
        </text>
        <rect x="68" y="96" width="190" height="12" fill={bgBar} />
        <rect x="68" y="96" width={190 * (cvA / 0.8)} height="12" fill={ink} />
        <text x="264" y="106" fontSize="11" fill={ink}>
          0.10 X
        </text>
        <text x="12" y="128" fontSize="11">
          商品B
        </text>
        <rect x="68" y="118" width="190" height="12" fill={bgBar} />
        <rect x="68" y="118" width={190 * (cvB / 0.8)} height="12" fill={bColor} />
        <Point x={cvX(cvB)} y={124} />
        <text x="264" y="128" fontSize="11" fill={bColor}>
          {cvB.toFixed(2)} {rank}
        </text>
        <text x="97" y="152" textAnchor="middle" fontSize="10">
          X(&lt;0.25)
        </text>
        <text x="157" y="152" textAnchor="middle" fontSize="10">
          Y(0.25-)
        </text>
        <text x="223" y="152" textAnchor="middle" fontSize="10">
          Z(0.50+)
        </text>
        <text x="12" y="172" fontSize="10">
          相対比：商品BのCVは商品Aの {(cvB / cvA).toFixed(1)} 倍（平均A=1,000・B=20）
        </text>
      </svg>
    ),
  };
}

const fixedBoxDots = [
  { val: 46, row: 0 },
  { val: 48, row: 0 },
  { val: 49, row: 0 },
  { val: 50, row: 0 },
  { val: 50, row: 1 },
  { val: 51, row: 0 },
  { val: 51, row: 1 },
  { val: 52, row: 0 },
] as const;

function readBoxplot(v: number) {
  const isOutlier = v > 54.05;
  const whiskerMax = isOutlier ? 52 : v;
  const xPos = (val: number) => 16 + ((val - 44) / 32) * 288;
  const fenceX = xPos(54);
  return {
    input: "最大データ値（9件目）",
    inputValue: fmtClean(v),
    output: "中央値 / 外れ値判定",
    outputValue: `50 / ${isOutlier ? "外れ値あり" : "範囲内"}`,
    graph: (
      <svg viewBox="0 0 320 156" role="img" aria-label="箱ひげ図と上限フェンス54を超える外れ値の分離">
        <text x="12" y="15" fontSize="11">
          Q1=49・中央値=50・Q3=51（IQR=2）
        </text>
        <rect x={fenceX} y="44" width={304 - fenceX} height="48" fill={accentLight} opacity={isOutlier ? 0.55 : 0.2} />
        <path d={`M${fenceX} 26V104`} stroke={warm} strokeDasharray="4 3" strokeWidth="1.5" />
        <text x={fenceX + 6} y="35" fontSize="10" fill={warm}>
          上限フェンス 54 (Q3+1.5×IQR)
        </text>
        <path
          d={`M${xPos(46)} 68H${xPos(49)}M${xPos(46)} 58V78M${xPos(51)} 68H${xPos(whiskerMax)}M${xPos(whiskerMax)} 58V78`}
          stroke={ink}
          strokeWidth="2"
        />
        <rect x={xPos(49)} y="50" width={xPos(51) - xPos(49)} height="36" fill={inkLight} stroke={ink} strokeWidth="2" />
        <path d={`M${xPos(50)} 50V86`} stroke={ink} strokeWidth="3" />
        {isOutlier && <path d={`M${fenceX} 68H${xPos(v)}`} stroke={accent} strokeDasharray="2 3" />}
        <Point x={xPos(v)} y={68} />
        {fixedBoxDots.map((dot, i) => (
          <circle key={i} cx={xPos(dot.val)} cy={98 - dot.row * 6} r="2.2" fill={ink} />
        ))}
        <path d="M16 112H304" stroke={muted} />
        <text x="16" y="127" fontSize="10">
          44
        </text>
        <text x={xPos(50)} y="127" textAnchor="middle" fontSize="10">
          50
        </text>
        <text x={fenceX} y="127" textAnchor="middle" fontSize="10" fill={warm}>
          54
        </text>
        <text x={xPos(60)} y="127" textAnchor="middle" fontSize="10">
          60
        </text>
        <text x={xPos(72)} y="127" textAnchor="middle" fontSize="10">
          72
        </text>
        <rect x="12" y="140" width="10" height="8" fill={inkLight} stroke={ink} />
        <text x="26" y="148" fontSize="10">
          中央50%(箱)
        </text>
        <path d="M104 144H118" stroke={warm} strokeDasharray="4 2" strokeWidth="1.5" />
        <text x="122" y="148" fontSize="10">
          上限フェンス54
        </text>
        <circle cx="216" cy="144" r="3.5" fill="#f8f7f1" stroke={accent} strokeWidth="2" />
        <text x="224" y="148" fontSize="10">
          最大値(9件目)
        </text>
      </svg>
    ),
  };
}

const riskStops = [
  { sev: 4, prob: 3 },
  { sev: 4, prob: 2 },
  { sev: 4, prob: 1 },
  { sev: 1, prob: 1 },
] as const;

const riskColLabels = ["1 稀", "2 あり", "3 高め", "4 頻繁"] as const;
const riskRowLabels = ["1 軽微", "2 中", "3 重傷", "4 重大"] as const;

function readRisk(t: number) {
  const clamped = Math.max(0, Math.min(3, t));
  const idx = Math.min(2, Math.floor(clamped));
  const frac = clamped - idx;
  const a = riskStops[idx] ?? riskStops[0];
  const b = riskStops[idx + 1] ?? riskStops[3];
  const sev = a.sev + (b.sev - a.sev) * frac;
  const prob = a.prob + (b.prob - a.prob) * frac;
  const score = sev * prob;
  const level = score >= 9 ? "高" : score >= 5 ? "中" : "低";
  const mx = (p: number) => 76 + (p - 0.5) * 54;
  const my = (s: number) => 40 + (s - 0.5) * 28;
  return {
    input: "重篤度 × 発生可能性",
    inputValue: `${fmtClean(sev)} × ${fmtClean(prob)}`,
    output: "リスクスコア / 判定",
    outputValue: `${Math.round(score)} 点（${level}）`,
    graph: (
      <svg viewBox="0 0 320 178" role="img" aria-label="4×4リスクマトリクス上の対策優先順によるリスク低減経路">
        <text x="10" y="15" fontSize="10" fontWeight="600">
          重篤度↓
        </text>
        <text x="184" y="15" textAnchor="middle" fontSize="10" fontWeight="600">
          発生可能性 →
        </text>
        {riskColLabels.map((label, c) => (
          <text key={label} x={76 + (c + 0.5) * 54} y="34" textAnchor="middle" fontSize="10">
            {label}
          </text>
        ))}
        {riskRowLabels.map((label, r) => (
          <text key={label} x="70" y={40 + (r + 0.5) * 28 + 4} textAnchor="end" fontSize="10">
            {label}
          </text>
        ))}
        {Array.from({ length: 16 }, (_, cellIdx) => {
          const r = Math.floor(cellIdx / 4);
          const c = cellIdx % 4;
          const cellScore = (r + 1) * (c + 1);
          const fill = cellScore >= 9 ? "#F3E9CC" : cellScore >= 5 ? "#f6e7c4" : "#d4e6d8";
          const x = 76 + c * 54;
          const y = 40 + r * 28;
          return (
            <g key={cellIdx}>
              <rect x={x} y={y} width="54" height="28" fill={fill} stroke="#faf9f5" strokeWidth="1.5" />
              <text x={x + 5} y={y + 11} fontSize="10" fill="#496458">
                {cellScore}
              </text>
            </g>
          );
        })}
        <polyline
          points={riskStops.map((stop) => `${mx(stop.prob)},${my(stop.sev)}`).join(" ")}
          fill="none"
          stroke={ink}
          strokeDasharray="4 3"
          strokeWidth="1.8"
        />
        <circle cx={mx(3)} cy={my(4)} r="5" fill="none" stroke={accent} strokeDasharray="2 2" strokeWidth="1.5" />
        <Point x={mx(prob)} y={my(sev)} />
        <rect x="16" y="162" width="9" height="8" fill="#d4e6d8" stroke="#9eb8a6" />
        <text x="29" y="170" fontSize="10">
          低(1-4)
        </text>
        <rect x="82" y="162" width="9" height="8" fill="#f6e7c4" stroke="#c8b382" />
        <text x="95" y="170" fontSize="10">
          中(5-8)
        </text>
        <rect x="148" y="162" width="9" height="8" fill="#F3E9CC" stroke="#BAA774" />
        <text x="161" y="170" fontSize="10">
          高(9-16)
        </text>
        <circle cx="222" cy="166" r="3.5" fill="none" stroke={accent} strokeDasharray="2 1" />
        <text x="230" y="170" fontSize="10">
          対策前(12点)
        </text>
      </svg>
    ),
  };
}

const rateStops = [
  { freq: 6.0, sev: 0.024 },
  { freq: 1.0, sev: 1.5 },
  { freq: 0.5, sev: 0.003 },
] as const;

function readRates(t: number) {
  const clamped = Math.max(0, Math.min(2, t));
  const idx = Math.min(1, Math.floor(clamped));
  const frac = clamped - idx;
  const a = rateStops[idx] ?? rateStops[0];
  const b = rateStops[idx + 1] ?? rateStops[2];
  const freq = a.freq + (b.freq - a.freq) * frac;
  const sev = a.sev + (b.sev - a.sev) * frac;
  const xPos = (f: number) => 42 + (f / 7) * 262;
  const yPos = (s: number) => 136 - (s / 1.6) * 108;
  const splitX = xPos(2);
  const splitY = yPos(0.5);
  return {
    input: "度数率（頻度 / 100万h）",
    inputValue: freq.toFixed(2),
    output: "強度率（重さ / 1,000h）",
    outputValue: sev.toFixed(3),
    graph: (
      <svg viewBox="0 0 320 180" role="img" aria-label="度数率と強度率の4象限マップと安全優良ゾーン">
        <text x="10" y="13" fontSize="10">
          強度率
        </text>
        <text x="304" y="13" textAnchor="end" fontSize="10">
          頻度 × 重さ 4象限マップ
        </text>
        <rect x="42" y="28" width={splitX - 42} height={splitY - 28} fill="#F6F1E3" />
        <rect x={splitX} y={splitY} width={304 - splitX} height={136 - splitY} fill="#faf2e1" />
        <rect x="42" y={splitY} width={splitX - 42} height={136 - splitY} fill={inkLight} />
        <path d={`M${splitX} 28V136M42 ${splitY}H304`} stroke={muted} strokeDasharray="4 3" />
        <path d="M42 28V136H304" fill="none" stroke={muted} />
        <polyline
          points={rateStops.map((stop) => `${xPos(stop.freq).toFixed(1)},${yPos(stop.sev).toFixed(1)}`).join(" ")}
          fill="none"
          stroke={muted}
          strokeDasharray="3 3"
          strokeWidth="1.5"
        />
        <circle cx={xPos(6.0)} cy={yPos(0.024)} r="3" fill={warm} />
        <circle cx={xPos(1.0)} cy={yPos(1.5)} r="3" fill={accent} />
        <circle cx={xPos(0.5)} cy={yPos(0.003)} r="3" fill={ink} />
        <text x="298" y="120" textAnchor="end" fontSize="10" fill={warm}>
          軽傷多発(6.00)
        </text>
        <text x="122" y="39" fontSize="10" fill={accent}>
          重大1件(強度1.50)
        </text>
        <text x="46" y="118" fontSize="10" fill={ink}>
          安全優良
        </text>
        <Point x={xPos(freq)} y={yPos(sev)} />
        <text x="38" y="32" textAnchor="end" fontSize="10">
          1.6
        </text>
        <text x="38" y="106" textAnchor="end" fontSize="10">
          0.5
        </text>
        <text x="38" y="139" textAnchor="end" fontSize="10">
          0
        </text>
        <text x="42" y="154" fontSize="10">
          0
        </text>
        <text x={splitX} y="154" textAnchor="middle" fontSize="10">
          2.0
        </text>
        <text x={xPos(4)} y="154" textAnchor="middle" fontSize="10">
          4.0
        </text>
        <text x={xPos(6)} y="154" textAnchor="middle" fontSize="10">
          6.0
        </text>
        <rect x="42" y="164" width="9" height="8" fill={inkLight} stroke={ink} />
        <text x="55" y="172" fontSize="10">
          安全優良ゾーン
        </text>
        <text x="304" y="172" textAnchor="end" fontSize="10">
          横軸：度数率（死傷者数/100万h）
        </text>
      </svg>
    ),
  };
}

export default function B03Experiment({ kind }: { kind: B03Workbench }) {
  return (
    <ExperimentShell
      story={stories[kind]}
      read={(value) => {
        switch (kind) {
          case "kanban":
            return readKanban(value);
          case "variance-std-dev":
            return readVariance(value);
          case "coefficient-of-variation":
            return readCv(value);
          case "boxplot-five-number":
            return readBoxplot(value);
          case "safety-risk-assessment":
            return readRisk(value);
          case "frequency-severity-rate":
            return readRates(value);
        }
      }}
    />
  );
}
