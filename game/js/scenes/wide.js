// The inn at the crossroads, under the stars.
{
const stars=[...Array(150)].map((_,i)=>[rnd(i)*W,rnd(i+300)*120,rnd(i+600)]);
const TBL=[416,252];
SCENES.wide={
 satan:{c:'#1d1830',c2:'#0f0c1c',cloak:'#17122a',hat:'turban',hc:'#1a1428',sash:RED},stage:[236,290],stageGlow:'#8a6a44',stageLight:-1,t0:0,roll:[6,6],
 build(){
  grad(0,0,W,152,['#0b1036','#141a4e','#232a6e','#3a3f86','#5a4f8e','#8a6490']);
  for(let i=0;i<900;i++){const x=rnd(i)*W,y=20+x*.16+(rnd(i+1000)+rnd(i+2000)-1)*24;if(y>0&&y<120)R(x,y,1,1,rnd(i+3)>.7?'#8a8ac8':'#3f4790')}
  const M=(b,h,c,e,s)=>{for(let x=0;x<W;x++){const y=b-Math.abs(Math.sin(x*.021+s))*h-Math.abs(Math.sin(x*.057+s*2))*h*.4-rnd(F(x/3)+s)*2;R(x,y,1,170-y,c);R(x,y,1,2,e)}};M(140,46,'#2c2f66','#7a78b4',2.2);M(150,26,'#232352','#5a588e',.6);
  // harbour
  for(let y=146;y<196;y++)for(let x=0;x<200;x++)R(x,y,1,1,['#1c2a5e','#24407a','#1a3468'][Math.floor(rnd(x*.05+y*3.1)*2+bay(x,y))]);
  for(let x=198;x<W;x++){const y=164+Math.sin(x*.05)*3;R(x,y,1,26,'#3c3a4e');R(x,y,1,1,'#6e6a80');if(rnd(x)>.7)R(x,y-3-rnd(x+4)*4,1,4,'#2f4a44')}
  for(let y=186;y<H;y++)for(let x=0;x<W;x++){const sh=192+Math.sin(x*.03)*3;if(y<sh&&x<196)continue;const v=(y-186)/114,i=v*3;R(x,y,1,1,['#6a5458','#7d6258','#6e544e','#5a4446'][Math.min(3,Math.floor(i)+(i%1>bay(x,y)?1:0))]);const n=rnd(x*1.3+y*9.7);if(n>.985)R(x,y,2,1,'#a8887a');else if(n<.012)R(x,y,2,1,'#3f3038')}
  for(let i=0;i<44;i++){const y=200+rnd(i)*96;R(rnd(i+9)*W,y,12+rnd(i)*20,1,i%2?'#8a7064':'#4a363c')}
  // jetty
  for(let i=0;i<7;i++){R(34+i*20,186,3,14,'#3a2830')}R(28,184,150,5,'#7a5844');R(28,184,150,1,'#b58a66');
  // the inn
  wall(286,78,176,132,'#a87a58','#c99a70','#7a5040',8,.035);R(286,78,176,2,'#d9ae80');R(286,140,176,5,'#5e3a2c');
  poly([[274,80],[300,44],[450,44],[474,80]],'#3f5a6e');for(let y=46;y<80;y+=5)for(let x=276;x<472;x+=6){const w=(80-y)*.7;if(x>274+w&&x<474-w*.66)R(x+(y%2)*3,y,5,1,'#6e8ea0')}R(274,78,200,3,'#2c3f50');
  [[300,94],[336,94],[404,94],[438,94]].forEach(([x,y],i)=>{R(x-2,y-2,20,30,'#5e3a2c');R(x,y,16,26,'#ffc868');R(x+7,y,2,26,'#8a5a34');R(x,y+12,16,1,'#8a5a34');R(x-4,y+28,24,3,'#d9ae80')});
  R(370,92,24,36,'#3a2430');ell(382,92,12,10,'#3a2430');
  R(356,152,36,58,'#2a1620');ell(374,152,18,14,'#2a1620');for(let i=0;i<5;i++)R(357+i*7,140+Math.abs(i-2)*3,1,70,'#4a2c28');
  [[298,158],[326,158],[408,158],[436,158]].forEach(([x,y])=>{R(x-2,y-2,20,26,'#5e3a2c');R(x,y,16,22,'#ffb850');for(let i=0;i<4;i++)R(x+i*5,y,1,22,'#8a5a34')});
  // sign post, with three roads
  R(262,120,4,92,'#5e3a2c');R(262,120,1,92,'#a8744a');R(230,122,36,3,'#5e3a2c');
  // fruit stall
  R(18,236,58,4,'#a8743f');R(18,240,58,16,'#7a4f34');R(20,204,2,34,'#5e3a2c');R(72,204,2,34,'#5e3a2c');for(let i=0;i<8;i++)poly([[14+i*8.4,206],[22.4+i*8.4,206],[21+i*8,196],[14.6+i*8,196]],i%2?'#f0e2c0':'#c0453a');
  for(let i=0;i<22;i++)ell(23+(i%11)*5,234-(i/11|0)*4,2,2,['#f08a2c','#d9402e','#e8c04a','#8ab04a'][i%4]);
  // his table; the tea table
  [[TBL[0],TBL[1],34],[330,248,44]].forEach(([x,y,w])=>{R(x-w/2,y-15,w,4,'#8a5a3a');R(x-w/2,y-15,w,1,'#d99a62');R(x-w/2+3,y-11,3,13,'#4a2c26');R(x+w/2-6,y-11,3,13,'#4a2c26')});
  R(318,226,5,7,'#4a8a94');R(332,229,5,4,'#e8e0d0');R(340,229,5,4,'#e8e0d0');
 },
 satAt:()=>[TBL[0]+24,TBL[1]+2],
 render(t,a,S){const r=S.rare,pt=r!=null&&r>2&&r<9;
  // sea, ship
  for(let i=0;i<46;i++){const x=mod(rnd(i)*220+a*(3+rnd(i+2)*4),200),y=150+rnd(i+5)*36;R(x,y,4+rnd(i)*8,1,i%3?'#3f62a0':'#a8b8e8')}
  {const x=mod(t*1.7,320)-70,y=164+Math.sin(a*1.1)*1.2;clip(0,60,198,126,()=>{poly([[x-26,y-6],[x+28,y-9],[x+20,y+4],[x-18,y+4]],'#5a3626');R(x-26,y-7,54,2,'#a8744a');R(x,y-54,2,48,'#6b4430');poly([[x+3,y-54],[x+34,y-14],[x+3,y-14]],'#e8d4a8');poly([[x-1,y-48],[x-1,y-14],[x-22,y-14]],'#d9bc88');for(let i=0;i<3;i++)R(x+4,y-44+i*9,8+i*8,1,'#b98a5a');R(x-24,y-12,3,4,'#ffcf5e');put({c:'#8a4a3a',c2:'#5a2c24',k:.4,arm:'fwd'},x+14,y-7,1);put({c:'#4a6a8a',c2:'#2c4460',k:.4,arm:'up'},x-10,y-7,-1)})}
  [[60,1],[118,-1]].forEach(([x,d],i)=>put({c:i?'#6e8a5a':'#8a6a5a',c2:'#3f3a34',k:.6,sit:i?1:undefined,arm:'fwd',hat:'cone',hc:'#c9a860'},x,186,d));seg(126,166,140,190+Math.sin(a*2)*1,1,'#d9c49a');
  // silhouettes behind the inn's windows
  [[300,94],[404,94],[438,94]].forEach(([x,y],i)=>{const p=8+Math.sin(t*(.5+i*.2)+i*2)*6;clip(x,y,16,26,()=>{R(x+p-3,y+12,7,16,'#a8643a');ell(x+p,y+9,3,3,'#a8643a')})});
  // the sign swings
  {const s=Math.sin(a*1.3)*2.6;g.save();g.translate(240,124);g.rotate(s*.03);R(-24,0,1,9,'#c9a04a');R(8,0,1,9,'#c9a04a');R(-46,8,88,30,'#5e3a2c');R(-44,10,84,26,'#c98f4a');R(-44,10,84,1,'#f0c884');word('THE',-13,12,2,'#3a1c14');word('CROSSROADS',-41,24,2,'#3a1c14');g.restore()}
  // the elephant and what it does to the juggler
  {const p=mod(t,21),sp=p>13&&p<15.5,suck=p>8&&p<12;shade(104,236,26,'#3a2a34');R(134,234,16,6,'#6b4a3a');R(135,234,14,2,'#7ac0e0');beast('eleph',98,240,1,{trunk:suck?'in':sp?'up':undefined,k:.98,cloth:'#a8304a',w:undefined,wag:F(wave(t,2)*2)});put({c:'#d98a2c',c2:'#94581a',sit:1,k:.7,hat:'turban',hc:'#e8e0d0',arm:'fwd',beard:1},96,196,1);
   const J=184;if(sp)for(let i=0;i<34;i++){const q=mod(a*1.8+rnd(i),1);R(136+q*52,200-Math.sin(q*2.6)*22+q*18+(rnd(i+4)-.5)*9*q,2,1,'#a8e0f8')}
   put({c:'#c0453a',c2:'#f0c04a',short:1,k:.98,arm:sp||p>15&&p<17?'cover':[38,30+F(Math.sin(t*9)*3)],arm2:sp?'cover':[20,30-F(Math.sin(t*9)*3)],nod:sp?2:-1,shut:sp?1:0,hat:'cap',hc:'#f0c04a'},J,244,-1);
   if(!sp&&p<13||p>17)for(let i=0;i<5;i++){const q=mod(t*.9+i/5,1);ell(J-9+q*18,216-Math.sin(q*Math.PI)*32,2,2,['#f0c04a','#4aa8c0','#e8573a','#8ac04a','#e8e0f0'][i])}else for(let i=0;i<5;i++)ell(J-20+i*9,243,2,2,['#f0c04a','#4aa8c0','#e8573a','#8ac04a','#e8e0f0'][i])}
  // monkey and fruit seller
  {const p=mod(t,18),st=p>6&&p<11;put({c:'#5e8a5a',c2:'#3a5c3a',beard:1,hat:'turban',hc:'#e8d8b0',arm:st&&p>7?'fist':'fwd',item:st?undefined:'bread',k:.96},p>7&&p<11?86:46,p>7&&p<11?262:246,1);const m=p<5?[14,204]:p<7?[14+(p-5)*14,204+(p-5)*13]:p<11?[42+(p-7)*24,266-Math.abs(Math.sin(p*7))*5]:[14+(18-p)*3,204];beast('monkey',m[0]+(p<5?p*4:0),m[1],1,{w:p>5&&p<11?w8(t,15):undefined,run:1});if(p>6.4&&p<13)ell(m[0]+11,m[1]-8,3,3,'#f08a2c')}
  // tea, poured from a great height
  {const p=mod(t,8),po=p>2&&p<5;put({c:'#e8e0d0',c2:'#b0a490',beard:2,hair:'#d8d0c8',hat:'zuc',hc:'#f7f2e4',arm:po?[42,8]:'fwd',k:.96},306,250,1);R(306+(po?11:14),250-(po?56:28),6,4,'#d9a84a');if(po)R(334,196,1,34,'#d99a4a');put({c:'#d9732c',c2:'#94481a',bald:1,sit:1,skin:'#d9a87a',arm:mod(t,8)>5?'fwd':'pray',nod:mod(t,8)>5?0:2,shut:mod(t,8)<5?1:0},352,252,-1);put({c:'#3f7a8a',c2:'#28525e',hat:'cone',hc:'#c9a860',sit:1,arm:'fwd',item:'scroll',beard:1,skin:'#e6bc90'},376,256,-1)}
  // a scholar pointing out the stars
  put({c:'#2f5a9c',c2:'#1f3c6a',hat:'turban',hc:'#f0ead8',beard:2,arm:pt||mod(t,12)<8?'up':'down',nod:-2},214,212,-1);put({c:'#f1ead8',c2:'#c9bca0',k:.7,short:1,arm:pt?'up':'back',nod:-3},196,214,1);
  // fire dancers
  [0,1].forEach(i=>{const x=148+i*0+(i?118:0)-(i?0:0),X=i?282:142,an=a*3.6+i*2;put({c:i?'#8a2a5a':'#c06a2a',c2:'#f0c04a',veil:i?'#d9a0c0':undefined,k:.94,arm:[33+F(Math.cos(an)*8),24+F(Math.sin(an)*10)],arm2:[24-F(Math.cos(an)*8),24-F(Math.sin(an)*10)],w:pt?undefined:w8(t+i,6)},X,276,i?-1:1);this['f'+i]=[X,276,an]});
  // travellers on the road
  {const x=W+60-mod(t*10,W+240);beast('donkey',x,266,-1,{w:w8(t,8),cloth:'#8a5a34'});walker({c:'#7a4a8c',c2:'#51305f',hat:'fedora',hc:'#3a2a24',beard:1,arm:'fwd',item:'staff'},{x:x-24,d:-1,w:w8(t,8)},270);walker({c:'#f4f0e4',c2:'#cfc6b4',veil:'#ffffff',k:.92},{x:x+30,d:-1,w:w8(t+.3,8)},270)}
  {const p=pace(t,13,390,446,10);beast('cat',p.x,280,p.d,{w:p.w,c:'#6a6470',c2:'#3a3540'})}
  // him, alone, throwing
  {const p=mod(t,7),th=p<1.2;R(TBL[0]+24-8,TBL[1]-6,16,8,'#4a2c26');devil(TBL[0]+24,TBL[1]+2,{sit:1,d:-1,arm:th?'fwd':'lap',to:-1,wall:[286,80,176,166],front:mod(t,35)>30?1:undefined});[0,1].forEach(i=>{const x=TBL[0]+4-i*8-(th?(1-p/1.2)*-9:0),y=TBL[1]-19-(th?Math.abs(Math.sin(p*7))*7:0);R(x,y,4,4,'#f3ead2');R(x+(th?rnd(F(a*9))*3:1),y+1,1,1,RED);R(x+2,y+2,1,1,RED)})}
  if(r!=null&&r>9){const x=r<13?W-6:W+20-lin(r,13,19)*190;if(r>13){shade(x,292,18,'#1a1420');beast('tiger',x,292,-1,{w:r<18.4?w8(t,7):undefined,lie:r>18.4?1:undefined,run:1,k:1.15})}}
 },
 light(t,a,S){const r=S.rare;base('#5a5c96');[[308,107],[344,107],[412,107],[446,107],[306,169],[334,169],[416,169],[444,169]].forEach(([x,y],i)=>shine(x,y,34,'#ffb050',.6));shine(374,190,60,'#ffb050',.7);
  for(let i=0;i<9;i++)shine(16+i*31,176+Math.sin(i/8*Math.PI)*16+Math.sin(a+i)*1.5,46,['#ffb050','#ff7a50','#ffd070'][i%3],.62);shine(330,232,52,'#ffb860',.5);
  [0,1].forEach(i=>{const f=this['f'+i];if(f)shine(f[0],f[1]-28,70,'#ff9a40',.85*flick(a,i))});shine(TBL[0],TBL[1]-20,30,'#c06a50',.5);if(r!=null&&r>2&&r<5)shine(240,40,300,'#8fa8ff',Math.sin((r-2)/3*Math.PI)*.8)},
 after(t,a,S){const r=S.rare;stars.forEach(([x,y,m],i)=>{if(y>116-(x>286&&x<462?74:0)||x>274&&x<474&&y>42)return;if((i+F(a*2.4))%11)at(.4+m*.6,()=>{R(x,y,1,1,'#fff');if(m>.93){R(x-1,y,3,1,'#cfd8ff');R(x,y-1,1,3,'#cfd8ff')}})});
  // lanterns on a line
  let px=0,py=170;for(let i=0;i<9;i++){const x=16+i*31,y=170+Math.sin(i/8*Math.PI)*16+Math.sin(a+i)*1.5;seg(px,py,x,y,1,'#2a2030');px=x;py=y;const c=['#ffb050','#ff6a4a','#ffd070'][i%3];ell(x,y+7,4,5,c);R(x-1,y+4,2,6,'#fff0c0');R(x-2,y+1,5,1,'#5e3a2c');R(x,y+12,1,3,RED=='x'?0:'#c98f4a')}
  [0,1].forEach(i=>{const f=this['f'+i];if(!f)return;[0,Math.PI].forEach(o=>{for(let j=0;j<7;j++){const an=f[2]-j*.2+o,x=f[0]+Math.cos(an)*22,y=f[1]-30+Math.sin(an)*22;at(1-j/8,()=>ell(x,y,j<2?3:2,j<2?3:2,j<1?'#fff0b0':j<3?'#ffb040':'#e8502a'))}})});
  // moonless sea catches the lamps
  for(let i=0;i<12;i++)at(.5,()=>R(20+rnd(i)*150+Math.sin(a+i)*3,152+rnd(i+4)*30,3,1,'#ffcf7a'));
  for(let i=0;i<14;i++){const x=40+rnd(i)*400+Math.sin(a*.6+i)*14,y=196+rnd(i+3)*70+Math.sin(a*.9+i*2)*8;if((F(a*1.5)+i)%4==0)R(x,y,1,1,'#e8ff9a')}
  if(r!=null&&r>2&&r<5.2){const q=(r-2)/3;for(let i=0;i<26;i++){const k=q-i*.012;if(k>0&&k<1)at(1-i/26,()=>R(60+k*350,14+k*64,i<2?4:2,i<2?3:1,i<3?'#fff':'#a8c0ff'))}}
  if(r!=null&&r>8.5&&r<13.4){const bl=mod(r,1.7)<.12;if(!bl)at(span(r,8.5,9.5),()=>{[[462,276],[470,276]].forEach(([x,y])=>{R(x,y,3,2,'#ffe04a');R(x+1,y,1,2,'#1a0c08')});bloom(467,277,18,'#c0a020',.5)})}},
 introShots:[[0,240,146,92],[3.6,240,150,110],[8,240,150,300],[13,240,150,300]],introLen:9,
 rareShots:[[0,240,120,240],[6,240,120,240],[9,430,250,130],[13,430,250,130],[18,350,250,150],[20,336,256,130]],
 shots:[[0,236,250,150],[5,130,214,150],[14,60,226,130],[21,100,140,170],[28,330,226,130],[35,416,232,110],[42,240,250,150],[50,240,150,300],[60,236,250,150]]
};
}
