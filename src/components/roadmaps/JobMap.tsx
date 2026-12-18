import Image from "next/image";
import Link from "next/link";
import type { CertId } from "@/data/keyword-platform";
import styles from "./JobMap.module.css";

type Job = { id: CertId | null; sprite: string; name: string; focus: string };

const general: Job[] = [
  { id: "pe-ie", sprite: "pe", name: "技術士（経営工学部門）", focus: "経営工学全体を俯瞰する総合職" },
];
const specialists: Job[] = [
  { id: "qc-kentei", sprite: "qc", name: "QC検定", focus: "品質・改善" },
  { id: "biz-career-production", sprite: "production", name: "生産管理", focus: "物流・工程" },
  { id: "toukei-2", sprite: "stat", name: "統計検定", focus: "データ・数理" },
  { id: null, sprite: "ds", name: "DS検定", focus: "準備中" },
];

export const jobOrder = [...general, ...specialists].map(job => job.id);

type JobMapProps = { onSelect?: (id: CertId) => void };

function JobCard({ job, onSelect }: JobMapProps & { job: Job }) {
  const { id, sprite, name, focus } = job;
  const content = <>
    <Image src={`/images/jobs/torinome_job_kyu_${sprite}_v2.png`} width={56} height={56} alt="" unoptimized />
    <span><strong>{name}</strong><small>{focus}</small></span>
  </>;
  if (!id) return <div id={onSelect ? "ds-preview" : undefined} className={styles.pending}>{content}</div>;
  return onSelect
    ? <a className={styles.card} href={"#" + id} aria-controls={id} onClick={() => onSelect(id)}>{content}</a>
    : <Link className={styles.card} href={"/roadmaps#" + id} prefetch={false}>{content}</Link>;
}

export function JobMap(props: JobMapProps) {
  return <nav id={props.onSelect ? "skill-tree" : undefined} className={styles.map} aria-label="資格別の進路">
    <p className={styles.label}>ハイクラス職・総合領域</p>
    <div className={styles.general}>
      {general.map(job => <JobCard key={job.sprite} job={job} {...props} />)}
    </div>
    <p className={styles.label}>専門・基本ジョブ</p>
    <div className={styles.specialists}>
      {specialists.map(job => <JobCard key={job.sprite} job={job} {...props} />)}
    </div>
  </nav>;
}
