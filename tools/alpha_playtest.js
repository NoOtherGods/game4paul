// Plays thousands of games as simulated believers and reports how often the result is right.
// node tools/alpha_playtest.js <folder of blind answers> [games per tradition]
// The answers come from readers who saw only the stories, never the scoring table, so this test can fail.
const fs=require('fs'),vm=require('vm'),{b,load}=require('./alpha_check.js'),dir=process.argv[2],N=+process.argv[3]||150,E0=load().filter(e=>e.kind=='belief'),TR=[...b.TR].filter(t=>fs.existsSync(`${dir}/${t}.json`));
const ANS={};TR.forEach(t=>ANS[t]=JSON.parse(fs.readFileSync(`${dir}/${t}.json`)));
// only events every reader has answered in their present form
const E=E0.filter(e=>TR.every(t=>ANS[t][e.id]&&ANS[t][e.id].d.length==e.o.length));console.log(E.length+' of '+E0.length+' belief events have blind answers');
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647},draw=p=>{let r=rnd()*p.reduce((a,x)=>a+x,0);for(let i=0;i<p.length;i++)if((r-=p[i])<=0)return i;return p.length-1};
const KIND={devout:{row:'d',slip:.05},ordinary:{row:'o',slip:.12},'choosing by wording':{row:'o',slip:.35}};
const choose=(t,id,n,k)=>rnd()<k.slip?Math.floor(rnd()*n):draw(ANS[t][id][k.row]);
function game(t,k,len){const A=[];while(A.length<len){const ev=b.nextBelief(E,A,rnd);if(!ev)break;A.push({ev,pick:choose(t,ev.id,ev.o.length,k),k:1})}
 // near the end he asks which three they would die for: the ones where this believer was surest
 A.map(a=>[Math.max(...ANS[t][a.ev.id][k.row])*(a.pick==ANS[t][a.ev.id][k.row].indexOf(Math.max(...ANS[t][a.ev.id][k.row]))?1:.3)+rnd()*25,a]).sort((x,y)=>y[0]-x[0]).slice(0,3).forEach(x=>x[1].k=2.6);return b.split(A)}
const pad=(s,n)=>String(s).padEnd(n);function test(name,f){for(const kn in KIND){const conf={},first={},win={};let a=0,c=0;TR.forEach(t=>{first[t]=0;for(let i=0;i<N;i++){const r=f(t,KIND[kn]);win[r[0].t]=(win[r[0].t]||0)+1;if(r[0].t==t){a++;first[t]++}else{const q=t+'>'+r[0].t;conf[q]=(conf[q]||0)+1}if(r.slice(0,3).some(x=>x.t==t))c++}});const T=N*TR.length;
 console.log(`${pad(name,30)} ${pad(kn,20)} first ${pad((a/T*100).toFixed(0)+'%',5)} top three ${pad((c/T*100).toFixed(0)+'%',5)} | ${TR.map(t=>t+(first[t]/N*100).toFixed(0)).join(' ')} | mixed up: ${Object.entries(conf).sort((x,y)=>y[1]-x[1]).slice(0,4).map(([q,v])=>q+' '+(v/N*100).toFixed(0)+'%').join(', ')}`)}}
// the old game, short version, scored by its own rules
const J=__dirname+'/../game/js/',cx=vm.createContext({});vm.runInContext(fs.readdirSync(J+'cases').sort().map(f=>fs.readFileSync(J+'cases/'+f,'utf8')).join('\n')+fs.readFileSync(J+'scoring.js','utf8')+';this.score=score;this.CASES=CASES',cx);const old=Object.keys(ANS[TR[0]]).filter(i=>i.startsWith('old-')).map(i=>i.slice(4));
const ONLY=process.argv[4];if(old.length&&(!ONLY||ONLY=='old'))test('OLD short game (21 cases)',(t,k)=>{const p={};old.forEach(id=>p[id]=choose(t,'old-'+id,cx.CASES[id].opts.length,k));return cx.score(p).list.map(x=>({t:x.k}))});
for(const n of ONLY=='old'?[]:ONLY?ONLY.split(',').map(Number):[10,15,20,30])test(`NEW game, ${n} belief events`,(t,k)=>game(t,k,n));
// how often a result of each clearness is right, so that the results page can say how sure it is
if(process.argv[5]=='sure'){const R={};for(const n of ONLY.split(',').map(Number))for(const kn of ['devout','ordinary','choosing by wording'])TR.forEach(t=>{for(let i=0;i<N;i++){const S=game(t,KIND[kn],n),q=S[0].raw,c=[.99,.97,.9,.75,.55,.4,0].find(x=>q>=x);(R[c]??=[0,0]);R[c][0]+=S[0].t==t;R[c][1]++}});console.log('right by clearness of the first name');Object.entries(R).sort((a,b)=>b[0]-a[0]).forEach(([c,[a,n]])=>console.log('  at least',c,(a/n*100).toFixed(0)+'%','of',n))}
module.exports={game,ANS,TR,E,KIND};
