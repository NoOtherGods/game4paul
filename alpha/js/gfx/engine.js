// The pixel engine. A 480x300 world, drawn with rectangles, lit by a multiply light map, seen through a moving camera.
// Grown from mockup/rome.html.
const W=480,H=300,TAU=Math.PI*2,RED='#e01535';
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
let g;
const F=Math.round,R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(F(x),F(y),F(w),F(h))};
const rnd=i=>{const v=Math.sin(i*91.7+3.1)*43758.5453;return v-Math.floor(v)};
const BY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16),bay=(x,y)=>BY[(y&3)*4+(x&3)];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=v=>(v=clamp(v),v*v*(3-2*v)),span=(t,a,b)=>ez((t-a)/(b-a)),lin=(t,a,b)=>clamp((t-a)/(b-a));
const mod=(a,n)=>((a%n)+n)%n,wave=(t,p,o=0)=>Math.sin(t*TAU/p+o),w8=(t,s=9)=>mod(Math.floor(t*s),8);
const ell=(cx,cy,rx,ry,c)=>{for(let y=-Math.floor(ry);y<=ry;y++){const w=rx*Math.sqrt(Math.max(0,1-(y/(ry+.4))**2));R(F(cx-w),cy+y,Math.max(1,F(cx+w)-F(cx-w)+1),1,c)}};
const poly=(p,c)=>{const ys=p.map(q=>q[1]);for(let y=Math.floor(Math.min(...ys));y<=Math.max(...ys);y++){const xs=[];p.forEach(([a,b],i)=>{const[e,d]=p[(i+1)%p.length],yy=y+.01;if((b<=yy)!=(d<=yy))xs.push(a+(yy-b)*(e-a)/(d-b))});xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)R(xs[i],y,Math.max(1,F(xs[i+1])-F(xs[i])),1,c)}};
const seg=(x0,y0,x1,y1,w,c)=>{const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1));for(let i=0;i<=n;i++)R(x0+(x1-x0)*i/n-w/2,y0+(y1-y0)*i/n-w/2,w,w,c)};
// between two colours there are six in-between ones, so skies and floors blend instead of showing a grid of dots
const RAMP=new Map(),ramp=cs=>{const k=cs.join();let r=RAMP.get(k);if(!r){r=[];cs.forEach((c,i)=>{if(i<cs.length-1)for(let j=0;j<7;j++)r.push(mix(c,cs[i+1],j/7));else r.push(c)});RAMP.set(k,r)}return r};
const tone=(cs,i,x,y)=>{const r=ramp(cs),v=clamp(i,0,cs.length-1)*7;return r[Math.min(r.length-1,Math.floor(v)+(v%1>bay(x,y)?1:0))]};
const grad=(x,y,w,h,cols)=>{cols=ramp(cols);for(let j=0;j<h;j++){const v=j/h*(cols.length-1);for(let i=0;i<w;i++)R(x+i,y+j,1,1,cols[Math.min(cols.length-1,Math.floor(v)+(v%1>bay(x+i,y+j)?1:0))])}};
const mix=(a,b,k)=>'#'+[1,3,5].map(i=>F(parseInt(a.substr(i,2),16)*(1-k)+parseInt(b.substr(i,2),16)*k).toString(16).padStart(2,'0')).join('');
const dim=(c,k)=>mix(c,'#0a0710',1-k);
const clip=(x,y,w,h,f)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();f();g.restore()};
const at=(a,f)=>{const o=g.globalAlpha;g.globalAlpha=clamp(a);f();g.globalAlpha=o};
// textured block: speckled fill with brick or plank courses
const wall=(x,y,w,h,c,hi,lo,s=1,n=.045)=>{R(x,y,w,h,c);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=rnd((x+i)*.37+(y+j)*7.1+s);if(v>1-n)R(x+i,y+j,2,1,mix(c,hi,.6));else if(v<n)R(x+i,y+j,2,1,mix(c,lo,.6))}};
const FONT={A:'010101111101101',B:'110101110101110',C:'011100100100011',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'011100101101011',H:'101101111101101',I:'111010010010111',J:'001001001101010',K:'101101110101101',L:'100100100100111',M:'101111111101101',N:'110101101101101',O:'111101101101111',P:'110101110100100',Q:'111101101111001',R:'110101110101101',S:'011100010001110',T:'111010010010010',U:'101101101101111',V:'101101101101010',W:'101101111111101',X:'101101010101101',Y:'101101010010010',Z:'111001010100111',0:'111101101101111',1:'010110010010111',2:'110001010100111',3:'110001010001110',4:'101101111001001',5:'111100110001110',6:'011100111101111',7:'111001010010010',8:'111101111101111',9:'111101111001110','.':'000000000000010',"'":'010010000000000'};
const word=(s,x,y,k,c,keep=1)=>[...s].forEach((ch,n)=>{const f=FONT[ch];if(f)[...f].forEach((b,i)=>{if(b=='1'&&rnd(n*31+i*7+5)<keep)R(x+n*4*k+i%3*k,y+(i/3|0)*k,k,k,c)})});

// ---- sprites: drawn once, shaded and outlined, kept ----
const cache=new Map();
function finish(c){const w=c.width,h=c.height,x=c.getContext('2d'),im=x.getImageData(0,0,w,h),d=im.data,n=w*h,a=new Uint8Array(n),s0=new Uint8ClampedArray(d);let top=h,bot=0;for(let i=0;i<n;i++){a[i]=d[i*4+3]?1:0;if(a[i]){const y=i/w|0;if(y<top)top=y;if(y>bot)bot=y}}
 for(let i=0;i<n;i++){const k=i*4,X=i%w,Y=i/w|0,u=a[i-w],b=a[i+w],l=X&&a[i-1],r=X<w-1&&a[i+1];
  if(a[i]){const v=(Y-top)/Math.max(1,bot-top);let f=!u?1.34:!l?.7:!b?.66:!r?1.2:1.07-v*.2;if(u&&!a[i-2*w])f*=1.08;if(l&&X>1&&!a[i-2])f*=.88;for(let j=0;j<3;j++)d[k+j]=Math.min(255,s0[k+j]*f+(f>1.15?(j==2?2:9):0))}
  else if(u||b||l||r){const q=(b?i+w:r?i+1:l?i-1:i-w)*4,m=.2;d[k]=s0[q]*m+13;d[k+1]=s0[q+1]*m+7;d[k+2]=s0[q+2]*m+19;d[k+3]=255}}
 x.putImageData(im,0,0)}
