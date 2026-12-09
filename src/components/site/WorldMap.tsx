import { Fragment, type CSSProperties, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { worldStations } from "@/data/world-stations";
import { mascotExpression } from "@/lib/mascot-expression";
import styles from "./WorldMap.module.css";
import { worldMapLayout } from "./world-map-layout";

export function WorldMap() {
  const [active, setActive] = useState(0);
  const [showPlate, setShowPlate] = useState(false);
  const tabList = useRef<HTMLDivElement>(null);
  const pending = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    // A returning browser may have discarded React state. Read the original link's panel.
    function restore() {
      const link = document.getElementById(location.hash.slice(1));
      if (link instanceof HTMLButtonElement && tabList.current?.contains(link)) {
        const index = worldStations.findIndex(s => "tab-" + s.id === link.id);
        if (index >= 0) {
          setActive(index);
          const target = link.getClientRects().length ? link : document.getElementById("building-" + worldStations[index]!.id);
          target?.focus();
        }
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

  function preview(index: number) {
    setActive(index);
    setShowPlate(true);
  }

  function endHover() {
    // Restore the keyboard preview if a pointer briefly visited another building.
    const focused = document.activeElement;
    const index = focused?.matches("a:focus-visible") ?
      worldStations.findIndex(s => "building-" + s.id === focused.id) : -1;
    if (index >= 0) preview(index);
    else setShowPlate(false);
  }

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
    <div className={`torinome-frame ${styles.map}`}>
      <nav className={styles.atlas} aria-label="領域別クエスト一覧">
        {worldStations.map((station,i)=>{
          const {box:[left,top,width,height],plate:[x,y],clip} = worldMapLayout[station.domainId];
          return <Fragment key={station.id}>
            <a className={styles.hitbox} id={"building-"+station.id} href={"/journeys/"+station.domainId}
              aria-label={`${i+1} ${station.name}：領域別クエスト一覧へ`} aria-controls={"panel-"+station.id}
              data-preview={showPlate && active===i || undefined}
              onPointerEnter={e=>{if(e.pointerType!=="touch") preview(i);}}
              onPointerLeave={endHover} onFocus={()=>preview(i)} onBlur={()=>setShowPlate(false)}
              style={{left:left+"%",top:top+"%",width:width+"%",height:height+"%"}}>
              <span className={styles.plate} aria-hidden="true"
                style={{left:((x-left)/width)*100+"%",top:((y-top)/height)*100+"%"}}>
                <b>{i+1}</b> {station.name}
              </span>
            </a>
            <span aria-hidden="true" className={styles.colorLayer} style={{clipPath:clip}}/>
          </Fragment>;
        })}
      </nav>
      <div className={styles.tabs} ref={tabList} role="tablist" aria-label="学びたい拠点">
        {worldStations.map((station,i)=>{
          return <button key={station.id} type="button" role="tab" id={"tab-"+station.id} aria-label={`${i+1} ${station.name}`}
            aria-controls={"panel-"+station.id} aria-selected={active===i} tabIndex={active===i?0:-1}
            onClick={()=>setActive(i)} onKeyDown={e=>move(e,i)}
            style={{"--sprite":`url("/images/home/worldmap-final/mobile/${station.domainId}.webp")`} as CSSProperties}>
            <span><b>{i+1}</b> {station.name}</span>
          </button>;
        })}
      </div>
    </div>
    {worldStations.map((s,i)=><section key={s.id} hidden={active!==i} className={`torinome-frame ${styles.window}`}
      role="tabpanel" id={"panel-"+s.id} aria-labelledby={"tab-"+s.id} tabIndex={0}>
      <div className={styles.windowTitle}><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span><h3>{s.name}</h3></div>
      <p>{s.summary}</p>
      <div className={styles.notes}>{([["kyu","worry","キューの疑問",s.qComment],["ai","idea","アイの要点",s.iComment]] as const).map(([face,expression,label,note])=><div key={face} data-speaker={face}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={mascotExpression(face,expression)} width="48" height="48" alt="" loading="lazy" /><p><strong>{label}</strong>{note}</p></div>)}</div>
      <div className={styles.links}>{s.keywords.map((k,j)=><a id={"word-"+s.id+"-"+j} key={k.href} href={k.href}>{k.label}</a>)}</div>
      <a id={"list-"+s.id} href={s.listHref}>この領域のキーワード一覧へ →</a>
      <a className="ml-3 inline-block" href={"/journeys/"+s.domainId}>領域別クエスト一覧へ →</a>
    </section>)}
  </section>;
}
