// The game itself: home, options, saving, and one step after another.
const $=i=>document.getElementById(i),el=(t,p={},...k)=>{const e=document.createElement(t);for(const a in p)a=='on'?e.onclick=p[a]:a=='cls'?e.className=p[a]:a in e?e[a]=p[a]:e.setAttribute(a,p[a]);e.append(...k.flat().filter(x=>x!=null&&x!==false));return e};
const store={get(k){try{return JSON.parse(localStorage.getItem('twbd-'+k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem('twbd-'+k):localStorage.setItem('twbd-'+k,JSON.stringify(v))}catch{}}};
const OPT=Object.assign({sound:0,size:18,tr:'kjv',anim:matchMedia('(prefers-reduced-motion:reduce)').matches?'off':'full'},store.get('opt'));
let save=null;

const FAST=/[?&]fast/.test(location.search);

// ---- the order of the game. Anything without a number is a twist, an echo or a visitor. ----
const FULL='water ferry voice s-voice curse blessing change wives wives2 s-wives suicide liar apology parents dead book runaway hell s-hell runaway2 informer oldman born three theotokos icons split seat mandaean tigress s-wide unheard bread ice plague s-ice statue translator baby mary deathbed pope chosen s-chosen preach doctor tongues killer s-killer isthis onename onename2 vatican'.split(' ');
const SHORT='water voice s-voice change wives wives2 s-wives suicide parents book runaway oldman hell s-hell runaway2 three theotokos seat tigress s-wide bread ice pope chosen s-chosen doctor isthis onename onename2 vatican'.split(' ');
const SECS={
 desert:{place:'In the wilderness, long before the kings',css:['#e0ae68','#271405','#c98a45','#edc78f','#8a2413'],face:'IM Fell English',alt:'A desert camp at dawn: tents, a well, goats and camels, and a pillar of fire on the horizon'},
 jerusalem:{place:'Jerusalem, about AD 30',css:['#6b2436','#fff0dc','#8a3441','#9a4350','#ffc65c'],face:'IM Fell English',alt:'The temple court in Jerusalem at sunset, full of pilgrims, animals and money changers'},
 rome:{place:'Rome, about AD 250',css:['#1c1512','#f3e3c8','#3a2a1f','#4d392b','#ff9d3c'],face:'Cinzel',alt:'Rome at night in the rain. Soldiers march along a street, and believers meet in a hidden chapel underneath'},
 council:{place:'Constantinople, AD 381',css:['#33204a','#f6ead8','#4b3166','#5d3f7c','#f2c14e'],face:'Cinzel',alt:'A council hall with rows of bishops, an emperor, scribes, and an open Gospel book on its own seat'},
 wide:{place:'The crossroads, about AD 800',css:['#0b5058','#eafaf4','#0f6a70','#15808a','#ffd05c'],face:'IM Fell English',alt:'An inn at a crossroads by a harbour under the stars, with travellers from many countries'},
 ice:{place:'Holland, 1569',css:['#d5dfe2','#15181c','#a9bcc4','#c0d0d6','#a5121f'],face:'UnifrakturCook',alt:'A frozen canal in a Dutch town, with skaters, a windmill, a church and a print shop'},
 azusa:{place:'Los Angeles, 1906',css:['#0c1130','#fff1dc','#222a5c','#303a78','#ff8a2a'],face:'Abril Fatface',alt:'A plain wooden mission on Azusa Street at night, with families arriving by lamplight'},
 vatican:{place:'Rome, October 11, 1962',css:['#7d1420','#fff4e6','#9c2430','#b0333f','#ffd98a'],face:'IM Fell English',alt:'St. Peter’s Square at night, with bishops, crowds, candles and a full moon'}};
const G={is:(id,n)=>save.picks[id]===n,quiet:id=>save.picks[id]===-1,mir:id=>save.miracles.includes(id),has:id=>id in save.picks,pick:id=>save.picks[id]};
const T=v=>typeof v=='function'?v(G):v;
const seeded=n=>rnd(n*7.7+save.seed);
const total=()=>save.steps.filter(s=>CASES[s]?.num).length,numAt=i=>save.steps.slice(0,i+1).filter(s=>CASES[s]?.num).length;
// On the public site only, choices are sent as they are made: a random id for the game, and what was chosen. No names.
const COLLECT=location.hostname.endsWith('thy-will-be-done.pages.dev')||/[?&]collect/.test(location.search);
let sent='';
function report(){if(!COLLECT||FAST||!save||!Object.keys(save.picks).length)return;save.gid??=[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
 const b=JSON.stringify({id:save.gid,mode:save.mode,trad:save.trad||'',tr:OPT.tr,picks:save.picks,done:save.done?1:0});if(b==sent)return;fetch('/api/save',{method:'POST',body:b,keepalive:true}).then(r=>{if(r.ok)sent=b}).catch(()=>{})}
const keep=()=>{report();store.set('save',save)};

// ---- scripture and speech ----
function rich(node,s){s.split(/(\[\[[^\]]+\]\])/).forEach(p=>{const m=p.match(/^\[\[([^\]|]+)(?:\|([^\]|]*)\|([^\]|]*))?\]\]$/);if(!m)return node.append(p);const v=VERSES[m[1]];node.append(el('span',{cls:'v'},'“'+(OPT.tr=='kjv'?m[2]||v[0]:m[3]||v[1])+'” ',el('cite',{},`(${m[1]})`)))});return node}
const quote=r=>{const v=VERSES[r],a=r.split(' '),t=v[OPT.tr=='kjv'?0:1].replace(/[,;:]$/,'');return el('blockquote',{},t.startsWith('“')?t:'“'+t+'”',el('cite',{},r))};
const paras=t=>[].concat(t).flatMap(s=>s.split('\n')).map(s=>rich(el('p'),s));