function sprite(key,w,h,draw){let c=cache.get(key);if(c)return c;if(cache.size>2400)cache.clear();c=mk(w,h);const G=g;g=c.getContext('2d',{willReadFrequently:true});draw();g=G;finish(c);cache.set(key,c);return c}
const stamp=(c,x,y,ax,ay,d=1)=>{x=F(x);y=F(y);if(d>0)g.drawImage(c,x-ax,y-ay);else{g.save();g.translate(x,0);g.scale(-1,1);g.drawImage(c,-ax,y-ay);g.restore()}};

// ---- people ----
const ARM={down:[30,42],fwd:[41,35],pray:[36,30],up:[37,9],torch:[41,27],back:[19,40],head:[29,8],lap:[37,43],shush:[34,20],fist:[39,13],cover:[40,41],chin:[33,22],low:[40,46],wide:[44,24]};
function human(o){o={...o,k:F((o.k||1)*TUNE.figure*100)/100};return sprite('h'+JSON.stringify(o),64,68,()=>{
 const k=o.k,q=(x,y)=>[32+(x-28)*k,64+(y-56)*k],r=(x,y,w,h,cl)=>{const[a,b]=q(x,y);R(a,b,Math.max(1,w*k),Math.max(1,h*k),cl)},e=(x,y,a,b,cl)=>{const p=q(x,y);ell(p[0],p[1],a*k,b*k,cl)},p=(l,cl)=>poly(l.map(z=>q(...z)),cl),s=(x,y,u,v,w,cl)=>seg(...q(x,y),...q(u,v),Math.max(1,F(w*k)),cl);
 const ph=(o.w||0)/8*TAU,mv=o.w!=null,sw=mv?Math.sin(ph)*5:0,bob=mv&&Math.abs(Math.sin(ph))<.5?1:0,dy=(o.kneel?13:o.sit?11:0)-bob,skin=o.skin||'#d99a6c',sd=o.shoe||'#a8643f',cl=o.c,c2=o.c2,fl=mv?Math.sin(ph+1)*2:0;
 const arm=(a,front)=>{const[hx0,hy0]=ARM[a]||a,hx=hx0+(front?0:-3),hy=hy0+dy,sx=front?27:31,sy=28+dy,ex=(sx+hx)/2+(a=='back'?-3:a=='down'?-1:1),ey=(sy+hy)/2+(hy<sy?1:3);s(sx,sy,ex,ey,5,o.armor?skin:front?(o.slv||c2):cl);s(ex,ey,hx,hy,3,o.long?(front?(o.slv||c2):cl):skin);r(hx-1.5,hy-1.5,3,3,skin);
  if(front&&o.item)item(o.item,hx,hy)};
 const item=(it,x,y)=>{
  if(it=='staff')s(x,y-22,x,56,2,'#7a5334');
  else if(it=='crook'){s(x,y-22,x,56,2,'#7a5334');s(x,y-22,x+3,y-25,2,'#7a5334');s(x+3,y-25,x+6,y-22,2,'#7a5334')}
  else if(it=='crozier'){s(x,y-24,x,56,2,'#d9a93a');e(x+2,y-26,3,3,'#f2cf62');r(x+1,y-27,2,2,'#7a4a20')}
  else if(it=='cross'){s(x,y-26,x,56,2,'#8a5a40');r(x-5,y-25,11,3,'#f2cf62');r(x-1,y-30,3,12,'#f2cf62')}
  else if(it=='candle'){r(x-1,y-8,3,8,'#f3ead2');r(x-1,y-12,2,4,'#ffc64a')}
  else if(it=='book'){r(x-3,y-6,9,7,o.ic||'#7a2230');r(x-2,y-5,7,1,'#f0e2c0')}
  else if(it=='scroll'){r(x-4,y-5,10,8,'#f0e2c0');r(x-5,y-6,2,10,'#b98c5a');r(x+5,y-6,2,10,'#b98c5a')}
  else if(it=='paper'){r(x-3,y-7,8,10,'#f4ecd6');r(x-1,y-5,4,1,'#9a8f86');r(x-1,y-3,4,1,'#9a8f86')}
  else if(it=='jug'){e(x+2,y,4,5,'#b8653f');r(x,y-7,4,3,'#8f4a2c')}
  else if(it=='bread'){e(x+2,y-1,5,3,'#d09a4e');r(x-1,y-3,5,1,'#f3cf88')}
  else if(it=='bowl'){e(x+2,y,5,2,'#8f5a3a');r(x-3,y-2,11,1,'#d99a5e')}
  else if(it=='skin'){e(x+2,y+3,4,6,'#8f5a34');r(x+1,y-5,3,3,'#5e3a24')}
  else if(it=='lantern'){r(x,y,1,4,'#3a2a20');r(x-3,y+4,7,8,'#5a3a24');r(x-2,y+5,5,6,'#ffcf5e')}
  else if(it=='tamb'){e(x+2,y-2,5,5,'#e8c98c');e(x+2,y-2,3,3,'#f7ead0');r(x-3,y-3,2,2,'#d9d9e2');r(x+6,y-3,2,2,'#d9d9e2')}
  else if(it=='fan'){p([[x,y],[x-4,y-10],[x+7,y-9]],'#f3e3c0')}
  else if(it=='basket'){e(x,y+2,7,4,'#a8743f');r(x-7,y,14,2,'#d9a864')}
  else if(it=='sword'){s(x,y,x+9,y-15,2,'#cfd6e6');r(x-2,y-2,6,2,'#c9a04a')}
  else if(it=='cane'){s(x,y,x+1,56,1,'#2a1a14');r(x-2,y-2,4,2,'#d9b45a')}
  else if(it=='camera'){r(x-3,y-6,9,7,'#2b2a33');e(x+4,y-3,2,2,'#8fa0b8')}
  else if(it=='rosary'){for(let i=0;i<8;i++)r(x-3+Math.sin(i*.8)*3,y+i*1.6,1,1,i%3?'#7a3a30':'#e8c25a')}
  else if(it=='crutch'){s(x-6,y-8,x-2,56,2,'#a8794a');r(x-10,y-10,8,2,'#c99a62')}
  else if(it=='baby'){e(x-3,y-2,6,4,'#f0dfc0');e(x+2,y-4,3,3,'#e6ab7c')}};
 if(o.cloak)p([[20,25+dy],[29,23+dy],[28,o.sit||o.kneel?54:51],[14-fl,o.sit||o.kneel?55:52]],o.cloak);
 if(o.arm2)arm(o.arm2,0);
 if(o.kneel){e(24,52,9,4,cl);r(13,53,6,3,sd);p([[20,38],[35,38],[37,54],[18,54]],cl);s(29,42,31,53,1,c2)}
 else if(o.sit){p([[20,45],[36,45],[39,49],[38,56],[32,56],[32,52],[19,54]],o.pants||cl);r(33,54,7,2,sd);s(24,48,35,48,1,c2)}
 else if(o.pants){const st=mv?0:2;[[-1,dim(o.pants,.75)],[1,o.pants]].forEach(([z,cc])=>{const f=28+z*sw+z*st,l=mv&&z*Math.cos(ph)>0?2:0;s(28+z*2,43,28+z*(sw*.6+2),49-l/2,5,cc);s(28+z*(sw*.6+2),49-l/2,f,54-l,4,cc);r(f-2,53-l,6,3,o.shoe||'#241a1c')});if(o.coat)p([[20,38],[36,38],[37+fl*.4,49],[18+fl*.4,49]],cl)}
 else if(o.armor||o.short){const st=mv?0:2;[[-1,dim(skin,.8)],[1,skin]].forEach(([z,cc])=>{const f=28+z*sw+z*st,l=mv&&z*Math.cos(ph)>0?2:0;s(28+z*2,43,28+z*(sw*.6+2),49-l/2,4,cc);s(28+z*(sw*.6+2),49-l/2,f,54-l,3,cc);r(f-2,53-l,6,3,'#4a2c26')});p([[20,38],[35,38],[37+fl*.4,46],[18+fl*.4,46]],cl);for(let i=20;i<37;i+=3)r(i,41,1,5,c2)}
 else{r(24-sw,53,6,3,sd);r(28+sw,53,6,3,dim(sd,.75));p([[21,27],[35,27],[38+sw*.5,54],[18+sw*.5,54]],cl);s(26,34,24+sw*.4,53,1,c2);s(31,36,33+sw*.4,53,1,c2);if(o.hem){p([[19+sw*.5,50],[37+sw*.5,50],[38+sw*.5,54],[18+sw*.5,54]],o.hem)}}
 if(o.armor){p([[20,25+dy],[36,25+dy],[35,39+dy],[21,39+dy]],'#8d96a8');for(let i=28;i<39;i+=3)r(21,i+dy,14,1,'#59617a');e(23,26+dy,4,3,'#a9b2c2');r(21,38+dy,15,2,'#6b4a2e')}
 else{p([[21,24+dy],[35,24+dy],[36,42+dy],[20,42+dy]],cl);if(!o.plain)r(21,37+dy,15,2,o.sash||c2);if(o.sash)r(24,38+dy,3,o.sit?6:11,o.sash)}
 if(o.apron){p([[24,30+dy],[35,30+dy],[37,o.sit?48:51],[24,o.sit?48:51]],o.apron)}
 if(o.stole){s(25,25+dy,26,o.sit||o.kneel?48:50,2,o.stole);s(33,25+dy,32,o.sit||o.kneel?48:50,2,o.stole)}
 if(o.pall){r(27,25+dy,4,24,o.pall);r(28,30+dy,2,2,'#2a2030');r(28,38+dy,2,2,'#2a2030')}
 if(o.tie){r(31,25+dy,3,3,'#f3ece0');r(32,26+dy,1,9,o.tie)}
 if(o.collar)r(25,22+dy,9,3,o.collar);
 if(o.ruff)e(29,23+dy,7,2,'#f3efe6');
 r(26,20+dy,5,5,dim(skin,.78));
 const hx=28+(o.look||0),hy=15+dy+(o.nod||0),h=o.hair||'#4a2c26',hc=o.hc||'#8a3a30';
 if(o.veil)p([[hx-7,hy+2],[hx-5,hy-8],[hx+3,hy-9],[hx+6,hy-4],[hx+2,hy],[hx,hy+10],[hx-9,hy+17]],o.veil);
 if(o.longhair)p([[hx-6,hy-5],[hx,hy-6],[hx-1,hy+12],[hx-8,hy+13]],h);
 e(hx+1,hy,5,6,skin);
 if(o.front){r(hx-2,hy-1,2,o.shut?1:2,o.shut?dim(skin,.5):o.eye||'#20121c');r(hx+3,hy-1,2,o.shut?1:2,o.shut?dim(skin,.5):o.eye||'#20121c');r(hx,hy+4,3,1,'#7a3b30')}
 else{r(hx+6,hy,2,2,skin);r(hx+3,hy-1,1,o.shut?1:2,o.shut?dim(skin,.55):o.eye||'#20121c');r(hx+3,hy-3,3,1,h);r(hx+4,hy+4,2,1,'#8d4a38');r(hx+2,hy+2,2,1,mix(skin,'#d8584a',.28));if(o.tear)r(hx+4,hy+1,1,3,'#9fd8f0')}
 if(o.beard){e(hx+(o.front?1:3),hy+5,3,o.beard>1?5:3,h);r(hx+(o.front?0:4),hy+4,2,1,'#8d4a38')}
 if(o.helm){e(hx,hy-4,7,4,'#9aa3b5');r(hx-7,hy-3,3,9,'#7c869b');r(hx-2,hy-1,2,7,'#9aa3b5');r(hx-6,hy-2,14,1,'#c9a04a');for(let i=0;i<6;i++)r(hx-7+i*2,hy-11+Math.abs(i-3)*.7,2,4,o.helm)}
 else if(o.veil){e(hx,hy-6,7,4,o.veil);r(hx-7,hy-5,5,15,o.veil);if(!o.cowl){r(hx-2,hy-4,7,2,h);r(hx-2,hy-3,2,4,h)}}
 else if(o.bald)r(hx-5,hy-1,3,5,h);
 else{e(hx,hy-5,6,3,h);r(hx-6,hy-5,3,o.bun?6:8,h);if(o.front)r(hx+5,hy-5,2,6,h);if(o.bun)e(hx-6,hy-8,4,3,h)}
 const ht=o.hat;
 if(ht=='mitre'){p([[hx-6,hy-4],[hx-6,hy-10],[hx,hy-18],[hx+6,hy-10],[hx+6,hy-4]],hc);r(hx-6,hy-6,13,2,'#f2cf62');r(hx-1,hy-15,2,9,'#f2cf62')}
 else if(ht=='kalim'){r(hx-6,hy-13,12,9,hc);r(hx-7,hy-13,14,2,dim(hc,1.0))}
 else if(ht=='crown'){r(hx-6,hy-8,13,4,'#f2cf62');[-6,-1,4].forEach(i=>r(hx+i,hy-11,3,4,'#f2cf62'));r(hx-1,hy-7,3,2,RED=='x'?0:'#3a6fd0');r(hx-7,hy-4,2,8,'#f7ead0')}
 else if(ht=='turban'){e(hx,hy-7,7,4,hc);s(hx-6,hy-5,hx+5,hy-9,1,dim(hc,.7));s(hx-5,hy-9,hx+6,hy-6,1,dim(hc,.7))}
 else if(ht=='brim'){r(hx-9,hy-6,20,2,hc);r(hx-5,hy-13,11,8,hc);r(hx-5,hy-8,11,2,dim(hc,.6))}
 else if(ht=='cap'){e(hx,hy-6,7,3,hc);r(hx+3,hy-5,7,2,dim(hc,.75))}
 else if(ht=='bowler'){r(hx-8,hy-5,17,2,hc);e(hx,hy-8,6,4,hc);r(hx-6,hy-6,12,1,dim(hc,.5))}
 else if(ht=='fedora'){r(hx-9,hy-5,19,2,hc);p([[hx-6,hy-5],[hx-5,hy-12],[hx+5,hy-11],[hx+6,hy-5]],hc);r(hx-6,hy-7,12,2,o.band||dim(hc,.5))}
 else if(ht=='coif'){e(hx-1,hy-6,7,4,hc);r(hx-7,hy-5,5,9,hc)}
 else if(ht=='lady'){r(hx-11,hy-6,23,2,hc);e(hx,hy-9,7,4,hc);e(hx-5,hy-9,3,3,o.band||'#f3b8c0')}
 else if(ht=='zuc')e(hx-1,hy-8,4,2,hc);
 else if(ht=='cone')p([[hx-10,hy-4],[hx,hy-14],[hx+11,hy-4]],hc);
 else if(ht=='tricorn'){r(hx-8,hy-6,18,3,hc);e(hx,hy-8,6,3,hc)}
 else if(ht=='kaffi'){e(hx-1,hy-6,7,4,hc);r(hx-7,hy-5,4,13,hc);r(hx-6,hy-6,13,2,o.band||'#2a2030')}
 if(o.glasses){r(hx+2,hy-1,3,2,'#cfe0ee');r(hx-2,hy-1,4,1,'#2a2030')}
 if(o.baby){e(37,35+dy,5,3,'#f0dfc0');e(41,33+dy,2,2,'#e6ab7c')}
 if(o.child)0;
 if(o.arm)arm(o.arm,1);
 if(o.item&&!o.arm)item(o.item,...(o.at||[36,40+dy]));
})}
// what the people are doing right now: 'up' = everyone looks at the sky
const NOW={up:0,mir:0,hush:0};
const put=(o,x,y,d=1)=>{if(NOW.up&&!o.keep){o={...o};if(o.w!=null&&!o.run)delete o.w;o.nod=-2;o.shut=0;if(!o.sit&&!o.kneel)o.arm=o.item?o.arm:'down'}stamp(human(o),x,y,32,64,d)};
const lying=(o,x,y,d=1)=>{const c=human(o);g.save();g.translate(F(x),F(y));g.scale(d,1);g.rotate(-Math.PI/2);g.drawImage(c,-34,-38);g.restore()};
const shade=(x,y,w=10,c='#120c1c')=>{const o=g.globalAlpha;for(let j=-2;j<=2;j++){const q=F(w*Math.sqrt(1-(j/3)**2));g.globalAlpha=o*.2;R(x-q,y+j,q*2+1,1,c);g.globalAlpha=o*.26;R(x-q*.6,y+j,q*1.2+1,1,c)}g.globalAlpha=o};

