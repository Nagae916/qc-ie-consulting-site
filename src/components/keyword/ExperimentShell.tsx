import { useId, type ReactNode } from "react";
import s from "./KeywordLesson.module.css";

type Preset = {label:string; selected:boolean; apply:()=>void};

export function ExperimentPresets({items}:{items:Preset[]}) {
  return <div className={s.presets} role="group" aria-label="試算条件">
    {items.map(({label,selected,apply})=><button key={label} type="button" aria-pressed={selected} onClick={apply}>{label}</button>)}
  </div>;
}

export function ExperimentShell({controls,children}:{controls:ReactNode;children:ReactNode}) {
  return <div className={s.instrument}><div>{controls}</div><div className={s.result}>{children}</div></div>;
}

type SliderProps = {id?:string;label:string;min:number;max:number;step?:number;value:number;
  display:ReactNode;valueText?:string;onChange:(value:number)=>void};
export function ExperimentSlider({id,label,min,max,step,value,display,valueText,onChange}:SliderProps) {
  const generatedId=useId(), inputId=id??generatedId;
  return <div className={s.parameter}>
    <label htmlFor={inputId}>{label}</label><strong>{display}</strong>
    <input id={inputId} type="range" min={min} max={max} step={step} value={value}
      aria-valuetext={valueText??(typeof display==="string"?display:undefined)}
      onChange={event=>onChange(event.currentTarget.valueAsNumber)}/>
  </div>;
}

export function ExperimentLegend({label,x=8,y=136,color="#215c47",dash,width=2,fontSize=12}:{
  label:string;x?:number;y?:number;color?:string;dash?:string|undefined;width?:number;fontSize?:number;
}) {
  return <g transform={`translate(${x},${y})`}><path d="M0 0h18" stroke={color} strokeWidth={width} strokeDasharray={dash}/>
    <text x="23" y="4" fontSize={fontSize}>{label}</text></g>;
}
