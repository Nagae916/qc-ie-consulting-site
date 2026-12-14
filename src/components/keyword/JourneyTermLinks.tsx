import {Fragment} from "react";
import type {JourneyLink} from "@/data/keyword-journey";

export function JourneyTermLinks({terms}:{terms:JourneyLink[]}) {
  return <>{terms.map(({label,href},i)=><Fragment key={label}>
    {i>0 && "・"}{href?<a href={href}>{label}</a>:<span>{label}（準備中）</span>}
  </Fragment>)}</>;
}
