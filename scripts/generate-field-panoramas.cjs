// Run with node scripts/generate-field-panoramas.cjs. All coordinates are native art pixels.
const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp"); // Already used by Next's image pipeline.
const ts = require("typescript");

const root = path.join(__dirname, "..");
const out = path.join(root, "public/images/fields");
const atlas = path.join(root, "public/images/home/world-atlas-1376.webp");
const W = 1440, H = 128, inset = (W-480)/2;
const colors = [
  "0d291f", "16382b", "214735", "2d5641", "39664c", "477658",
  "588765", "6d9871", "83a981", "9bb991", "b7cda6", "d3e2c0", "ecf3dc",
].map(hex => Buffer.from(hex, "hex"));

// Keep the map as the sole editorial source, without importing its copy into lesson pages.
async function stationIndex() {
  const src = await fs.readFile(path.join(root, "src/data/world-stations.ts"), "utf8");
  const ast = ts.createSourceFile("stations.ts", src, ts.ScriptTarget.Latest, true);
  const decl = ast.statements.filter(ts.isVariableStatement)
    .flatMap(s => [...s.declarationList.declarations]).find(d => d.name.getText(ast) === "worldStations");
  if (!decl || !ts.isArrayLiteralExpression(decl.initializer)) throw Error("Expected a worldStations array");
  const entries = decl.initializer.elements.map((station, index) => {
    const read = key => {
      const prop = station.properties.find(p => p.name?.getText(ast) === key);
      if (!prop || !ts.isStringLiteral(prop.initializer)) throw Error("Missing station " + key);
      return prop.initializer.text;
    };
    return [read("domainId"), { id: read("id"), number: String(index + 1).padStart(2, "0"), name: read("name") }];
  });
  const result = Object.fromEntries(entries);
  const domains = require("../src/data/domains.json");
  if (Object.keys(result).length !== entries.length ||
      Object.keys(result).sort().join() !== Object.keys(domains).sort().join()) throw Error("Station/domain mismatch");
  return result;
}

// Source rectangles measured on an 860 x 480 copy of the approved world atlas.
const art = {
  lab: [71, 38, 190, 119], works: [336, 26, 223, 155],
  docks: [606, 34, 175, 148], guild: [90, 231, 132, 112],
  shops: [269, 260, 131, 65], market: [270, 346, 75, 58],
  tower: [515, 253, 106, 115], cape: [655, 259, 121, 86],
  solar: [772, 335, 34, 32], wind: [782, 281, 39, 54],
  truck: [205, 126, 44, 26], lift: [517, 146, 41, 25],
  crate: [607, 146, 27, 35], tree: [455, 439, 49, 41],
  pine: [295, 13, 20, 24], walker: [192, 176, 16, 25],
};
// x, baseline, scale: smaller distant details go first, like layers of a tile map.
const scenes = {
  lab: [["pine",32,70,.75],["lab",189,105,.78],["pine",372,98,1],["truck",404,104,.83]],
  factory: [["works",21,79,.42],["crate",122,91,.67],["works",180,108,.64],["lift",359,105,.8],["crate",403,100,.7]],
  port: [["docks",39,87,.42],["docks",217,105,.65],["lift",173,108,.66],["crate",362,103,.65],["truck",408,101,.73]],
  guild: [["pine",33,86,.8],["pine",144,90,.72],["guild",183,106,.84],["pine",301,103,1],["walker",322,112,.66],["pine",428,96,1]],
  town: [["market",30,100,.76],["shops",120,99,.86],["market",248,106,.86],["shops",333,101,.72],["walker",224,111,.65],["walker",323,110,.57]],
  tower: [["tower",199,108,.79],["solar",314,95,.8],["solar",345,95,.8],["solar",324,108,.85],["solar",357,108,.85]],
  cape: [["wind",50,76,.68],["wind",97,80,.81],["cape",179,104,.86],["wind",322,96,1.05],["solar",379,104,.91],["solar",417,104,.91]],
};

