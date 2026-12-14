import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next";
import Link from "next/link";
import { GuideDialogue } from "@/components/roadmaps/RoadmapGuide";
import { RoadmapSteps } from "@/components/roadmaps/RoadmapSteps";
import { SiteMeta } from "@/components/site/SiteMeta";
import { certificateRoadmaps, type CertificateSlug } from "@/data/certificate-roadmaps";
import { buildCertificateRoadmap } from "@/lib/roadmap-hub";
import hub from "./Roadmaps.module.css";
import styles from "./PeRoadmap.module.css";

export const getStaticPaths: GetStaticPaths = async () => ({
  paths:Object.keys(certificateRoadmaps).map(certificate => ({params:{certificate}})), fallback:false
});

export const getStaticProps: GetStaticProps<ReturnType<typeof buildCertificateRoadmap>> = async ({params}) => {
  const slug = params?.certificate;
  if (typeof slug !== "string" || !Object.prototype.hasOwnProperty.call(certificateRoadmaps, slug)) return {notFound:true};
  return {props:buildCertificateRoadmap(slug as CertificateSlug)};
};

function SchedulePhrase({text}:{text:string}) {
  return <>{text.split(/(?<=／ )|(?=（)|(?<=目安学習期間：)/u).map(part =>
    <span className={styles.phrase} key={part}>{part}</span>)}</>;
}

export default function CertificateRoadmap(p: InferGetStaticPropsType<typeof getStaticProps>) {
  return <>
    <SiteMeta title={p.title} path={"/roadmaps/"+p.slug} description={p.ai} />
    <main id="main-content" className={hub.page}>
      <nav aria-label="パンくず" className={hub.crumb}><Link href="/">トップ</Link> / <Link href="/roadmaps">資格ロードマップ</Link> / {p.title.replace(/\s*合格ロードマップ$/, "")}</nav>
      <header className={styles.intro}><h1>{p.title}</h1></header>
      <GuideDialogue turns={[
        ["/images/cast/domains/kyu_domain_"+p.costume+".png",p.kyu],
        ["/images/cast/domains/ai_domain_"+p.costume+".png",p.ai]
      ]} />
      <section className={styles.schedule} aria-labelledby="exam-schedule">
        <h2 id="exam-schedule">{p.schedule}</h2>
        {Array.isArray(p.dates) ? <p className={styles.sessions}>{p.dates.map((date,i) =>
          <span key={date}>{i > 0 && <i> ／ </i>}{date}</span>
        )}</p> : <p><SchedulePhrase text={p.dates} /></p>}
        {"eligibility" in p && <p><SchedulePhrase text={p.eligibility} /></p>}
        <p><SchedulePhrase text={p.estimate} /></p>
        <a href={p.officialUrl} target="_blank" rel="noopener noreferrer"><SchedulePhrase text={p.officialLabel} /></a>
      </section>
      <RoadmapSteps steps={p.steps} compactTimeline />
      <Link href="/roadmaps" className={styles.return}>◀ 資格マップ（全体一覧）へ戻る</Link>
    </main>
  </>;
}
