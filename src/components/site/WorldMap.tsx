import { DomainIcon } from "./DomainIcon";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { worldStations } from "@/data/world-stations";
import styles from "./WorldMap.module.css";

export function WorldMap() {
  const [active, setActive] = useState(0);
  const tabList = useRef<HTMLDivElement>(null);
  const pending = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    // A returning browser may have discarded React state. Read the original link's panel.
    function restore() {
      const link = document.getElementById(location.hash.slice(1));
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

  // Keep the tab in view without moving the page or stealing focus from a map pin.
  function revealTab(index: number) {
    const strip = tabList.current;
    const chip = strip?.children[index];
    if (!strip || !chip) return;
    const bounds = strip.getBoundingClientRect(), rect = chip.getBoundingClientRect();
    if (rect.left < bounds.left + 4) strip.scrollLeft += rect.left - bounds.left - 4;
    else if (rect.right > bounds.right - 4) strip.scrollLeft += rect.right - bounds.right + 4;
  }
  useEffect(() => { revealTab(active); }, [active]);

  function selectPin(index: number, pin: HTMLButtonElement) {
    setActive(index);
    revealTab(index);
    requestAnimationFrame(() => {
      const panel = document.getElementById(pin.getAttribute("aria-controls") ?? "");
      if (!panel) return;
      const headerBottom = document.querySelector("body header")?.getBoundingClientRect().bottom ?? 0;
      const delta = Math.min(panel.getBoundingClientRect().bottom + 8 - window.innerHeight,
        pin.getBoundingClientRect().top - Math.max(0,headerBottom) - 8);
      if (delta > 0) window.scrollBy({top:delta,behavior:"instant"});
    });
  }

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const n = worldStations.length;
    const next = event.key === "Home" ? 0 : event.key === "End" ? n-1 :
      event.key === "ArrowRight" ? (index+1)%n : event.key === "ArrowLeft" ? (index+n-1)%n : -1;
    if (next < 0) return;
    event.preventDefault();
    setActive(next);
    document.getElementById("tab-" + worldStations[next]?.id)?.focus({preventScroll:true});
  }
  return <section className={styles.world} aria-labelledby="process-board">
    <h2 className="pixel-heading" id="process-board">経営工学ワールドマップ <small>7拠点</small></h2>
    <div className={styles.map}>
      <picture>
        <source media="(max-width: 600px)" srcSet="/images/home/world-atlas-768.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/home/world-atlas-1376.webp" width="1376" height="768" loading="lazy" alt="上段は設計・工場・物流、下段は経営・顧客・データ・CSR。一本道でつながる七つの拠点" />
      </picture>
      {worldStations.map((s,i)=><button key={s.id} type="button" className={styles.pin}
        style={{left:s.xPercent+"%",top:s.yPercent+"%"}} aria-label={s.name} aria-pressed={active===i} aria-controls={"panel-"+s.id}
        onClick={event=>selectPin(i,event.currentTarget)} data-row={s.yPercent > 50 ? "lower" : "upper"} data-side={s.xPercent < 30 ? "west" : s.xPercent > 70 ? "east" : "center"}>
        <span className={styles.number}>{i+1}</span>
        {active===i && <span aria-hidden="true" className={styles.pinLabel}>{i+1}. {s.shortName}</span>}
      </button>)}
    </div>
    <div className={styles.tabs} ref={tabList} role="tablist" aria-label="学びたい拠点">
      {worldStations.map((s,i)=><button key={s.id} type="button" role="tab" aria-label={(i+1)+" "+s.name} id={"tab-"+s.id} aria-controls={"panel-"+s.id}
        aria-selected={active===i} tabIndex={active===i?0:-1} onClick={()=>setActive(i)} onKeyDown={e=>move(e,i)}>
        <DomainIcon domain={s.domainId} size={18}/>
        <span><b>{i+1}</b> {s.shortName}</span></button>)}
    </div>
    {worldStations.map((s,i)=><section key={s.id} hidden={active!==i} className={styles.window}
      role="tabpanel" id={"panel-"+s.id} aria-labelledby={"tab-"+s.id} tabIndex={0}>
      <div className={styles.windowTitle}><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span><h3>{s.name}</h3></div>
      <p>{s.summary}</p>
      <div className={styles.notes}>{[["q","キューの疑問",s.qComment],["i","アイの要点",s.iComment]].map(([face,label,note])=><div key={face}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={"/images/home/torinome-"+face+"-clear.webp"} width="48" height="48" alt="" loading="lazy" /><p><strong>{label}</strong>{note}</p></div>)}</div>
      <div className={styles.links}>{s.keywords.map((k,j)=><a id={"word-"+s.id+"-"+j} key={k.href} href={k.href}>{k.label}</a>)}</div>
      <a id={"list-"+s.id} href={s.listHref}>この領域のキーワード一覧へ →</a>
    </section>)}
  </section>;
}