function landscape(id, source) {
  const px = Buffer.alloc(W * H);
  const dot = (x, y, c) => { if (x >= 0 && x < W && y >= 0 && y < H) px[y * W + x] = c; };
  function rect(x, y, w, h, c) {
    for (let j = Math.max(0, y); j < Math.min(y+h, H); j++)
      if (x < W && x+w > 0) px.fill(c, j*W+Math.max(0,x), j*W+Math.min(W,x+w));
  }
  function sprite(key, x, floor, scale) {
    const [sx, sy, w, h] = art[key], height = Math.round(h * scale);
    for (let j = 0; j < height; j++) for (let i = 0; i < Math.round(w * scale); i++) {
      const p = ((sy + Math.floor(j/scale))*860 + sx + Math.floor(i/scale))*3;
      const r = source[p], g = source[p+1], b = source[p+2];
      // Remove the atlas grass and entrance paths; keep the building's own cast shadow.
      if ((g-r > 17 && g-b > 24 && r > 104) || (key==="lab" && g-r > 23 && g>b && r < 118) ||
          (r > 219 && g > 209 && r-b > 42)) continue;
      const light = .25*r + .62*g + .13*b;
      dot(x+i, floor-height+j, Math.max(0, Math.min(12, Math.round((light-29)/16.8))));
    }
  }
  let seed = [...id].reduce((a,c) => a*13+c.charCodeAt(0), 0) >>> 0;
  const rand = n => { seed = (Math.imul(seed, 1664525)+1013904223) >>> 0; return Math.floor(seed/4294967296*n); };
  const industrial = ["factory","tower","port"].includes(id);
  const coast = id === "port" || id === "cape";
  rect(0,0,W,70,9);
  for (let k=0;k<25;k++) {
    const x=rand(W), y=3+rand(18);
    rect(x,y,12+rand(19),2,10); rect(x+5,y-2,10,2,10);
  }
  for (let layer=0;layer<2;layer++) {
    let ridge=34+layer*11;
    for(let x=0;x<W;x+=3) {
      ridge=Math.max(25+layer*11,Math.min(42+layer*11,ridge+rand(5)-2));
      rect(x,ridge,3,63-ridge,8-layer);
    }
  }
  if (industrial) for(let x=-4;x<W;x+=15+rand(6)){
    const h=4+rand(12);
    rect(x,57-h,14,h,6); rect(x+3,56-h,9,1,6);
    if(id === "factory") rect(x+10,44-h,2,15,6);
    if(id === "tower") rect(x+6,50-h,1,10,6);
  }
  rect(0,56,W,72,coast ? 5 : 7);
  for(let k=0;k<820;k++) {
    const x=rand(W),y=57+rand(71);
    rect(x,y,coast?3+rand(13):1+rand(3),1,coast?7:6);
  }
  if(coast) {
    for(let x=0;x<W;x+=4) {
      const edge=id==="port"?69:74+Math.round(6*Math.sin(x/41));
      rect(x,edge,4,128-edge,7); rect(x,edge,4,2,10);
    }
  }
  if(id==="guild" || id==="lab") {
    for(let x=0;x<W;x+=24) {
      rect(x,73,24,1,4); rect(x,77,24,1,4); rect(x+2,70,2,10,3);
    }
  }
  if(id==="port") {
    for(const x of [63,294, inset+124,inset+355,inset+448,1058,1252]) {
      rect(x,41,3,41,3); rect(x-12,40,39,3,3); rect(x+20,43,1,19,4);
      for(let d=0;d<12;d++) rect(x+2+d,54-d,2,2,4);
      rect(x+18,61,5,2,3);
    }
  }
  if(id==="factory") {
    for(let x=0;x<W;x+=30) rect(x,65,3,15,3);
    rect(0,63,W,4,4); rect(0,63,W,1,9);
  }
  rect(0,106,W,2,4); rect(0,108,W,15,industrial?5:9);
  for(let x=0;x<W;x+=industrial?28:11) rect(x,114,industrial?13:1,1,industrial?9:7);
  rect(0,123,W,2,3); rect(0,125,W,3,4);
  function line(x,y,X,Y,c) {
    const n=Math.max(Math.abs(X-x),Math.abs(Y-y));
    for(let i=0;i<=n;i++) dot(Math.round(x+(X-x)*i/n),Math.round(y+(Y-y)*i/n),c);
  }
  function instrument(x,y,radio) {
    const height=radio?48:27;
    rect(x-11,y,23,2,3);
    line(x,y-height,x-8,y-1,3); line(x,y-height,x+8,y-1,3);
    for(let i=1;i<4;i++) {
      const pos=y-height+Math.round(i*height/4), a=i*2;
      line(x-a,pos,x+a,pos,4); line(x-a,pos,x+a+1,pos+6,4);
    }
    if(radio) {
      rect(x-1,y-height-9,2,12,3);
      for(let i=0;i<3;i++) rect(x-7+i,y-height+i*4,15-i*2,1,4);
    } else {
      for(let i=0;i<24;i++) {
        const h=Math.round(7*Math.sin(Math.PI*i/24));
        rect(x-17+i,y-height-9+Math.floor(i/2),1,h+1,3);
        if(h>1) rect(x-17+i,y-height-9+Math.floor(i/2),1,h-1,10);
      }
      line(x-13,y-height-8,x-4,y-height-13,4); line(x-4,y-height-13,x+2,y-height,4);
    }
  }
  if(id==="lab" || id==="tower") for(const x of [155,inset+99,1109]) instrument(x,92,id==="tower");
  if(id==="guild") for(const x of [214,inset+85,1175]) {
    rect(x-18,91,36,7,3); rect(x-21,93,42,3,3);
    rect(x-17,92,34,4,9); rect(x-14,92,28,2,5);
    rect(x-2,82,4,11,4); rect(x-6,83,12,2,10); rect(x-1,76,2,8,11);
  }
  const wings = {
    lab:[["pine",75,87,.9],["truck",327,99,.79],["lab",1095,84,.53]],
    factory:[["works",100,89,.48],["lift",336,100,.8],["crate",1058,99,.82],["works",1189,86,.49]],
    port:[["crate",94,95,.76],["docks",225,97,.54],["lift",1065,100,.85],["docks",1200,100,.55]],
    guild:[["pine",118,92,1],["pine",343,93,1.1],["guild",1008,86,.54],["pine",1240,91,.9]],
    town:[["shops",108,95,.79],["market",310,97,.75],["shops",1065,94,.73],["market",1290,96,.78]],
    tower:[["solar",97,96,.82],["solar",130,96,.82],["tower",310,89,.5],["tower",1251,91,.54]],
    cape:[["wind",81,85,.8],["wind",171,92,1],["solar",332,99,.84],["wind",1090,88,.92],["wind",1190,93,1.1]],
  };
  wings[id].forEach(args=>sprite(...args));
  scenes[id].forEach(([key,x,y,s])=>sprite(key,x+inset,y,s));
  const rgb = Buffer.alloc(W*H*3);
  for(let i=0;i<px.length;i++) colors[px[i]].copy(rgb,i*3);
  return sharp(rgb,{raw:{width:W,height:H,channels:3}});
}

async function main() {
  const index = await stationIndex();
  const source = await sharp(atlas).resize(860,480).removeAlpha().raw().toBuffer();
  await fs.mkdir(out,{recursive:true});
  for(const [domain,{id}] of Object.entries(index)) {
    const buffer = landscape(id, source);
    await buffer.clone().webp({lossless:true,effort:6}).toFile(path.join(out,domain+".webp"));
    await buffer.png({palette:true,colours:16,dither:0}).toFile(path.join(out,domain+".png"));
  }
  await fs.writeFile(path.join(out,"stations.json"),JSON.stringify(index,null,2)+"\n");
}
main().catch(err => { console.error(err); process.exitCode=1; });