// ---- the screen ----
const game=$('game'),body=$('body');
function paintSec(k){const s=SECS[k];['--bg','--ink','--btn','--hov','--hot'].forEach((v,i)=>game.style.setProperty(v,s.css[i]));game.style.setProperty('--face',`"${s.face}"`);$('view').setAttribute('aria-label',s.alt)}
const fresh=(...n)=>{body.replaceChildren(...n);body.scrollTop=0;const h=body.querySelector('h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
const place=t=>$('place').textContent=t;
const black=f=>{$('black').classList.add('on');setTimeout(()=>{f();setTimeout(()=>$('black').classList.remove('on'),120)},FAST?0:620)};
const choices=l=>el('div',{id:'choices'},l);
let after=null;
const wide=(on,btn)=>{game.classList.toggle('wide',on);$('unwatch').hidden=!(on&&btn=='watch');$('skip').hidden=true};
$('watch').onclick=()=>{wide(1,'watch');setMode('tour');$('unwatch').focus()};
$('unwatch').onclick=()=>{wide(0);setMode('case');$('watch').focus()};
function takeover(mode,len,then){wide(1);setMode(mode);let done=0;const end=()=>{if(done)return;done=1;clearTimeout(a);clearTimeout(b);$('skip').hidden=true;then()};$('skip').onclick=end;const a=setTimeout(()=>{$('skip').hidden=false},FAST?0:mode=='rare'?6000:3500),b=setTimeout(end,FAST?30:len*1000)}

function run(){after=null;const i=save.i;keep();if(i>=save.steps.length)return endGame();
 const id=save.steps[i],s=CASES[id],sec=s.sec,first=ST.key!=sec;game.classList.remove('satan');
 const n=save.steps.slice(0,i).filter(x=>CASES[x].num&&CASES[x].sec==sec).length,inSec=save.steps.filter(x=>CASES[x].num&&CASES[x].sec==sec).length;
 const opening=n==0&&!save.steps.slice(0,i).some(x=>CASES[x].sec==sec);
 const rareNow=(s.final||s.num&&n==(save.mode=='full'?Math.min(3,inSec-1):1))&&!save.rare.includes(sec)&&save.at=='ask';
 ST.cast=null;ST.speak=0;ST.satFront=0;ST.rare=null;
 const go=()=>{ST.intro=null;if(rareNow){save.rare.push(sec);keep();ST.rare=0;takeover('rare',SCENES[sec].rareLen||TUNE.rareLen,()=>{ST.rare=null;wide(0);show(id)})}else{wide(0);show(id)}};
 if(first||game.hidden)black(()=>{home.hidden=true;$('finale').hidden=true;game.hidden=false;setScene(sec);fitView();paintSec(sec);place(SECS[sec].place);soundEra(sec);body.replaceChildren();if(opening&&save.at=='ask'){ST.intro=0;takeover('intro',SCENES[sec].introLen||9,go)}else go()});else go()}

function show(id){const s=CASES[id];place(s.place||SECS[s.sec].place);
 $('count').textContent=s.num?`Case ${numAt(save.i)} of ${total()}`:s.final?'The last question':'';
 if(save.at=='after')return reaction(id,save.picks[id]);
 if(s.satan)return satanSpeaks(id);
 ST.prog=save.i/save.steps.length;const cast=T(s.cast);ST.cast=cast;ST.castT=0;
 const met=save.i>save.steps.indexOf('s-voice'),r=seeded(save.i);ST.satFront=met&&s.num&&!s.D&&r>.9?1:0;setMode('case');cam.t=0;
 const ch=()=>options(id,met&&s.num&&r<.17);
 if(s.D){const box=el('div');fresh(el('h1',{},s.t),...paras(T(s.text)),el('p',{cls:'why'},s.why),box);let k=0;const lines=T(s.lines),next=el('button',{on:()=>add()},'Let them speak');box.after(choices([next]));
  const add=()=>{box.querySelectorAll('.say').forEach(e=>e.classList.add('old'));const[w,t]=lines[k++],who=cast.find(c=>c.n==w)||cast[0],cv=el('canvas',{'aria-hidden':'true'});drawFace(cv,who);const row=el('div',{cls:'say fade'},cv,el('div',{},el('b',{},w),rich(el('p'),t)));box.append(row);
   if(k==lines.length){next.parentNode.remove();if(s.ask)box.after(...paras(s.ask),ch());else box.after(ch())}else next.textContent=lines[k][0]+' answers';
   const y=row.offsetTop-body.offsetTop-10;body.scrollTo({top:y,behavior:OPT.anim=='off'||FAST?'auto':'smooth'})}}
 else fresh(el('h1',{},s.t),...paras(T(s.text)),...(s.vs||[]).map(quote),ch())}

function options(id,lean){const s=CASES[id],o=T(s.opts),bad=lean?F(seeded(save.i+50)*(o.length-1)):-1;
 const b=o.map((q,i)=>{const w=el('div',{cls:'wrap'+(i==bad?' lean':'')},el('button',{on:()=>rule(id,i)},T(q[0])));if(i==bad){const c=el('canvas',{width:44,height:48,'aria-hidden':'true'}),x=c.getContext('2d');x.drawImage(human({...SAT,...(SCENES[s.sec].satan||{}),sit:1,arm:'lap',front:1}),10,14,44,48,0,0,44,48);w.append(c)}return w});
 if(s.mir&&save.mir>0)b.push(el('button',{cls:'mir',on:()=>rule(id,-2)},`Work a miracle (${save.mir} left)`));
 if(s.quiet)b.push(el('button',{cls:'quiet',disabled:save.sil<1,on:()=>rule(id,-1)},save.sil>0?`Keep silent (${save.sil} ${save.sil==1?'silence':'silences'} left)`:'You have no silences left'));
 return choices(b)}

function rule(id,p){const s=CASES[id];save.picks[id]=p;save.at='after';if(p==-1)save.sil--;if(p==-2){save.mir--;save.miracles.push(id);plant(id)}keep();
 ST.up=TUNE.lookUp*(p==-1?1.4:1);ST.upKind=p==-1?'silence':p==-2?'miracle':'rule';ST.satFront=0;setMode('look');setTimeout(()=>{if(ST.mode=='look')setMode('case')},4200);reaction(id,p)}
// a miracle comes back later, as someone who did not get one
function plant(id){const e='e-'+id;if(!CASES[e])X(e,{sec:'',echo:1,t:'Someone in like trouble',...PLEA,text:()=>CASES[id].mir[1].split('\n')});
 const from=save.i+(save.mode=='full'?7:5);let j=save.steps.findIndex((x,i)=>i>=from&&CASES[x].num&&i>0&&CASES[save.steps[i-1]].num);if(j<0)j=save.steps.indexOf('vatican');if(j<=save.i)j=save.i+1;save.steps.splice(j,0,e);revive()}
const PLEA={cast:[{c:'#6a5f58',c2:'#453c38',arm:'down',nod:1}],
 opts:[['I heard you. I have no reason that I can give you.','“Thank you,” they say, after a while. “Everyone else had one.”','QLP','m1'],
  ['It was not a reward for them. It is not a punishment for you.','They think about it. “Then what is it?” they ask, and wait a moment, and go.','RCAB','s1 g1'],
  ['I was here with you, all of it, to the end.','They nod slowly. “I thought someone was,” they say. “I wished you had been somewhere else, doing something.”','EMNUP','m1 w1']],
 quiet:'They wait for as long as seems polite.'};
// echoes are made as they are needed; after loading a save, make them again, and give each the section it lands in
function revive(){save.steps.forEach((x,i)=>{if(x.startsWith('e-')){const id=x.slice(2);X(x,{echo:1,t:'Someone in like trouble',...PLEA,text:()=>CASES[id].mir[1].split('\n'),sec:CASES[save.steps[i+1]]?.sec||CASES[save.steps[i-1]].sec})}})}

function reaction(id,p){const s=CASES[id],o=T(s.opts)||[];const t=p==-1?T(s.quiet):p==-2?s.mir[0]:T(o[p][1]);
 const next=el('button',{on:()=>{save.i++;save.at='ask';keep();run()}},save.i+1>=save.steps.length?'Go on':'Go on');
 if(!ST.cast&&s.cast){ST.cast=T(s.cast);ST.castT=9;setMode('case')}
 const extra=T(s.then);
 fresh(el('h1',{},p==-1?'You say nothing':p==-2?'A miracle':'It is spoken'),p>=0?el('p',{cls:'old'},T(o[p][0])):null,...paras(t).map(x=>(x.className='fade',x)),...(extra?paras(extra):[]),...(s.va||[]).map(quote),choices([next]))}

let pt=0;
function satanSpeaks(id){const s=CASES[id],lines=T(s.say);game.classList.add('satan');ST.speak=1;setMode('speak');let k=0;
 const cv=el('canvas',{role:'img','aria-label':'Satan: a handsome, tired man with gold eyes and a slight smile'}),box=el('div');clearInterval(pt);const dr=()=>{if(!cv.isConnected){clearInterval(pt);return}drawPortrait(cv,s.sec,OPT.anim=='off'?1:performance.now()/1000,s.mood||'')};
 fresh(el('div',{cls:'devil'},cv,el('h1',{},'Satan')),box);dr();pt=setInterval(dr,90);
 const prop=s.prop&&T(s.prop);if(prop){const c=el('canvas',{cls:'prop',role:'img','aria-label':prop.alt});box.before(c);if(prop.dice){const t0=performance.now(),d=()=>{const q=(performance.now()-t0)/1000;drawDice(c,OPT.anim=='off'?3:q,...prop.dice);if(q<1.4&&c.isConnected&&OPT.anim!='off')requestAnimationFrame(d)};d()}else drawChess(c,prop.chess)}
 const end=()=>{clearInterval(pt);ST.speak=0;save.i++;save.at='ask';keep();run()};
 const btn=el('button',{on:()=>add()},'Listen'),ch=choices([btn]);box.after(ch);
 const add=()=>{box.querySelectorAll('p').forEach(e=>e.classList.add('old'));const p=rich(el('p',{cls:'fade'}),lines[k++]);box.append(p);if(k>=lines.length){if(s.opts){ch.replaceWith(choices([...T(s.opts).map((o,i)=>el('button',{on:()=>{save.picks[id]=i;save.at='ask';keep();box.querySelectorAll('p').forEach(e=>e.classList.add('old'));box.append(...paras(T(o[1])).map(x=>(x.className='fade',x)));document.getElementById('choices').replaceWith(choices([el('button',{on:end},'Go on')]));p2()}},o[0]))]))}else{btn.textContent=s.bye||'Go on';btn.onclick=end}}else btn.textContent='Listen';if(k>1)p2()};
 const p2=()=>body.scrollTo({top:body.scrollHeight,behavior:OPT.anim=='off'||FAST?'auto':'smooth'});add()}

function endGame(){keep();ENDING.start()}

// ---- home, new game, options ----
const home=$('home');
const radios=(name,legend,list,val,on)=>el('fieldset',{},el('legend',{},legend),el('div',{cls:'opts'},list.map(([v,t,d])=>el('label',{},el('input',{type:'radio',name,id:name+'-'+v,value:v,checked:String(v)==String(val),onchange:e=>on(e.target.value)}),t,d&&el('small',{},d)))));
function goHome(){clearInterval(pt);save=store.get('save');if(save&&!valid(save))save=null;if(save)revive();$('finale').hidden=true;game.hidden=true;home.hidden=false;SOUND.ctx?.suspend();
 const where=!save?'Nothing saved yet':save.done?'See your results again':save.i>=save.steps.length?'The end':`${SECS[CASES[save.steps[save.i]].sec].place}, case ${Math.max(1,numAt(save.i))} of ${total()}`;
 home.replaceChildren(...(store.get('done')?[shadow()]:[]),el('main',{},el('h1',{},'Thy Will Be Done'),el('div',{cls:'menu'},el('button',{on:newGame},'New game'),el('button',{disabled:!save,on:()=>resume()},'Continue',el('small',{},where)),el('button',{on:openOptions},'Options')),COLLECT?el('p',{cls:'data'},'Answers are collected without names and read by the maker of this game, to help improve it.'):null))}
const valid=s=>s.v==1&&Array.isArray(s.steps)&&s.steps.every(x=>CASES[x]||x.startsWith('e-'));
function shadow(){const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.id='shadow';s.setAttribute('viewBox','-50 -52 100 100');s.setAttribute('aria-hidden','true');s.innerHTML='<path d="M0-30a5 7 0 0 1 0 14a5 7 0 0 1 0-14M-6-15H6L12 40H-12ZM5-14L15-28L38-42L33-22L44-10L30-12L32 4L20 0L16 16L6 8ZM-5-14L-15-28L-38-42L-33-22L-44-10L-30-12L-32 4L-20 0L-16 16L-6 8Z"/>';return s}
function resume(){if(OPT.sound)soundOn(1);ST.key='';if(save.done||save.i>=save.steps.length)return ENDING.start(save.done?'results':'');run()}
function newGame(){let mode='short',trad='';const old=store.get('save');
 home.replaceChildren(el('main',{},el('h2',{},'Before you begin'),
  radios('mode','How long?',[['short','Short'],['full','Long']],mode,v=>mode=v),
  radios('ntr','Which Bible?',[['kjv','King James'],['web','World English','Modern wording']],OPT.tr,v=>{OPT.tr=v;store.set('opt',OPT)}),
  el('fieldset',{},el('legend',{},'What tradition are you from? (optional)'),el('select',{id:'trad','aria-label':'What tradition are you from?',onchange:e=>trad=e.target.value},el('option',{value:''},'I would rather not say'),Object.entries(TRAD).map(([k,v])=>el('option',{value:k},v)),el('option',{value:'O'},'Another tradition, or none'))),
  old&&!old.done?el('p',{},'Beginning a new game replaces the one you have saved.'):null,
  el('div',{cls:'row'},el('button',{cls:'go',on:()=>begin(mode,trad)},'Begin'),el('button',{on:goHome},'Back'))));home.scrollTop=0}
function begin(mode,trad,seed){const steps=(mode=='full'?FULL:SHORT).filter(x=>CASES[x]);save={v:1,mode,trad,steps,i:0,at:'ask',picks:{},sil:mode=='full'?5:3,mir:2,miracles:[],rare:[],seed:seed??F(Math.random()*9999)};keep();if(OPT.sound)soundOn(1);ST.key='';run()}
function applyOpt(){document.documentElement.style.setProperty('--size',OPT.size+'px');anim=OPT.anim;dirty=1}
function openOptions(){const d=$('options'),set=(k,f)=>v=>{OPT[k]=f?f(v):v;store.set('opt',OPT);applyOpt();if(k=='sound')soundOn(OPT.sound)};
 d.replaceChildren(el('h2',{id:'opth'},'Options'),
  radios('o-snd','Sound',[[0,'Off'],[1,'On']],OPT.sound,set('sound',Number)),radios('o-size','Text size',[[16,'Small'],[18,'Medium'],[21,'Large'],[25,'Largest']],OPT.size,set('size',Number)),
  radios('o-tr','Bible version',[['kjv','King James'],['web','World English']],OPT.tr,set('tr')),radios('o-an','Animation',[['full','Full'],['gentle','Gentle'],['off','Still pictures']],OPT.anim,set('anim')),
  el('div',{cls:'row'},el('button',{cls:'go',on:()=>d.close()},'Done'),!game.hidden?el('button',{on:()=>{d.close();soundOn(0);black(goHome)}},'Save and leave'):null));d.showModal()}
$('opt').onclick=openOptions;
document.fonts?.ready.then(()=>dirty=1);
applyOpt();startEngine($('view'));
function boot(){const hot=window.claude?.hot;hot?.snapshot?.(()=>({save:save&&!game.hidden?1:0}));const start=d=>{goHome();if(d?.save&&save&&!save.done)resume()};hot?.ready?hot.ready(start):start(hot?.data)}
