// The council hall. Rows of bishops, an emperor, and an open book on the best seat in the room.
{
const SK=['#f0c49c','#d99a6c','#b57848','#8a5230'],HR=['#3a2620','#8d8478','#d8d0c8','#5b3a24','#e6e0da'];
const LC=['#7a2f3a','#8a4a2f','#6e2a4a','#94603a'],RC=['#2f4a7a','#2f6a6a','#3f3f7a','#4a6a8a'];
// three tiers a side: [x, y, scale, side, index]
const seats=[];[[0,150,.66,7],[1,178,.74,7],[2,208,.84,6]].forEach(([r,y,k,n])=>{for(let i=0;i<n;i++)[-1,1].forEach(z=>{const x=240+z*(76+r*4+i*(22+r*3.4));seats.push([x,y,k,z,seats.length,r,i])})});
const EMPTY=seats.findIndex(s=>s[3]<0&&s[5]==2&&s[6]==4),HIS=seats.findIndex(s=>s[3]>0&&s[5]==2&&s[6]==2),SLEEP=seats.findIndex(s=>s[3]<0&&s[5]==2&&s[6]==2);
const lampX=[96,172,308,384];
SCENES.council={
 satan:{c:'#1c1626',c2:'#0f0b16',pall:RED,sash:0,beard:0,hair:'#120c14'},stage:[240,289],stageGlow:'#8a6a4a',stageLight:-1,t0:0,
 build(){
  wall(0,0,W,216,'#8a6a7a','#a8879a','#6a4a60',3,.03);
  for(let y=0;y<200;y+=14)for(let x=(y/14%2)*16;x<W;x+=32){R(x,y,31,1,'#a08094');R(x+31,y,1,14,'#6e5066')}
  // gold apse
  for(let y=8;y<150;y++)for(let x=170;x<311;x++){const d=((x-240)/70)**2+(Math.min(0,y-78)/70)**2;if(d<1){const v=(1-d)*2.4+Math.sin(x*.9)*.12+Math.cos(y*1.1)*.12;const i=v+bay(x,y)-.5;R(x,y,1,1,['#7a4a24','#a8702e','#d99a34','#f2c04a'][clamp(Math.floor(i+.6),0,3)])}else if(d<1.12)R(x,y,1,1,(x+y)%6<3?'#3f6fae':'#f2e2c0')}
  // a plain cross and two palm trees in the mosaic
  R(237,30,6,52,'#fff3c4');R(224,42,32,6,'#fff3c4');R(238,31,4,50,'#e8573a');R(225,43,30,4,'#e8573a');[[-44,1],[44,-1]].forEach(([d])=>{seg(240+d,104,240+d,72,2,'#5e7a3a');for(let i=0;i<7;i++){const a=-Math.PI*(i/6);seg(240+d,72,240+d+Math.cos(a)*13,72+Math.sin(a)*8+3,1,'#7a9c44')}});
  for(let i=0;i<30;i++)R(180+rnd(i)*120,96+rnd(i+4)*14,3,1,i%2?'#4f8a5a':'#7ab06a');
  // windows
  [[30,1],[118,1],[340,1],[428,1]].forEach(([x])=>{R(x,24,24,58,'#5e4258');ell(x+11.5,24,12,10,'#5e4258');R(x+3,26,18,54,'#cfe0f0');ell(x+11.5,26,9,8,'#cfe0f0');R(x+11,18,2,62,'#5e4258');for(let y=34;y<80;y+=11)R(x+3,y,18,1,'#5e4258');R(x-2,82,28,3,'#c9a8b4')});
  // great columns
  [[2,14],[66,14],[154,13],[313,13],[400,14],[464,14]].forEach(([x,w])=>{for(let y=0;y<220;y++)for(let i=0;i<w;i++){const v=i/w,n=rnd(x+i*.7+y*.13)+Math.sin((y+i*3)*.09+x)*.3;R(x+i,y,1,1,v<.18?'#a8d0b8':v>.75?'#2f5a50':n>.95?'#8ac0a8':n<.05?'#2f5a50':'#4f8a78')}R(x-3,96,w+6,6,'#f2cf62');R(x-3,102,w+6,2,'#8a5a24')});
  R(0,0,W,6,'#d9a84a');for(let i=0;i<W;i+=8)R(i,2,4,2,'#8a3a4a');
  // marble floor
  for(let y=214;y<H;y++)for(let x=0;x<W;x++){const v=(y-214)/86;R(x,y,1,1,tone(['#8f7a86','#a08c98','#8a7482'],v*2,x,y))}
  [214,222,233,248,268,294].forEach((y,j,l)=>{R(0,y,W,1,'#c0aab8');const y2=l[j+1]||330;for(let i=-9;i<10;i++){const x0=240+i*(24+j*11),x1=240+i*(24+(j+1)*11);seg(x0,y,x1,y2,1,'#6e5866');if((i+j)%2==0)poly([[x0+1,y+1],[x0+23+j*11,y+1],[x1+23+(j+1)*11,y2],[x1+1,y2]],j%2?'#7a3f4a':'#5a4a6e')}});
  // benches
  [[150,.66],[178,.74],[208,.84]].forEach(([y,k],r)=>[-1,1].forEach(z=>{const x0=z<0?0:240+56+r*2,x1=z<0?240-56-r*2:W;R(x0,y-9,x1-x0,16,'#6b4430');R(x0,y-9,x1-x0,2,'#b07a4c');R(x0,y+6,x1-x0,r==2?10:12,'#4a2c26');for(let x=x0;x<x1;x+=11)R(x,y-6,1,12,'#50302a')}));
  // the seat of honour, with the open book
  R(222,150,36,6,'#d9a84a');R(218,156,44,5,'#a8702e');R(214,161,52,5,'#d9a84a');R(210,166,60,6,'#8a5a24');R(225,104,30,46,'#8a2434');R(222,100,36,5,'#f2cf62');R(222,100,4,52,'#f2cf62');R(254,100,4,52,'#f2cf62');R(228,132,24,18,'#c03a4a');R(228,132,24,3,'#e8707a');
 },
 satAt:()=>[seats[HIS][0],seats[HIS][1]],
 render(t,a,S){const r=S.rare,v=mod(t,26),vL=v>7&&v<11.5,vR=v>13&&v<17.5,storm=v>19&&v<24,wind=r!=null&&r>13.5;
  // the seats are filled back to front
  seats.forEach(([x,y,k,z,i,row,ix])=>{if(row!=0&&i%1)return;if(i==EMPTY){return}if(i==HIS){devil(x,y,{k,sit:1,d:-1,arm:(vL||vR)&&r==null?'up':'lap',to:-1,wall:[0,0,W,y-6],front:mod(t,33)>27?1:undefined});return}
   const mine=z<0?vL:vR,gone=r!=null&&z>0&&r>8.6+ix*.35&&row==2;if(gone)return;
   const o={c:(z<0?LC:RC)[(i*7)%4],c2:dim((z<0?LC:RC)[(i*7)%4],.6),k,sit:1,pall:i%3?'#f2ecdc':undefined,beard:1+(i%2),hair:HR[(i*3)%5],skin:SK[(i*5)%4],bald:i%4==1?1:undefined,hat:i%4==2?'kalim':undefined,hc:'#1f1a24',arm:mine?'up':storm&&rnd(i+F(t*1.3))>.45?['fist','fwd','up'][F(t*3+i)%3]:mod(F(t*.7+i*1.9),7)==0?'chin':'lap',nod:mod(F(t*.5+i*2.3),6)==0?1:0,look:mod(F(t*.4+i*1.7),5)==0?-1:0};
   if(i==SLEEP&&!wind){o.shut=1;o.nod=3+F(wave(t,4)*.7+.5);o.arm='lap';o.hair='#e6e0da';o.beard=2;o.hat=0}if(wind){o.arm=rnd(i)>.6?'cover':'lap';o.look=0;o.nod=-1}put(o,x,y,-z)});
  // the cat in the empty seat
  {const[x,y]=seats[EMPTY];beast('cat',x,y-8,1,{lie:1,k:1.1,head:wind?'up':undefined,wag:F(wave(t,3)*2)})}
  // the book
  {const y=134;poly([[229,y+6],[240,y+3],[240,y-7],[230,y-5]],'#f7ecd0');poly([[251,y+6],[240,y+3],[240,y-7],[250,y-5]],'#e6d6b0');for(let i=0;i<3;i++){R(232,y-3+i*2,6,1,'#9a7a5a');R(242,y-3+i*2,6,1,'#9a7a5a')}R(236,y-5,2,2,RED=='x'?0:'#b8402e');if(wind){const q=mod(a*3.2,1);for(let i=0;i<3;i++){const z=mod(q+i/3,1)*Math.PI;poly([[240,y+3],[240,y-7],[240+Math.cos(z)*11,y-6-Math.sin(z)*9],[240+Math.cos(z)*11,y+4-Math.sin(z)*9]],i%2?'#fff6de':'#e9dab6')}}}
  // the emperor and his guards
  R(178,186,28,30,'#6a2040');R(176,182,32,5,'#f2cf62');put({c:'#6a2a7a',c2:'#451850',cloak:'#8a2a5a',hat:'crown',beard:1,sit:1,arm:storm?'head':mod(t,9)<3?'chin':'lap',nod:storm?2:0,k:.98,sash:'#f2cf62'},192,214,1);
  [[158,1],[222,-1]].forEach(([x,d])=>{put({c:'#a83a3a',c2:'#6e2222',armor:1,helm:'#f0f0f0',cloak:'#7a1f2a',k:.9},x,222,d);R(x+d*9,160,1,62,'#7a5030');R(x+d*9-1,155,3,7,'#dfe6f0')});
  // two speakers in the middle
  {const q=mod(t,9),sl=r!=null&&r<4.4,h=r!=null&&r>2.4&&r<2.8,left=q<4.4;const tear=r!=null&&r>4.6&&r<9;
   put({c:'#7a2f3a',c2:'#4f1c24',pall:'#f2ecdc',beard:2,hair:'#d8d0c8',arm:h?'wide':sl&&r>1.4&&r<2.4?'back':tear?'fwd':wind?'cover':left?(q%1.4<.7?'up':'fist'):'back',look:h?2:0,item:tear&&r<6?'paper':undefined},h?276:sl&&r>1.4?268:252,238,1);
   put({c:'#2f4a7a',c2:'#1f3050',pall:'#f2ecdc',beard:1,arm:sl&&r>2.4?'head':wind?'cover':!left?(q%1.2<.6?'fwd':'wide'):'chin',look:sl&&r>2.4?2:0,nod:sl&&r>2.4&&r<3?-2:0},300+(sl&&r>2.4?4:0),238,-1);
   if(h)for(let i=0;i<8;i++){const an=i*.8;R(292+Math.cos(an)*9,214+Math.sin(an)*9,2,2,'#fff3b0')}
   if(tear&&r>6)for(let i=0;i<22;i++){const p=clamp((r-6)*.6-rnd(i)*.4);if(p>0)R(264+(rnd(i+3)-.5)*70*p,200+p*p*42+Math.sin(p*9+i)*2,3,2,'#f4ecd6')}}
  if(r!=null&&r>8.6)for(let i=0;i<6;i++){const x=290+lin(r,8.6+i*.5,13+i*.5)*230;if(x<W+20)put({c:RC[i%4],c2:dim(RC[i%4],.6),pall:'#f2ecdc',beard:1,arm:i%2?'up':'fist',w:w8(t+i*.2,9),run:1,hat:i%3==0?'kalim':0,hc:'#1f1a24'},x+i*18-40,252+i%2*5,1)}
  // scribes, always behind
  [[112,254,1,0],[372,254,-1,1]].forEach(([x,y,d,i])=>{if(!(r!=null&&i&&r>8&&r<14))put({c:i?'#5e7a5a':'#8a6a3a',c2:i?'#3c5240':'#5c4424',sit:1,k:.98,arm:[38+F(Math.sin(t*(storm?22:11)+i)*2),40],nod:2,hair:i?'#4a2c26':'#8d8478'},x,y,d);R(x+d*6-(d<0?26:0),y-15,26,3,'#a8743f');R(x+d*6-(d<0?26:0),y-15,26,1,'#e0aa6a');R(x+d*28,y-12,2,14,'#6b4430');R(x+d*14,y-17,8,2,'#f4ecd6');for(let j=0;j<5;j++)R(x+d*22-2,y-18-j*2,7,2,j%2?'#f4ecd6':'#d9c49a')
   const p=mod(t+i*5,11);if(p>8){const q=(p-8)/3;R(x+d*(30+q*22),y-16+q*q*18,8,3,'#f4ecd6');R(x+d*(30+q*22)-1,y-17+q*q*18,2,5,'#b98c5a')}});
  // page boy who picks them up, carrying too many
  {const p=pace(t,17,150,336,10),dr=mod(t,17)>5.2&&mod(t,17)<6.2;walker({c:'#c9b48c',c2:'#94794f',short:1,k:.72,arm:'fwd',item:'scroll',nod:dr?3:0},p,266);for(let i=0;i<4;i++)R(p.x+p.d*7-3,232-i*3+(p.w%2||0),9,2,i%2?'#f4ecd6':'#d9c49a')}
  // incense
  {const p=pace(t,41,30,210,5);walker({c:'#f1e8d4',c2:'#c9b48c',stole:'#c9a04a',k:.92,arm:'fwd'},p,280);const sw=Math.sin(t*3.4)*7;seg(p.x+p.d*12,246,p.x+p.d*12+sw,264,1,'#f2cf62');ell(p.x+p.d*12+sw,266,3,3,'#d9a03a');this.cx=p.x+p.d*12+sw}
 },
 light(t,a,S){const r=S.rare,wind=r!=null&&r>13.5,out=r==null?1:1-span(r,13.5,14.4);base(mix('#74668e','#4a4a78',1-out));
  [[40,1],[128,1],[350,1],[438,1]].forEach(([x],i)=>shine(x,52,60,'#8fa4d8',.8));
  lampX.forEach((x,i)=>shine(x+Math.sin(a*.7+i)*3,112,92,'#ffb860',.75*out*flick(a,i)));shine(240,70,100,'#e8b050',.5+.3*Math.sin(a*.3)*.3);shine(240,138,56,'#ffe0a0',wind?1:.6);shine(112,238,36,'#ffb060',.7*out);shine(372,238,36,'#ffb060',.7*out);if(wind)shine(240,130,150,'#fff0c8',span(r,14,16)*.9)},
 after(t,a,S){const r=S.rare,wind=r!=null&&r>13.5,out=r==null?1:1-span(r,13.5,14.4),q=wind?6:0;
  // light through the windows
  [[42,1],[130,1],[352,-1],[440,-1]].forEach(([x,z])=>[0,1,2,3].forEach(k=>at(.032,()=>poly([[x-9+k*1.5,24],[x+9-k*1.5,24],[x+z*70+26-k*6,226],[x+z*70-26+k*6,226]],'#dbe6ff'))));
  lampX.forEach((x,i)=>{const s=Math.sin(a*.7+i)*3+q*Math.sin(a*5+i);seg(x,6,x+s,96,1,'#c9a04a');R(x+s-14,96,28,2,'#f2cf62');for(let j=0;j<4;j++){R(x+s-13+j*8,92,3,4,'#e8f0f0');if(out>.1)flame(x+s-12+j*8+.5,92,2.2*out,a,i*4+j);else at(.5,()=>R(x+s-12+j*8+Math.sin(a*3+j)*2,82-mod(a*8+j*5,12),1,4,'#cfc6d8'))}});
  [[134,238],[350,238]].forEach(([x,y],i)=>{R(x,y-4,2,5,'#f3ead2');if(out>.1)flame(x+1,y-4,2.4*out,a,i+40)});
  if(this.cx)for(let i=0;i<9;i++){const p=mod(a*.3+i/9,1);at(.4*(1-p),()=>ell(this.cx+Math.sin(p*5+i)*6,262-p*60,2+p*6,1+p*3,'#cfc0d8'))}
  // dust, sleep, shouting
  for(let i=0;i<40;i++){const x=mod(rnd(i)*W+a*(wind?120:3),W),y=30+rnd(i+7)*200+Math.sin(a*.5+i)*6;at(.35+.3*Math.sin(a+i),()=>R(x,y,wind?4:1,1,'#ffe8b8'))}
  if(!wind){const[x,y]=seats[SLEEP];for(let i=0;i<3;i++){const p=mod(a*.35+i/3,1);at(1-p,()=>{const X=x+8+p*9,Y=y-36-p*22;R(X,Y,3,1,'#e6ecff');R(X+1,Y+1,1,1,'#e6ecff');R(X,Y+2,3,1,'#e6ecff')})}}
  if(mod(t,26)>19&&mod(t,26)<24&&r==null)for(let i=0;i<12;i++)if(rnd(i+F(a*5))>.5){const s=seats[(i*5+F(a*2))%seats.length];[0,1,2].forEach(j=>R(s[0]+s[3]*-(8+j*3),s[1]-34-j*2,2,1,'#fff3c4'))}
  if(wind){bloom(240,128,90,'#fff0c0',span(r,14,16)*.7);for(let i=0;i<16;i++){const p=mod(a*.5+rnd(i),1);R(p*560-40,190+rnd(i+3)*90+Math.sin(p*9+i)*12,7,4,i%2?'#f4ecd6':'#d9c49a')}}
  if(S.intro!=null){word('THE COUNCIL',174,10,3,'#3a1c14');word('THE COUNCIL',175,9,3,'#fff0b0')}},
 introShots:[[0,240,40,80],[3.6,240,46,96],[8,240,150,300],[13,240,150,300]],introLen:9,
 rareShots:[[0,276,214,110],[4,276,214,110],[6,276,220,130],[9.5,360,220,170],[13,300,190,220],[16,240,150,120],[20,240,140,96]],
 shots:[[0,240,250,150],[5,276,214,130],[14,150,200,150],[20,106,190,120],[26,120,240,120],[33,240,130,150],[40,350,200,150],[47,344,196,110],[54,240,150,300],[62,240,250,150]]
};
}
