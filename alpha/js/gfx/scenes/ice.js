// The frozen town, on a short winter day.
{
const cl={a:{c:'#2b2a33',c2:'#17161d'},b:{c:'#7a2f2a',c2:'#4f1c1a'},c:{c:'#4a6070',c2:'#2f3f4c'},d:{c:'#6a5a3a',c2:'#453a24'},e:{c:'#3f5a48',c2:'#28392e'},f:{c:'#8a6a4a',c2:'#5a432c'}};
const man=k=>({...cl[k],pants:'#3a342e',coat:1,ruff:1}),wo=k=>({...cl[k],apron:'#ece6da',hat:'coif',hc:'#f7f3ea'});
const house=(x,y,w,h,c,roof,step)=>{wall(x,y,w,h,c,mix(c,'#ffffff',.25),dim(c,.65),x,.04);const n=Math.floor(w/2/5);for(let i=0;i<n;i++){const q=step?i:i;R(x+i*5,y-(i+1)*6,w-i*10,6,c);R(x+i*5,y-(i+1)*6,5,2,'#f4f8fc');R(x+w-i*5-5,y-(i+1)*6,5,2,'#f4f8fc')}
 R(x,y+h-4,w,4,dim(c,.6))};
const winb=(x,y,lit,w=9,h=12)=>{R(x-1,y-1,w+2,h+2,'#e9e4da');R(x,y,w,h,lit?'#ffc860':'#2f3e50');R(x+w/2-.5,y,1,h,'#e9e4da');R(x,y+h/2,w,1,'#e9e4da');R(x-2,y+h+1,w+4,2,'#f4f8fc')};
const flakes=[...Array(170)].map((_,i)=>[rnd(i),rnd(i+200),i%3]);
SCENES.ice={
 satan:{c:'#17151d',c2:'#0c0a10',ruff:0,hat:'brim',hc:'#121017',sash:0,collar:RED,pants:'#121017',coat:1},stage:[222,289],stageGlow:'#3a3430',stageLight:-1,t0:0,
 build(){
  grad(0,0,W,146,['#6f93b8','#92b2ce','#bcd0dc','#ead8c8','#ffcf9c']);
  for(let i=0;i<26;i++){const x=rnd(i)*W,y=10+rnd(i+20)*70;R(x,y,40+rnd(i+3)*80,3,'#b9c9d4');R(x+10,y-2,30+rnd(i)*40,2,'#d8e2e6')}
  // far fields, poplars, spire
  R(0,128,W,30,'#c9d8de');for(let i=0;i<40;i++){const x=i*12+rnd(i)*6;seg(x,132,x,116-rnd(i+4)*8,1,'#6b7a86')}poly([[196,130],[200,96],[204,130]],'#7f909c');
  for(let x=0;x<W;x++){const y=136+Math.sin(x*.04)*3;R(x,y,1,30,'#dfeaee');if(rnd(x)>.8)R(x,y+3,2,1,'#b3c6d0')}
  // windmill body
  poly([[62,150],[68,84],[92,84],[98,150]],'#7d5a44');for(let y=86;y<150;y+=4)R(64+(150-y)*.04,y,33,1,'#5e4232');poly([[66,86],[72,70],[88,70],[94,86]],'#4a3a3a');R(72,68,16,3,'#f4f8fc');R(74,128,11,22,'#33241f');R(60,120,42,3,'#4f382c');winb(76,98,1,7,9);
  // houses
  house(118,108,40,46,'#a0523f','',1);winb(126,116,1);winb(143,116,0);R(132,134,12,20,'#33302e');
  house(0,104,46,50,'#8f6a4f','',1);winb(8,114,0);winb(28,114,1);R(16,134,12,20,'#2f4a42');
  // the church, with a door that matters
  wall(206,62,70,92,'#b0aaa4','#cfcac4','#83807f',4,.05);poly([[200,64],[241,30],[282,64]],'#5a6470');for(let y=32;y<64;y+=4)R(241-(y-30)*1.18,y,(y-30)*2.36,1,'#74808c');seg(200,63,241,30,2,'#f4f8fc');seg(241,30,282,63,2,'#f4f8fc');
  wall(268,18,34,136,'#a09a96','#c0bab6','#747070',9,.05);poly([[264,20],[285,-30],[306,20]],'#4a5460');R(275,30,20,22,'#2a2a34');ell(285,30,10,7,'#2a2a34');R(266,54,38,3,'#d8d4ce');
  R(214,78,12,34,'#3a4a6a');ell(219.5,78,6,8,'#3a4a6a');for(let i=0;i<9;i++)R(215+(i%3)*4,82+(i/3|0)*10,3,8,['#c0453a','#e8c04a','#4a8ac0'][i%3]);
  R(236,112,26,42,'#5a4a40');ell(248.5,112,13,10,'#5a4a40');R(239,112,20,42,'#4a2f22');ell(248.5,112,10,8,'#4a2f22');R(248,106,1,48,'#2a1a14');for(let i=0;i<4;i++)R(239,118+i*9,20,1,'#2a1a14');
  // the print shop, open at the front
  house(336,92,96,62,'#96604a','',1);[352,376,400].forEach((x,i)=>winb(x,66,i!=1,10,13));R(344,104,80,50,'#4a3428');for(let y=104;y<154;y+=7)R(344,y,80,1,'#3a281e');R(340,100,88,4,'#c98f5a');R(348,108,30,2,'#8a5a3a');for(let i=0;i<5;i++)R(349+i*6,110,5,7,'#f2ead6');
  R(440,112,40,42,'#7a4a40');R(436,106,44,7,'#5a4a4a');R(436,104,44,3,'#f4f8fc');winb(450,122,1);
  // quay
  R(0,154,W,16,'#8a8488');for(let x=0;x<W;x+=14){R(x,154,13,1,'#e8f0f4');R(x,162,13,1,'#6a656c');R(x+(x/14%2)*6,155,1,14,'#5e5a62')}R(0,150,W,5,'#eef5f8');
  // the ice
  for(let y=170;y<H;y++)for(let x=0;x<W;x++){const v=(y-170)/130,i=v*3;R(x,y,1,1,tone(['#a9c6d4','#bfd8e2','#b4d0dc','#9cbccc'],i,x,y))}
  R(0,170,W,3,'#6f8a9a');for(let i=0;i<70;i++){const x=rnd(i)*W,y=176+rnd(i+30)*120,l=10+rnd(i+60)*34;seg(x,y,x+l,y+(rnd(i+5)-.5)*5,1,i%3?'#dff0f6':'#86a8ba')}
  [[90,250,30,9],[330,206,26,5],[250,232,34,6],[410,284,30,7]].forEach(([x,y,a,b])=>ell(x,y,a,b,'#cfe4ec'));for(let i=0;i<30;i++){const x=rnd(i)*W,y=180+rnd(i+9)*115;R(x,y,6+rnd(i)*12,2,'#eef7fa')}
  // the fishing hole
  ell(60,272,13,4,'#7f9fb0');ell(60,272,11,3,'#1c3444');
  // bare trees up front
  const tree=(x,y,k)=>{const br=(a,b,an,l,w)=>{if(l<4)return;const c=a+Math.cos(an)*l,d=b+Math.sin(an)*l;seg(a,b,c,d,w,'#2a2126');if(w>1)seg(a,b-w/2,c,d-w/2,1,'#e8f0f4');br(c,d,an-.45-rnd(a+b)*.3,l*.7,Math.max(1,w-1));br(c,d,an+.4+rnd(a-b)*.3,l*.72,Math.max(1,w-1))};br(x,y,-1.57,30*k,5*k)};g.save();g.beginPath();g.rect(0,173,W,56);g.clip();g.globalAlpha=.2;g.translate(0,326);g.scale(1,-1);g.drawImage(g.canvas,0,97,W,56,0,97,W,56);g.restore();for(let y=173;y<229;y+=1)at((y-173)/56*.12,()=>R(0,y,W,1,'#b4d0dc'));
  tree(462,240,1.05);tree(14,232,.9);R(452,238,22,4,'#eef7fa');R(4,230,22,4,'#eef7fa');
 },
 grade:{glow:.2},
 satAt:()=>[384,258],
 render(t,a,S){const r=S.rare,cr=r!=null&&r>2,crk=r==null?0:span(r,2,3.2);const go=!cr||r>11;
  // sails
  {const an=a*.5;for(let i=0;i<4;i++){const q=an+i*Math.PI/2,c=Math.cos(q),s=Math.sin(q);seg(80,82,80+c*46,82+s*46,2,'#4a3428');for(let j=10;j<46;j+=4)seg(80+c*j,82+s*j,80+c*j-s*8,82+s*j+c*8,1,'#efe6d2');seg(80+c*10-s*8,82+s*10+c*8,80+c*46-s*8,82+s*46+c*8,1,'#7a5a44')}ell(80,82,3,3,'#2f2420')}
  // bell and the ringer it lifts
  {const s=Math.sin(a*2.1);g.save();g.translate(285,32);g.rotate(s*.5);poly([[-6,12],[-4,2],[4,2],[6,12]],'#c98f3a');R(-7,12,14,2,'#8a5a24');g.restore();const up=Math.max(0,s)*13;clip(268,56,34,98,()=>{R(278,92,14,30,'#33303a');seg(285,92,285,112-up,1,'#d9c49a');put({...cl.f,pants:'#3a342e',coat:1,k:.52,arm:'up',arm2:[36,9],nod:-1},284,121-up,1)})}
  // the paper on the door
  {const p=r!=null?9:mod(t,46);const o={...man('a'),k:.7,hat:'cap',hc:'#17161d'};const w=p<4;if(p<30)walker({...o,arm:p>4&&p<8?(mod(t,.6)<.3?'up':'fwd'):p<4?'fwd':'back'},{x:w?170+p*15.5:p<9?232:232-(p-9)*12,d:w||p<9?1:-1,w:w||p>9?w8(t,8):undefined},166);if(p>4){R(245,120,10,14,'#f7f0dc');for(let i=0;i<5;i++)R(247,122+i*2,6,1,'#8a7f74')}
   if(p>10)[[226,'b',1],[240,'e',1,1],[258,'c',-1],[270,'f',-1,1]].forEach(([x,k,d,v],i)=>{if(p>10+i*2&&p<42)put({...(v?wo(k):{...man(k),hat:i?'cap':'brim',hc:'#1f1d24'}),k:.7,arm:mod(F(t*.8+i*2),4)==0?'fwd':'chin',nod:-1},x,168,d)})}
  // the press
  {const p=mod(t,5.4),pull=p>2&&p<3;R(384,112,4,40,'#7a4a2c');R(414,112,4,40,'#7a4a2c');R(382,110,38,5,'#9a6238');R(398,115,5,8+(pull?6:0),'#5e3a24');R(390,124+(pull?6:0),22,4,'#9a6238');R(386,138,30,5,'#8a5a3a');R(390,136,22,2,'#f2ead6');seg(400,119,pull?384:376,117,2,'#c98f5a');put({...cl.d,apron:'#c9b896',pants:'#3a342e',k:.8,arm:pull?'back':[42,20]},366,154,1);put({...cl.b,apron:'#c9b896',pants:'#3a342e',k:.62,arm:p>3.6?'up':'fwd',item:p>3.6?'paper':undefined},426,154,-1);if(S.intro!=null){const q=S.intro;g.save();R(332,176,120,40,'#f7f0dc');R(332,176,120,1,'#fff');R(332,215,120,2,'#b9ab8c');word('HOLLAND',337,182,4,'#a5121f',clamp((q-.8)/1.6));word('1569',374,205,2,'#1a1620',clamp((q-2.2)/1));g.restore()}}
  // skaters, in long loops; one always falls
  const SK=[['b',11,0,196,28,120,'cap'],['c',15,.4,212,40,170,'brim'],['e',9,.7,204,20,90,'cap'],['w',13,.2,222,36,140],['a',19,.55,190,14,200,'brim']];
  SK.forEach(([k,P,o,y,ry,rx,h],i)=>{const q=(mod(t/P+o,1))*TAU,x=230+Math.cos(q)*rx,Y=y+Math.sin(q)*ry*.5+6,d=-Math.sin(q)>0?1:-1;shade(x,Y,7,'#7f9fb0');const lean=Math.sin(t*4+i);put({...(k=='w'?{...wo('b'),veil:0}:{...man(k),hat:h,hc:'#1f1d24'}),k:.62+Y/900,arm:'back',arm2:lean>0?'fwd':'down',w:go?(lean>0?1:5):undefined,run:cr?0:1},x,Y,d)});
  {const p=mod(t,9),f=p>4&&p<7.5,x=p<4?60+p*46:p<5?244+(p-4)*26:p<7.5?270:270-(p-7.5)*140,Y=246;shade(f?x:x,Y,9,'#7f9fb0');if(f)put({...man('d'),sit:1,arm:p<5?'up':'head',arm2:p<5?'up':undefined,k:.94,hat:p<4.6?'brim':0,hc:'#2a2620'},x,Y+2,1);else put({...man('d'),k:.94,hat:'brim',hc:'#2a2620',arm:p>3&&p<4?'up':'back',arm2:p>3&&p<4?'up':'fwd',w:F(t*3)%2?1:5,run:1},x,Y,p<7.5?1:-1);if(f&&p>4.6)poly([[x+26+(p-4.6)*5,Y],[x+30+(p-4.6)*5,Y-6],[x+38+(p-4.6)*5,Y-6],[x+42+(p-4.6)*5,Y]],'#2a2620')}
  // snowballs
  {const p=mod(t,4);[[132,236,1,'b'],[196,240,-1,'c']].forEach(([x,y,d,k],i)=>{const th=i?p>2&&p<2.6:p<.6,hit=i?p>1.1&&p<1.8:p>3.1&&p<3.8;put({...man(k),k:.66,arm:th?'up':hit?'cover':'low',nod:hit?2:0,hat:'cap',hc:i?'#8a2f2a':'#3a5a7a'},x,y,d);const s=i?p-2.3:p-.3;if(s>0&&s<.8){const q=s/.8;ell(i?x-q*62:x+q*62,y-26-Math.sin(q*Math.PI)*16,2,2,'#fff')}if(hit)for(let j=0;j<7;j++)R(x+(rnd(j)-.5)*16,y-22+(rnd(j+4)-.5)*14,2,2,'#fff')})}
  // the dog that cannot stop
  {const p=mod(t,12),x=p<6?-20+p*58:328+(1-(1-clamp((p-6)/2))**2)*70;if(p<9)beast('dog',x,276,1,{w:p<6?w8(t,15):undefined,run:1,lie:p>6?1:undefined,head:p>6?'up':undefined});if(p>6&&p<8)for(let i=0;i<6;i++)R(x-14-i*7,276-rnd(i+F(t*9))*3,4,1,'#fff')}
  // fisherman, child on a sled
  put({...man('e'),sit:1,hat:'cap',hc:'#5a3a2a',arm:'fwd',k:.98,beard:1,nod:mod(t,14)>11?2:0},34,274,1);{const y=272-Math.max(0,Math.sin(t*1.3))*2;seg(48,256,60,250,1,'#8a6a44');seg(60,250,60,y,1,'#e8f0f4')}
  {const p=pace(t,23,300,110,10);const x=p.x;if(!S.cast){walker({...wo('c'),k:.95,arm:'back'},p,290);const X=x-p.d*34;R(X-10,287,22,3,'#8a4a2c');R(X-11,290,24,1,'#3a2a24');put({...cl.b,k:.55,sit:1,arm:'up',hat:'cap',hc:'#3a5a7a'},X,288,p.d);seg(X+p.d*10,286,x-p.d*8,272,1,'#5a4a3a')}}
  // he plays chess with Death
  {const k=clamp((S.prog||0));R(400,238,26,3,'#4a3428');R(402,241,3,17,'#33241c');R(421,241,3,17,'#33241c');for(let i=0;i<6;i++)for(let j=0;j<2;j++)R(402+i*4,235+j*2,4,2,(i+j)%2?'#d9c4a0':'#4a2a22');const pcs=Math.max(1,Math.round(5*(1-k)));for(let i=0;i<pcs;i++)R(402+i*3,232-(i%2),2,4,RED);for(let i=0;i<5;i++)R(424-i*3,231+(i%2),2,4,'#f4f2ec');
   const mv=mod(t,16);devil(384,258,{sit:1,to:-1,wall:[0,172,W,120],arm:mv<2?'fwd':'chin',front:mv>13?1:undefined,wing:S.intro==null});
   put({c:'#14141a',c2:'#08080c',veil:'#14141a',cowl:1,sit:1,skin:'#e8e4d8',eye:'#0a0a0e',hair:'#14141a',arm:mv>8&&mv<10?'fwd':'lap',keep:1},444,258,-1)}
 },
 light(t,a,S){base(mix('#c2cdea','#a9aed6',clamp(t/160)));shine(318,132,210,'#ff9a58',.3);shine(240,250,150,'#5a6a8a',.35);shine(384,132,46,'#ffb860',.75);[[130,122],[80,104],[32,120],[357,72],[405,72],[454,128]].forEach(([x,y])=>shine(x,y,20,'#ffc070',.6));if(S.intro!=null)shine(392,196,80,'#ffffff',.5)},
 after(t,a,S){const r=S.rare,still=r!=null&&r>2.2&&r<10.5;
  // a low sun behind the houses, and its path on the ice
  bloom(318,124,80,'#d8763c',.3);bloom(318,136,18,'#ffc890',.3);for(let i=0;i<26;i++){const y=176+i*4.4,w=6+rnd(i+F(a*1.2))*(10+i*1.3);at(.32*(1-i/30),()=>R(318-(i*.9)-w/2+(rnd(i+5)-.5)*12,y,w,1,'#ffe2b8'))}
  // breath: everyone but two of them
  [[34,274-30],[230,166-28],[258,166-28],[366,154-32]].forEach(([x,y],i)=>{const p=mod(a*.45+i*.3,1);if(p<.6)at(.6-p,()=>ell(x+8+p*12,y-p*5,2+p*4,1+p*2,'#fff'))});if(S.cast&&!still)[-1,0,1].forEach(i=>{const p=mod(a*.4+i*.33,1);if(p<.6)at(.7-p,()=>ell(222+i*20+6+p*12,250-p*6,2+p*4,1+p*2,'#fff'))});
  [[140,82,0],[22,78,1],[360,40,2],[414,42,3]].forEach(([x,y,i])=>{for(let j=0;j<7;j++){const p=mod(a*.12+j/7+i*.1,1);at(.5*(1-p),()=>ell(x+p*40,y-p*44,3+p*7,2+p*4,'#8a94a4'))}});
  for(let i=0;i<7;i++)bird(mod(a*13+i*17+rnd(i)*30,W+80)-40,40+rnd(i+3)*26+Math.sin(a+i)*3,a*.8,'#2a2a34',1.4,i);
  // snow in three depths; it does not land on him
  flakes.forEach(([x,y,z],i)=>{if(still&&z)return;const v=9+z*8,Y=mod(y*H+a*v,H+6)-3,X=mod(x*W+Math.sin(a*.8+i)*9+a*(4+z*4),W);if(Math.abs(X-384)<12&&Y>200&&Y<260)return;at(.55+z*.2,()=>R(X,Y,z>1?2:1,z>1?2:1,'#fff'))});
  // the ice cracks
  if(r!=null&&r>2){const k=span(r,2,3.2),h=1-span(r,15,19);at(h,()=>{let x=60,y=296;const pts=[[60,296],[112,276],[150,284],[204,258],[240,266],[296,236],[330,242],[388,210],[430,206],[480,188]];for(let i=0;i<pts.length-1;i++){const q=clamp(k*(pts.length-1)-i);if(q<=0)break;const[A,B]=pts[i],[C_,D]=pts[i+1];seg(A,B,A+(C_-A)*q,B+(D-B)*q,3,'#12303f');seg(A,B-2,A+(C_-A)*q,B-2+(D-B)*q,1,'#fff');if(i%2&&q>=1){seg(A,B,A+20,B+16,1,'#12303f');seg(A,B,A-14,B-15,1,'#12303f')}}});if(r<3)ST.shake=(F(r*24)%2?1:-1);else ST.shake=0}else ST.shake=0;
  if(r!=null&&r>9)for(let i=0;i<34;i++){const q=(r-9)*.13-rnd(i)*.45;if(q>0&&q<1){const x=400-q*(330+rnd(i+3)*140),y=128-Math.sin(q*3)*70+q*q*130+Math.sin(q*14+i)*10,f=Math.abs(Math.sin(a*6+i));R(x,y,2+f*8,8,'#f7f0dc');if(f>.4){R(x+2,y+2,f*5,1,'#5a5048');R(x+2,y+4,f*5,1,'#5a5048')}}}},
 introShots:[[0,392,190,80],[4,392,186,96],[8,240,150,300],[13,240,150,300]],introLen:9,
 rareShots:[[0,240,250,150],[2,240,240,190],[9,250,230,190],[12,340,160,170],[20,180,190,230]],
 shots:[[0,222,250,150],[4,240,216,150],[11,248,130,110],[18,285,80,150],[24,390,130,110],[31,412,236,110],[39,80,130,170],[46,130,240,130],[54,240,150,300],[62,222,250,150]]
};
}