// ---- animals: one body plan, many beasts ----
const BEAST={
 goat:{c:'#d8cbb4',c2:'#8f7d68',bw:9,bh:5,leg:8,nx:4,ny:7,hl:4,hh:3,horn:1,beard:1,tail:-3},
 kid:{c:'#a8794a',c2:'#6b4a2c',bw:6,bh:4,leg:6,nx:3,ny:5,hl:3,hh:3,tail:-3},
 sheep:{c:'#ece4d4',c2:'#4a3a38',bw:10,bh:6,leg:6,nx:3,ny:4,hl:4,hh:3,wool:1,tail:2},
 camel:{c:'#c99a5e',c2:'#8f6538',bw:17,bh:8,leg:19,nx:12,ny:15,hl:6,hh:4,hump:1,tail:9,thin:1},
 dog:{c:'#a8764a',c2:'#5e3d28',bw:8,bh:4,leg:6,nx:4,ny:5,hl:4,hh:3,ear:1,tail:-6},
 cat:{c:'#d08a3f',c2:'#8a5426',bw:6,bh:3,leg:4,nx:2,ny:3,hl:3,hh:3,ear:2,tail:-8},
 donkey:{c:'#8d8478',c2:'#544c48',bw:12,bh:6,leg:12,nx:6,ny:9,hl:6,hh:3,ear:3,tail:7},
 horse:{c:'#7a4a30',c2:'#2c1a18',bw:16,bh:8,leg:17,nx:8,ny:13,hl:7,hh:4,ear:2,mane:1,tail:12},
 ox:{c:'#b98a5a',c2:'#6b4a30',bw:16,bh:8,leg:11,nx:4,ny:5,hl:6,hh:5,horn:2,tail:9},
 tiger:{c:'#d9822e',c2:'#2a1a18',bw:14,bh:6,leg:8,nx:5,ny:5,hl:5,hh:5,ear:2,tail:-9,stripe:1},
 eleph:{c:'#8a8794',c2:'#5d5a6b',bw:22,bh:15,leg:15,nx:9,ny:5,hl:9,hh:10,trunk:1,bigear:1,tail:12},
 monkey:{c:'#8a5a34',c2:'#e0b48a',bw:5,bh:4,leg:4,nx:2,ny:5,hl:4,hh:4,ear:1,tail:-10,ape:1}};
