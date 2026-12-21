// Plays thousands of games without the pictures and reports which traditions come first.
// node tools/simulate.js   (needs Playwright, and the game served at http://localhost:8123)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:8123/',{waitUntil:'domcontentloaded'});await p.waitForTimeout(400);
console.log(JSON.stringify(await p.evaluate(()=>{const out={};for(const mode of['short','full']){const steps=(mode=='full'?FULL:SHORT),ids=steps.filter(x=>CASES[x]?.opts&&!CASES[x].satan&&!x.startsWith('e-'));out[mode+' missing']=steps.filter(x=>!CASES[x]);out[mode+' cases']=steps.filter(x=>CASES[x]?.num).length;
 const run=pick=>{const pk={};ids.forEach(id=>{const o=CASES[id].opts;pk[id]=pick(o,id)});return pk};const top={},echo={},img={},who={};const N=6000;
 for(let i=0;i<N;i++){save={mode,steps,picks:run(o=>Math.floor(Math.random()*o.length)),sil:3,miracles:[],trad:''};const r=ENDING.compute();const t=r.s.list[0].name;top[t]=(top[t]||0)+1/N;img[r.img[1]]=(img[r.img[1]]||0)+1/N;who[r.who[2]]=(who[r.who[2]]||0)+1/N;const e=r.e?r.e[2]:'none';echo[e]=(echo[e]||0)+1/N}
 const f=o=>Object.fromEntries(Object.entries(o).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[k,+(v*100).toFixed(1)]));out[mode+' random %']=f(top);out[mode+' echo']=f(echo);out[mode+' img']=f(img);out[mode+' who']=f(who);
 // someone who rules as their own tradition would, 70% of the time
 for(const pr of[1,.7]){const dev={};for(const k in TRAD){let win=0,t3=0;const M=300;for(let i=0;i<M;i++){save.picks=run(o=>{const g=o.map((q,i)=>q[2].includes(k)?i:-1).filter(i=>i>=0);return g.length&&Math.random()<pr?g[Math.floor(Math.random()*g.length)]:Math.floor(Math.random()*o.length)});const l=ENDING.compute().s.list,j=l.findIndex(x=>x.k==k);win+=j==0;t3+=j<3}dev[k]=[F(win/M*100),F(t3/M*100)]}out[mode+' faithful '+pr+' [first%,top3%]']=dev}
 const cov={};for(const k in TRAD)cov[k]=ids.filter(id=>CASES[id].opts.some(q=>q[2].includes(k))).length;out[mode+' covered of '+ids.length]=cov}
return out}),null,1).replace(/\n {2,}/g,' '));await b.close()})()
