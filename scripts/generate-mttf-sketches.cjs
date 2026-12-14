// Each answer annotates its question's original drawing, in the same coordinate space.
const fs = require("node:fs");
const path = require("node:path");
const ink="#16382C", red="#B91C1C";
const text=(x,y,label,align="start",focus=false)=>
  `<text x="${x}" y="${y}" text-anchor="${align}"${focus?' fill="'+red+'" font-weight="700"':""}>${label}</text>`;
const line=(x,y,x2,y2,dash="")=>
  `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${ink}" stroke-width="1.5"${dash?' stroke-dasharray="'+dash+'"':""}/>`;
const start=114, end=h=>start+h*.245;
const bar=(h,y,color)=>`<rect x="${start}" y="${y}" width="${end(h)-start}" height="10" fill="${color}"/>`;
function replacement(answer){
  const rows=[["電球A",720],["電球B",840],["電球C",900],["平均MTTF",820]];
  return [
    text(end(800),18,"800hで一斉交換","end"),
    ...rows.map(([name,h],i)=>{
      const y=51+26*i;
      return text(1,y+10,name)+text(start-6,y+10,h+"h","end")+bar(h,y,i===3?"#a89150":"#69937c");
    }),
    line(end(800),24,end(800),139,"4 3"),
    answer ? line(end(700),38,end(700),150)+text(end(700),169,"一番早く切れるAを基準に交換","end",true)
      : line(end(720),40,end(720),53)+text(end(720),37,"720hで先に切れる","end",true),
  ].join("\n");
}
function observation(answer){
  return [
    ...[["電球A",720,"故障"],["電球B",840,"故障"],["電球C",840,"未故障"]].map(([name,h,status],i)=>{
      const y=26+44*i;
      return text(1,y+10,name)+text(end(h),y-7,h+"h・"+status,"end")+bar(h,y,i===2?"#a9bfae":"#69937c");
    }),
    answer ? line(end(840),119,351,119,"4 3")+'<path d="M346 115l7 4-7 4z"/>'+text(354,144,"840h＋（打ち切り記録）","end",true)
      : line(end(780),126,end(780),148,"3 4")+text(end(780)-5,148,"A・Bの平均 780h","end")+text(end(780),174,"Cを除くと平均が短くズレる","end",true),
  ].join("\n");
}
for(const [asset,content] of [["replacement",replacement(false)],["tradeoff",replacement(true)],["observation",observation(false)],["censoring",observation(true)]]){
  const height={replacement:145,tradeoff:175,observation:180,censoring:150}[asset];
  const top=asset==="observation"||asset==="censoring"?2:1;
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${top} 360 ${height}" width="360" height="${height}" font-family="system-ui, sans-serif" font-size="15" font-weight="400" fill="${ink}">
${content}
</svg>\n`;
  const dest=path.resolve(__dirname,"../public/images/keyword/mttf-"+asset+".svg");
  if(process.argv.includes("--check")){
    if(fs.readFileSync(dest,"utf8").replaceAll("\r\n","\n")!==svg)throw Error("Stale diagram: "+dest);
  } else fs.writeFileSync(dest,svg);
}
