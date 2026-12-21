// The temple court, at sunset.
{
const cl={a:{c:'#d9cba8',c2:'#a08c62'},b:{c:'#3f6f8c',c2:'#274a62'},c:{c:'#a8503a',c2:'#6e3022'},d:{c:'#7a4a8c',c2:'#51305f'},e:{c:'#5e8a5a',c2:'#3a5c3a'},f:{c:'#c98f3a',c2:'#8a5c1f'},w:{c:'#f1e8d4',c2:'#b9a98c'}};
const PRIEST={c:'#f4ecd8',c2:'#c9b48c',sash:'#3a5fae',hat:'turban',hc:'#fffaf0',beard:2,hair:'#8d8478'};
const col=(x,y0,y1,w,c='#d9b490')=>{for(let y=y0;y<y1;y++)for(let i=0;i<w;i++){const v=i/w;R(x+i,y,1,1,v<.15?mix(c,'#fff0d8',.5):v>.72?dim(c,.62):v>.45&&bay(x+i,y)<(v-.45)*3?dim(c,.78):c)}R(x-3,y0-4,w+6,4,mix(c,'#fff0d8',.35));R(x-2,y0,w+4,2,dim(c,.7));R(x-3,y1-3,w+6,3,mix(c,'#fff0d8',.2));for(let y=y0+6;y<y1-4;y+=1)if((y%2)==0){R(x+F(w*.35),y,1,1,dim(c,.8))}};
const folk=[[150,204,'a'],[166,208,'d',1],[182,203,'b'],[322,205,'c'],[340,209,'e',1],[356,203,'a',1],[206,210,'f'],[300,210,'b',1]];
SCENES.jerusalem={
 satan:{c:'#241a2c',c2:'#130d18',cloak:'#1a1220',hat:'kaffi',hc:'#1d1524',band:RED,sash:RED},stage:[236,289],stageGlow:'#8a5a40',stageLight:1,t0:0,
 build(){
  grad(0,0,W,150,['#2f1f4f','#5a2a5e','#96385a','#d2553f','#f08a3e','#ffbf5e']);
  for(let i=0;i<34;i++){const y=26+rnd(i)*88,x=rnd(i+30)*W;R(x,y,24+rnd(i+3)*60,2,i%2?'#ff9a5a':'#b84a55');R(x+8,y+2,20+rnd(i+3)*30,1,'#ffd08a')}
  // the city on its hills
  for(let x=0;x<W;x++){const y=124+Math.sin(x*.02+1)*8;R(x,y,1,60,'#7a3f50')}for(let i=0;i<60;i++){const x=rnd(i)*W,y=120+rnd(i+9)*22,w=8+rnd(i+2)*10;R(x,y,w,16,i%3?'#8f4c52':'#a85f55');R(x,y,w,1,'#e0906a');if(i%2)R(x+3,y+4,2,3,'#ffcf6a')}
  // fortress on the right
  wall(404,70,80,120,'#a8705c','#c98f6e','#7a4a48',4);for(let i=0;i<9;i++)R(402+i*9,63,6,8,'#b87c62');R(404,70,76,1,'#f0b888');[[420,92],[442,92],[462,92],[430,122],[456,122]].forEach(([x,y])=>{R(x,y,5,10,'#3a1c2c');R(x,y,5,1,'#e0a878')});
  // court floor
  for(let y=168;y<H;y++)for(let x=0;x<W;x++){const v=(y-168)/132,cs=['#b87a58','#c98a62','#bf7f5c','#a86a50'],i=v*3;R(x,y,1,1,cs[Math.min(3,Math.floor(i)+(i%1>bay(x,y)?1:0))])}
  [168,176,187,201,218,239,264,294].forEach((y,j)=>{R(0,y,W,1,'#8f5a46');R(0,y+1,W,1,'#dba47c');for(let i=-9;i<10;i++){const x=240+(i+(j%2)*.5)*(26+j*13);seg(x,y,240+(i+(j%2)*.5)*(26+(j+1)*13),[176,187,201,218,239,264,294,330][j],1,'#94604a')}});
  for(let i=0;i<260;i++)R(rnd(i)*W,170+rnd(i+300)*130,2,1,i%2?'#e0ac84':'#8a5644');
  // the house itself: white stone and gold
  const X=186,Y0=34,WW=112;wall(X,Y0,WW,122,'#f0dcc0','#fff6e4','#c9a88a',7,.03);for(let y=Y0+8;y<150;y+=9){R(X,y,WW,1,'#cfae92');for(let i=0;i<9;i++)R(X+((y/9|0)%2)*6+i*13,y,1,9,'#dcbfa2')}
  poly([[X+WW*.72,Y0],[X+WW,Y0],[X+WW,156],[X+WW*.86,156]],'#d9b494');
  R(X-5,Y0-5,WW+10,7,'#ffd25a');R(X-5,Y0-5,WW+10,1,'#fff3b0');R(X-5,Y0+2,WW+10,1,'#a8702e');for(let i=0;i<15;i++){poly([[X-4+i*8.4,Y0-5],[X-1+i*8.4,Y0-13],[X+2+i*8.4,Y0-5]],'#ffd25a')}
  R(X+6,Y0+12,WW-12,4,'#ffd25a');[12,30,74,92].forEach(i=>{R(X+i,Y0+18,8,104,'#ffe08a');R(X+i+5,Y0+18,3,104,'#c98f3a');R(X+i-2,Y0+15,12,4,'#ffd25a')});
  R(X+42,Y0+34,28,88,'#3a1424');R(X+38,Y0+28,36,6,'#ffd25a');for(let i=0;i<9;i++)ell(X+40+i*4,Y0+37+(i%2)*2,2,3,'#c98f3a');
  // platform and the carved wall
  for(let i=0;i<4;i++)R(X-10-i*6,152+i*4,WW+20+i*12,4,i%2?'#e0bd98':'#f0d2ae');R(X-28,168,WW+56,30,'#c99c78');wall(X-28,168,WW+56,30,'#c99c78','#e6c09a','#9a6c54',11);R(X-28,168,WW+56,2,'#ffe3bc');R(X-28,197,WW+56,2,'#7a4a40');
  word('JERUSALEM',172,174,4,'#e6c09a');word('JERUSALEM',171,173,4,'#94644e');
  // stairs either side
  for(let i=0;i<7;i++){R(X-28-(i+1)*5,170+i*4,5,28-i*4,'#b98a68');R(X-28-(i+1)*5,170+i*4,5,1,'#ffe0b8');R(X+WW+28+i*5,170+i*4,5,28-i*4,'#a87a5c');R(X+WW+28+i*5,170+i*4,5,1,'#f0cda4')}
  // altar
  wall(356,150,34,26,'#8f6a5c','#b08a74','#5e4440',5);R(353,147,40,4,'#a8806c');
  // the long porch
  R(0,46,150,10,'#c99a78');R(0,44,152,3,'#ffe0b4');R(0,56,150,4,'#7a4a46');for(let i=0;i<19;i++)R(2+i*8,50,4,4,'#8f5a4c');
  poly([[0,60],[146,60],[146,190],[0,226]],'#4a2636');for(let y=66;y<200;y+=9)R(0,y,146,1,'#5a3040');
  [[8,212],[46,204],[84,196],[122,190]].forEach(([x,b],i)=>col(x,64,b,15-i,'#e0b68e'));
  // money changers' tables
  [[392,250,46],[446,244,36]].forEach(([x,y,w])=>{R(x-w/2,y-16,w,4,'#a8683f');R(x-w/2,y-16,w,1,'#e0a06a');R(x-w/2+3,y-12,3,14,'#6b3f2a');R(x+w/2-6,y-12,3,14,'#6b3f2a')});
  for(let i=0;i<9;i++){const x=376+i*4;for(let j=0;j<1+rnd(i)*5;j++)R(x,233-j*2,3,1,j%2?'#ffe08a':'#d9a03a')}
  R(432,214,20,14,'#7a5034');for(let i=0;i<5;i++)R(433+i*4,215,1,12,'#c99a62');
 },
 satAt:()=>[142,214],
 render(t,a,S){const r=S.rare,kn=r!=null&&r>4,bless=r!=null?r>2:mod(t,34)>24;
  // curtain, breathing
  for(let i=0;i<24;i++){const w=Math.sin(a*1.1+i*.7)*1.2;R(230+i,72,1,82+w,['#4a5fc0','#8a3f9c','#c0344a','#5a3f9c'][(i>>1)%4]);if((i&3)==0)R(230+i,72,1,82,'#2a1838')}
  // guard on the fortress
  {const p=pace(t,29,414,466,6);put({c:'#7a2f2a',c2:'#4f1c1a',armor:1,helm:'#c98f3a',k:.55,w:p.w},p.x,66,p.d);R(p.x+p.d*5,40,1,26,'#4a2a24')}
  // trumpeter on the pinnacle
  {const b=r!=null?r<5:mod(t,34)>21&&mod(t,34)<26;put({...cl.w,k:.5,arm:b?'fwd':'down'},176,34,-1);if(b){seg(168,18,158,13,1,'#ffd25a');R(156,11,3,4,'#ffd25a')}}
  // the priest blessing, and his two boys with bells
  put({...PRIEST,k:.8,front:1,arm:bless?'up':'pray',arm2:bless?[23,9]:undefined},242,168);[-1,1].forEach(z=>put({...cl.w,k:.62,short:1,arm:'fwd'},242+z*22,168,-z));
  // a line of Levites singing on the steps
  for(let i=0;i<6;i++)put({...cl.w,k:.6,sash:'#8a6a3a',arm:i%2?'fwd':'pray',item:i%2?'scroll':undefined,nod:mod(Math.floor(t*2+i),4)==0?1:0,beard:i%3==0?1:0,front:1},i<3?172+i*13:286+(i-3)*13,168);
  // folk facing the house
  const lk=folk.map(([x,y,k,v],i)=>[{...cl[k],k:.76,veil:v?['#e8c9a0','#9fc4cc','#e6b0b8'][i%3]:undefined,beard:v?0:1,hat:v?0:['kaffi','turban'][i%2],hc:['#e6d8b8','#c0563a','#7a9cb0'][i%3],...(bless||kn?{kneel:1,arm:'pray',nod:2}:{arm:mod(Math.floor(t*.4+i*1.3),5)==0?'fwd':'pray',nod:mod(Math.floor(t+i),6)==0?1:0})},x,y,x<240?1:-1]);lk.forEach(([o,x,y,d])=>{if(S.intro!=null&&S.intro<7)return;shade(x,y,6,'#6b3a30');put(o,x,y,d)});
  // lamplighter works along the court
  const lt=mod(t,60);{const xs=[172,308,376],p=lt<8?[lin(lt,0,8)*0+130+lt*4,0]:0;const x=lt<40?130+lt*6.6:400;if(lt<40&&!kn&&S.intro==null)walker({...cl.f,k:.86,arm:'torch',beard:1},{x,d:1,w:w8(t,7)},222);if(lt<40&&!kn){R(x+12,190,2,9,'#6b4636')}this.lit=xs.map(q=>x>q||t>60?1:0);this.lx=lt<40&&!kn?x:-99}
  [172,308,376].forEach((x,i)=>{R(x-1,196,3,28,'#5e3a30');R(x-4,223,9,2,'#4a2a26');ell(x,195,5,2,'#8a5a3a')});
  // scholars who will be here all night
  {const q=mod(Math.floor(t/2.6),4);put({...cl.b,k:.94,beard:2,hair:'#d8d0c8',hat:'turban',hc:'#e9dfc8',arm:kn?'pray':q==0?'fist':q==2?'fwd':'chin',kneel:kn?1:undefined},64,238,1);put({...cl.c,k:.94,beard:2,hat:'kaffi',hc:'#e6d3a8',arm:kn?'pray':q==1?'up':q==3?'fwd':'back',kneel:kn?1:undefined},88,238,-1);put({...cl.a,k:.94,beard:1,sit:1,arm:'fwd',item:'scroll',nod:1},108,236,-1)}
  // father, with a child on his shoulders
  {const x=mod(t*9,W+320)-120;if(!kn){walker({...cl.e,beard:1,arm:[31,20],k:.98},{x,d:1,w:w8(t,8)},246);put({...cl.f,k:.5,sit:1,arm:mod(t,3)<1.5?'up':'fwd',short:1},x-1,214+(w8(t,8)%4==0?1:0),1);walker({...cl.d,veil:'#e6d0a8',arm:'down',item:0,k:.94},{x:x-24,d:1,w:w8(t+.3,8)},248)}}
  // the man running late
  {const p=mod(t,23);if(p<5.4&&!kn){const x=W+20-p*66,tr=p>2.6&&p<3.1;walker({...cl.w,c:'#6f8f9c',c2:'#46606c',k:.92,arm:tr?'up':'fwd',arm2:tr?'up':undefined,nod:tr?3:0,run:1,beard:1},{x,d:-1,w:w8(t,16)},228);for(let i=0;i<4;i++)R(x+12+i*6,227-rnd(i+F(t*9))*4,2,1,'#e8bc98')}}
  // tables: the changer, the customer, and the cart that will tip
  {const p=mod(t,38),tip=p>25&&p<35;put({...cl.d,beard:2,hat:'turban',hc:'#e0a040',arm:tip?'head':mod(t,1.8)<.9?'low':'fwd'},412,250,-1);put({...cl.a,beard:1,hat:'kaffi',hc:'#f0e2c0',arm:mod(t,5)<2?'fist':'fwd'},366,252,1);
   put({...cl.e,veil:'#e8c9a0',k:.94,arm:'fwd',item:'basket'},466,248,-1);
   const X=p<20?W+40-p*6.4:p<35?352+ (p<24?0:0):352-(p-35)*140,cx=p<24?W+30-Math.min(p,20)*8.4:342,rot=tip?1:0;
   if(p<35){R(cx-14,264-(rot?0:6),28,rot?6:9,'#8a5a3a');R(cx-14,264-(rot?0:6),28,1,'#d99a62');ell(cx-8,270,5,5,'#5e3a2a');ell(cx+9,rot?262:270,5,5,'#5e3a2a');ell(cx-8,270,2,2,'#a8744a');if(!rot)for(let i=0;i<10;i++)R(cx-11+i*2.2,256-rnd(i)*4,3,2,'#ffd25a');
    const cw=p<20?w8(t,8):undefined;put({...cl.c,short:1,arm:tip?'head':'fwd',arm2:tip?'up':undefined,w:cw,beard:1},cx+27,272,-1);
    if(tip)for(let i=0;i<34;i++){const q=clamp((p-25)*1.4-rnd(i)*.5),x=cx-6-(rnd(i+4)*70-14)*q,y=262+q*(4+rnd(i+8)*26)-Math.sin(q*Math.PI)*16;R(x,y,2,rnd(i+F(t*8))>.5&&q<1?1:2,'#ffe08a')}
    if(tip&&p>26.5)[-1,1].forEach((z,i)=>put({...(i?cl.b:cl.f),k:.72,kneel:1,arm:mod(t*2+i,1)<.5?'low':'fwd'},cx-30+z*17,284,-z))}}
  // sheep that slips its rope
  {const p=mod(t,27);const bl=p>12&&p<19,x=bl?300-(p-12)*62:300;if(p<19)beast('sheep',x,262,-1,{w:bl?w8(t,15):undefined,run:1,head:!bl&&p%4>2?'down':undefined});if(bl||p<12)put({...cl.b,short:1,k:.9,arm:'fwd',arm2:bl?'fwd':undefined,w:bl?w8(t,14):undefined,run:1,beard:1},bl?x+34:322,262,-1);if(!bl&&p<12)seg(290,246,312,248,1,'#e8d8b0')}
  // camel and pilgrims rest in the porch
  beast('camel',34,262,1,{lie:1,saddle:'#3a5f8a',head:mod(t,9)>7?'up':undefined});put({...cl.a,sit:1,hat:'turban',hc:'#c9563a',arm:'lap',nod:2+F(wave(t,4)*.6+.6),shut:1,beard:1},14,268,1);
  devil(142,214,{arm:'chin',to:1,wall:[146,40,330,166],wing:1,look:0,front:mod(t,41)>35?1:undefined});
  // pigeons on the stones
  this.fly=mod(t,19)>16||(r!=null&&r>3);if(!this.fly)for(let i=0;i<13;i++)pigeon(196+rnd(i)*96+Math.sin(t*.4+i)*4,240+rnd(i+4)*16,t,i,i%3?'#b9b0c0':'#efe6dc');
  {const p=pace(t,15,232,262,11);walker({...cl.f,k:.56,short:1,arm:'up'},p,252)}
 },
 light(t,a,S){const d=clamp(t/120),r=S.rare,k=r==null?0:span(r,5,9)-span(r,17,20);base(mix(mix('#e0a890','#7f6ea8',ez(d)),'#fff0d0',k*.6));shine(70,116,230,'#ff9048',.6*(1-d*.7));shine(373,142,64,'#ff9a48',.9*flick(a,3));
  [172,308,376].forEach((x,i)=>{if(this.lit?.[i])shine(x,190,62,'#ffb058',.85*flick(a,i))});if(this.lx>-50)shine(this.lx+12,188,48,'#ffb058',.8);shine(242,120,60,'#ffc870',.35+k);lx.globalCompositeOperation='multiply';lx.fillStyle='#8a7a9a';lx.fillRect(0,60,122,140);lx.globalCompositeOperation='lighter'},
 after(t,a,S){const d=clamp(t/120),r=S.rare,k=r==null?0:span(r,5,9)-span(r,17,20);bloom(70,118,70,'#ffb050',.7*(1-d));
  [172,308,376].forEach((x,i)=>{if(this.lit?.[i])flame(x,195,4.5,a,i)});if(this.lx>-50)flame(this.lx+13,190,4,a,8);
  // altar fire and smoke
  flame(366,148,6,a,1);flame(374,148,8,a,2);flame(382,148,5,a,3);for(let i=0;i<16;i++){const p=mod(a*.13+i/16,1);at(.5*(1-p),()=>ell(374+Math.sin(p*6+i)*8+p*34,138-p*130,3+p*9,2+p*6,'#8a6478'))}
  if(k>0){bloom(242,112,150,'#ffe6a0',k*.9);for(let i=0;i<9;i++)at(k*.13,()=>poly([[242,110],[242+Math.cos(i*.7+a*.1)*300,110+Math.sin(i*.7+a*.1)*300],[242+Math.cos(i*.7+.16+a*.1)*300,110+Math.sin(i*.7+.16+a*.1)*300]],'#fff0c0'))}
  // birds go up together
  if(this.fly){const q=r!=null?r-3:mod(t,19)-16,n=r!=null?70:13;for(let i=0;i<n;i++){const an=q*1.1+rnd(i)*6.3,x=242+Math.cos(an)*(30+q*26+rnd(i+3)*60),y=250-q*(34+rnd(i+6)*22)*(r!=null?.55:1)+Math.sin(an*1.3)*22;if(y>-5&&y<260)bird(x,y,a+i,i%3?'#e9e2ee':'#a79db4',1,i)}}
  for(let i=0;i<5;i++)bird(mod(300-a*9+i*13,W+40)-20,48+i%3*6+Math.sin(a+i)*2,a*.7,'#3a1c3a',1,i);
  if(S.intro!=null){word('JERUSALEM',171,173,4,'#7a4a40');word('JERUSALEM',172,174,4,'#ffe3bc')}},
 introShots:[[0,242,176,110],[3.6,242,170,128],[8,242,150,300],[13,242,150,300]],introLen:9,
 rareShots:[[0,240,150,300],[3.5,236,110,190],[9,242,130,210],[14,170,190,150],[20,160,196,130]],
 shots:[[0,236,250,150],[4,380,240,140],[14,350,244,150],[18,242,140,190],[26,242,120,160],[32,92,216,140],[40,146,196,110],[45,180,220,150],[52,240,150,300],[60,300,240,160],[68,236,250,150]]
};
}
