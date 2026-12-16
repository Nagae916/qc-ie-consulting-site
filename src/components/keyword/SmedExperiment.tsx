import { ExperimentShell } from "./ExperimentShell";
import styles from "./SmedExperiment.module.css";

const frames = [
  { name: "現状", value: 60, caption: "金型探し・準備・交換・試し打ち調整がすべて内段取" },
  { name: "内外分離＆外段取化", value: 25, caption: "準備・予熱・工具段取を稼働中へ移し、機械停止25分" },
  { name: "ワンタッチ化＆調整ゼロ", value: 8, caption: "クランプ標準化・位置決めピン化で、機械停止8分（シングル達成！）" },
] as const;

function read(minutes: number) {
  const stop = Math.round(minutes);
  const initial = frames[0].value;
  const scale = 300 / initial;
  return {
    input: "機械停止", inputValue: stop + "分",
    output: "短縮時間", outputValue: initial - stop + "分",
    graph: <svg className={styles.chart} viewBox="0 0 360 246" role="img"
      aria-label={`段取の機械停止時間：${stop}分（現状60分）`}>
      {frames.map(({ name, value }, i) => {
        // Freeze each completed step so its duration remains a baseline for the next.
        const visible = i === 0 || minutes < frames[i - 1]!.value;
        const duration = Math.max(value, minutes);
        const final = i === 2 && minutes === value;
        return <g key={name} transform={`translate(30 ${10 + i * 78})`} opacity={visible ? 1 : 0.35}>
          <text y="22">{name}</text>
          <path d="M0 48H300" stroke="#6C5640" strokeOpacity=".14" strokeWidth="24"/>
          {visible && <>
            <rect y="36" width={duration * scale} height="24"
              fill={final ? "#E2C15A" : i === 0 ? "#6C5640" : "#4A6252"}/>
            <path d={`M${duration * scale} 32v32`} stroke="#1C3B2B" strokeWidth="3"/>
            <text x="300" y="22" textAnchor="end">{Math.round(duration)}分</text>
          </>}
        </g>;
      })}
    </svg>,
  };
}

export default function SmedExperiment({ conclusion }: { conclusion: string }) {
  return <ExperimentShell story={{ frames, conclusion }} read={read} />;
}
