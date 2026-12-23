// The game: home, options, saving, who comes next, and showing them.
const $=i=>document.getElementById(i),el=(t,p={},...k)=>{const e=document.createElement(t);for(const a in p)a=='on'?e.onclick=p[a]:a=='cls'?e.className=p[a]:a in e?e[a]=p[a]:e.setAttribute(a,p[a]);e.append(...k.flat(9).filter(x=>x!=null&&x!==false));return e};
const store={get(k){try{return JSON.parse(localStorage.getItem('twbd2-'+k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem('twbd2-'+k):localStorage.setItem('twbd2-'+k,JSON.stringify(v))}catch{}}};
const OPT=Object.assign({sound:0,size:18,tr:'kjv',anim:matchMedia('(prefers-reduced-motion:reduce)').matches?'off':'full'},store.get('opt')),FAST=/[?&]fast/.test(location.search);
let save=null;
const BYID={};EV.forEach(e=>BYID[e.id]=e);
// belief: how many belief events; dil: dilemmas; deb: big debates before the reckoning; col: collisions; die, sure: conviction
const MODES={
 sunday:{n:'Sunday School',d:'Quick and kind. One big debate, and one reckoning.',belief:10,dil:4,deb:1,col:1,rk:1,sil:2,mir:1},
 study:{n:'Bible Study',d:'Takes its time. It will start to notice things about you.',belief:21,dil:8,deb:2,col:3,rk:1,sil:3,mir:2},
 seminary:{n:'Seminary',d:'The full gauntlet. It argues back.',belief:42,dil:14,deb:6,col:5,rk:2,sil:5,mir:2,hard:1},
 judgment:{n:'Judgment Day',d:'It goes on until it is sure of you.',belief:30,dil:6,deb:1,col:2,rk:1,sil:3,mir:2,sure:1}};
const SECS={
 desert:{place:'In the wilderness, long ago',css:['#e0ae68','#271405','#c98a45','#edc78f','#8a2413'],face:'IM Fell English',alt:'A desert camp at dawn'},
 jerusalem:{place:'Jerusalem, about AD 30',css:['#6b2436','#fff0dc','#8a3441','#9a4350','#ffc65c'],face:'IM Fell English',alt:'The temple court at sunset'},
 rome:{place:'Rome, about AD 250',css:['#1c1512','#f3e3c8','#3a2a1f','#4d392b','#ff9d3c'],face:'Cinzel',alt:'Rome at night in the rain'},
 council:{place:'A great hall, long ago',css:['#33204a','#f6ead8','#4b3166','#5d3f7c','#f2c14e'],face:'Cinzel',alt:'A great hall, with rows of people and an open book'},
 wide:{place:'The crossroads, about AD 800',css:['#0b5058','#eafaf4','#0f6a70','#15808a','#ffd05c'],face:'IM Fell English',alt:'An inn at a crossroads under the stars'},
 ice:{place:'Holland, about 1570',css:['#d5dfe2','#15181c','#a9bcc4','#c0d0d6','#a5121f'],face:'UnifrakturCook',alt:'A frozen canal in a Dutch town'},
 azusa:{place:'Los Angeles, 1906',css:['#0c1130','#fff1dc','#222a5c','#303a78','#ff8a2a'],face:'Abril Fatface',alt:'A plain wooden mission at night'},
 vatican:{place:'Rome, 1962',css:['#7d1420','#fff4e6','#9c2430','#b0333f','#ffd98a'],face:'IM Fell English',alt:'A great square at night, full of candles'}};

// ---- what the player has said so far ----
const seeded=n=>rnd(n*7.7+save.seed),count=k=>save.log.filter(l=>BYID[l.id]?.kind==k&&!l.x).length,T=v=>typeof v=='function'?v(HX):v;
const optOf=(id,p)=>BYID[id]?.o[p];
function answers(){const A=[];save.log.forEach(l=>{const e=BYID[l.id];if(l.x){const[s,pos]=l.x,ks=Object.keys(SUBJ[s].p);A.push({ev:{id:'x'+s+pos,s,o:ks.map(k=>['','',k])},pick:ks.indexOf(pos),k:1.6,from:l.id})}else if(e?.s&&l.pick>=0&&e.o[l.pick][2])A.push({ev:e,pick:l.pick,k:l.k??1})});return A}
function tags(){const P={};for(const k in PRIN)P[k]={y:[],n:[],w:{}};save.log.forEach(l=>{const e=BYID[l.id];if(!e||l.pick<0||l.x)return;const t=e.tags?e.tags[l.pick]:e.kind=='belief'?'':e.o[l.pick][e.kind=='debate'||e.kind=='reckoning'?3:2];(typeof t=='string'?t:'').split(' ').forEach(x=>{const m=x.match(/^(\w+)([+-])(\d)$/);if(m&&P[m[1]]){P[m[1]][m[2]=='+'?'y':'n'].push(l.id);P[m[1]].w[l.id]=+m[3]}})});return P}
const HX={pick:id=>save.log.find(l=>l.id==id)?.pick,said:id=>{const p=HX.pick(id);return p>=0?optOf(id,p)[0]:p==-1?'(nothing)':p==-2?'(a miracle)':'(something else)'},title:id=>BYID[id].t,b:s=>{const a=answers().filter(a=>a.ev.s==s);return a.length?a[a.length-1].ev.o[a[a.length-1].pick][2]:undefined},p:k=>{const t=tags()[k];return[t.y.length,t.n.length]},clash:()=>collisions()[0]};
// Two rulings only clash if the principle was kept when at least as much was at stake as when it was let go.
// (Lying to save nine lives, and then telling a wife the truth, is not a contradiction. Refusing to lie even then, and later hiding something small, is.)
const clashOf=P=>{let best=null;for(const a of P.y)for(const b of P.n)if(a!=b&&P.w[a]>=P.w[b]){const g=P.w[a]-P.w[b];if(!best||g>best.g)best={a,b,g}}return best};
const collisions=()=>{const P=tags(),o=[],at=i=>save.log.findIndex(l=>l.id==i);for(const p in P){if(save.res.some(r=>r.p==p))continue;const c=clashOf(P[p]);if(c)o.push({p,g:c.g,...(at(c.a)<at(c.b)?{a:c.a,b:c.b}:{a:c.b,b:c.a})})}return o.sort((x,y)=>y.g-x.g)};

// Would this case put something they have already ruled to a fair test? (Some answer here would clash with it.)
const TAGS=e=>e.o.flatMap(o=>[...(typeof o[2]=='string'?o[2]:'').matchAll(/(\w+)([+-])(\d)/g)].map(m=>({p:m[1],s:m[2],w:+m[3]})));
const tests=(e,P=tags())=>{const done=new Set(save.res.map(r=>r.p));return TAGS(e).filter(m=>P[m.p]&&!done.has(m.p)&&(m.s=='-'?P[m.p].y.some(i=>P[m.p].w[i]>=m.w):P[m.p].n.some(i=>P[m.p].w[i]<=m.w))).length};

// Half of a possible contradiction has been said, and nobody has asked about the other half yet.
const ripe=k=>!EV.some(e=>e.kind=='reckoning'&&e.rank>5&&e.when(HX))&&RKS.some(([a,b])=>k==a&&HX.b(b)&&!HX.b(a)||k==b&&HX.b(a)&&!HX.b(b));

// ---- who comes next ----
const COLLECT=location.hostname.endsWith('.pages.dev')||/[?&]collect/.test(location.search);let sent='';
function report(){if(!COLLECT||FAST||!save?.log.length)return;save.gid??=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');const b=JSON.stringify({id:save.gid,mode:save.mode,trad:save.trad||'',tr:OPT.tr,done:save.done?1:0,log:save.log.map(l=>[l.id,l.pick,l.k??1,l.x?l.x.join(':'):0]),res:save.res.map(r=>[r.p,r.a,r.b,r.how,r.why||''])});if(b==sent)return;fetch('/api/alpha',{method:'POST',body:b,keepalive:true}).then(r=>{if(r.ok)sent=b}).catch(()=>{})}
const keep=()=>{report();store.set('save',save)};
const old=()=>store.get('seen')||[];
function director(){const M=MODES[save.mode],n=save.log.filter(l=>!l.x).length,here=save.sc,stay=save.stay||0,used=new Set(save.log.map(l=>l.id)),free=k=>EV.filter(e=>e.kind==k&&!used.has(e.id)&&!OLD1.has(e.id));
 if(save.extra){const e=nextBelief(free('belief'),answers(),Math.random,old());save.extra--;return e?{type:'event',id:e.id}:{type:'results'}}
 if(save.extra===0)return{type:'results'};
 const P0=tags(),pick=l=>{const w=l.map(e=>(old().includes(e.id)?.3:1)*(e.sc==here&&stay<4?2.4:1)*(e.kind=='dilemma'&&n>0?1+14*tests(e,P0):1)*(e.mir&&save.mir>0?2.2:1)),s=w.reduce((a,b)=>a+b,0);let r=Math.random()*s;for(let i=0;i<l.length;i++)if((r-=w[i])<=0)return l[i];return l[0]};
 const nb=count('belief'),nd=count('dilemma'),ng=count('debate'),nc=save.res.length,sure=M.sure&&nb>=11&&split(answers())[0].raw>.93,goal=sure?nb:M.belief,prog=sure?1:nb/M.belief;
 if(n==0)return{type:'event',id:pick(free('dilemma').filter(e=>!e.fixed&&!e.mir&&TAGS(e).length>1)).id};
 if(!save.note&&n>=1){save.note=1;return{type:'note'}}
 if(n>=3&&!used.has('voice')&&!used.has('voice2'))return{type:'event',id:'voice2'};
 if((used.has('voice')||used.has('voice2'))&&!save.met){save.met=1;return{type:'satan',what:'voice'}}
 if(save.plea&&n>=save.plea.at){const id=save.plea.id;save.plea=null;return{type:'plea',id}}
 // his visits: about one event in six, whatever brings him
 const due=Math.floor(n/6.5);if(prog<1&&save.vis<due&&save.last!='clash'&&save.last!='satan'&&DEVIL.visits[save.vn]&&!collisions().length){save.vis++;return{type:'satan',what:save.vn++}}
 // collisions build through the game
 if(prog>.3&&nc<Math.round(M.col*Math.min(1,(prog-.2)/.65)+.2)&&save.last!='clash'){const c=collisions()[0];if(c){const how=['case','satan','person'][(save.hows+F(save.seed))%3];save.hows++;if(how=='satan')save.vis++;return{type:'clash',how,...c}}}
 if(ng<M.deb&&prog>=(ng+1)/(M.deb+1)*.9&&save.last!='debate'){const B=belief(answers()),l=free('debate').filter(e=>!e.late||B.P+B.U>.25);const g=l.map(e=>[e.s?gain(e,B):.12+Math.random()*.2,e]).sort((a,b)=>b[0]-a[0]);return{type:'event',id:g[Math.min(g.length-1,Math.floor(Math.random()*3))][1].id}}
 if(nb<goal){if(nd<M.dil&&nd<prog*M.dil*1.05+.6&&save.last!='dilemma'&&n%2==0)return{type:'event',id:pick(free('dilemma').filter(e=>!e.fixed)).id};
  const e=nextBelief(free('belief'),answers(),Math.random,old(),e=>(e.sc==here?(stay<4?1.7:.5):1)*(prog>.35&&ripe(e.s)?1.9:1));if(e)return{type:'event',id:e.id}}
 // nothing has clashed all game: one or two more cases, picked to put something they said to the test
 if(!save.res.length&&(save.hunt||0)<2){const l=free('dilemma').filter(e=>!e.fixed&&tests(e,P0));if(l.length&&!collisions().length&&!EV.some(e=>e.kind=='reckoning'&&e.when(HX))){save.hunt=(save.hunt||0)+1;return{type:'event',id:pick(l).id}}}
 if(count('reckoning')<M.rk){const l=EV.filter(e=>e.kind=='reckoning'&&!used.has(e.id)&&e.when(HX)).sort((a,b)=>b.rank-a.rank);if(l.length)return{type:'event',id:l[0].id};if(!count('reckoning')&&!save.sub){save.sub=1;const d=free('debate').filter(e=>e.s&&!e.late);if(d.length)return{type:'event',id:d[Math.floor(Math.random()*d.length)].id}}}
 if(!save.die)return{type:'die'};
 return{type:'end'}}

// ---- people ----
const TONE=['#f0c49c','#d99a6c','#b57848','#8a5230','#6b3d22','#c98d5c'],DYE=['#7a3f3a','#3f6f8c','#5e7a4e','#7a4a8c','#a8743f','#4a5a6a','#8a5a4a','#3f7a74'],late=sc=>['azusa','vatican'].includes(sc);
function person(c,sc,i){if(c?.raw)return c.raw;const code=c.as||c,h=n=>rnd(i*13.7+n*3.1+save.seed+(BYID[save.cur]?.t.length||0)),skin=TONE[F(h(1)*5)],d=DYE[(F(rnd((BYID[save.cur]?.t.length||0)*2.3+save.seed)*7)+i*3)%8],o={c:d,c2:dim(d,.65),skin,hair:['#2a1c18','#4a2c26','#6b4a34','#1d1210'][F(h(3)*3)]};if(c.n)o.n=c.n;
 const mod_=late(sc),ice=sc=='ice';
 if(code=='w'){if(mod_)Object.assign(o,{collar:'#f3ece0',bun:1},h(4)>.5?{hat:'lady',hc:'#e8dcc0'}:{});else if(ice)Object.assign(o,{apron:'#ece6da',hat:'coif',hc:'#f7f3ea'});else o.veil=['#e8d8b0','#9fc4cc','#c9a0b4','#d8c8a0'][F(h(5)*3)]}
 else if(code=='k')Object.assign(o,{k:.62,short:mod_||ice?undefined:1},mod_||ice?{pants:dim(d,.6),coat:1}:{});
 else if(code=='p')Object.assign(o,mod_?{c:'#17151d',c2:'#0a080e',collar:'#f2ece4',pants:'#17151d',coat:1}:ice?{c:'#1f1d24',c2:'#121016',ruff:1,pants:'#121016',coat:1,beard:1}:{c:'#e9e2d0',c2:'#b9a98c',stole:'#a8403a',beard:1});
 else if(code=='r')Object.assign(o,{c:'#5a2a4a',c2:'#3a1a30',cloak:'#6a2030',sash:'#e8c25a',beard:1},mod_||ice?{pants:'#2a2030',coat:1,hat:'fedora',hc:'#2a2030'}:sc=='council'?{hat:'crown'}:{});
 else{if(code=='o')Object.assign(o,{hair:'#d8d0c8',beard:2});else if(h(6)>.4&&code=='m')o.beard=1;if(mod_)Object.assign(o,{pants:dim(d,.6),coat:1,tie:h(7)>.6?'#3a4a6a':0,hat:h(8)>.5?'bowler':0,hc:'#1f1b22'});else if(ice)Object.assign(o,{pants:'#3a342e',coat:1,ruff:h(7)>.5?1:0,hat:h(8)>.4?'brim':'cap',hc:'#221f28'});else if(h(9)>.4)Object.assign(o,{hat:h(8)>.5?'turban':'kaffi',hc:'#e6d8b8'})}
 return o}

// ---- words ----
function rich(node,s){s.split(/(\[\[[^\]]+\]\])/).forEach(p=>{const m=p.match(/^\[\[([^\]|]+)(?:\|([^\]|]*)\|([^\]|]*))?\]\]$/);if(!m)return node.append(p);const v=VERSES[m[1]];node.append(el('span',{cls:'v'},'“'+(OPT.tr=='kjv'?m[2]||v[0]:m[3]||v[1])+'” ',el('cite',{},`(${m[1]})`)))});return node}
const paras=t=>[].concat(t).flatMap(s=>s.split('\n')).map(s=>rich(el('p'),s));
const game=$('game'),body=$('body'),home=$('home');
function paintSec(k){const s=SECS[k];['--bg','--ink','--btn','--hov','--hot'].forEach((v,i)=>game.style.setProperty(v,s.css[i]));game.style.setProperty('--face',`"${s.face}"`);$('view').setAttribute('aria-label',s.alt)}
const fresh=(...n)=>{body.replaceChildren(...n.flat(9).filter(Boolean));body.scrollTop=0;const h=body.querySelector('h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
const place=t=>$('place').textContent=t,black=f=>{$('black').classList.add('on');setTimeout(()=>{f();setTimeout(()=>$('black').classList.remove('on'),120)},FAST?0:620)},choices=l=>el('div',{id:'choices'},l);
const smooth=()=>OPT.anim=='off'||FAST?'auto':'smooth',toEnd=()=>body.scrollTo({top:body.scrollHeight,behavior:smooth()});
const wide=(on,btn)=>{game.classList.toggle('wide',on);$('unwatch').hidden=!(on&&btn=='watch');$('skip').hidden=true};
$('watch').onclick=()=>{wide(1,'watch');setMode('tour');$('unwatch').focus()};$('unwatch').onclick=()=>{wide(0);setMode('case');$('watch').focus()};
function takeover(mode,len,then){wide(1);setMode(mode);let done=0;const end=()=>{if(done)return;done=1;clearTimeout(a);clearTimeout(b);$('skip').hidden=true;then()};$('skip').onclick=end;const a=setTimeout(()=>{$('skip').hidden=false},FAST?0:2200),b=setTimeout(end,FAST?30:len*1000)}

// ---- one step after another ----
function go(){if(!save.now){save.now=director();save.at='ask';keep()}show()}
const next=()=>{save.last=save.now.type=='event'?BYID[save.now.id].kind:save.now.type;save.now=null;go()};
const seenHere=()=>save.log.filter(l=>!l.x).length;
function show(){const s=save.now,e=BYID[s.id]||(s.type=='clash'&&s.how=='case'?BYID['k'+s.p]:null),sc=e?.sc||save.sc||'desert';ST.speak=0;ST.satFront=0;ST.rare=null;ST.cast=null;game.classList.remove('satan');
 if(s.type=='results')return RESULTS.show();
 const start=()=>{wide(0);({event:showEvent,note:showNote,satan:showSatan,clash:showClash,plea:showPlea,die:showDie,end:()=>RESULTS.ending()})[s.type](s)};
 if(sc!=ST.key||game.hidden)black(()=>{home.hidden=true;$('finale').hidden=true;game.hidden=false;const newSc=sc!=save.sc;save.sc=sc;if(newSc)save.stay=0;setScene(sc);fitView();paintSec(sc);place(SECS[sc].place);soundEra(sc);body.replaceChildren();
  if(!save.scenes.includes(sc)&&save.at=='ask'){save.scenes.push(sc);ST.intro=0;takeover('intro',7,()=>{ST.intro=null;start()})}else start()});else start()}
const progress=()=>{const M=MODES[save.mode];if(save.extra!=null)return'Tie-breaker';if(M.sure)return'Event '+(seenHere()+(save.at=='ask'?1:0));const all=M.belief+M.dil+M.deb+M.rk+1;return'Event '+(seenHere()+(save.at=='ask'?1:0))+' of about '+Math.round((all+M.col*.5))};
function castOf(e){save.cur=e.id;ST.sign=!e.place||/Los Angeles/.test(e.place)?'AZUSA STREET':'MISSION';dirty=1;ST.cast=(e.c||['m']).slice(0,4).map((c,i)=>person(c,e.sc,i));ST.castT=0;setMode('case');cam.t=0;return ST.cast}
const about=e=>{if(!e.bg)return null;const p=el('p',{cls:'bg',hidden:true},e.bg),b=el('button',{cls:'ask','aria-expanded':'false',on:()=>{p.hidden=!p.hidden;b.setAttribute('aria-expanded',!p.hidden)}},'What is this about?');return el('div',{cls:'about'},b,p)};
function showEvent(s){const e=BYID[s.id];place(e.place||SECS[e.sc].place);$('count').textContent=progress();if(save.at=='after')return after(e,HX.pick(e.id));
 const cast=castOf(e),n=seenHere();ST.satFront=save.met&&!e.lines&&seeded(n+3)>.93?1:0;const x=T(e.x);if(e.sc==save.sc)save.stay=(save.stay||0)+1;
 if(!e.lines)return fresh(el('h1',{},e.t),paras(x),about(e),opts(e,cast));
 const box=el('div'),go_=el('button',{on:()=>add()},'Let them speak');let k=0;fresh(el('h1',{},e.t),paras(x),el('p',{cls:'why'},e.why),about(e),box);box.after(choices([go_]));
 const add=()=>{box.querySelectorAll('.say').forEach(q=>q.classList.add('old'));const[w,t]=e.lines[k++],cv=el('canvas',{'aria-hidden':'true'});drawFace(cv,cast.find(c=>c.n==w)||cast[0]);const row=el('div',{cls:'say fade'},cv,el('div',{},el('b',{},w),rich(el('p'),t)));box.append(row);if(k==e.lines.length){go_.parentNode.remove();box.after(...paras(e.ask),opts(e,cast))}else go_.textContent=e.lines[k][0]+(e.lines[k][0]==w?' goes on':' answers');body.scrollTo({top:row.offsetTop-body.offsetTop-10,behavior:smooth()})}}
function silent(f){let armed=0;const b=el('button',{cls:'quiet',disabled:save.sil<1,on:()=>{if(armed)return f();armed=1;b.textContent='Tap again to keep silent';setTimeout(()=>{armed=0;b.textContent=t},3500)}}),t=save.sil>0?`Keep silent (${save.sil} left)`:'You have no silences left';b.textContent=t;return b}
function opts(e){const lean=save.met&&!e.lines&&seeded(seenHere()+50)<.13?F(seeded(seenHere()+9)*(e.o.length-1)):-1;
 const b=e.o.map((q,i)=>{const w=el('div',{cls:'wrap'+(i==lean?' lean':'')},el('button',{on:()=>rule(e,i)},q[0]));if(i==lean){const c=el('canvas',{width:44,height:48,'aria-hidden':'true'});c.getContext('2d').drawImage(human({...SAT,...(SCENES[e.sc].satan||{}),sit:1,arm:'lap',front:1}),10,14,44,48,0,0,44,48);w.append(c)}return w});
 if(e.mine)b.push(el('button',{cls:'quiet',on:()=>rule(e,-3)},'This is not my fight'));
 if(e.kind=='belief')b.push(el('button',{cls:'quiet',on:()=>rule(e,-4)},'None of these is what I would say'));
 if(e.mir&&save.mir>0)b.push(el('button',{cls:'mir',on:()=>rule(e,-2)},`Work a miracle (${save.mir} left)`));
 if(e.kind!='reckoning')b.push(silent(()=>rule(e,-1)));return choices(b)}
function rule(e,p){const l={id:e.id,pick:p};if(p<=-3)l.k=0;save.log.push(l);if(p==-1)save.sil--;if(p==-2){save.mir--;save.plea={id:e.id,at:seenHere()+4}}
 const t=p>=0&&e.o[p][3];if(typeof t=='string')t.split(' ').forEach(x=>{if(x.startsWith('x:')){const[,s,pos]=x.split(':');save.log.push({id:e.id,pick:p,x:[s,pos]})}});
 if(e.kind=='reckoning')save.res.push({p:null,rk:e.id,a:null,b:null,how:t.includes('distinct')?'why':t.includes('accept')?'accept':'chose',why:e.o[p][0]});
 save.at='after';keep();look(p);after(e,p)}
function look(p){ST.up=TUNE.lookUp*(p==-1?1.4:1);ST.upKind=p==-1?'silence':p==-2?'miracle':'rule';ST.satFront=0;setMode('look');setTimeout(()=>{if(ST.mode=='look')setMode('case')},4200)}
const HUSH=['They wait for as long as they can. Then they do what they would have done if they had never asked, and always wonder.','Nothing comes. They look at each other, and find that they had been hoping you would take it out of their hands.','It is very quiet. One of them says that this is an answer. The other one says that it is not.'];
const NONE=['You say it in your own words. They listen, and nobody writes it down. It will not be counted either way.','It was none of those. You tell them so, and they look relieved. It will not be counted either way.','You shake your head at all of it, and begin again. It will not be counted either way.'];
const PASS=['You leave it with them. It is a real question, and somebody else has been carrying it for a long time.','You let this one go by. They seem a little surprised that they are allowed to settle it.','They nod. It mattered to them more than it did to you, and they had half known it.'];
function after(e,p){if(!ST.cast)castOf(e),ST.castT=9;const t=p==-1?HUSH[seenHere()%3]:p==-2?e.mir[0]:p==-3?PASS[seenHere()%3]:p==-4?NONE[seenHere()%3]:e.o[p][1],go_=el('button',{on:next},'Go on');
 const l=save.log.find(l=>l.id==e.id&&!l.x),sure=MODES[save.mode].hard&&e.kind=='belief'&&p>=0&&l.k==null;
 const row=sure?choices([el('button',{on:()=>{l.k=1.8;keep();next()}},'I am certain of that'),el('button',{on:()=>{l.k=1;keep();next()}},'That is what I think'),el('button',{on:()=>{l.k=.4;keep();next()}},'I was not sure')]):choices([go_]);
 fresh(el('h1',{},p==-1?'You say nothing':p==-2?'A miracle':p==-3?'You let it pass':p==-4?'Something else':'It is spoken'),p>=0?el('p',{cls:'old'},e.o[p][0]):null,paras(t).map(x=>(x.className='fade',x)),row)}
function showNote(){ST.cast=null;setMode('tour');$('count').textContent='';fresh(el('h1',{},'Before you go on'),el('p',{},`You do not have to answer. You may keep silent ${save.sil==1?'once':save.sil==2?'twice':save.sil+' times'} in this game. Silence is a real ruling, and people will live with it.`),el('p',{},`And ${save.mir==1?'once':'twice'}, when someone is in real trouble, you may work a miracle. The choice will appear when it can be done. People talk about miracles. Someone will hear.`),choices([el('button',{on:next},'I understand')]))}

// ---- him ----
let pt=0;
function devil_(lines,then,o={}){game.classList.add('satan');ST.cast=null;ST.speak=1;setMode('speak');$('count').textContent='';let k=0;const cv=el('canvas',{role:'img','aria-label':'Satan: a handsome, tired man with gold eyes and a slight smile'}),box=el('div');clearInterval(pt);const dr=()=>{if(!cv.isConnected){clearInterval(pt);return}drawPortrait(cv,save.sc,OPT.anim=='off'?1:performance.now()/1000,o.mood||'')};
 fresh(el('div',{cls:'devil'},cv,el('h1',{},'Satan')),box);dr();pt=setInterval(dr,90);const b=el('button',{on:()=>add()},'Listen'),ch=choices([b]);box.after(ch);
 const add=()=>{box.querySelectorAll('p').forEach(e=>e.classList.add('old'));box.append(rich(el('p',{cls:'fade'}),lines[k++]));if(k>=lines.length)ch.replaceWith(then(box));if(k>1)toEnd()};add()}
function showSatan(s){devil_(s.what=='voice'?DEVIL.voice(HX):DEVIL.visits[s.what](HX),()=>choices([el('button',{on:next},'Go on')]))}

// ---- when two rulings collide ----
const settle=(s,how,why)=>{save.res.push({p:s.p,a:s.a,b:s.b,how,why});keep()};
const MEET=[['They think it over. “That is something,” they say. “I could tell them that, at home.”','“I wish that somebody had said so at the time,” they say. They are not angry. They put their hat back on.','They look at you for a while. “All right,” they say. “I had thought that it was me.”']];
function showClash(s){$('count').textContent='';const P=PRIN[s.p];
 if(s.how=='case'){const e=BYID['k'+s.p];place(e.place||SECS[e.sc].place);if(save.at=='after')return after(e,HX.pick(e.id));castOf(e);const pre=el('p',{cls:'both'},'You have ruled both ways. In “',HX.title(s.a),'” you said: “',HX.said(s.a),'” In “',HX.title(s.b),'” you said: “',HX.said(s.b),'” Here is one more. You will not be able to say both.');
  return fresh(el('h1',{},e.t),pre,paras(e.x),choices(e.o.map((q,i)=>el('button',{on:()=>{save.log.push({id:e.id,pick:i});settle(s,'chose',q[0]);save.at='after';keep();look(i);after(e,i)}},q[0]))))}
 const reasons=P.why.map((w,i)=>[w,i]);
 if(s.how=='satan')return devil_(DEVIL.clash(HX,s.p,s.a,s.b),box=>{const done=t=>{box.append(...paras(t).map(x=>(x.className='fade',x)));$('choices').replaceWith(choices([el('button',{on:next},'Go on')]));toEnd()},both=()=>{settle(s,'accept');done(DEVIL.accept[save.res.length%2])};
  return choices([...reasons.map(([w])=>el('button',{on:()=>{box.querySelectorAll('p').forEach(e=>e.classList.add('old'));if(MODES[save.mode].hard){box.append(el('p',{cls:'fade'},w[1]));$('choices').replaceWith(choices([el('button',{on:()=>{settle(s,'why',w[0]);done('He waits, in case you should change your mind. You do not. He makes a small mark in the notebook, and it is not on his side of the page.')}},'I stand by it.'),el('button',{on:both},'Then I meant both, and I cannot explain it.')]));toEnd()}else{settle(s,'why',w[0]);done(w[1])}}},w[0])),el('button',{on:both},'Both of them. I meant both.')])});
 // someone who was there
 save.cur=s.a;const e=BYID[s.a];ST.cast=[person((e.c||['m'])[0],save.sc,1)];ST.castT=0;setMode('case');place('Someone has come back');
 const end=t=>fresh(el('h1',{},'They have heard you'),paras(t),choices([el('button',{on:next},'Go on')]));
 fresh(el('h1',{},'Someone has come back'),paras([`You know this face. It is from “${HX.title(s.a)}”. You told them: “${HX.said(s.a)}” They have lived with it ever since.`,`Now they have heard about “${HX.title(s.b)}”, and what you said there: “${HX.said(s.b)}”`,'“I haven’t come to complain,” they say. “I only want to know why it was different for us.”']),
  choices([...reasons.map(([w,i])=>el('button',{on:()=>{settle(s,'why',w[0]);look(0);end(MEET[0][i])}},w[0])),el('button',{on:()=>{settle(s,'accept');look(0);end('“You don’t know?” they say. You had not said that. You had said that you meant both. They sit down next to you, as though you were the one who had come a long way.')}},'Both were true. I cannot make it simpler than that.')]))}
function showPlea(s){const e=BYID[s.id];save.cur=e.id;ST.cast=[person('w',save.sc,2)];ST.castT=0;setMode('case');place('Someone in like trouble');$('count').textContent='';const end=t=>fresh(el('h1',{},'They listen'),paras(t),choices([el('button',{on:next},'Go on')]));
 fresh(el('h1',{},'Someone who heard about it'),paras(e.mir[1]),choices([['I heard you. I have no reason that I can give you.','“Thank you,” they say, after a while. “Everyone else had one.”'],['It was not a reward for them. It is not a punishment for you.','“Then what is it?” they ask, and wait a moment, and go.'],['I was here with you, all of it, to the end.','“I thought someone was,” they say. “I wished you had been somewhere else, doing something.”']].map(([a,b])=>el('button',{on:()=>{look(0);end(b)}},a))))}
// which of these would you die for?
function showDie(){const A=answers().filter(a=>a.ev.o[a.pick][0]),best={};A.forEach(a=>{const P=eventP(a.ev),v=[...TR].map(t=>Math.log(P[t][a.pick])),m=v.reduce((x,y)=>x+y)/11,sd=Math.sqrt(v.reduce((x,y)=>x+(y-m)**2,0)/11)*SUBJ[a.ev.s].w;if(!best[a.ev.s]||best[a.ev.s][0]<sd)best[a.ev.s]=[sd,a]});const six=Object.values(best).sort((a,b)=>b[0]-a[0]).slice(0,6).map(x=>x[1]),want=Math.min(3,six.length);
 devil_(DEVIL.die,box=>{const on=new Set(),b=el('button',{disabled:true,on:()=>{on.forEach(id=>{const l=save.log.find(l=>l.id==id&&!l.x);l.k=2.6;l.die=1});save.die=1;keep();box.replaceChildren(...paras(DEVIL.dieAfter(HX)));$('choices').replaceWith(choices([el('button',{on:next},'Go on')]));body.scrollTop=0}},`Choose ${want}`);
  return choices([...six.map(a=>{const q=el('button',{cls:'die','aria-pressed':'false',on:()=>{const id=a.ev.id;on.has(id)?on.delete(id):on.size<want&&on.add(id);q.setAttribute('aria-pressed',on.has(id));b.disabled=on.size!=want;b.textContent=on.size==want?'These':`Choose ${want-on.size} more`}},el('small',{},a.ev.t),a.ev.o[a.pick][0]);return q}),b])})}

// ---- home ----
const radios=(name,legend,list,val,on)=>el('fieldset',{},el('legend',{},legend),el('div',{cls:'opts'},list.map(([v,t,d])=>el('label',{},el('input',{type:'radio',name,id:name+'-'+v,value:v,checked:String(v)==String(val),onchange:e=>on(e.target.value)}),t,d&&el('small',{},d)))));
const valid=s=>s?.v==2&&MODES[s.mode]&&Array.isArray(s.log)&&s.log.every(l=>BYID[l.id]);
function goHome(){clearInterval(pt);save=store.get('save');if(!valid(save))save=null;$('finale').hidden=true;game.hidden=true;home.hidden=false;SOUND.ctx?.suspend();const at=!save?'Nothing saved yet':save.done?'See your results again':MODES[save.mode].n+', '+SECS[save.sc||'desert'].place;
 home.replaceChildren(...(store.get('done')?[shadow()]:[]),el('main',{},el('h1',{},'Thy Will Be Done'),el('p',{cls:'ver'},'Alpha 2.0'),el('div',{cls:'menu'},el('button',{on:newGame},'New game'),el('button',{disabled:!save,on:resume},'Continue',el('small',{},at)),el('button',{on:openOptions},'Options')),COLLECT?el('p',{cls:'data'},'Answers are collected without names and read by the maker of this game, to help improve it.'):null))}
function shadow(){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.id='shadow';s.setAttribute('viewBox','-50 -52 100 100');s.setAttribute('aria-hidden','true');s.innerHTML='<path d="M0-30a5 7 0 0 1 0 14a5 7 0 0 1 0-14M-6-15H6L12 40H-12ZM5-14L15-28L38-42L33-22L44-10L30-12L32 4L20 0L16 16L6 8ZM-5-14L-15-28L-38-42L-33-22L-44-10L-30-12L-32 4L-20 0L-16 16L-6 8Z"/>';return s}
function resume(){if(OPT.sound)soundOn(1);ST.key='';if(save.done)return RESULTS.show();go()}
function newGame(){let mode='sunday';const o=store.get('save');home.replaceChildren(el('main',{},el('h2',{},'Before you begin'),radios('mode','How deep do you want to go?',Object.entries(MODES).map(([k,m])=>[k,m.n,m.d]),mode,v=>mode=v),radios('ntr','Which Bible?',[['kjv','King James'],['web','World English','Modern wording']],OPT.tr,v=>{OPT.tr=v;store.set('opt',OPT)}),o&&!o.done?el('p',{},'Beginning a new game replaces the one you have saved.'):null,el('div',{cls:'row'},el('button',{cls:'go',on:()=>begin(mode)},'Begin'),el('button',{on:goHome},'Back'))));home.scrollTop=0}
function begin(mode,seed){const M=MODES[mode];save={v:2,mode,seed:seed??F(Math.random()*9999),log:[],res:[],scenes:[],sil:M.sil,mir:M.mir,vis:0,vn:0,hows:0,at:'ask',now:null};keep();if(OPT.sound)soundOn(1);ST.key='';go()}
function applyOpt(){document.documentElement.style.setProperty('--size',OPT.size+'px');anim=OPT.anim;dirty=1}
function openOptions(){const d=$('options'),set=(k,f)=>v=>{OPT[k]=f?f(v):v;store.set('opt',OPT);applyOpt();if(k=='sound')soundOn(OPT.sound)};d.replaceChildren(el('h2',{id:'opth'},'Options'),radios('o-snd','Sound',[[0,'Off'],[1,'On']],OPT.sound,set('sound',Number)),radios('o-size','Text size',[[16,'Small'],[18,'Medium'],[21,'Large'],[25,'Largest']],OPT.size,set('size',Number)),radios('o-tr','Bible version',[['kjv','King James'],['web','World English']],OPT.tr,set('tr')),radios('o-an','Animation',[['full','Full'],['gentle','Gentle'],['off','Still pictures']],OPT.anim,set('anim')),el('div',{cls:'row'},el('button',{cls:'go',on:()=>d.close()},'Done'),!game.hidden?el('button',{on:()=>{d.close();soundOn(0);black(goHome)}},'Save and leave'):null));d.showModal()}
$('opt').onclick=openOptions;document.fonts?.ready.then(()=>dirty=1);applyOpt();startEngine($('view'));function boot(){goHome()}
