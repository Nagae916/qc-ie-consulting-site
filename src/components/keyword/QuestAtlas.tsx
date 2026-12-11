import Link from "next/link";
import { useRouter } from "next/router";
import { AtlasCorners } from "@/components/site/AtlasCorners";
import { DialogueTurn } from "@/components/site/DialogueTurn";
import domains from "@/data/domains.json";
import { questPath } from "@/data/keyword-journey";
import type { buildStageMap } from "@/lib/journeys";
import { JourneyStage } from "./JourneyStage";
import { JourneyTermLinks } from "./JourneyTermLinks";
import s from "./JourneyStage.module.css";

type MapData = ReturnType<typeof buildStageMap>;
export function JourneyMap({ map }: { map: MapData }) {
  const router = useRouter();
  const step = Number(router.query.step);
  const count = map.stages.length;
  const current = Number.isInteger(step) && step >= 1 && step <= count ? step - 1 : 0;
  const active = map.stages[current]!;
  const route = questPath(map);
  return <main id="main-content" className={s.page}>
    <nav className={s.crumb} aria-label="パンくず">
      <Link href="/">トップ</Link> / <Link href={"/journeys/" + map.domain}>{domains[map.domain]}</Link> / <span aria-current="page">{map.title}</span>
    </nav>
    <header className={s.heading}><h1>{map.title}</h1>
      <p><span><b>入口：</b>{map.input}</span><i aria-hidden="true">→</i><span><b>ゴール：</b>{map.output}</span></p>
    </header>
    <aside className={s.dialogue} aria-label="キューとアイの案内">
      <DialogueTurn speaker="kyu" costume={map.costume}>「{map.group}」って、何から始めればいい？</DialogueTurn>
      <DialogueTurn speaker="ai" costume={map.costume}>{map.stages.every(v => !v.href) ? "教材は準備中だよ。" : "まずは「" + map.stages[0]!.label + "」から。"}目指すのは「{map.goal}」だよ。</DialogueTurn>
    </aside>
    <JourneyStage stages={map.stages} route={route} current={current} costume={map.costume}/>
    <section className={s.action} aria-labelledby="stage-title">
      <AtlasCorners kind="plate"/>
      <div aria-live="polite" aria-atomic="true">
        <h2 id="stage-title"><small>STAGE {String(current + 1).padStart(2,"0")}</small>{active.label}</h2>
        <p>{active.description}</p>
        {active.related.length > 0 && <p className={s.related}><JourneyTermLinks terms={active.related}/></p>}
      </div>
      <div className={s.actions}>
        {active.href ? <Link className={s.learn} href={active.href}>▶ このキーワードを学ぶ</Link> : <span className={s.pending}>準備中</span>}
        {current + 1 < count && <Link shallow scroll={false} href={route + "?step=" + (current + 2)}>次のステージへ →</Link>}
      </div>
    </section>
    <section className={s.flow} aria-labelledby="flow-title">
      <h2 id="flow-title">この道のりの流れ<small>（全{count}ステージ）</small></h2>
      <ol>{map.stages.map((stage, i) =>
        <li key={i} className={i === current ? s.selectedRow : undefined}>
          <Link className={s.selectRow} shallow scroll={false} href={route + "?step=" + (i + 1)}
            aria-current={i === current ? "step" : undefined} aria-label={`ステージ${i + 1}「${stage.label}」を選ぶ`}>
            <span className={s.ordinal}>{i + 1}.</span><strong>{stage.label}</strong>
          </Link>
          <p>{stage.description}</p>
          {stage.href ? <Link className={s.lesson} href={stage.href} aria-label={stage.label + "を学ぶ"}>学ぶ →</Link> : <span className={s.soon}>準備中</span>}
        </li>
      )}</ol>
    </section>
    <nav className={s.back} aria-label="関連する学習入口">
      <Link href={map.listHref}>この領域のキーワード一覧へ</Link><Link href="/roadmaps">資格ロードマップへ戻る</Link>
    </nav>
  </main>;
}