// o: {w:walk phase, head:'down'|'up'|'front', lie:1, k:size, c, trunk:'up'|'down'}
function beast(kind,x,y,d=1,o={}){if(NOW.mir)o={...o,head:'front'};if((NOW.up||NOW.mir)&&!o.run)o={...o,w:undefined};const S=kind=='eleph'?150:120;
 const c=sprite('b'+kind+JSON.stringify(o),S,S,()=>{const b={...BEAST[kind],...o},k=o.k||1,X=S*.42,Y=S-14,r=(a,b,w,h,c)=>R(X+a*k,Y+b*k,Math.max(1,w*k),Math.max(1,h*k),c),e=(a,b,w,h,c)=>ell(X+a*k,Y+b*k,w*k,h*k,c),s=(a,b,c,d,w,cl)=>seg(X+a*k,Y+b*k,X+c*k,Y+d*k,Math.max(1,F(w*k)),cl);
  const mv=o.w!=null,ph=(o.w||0)/8*TAU,leg=o.lie?3:b.leg,by=-(leg+b.bh)+(o.rear?-4:0),lw=b.bh>10?7:b.thin?2:b.bh>6?4:b.bh>4?3:2,dk=dim(b.c,.72);
  const tx=-b.bw,ty=by-b.bh*.4;if(b.tail<0){s(tx,ty,tx-Math.abs(b.tail)*.7,ty+b.tail+(mv?Math.sin(ph)*2:o.wag||0),kind=='cat'||kind=='monkey'?2:2,b.c)}else s(tx,ty,tx-3+(mv?Math.sin(ph):o.wag||0),ty+b.tail,b.mane?3:1,b.c2);
  if(!o.lie){[[-.75,0,0],[.6,Math.PI,0],[-.55,Math.PI,1],[.8,0,1]].forEach(([lx,p,f])=>{const sw=mv?Math.sin(ph+p)*leg*.32:0,up=mv&&Math.cos(ph+p)>0?leg*.14:0;const c=f?b.c:dk;s(b.bw*lx,by+b.bh*.5,b.bw*lx+sw*.5,-leg*.45-up,lw,c);s(b.bw*lx+sw*.5,-leg*.45-up,b.bw*lx+sw,-1-up,Math.max(1,lw-(lw>2?1:0)),c);r(b.bw*lx+sw-lw/2,-1.5-up,lw+1,2,b.c2)})}
  else{e(-b.bw*.5,-2,b.bw*.5,2,dk);e(b.bw*.6,-2,b.bw*.5,2,dk)}
  if(b.wool){for(let i=0;i<9;i++)e(-b.bw+i*2.4,by-Math.sin(i/8*3.1)*3,4,4,b.c);e(0,by+1,b.bw,b.bh,b.c)}else e(0,by,b.bw,b.bh,b.c);
  if(b.hump){e(-1,by-b.bh,7,6,b.c);if(o.saddle){r(-9,by-b.bh-3,17,8,o.saddle);r(-9,by-b.bh+5,17,2,'#e8c25a');r(-7,by-b.bh-8,13,6,dim(o.saddle,.7))}}
  if(b.stripe)for(let i=-4;i<5;i++)s(i*3,by-b.bh+1,i*3-1,by+1,1,b.c2);
  if(o.cloth){r(-b.bw*.6,by-b.bh,b.bw*1.2,b.bh*1.5,o.cloth);r(-b.bw*.6,by+b.bh*.45,b.bw*1.2,2,'#e8c25a')}
  const down=o.head=='down',up=o.head=='up',hx=b.bw+b.nx+(down?2:0),hy=by-b.ny+(down?b.ny+b.bh*.9:up?-3:0);
  s(b.bw*.72,by-b.bh*.2,hx-b.hl*.4,hy+1,b.bh>10?10:b.thin?5:Math.max(3,b.bh*.9),b.c);if(b.mane)s(b.bw*.5,by-b.bh,hx-b.hl*.7,hy-b.hh,3,b.c2);
  if(o.head=='front'){e(hx,hy,b.hh+1,b.hh+1,b.wool?b.c2:b.c);r(hx-2,hy-1,1.5,1.5,'#fff3c0');r(hx+2,hy-1,1.5,1.5,'#fff3c0');[-1,1].forEach(z=>{e(hx+z*(b.hh+2),hy-1,2,b.bigear?7:1.5,dk);if(b.horn)s(hx+z*2,hy-b.hh,hx+z*4,hy-b.hh-4,1,'#efe2c4')});if(b.trunk)s(hx,hy+4,hx,hy+17,5,b.c);return}
  const hc=b.wool?b.c2:b.c;e(hx,hy,b.hl*.75,b.hh,hc);e(hx+b.hl*.6,hy+(down?2:1),b.hl*.55,b.hh*.62,b.ape?b.c2:hc);r(hx+b.hl*.2,hy-1,1.4,1.4,'#140c14');
  if(b.horn)s(hx-1,hy-b.hh,hx-(b.horn==2?-2:5),hy-b.hh-(b.horn==2?5:4),2,'#e6d6b4');if(b.beard)s(hx+2,hy+b.hh,hx+1,hy+b.hh+3,1,'#fff');
  if(b.ear==1)e(hx-2,hy-1,1.5,3,b.c2);if(b.ear==2){r(hx-2,hy-b.hh-2,2,3,b.c);r(hx+1,hy-b.hh-1,1,2,dk)}if(b.ear==3){s(hx-2,hy-b.hh,hx-4,hy-b.hh-6,2,b.c);s(hx,hy-b.hh,hx,hy-b.hh-6,2,dk)}
  if(b.bigear){e(hx-5,hy,6,9,dk);const t=o.trunk;if(t=='up'){s(hx+7,hy+2,hx+15,hy-4,5,b.c);s(hx+15,hy-4,hx+17,hy-13,4,b.c)}else if(t=='in'){s(hx+7,hy+2,hx+11,hy+15,5,b.c);s(hx+11,hy+15,hx+15,hy+19,4,b.c)}else{s(hx+7,hy+2,hx+9,hy+13,5,b.c);s(hx+9,hy+13,hx+7,hy+20,4,b.c)}s(hx+5,hy+6,hx+13,hy+8,2,'#f3ead2');r(hx+1,hy-3,2,2,'#140c14')}
 });stamp(c,x,y,S*.42|0,S-14,d)}
