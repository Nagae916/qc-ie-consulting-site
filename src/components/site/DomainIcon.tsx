import type {DomainId} from "@/data/keywords-summary";

export function DomainIcon({domain,size=18}:{domain:DomainId;size?:number}) {
  // The adjacent heading or chip provides the accessible name.
  // eslint-disable-next-line @next/next/no-img-element
  return <img alt="" width={size} height={size} src={`/images/home/domain-${domain}.webp`}
    style={{display:"inline-block",width:size,height:size,verticalAlign:"middle",flexShrink:0}} />;
}
