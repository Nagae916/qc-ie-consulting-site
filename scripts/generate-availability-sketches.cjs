const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const layout = require("../src/data/gauge-sketch-layout.json");

const ink = "#16382C", stop = "#A47836", paper = "#F7F6F1";
const left = 6, width = layout.width - 2 * left, barHeight = 11;
const rect = (x, y, w, h, color) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color}"/>`;
const text = (x, y, value, attrs = "") => `<text x="${x}" y="${y}" ${attrs}>${value}</text>`;

function gauge(y, intervals, restarts = false) {
  const blocks = intervals.map(([start, duration]) => {
    const x = left + width * start, w = width * duration;
    // Time stays to scale; a separate pixel above locates a subpixel stop.
    return rect(x, y, w, barHeight, stop) + rect(x, y, w, barHeight, "url(#stop-dots)") +
      (w < 1 ? rect(x - 1, y - 2, 3, 3, stop) : "") +
      (restarts ? rect(x + w, y + barHeight + 1, 2, 2, ink) + rect(x + w + 2, y + barHeight + 3, 2, 2, ink) : "");
  });
  return `<g shape-rendering="crispEdges">${rect(left,y,width,barHeight,ink)}${rect(left,y,width,barHeight,"url(#ticks)")}${blocks.join("")}</g>`;
}

function callout(y, tip, boxWidth, words) {
  const x = Math.min(Math.max(tip - boxWidth + 10, left), left + width - boxWidth);
  const t = Math.max(x + 5, Math.min(tip, x + boxWidth - 5));
  const right = x + boxWidth, bottom = y + 20;
  const d = `M${x+2} ${y} H${t-3} v-2 h2 v-3 h2 v3 h2 v2 H${right-2} v2 h2 V${bottom-2} h-2 v2 H${x+2} v-2 h-2 V${y+2} h2 Z`;
  return `<path d="${d}" stroke="${ink}" fill="${paper}" shape-rendering="crispEdges"/>` +
    text(x + boxWidth / 2, y + 14, words, 'text-anchor="middle"');
}

const singleStop = [[.495, .01]];
const shortStops = Array.from({length:10}, (_,i) => [(i + .5) / 10 - .0005, .001]);
const stops = [
  { label:"A：まとめて停止（60分×1回）", intervals:singleStop },
  { label:"B：チョコ停連発（6分×10回）", intervals:shortStops, restarts:true }
];
const rates = [["現状",90,10],["案1",180,10],["案2",90,5]].map(([name,mtbf,mttr]) => {
  const fraction = mtbf / (mtbf + mttr);
  return {label:`${name} MTBF ${mtbf}h ＋ MTTR ${mttr}h`, value:(100 * fraction).toFixed(1) + "%", intervals:[[fraction,1-fraction]]};
});

const sketches = [
  ["stops", [{label:"100時間のイメージ（稼働99h ＋ 停止1h）", intervals:singleStop}], "停止1hだけなら安心？", 144, "数字上はアベイラビリティ99%"],
  ["restarts", stops, "毎回、再立上げロスが発生！", 167, "同じ99%でもチョコ停はOEE低下につながる"],
  ["prevention", rates.slice(0,2), "MTBF 2倍で +4.7pt", 136, "MTBFを2倍にするとアベイラビリティは94.7%"],
  ["recovery", rates, "MTTR 半分でも同じ +4.7pt！", 183, "MTTRを半分にしても同じ94.7%まで上がる"]
];

for (const [asset, rows, bubble, boxWidth, conclusion] of sketches) {
  const name = "availability-" + asset;
  assert.equal(rows.length, layout.rows[name], "Intrinsic image size: " + name);
  const height = layout.rowHeight * rows.length + layout.footerHeight;
  const content = rows.map(({label,value,intervals,restarts}, i) => {
    const y = i * layout.rowHeight + 19;
    return text(left, y-5, label) + (value ? text(left+width,y-5,value,'text-anchor="end"') : "") + gauge(y, intervals, restarts);
  });
  const [start,duration] = rows.at(-1).intervals.at(-1);
  const tip = Math.round(left + width * (start + duration / 2));
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${layout.width}" height="${height}" viewBox="0 0 ${layout.width} ${height}" font-family="system-ui, sans-serif" font-size="12.5" font-weight="400" fill="${ink}">
<defs><pattern id="ticks" width="10" height="11" patternUnits="userSpaceOnUse"><path d="M0 0v11" stroke="#699181" stroke-width="1"/></pattern><pattern id="stop-dots" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M1 1h1v1H1z" fill="#68491F"/></pattern></defs>
${content.join("\n")}
${callout(height-49, tip, boxWidth, bubble)}
${text(left,height-7,conclusion,'fill="#B91C1C" font-weight="700"')}
</svg>\n`;
  const dest = path.resolve(__dirname, "../public/images/keyword", name+".svg");
  if (process.argv.includes("--check")) {
    assert.equal(fs.readFileSync(dest,"utf8").replaceAll("\r\n","\n"), svg, "Stale diagram: " + dest);
  } else fs.writeFileSync(dest, svg);
}
