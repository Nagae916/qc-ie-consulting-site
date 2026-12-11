import Link from "next/link";
import Image from "next/image";
import type { CSSProperties } from "react";
import { AtlasCorners } from "@/components/site/AtlasCorners";
import s from "./JourneyStage.module.css";

// Both the SVG and the node anchors use this coordinate system. Fold long routes
// into a second row so that labels stay legible at the tablet breakpoint.
function routeLayout(count: number) {
  const rows = Math.ceil(count / 8);
  const columns = Math.ceil(count / rows);
  const height = 280 + (rows - 1) * 180;
  const points = Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / columns), slot = i % columns;
    const col = row % 2 ? columns - slot - 1 : slot;
    const gap = Math.min(190, 880 / Math.max(1, columns - 1));
    return { x: 500 + (col - (columns - 1) / 2) * gap,
      y: 144 + row * 180 + 23 * Math.sin(col * 1.55), row };
  });
  let path = "";
  points.forEach((p, i) => {
    const prev = points[i - 1];
    if (!prev) { path = `M ${p.x} ${p.y}`; return; }
    const mid = (prev.x + p.x) / 2;
    const bend = prev.row === p.row ? mid : prev.x + (prev.row % 2 ? -54 : 54);
    path += ` C ${bend} ${prev.y}, ${bend} ${p.y}, ${p.x} ${p.y}`;
  });
  return { height, columns, points, path };
}

export function JourneyStage({stages, current, route, costume}: {
  stages: readonly {label:string}[]; current:number; route:string; costume:string;
}) {
  const {height, columns, points, path} = routeLayout(stages.length);
  return <section className={s.frame} aria-labelledby="map-title">
    <AtlasCorners kind="map"/>
    <h2 id="map-title" className={s.plate}>ステージマップ</h2>
    <div className={s.landscape} style={{"--height": height + "px", "--label-width": (96 / columns) + "%"} as CSSProperties}>
      <span className={s.ribbon}>進捗 {current + 1} / {stages.length}</span>
      <svg className={s.route} aria-hidden="true" viewBox={`0 0 1000 ${height}`} preserveAspectRatio="none">
        <path d={path} fill="none" stroke="#9C7C38" strokeWidth="3" strokeDasharray="2 7" strokeLinecap="round" vectorEffect="non-scaling-stroke"/>
      </svg>
      <ol className={s.stages}>{stages.map((stage,i) => {
        const p = points[i]!;
        return <li key={i} style={{"--row": Math.floor(i / 2) + 1, "--x": p.x / 10 + "%", "--y": p.y / height * 100 + "%"} as CSSProperties}>
          <Link shallow scroll={false} href={route + "?step=" + (i + 1)} aria-current={i === current ? "step" : undefined}>
            <span className={s.node}>{i + 1}</span><span className={s.label}>{stage.label}</span>
            {i === current && <Image className={s.marker} src={`/images/cast/domains/kyu_domain_${costume}.png`} alt="" width={48} height={48} unoptimized/>}
          </Link>
        </li>;
      })}</ol>
    </div>
  </section>;
}
