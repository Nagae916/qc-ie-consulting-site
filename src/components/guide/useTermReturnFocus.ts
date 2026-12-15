import {useEffect} from "react";

const marker=/^#back:(\d+):([^:]+)(?::([^:]+))?$/;
export function termLocationFragment(hash:string) {
  const encoded=hash.startsWith("#back:") ? marker.exec(hash)?.[3] ?? "" : hash.slice(1);
  try { return decodeURIComponent(encoded); }
  catch { return ""; }
}

// A fragment belongs to the originating history entry, unlike a global "last link".
export function useTermReturnFocus(path:string){
  useEffect(()=>{
    const key=(a:HTMLAnchorElement)=>encodeURIComponent(a.getAttribute("href")||"");
    const links=()=>Array.from(document.querySelectorAll<HTMLAnchorElement>("main a[href]"));
    function remember(e:MouseEvent){
      const a=e.target instanceof Element?e.target.closest<HTMLAnchorElement>("main a[href]"):null;
      if(!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.origin!==location.origin||a.target==="_blank")return;
      if(a.pathname===location.pathname&&a.search===location.search&&a.hash!== "#term-index")return;
      const same=links().filter(l=>key(l)===key(a));
      const fragment=termLocationFragment(location.hash);
      const origin=fragment ? ":"+encodeURIComponent(fragment) : "";
      history.replaceState(history.state,"",location.pathname+location.search+"#back:"+same.indexOf(a)+":"+key(a)+origin);
    }
    function restore(){
      const match=marker.exec(location.hash);
      if(!match)return;
      const a=links().filter(l=>key(l)===match[2])[Number(match[1])];
      const group=a?.closest<HTMLDetailsElement>("#term-index details");
      if(group && !group.open)group.open=true;
      if(a && a.getClientRects().length){a.focus();a.scrollIntoView({block:"nearest"});}
    }
    restore();
    const observer=new MutationObserver(()=>{if(document.activeElement===document.body)restore()});
    if(location.hash.startsWith("#back:"))observer.observe(document.querySelector("main")||document.body,{childList:true,subtree:true});
    window.addEventListener("hashchange",restore);window.addEventListener("pageshow",restore);document.addEventListener("click",remember,true);
    return ()=>{observer.disconnect();window.removeEventListener("hashchange",restore);window.removeEventListener("pageshow",restore);document.removeEventListener("click",remember,true)};
  },[path]);
}