// small flying and pecking birds, drawn straight
const bird=(x,y,t,c='#d8d4e0',k=1,s=0)=>{const f=Math.floor(t*9+s)%4;if(NOW.up&&!NOW.mir)0;R(x-2*k,y,4*k,1*k,c);const w=[-3,-1,2,0][f]*k;seg(x,y,x-4*k,y+w,1,c);seg(x,y,x+4*k,y+w,1,c)};
const pigeon=(x,y,t,s,c='#a9a6b8')=>{const p=Math.floor(t*3+s*5)%4==0&&!NOW.up,d=rnd(s)>.5?1:-1;ell(x,y-2,3,2,c);R(x-4*d-1,y-3,2,1,dim(c,.7));if(NOW.mir){R(x+2*d,y-6,3,3,c);R(x+2*d,y-5,1,1,'#fff');R(x+2*d+2,y-5,1,1,'#fff')}else if(p){R(x+3*d,y-2,2,2,'#6f8f8a')}else{R(x+2*d,y-6,2,3,'#6f8f8a');R(x+(d>0?4:1)*1,y-5,1,1,'#e0a050')}R(x-1,y,1,1,'#c05a4a');R(x+1,y,1,1,'#c05a4a')};

// ---- light ----
const glows=new Map(),glow=(r,c)=>{r=Math.max(2,F(r));const key=r+c;let o=glows.get(key);if(o)return o;o=mk(r*2,r*2);const x=o.getContext('2d'),im=x.createImageData(r*2,r*2),v=[1,3,5].map(i=>parseInt(c.substr(i,2),16));
 for(let j=0;j<r*2;j++)for(let i=0;i<r*2;i++){const d=Math.hypot(i-r+.5,j-r+.5)/r;if(d>1)continue;let l=Math.pow(1-d,1.25)*22;l=(Math.floor(l)+(l%1>bay(i,j)?1:0))/22;const k=(j*r*2+i)*4;for(let n=0;n<3;n++)im.data[k+n]=v[n]*l;im.data[k+3]=255}
 x.putImageData(im,0,0);glows.set(key,o);return o};
