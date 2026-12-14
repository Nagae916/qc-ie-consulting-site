import {useEffect,useState} from "react";
import Link from "next/link";
import {fields,themes,indexPath,indexHref,displayTerm,termCategories,themeTags,processTags,indexValue,indexMaskMatches,learningFilters,type LearningFilter,type TermIndexItem,type Field} from "@/data/term-hierarchy";
import {hasProgress,useGlossaryProgress} from "./glossary-progress";
import styles from "./Glossary.module.css";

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
    learning,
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
  const {field,theme,category,tag,process,q,learning}=filter;
  const understood=entries.filter(([id])=>hasProgress(progress,id,"understood")).length;
  const query=normalize(q);
  const matches=entries.filter(([id,label,,aliases,legacyFields,legacyTheme,cat,tags,stages])=>
    (!field||indexMaskMatches("legacyFields",legacyFields,field)) &&
    (!theme||legacyTheme===indexValue("legacyTheme",theme)) &&
    (!category||cat===indexValue("category",category)) &&
    (!tag||indexMaskMatches("tags",tags,tag)) && (!process||indexMaskMatches("processes",stages,process)) &&
    (!query||[label,...aliases].some(n=>normalize(n).includes(query))) &&
    (learning==="all" || (learning==="review" ? hasProgress(progress,id,"review") : !hasProgress(progress,id,"understood")))
  );
  function update(key:"category"|"tag"|"process"|"q"|"learning",value:string){
    const u=new URL(location.href);
    if(key==="category"||key==="tag"||key==="process"){u.searchParams.delete("field");u.searchParams.delete("theme")}
    if(value)u.searchParams.set(key,value);else u.searchParams.delete(key);
    history.replaceState(history.state,"",indexPath+u.search+"#term-index");
    setFilter(readFilters(u.search));
  }
  const active=[fields[field as Field],themes[theme]?.name,termCategories[category as keyof typeof termCategories],themeTags[tag as keyof typeof themeTags],processTags[process as keyof typeof processTags],q].filter(Boolean);
  return <section id="term-index" aria-labelledby="index-title" className={styles.index}>
    <h2 id="index-title" className={styles.sectionTitle+" pixel-heading"}>用語索引</h2>
    <Link href="/glossary" className="inline-block py-2 font-bold underline underline-offset-4">五十音・英数字順で探す →</Link>
    <div className={styles.progress}>
      <label htmlFor="glossary-progress">あなたの定着度：{ready?understood:"—"} / 全{entries.length}語</label>
      <progress id="glossary-progress" value={ready?understood:undefined} max={entries.length || 1}/>
      <div className={styles.actions} role="group" aria-label="学習状況">
        {(Object.keys(learningFilters) as LearningFilter[]).map(mode=><button type="button" key={mode}
          aria-pressed={mode===learning} disabled={!ready&&mode!=="all"} onClick={()=>update("learning",mode==="all"?"":mode)}>{learningFilters[mode]}</button>)}
      </div>
    </div>
    <div className={styles.filters}>
      <label>専門分野<select value={category} onChange={e=>update("category",e.target.value)}>
        <option value="">すべての分野</option>{Object.entries(termCategories).map(([key,name])=><option value={key} key={key}>{name}</option>)}
      </select></label>
      <label>テーマ<select value={tag} onChange={e=>update("tag",e.target.value)}>
        <option value="">すべてのテーマ</option>{Object.entries(themeTags).map(([key,name])=><option value={key} key={key}>{name}</option>)}
      </select></label>
      <label>工程<select value={process} onChange={e=>update("process",e.target.value)}>
        <option value="">すべての工程</option>{Object.entries(processTags).map(([key,name])=><option value={key} key={key}>{name}</option>)}
      </select></label>
      <label htmlFor="term-search">用語名・略称<input type="search" id="term-search" value={q} onChange={e=>update("q",e.target.value)} placeholder="例：平均修復時間、MTTR"/></label>
    </div>
    <p role="status" className={styles.results}>{active.length?active.join(" ／ "):"全分野"}{learning!=="all"?` ／ ${learningFilters[learning]}`:""}：{matches.length}語</p>
    {learning==="review" && ready && matches.length===0 && <p>条件に合う復習用語はありません。用語ガイドで「あとで復習」を選ぶと、ここに表示されます。</p>}
    {active.length>0 && <a href={learning==="all"?indexHref():indexPath+`?learning=${learning}#term-index`}>分類・検索条件を解除</a>}
    {Object.entries(termCategories).map(([key,name])=>{
      const group=matches.filter(item=>item[6]===indexValue("category",key));
      return group.length>0 && <section key={key} className={styles.termGroup}>
        <h3>{name}</h3>
        <ul>{group.map(([id,label,href])=><li key={id}>
          <a href={href}>{displayTerm(label)}</a>
          {ready && hasProgress(progress,id,"review") && <small>復習</small>}
          {ready && hasProgress(progress,id,"understood") && <small>理解済み</small>}
        </li>)}</ul>
      </section>;
    })}
  </section>;
}
