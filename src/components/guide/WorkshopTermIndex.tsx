import {useEffect,useState} from "react";
import Link from "next/link";
import {fields,themes,indexPath,displayTerm,termCategories,themeTags,processTags,indexValue,indexMaskMatches,learningFilters,type LearningFilter,type TermIndexItem,type Field} from "@/data/term-hierarchy";
import {hasProgress,useGlossaryProgress} from "./glossary-progress";
import { AtlasCorners } from "@/components/site/AtlasCorners";
import { DomainIcon } from "@/components/site/DomainIcon";
import stations from "public/images/fields/stations.json";
import styles from "./WorkshopTermIndex.module.css";

const domains = Object.keys(stations) as (keyof typeof stations)[];

const normalize=(s:string)=>s.normalize("NFKC").trim().toLowerCase();
const known=(map:object,key:string)=>Object.hasOwn(map,key) ? key : "";
function readFilters(search:string) {
  const p=new URLSearchParams(search);
  const mode=p.get("learning");
  const learning:LearningFilter=mode==="unlearned"||mode==="review"?mode:"all";
  return {
    field:known(fields,p.get("field")??""),theme:known(themes,p.get("theme")??""),
    category:known(termCategories,p.get("category")??""),tag:known(themeTags,p.get("tag")??""),
    process:known(processTags,p.get("process")??""),q:p.get("q")??"",
    learning, domain:known(stations,p.get("domain")??""),
  };
}

export default function WorkshopTermIndex({entries}:{entries:TermIndexItem[]}) {
  const [filter,setFilter]=useState(()=>readFilters(""));
  const {progress,ready}=useGlossaryProgress();
  useEffect(()=>{
    function read(){setFilter(readFilters(location.search))}
    read();
    window.addEventListener("pageshow",read);
    window.addEventListener("popstate",read);
    return ()=>{window.removeEventListener("pageshow",read);window.removeEventListener("popstate",read)};
  },[]);
  const {field,theme,category,tag,process,q,learning,domain}=filter;
  const query=normalize(q);
  const matches=entries.filter(([id,label,,aliases,legacyFields,legacyTheme,cat,tags,stages,area])=>
    (!domain || area === domain) &&
    (!field||indexMaskMatches("legacyFields",legacyFields,field)) &&
    (!theme||legacyTheme===indexValue("legacyTheme",theme)) &&
    (!category||cat===indexValue("category",category)) &&
    (!tag||indexMaskMatches("tags",tags,tag)) && (!process||indexMaskMatches("processes",stages,process)) &&
    (!query||[label,...aliases].some(n=>normalize(n).includes(query))) &&
    (learning==="all" || (learning==="review" ? hasProgress(progress,id,"review") : !hasProgress(progress,id,"understood")))
  );
  // Keep existing filtered links usable until a domain is explicitly chosen.
  function update(key: "domain" | "q", value: string) {
    const u = new URL(location.href);
    if (key === "domain") {
      for (const param of ["field","theme","category","tag","process","learning"]) u.searchParams.delete(param);
    }
    if (value) u.searchParams.set(key, value);
    else u.searchParams.delete(key);
    history.replaceState(history.state, "", indexPath + u.search + "#term-index");
    setFilter(readFilters(u.search));
  }

  const legacy = [fields[field as Field], themes[theme]?.name, termCategories[category as keyof typeof termCategories],
    themeTags[tag as keyof typeof themeTags], processTags[process as keyof typeof processTags],
    learning !== "all" && learningFilters[learning]].filter(Boolean).join(" ／ ");
  const filtered = Boolean(query || domain || legacy);

  return <section id="term-index" aria-labelledby="index-title" className={styles.index}>
    <header className={styles.hero}>
      <AtlasCorners kind="plate" />
      <h1 id="index-title">キーワード検索</h1>
      <Link href="/glossary">五十音・英数字順で探す →</Link>
    </header>
    <label className={styles.search}>
      <span>用語名・略称</span>
      <input type="search" id="term-search" value={q} onChange={e => update("q",e.target.value)}
        placeholder="例：平均修復時間、MTTR" />
    </label>
    <div role="group" aria-label="領域で絞り込み" className={styles.filters}>
      <button type="button" aria-pressed={!domain} onClick={() => update("domain","")}>すべて</button>
      {domains.map(id => <button type="button" key={id} aria-pressed={domain === id}
        onClick={() => update("domain",id)}>{stations[id].name}</button>)}
    </div>
    <div className={styles.status}>
      <p role="status">{legacy && legacy + " ／ "}{filtered ? "検索結果 " : "全"}{matches.length}語</p>
      {filtered && <Link href={indexPath + "#term-index"} onClick={() => setFilter(readFilters(""))}>条件を解除</Link>}
    </div>
    {!matches.length && <p>一致する用語はありません。</p>}
    {domains.map(id => {
      const group = matches.filter(row => row[9] === id);
      if (!group.length) return null;
      const { number, name } = stations[id];
      const heading = <>
        <DomainIcon domain={id} size={32} />
        <span>{number}</span> {name}
        <small>{group.length}語</small>
      </>;
      const terms = <ul>
        {group.map(([termId,label,href]) => <li key={termId}>
          <a href={href}>{displayTerm(label)}
            {ready && hasProgress(progress,termId,"review") && <small>復習</small>}
            {ready && hasProgress(progress,termId,"understood") && <small>理解済み</small>}
          </a>
        </li>)}
      </ul>;
      return filtered
        ? <section className={styles.group} key={id}><h2>{heading}</h2>{terms}</section>
        : <details className={styles.group} key={id}><summary>{heading}</summary>{terms}</details>;
    })}
  </section>;
}
