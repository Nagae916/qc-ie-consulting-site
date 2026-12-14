// Offline authoring tool. Supply PLAYWRIGHT_PATH if Playwright is installed outside the project.
const fs = require('node:fs'), path = require('node:path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || 'playwright');
const sourceDir=process.argv[2];
const directory = path.resolve(__dirname, '../public/images/keyword');

function layout(source) {
  const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
  const svg = document.importNode(doc.documentElement, true);
  if (svg.getAttribute('data-rhythm') === '3') return source;
  document.body.replaceChildren(svg);
  const width = svg.viewBox.baseVal.width;
  svg.setAttribute('width',width);
  svg.setAttribute('height',svg.viewBox.baseVal.height);
  const children = Array.from(svg.children).filter(el=>!['title','desc','defs'].includes(el.localName));
  const original = [...svg.querySelectorAll('text')].map(el=>el.textContent).sort().join('\n');
  const elBox = el => {
    const b = el.getBoundingClientRect(), base=svg.getBoundingClientRect();
    return {top:b.top-base.top,bottom:b.bottom-base.top};
  };
  const red = el=>el.localName==='text' && el.getAttribute('fill')?.toUpperCase()==='#B91C1C';
  // Only the trailing red lines are conclusions; highlighted chart labels stay with the plot.
  const conclusion=[];
  while(children.length && red(children.at(-1))) conclusion.unshift(children.pop());
  let bubble;
  if(children[0].localName==='rect' && children[0].getAttribute('fill')==='#e7eee8'){
    const tail = children.findIndex(el=>el.localName==='path');
    if(tail<1)throw Error('Missing callout tail');
    bubble=children.splice(0,tail+1);
    // The caption now follows its chart, so point the tail back upwards.
    const box=bubble[0];
    bubble.at(-1).setAttribute('transform','translate(0 '+(2*Number(box.getAttribute('y'))+Number(box.getAttribute('height')))+') scale(1 -1)');
  } else {
    const index=children.findIndex(el=>el.localName==='path' && el.getAttribute('fill')?.toUpperCase()==='#F7F6F1');
    if(index<0)throw Error('Missing callout');
    bubble=children.splice(index);
  }
  // Shapes intersecting the same horizontal band move as a unit (axes, pointers and labels).
  const items=[];
  for(let i=0;i<children.length;i++){
    const label=children[i], next=children[i+1], els=[label];
    if(label.localName==='text' && next?.localName==='rect' && next.getAttribute('x')===label.getAttribute('x') &&
       Number(next.getAttribute('height'))<=14 && Number(next.getAttribute('y'))>=Number(label.getAttribute('y')) &&
       Number(next.getAttribute('y'))-Number(label.getAttribute('y'))<=8){
      const oldY=next.getAttribute('y');
      while(children[i+1]?.localName==='rect' && children[i+1].getAttribute('y')===oldY)els.push(children[++i]);
    }
    const boxes=els.map(elBox);
    items.push({els,top:Math.min(...boxes.map(b=>b.top)),bottom:Math.max(...boxes.map(b=>b.bottom))});
    if(els.length>1)for(const bar of els.slice(1))bar.setAttribute('y',Math.ceil(label.getBBox().y+label.getBBox().height)+6);
  }
  const bands=[];
  for(const item of items.sort((a,b)=>a.top-b.top)){
    let band=bands.at(-1);
    if(!band || item.top>band.bottom+.5){band={els:[],bottom:item.bottom};bands.push(band);}
    band.els.push(...item.els);band.bottom=Math.max(band.bottom,item.bottom);
  }
  let cursor=2;
  function place(els,gap){
    if(!els.length)return;
    // Some original wrapped captions use a 16-unit pitch for an 18-unit font box.
    for(let i=1;i<els.length;i++){const prev=els[i-1], el=els[i];
      if(prev.localName!=='text'||el.localName!=='text'||prev.getAttribute('x')!==el.getAttribute('x'))continue;
      const dy=Number(el.getAttribute('y'))-Number(prev.getAttribute('y'));
      if(dy<=0 || dy>20)continue;
      const overlap=elBox(prev).bottom-elBox(el).top;
      if(overlap>=0)el.setAttribute('y',Number(el.getAttribute('y'))+Math.ceil(overlap)+1);
    }
    const boxes=els.map(elBox), top=Math.min(...boxes.map(b=>b.top)), bottom=Math.max(...boxes.map(b=>b.bottom));
    const group=document.createElementNS(svg.namespaceURI,'g');
    group.setAttribute('transform','translate(0 '+(cursor+gap-top).toFixed(2)+')');
    svg.appendChild(group);group.append(...els);
    cursor+=gap+bottom-top;
  }
  bands.forEach(({els},i)=>{
    const bar=els.every(el=>el.localName==='rect' && Number(el.getAttribute('height'))<=14);
    place(els.sort((a,b)=>children.indexOf(a)-children.indexOf(b)),i===0?0:bar?6:14);
  });
  place(bubble,12);place(conclusion,12);
  const h=Math.ceil(cursor+2);
  svg.setAttribute('viewBox','0 0 '+width+' '+h);svg.setAttribute('height',h);svg.setAttribute('data-rhythm','3');
  if([...svg.querySelectorAll('text')].map(el=>el.textContent).sort().join('\n')!==original)throw Error('Label content changed');
  return new XMLSerializer().serializeToString(svg)+'\n';
}
(async()=>{
  const browser=await chromium.launch(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{});
  try{
    const page=await browser.newPage({viewport:{width:900,height:1200}});
    const changes=[];
    for(const name of fs.readdirSync(directory).filter(n=>/-[qa][12]\.svg$/.test(n))){
      const file=path.join(directory,name), source=fs.readFileSync(sourceDir?path.join(sourceDir,name):file,'utf8');
      try { const svg=await page.evaluate(layout,source);if(svg!==source)changes.push([file,svg]); }
      catch(error){throw new Error(name+': '+error.message);}
    }
    for(const [file,svg] of changes)fs.writeFileSync(file,svg);
    console.log(changes.length+' dialogue figures formatted');
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