const lm=mk(W,H),lx=lm.getContext('2d');
const base=(c,y=0,h=H,x=0,w=W)=>{lx.globalCompositeOperation='source-over';lx.fillStyle=c;lx.fillRect(x,y,w,h);lx.globalCompositeOperation='lighter'};
const shine=(x,y,r,c,a=1)=>{if(a<=0)return;lx.globalAlpha=clamp(a);lx.drawImage(glow(r,c),F(x-F(r)),F(y-F(r)));lx.globalAlpha=1};
const flick=(t,i=0)=>.86+rnd(Math.floor(t*10)+i*7)*.14;
const flame=(x,y,s,t,i=0)=>{const f=Math.floor(t*11+i*3),h=s*(1.6+rnd(f+i)*.9),b=(rnd(f+9+i)-.5)*s*.5;poly([[x-s*.6,y],[x+b,y-h],[x+s*.6+1,y]],'#ff7a22');poly([[x-s*.35,y],[x+b*.6,y-h*.62],[x+s*.35+1,y]],'#ffd24a');R(x,y-2,1,2,'#fff6cf')};
// additive soft light, for skies and holy things
const bloom=(x,y,r,c,a=1)=>{if(a<=0)return;g.globalCompositeOperation='lighter';at(a,()=>g.drawImage(glow(r,c),F(x-F(r)),F(y-F(r))));g.globalCompositeOperation='source-over'};

// ---- him ----
// Scenes call devil(x,y,opts) at the right depth. What is wrong with him is drawn after the light, because light does not touch it.
let dv=null;
const SAT={c:'#2b2433',c2:'#15101c',sash:RED,hair:'#120c14',skin:'#ecc9b0',eye:'#ffcf3f',arm:'back',keep:1};
function devil(x,y,o={}){if(ST.satFront||ST.speak)return;const{to=1,wall=[0,0,W,y],mark=[-5,-23,12,2],wing=1,...h}=o;const s={...SAT,...h};if(NOW.up)delete s.w;put(s,x,y,o.d||1);dv={x,y,to,wall,s,d:o.d||1,mark,wing}}
function devilAfter(t){if(!dv)return;const{x,y,to,wall:w,s,d,wing}=dv,wv=wave(t,4)*3,bx=x+to*30,k='#07040d',K=(s.k||1);
 if(wing)clip(...w,()=>at(.62,()=>{const q=(a,b)=>[bx+a*K,y+b*K];poly([q(-7,0),q(-6,-46),q(-3,-52),q(3,-52),q(7,-46),q(8,0)],k);const c=q(0,-58);ell(c[0],c[1],5*K,7*K,k);
  [-1,1].forEach(z=>poly([q(z*4,-46),q(z*14,-66-wv),q(z*30,-76-wv),q(z*27,-60-wv*.5),q(z*31,-48),q(z*23,-46),q(z*24,-32),q(z*15,-36),q(z*12,-22),q(z*5,-28)],k))}));
 at(.4,()=>stamp(human(s),x,y,32,64,d));
 const dy=(s.sit?11:s.kneel?13:0),ey=y-42*K*TUNE.figure+dy*K;if(s.front){R(x-2,ey,2,2,'#ffd84a');R(x+3,ey,2,2,'#ffd84a')}else R(x+(d>0?3:-4),ey,1,2,'#ffd84a')}

