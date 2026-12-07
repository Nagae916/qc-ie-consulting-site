import atlas from "../../../public/images/home/worldmap-v4-1/worldmap_v4_1_coords.json";
import { Fragment, type CSSProperties, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { worldStations } from "@/data/world-stations";
import { mascotExpression } from "@/lib/mascot-expression";
import styles from "./WorldMap.module.css";

export function WorldMap() {
  const [active, setActive] = useState(0);
  const tabList = useRef<HTMLDivElement>(null);
  const pending = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    // A returning browser may have discarded React state. Read the original link's panel.
    function restore() {
      const link = document.getElementById(location.hash.slice(1));
      if (link instanceof HTMLButtonElement && tabList.current?.contains(link)) {
        const index = worldStations.findIndex(s => "tab-" + s.id === link.id);
        if (index >= 0) { setActive(index); link.focus(); }
        return;
      }
      if (!(link instanceof HTMLAnchorElement)) return;
      const index = worldStations.findIndex(s => "panel-" + s.id === link.closest('[role="tabpanel"]')?.id);
      if (index < 0) return;
      if (link.getClientRects().length) link.focus();
      else { pending.current = link; setActive(index); }
    }
    restore();
    window.addEventListener("pageshow", restore);
    window.addEventListener("hashchange", restore);
    return () => { window.removeEventListener("pageshow", restore); window.removeEventListener("hashchange", restore); };
  }, []);
  useEffect(() => {
    if (pending.current?.getClientRects().length) { pending.current.focus(); pending.current = null; }
  }, [active]);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const n = worldStations.length;
    const next = event.key === "Home" ? 0 : event.key === "End" ? n-1 :
      event.key === "ArrowDown" ? Math.min(index+2,n-1) : event.key === "ArrowUp" ? Math.max(index-2,0) : event.key === "ArrowRight" ? (index+1)%n : event.key === "ArrowLeft" ? (index+n-1)%n : -1;
    if (next < 0) return;
    event.preventDefault();
    setActive(next);
    document.getElementById("tab-" + worldStations[next]?.id)?.focus({preventScroll:true});
  }
  return <section className={styles.world} aria-labelledby="process-board">
    <h2 className="pixel-heading" id="process-board">経営工学ワールドマップ <small>7拠点</small></h2>
    <div className={styles.map}>
      {atlas.hubs.map(h=>{
        const i=h.id-1, station=worldStations[i]!, box=h.hitbox_pct;
        const props={type:"button" as const,tabIndex:-1,"aria-label":h.label,"aria-pressed":active===i,
          "aria-controls":"panel-"+station.id,onClick:()=>setActive(i)};
        return <Fragment key={station.id}>
          <button {...props} className={styles.hitbox} style={{left:box.left+"%",top:box.top+"%",width:box.width+"%",height:box.height+"%"}}/>
          <button {...props} className={styles.node} style={{left:h.node_pct.x+"%",top:h.node_pct.y+"%"}}/>
        </Fragment>;
      })}
      <div className={styles.tabs} ref={tabList} role="tablist" aria-label="学びたい拠点">
        {atlas.hubs.map(h=>{
          const i=h.id-1, station=worldStations[i]!;
          return <button key={station.id} type="button" role="tab" id={"tab-"+station.id} aria-label={h.label}
            aria-controls={"panel-"+station.id} aria-selected={active===i} tabIndex={active===i?0:-1}
            onClick={()=>setActive(i)} onKeyDown={e=>move(e,i)}
            style={{"--x":h.label_pct.x+"%","--y":h.label_pct.y+"%","--sprite":`url("/images/home/worldmap-v4-1/mobile/${h.mobile_sprite}")`} as CSSProperties}>
            <span><b>{h.id}</b> {h.label.slice(h.label.indexOf(" ")+1)}</span>
          </button>;
        })}
      </div>
    </div>
    {worldStations.map((s,i)=><section key={s.id} hidden={active!==i} className={styles.window}
      role="tabpanel" id={"panel-"+s.id} aria-labelledby={"tab-"+s.id} tabIndex={0}>
      <div className={styles.windowTitle}><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span><h3>{s.name}</h3></div>
      <p>{s.summary}</p>
      <div className={styles.notes}>{([["kyu","worry","キューの疑問",s.qComment],["ai","idea","アイの要点",s.iComment]] as const).map(([face,expression,label,note])=><div key={face}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mascotExpression(face,expression)} width="48" height="48" alt="" loading="lazy" /><p><strong>{label}</strong>{note}</p></div>)}</div>
      <div className={styles.links}>{s.keywords.map((k,j)=><a id={"word-"+s.id+"-"+j} key={k.href} href={k.href}>{k.label}</a>)}</div>
      <a id={"list-"+s.id} href={s.listHref}>この領域のキーワード一覧へ →</a>
      <a className="ml-3 inline-block" href={"/journeys/"+s.domainId}>領域別クエスト一覧へ →</a>
    </section>)}
  </section>;
}
