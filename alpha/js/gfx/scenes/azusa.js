// The mission on Azusa Street, at night.
{
const SK=['#f0c49c','#6b3d22','#8a5230','#d99a6c','#5a3420','#b57848'];
const gent=(c,i,h='bowler')=>({c,c2:dim(c,.6),pants:dim(c,.7),coat:1,tie:['#8a2f3a','#2f5a7a','#5a6a3a'][i%3]===undefined?0:'#3a4a6a',hat:h,hc:'#1f1b22',skin:SK[i%6],hair:'#1d1210'});
const lady=(c,i,h='lady')=>({c,c2:dim(c,.65),collar:'#f3ece0',hat:h,hc:['#e8dcc0','#3a2a34','#8a4a5a'][i%3],band:['#e8909a','#e8c04a','#7ab0d0'][i%3],skin:SK[i%6],hair:'#2a1a14',bun:1});
const BX=170,BW=150,BY=112;
SCENES.azusa={
 satan:{c:'#17151d',c2:'#0c0a10',pants:'#121017',coat:1,tie:RED,sash:0,hat:'fedora',hc:'#121017',band:RED},stage:[214,289],stageGlow:'#d0a888',stageLight:-1,t0:0,
 build(){
  grad(0,0,W,190,['#090c26','#101640','#1b2459','#2a3170','#443a74']);for(let i=0;i<70;i++)R(rnd(i)*W,rnd(i+80)*120,1,1,rnd(i+4)>.6?'#cfd8ff':'#6a74b0');
  // a low moon, and thin cloud
  ell(66,38,12,12,'#f6ecd2');ell(70,35,3,2,'#dccfb2');ell(62,42,2,2,'#dccfb2');ell(65,33,2,1,'#dccfb2');for(let i=0;i<9;i++)at(.35,()=>{const x=rnd(i+31)*W,y=44+rnd(i+12)*50;R(x-30,y,60+rnd(i)*70,2,'#4a4f8c');R(x-14,y-2,34+rnd(i)*40,2,'#5f64a0')});
  // the town behind
  for(let i=0;i<16;i++){const x=i*32-10+rnd(i)*10,h=26+rnd(i+4)*46,w=24+rnd(i+7)*18;R(x,186-h,w,h,i%2?'#151a3e':'#1b2048');R(x,186-h,w,1,'#343c74');for(let j=0;j<5;j++)if(rnd(i*7+j)>.5)R(x+4+(j%3)*7,192-h+(j/3|0)*10,3,4,'#d9a04a')}
  seg(0,96,W,92,1,'#2a2a4a');seg(0,104,W,100,1,'#2a2a4a');[[52],[366],[470]].forEach(([x])=>{R(x,84,3,110,'#2a2028');R(x-9,92,21,2,'#2a2028')});
  // livery stable on the left, store on the right
  wall(0,128,120,66,'#5a4238','#75584a','#3c2b28',3);poly([[-6,130],[60,102],[126,130]],'#33283a');R(20,150,38,44,'#231a1e');R(18,148,42,2,'#8a6a50');for(let i=0;i<3;i++)seg(20+i*19,150,20+i*19,194,1,'#4a3630');R(74,140,34,10,'#8a7a60');word('HAY',80,141,2,'#33241f');
  wall(376,122,110,72,'#6a4a44','#87625a','#46302f',6);R(372,116,112,7,'#33283a');R(388,140,36,34,'#2a2434');R(390,142,32,30,'#4a4a6a');R(436,142,18,52,'#33242a');R(384,132,74,4,'#a8603a');
  // boards and street
  R(0,190,W,6,'#4a3a3e');R(0,190,W,1,'#8a7068');for(let x=0;x<W;x+=9)R(x,191,1,5,'#2f2428');
  for(let y=196;y<H;y++)for(let x=0;x<W;x++){const v=(y-196)/104,i=v*3,n=rnd(x*1.9+y*7.3);R(x,y,1,1,n>.993?'#77604c':n<.008?'#3a2c2a':tone(['#5a4438','#6a5040','#5e4638','#4c382f'],i,x,y))}
  R(0,214,W,2,'#8a8c9c');R(0,216,W,1,'#33283a');R(0,226,W,2,'#8a8c9c');R(0,228,W,1,'#33283a');for(let i=0;i<34;i++){const y=236+rnd(i)*60;R(rnd(i+4)*W,y,16+rnd(i)*40,1,i%2?'#7a604c':'#3a2a28')}
  // gas lamp
  R(130,146,3,60,'#1f1b22');R(126,204,11,3,'#1f1b22');R(126,132,11,14,'#2a2630');R(128,134,7,11,'#ffe0a0');poly([[124,133],[131.5,126],[139,133]],'#1f1b22');
 },
 satAt:()=>[428,290],
 render(t,a,S){const r=S.rare,sing=r!=null&&r<6?1.6:.6+Math.max(0,wave(t,26))*1.0,sw=NOW.up?0:Math.sin(t*2.6)*sing;
  // the mission, swaying
  g.save();g.translate(sw,0);const o=s=>s;
  R(BX,BY,BW,82,'#cfc6b4');for(let y=BY;y<194;y+=5){R(BX,y,BW,1,'#a89f90');R(BX,y+1,BW,1,'#e8e0cf')}R(BX,BY,2,82,'#efe8d8');R(BX+BW-3,BY,3,82,'#8a8174');
  poly([[BX-8,BY],[BX+14,BY-26],[BX+BW-14,BY-26],[BX+BW+8,BY]],'#5a4a48');for(let y=BY-24;y<BY;y+=4)R(BX-8+(BY-y)*.85,y,BW+16-(BY-y)*1.7,1,'#74605a');R(BX-9,BY-1,BW+18,3,'#8a7a6a');
  // upper windows; below them, people with hands in the air
  [[184,1],[208,0],[232,1],[256,0],[280,1]].forEach(([x,l])=>{R(x-1,122,16,17,'#7a7064');R(x,123,14,15,l?'#ffcf70':'#3a3a54');R(x+6.5,123,1,15,'#7a7064')});
  {const s=ST.sign||'AZUSA STREET',X=BX+BW/2-s.length*4+1;word(s,X,144,2,'#7a2a24');word(s,X,143,2,'#b8402e')}
  [[180,1],[208,1],[268,1],[294,1]].forEach(([x],i)=>{R(x-1,158,22,25,'#7a7064');R(x,159,20,23,'#ffd070');clip(x,159,20,23,()=>{for(let j=0;j<3;j++){const u=x+3+j*7,h=Math.abs(Math.sin(t*2.6+i+j*1.3))*4;R(u-2,172-h*.4,5,12,'#a8582e');ell(u,169-h*.4,2,2,'#a8582e');if((i+j)%2){seg(u-2,173,u-4,163-h,1,'#a8582e');seg(u+2,173,u+4,163-h,1,'#a8582e')}}});R(x+9.5,159,1,23,'#7a7064')});
  R(236,156,28,38,'#7a7064');R(238,158,24,36,'#ffe0a0');const op=.5+.5*Math.min(1,Math.abs(wave(t,9)));R(238,158,8*op,36,'#8a5a3a');R(262-8*op,158,8*op,36,'#8a5a3a');g.restore();
  // the preacher at the door greets everyone; the tambourine
  put({...gent('#2a2630',4,0),beard:1,k:.82,arm:mod(t,5)<2?'wide':'fwd',item:mod(t,5)<2?0:'book'},250,196,-1);put({...lady('#e8e0d0',1,0),k:.86,arm:[38,mod(t,.76)<.38?18:26],item:'tamb',w:S.up>0?undefined:w8(t,5)},222,203,1);
  put({...gent('#5a4a3a',5,0),k:.84,arm:'up',arm2:mod(t,2)<1?'up':[24,12],nod:-2,shut:1},284,203,-1);
  // families arriving
  for(let i=0;i<4;i++){const P=34,p=mod(t+i*8.5,P)/P,L=i%2,x=L?-60+p*2*284:W+60-p*2*270;if(p<.5){const y=209-p*14;[[0,lady(['#6a3a5a','#3a5a6a','#7a5a3a','#4a5a3a'][i],i),.88],[18,gent(['#4a4038','#33405a','#5a3a34','#3a3a44'][i],i+1,i%2?'bowler':'cap'),.9],[-13,{...gent('#6a5a44',i,'cap'),pants:'#3a342e'},.58]].forEach(([dx,q,k])=>walker({...q,k,arm:dx==18?'fwd':'down',item:dx==0&&i==1?'book':undefined},{x:x-(L?1:-1)*dx,d:L?1:-1,w:w8(t+dx*.03+i,8)},y+(k<.7?1:0)))}}
  // streetcar, throwing sparks
  {const p=mod(t,44),x=W+80-p*46;this.car=x;if(x>-140){R(x-56,176,112,40,'#a8402f');R(x-56,176,112,3,'#d9705a');R(x-60,170,120,7,'#e8d8b0');for(let i=0;i<6;i++){R(x-50+i*17,182,13,16,'#ffd98a');if(i%2==0){R(x-46+i*17,188,6,10,'#5a3a34');ell(x-43+i*17,186,3,3,'#5a3a34')}}R(x-56,202,112,2,'#e8c04a');[-36,36].forEach(z=>{ell(x+z,217,6,6,'#1a1620');ell(x+z,217,2,2,'#6a6474')});seg(x+4,170,x+30,97,1,'#1f1b22')}}
  // boy at the knothole
  {const h=mod(t,16);put({...gent('#7a5a3a',1,'cap'),k:.62,arm:h>12?'up':'fwd',nod:h>12?-1:1},322,204,h>12?1:-1);if(h>12)put({...gent('#4a5a6a',0,'cap'),k:.6,arm:'fwd',w:w8(t,12)},352-(h-12)*4,205,-1)}
  // crates outside, a cripple's story when the time comes
  if(r!=null&&r>7){const st=r>13;put({...lady('#4a5a7a',4,0),veil:0,k:.95,arm:st?'up':'fwd',item:st?0:'crutch',arm2:st?'up':undefined,nod:st?-2:1,w:r>15&&r<19?w8(t,8):undefined},r<15?300:300-(r-15)*14,226,-1);if(st){seg(306,226,318,220,2,'#a8794a');R(315,217,6,3,'#c99a62')}}else{put({...lady('#4a5a7a',4,0),k:.95,sit:1,arm:'pray',item:0,nod:1,shut:1},300,222,-1);seg(308,224,312,200,2,'#a8794a');R(308,199,8,2,'#c99a62')}
  // the skeptic
  {const p=mod(t,42);const s={...gent('#3a3f55',0,'bowler'),k:.94};if(p<10)walker({...s,arm:p>6?'fist':'down',nod:p>6&&mod(t,.6)<.3?-1:0},{x:Math.min(150,-20+p*28),d:1,w:p<6?w8(t,8):undefined},232);else if(p<16)walker(s,{x:150+(p-10)*16,d:1,w:w8(t,7)},232-(p-10)*5);else if(p>30){walker({...s,hat:0,arm:'head',nod:2,tear:1,shut:1},{x:246-(p-30)*22,d:-1,w:w8(t,6)},206+(p-30)*2.5)}}
  // horse, buggy, dog
  {const c=Math.abs(this.car-74)<70,rr=c&&!NOW.up;const x=60;R(x-56,232,34,3,'#2a2028');R(x-54,214,30,18,'#33242a');poly([[x-58,214],[x-52,200],[x-24,200],[x-20,214]],'#1a1620');ell(x-46,238,9,9,'#1f1a20');ell(x-46,238,6,6,'#6a4a38');ell(x-46,238,2,2,'#1f1a20');seg(x-24,228,x-6,222,2,'#4a3428');beast('horse',x+12,246,1,{head:rr?'up':mod(t,9)>6?'down':undefined,rear:rr?1:undefined,w:rr?w8(t,14):undefined,run:1});put({...gent('#4a3a30',3,'fedora'),k:.92,arm:rr?'up':'fwd'},x+48,250,-1)}
  {const hw=mod(t,11)>7;beast('dog',352,250,1,{head:hw?'up':undefined,c:'#4a3a34',c2:'#1f1a1a',wag:F(wave(t,.5)*2)});if(hw)for(let i=0;i<3;i++)at(1-mod(a+i/3,1),()=>R(368+mod(a+i/3,1)*10,228-mod(a+i/3,1)*8,3,1,'#cfd8ff'))}
  // two reporters
  put({...gent('#6a5a44',0,'fedora'),k:.94,arm:[37,30+F(Math.sin(t*9))],item:'paper',nod:1},384,240,-1);
  devil(428,290,{arm:mod(t,29)>24?[33,13]:'back',to:-1,wall:[300,120,W-300,150],front:mod(t,29)<21?undefined:1,d:-1,k:1.04});
  this.sw=sw},
 light(t,a,S){const r=S.rare,f=r==null?0:span(r,.5,3)-span(r,16,20)*.6;base(mix('#7a7eba','#957484',f*.6));shine(66,38,120,'#6a78c8',.5);[190,218,250,278,304].forEach((x,i)=>shine(x+(x-245)*.35,226,46,'#ff9a48',.5));shine(131,140,78,'#ffc070',.95*flick(a,1));shine(250,178,96,'#ffb860',.95);[190,218,278,304].forEach((x,i)=>shine(x,172,40,'#ffb050',.6+.15*Math.sin(t*2.6+i)));shine(74,170,40,'#c07a40',.4);if(this.car>-100)shine(this.car,188,70,'#ffd090',.6);
  const w=.35+.35*Math.max(0,wave(t,26));shine(245,86,130,'#ff8030',Math.max(f,w*.6)*flick(a,3));if(r!=null&&r>9)shine(r<15?300:300-(r-15)*14,190,60,'#ffb050',span(r,9,11));lx.globalCompositeOperation='multiply';lx.drawImage(vig(),0,0);lx.globalCompositeOperation='lighter'},
 after(t,a,S){const r=S.rare,f=r==null?0:span(r,.5,3)-span(r,16,20)*.6,w=Math.max(f*1.5,.35+.45*Math.max(0,wave(t,26)));
  // fire over the roof, and nothing burns
  bloom(245,70,96,'#ff6a20',.5*w);for(let i=0;i<17;i++){const x=180+i*8.2,h=(8+Math.sin(i*1.9)*3)*w*(1-Math.abs(i-8)/13);if(h>1)flame(x+Math.sin(a*2+i)*2,88-Math.abs(i-8)*.3-Math.sin(a*1.3+i)*3-w*4,h,a,i)}for(let i=0;i<20;i++){const p=mod(a*.35+rnd(i),1);at((1-p)*w,()=>R(180+rnd(i+4)*130+Math.sin(p*8+i)*6,86-p*76,1,2,'#ffd070'))}
  bloom(66,38,40,'#8a9ae8',.55);
  // the windows lie down in the street
  [189,217,250,277,303].forEach((x,i)=>{for(let j=0;j<11;j++){const y=231+j*5,w=(15-j)*(.75+.25*Math.sin(a*1.6+i*2+j));if(w>0)at(.17*(1-j/11),()=>R(x+(x-245)*(j*.035)-w/2,y,w,2,'#ffc46a'))}});
  // moths at the lamp
  for(let i=0;i<6;i++){const q=a*(2+rnd(i))+i;R(131+Math.cos(q)*(7+rnd(i+2)*8),139+Math.sin(q*1.7)*9,2,1,F(a*12+i)%2?'#fff3d0':'#c9b48c')}
  bloom(131,139,20,'#ffd890',.5);
  // sparks from the wire
  if(this.car>-60&&this.car<W&&F(a*3)%3==0){const x=this.car+30;for(let i=0;i<9;i++){const p=mod(a*2+rnd(i),1);R(x+(rnd(i+3)-.5)*26*p,97+p*p*30,1,2,p<.4?'#fff':'#8ac0ff')}bloom(x,97,24,'#8ac0ff',.7)}
  // notes on the air
  for(let i=0;i<5;i++){const p=mod(a*.16+i/5,1),x=222+Math.sin(p*7+i*2)*22+i*14,y=156-p*70;at(.8*(1-p),()=>{ell(x,y,1.5,1.5,'#ffe6b0');R(x+1,y-6,1,6,'#ffe6b0')})}
  if(r!=null&&r>9){const x=r<15?300:300-(r-15)*14,k=span(r,9,11);bloom(x,176,34,'#ffb040',k*.8);flame(x+1,182-(1-k)*50,6,a,3)}
  // steam off the horse, not off him
  for(let i=0;i<3;i++){const p=mod(a*.4+i/3,1);at(.4*(1-p),()=>ell(106+p*10,214-p*8,2+p*4,1+p*2,'#cfd8ff'))}},
 introShots:[[0,246,150,84],[3.6,246,146,100],[8,240,150,300],[13,240,150,300]],introLen:9,
 rareShots:[[0,245,110,170],[7,245,100,170],[10,298,196,100],[15,296,196,100],[20,240,180,200]],
 shots:[[0,214,250,150],[5,250,170,130],[14,245,80,150],[20,320,196,110],[27,90,220,150],[35,270,190,120],[42,404,240,130],[48,240,150,300],[56,214,250,150]]
};
let V;const vig=()=>{if(V)return V;V=mk(W,H);const x=V.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,W,H);const G=x.createRadialGradient(440,300,20,440,300,130);G.addColorStop(0,'#4a4a70');G.addColorStop(1,'#ffffff');x.fillStyle=G;x.fillRect(0,0,W,H);return V};
}