// ---- the show: which scene, whose turn, what the camera wants ----
const SCENES={};
const ST={key:'',sc:null,t:0,a:0,rare:null,intro:null,cast:null,castT:0,speak:0,satFront:0,up:0,upKind:'',mode:'',modeT:0,big:0,fx:null};
const world=mk(W,H),wx=world.getContext('2d',{alpha:false});
const cam={x:240,y:150,h:300,from:null,t:9,man:null,manT:0};
let view=null,vx=null,scale=1,anim='full';
function setScene(key){const s=SCENES[key];if(ST.key==key)return;ST.key=key;ST.sc=s;if(!s.bg){s.bg=mk(W,H);const G=g;g=s.bg.getContext('2d',{alpha:false});s.build();g=G}
 Object.assign(ST,{t:s.t0||0,a:0,rare:null,intro:null,cast:null,speak:0,satFront:0,up:0});cam.man=null;dirty=1}
const setMode=m=>{if(ST.mode!=m){ST.mode=m;ST.modeT=0;cam.from={x:cam.x,y:cam.y,h:cam.h};cam.t=0}};
function castDraw(t){const c=ST.cast,sc=ST.sc;if(!c)return;const[sx,sy]=sc.stage,n=c.length,gap=n>3?21:26,q=ST.castT;
 c.forEach((o,i)=>{const side=i<n/2?-1:1,x0=sx+(i-(n-1)/2)*gap+(o.dx||0),arrive=clamp(q/1.5-i*.1),x=x0+side*(1-arrive)*84,sp=mod(Math.floor(q/3.4),n)==i&&q>2.4,b={...o};let d=o.d||(n==1?1:i<n/2?1:-1);delete b.d;delete b.dx;delete b.dy;delete b.lie;
  if(o.beast){shade(x,sy,14);beast(o.beast,x,sy+(o.dy||0),d,o.o||{});return}
  if(o.lie){lying(b,x0,sy-4,d);return}
  if(arrive<1){b.w=w8(q,10);d=-side}else if(!b.kneel&&!b.sit){if(sp&&!b.arm&&!b.item)b.arm=['fwd','chin','fwd','pray'][F(q/3.4)%4];if(sp)b.nod=mod(F(q*3),3)==0?1:0;if(!sp&&rnd(F(q/2.3)+i*9)>.8)b.look=-1}
  if(!b.arm)b.arm='down';shade(x,sy,9);put(b,x,sy+(o.dy||0),d)})}
let dirty=1;
function render(){const s=ST.sc,t=ST.t,a=ST.a;if(!s)return;g=wx;g.globalAlpha=1;g.globalCompositeOperation='source-over';dv=null;
 NOW.up=ST.up>0?1:0;NOW.mir=ST.up>0&&ST.upKind=='miracle'?1:0;NOW.hush=ST.upKind=='silence'&&ST.up>0?1:0;
 g.drawImage(s.bg,0,0);s.render(t,a,ST);
 if(ST.satFront){const[sx,sy]=s.stage;shade(sx+58,sy+4,10);const o={...SAT,...(s.satan||{}),front:1,arm:'back',k:1.18};put(o,sx+58,sy+4,1);dv={x:sx+58,y:sy+4,to:s.stageLight||-1,wall:[0,0,W,sy+2],s:o,d:1,wing:1}}
 castDraw(t);
 s.light(t,a,ST);lx.globalCompositeOperation='source-over';if(ST.cast&&ST.rare==null){lx.globalCompositeOperation='lighter';shine(s.stage[0],s.stage[1]-24,88,s.stageGlow||'#6a5a48',.8)}
 g.globalCompositeOperation='multiply';g.drawImage(lm,0,0);g.globalCompositeOperation='source-over';
 grade(s);devilAfter(t);if(s.after)s.after(t,a,ST);
 if(ST.up>0&&ST.upKind=='miracle'){const k=Math.sin(clamp(1-ST.up/TUNE.lookUp)*Math.PI);bloom(s.stage[0],s.stage[1]-20,120,'#fff0b8',k*.8);for(let i=0;i<26;i++){const p=mod(ST.a*.4+rnd(i),1);at(k*(1-p),()=>R(s.stage[0]+(rnd(i+7)-.5)*130,s.stage[1]-p*110,1,2,'#fff6d0'))}}
 if(ST.speak){const[x,y]=s.satAt?s.satAt(t):s.stage;at(.66,()=>R(0,0,W,H,'#07040c'));const o={...SAT,...(s.satan||{}),front:1,arm:ST.speak>1?'fwd':'back'};bloom(x,y-24,46,'#5a1020',.8);stamp(human(o),x,y,32,64,1);const dy=o.sit?11:0,ey=y-42*TUNE.figure+dy;R(x-2,ey,2,2,'#ffd84a');R(x+3,ey,2,2,'#ffd84a')}}
