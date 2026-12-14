import { Fragment } from "react";
import styles from "./MeanBars.module.css";

type Segment = { label: string; value?: number };
const number = new Intl.NumberFormat("ja-JP", { maximumSignificantDigits: 12 });

export function MeanBars({ segments, unit, axisLabel, meanLabel = "平均" }: { segments: Segment[]; unit: string; axisLabel: string; meanLabel?: string }) {
  const rows = segments.filter((row): row is Segment & { value: number } =>
    typeof row.value === "number" && Number.isFinite(row.value) && row.value >= 0);
  if (!rows.length) return null;

  const max = Math.max(...rows.map(row => row.value));
  const fraction = (value: number) => max > 0 ? value / max : 0;
  const meanFraction = rows.reduce((sum, row) => sum + fraction(row.value), 0) / rows.length;
  const meanText = number.format(meanFraction * max) + unit;
  const describe = rows.map(row => row.label + "：" + number.format(row.value) + unit).join("、");

  return (
    <div className={styles.chart} role="img"
      aria-label={`横棒グラフ。${axisLabel}。各棒の起点は0。${describe}。最下段は${meanLabel}：${meanText}。`}>
      <div className={styles.grid}>
        {rows.map(({ label, value }, i) => (
          <Fragment key={i}>
            <span className={styles.label} style={{ gridRow: i + 1 }}>{label}</span>
            <span className={styles.track} style={{ gridRow: i + 1 }}>
              <span className={styles.bar} style={{ width: fraction(value) * 100 + "%" }} />
            </span>
            <span className={styles.value} style={{ gridRow: i + 1 }}>{number.format(value)}{unit}</span>
          </Fragment>
        ))}
        <strong className={styles.label} style={{ gridRow: rows.length + 1 }}>{meanLabel}</strong>
        <span className={styles.track} style={{ gridRow: rows.length + 1 }}>
          <span className={`${styles.bar} ${styles.average}`} style={{ width: meanFraction * 100 + "%" }} />
        </span>
        <strong className={styles.value} style={{ gridRow: rows.length + 1 }}>{meanText}</strong>
        <div className={styles.axis} style={{ gridRow: rows.length + 2 }}>
          {axisLabel}
        </div>
      </div>
    </div>
  );
}
