import Link from "next/link";
import { trackNextStepClick } from "@/lib/ga";
import styles from "./PeStudyLinks.module.css";

const peSteps = [
  { href: "/roadmaps/pe-ie", type: "pe_ie_roadmap", label: "技術士（経営工学部門）の", action: "学習ロードマップを見る" },
  { href: "/guides/engineer/past-exam-trend-map", type: "past_exam_trend_map", label: "出題傾向・設問パターン整理で", action: "関連テーマを確認する" },
];

export default function PeStudyLinks({ source }: { source: string }) {
  return <nav className={styles.peSteps} aria-label="技術士の次の学習ステップ">
    {peSteps.map(({ href, type, label, action }) => (
      <Link key={type} href={href} prefetch={false} onClick={() => trackNextStepClick({
        destination: href, link_type: type, source_path: source,
      })}>
        <span>{label}<wbr />{action}</span><span aria-hidden="true">→</span>
      </Link>
    ))}
  </nav>;
}