const gl=mk(120,75),gx=gl.getContext('2d'),gl2=mk(48,30),gx2=gl2.getContext('2d');
function grade(s){const m={glow:.5,...(s.grade||{})};gx.globalCompositeOperation='source-over';gx.imageSmoothingEnabled=true;gx.drawImage(world,0,0,120,75);gx.globalCompositeOperation='multiply';gx.drawImage(gl,0,0);gx.drawImage(gl,0,0);
 gx2.imageSmoothingEnabled=true;gx2.globalCompositeOperation='source-over';gx2.drawImage(gl,0,0,48,30);
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';at(m.glow,()=>g.drawImage(gl,0,0,W,H));at(m.glow*.8,()=>g.drawImage(gl2,0,0,W,H));g.imageSmoothingEnabled=false;g.globalCompositeOperation='source-over'}
function shotAt(shots,t){let i=0;while(i<shots.length-2&&t>=shots[i+1][0])i++;const a=shots[i],b=shots[i+1]||a,k=ez((t-a[0])/((b[0]-a[0])||1));return[1,2,3].map(n=>a[n]+(b[n]-a[n])*k)}
function camWant(){const s=ST.sc,m=ST.mode,q=ST.modeT*(TUNE.cameraSpeed);
 if(m=='speak'){const[x,y]=s.satAt?s.satAt(ST.t):s.stage;return[x,y-28,104]}
 if(m=='intro')return shotAt(s.introShots,q);
 if(m=='rare')return shotAt(s.rareShots,ST.rare||0);
 const st=[s.stage[0],s.stage[1]-(s.stageUp||34),s.stageH||138];
 if(m=='look')return[s.stage[0],s.stage[1]-52,196];
 if(m=='case'){const L=s.shots[s.shots.length-1][0],c=TUNE.castFor;if(q<c)return st;const p=mod(q-c,L+14);if(p>L){return st}return shotAt(s.shots,p)}
 return shotAt(s.shots,mod(q,s.shots[s.shots.length-1][0]))}
function showView(dt,now){if(!view||!ST.sc)return;let[x,y,h]=camWant();cam.t+=dt/TUNE.cameraBlend;if(cam.from&&cam.t<1){const k=ez(cam.t),f=cam.from;x=f.x+(x-f.x)*k;y=f.y+(y-f.y)*k;h=f.h+(h-f.h)*k}
 const as=view.width/view.height;h/=TUNE.zoom;h=Math.max(h,(as<.8?150:118)/as);
 if(cam.man){const k=now-cam.manT>5000?ez((now-cam.manT-5000)/1200):0,m=cam.man;if(k>=1)cam.man=null;else{x=m.x+(x-m.x)*k;y=m.y+(y-m.y)*k;h=m.h+(h-m.h)*k}}
 h=Math.min(h,H,W/as);const w=h*as;x=clamp(x,w/2,W-w/2);y=clamp(y+(ST.shake||0),h/2,H-h/2);scale=view.clientWidth/w;cam.x=x;cam.y=y;cam.h=h;
 vx.imageSmoothingEnabled=false;vx.drawImage(world,x-w/2,y-h/2,w,h,0,0,view.width,view.height)}
let lastN=0,acc=0;
function step(dt){const s=ST.sc;ST.modeT+=dt;if(ST.up>0){ST.up-=dt;if(ST.upKind!='silence')ST.a+=dt}else{ST.a+=dt;if(!ST.speak)ST.t+=dt}
 if(ST.cast)ST.castT+=dt;if(ST.rare!=null)ST.rare+=dt;if(ST.intro!=null)ST.intro+=dt}
function tick(n){requestAnimationFrame(tick);if(!ST.sc||view.offsetParent===null)return;let dt=Math.min(.1,(n-lastN)/1000);lastN=n;
 if(anim=='off'&&ST.mode!='rare'&&ST.mode!='intro'){if(dirty||ST.modeT<.2){ST.modeT=.3;ST.castT=9;cam.from=null;render();showView(0,n);dirty=0}else if(cam.man)showView(0,n);return}
 step(dt);acc+=dt;const f=1/(anim=='gentle'?Math.min(15,TUNE.fps):TUNE.fps);if(acc>=f||dirty){acc=acc%f;render();dirty=0}showView(dt,n)}
function fitView(){const d=Math.min(devicePixelRatio||1,2);const w=F(view.clientWidth*d),h=F(view.clientHeight*d);if(w&&h&&(view.width!=w||view.height!=h)){view.width=w;view.height=h;dirty=1;if(ST.sc&&world)showView(0,performance.now())}}
function startEngine(cv){view=cv;vx=cv.getContext('2d',{alpha:false});const ro=new ResizeObserver(fitView);ro.observe(cv);self.viewRO=ro;fitView();
 let drag=null;cv.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,c:{x:cam.x,y:cam.y,h:cam.h}};cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!cam.man&&Math.hypot(dx,dy)<6)return;const c=drag.c,w=c.h*cv.width/cv.height;cam.man={h:c.h,x:clamp(c.x-dx/scale,w/2,W-w/2),y:clamp(c.y-dy/scale,c.h/2,H-c.h/2)};cam.manT=performance.now()};
 cv.onpointerup=cv.onpointercancel=()=>drag=null;requestAnimationFrame(n=>{lastN=n;tick(n)})}
// walk from a to b, stand, walk back, stand. Returns position, direction and walk frame (undefined when standing).
const pace=(t,P,a,b,s=9)=>{const p=mod(t,P)/P,d=b>a?1:-1;if(p<.38)return{x:a+(b-a)*p/.38,d,w:w8(t,s)};if(p<.5)return{x:b,d};if(p<.88)return{x:b+(a-b)*(p-.5)/.38,d:-d,w:w8(t,s)};return{x:a,d:-d}};
const walker=(o,p,y)=>{shade(p.x,y,7);put({...o,...(p.w!=null?{w:p.w}:{})},p.x,y,p.d)};
// ground that rolls: yf(x) is the ridge, lit along its edge
const dune=(yf,cols,edge,s=0,y1=H)=>{for(let x=0;x<W;x++){const y0=F(yf(x)),up=yf(x+3)<yf(x)-.2;for(let y=y0;y<y1;y++){const v=(y-y0)/(y1-y0)*(cols.length-1),q=tone(cols,v,x,y),n=rnd(x*1.7+y*13.1+s);R(x,y,1,1,n>.994?mix(q,edge,.5):n<.008?dim(q,.82):q)}R(x,y0,1,up?1:2,edge)}};
