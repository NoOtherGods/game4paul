// Rome in the rain. The approved scene, from mockup/rome.html, fitted to the shared engine.
{
const LOOP=92,wins=[],puddles=[[106,132,31,9],[214,135,30,6],[330,133,34,7],[396,133,25,8]];
let t=0,A=0,rare=false,ON=46,fl=0,fz=false,L=0,sx=0,list=[],hero=null,near=0,lo=248,all=1;
const FL=284,ceil=x=>{const c=x<158?87:229;return 198-24*Math.sqrt(Math.max(0,1-((x-c)/72)**2))};
const stepX=i=>428-i*5.6,stepY=i=>152+i*6;
// ---- who is where, at time t ----
const lead=t=>t<14?-90:t<23?-20+(t-14)*30:t<33?250:250+(t-33)*30,march=t=>(t>14&&t<23)||t>33;
const satan=t=>t<9?385:t<14?385+(t-9)*26:t<23?lead(t)-147:t<34?103:t<43.4?103+(t-34)*30:385;
const lamps=[{x:158,y:200,r:88},{x:233,y:215,r:52},{x:265,y:235,r:52},{x:172,y:259,r:66},{x:36,y:240,r:58},{x:97,y:281,r:56}];
const lampOn=(i,t)=>t<24||t>90?1:t<ON?1-span(t,24+i*.35,24.4+i*.35):span(t,ON+i*.5,ON+1+i*.5);
const frozen=t=>t>25&&t<ON-1,bolt=t=>[7.9,29.6,68].reduce((a,b)=>{const d=t-b;return Math.max(a,d<0?0:d<.1?1:d<.2?.25:d<.32?.9:d<1?.5*(1-(d-.32)/.68):0)},0);


const cols={a:{c:'#c9b48c',c2:'#94794f'},b:{c:'#5a7f8c',c2:'#385562'},c:{c:'#a8794a',c2:'#74502f'},d:{c:'#8a6a9c',c2:'#5c4470'},e:{c:'#7f9460',c2:'#55663d'},w:{c:'#ece2cc',c2:'#b9a98c'}};
const SOL={c:'#7a6a4a',c2:'#4f432e',armor:1,helm:'#c98f3a',cloak:'#4a5240'};
SCENES.rome={
satan:{cloak:'#1b1522'},stage:[250,138],stageGlow:'#8a7a90',stageUp:30,stageH:150,stageLight:1,
satAt:T=>[clamp(sx,40,440),121],
build(){
grad(0,0,W,110,['#232a52','#2c3563','#39406f','#4b4b7b']);
// the Colosseum in the distance
{const X=34,Yb=92;for(let x=0;x<128;x++){const h=54+F(9*Math.sin(x/128*Math.PI));R(X+x,Yb-h+(x>96?F((x-96)*.18):0),1,h,x<30?'#5b5478':x<96?'#6a5f80':'#4d4a70')}
 for(let f=0;f<4;f++){const y=Yb-14-f*14;R(X,y-2,128,1,'#8d7c94');for(let i=0;i<13;i++){const x=X+4+i*9.5+(i<3?1:0);if(f==3)R(x+1,y+3,3,4,'#262a4e');else{R(x,y+2,6,9,'#262a4e');R(x+1,y+1,4,1,'#262a4e');if(rnd(f*20+i)>.72)R(x+1,y+6,4,5,'#d98a3f')}}}}
R(0,88,200,20,'#6f5a5f');for(let i=0;i<34;i++)R(i*6,88+(i%2)*7,1,7,'#4e3f4c');R(0,87,200,1,'#a58a80');for(let y=95;y<108;y+=6)R(0,y,200,1,'#4e3f4c');

function building(x,y,w,c,hi,lo,s){R(x,y,w,108-y,c);for(let j=y;j<108;j++)for(let i=x;i<x+w;i++){const v=rnd(i*.37+j*7.1+s);if(v>.955)R(i,j,2,1,hi);else if(v<.04)R(i,j,2,1,lo)}
 for(let j=88;j<108;j+=5)for(let i=0;i<w;i+=9)if(rnd(i+j+s)>.25){const a=x+i+(j%2)*4;R(a,j,Math.min(8,x+w-a),4,'#9a5a44');R(a,j,Math.min(8,x+w-a),1,'#bd7c5c')}
 R(x-4,y-5,w+8,5,'#8c4a3a');for(let i=x-4;i<x+w+4;i+=5){R(i,y-9,4,9,'#b0644a');R(i,y-9,1,9,'#d18a63');R(i+4,y-9,1,9,'#5e2f30');ell(i+1.5,y,1.5,1,'#d18a63')}
 R(x,y,w,2,lo);R(x+w-1,y,1,108-y,lo)}
building(-6,20,42,'#a88672','#c9a68a','#735565',3);building(172,26,120,'#b59a7c','#d6bb98','#7d6468',9);building(298,10,190,'#9c7a72','#c09a88','#69505f',21);
const win=(x,y,lit)=>{wins.push([x,y,lit]);R(x-2,y-2,16,19,'#5e4a52');R(x-3,y+16,18,3,'#d1b596')};
[[10,38,1],[12,64,0],[184,44,0],[208,44,1],[234,44,1],[264,44,0],[312,28,1],[340,28,0],[368,28,1],[398,28,0],[440,28,1],[320,58,0],[352,58,1]].forEach(a=>win(...a));
// balcony, shop, painted sign, hidden door
R(388,70,74,3,'#6b4636');for(let i=390;i<462;i+=6)R(i,60,2,10,'#8a5a40');R(388,59,74,2,'#a8714d');
R(182,76,52,32,'#2c2032');R(180,72,56,4,'#6b4636');for(let i=0;i<7;i++)poly([[180+i*8,72],[188+i*8,72],[186+i*8.4,82],[177+i*8.4,82]],i%2?'#c9b48c':'#4f7a72');R(184,94,48,4,'#8a5a40');R(184,98,48,10,'#6b4636');[190,199,208,219].forEach((x,i)=>{ell(x,90,3,4,i%2?'#b8653f':'#8f7a5a');R(x-1,85,3,2,'#5e3a30')});
R(252,78,24,30,'#3a2834');ell(264,78,12,9,'#3a2834');for(let i=253;i<276;i+=5)R(i,74,1,34,'#5b3d3a');
word('SPQR',310,86,2,'#6e3f3c');
R(416,74,28,34,'#d1b596');R(419,77,22,31,'#1a1220');
// wet basalt paving
grad(0,108,W,34,['#4d4c68','#5a5876','#474664']);
for(let j=0;j<6;j++){const y=108+[0,3,8,14,21,29][j],h=[3,5,6,7,8,6][j];for(let x=-10+rnd(j)*10;x<W;){const w=14+rnd(x+j*31)*14;R(x,y,w-1,1,'#7d7c9e');R(x,y+h-1,w,1,'#2b2a42');R(x+w-1,y,1,h,'#2b2a42');if(rnd(x*3+j)>.6)R(x+3,y+2,w*.4,1,'#9493b4');x+=w}}
R(0,142,W,2,'#a39aa8');R(0,144,W,6,'#6b6478');for(let x=0;x<W;x+=23)R(x,143,1,7,'#35314a');
// earth in cross-section
for(let y=150;y<H;y++)for(let x=0;x<W;x++){const v=rnd(x*1.3+y*17.7),b=(Math.sin(x*.03+y*.09)+1)/2;R(x,y,1,1,v>.985?'#6f5145':v<.02?'#382528':tone(['#452d2e','#4f3532'],b,x,y))}
for(let i=0;i<60;i++){const x=rnd(i+40)*W,y=154+rnd(i+90)*140;ell(x,y,2+rnd(i)*4,1+rnd(i+5)*2,'#75594f');R(x-1,y-2,3,1,'#a08170')}
ell(350,170,5,7,'#a35a3c');R(348,161,5,4,'#a35a3c');R(346,170,1,5,'#d08a5c');
// the hidden chapel and stairs

for(let x=16;x<302;x++){const y0=F(ceil(x));for(let y=y0;y<FL;y++){const v=rnd(x*.71+y*13.3);R(x,y,1,1,y<y0+3?'#5c3f38':v>.96?'#d9a878':v<.045?'#8a5c48':'#b5835f')}}
for(let y=206;y<FL;y+=13)for(let x=18+(y%2)*11;x<300;x+=26)if(rnd(x+y)>.3)R(x,y,15,1,'#96674f');
R(16,FL-4,286,4,'#8a5c48');R(0,FL,W,3,'#caa07c');for(let x=0;x<W;x+=17){R(x,FL,1,5,'#5c3f38')}R(0,FL+3,W,3,'#75503f');

for(let i=0;i<=22;i++){const x=F(stepX(i)),y=stepY(i);R(x-6,Math.max(150,y-52),18,y-Math.max(150,y-52),'#6e534a')}
for(let i=0;i<=22;i++){const x=F(stepX(i)),y=stepY(i);R(x-6,y,6.6,H-y>8?8:4,'#a88268');R(x-6,y,7,1,'#e0b78f');R(x-6,y+1,1,6,'#6b4a40')}
R(296,236,12,48,'#5e4640');
[[222,206],[222,226],[254,206],[254,226]].forEach(([x,y])=>{R(x-2,y-1,27,13,'#8a5c48');R(x,y,23,10,'#3a2630');R(x,y+9,23,1,'#d9a878')});
// wall paintings
const paint='#8a3f33';ell(134,220,13,13,'#e0bd8e');ell(134,220,11,11,'#c9a06f');
R(131,214,5,12,'#6f5a3a');ell(133,211,2,2,'#7a4a34');R(126,212,16,3,'#f0e2c0');R(125,214,2,4,'#7a4a34');R(141,214,2,4,'#7a4a34');R(130,226,2,5,'#7a4a34');R(135,226,2,5,'#7a4a34');
word('ROME',170,206,2,paint);word('ABOUT AD 250',162,220,1,paint);
R(156,186,4,1,'#3a2630');
// pool
R(28,276,60,18,'#75503f');R(26,274,64,3,'#e0b78f');

},
render(T,a,Z){rare=Z.rare!=null;ON=rare?61:46;t=rare?40.5+Z.rare:mod(T,LOOP);A=a;fl=bolt(t);fz=frozen(t);L=lead(t);sx=satan(t);const bg=SCENES.rome.bg;
 // racing clouds
 for(let i=0;i<9;i++){const x=(i*71+t*W/LOOP*(1+i%3))%(W+120)-110,y=2+i*7%34;g.save();g.beginPath();g.rect(0,0,W,87);g.clip();[[0,0,70],[9,3,84],[-6,6,60]].forEach(([a,b,w],n)=>{for(let q=0;q<w;q++)if((q+n+i)&1||n==1)if((x+a+q<172||x+a+q>292||y<15)&&y+b<30)R(x+a+q,y+b,1,2,fl>.3?'#c3c8ea':n?'#3c4270':'#5a5f8f')});g.restore()}
 g.drawImage(bg,298,0,182,60,298,0,182,60);g.drawImage(bg,0,8,38,60,0,8,38,60);
 // windows, with shutters that close as the patrol comes
 wins.forEach(([x,y,lit],i)=>{const sh=lit?span(t,14+x/60,14.6+x/60)-span(t,48+i*.4,49+i*.4):1;R(x,y,12,16,lit?'#ffbe5c':'#241d30');if(lit){R(x+5,y,1,16,'#a8643f');if(sh<.5&&i%2){const p=x+2+((Math.sin(t*TAU/23+i)+1)*3);R(p,y+6,5,10,'#8a4a34');ell(p+2,y+5,2,2,'#8a4a34')}}const s=F(6*Math.max(sh,.15));R(x,y,s,16,'#6f7f6a');R(x+12-s,y,s,16,'#6f7f6a');for(let j=2;j<16;j+=3){R(x,y+j,s,1,'#4b5a4d');R(x+12-s,y+j,s,1,'#4b5a4d')}});
 // washing left out in the rain
 seg(292,50,300,50,1,'#2c2032');for(let i=0;i<4;i++){const s=F(Math.sin(t*TAU/2+i)*1.5);R(326+i*14,50,10,1,'#d8ccb0')}
 // the bucket woman
 if(t>4.6&&t<9.6){const up=span(t,4.6,5.2)-span(t,9,9.6);g.save();g.beginPath();g.rect(208,30,12,30);g.clip();put({...cols.d,veil:'#e6d7b0',arm:'fwd'},213,96-up*4,-1);g.restore();if(t>5.4&&t<8.6){R(203,54,6,5,'#8a5a40');R(203,54,6,1,'#c08a5c')}}
 if(t>5.8&&t<6.7)for(let i=0;i<22;i++){const a=(t-5.8)/.9;R(203-a*5+(rnd(i)-.5)*7,57+a*a*30+rnd(i+30)*9*a,1+i%2,3,'#8fc3e6')}
 // the door
 const door=rare?span(t,44.6,45.2)-span(t,46.2,46.9):0;
 R(419,77,22,31,'#1a1220');R(419,77,F(22*(1-door*.8)),31,'#6b4636');for(let i=0;i<4;i++)R(420+i*5*(1-door*.8),77,1,31,'#472c28');
 // stormy lamp by the door
 R(449,78,1,6,'#3a2834');R(446,84,7,5,'#a8713f');
 // puddles and reflections
 
 puddles.forEach(([x,y,a,b],n)=>{ell(x,y,a,b,'#3a4272');ell(x+2,y+1,a-4,b-2,'#303763');R(x-a*.5,y-b+1,a,1,'#8088b8')});
 const mirror=(o,x,y,d)=>{puddles.forEach(([a,b,c,e])=>{if(Math.abs(x-a)>c+14)return;g.save();g.beginPath();g.ellipse(a,b,c,e,0,0,TAU);g.clip();g.globalAlpha=.75;g.translate(F(x)+Math.round(Math.sin(t*5)*.6),y+1);g.scale(d,-.36);g.drawImage(human(o),-32,-64);g.restore()})};
 // drunk
 list=[];if(t<14.2){const x=t<6.3?330-t*20:t<9.2?204:204-(t-9.2)*47,s=t<6.3?Math.sin(t*2.2)*3:0;list.push([{...cols.e,short:1,beard:1,skin:'#e08a6c',...(t>6.3&&t<9.2?{arm:t>7&&F(t*6)%2?'fist':'up',nod:-1}:{w:w8(t,t<6?6:14),arm:'fwd'})},x+s,125,-1]);
  if(t<6)for(let i=0;i<3;i++){const a=(t*.6+i/3)%1;R(x-8-a*10,82-a*16,2,2,'#ffe6a0');R(x-7-a*10,78-a*16,1,5,'#ffe6a0')}}
 // the patrol. The last man is the one who slips away.
 for(let i=0;i<6;i++){let x=L-i*20;const last=i==5;if(rare&&last&&t>41.5&&t<86.5)continue;if(x<-30||x>W+30)continue;const mvg=march(t),o={...SOL};if(i%2==0){o.arm='torch'}else o.arm='down';if(mvg)o.w=w8(t+(i&1)*.05);if(!mvg&&i==0){o.look=t>26&&t<28.5?-2:0;o.helm='#e8c25a'}
  list.push([o,x,i%2?123:119,!mvg&&i==0&&t>26&&t<28.5?-1:1,i%2==0])}
 hero=null;
 if(rare&&t>41.5&&t<86.5){const O={...SOL};let x,y=123,d=1;
  if(t<44.6){x=406;d=t<42.6?-1:t<43.5?1:-1;O.arm='down'}
  else if(t<46){x=406+lin(t,44.6,45.7)*24;y=123-lin(t,44.8,45.7)*13;O.w=w8(t);if(t>45.7)x=null}
  else if(t<54.4){const p=lin(t,46.4,54.2)*22;x=stepX(Math.floor(p))-1;y=stepY(Math.floor(p));d=-1;O.w=w8(t,6)}
  else if(t<73.5){x=305-lin(t,54.4,56.2)*33;y=FL;d=-1;if(t<56.2)O.w=w8(t,6);else if(t<57.4)O.arm='head';else{O.helm=0;O.hair='#6b4028';if(t>58.4&&t<72.6){O.kneel=1;O.arm='pray';O.shut=1;O.nod=2}else O.arm='down'}}
  else if(t<82){const q=lin(t,73.5,75),p=22-lin(t,75,81.8)*22;x=t<75?272+q*33:stepX(p);y=t<75?FL:stepY(Math.floor(p));d=1;O.w=w8(t,8)}
  else if(t<83){x=430;y=110;O.arm='down'}else{x=430+(t-83)*24;y=122;O.w=w8(t,13)}
  if(x!=null)hero=[O,x,y,d,0];if(hero&&y<140)list.push(hero)}
 // Satan's shadow falls toward the light, and it has wings
 const S={...SAT,cloak:'#1b1522'},walking=t>14&&(t<23||(t>34&&t<43.4)||t>86),faces=(t>30.6&&t<33.4)||(t>47&&t<60)||(t>84&&t<85.6);if(walking)S.w=w8(t,7);if(faces&&!walking)S.front=1;
 list.forEach(([o,x,y,d])=>mirror(o,x,y,d));
 if(sx>-30&&sx<W+30){puddles.forEach(()=>0);mirror({...SAT,front:1},sx,121,1)}
 list.sort((a,b)=>a[2]-b[2]).forEach(([o,x,y,d])=>{for(let i=-10;i<11;i++)if((i+F(x))&1)R(x+i-(d*4),y,1,1,'#22203a');put(o,x,y,d);if(o.armor&&o.arm!='torch'&&o.arm!='head'&&!o.kneel&&y<130){R(x+d*9,y-54,1,54,'#8a5a40');R(x+d*9-1,y-59,3,6,'#c9d2e0')}if(o.armor&&o.arm=='torch'){seg(x+d*13,y-28,x+d*14,y-40,2,'#6b4636');R(x+d*14-2,y-42,5,3,'#8a5a40')}});
 if(sx>-30)devil(sx,121,{...S,to:1,wall:[0,0,W,109]});
 // cat after rats in the gutter
 const run=t<20?-1:t>62&&t<78?(t-62)/16:-1;if(run>0){const x=run*560-40;[0,1,2].forEach(i=>{const a=x+42+i*13,b=F(t*14+i)&1;ell(a,138,3,2,'#7a6a78');R(a+3,138,2,1,'#c9a0a0');seg(a-3,138,a-8,137+b,1,'#9a7a88')});const b=F(t*12)%2;ell(x,134-b,7,3,'#d08a3f');ell(x+8,131-b,3,3,'#d08a3f');R(x+6,127-b,1,2,'#d08a3f');R(x+9,127-b,1,2,'#d08a3f');R(x+10,131-b,1,1,'#1a1220');seg(x-6,133-b,x-13,127+b*2,2,'#d08a3f');[[-5,b],[-2,1-b],[3,b],[5,1-b]].forEach(([a,c])=>R(x+a+(c?1:-1),136,2,4-c,'#a8642c'))}

 // ---- the chapel ----
 const look=rare&&t>54.4&&t<61,wave=(p,o=0)=>Math.sin(t*TAU/p+o);
 // baptism
 g.save();g.beginPath();g.rect(20,180,76,96);g.clip();
 const bp=t<24?t%12:t>64?(t-64)%14:3.6,dip=span(bp,2,3.6)-span(bp,4.6,5.4),up=bp>5&&bp<9;
 put({...cols.w,c:'#d8ccb0',beard:1,hair:'#d8d0c8',arm:fz?'cover':bp>9?'up':'fwd',nod:fz?1:0},44,298,1);
 put({...cols.w,hair:'#2c1c1a',skin:'#a8683f',arm:up?'up':'pray',arm2:up?'up':undefined,shut:!up,nod:fz?-1:0},68,298+dip*(fz?17:28),-1);g.restore();
 R(28,277,60,9,'#2f6f8f');for(let i=0;i<7;i++){const x=30+(i*17+t*W/LOOP)%54;R(x,278+i%4*2,5,1,'#7cc4dc')}if(!fz&&(Math.abs(bp-3)<1||Math.abs(bp-5)<.7))for(let i=0;i<16;i++){const a=(t*2.2+i*.13)%1;R(68+(rnd(i)-.5)*30*(.4+a),276-Math.sin(a*Math.PI)*(5+rnd(i+4)*13),1,2,'#bfe8f4')}
 R(26,286,64,3,'#e0b78f');
 // the fish being painted, stroke by stroke
 const fish=t<24?t/24*.35+.45:t<62?.8:t<84?.8+(t-62)/110:1-lin(t,86,91)*.8;for(let i=0;i<fish*52;i++){const u=i/52,v=u<.5?u*2:2-u*2,x=84+v*24,y=221+(u<.5?-1:1)*Math.sin(v*Math.PI*.86)*6;R(x,y,2,2,'#8a3f33')}if(fish>.9)R(90,219,2,2,'#8a3f33');
 R(103,272,18,3,'#8a5a40');R(105,275,2,9,'#6b4636');R(117,275,2,9,'#6b4636');
 put({...cols.d,veil:'#a9c8c0',arm:fz?'pray':[41,16+F(wave(1.5)*2)],look:look?0:0},112,272,look?1:-1);
 if(!fz){R(97,232+F(wave(1.5)*2),4,1,'#e8c98c')}
 // table
 const pass=(t%9)/9*4,who=Math.floor(pass),seats=[[138,1],[157,1],[190,-1],[209,-1]],on=fz?-1:who;
 const drip=(t%5)/5,wet=!fz&&t%5>4.1;
 put({...cols.b,sit:1,beard:1,arm:wet?'head':on==0?'fwd':fz?'pray':'lap',nod:wet?-2:fz?1:0},138,FL,1);
 put({...cols.e,sit:1,veil:'#e0d0a8',arm:on==1?'fwd':'pray',nod:on==1?0:1,shut:on!=1&&!fz},157,FL-5,look?1:1);
 put({...cols.c,sit:1,bald:1,hair:'#d8d0c8',arm:on==2?'fwd':fz?'pray':'lap',nod:fz?1:0},190,FL-5,look?1:-1);
 R(147,263,56,4,'#a8713f');R(147,263,56,1,'#e0b07a');R(151,267,3,17,'#6b4636');R(196,267,3,17,'#6b4636');
 R(160,258,7,5,'#b8653f');R(161,257,5,1,'#e08a5c');ell(184,262,6,1,'#d9c49a');
 if(!fz){const a=seats[who%4],b=seats[(who+1)%4],k=ez((pass%1-.55)/.45),x=a[0]+a[1]*12+(b[0]+b[1]*12-a[0]-a[1]*12)*k,y=257-Math.sin(k*Math.PI)*7;ell(x,y,5,2,'#c98a4a');R(x-3,y-2,6,1,'#f0c080')}
 put({...cols.a,sit:1,veil:'#8a5a6a',baby:1,arm:'fwd',nod:fz?2:F(wave(3)),look:F(wave(3))},209,FL+(fz?0:0),look?1:-1);
 // child rolling a ball, and hushed
 put({...cols.b,k:.62,sit:1,arm:fz?'shush':'fwd',c:'#c98a4a',c2:'#8a5a2c'},174,FL+5,fz?1:wave(6)>0?1:-1);if(!fz)ell(174+wave(6)*15,FL+3,2,2,'#7cc4dc');
 // old man, asleep through everything
 put({...cols.w,c:'#8d8478',c2:'#625a52',sit:1,beard:1,hair:'#e6e0da',shut:!(t>57&&t<59),nod:t>57&&t<59?-1:2+F((wave(4)+1)*.6),arm:'lap'},232,FL,1);
 if(!(t>56.5&&t<60))for(let i=0;i<3;i++){const a=(t*.35+i/3)%1,x=226-a*9,y=244-a*22;R(x,y,3,1,'#cfd6f0');R(x+1,y+1,1,1,'#cfd6f0');R(x,y+2,3,1,'#cfd6f0')}
 // lookout, who gives the soldier the bread
 near=rare?span(t,61,63):0;lo=248-(rare?span(t,54.6,55.4)*6:0)+near*9;const moving=rare&&t>61&&t<63;
 const lk={...cols.c,c:'#4f8a7a',c2:'#2f5a50',veil:'#e8d8b0'};if(moving)lk.w=w8(t,6);lk.arm=t>23.4&&t<26?'up':fz?(look?'fwd':'shush'):near>.9?'fwd':'torch';put(lk,lo,FL,1);
 if(near>.5){ell(lo+13,FL-21,4,2,'#c98a4a');R(lo+11,FL-23,4,1,'#f0c080')}
 if(hero&&hero[2]>140){g.save();g.beginPath();g.rect(0,150,W,150);g.clip();put(hero[0],hero[1],hero[2],hero[3]);g.restore();if(t>57.4&&t<73.4){ell(286,FL-3,5,4,'#9aa3b5');for(let i=0;i<5;i++)R(282+i*2,FL-10+Math.abs(i-2),2,3,'#c98f3a')}}
 // drip bowls
 [[96,FL],[217,FL],[290,FL]].forEach(([x,y],i)=>{ell(x,y-2,5,2,'#a35a3c');R(x-5,y-4,11,1,'#7cc4dc')});},
light(T,a,Z){
 // ---- lighting ----
 lx.globalCompositeOperation='source-over';lx.fillStyle=fl>.05?`rgb(${70+185*fl|0},${80+175*fl|0},${130+125*fl|0})`:'#58639c';lx.fillRect(0,0,W,150);
 all=lamps.reduce((a,_,i)=>a+lampOn(i,t),0)/6;lx.fillStyle=`rgb(${66+all*24|0},${64+all*8|0},${104-all*20|0})`;lx.fillRect(0,150,W,150);
 lx.globalCompositeOperation='lighter';const fk=i=>.86+rnd(Math.floor(A*10)+i*7)*.14;
 lx.save();lx.beginPath();lx.rect(0,0,W,150);lx.clip();
 list.forEach(([o,x,y,d,tr])=>{if(tr)shine(x+14*d,y-42,72,'#ffa850',.92*fk(x|0))});shine(449,87,74,'#ff9c48',.9*fk(3));wins.forEach(([x,y,l],i)=>{if(l&&!(t>15&&t<48))shine(x+6,y+8,28,'#d98a40',.6)});lx.restore();
 lx.save();lx.beginPath();lx.rect(0,150,W,150);lx.clip();lamps.forEach((l,i)=>shine(l.x,l.y,l.r,'#ffb866',lampOn(i,t)*fk(i+20)*.95));
 if(!fz)shine(lo+13,FL-32,50,'#ffb060',.8*fk(31)*(1-near));if(t>57&&t<74)shine(268,FL-24,60,'#ffd9a0',.75*(span(t,57,60)-span(t,72,74)));
 if(hero&&hero[2]>140&&t<57)shine(hero[1]-6,hero[2]-22,84,'#a9b4e8',1);shine(424,160,54,'#7484c4',.8);if(fl>.05)shine(410,170,88,'#cfd8ff',fl);lx.restore();

},
after(T,a,Z){
 // ---- things that shine, fall, and drip ----
 if(sx>-30&&sx<W+20&&!Z.satFront&&!Z.speak){
  puddles.forEach(([a,b,cc,e])=>{if(Math.abs(sx-a)<cc){g.save();g.beginPath();g.ellipse(a,b,cc,e,0,0,TAU);g.clip();g.globalAlpha=.7;g.translate(F(sx)+Math.round(Math.sin(t*5)*.6),122);g.scale(1,-.36);g.drawImage(human({...SAT,front:1}),-32,-64);g.restore();R(sx-1,136,2,1,'#ffe25a');R(sx+4,136,2,1,'#ffe25a')}})}
 list.forEach(([o,x,y,d,tr],i)=>{if(tr){flame(x+14*d,y-42,6,t,i);for(let j=0;j<3;j++){const a=(t*.9+j/3+i*.2)%1;g.globalAlpha=.5*(1-a);ell(x+14*d-a*9,y-54-a*16,2+a*3,1+a*2,'#aeb4d6')}g.globalAlpha=1;for(let j=0;j<7;j++)R(x+14*d-3+rnd(j+F(t*8))*7,y+3+j*2,3,1,j%2?'#ff9a3c':'#ffcf6a')}});
 flame(449,84,3,t,9);for(let j=0;j<6;j++)R(446+rnd(j+F(t*7))*7,112+j*4,3,1,'#c9803c');
 // rain: three depths, bouncing off everyone but one
 const dry=(x,y)=>Math.abs(x-sx)<11&&y>66&&y<124;
 for(let i=0;i<250;i++){const z=i%3,v=[2,3,4][z],per=LOOP/ (46*v),u=((A/per)+rnd(i+11))%1,n=Math.floor(A/per+rnd(i+11)),x0=(rnd(i*3+n*.61)*1.1)*(W+40),y=u*(118+z*12),x=x0-y*.22;if(dry(x,y)||dry(x,y+5))continue;const c=fl>.3?'#fff':['#7f8dc6','#94a4dc','#c0ccf4'][z];g.globalAlpha=[.22,.34,.5][z];for(let k=0;k<6+z*3;k++)R(Math.floor(x)-(k*.22+(x%1)<1?0:1),y+k,1,1,c)}g.globalAlpha=1;
 for(let i=0;i<70;i++){const p=(A*2.6+rnd(i))%1,n=Math.floor(A*2.6+rnd(i)),x=rnd(i*5+n*1.7)*W,y=111+rnd(i*7+n)*29;if(dry(x,y))continue;const h=p*3;at(.5,()=>{R(x-h,y-2+p*2,1,1,'#a4b2e4');R(x+h,y-2+p*2,1,1,'#a4b2e4');if(p<.4)R(x,y-2,1,2,'#b9c6f0')})}
 puddles.forEach(([a,b,c,e],k)=>{for(let i=0;i<4;i++){const p=(A*1.4+i/4+k*.1)%1,n=Math.floor(A*1.4+i/4+k*.1),x=a+(rnd(i+n*3+k)-.5)*c*1.3,y=b+(rnd(i*3+n)-.5)*e,w=1+p*6;if(Math.abs(x-sx)<15)continue;R(x-w,y,2,1,'#7f8fcc');R(x+w-1,y,2,1,'#7f8fcc');R(x-w*.5,y-1,w,1,'#8391c8');R(x-w*.5,y+1,w,1,'#8391c8')}});
 // roof water
 [[-2,20,8],[170,26,26],[296,10,38]].forEach(([x,y,n],k)=>{for(let i=0;i<n;i++){if(rnd(i+k*50)<.45)continue;const X=x+2+i*5,big=rnd(i*3+k)>.75;for(let j=0;j<(big?7:2);j++){const p=(A*1.5+j/(big?7:2)+rnd(i))%1,Y=y+p*p*(108-y);if(!dry(X,Y))R(X,Y,1,big?5:3,'#93a4dc')}}});
 // splashes on helmets
 list.forEach(([o,x,y],i)=>{for(let j=0;j<4;j++){const p=(A*3+j*.27+i*.1)%1;R(x+(j-1.5)*4*(1+p),y-52-Math.sin(p*Math.PI)*4,1,1,'#cfd9fb')}});
 // lamps below
 seg(158,176,158,196,1,'#3a2630');R(152,198,13,3,all>.1?'#8a5a40':'#3a2630');
 lamps.forEach((l,i)=>{const a=lampOn(i,t),lc=a>.1?'#b8653f':'#40282e';if(i){R(l.x-4,l.y,8,3,lc);R(l.x+3,l.y-1,3,2,lc)}if(a>.1)flame(l.x+(i?4:0),l.y,3.2*a,t,i+3);else if(t<34){const p=(t*.5+i*.2)%1;g.globalAlpha=.6*(1-p);R(l.x+Math.sin(p*6)*2,l.y-3-p*20,1,3,'#cfc6d8');g.globalAlpha=1}});
 if(!fz&&near<.5){R(lo+10,FL-30,7,3,'#b8653f');flame(lo+15,FL-30,2.8,t,17)}
 // leaks and dust
 [96,217,290,140].forEach((x,i)=>{const p=((t+i*1.3-(i==3?i*1.3:0))%(i==3?5:2.6))/(i==3?5:2.6),end=i==3?234:FL-4,y0=ceil(Math.min(x,299))+1;if(p<.5)R(x,y0,1,1+p*4,'#a9d8f0');else if(p<.8){const k=(p-.5)/.3;R(x,y0+k*k*(end-y0),1,3,'#a9d8f0')}else{const k=(p-.8)/.2;R(x-2-k*3,end-3+k*2,1,1,'#d6f0fa');R(x+2+k*3,end-3+k*2,1,1,'#d6f0fa')}});
 if((t>15&&t<24)||(t>33&&t<44))for(let i=0;i<54;i++){const s=i%6,x=lead(t)-s*20+(rnd(i)-.5)*24,p=(t*.8+rnd(i+60))%1;if(x>18&&x<300)R(x,ceil(x)+p*p*62,1,1+(i%3==0),'#e6c49a')}
 [30.6,69].forEach(b=>{if(t>b&&t<b+2.4)for(let i=0;i<90;i++){const x=20+rnd(i)*278,p=(t-b)/2.4-rnd(i+9)*.25;if(p>0)R(x,ceil(x)+p*p*100,1,2,'#d9b48c')}});
 for(let i=0;i<22;i++){const x=24+(rnd(i)*270+Math.sin(t*TAU/23+i)*9),y=205+rnd(i+3)*74+Math.sin(t*TAU/11.5+i*2)*5;if(all>.3&&(i+F(t*2))%4)R(x,y,1,1,'#ffdf9c')}
 if(fl>.55){g.globalAlpha=(fl-.5)*.5;R(0,0,W,142,'#eef1ff');g.globalAlpha=1;if(t%1>.55||t>60){let x=t<20?96:t<40?148:60,y=0;for(let i=0;i<8;i++){const nx=x+(rnd(i+F(t))-.5)*17,ny=y+6;seg(x,y,nx,ny,2,'#fff');x=nx;y=ny}}}
},
introShots:[[0,200,90,170],[2.5,190,170,240],[5,206,222,110],[9,206,222,104]],introLen:8.5,rareLen:25,
rareShots:[[0,385,84,176],[4.6,408,92,170],[6.5,398,176,190],[13.5,305,222,170],[16,262,236,140],[20.5,258,240,122],[26,256,238,118]],
shots:[[0,250,100,170],[4,205,90,176],[10,150,236,150],[20,75,232,150],[28,170,238,150],[36,240,240,140],[42,300,92,186],[50,370,90,150],[58,240,150,300],[66,250,100,170]]
};
}
