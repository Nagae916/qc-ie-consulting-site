import { useMemo, useSyncExternalStore } from "react";

type Progress = Record<string, number>;
type Flag = "understood" | "review";
const storageKey = "nie-lab:glossary:v1";
const flags = {understood:1, review:2} as const;
const listeners = new Set<()=>void>();
let memory: string | undefined;

function snapshot() {
  if (memory!==undefined) return memory;
  try { return window.localStorage.getItem(storageKey) ?? "{}"; }
  catch { return "{}"; }
}
function subscribe(listener:()=>void) {
  listeners.add(listener);
  function sync(e:StorageEvent) {
    if (e.key===storageKey || e.key===null) listener();
  }
  window.addEventListener("storage", sync);
  return ()=>{listeners.delete(listener);window.removeEventListener("storage",sync)};
}
function parse(raw:string):Progress {
  try {
    const value:unknown=JSON.parse(raw);
    if (value && typeof value==="object" && !Array.isArray(value)) {
      return Object.fromEntries(Object.entries(value).filter(([key,bits])=>
        /^term-[a-z0-9-]+$/.test(key) && (bits===1||bits===2||bits===3)));
    }
  } catch {}
  return {};
}
export const hasProgress = (progress:Progress, id:string, flag:Flag) =>
  Boolean((progress[id] ?? 0)&flags[flag]);

export function toggleProgress(id:string, flag:Flag) {
  const progress=parse(snapshot());
  const updated=(progress[id] ?? 0)^flags[flag];
  if (updated) progress[id]=updated;
  else delete progress[id];
  const payload=JSON.stringify(progress);
  try { window.localStorage.setItem(storageKey,payload); memory=undefined; }
  catch { memory=payload; }
  listeners.forEach(listener=>listener());
}
export function useGlossaryProgress() {
  const raw=useSyncExternalStore(subscribe,snapshot,()=>null);
  const progress=useMemo(()=>parse(raw ?? "{}"),[raw]);
  return {progress,ready:raw!==null};
}
