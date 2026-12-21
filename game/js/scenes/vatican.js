// St. Peter's Square, the night the council opened.
{
const SK=['#f0c49c','#d99a6c','#6b3d22','#b57848','#8a5230'];const COL=['#4a4a5e','#6a4a4a','#3f5a6a','#5a5a44','#6a4a6a','#7a5a3a'];
const mod60=(c,i,v)=>v?{c,c2:dim(c,.65),veil:['#d8ccc0','#3a3444','#8a5a6a'][i%3],skin:SK[i%5]}:{c,c2:dim(c,.65),pants:dim(c,.6),coat:1,tie:'#2a2a3a',skin:SK[i%5],hair:'#2a1c18',hat:i%4==0?'fedora':0,hc:'#2a2630'};
const crowd=[];for(let r=0;r<4;r++)for(let i=0;i<15;i++){const x=22+i*31+(r%2)*15+rnd(r*20+i)*8;if(Math.abs(x-240)>(r==0?24:18)||r==3)crowd.push([x,214+r*17,.62+r*.09,r*20+i,r])}
const OLD=[132,284],CX=240;
SCENES.vatican={
 satan:{c:'#14111a',c2:'#0a080e',sash:RED,cloak:'#0f0c14',hat:'zuc',hc:'#0f0c14',collar:'#f2ece4'},stage:[262,291],stageGlow:'#8a6a48',stageLight:-1,t0:0,
 build(){
  grad(0,0,W,170,['#0a0e2a','#121a40','#1d2857','#2f3a6e']);for(let i=0;i<80;i++)R(rnd(i)*W,rnd(i+90)*110,1,1,rnd(i+4)>.7?'#dfe6ff':'#5a649a');
  R(0,164,W,22,'#3a3a54');for(let i=0;i<30;i++){R(i*16,160-rnd(i)*8,14,12,'#2c2e4c');if(rnd(i+3)>.6)R(i*16+4,164,2,3,'#d9a860')}
  // the dome
  const dome=(x,y,w,h,lead)=>{for(let j=0;j<h;j++){const q=w*Math.sqrt(1-((h-j)/h)**2);for(let i=-q;i<q;i++){const v=(i+q)/(2*q);const rib=Math.abs(mod(v*7,1)-.5)<.12;R(x+i,y+j,1,1,rib?'#b9c4d4':v<.25?'#8a9ab4':v>.72?'#4f5c7c':bay(F(x+i),y+j)>v?'#7a8aa8':'#66759a')}}};
  dome(240,28,38,42);R(233,10,14,18,'#c9c4c8');R(231,8,18,3,'#e8e2dc');poly([[233,8],[240,0],[247,8]],'#8a9ab4');R(200,70,80,12,'#d9d0c8');for(let i=0;i<13;i++){R(201+i*6,71,3,10,'#8a8290')}R(196,82,88,5,'#efe6da');
  dome(172,74,14,14);dome(308,74,14,14);R(158,88,28,6,'#c9c0ba');R(294,88,28,6,'#c9c0ba');
  // the front
  wall(136,94,208,66,'#d9ccbb','#f2e8da','#a89a90',3,.03);R(130,92,220,4,'#f7eee0');R(130,96,220,2,'#8a7f80');for(let i=0;i<13;i++){const x=136+i*17;ell(x+2,86,2,3,'#cfc6be');R(x,86,5,7,'#cfc6be')}
  for(let i=0;i<9;i++){const x=142+i*24;R(x,102,6,58,'#efe4d4');R(x+4,102,2,58,'#a89a90');R(x-2,100,10,3,'#f7eee0');R(x-1,157,8,3,'#f7eee0')}
  poly([[196,96],[240,84],[284,96]],'#e8dccc');poly([[204,95],[240,86],[276,95]],'#b0a298');
  for(let i=0;i<8;i++){const x=152+i*24;R(x,108,11,14,'#4a4456');R(x,108,11,2,'#f7eee0');R(x,132,11,28,i==3||i==4?'#ffcf80':'#3a3444')}R(232,128,16,32,'#ffdc98');
  // steps
  for(let i=0;i<6;i++){R(150-i*7,160+i*4,180+i*14,4,i%2?'#a89c98':'#c4b8b0')}
  // the palace on the right, with one window
  wall(384,58,96,120,'#b58a6a','#d0a684','#86644f',8,.03);R(380,54,100,5,'#d9b890');for(let j=0;j<3;j++)for(let i=0;i<4;i++){const x=392+i*23,y=68+j*30;R(x-1,y-2,13,20,'#e0c8a8');R(x,y,11,17,'#33303f')}
  // colonnades, both arms
  [-1,1].forEach(z=>{for(let i=0;i<13;i++){const x=240+z*(112+i*11.5+i*i*.15),y=168+i*3.1,h=30+i*1.7,w=4+i*.25;R(x-5,y-h-6,12+i*.4,6,'#d9cec0');R(x-w/2,y-h,w,h,'#c4b8ac');R(x-w/2,y-h,1.5,h,'#efe6da');R(x+w/2-1,y-h,1,h,'#857b80');R(x-1,y-h-13,3,7,'#b9aea8')}});
  // the piazza
  for(let y=184;y<H;y++)for(let x=0;x<W;x++){const v=(y-184)/116,i=v*3;R(x,y,1,1,['#5a586a','#666274','#5c586a','#4a475a'][Math.min(3,Math.floor(i)+(i%1>bay(x,y)?1:0))]);if(rnd(x*1.7+y*5.9)>.986)R(x,y,2,1,'#8a869a')}
  for(let i=-7;i<8;i++)seg(240+i*20,184,240+i*88,H,1,'#7d788c');[192,206,226,254,290].forEach(y=>R(0,y,W,1,'#7d788c'));
  // obelisk, fountains
  poly([[236,212],[238,122],[240,114],[242,122],[245,212]],'#b9a59a');poly([[242,122],[245,212],[242,212],[240,114]],'#7f7078');R(231,206,18,9,'#a89c98');R(228,212,24,4,'#c4b8b0');R(238.5,104,2,11,'#e8c25a');R(236,107,7,2,'#e8c25a');
  [100,380].forEach(x=>{ell(x,214,24,6,'#a89c98');ell(x,212,21,4,'#3a5a7a');R(x-2,190,5,22,'#b9aea8');ell(x,190,11,3,'#c4b8b0');ell(x,189,9,2,'#4a6a8a')});
  // lamp post with its climber's bar
  [[58,226],[424,226]].forEach(([x,y])=>{R(x,y-66,3,66,'#1a1822');R(x-9,y-66,21,2,'#1a1822');R(x-4,y-1,11,3,'#1a1822')});
 },
 satAt:()=>[404,284],
 render(t,a,S){const r=S.rare,fl=r!=null&&r>1&&r<8,spread=r!=null&&r>8?1:clamp((t-4)/70);
  // the bishops go in, two by two, for a very long time
  for(let i=0;i<16;i++){const q=mod(t*.035+i/16,1),x=CX+(1-q)*(i%2?1:-1)*(9),y=212-q*46,k=.6-q*.22;if(Math.abs(x-240)<30&&y>164)put({c:'#f4efe6',c2:'#cfc6ba',hat:'mitre',hc:'#fdf8ee',stole:i%4==0?'#c9a04a':undefined,k,w:w8(t+i,6),arm:'pray',skin:SK[i%5]},x+(i%2?9:-9),y,i%2?-1:1)}
  // Swiss guards
  [[214,202,1],[268,202,-1]].forEach(([x,y,d])=>{put({c:'#3a5ab0',c2:'#e8b43a',short:1,helm:'#d9402e',k:.72,sash:'#d9402e'},x,y,d);R(x+d*8,154,1,48,'#7a5a3a');poly([[x+d*8-3,158],[x+d*8,148],[x+d*8+3,158]],'#dfe6f0')});
  // the window, and the man who comes to it
  {const p=r!=null?(r<9?1:0):span(mod(t,70),30,33)-span(mod(t,70),58,61);R(415,68,11,17,'#ffdf98');if(p>0)clip(415,60,11,25,()=>{put({c:'#fdf8ee',c2:'#e0d6c8',hat:'zuc',hc:'#fff',hair:'#e6e0da',k:.42,front:1,arm:mod(t,3)<1.5?'up':'wide'},420,92-p*2,1)});if(p>0)poly([[413,86],[428,86],[428,96],[413,96]],'#b8202e');this.pope=p}
  // the crowd; the light goes from one candle to the next
  const lit=[];crowd.forEach(([x,y,k,i,row])=>{if(S.cast&&row==3&&Math.abs(x-S.sc.stage[0])<70)return;if(row==3&&Math.abs(x-404)<44)return;if(row==3&&Math.abs(x-OLD[0])<24)return;const d=(Math.abs(x-240)/240*.6+(3-row)*.1),on=spread>d,out=r!=null&&i==47&&r>10&&r<15.5,v=rnd(i)>.5;const o={...mod60(COL[i%6],i,v),k,arm:out&&r<13?'down':'fwd',item:'candle',nod:out?2:mod(F(t*.5+i*1.7),6)==0?-1:0};const re=r!=null&&i==48&&r>12.6&&r<15.5;if(re){o.arm='wide'}put(o,x,y,x<240?1:-1);const hx=x+(x<240?1:-1)*13*k,hy=y-31*k;if(on&&!out)lit.push([hx,hy,k,i])});this.lit=lit;
  // child on the lamp post
  put({...mod60('#a8503a',1,0),hat:0,k:.6,arm:'up',arm2:mod(t,4)<2?'fwd':'up',short:0},60,196,1);put({...mod60('#4a4a5e',1,0),k:.9,arm:'up',nod:-2,hat:0},76,242,-1);
  // photographers
  [[336,250],[176,246]].forEach(([x,y],i)=>put({...mod60('#4a4438',0,0),k:.92,arm:'fwd',item:'camera',kneel:i?1:undefined},x,y,x>240?-1:1));
  // a priest walking and reading; a couple
  {const p=pace(t,37,352,296,5);walker({c:'#17151d',c2:'#0a080e',collar:'#f2ece4',k:.96,arm:'fwd',item:'book',nod:2,hat:'fedora',hc:'#17151d'},p,272)}
  // the old woman with her back to all of it
  put({c:'#2a2630',c2:'#17151d',veil:'#1f1b26',k:.98,kneel:1,arm:'pray',item:'rosary',shut:1,nod:2+(mod(t,7)>5?1:0),skin:'#d9b090'},OLD[0],OLD[1],-1);
  // pigeons that should be asleep
  for(let i=0;i<9;i++)pigeon(196+rnd(i)*70+Math.sin(t*.3+i)*5,258+rnd(i+4)*10,t,i,i%3?'#8a8aa0':'#e0dce8');
  // he is already seated, with his notes
  R(392,262,2,24,'#5a3a24');R(414,262,2,24,'#5a3a24');R(390,270,28,3,'#8a5a34');devil(404,284,{sit:1,d:-1,to:-1,wall:[250,184,W-250,96],arm:'fwd',item:'paper',front:mod(t,31)>26?1:undefined});for(let i=0;i<5;i++)R(424,280-i*2,14,2,i%2?'#e0d8c4':'#f7f0de');
  if(r!=null&&r>15){const q=span(r,15,17.5);this.dove=[250+q*180,120+q*148,q]}else this.dove=null;
 },
 light(t,a,S){const r=S.rare,f=r==null?0:span(r,1,3)-span(r,7,10);base(mix('#565e98','#a07a70',f*.6));shine(378,36,150,'#8a9ae0',.55);shine(240,140,110,'#ffc888',.8);shine(420,78,50,'#ffc070',.5+.5*(this.pope||0));[[58,160],[424,160]].forEach(([x,y])=>shine(x,y,52,'#ffd8a0',.7));shine(380,200,40,'#7aa0d0',.4);shine(100,200,40,'#7aa0d0',.4);(this.lit||[]).forEach(([x,y,k,i])=>shine(x,y,30*k+6,'#ffb060',.7*flick(a,i)));if(f>0)shine(240,60,240,'#ff8a40',f)},
 after(t,a,S){const r=S.rare,f=r==null?0:span(r,1,3)-span(r,7,10);
  bloom(378,34,54,'#8a9ae8',.7);ell(378,34,14,14,'#fdf6e0');ell(382,30,4,3,'#e0d8c8');ell(373,39,3,2,'#e0d8c8');ell(376,28,2,1,'#e0d8c8');for(let i=0;i<4;i++){const x=mod(i*150+a*3,W+120)-60;at(.35,()=>R(x,28+i*13,60+i*10,3,'#5a689c'))}
  (this.lit||[]).forEach(([x,y,k,i])=>{const f=F(a*9+i*3);const w=rnd(f)>.5?1:0;R(x-1,y-11*k,2,3,'#ff9a3c');R(x-1+w,y-13*k,1,3,'#ffe89a')});
  [[50,158],[68,158],[416,158],[434,158]].forEach(([x,y])=>{ell(x,y,3,3,'#fff0c8');bloom(x,y,16,'#ffd890',.5)});
  [100,380].forEach((X,z)=>{for(let i=0;i<34;i++){const p=mod(a*.9+rnd(i+z*40),1),s=(rnd(i+9)-.5)*2;R(X+s*24*p,188-Math.sin(p*2.6)*30+p*p*26,1,2,i%3?'#cfe4ff':'#fff')}for(let i=0;i<6;i++)R(X-18+rnd(i+F(a*4))*36,211+rnd(i)*4,4,1,'#a8c8f0')});
  // flashbulbs
  for(let i=0;i<5;i++){const s=F(a*2.3+i*.4),x=[336,176,30+rnd(s+i)*420,60+rnd(s+i+9)*360,336][i],y=i==0||i==4?222:i==1?232:204+rnd(s)*30;if(rnd(s*3+i)>.8&&mod(a*2.3+i*.4,1)<.16){bloom(x,y,30,'#e8f0ff',1);ell(x,y,2,2,'#fff')}}
  if(f>0){bloom(240,40,120,'#ff6a20',f*.6);for(let i=0;i<23;i++){const x=150+i*8.2,b=92-Math.max(0,1-Math.abs(x-240)/42)*66;flame(x+Math.sin(a*2+i)*2,b-3-Math.sin(a+i)*3,(6+rnd(i)*5)*f,a,i)}}
  if(this.dove){const[x,y,q]=this.dove;if(q<1){bird(x,y,a*1.3,'#fff',1.6,0);bloom(x,y,20,'#fff0d0',.4)}else{ell(431,267,4,3,'#fff');R(434,262,3,3,'#fff');R(437,263,1,1,'#e8a04a');R(425,266,3,1,'#dfe0ea')}}
  for(let i=0;i<12;i++){const p=mod(a*.2+rnd(i),1);at(.6*(1-p),()=>R(rnd(i+4)*W,250-p*120,1,1,'#ffcf80'))}},
 introShots:[[0,240,70,120],[4,240,110,170],[8,240,150,300],[13,240,150,300]],introLen:9,
 rareShots:[[0,330,90,170],[3,250,80,180],[8,300,240,120],[10,crowd.find(c=>c[3]==47)?.[0]||240,232,90],[15,crowd.find(c=>c[3]==47)?.[0]||240,232,90],[18,410,250,110],[20,410,254,100]],
 shots:[[0,262,250,150],[6,240,190,150],[14,240,100,180],[22,378,60,140],[29,410,90,110],[36,404,252,120],[42,300,230,150],[50,130,260,110],[57,70,200,130],[64,240,150,300],[72,262,250,150]]
};
}
