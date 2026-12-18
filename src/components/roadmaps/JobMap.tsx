import Image from "next/image";
import Link from "next/link";
import { general, specialists, type Job } from "@/data/certification-jobs";
import styles from "./JobMap.module.css";

function JobCard({ job }: { job: Job }) {
  const { slug, sprite, name, focus } = job;
  const content = <>
    <span className={styles.medal}>
      <Image src={`/images/jobs/torinome_job_kyu_${sprite}_v3.png`} width={96} height={96} alt="" unoptimized />
    </span>
    <span className={styles.copy}><strong>{name}</strong><small>{focus}</small></span>
  </>;
  return slug
    ? <Link className={styles.card} href={"/roadmaps/" + slug} prefetch={false}>{content}</Link>
    : <div className={styles.pending}>{content}</div>;
}

export function JobMap() {
  return <nav className={styles.map} aria-label="資格別の進路">
    <p className={styles.label}>ハイクラス職・総合領域</p>
    <div className={styles.general}>
      {general.map(job => <JobCard key={job.sprite} job={job} />)}
    </div>
    <p className={styles.label}>専門・基本ジョブ</p>
    <div className={styles.specialists}>
      {specialists.map(job => <JobCard key={job.sprite} job={job} />)}
    </div>
  </nav>;
}
