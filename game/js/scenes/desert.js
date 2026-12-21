// The desert camp, at dawn.
{
const G1=x=>124+Math.sin(x*.013+1)*11+Math.sin(x*.037)*4,G2=x=>148+Math.sin(x*.018+3.4)*10+Math.sin(x*.051+1)*3,G3=x=>174+Math.sin(x*.011+5)*6;
const stars=[...Array(90)].map((_,i)=>[rnd(i)*W,rnd(i+200)*105,rnd(i+400)]);
const cl={a:{c:'#b9a27c',c2:'#7f6a4a'},b:{c:'#4f6f86',c2:'#2f4860'},c:{c:'#a35f3a',c2:'#6e3a24'},d:{c:'#7d4f78',c2:'#52304f'},e:{c:'#d9cba8',c2:'#a08c62'},f:{c:'#5e7a4e',c2:'#3c5232'}};
const tent=(x,y,w,h,c,c2,stripe)=>{poly([[x-w/2,y],[x-w*.36,y-h*.62],[x,y-h],[x+w*.36,y-h*.6],[x+w/2,y]],c);for(let i=0;i<w*.36;i+=1){const k=i/(w*.36);if(stripe&&Math.floor(i/5)%2)seg(x+i,y-h+k*h*.38,x+i*1.38,y,1,stripe);if(rnd(i*3+x)>.6)seg(x-i,y-h+k*h*.38,x-i*1.38,y,1,c2)}
 poly([[x-w*.13,y],[x-w*.02,y-h*.72],[x+w*.12,y]],'#1d1218');seg(x,y-h-7,x,y-h,1,'#5e4030');seg(x-w*.36,y-h*.62,x-w*.62,y+3,1,'#8a6a4a');seg(x+w*.36,y-h*.6,x+w*.62,y+3,1,'#8a6a4a')};
SCENES.desert={
 satan:{c:'#2a2030',c2:'#170f1c',cloak:'#1b1420'},stage:[232,287],stageGlow:'#6e4a34',stageLight:1,t0:0,
 build(){
  grad(0,0,W,148,['#161538','#2a2354','#533468','#94496a','#d5735a','#f5a955','#ffd68a']);
  dune(G1,['#9a5a5c','#7a4656','#5e3a50'],'#f2a878',1,190);dune(G2,['#b5714e','#94564a','#744550'],'#ffc07e',2,220);
  // far ridge rocks
  [[60,1],[92,.7],[418,1.2],[450,.8]].forEach(([x,k])=>poly([[x-18*k,G1(x)+3],[x-12*k,G1(x)-14*k],[x-3*k,G1(x)-19*k],[x+7*k,G1(x)-11*k],[x+16*k,G1(x)+3]],'#6b3f52'));
  dune(G3,['#d08a56','#c07a4c','#a8683f','#9a5d3a','#875034'],'#ffd394',3);
  for(let i=0;i<60;i++){const y=184+rnd(i)*112,x=rnd(i+70)*W;R(x,y,10+rnd(i+9)*26,1,i%2?'#dfa066':'#8c5636');if(i%3==0){ell(x+20,y+2,2+rnd(i+3)*2,1+rnd(i)*1.5,'#8a5a40');R(x+18,y,3,1,'#e8b27a')}}
  // the oasis: palms and reeds
  ell(430,196,34,6,'#3f5f6e');ell(430,195,30,4,'#5f8a94');ell(424,194,14,1,'#ffd9a0');
  for(let i=0;i<26;i++){const x=398+rnd(i)*62;seg(x,200,x+rnd(i+4)*4-2,190-rnd(i+8)*6,1,i%2?'#5e7a44':'#3f5a3a')}
  tent(74,214,96,56,'#3a2a34','#241a26');tent(154,196,60,38,'#b5683f','#7e4330','#e0b070');tent(18,188,44,30,'#6a4a4a','#4a3340');
  // rugs, jars
  R(98,214,34,4,'#8a2f3c');R(100,215,30,1,'#e0a050');for(let i=0;i<8;i++)R(99+i*4,216,2,1,'#3f7a86');
  [[34,218],[42,219],[48,217]].forEach(([x,y],i)=>{ell(x,y-5,4,5,['#b8653f','#8f7a5a','#a3523a'][i]);R(x-2,y-12,4,3,'#5e3a30')});
  // well
  ell(292,232,19,7,'#6e5650');ell(292,226,19,7,'#a08878');ell(292,225,14,4,'#1c1420');for(let i=0;i<9;i++){R(274+i*4.4,228+Math.abs(Math.sin(i/9*3.14))*4,4,4,i%2?'#8d7568':'#7a645a')}
  seg(275,224,277,192,2,'#6b4630');seg(309,224,307,192,2,'#6b4630');seg(274,192,311,192,3,'#8a5a3c');
  // his rock
  poly([[330,238],[334,222],[343,215],[358,214],[368,223],[372,238]],'#6e4c4c');poly([[334,222],[343,215],[358,214],[352,220],[340,225]],'#c98a68');for(let i=0;i<14;i++)R(336+rnd(i)*32,224+rnd(i+5)*12,3,1,'#553a42');
  // a dry bush that will matter later
  for(let i=0;i<22;i++){const a=-Math.PI*(.08+.84*i/21);seg(62,268,62+Math.cos(a)*(13+rnd(i)*9),268+Math.sin(a)*(15+rnd(i+3)*9),1,i%3?'#6b4a34':'#8a6a44')}
  [[20,290,7],[418,286,9],[455,262,5],[380,294,5]].forEach(([x,y,r])=>{ell(x,y,r,r*.6,'#7a5244');R(x-r*.5,y-r*.6,r,1,'#e8b27a')});
 },
 satAt:()=>[351,216],
 render(t,a,S){
  const r=S.rare,storm=r==null?0:span(r,.5,4)-span(r,10.5,13),duck=storm>.55;
  // caravan along the far ridge
  for(let i=0;i<7;i++){const x=W+40-mod(t*4.2+i*17,W+160),y=G1(clamp(x,0,W))+1;if(x>-20&&x<W+10){if(i%3==2)put({c:'#6a3f52',c2:'#553448',k:.28,w:w8(t,6),hair:'#4a2c40',skin:'#7a4a58'},x,y,-1);else beast('camel',x,y,-1,{k:.34,c:'#6b4152',c2:'#4a2c40',w:w8(t+i,5)})}}
  // the flock
  const fx=mod(t*7,W+190)-100;for(let i=0;i<7;i++){const x=fx-i*13-rnd(i)*5,y=182+rnd(i+3)*9,gz=mod(Math.floor(t*.5+i*1.7),5)==0;shade(x,y,6);beast('sheep',x,y,1,{k:.62,head:gz?'down':undefined,w:gz?undefined:w8(t+i*.2,7)})}
  if(fx<W+60)walker({...cl.a,k:.72,hat:'kaffi',hc:'#d8c8a0',arm:'fwd',item:'staff',beard:1},{x:fx+22,d:1,w:w8(t,7)},188);
  {const p=mod(t,3.3)/3.3;beast('dog',fx-110+Math.sin(p*TAU)*14,194,Math.cos(p*TAU)>0?1:-1,{k:.7,w:w8(t,14)})}
  // the small tent flaps; two children race round it
  const fl=Math.sin(a*2.7)*3+storm*8;poly([[154,170],[160+fl,196],[146+fl*.6,196]],'#d08a50');R(154,150,1,9,'#5e4030');poly([[155,150],[166+Math.sin(a*6)*2,152+Math.sin(a*5)],[155,155]],RED=='x'?'':'#d9a03a');
  {const p=mod(t,11)/11,an=p*TAU,x=154+Math.cos(an)*44,y=200+Math.sin(an)*9;if(!duck)[0,.07].forEach((o,i)=>{const q=an-o*TAU,X=154+Math.cos(q)*44,Y=200+Math.sin(q)*9;walker({...(i?cl.f:cl.c),k:.52,short:1,arm:'up',run:1},{x:X,d:Math.sin(q)>0?-1:1,w:w8(t+i,14)},Y)})}
  // hammering a tent peg
  {const h=mod(t,1.4)<.5;put({...cl.f,k:.8,kneel:1,arm:h?'up':'low',hat:'kaffi',hc:'#c9b48c'},188,204,-1);if(!h&&mod(t,1.4)<.7)R(180,198,2,2,'#ffe6b0')}
  // man who greets the dawn
  put({...cl.e,k:.74,kneel:1,arm:'pray',nod:mod(t,9)>5?3:0,hat:'kaffi',hc:'#f0e4c8'},232,190,1);
  // the black tent: a grandfather, a mother with a baby
  put({...cl.d,k:.88,sit:1,veil:'#c9a0b4',baby:1,arm:'fwd',nod:wave(t,3)>0?1:0},108,216,1);
  put({...cl.a,k:.88,sit:1,beard:2,hair:'#e6e0da',hat:'turban',hc:'#e9dfc8',arm:mod(t,13)>10?'fist':'lap',nod:mod(t,8)>6?2:0},128,215,-1);
  // cooking fire, bread, and the goat that wants it
  const f=[206,224];ell(f[0],f[1],9,3,'#4a2c2a');for(let i=0;i<6;i++)R(f[0]-9+i*3.4,f[1]+(i%2),3,2,'#7d675c');
  const gt=mod(t,31),steal=gt>19&&gt<27,caught=gt>21.4&&gt<27;
  R(178,226,17,3,'#8a5a3c');if(!(gt>21&&gt<30))for(let i=0;i<3;i++)ell(182+i*5,224,3,2,i%2?'#e0b070':'#cf9850');
  put({...cl.c,k:.94,...(caught?{w:w8(t,14),arm:'fist',run:1}:{kneel:!duck||undefined,arm:mod(t,2.2)<1.1?'low':'fwd'}),veil:'#e8d8b0'},caught?186-(gt-21.4)*24:222,230,-1);
  {let x=136,o={head:'down'},d=1;if(gt>17&&gt<21){x=136+lin(gt,17,20)*34;o=gt<20?{w:w8(t,8)}:{head:'down'}}else if(caught){x=170-(gt-21)*31;d=-1;o={w:w8(t,15),run:1}}else if(gt>=27){x=-16+lin(gt,27,31)*152;o={w:w8(t,9)}}shade(x,236,8);beast('goat',x,236,d,o);if(gt>21&&gt<27)ell(x-17,222,4,2,'#e0b070')}
  // goats settling an argument
  {const p=mod(t,6.4),b=p<2.4?0:p<3.3?-ez((p-2.4)/.9)*9:p<3.6?ez((p-3.3)/.3)*7-9*(1-ez((p-3.3)/.3)):p<4.4?7-ez((p-3.6)/.8)*7:0,hit=p>3.5&&p<3.9;shade(134-14+b,264,8);shade(134+22-b,264,8);beast('goat',134-17+b,264,1,{c:'#7a5a48',c2:'#3f2c28',head:p>2&&p<4.4?'down':undefined,w:p>2.4&&p<3.5?w8(t,12):undefined});beast('goat',134+24-b,264,-1,{head:p>2&&p<4.4?'down':undefined,w:p>2.4&&p<3.5?w8(t,12):undefined});if(hit)for(let i=0;i<6;i++)R(138+(rnd(i)-.5)*18,240+(rnd(i+9)-.5)*14,2,1,'#fff0c0')}
  {const p=pace(t,21,100,72);beast('kid',p.x,246,p.d,{w:p.w,head:p.w==null?'down':undefined})}
  // the camel that will not stand
  {const p=mod(t,17),up=p>5&&p<8.2,ly=!up,sh=p>4&&p<5?Math.sin(t*30):0;shade(424,236,20,'#5e3a30');beast('camel',426+sh,236,-1,{lie:ly?1:undefined,saddle:'#8a2f3c',head:p>13?'up':undefined});
   const pull=p<8.2,X=pull?390-(p>3?2:0):396;seg(X+13,214,405,ly?208:193,1,'#e0c890');put({...cl.b,hat:'turban',hc:'#c9563a',beard:1,arm:p<8.2?'fwd':p<11?'up':'head',arm2:p>8.2&&p<11?'up':undefined,nod:p>11?2:0,look:p<8.2?-1:0},X,238,1);
   put({...cl.f,k:.95,hat:'kaffi',hc:'#d8cba8',arm:p>3&&p<8?'fwd':'back',arm2:p>3&&p<8?'fwd':undefined},456+(p>3&&p<8?-3:0),238,-1);if(up&&p>7.6)for(let i=0;i<9;i++)R(406+rnd(i)*44,234-rnd(i+4)*6,3,1,'#e8bc88')}
  // woman at the well, then home with the jar
  {const p=mod(t,26);let bk=0;if(p<11){bk=p<4?lin(p,0,4):p<7?1-lin(p,4,7):0;put({...cl.b,veil:'#9fc4cc',arm:mod(t,1.2)<.6?'fwd':'low',arm2:mod(t,1.2)<.6?'low':'fwd'},270,236,1)}
   else{const x=p<18?270-(p-11)*19:137+(p-18.6)*17;if(p<18||p>18.6)walker({...cl.b,veil:'#9fc4cc',arm:p<18?'up':'down'},{x,d:p<18?-1:1,w:w8(t,8)},240);if(p<18){ell(x-1,186,6,6,'#b8653f');R(x-4,178,7,3,'#8f4a2c')}}
   const y=196+bk*26;seg(292,193,292,y,1,'#d8c090');if(bk<.95){R(288,y,8,6,'#7a5034');R(288,y,8,1,'#c99a62')}
   for(let i=0;i<3;i++){const q=mod(a*.9+i/3,1);if(p>5&&p<8)R(289+i*3,y+6+q*16,1,2,'#8fd0e0')}}
  if(!S.cast)walker({...cl.e,hat:'cone',hc:'#c9a860',arm:'fwd',item:'staff'},{x:mod(t*11,W+260)-100,d:1,w:w8(t,8)},292);
  devil(351,216,{sit:1,to:1,wall:[0,0,W,206],arm:'lap',front:mod(t,37)>31?1:undefined,cloak:'#1b1420'});
  // lizard, tumbleweed
  {const p=mod(t,14);if(p<3)seg(330+p*20,246,336+p*20,246,1,'#5a4a3a');const q=mod(t*31,900)-60;if(q<W+30){const y=270-Math.abs(Math.sin(t*4))*7;for(let i=0;i<9;i++){const z=t*6+i*.7;R(q+Math.cos(z)*5,y+Math.sin(z)*5,2,1,'#7a5a3c')}}}
  if(duck){}
  if(r!=null&&r>12){put({...cl.a,kneel:r>15.5?1:undefined,arm:r>15.5?'cover':'down',w:r>13&&r<15?w8(t,8):undefined,hat:'kaffi',hc:'#d8c8a0',shoe:r>15.2?'#d99a6c':undefined},r<15?170-lin(r,12.5,15)*66:104,282,-1);if(r>15.2){R(122,281,5,2,'#6b4630');R(129,280,5,2,'#6b4630')}}
 },
 light(t,a,S){
  const d=clamp(t/110),r=S.rare,storm=r==null?0:span(r,.5,4)-span(r,10.5,13),b=mix(mix('#6d6aa8','#f0c4a0',ez(d)),'#c08a58',storm*.7);base(b);
  shine(410,118,190,'#ff9a50',.35+.4*d);shine(206,218,70,'#ffa04a',.9*flick(t,1)*(1-d*.5));shine(240,90,200,'#ff7a30',.55*(1-span(t,22,60))*flick(t,2));
  if(r!=null&&r>12.5)shine(62,254,110,'#ffc060',span(r,12.5,15)*flick(t,5));shine(74,204,26,'#ffb060',.7*(1-d));
 },
 after(t,a,S){const d=clamp(t/110),r=S.rare,storm=r==null?0:span(r,.5,4)-span(r,10.5,13);
  // stars going out, one by one
  stars.forEach(([x,y,m],i)=>{const o=1-span(t,20+m*70,26+m*70);if(o>0&&y<G1(x)-14&&(i+F(a*3))%9)at(o*(.5+m*.5),()=>{R(x,y,1,1,'#fff');if(m>.9){R(x-1,y,3,1,'#cfd8ff');R(x,y-1,1,3,'#cfd8ff')}})});
  // pillar of fire, becoming cloud
  const cl2=span(t,20,62);for(let i=0;i<120;i++){const p=mod(a*(.16+rnd(i)*.12)+rnd(i+50),1),sw=Math.sin(p*7+a*1.3+i)*4,wd=7+p*13+cl2*7,x=240+(rnd(i+9)-.5)*wd*2+sw,y=128-p*122,s=2+rnd(i+3)*4;
   if(rnd(i+77)<cl2)at((1-p)*.5+.12,()=>ell(x,y,s+2,s,p>.4?'#d9b8c4':'#f2d0b8'));else at((1-p*.7)*.85,()=>ell(x,y,s*.8,s*1.3,p<.3?'#ffe08a':p<.6?'#ff9a3c':'#d9502a'))}
  bloom(240,96,110,'#ff6a20',.55*(1-cl2)*flick(t,2));
  // the sun comes
  bloom(410,120,60+d*50,'#ffb060',d*.9);if(d>.3)clip(0,0,W,G1(410)|0,()=>ell(410,134-d*12,11,11,'#fff0c8'));
  // smoke, fire
  for(let i=0;i<9;i++){const p=mod(a*.22+i/9,1);at(.45*(1-p),()=>ell(206+Math.sin(p*5+i)*6+p*16+storm*p*60,214-p*70,2+p*6,1+p*4,'#c9b0b8'))}flame(206,224,5,a,1);flame(202,225,3,a,4);flame(210,225,3,a,7);
  for(let i=0;i<8;i++){const p=mod(a*.8+rnd(i),1);at(1-p,()=>R(206+(rnd(i+F(a*.8+rnd(i)))-.5)*16*p,218-p*34,1,1,'#ffc060'))}
  // hawk
  if(!storm){const h=a*.32,x=310+Math.cos(h)*110,y=52+Math.sin(h*2)*13,w=Math.floor(a*4)%12<3?Math.sin(a*18)*3:0;poly([[x-9,y-3+w],[x-2,y-1],[x,y+3],[x+2,y-1],[x+9,y-3+w],[x+3,y+2],[x,y+5],[x-3,y+2]],'#2a1a28')}
  // sand on the wind
  for(let i=0;i<40+storm*380;i++){const v=60+rnd(i)*120+storm*260,x=mod(rnd(i+5)*700+a*v,W+60)-30,y=storm>.05?rnd(i+8)*H:176+rnd(i+8)*122;at(storm>.05?.3+rnd(i)*.5:.4,()=>R(x,y+Math.sin(a*3+i)*2,storm>.1?5+rnd(i)*14:3,1,rnd(i+2)>.5?'#ffdca0':'#c98a50'))}
  if(storm>0)at(storm*.55,()=>R(0,0,W,H,'#b9783e'));
  // the bush that burns and is not burned
  if(r!=null&&r>12.5){const k=span(r,12.5,15);bloom(62,252,60,'#ffb040',k*.8);for(let i=0;i<7;i++)flame(48+i*5,266-Math.abs(i-3)*1.5,5*k,a,i);for(let i=0;i<12;i++){const p=mod(a*.6+rnd(i),1);at(k*(1-p),()=>R(62+(rnd(i+9)-.5)*40,258-p*60,1,1,'#fff0b0'))}}
  // the title, written in the sand, then taken by the wind
  if(S.intro!=null&&S.intro<14){const q=S.intro,k=1-span(q,4.6,8);for(let z=0;z<2;z++)word('THE DESERT',156+(z?0:1),264+(z?0:1),4,z?'#5a3228':'#f2c088',k);if(k<1&&k>0)for(let i=0;i<90;i++)R(150+mod(rnd(i)*180+(q-4.6)*90*rnd(i+3),260),260+rnd(i+6)*26-(q-4.6)*5*rnd(i),3,1,'#ffd9a0')}
 },
 introShots:[[0,236,268,84],[4.4,236,262,96],[9,236,150,300],[13,236,150,300]],introLen:10.5,
 rareShots:[[0,240,150,300],[4,220,170,260],[11,170,210,190],[15,84,246,112],[20,84,244,104]],
 shots:[[0,232,250,140],[4,130,226,150],[14,104,220,130],[20,200,214,130],[27,290,206,140],[33,356,200,110],[36,420,210,130],[45,410,150,190],[52,250,110,200],[60,240,150,300],[68,232,250,140]]
};
}
