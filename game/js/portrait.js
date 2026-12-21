// Close-ups, where the scene is too small for what needs to be seen. Each draws onto a canvas from its own small pixel grid.
{
const PW=112,PH=112,buf=mk(PW,PH);
const DRESS={desert:{c:'#1f1726',t:'cloak'},jerusalem:{c:'#241a2c',t:'cloak'},rome:{c:'#1b1522',t:'toga'},council:{c:'#17131f',t:'robe'},wide:{c:'#1d1830',t:'cloak'},ice:{c:'#14121a',t:'ruff'},azusa:{c:'#17151d',t:'suit'},vatican:{c:'#121016',t:'cassock'}};
self.drawPortrait=(cv,era,t,mood='')=>{const G=g;g=buf.getContext('2d');const d=DRESS[era]||DRESS.desert,cx=56;
 // the dark behind him, breathing
 for(let y=0;y<PH;y++)for(let x=0;x<PW;x++){const v=clamp(1.05-Math.hypot(x-cx,y-50)/70+Math.sin(t*.7)*.04);const i=v*4+bay(x,y)-.5;R(x,y,1,1,['#08050c','#14080f','#240b14','#3a0e1a','#521220'][clamp(Math.floor(i),0,4)])}
 const nod=Math.sin(t*.9)*.8,bl=mod(t,5.3)<.14||mod(t,8.1)<.1,smile=mood=='none'?0:mood=='wide'?2:1,Y=y=>y+nod;
 // shoulders
 poly([[8,112],[14,96],[36,86],[56,90],[76,86],[98,96],[104,112]],d.c);poly([[14,96],[36,86],[40,90],[20,100]],mix(d.c,'#8a4a5a',.35));poly([[76,86],[98,96],[95,99],[72,90]],mix(d.c,'#5a3a5a',.3));
 // neck
 poly([[46,72],[66,72],[67,92],[56,98],[45,92]],'#a97a72');poly([[46,74],[66,74],[66,84],[56,87],[46,82]],'#7a4e54');
 if(d.t=='suit'){poly([[44,88],[56,112],[34,112]],'#efe7dc');poly([[68,88],[56,112],[78,112]],'#efe7dc');poly([[40,86],[53,112],[28,112],[26,92]],d.c);poly([[72,86],[59,112],[84,112],[86,92]],d.c);seg(41,87,53,111,1,'#3a3444');seg(71,87,59,111,1,'#3a3444');poly([[53,93],[59,93],[61,112],[51,112]],RED);R(53,92,7,4,'#b00e28')}
 else if(d.t=='cassock'){R(43,86,27,6,d.c);R(51,87,10,4,'#f2ece4');for(let i=0;i<4;i++)R(55,95+i*5,2,2,RED);poly([[28,92],[44,86],[46,112],[30,112]],mix(d.c,'#000000',.3))}
 else if(d.t=='ruff'){for(let i=0;i<17;i++){const x=32+i*3;ell(x,88+Math.sin(i/16*3.14)*5,2.4,5,i%2?'#e9e4dc':'#b9b2b4')}R(54,96,4,16,RED)}
 else{poly([[30,90],[56,106],[82,90],[76,85],[56,97],[36,85]],mix(d.c,'#6a3a4a',.4));if(d.t=='toga')poly([[78,86],[92,92],[52,112],[38,112]],RED);else{ell(72,94,4,4,RED);R(71,92,2,2,'#ff8a90')}}
 // hair behind, ears
 ell(cx,Y(40),25,27,'#0c080f');ell(33,Y(50),3,6,'#c79a88');ell(79,Y(50),3,6,'#9a6f68');
 // face
 poly([[34,Y(34)],[38,Y(22)],[56,Y(18)],[74,Y(22)],[78,Y(34)],[77,Y(54)],[71,Y(69)],[61,Y(79)],[51,Y(79)],[41,Y(69)],[35,Y(54)]],'#e2bfa6');
 poly([[62,Y(20)],[74,Y(22)],[78,Y(34)],[77,Y(54)],[71,Y(69)],[61,Y(79)],[57,Y(79)],[66,Y(66)],[70,Y(50)],[68,Y(34)]],'#bd9184');
 poly([[35,Y(54)],[41,Y(69)],[51,Y(79)],[46,Y(66)],[40,Y(58)]],'#cfa38f');poly([[70,Y(52)],[76,Y(56)],[70,Y(69)],[64,Y(74)],[67,Y(62)]],'#99696a');
 for(let i=0;i<10;i++)R(40+i,Y(58+i*.9),2,1,'#c08f80');
 ell(47,Y(29),7,4,'#f0d6bf');ell(43,Y(55),4,2,'#efcfb8');
 // eyes: tired, amused
 [[45,1],[66,-1]].forEach(([x,z])=>{ell(x,Y(47),7,4,z>0?'#b98a80':'#8f6466');R(x-6,Y(43),13,1,'#4a2c34');if(bl){R(x-5,Y(47),11,1,'#4a2c34')}else{poly([[x-6,Y(47)],[x-3,Y(44.6)],[x+4,Y(44.6)],[x+6,Y(47)],[x+3,Y(50)],[x-3,Y(50)]],'#f4ead8');const gx=x+(mood=='away'?3:Math.round(Math.sin(t*.37)*1.4));ell(gx,Y(47),2.5,2.5,'#c98a12');R(gx-1,Y(46),3,3,'#ffd23f');R(gx,Y(45),1,4,'#1a0c08');R(gx+1,Y(45),1,1,'#fff');R(x-6,Y(44),12,1,'#2a141c');R(x-5,Y(45),11,1,'#5a3640')}R(x-4,Y(52),9,1,'#a57468');R(x-3,Y(54),7,1,'#c69a8a')});
 // brows, one raised a little
 poly([[37,Y(39)],[51,Y(41)],[52,Y(39)],[44,Y(36)]],'#160d14');poly([[74,Y(36)],[60,Y(40)],[59,Y(38)],[67,Y(34)]],'#160d14');
 // nose
 seg(57,Y(42),59,Y(57),1,'#b98a7c');poly([[53,Y(58)],[56,Y(44)],[58,Y(58)]],'#f0d3bc');R(52,Y(60),3,1,'#8a5a5a');R(58,Y(60),4,1,'#7a4c50');R(54,Y(61),4,1,'#c99684');
 // mouth: a smile at one corner
 const my=Y(68);seg(49,my,60,my,1,'#6a2c34');if(smile){seg(60,my,65,my-smile-1,1,'#6a2c34');R(66,my-2-smile,1,2,'#a5706a');seg(49,my,47,my-(smile>1?2:0),1,'#6a2c34')}R(50,my+1,10,1,'#c4877e');R(51,my+3,8,1,'#a8746c');R(52,my-2,7,1,'#d5a896');
 // chin
 R(54,Y(76),5,1,'#c79a88');
 // swept hair, widow's peak
 poly([[32,Y(44)],[31,Y(26)],[40,Y(13)],[56,Y(8)],[73,Y(13)],[81,Y(27)],[80,Y(44)],[76,Y(30)],[68,Y(24)],[58,Y(29)],[55,Y(29)],[45,Y(23)],[37,Y(30)]],'#100a14');
 [[44,22,38,12],[50,21,48,11],[60,22,64,11],[68,22,73,15]].forEach(([a,b,c,e])=>seg(a,Y(b),c,Y(e),1,'#3d3046'));
 g=G;const x=cv.getContext('2d');cv.width=PW;cv.height=PH;x.drawImage(buf,0,0)};
// two dice on dark wood: the same roll every time, unless a ruling surprised him
self.drawDice=(cv,t,a=6,b=6)=>{const G=g,bw=112,bh=64,o=mk(bw,bh);g=o.getContext('2d');for(let y=0;y<bh;y++)for(let x=0;x<bw;x++)R(x,y,1,1,(Math.sin(y*.9+Math.sin(x*.05)*2)+1)/2>bay(x,y)?'#3a2018':'#2a1512');
 const q=clamp(t/1.1),die=(x,y,n,s)=>{const r=(1-ez(q))*5,X=x-(1-ez(q))*70*s,Yy=y-Math.abs(Math.sin(q*9))*18*(1-q),N=q<1?1+Math.floor(rnd(Math.floor(t*14)+s)*6):n;poly([[X-13,Yy+18],[X+17,Yy+18],[X+22,Yy+23],[X-8,Yy+23]],'#140808');R(X-13,Yy-10,27,28,'#e9dcc0');R(X-13,Yy-10,27,3,'#fffaf0');R(X+11,Yy-10,3,28,'#b9a688');R(X-13,Yy+15,27,3,'#a8957a');
  ({1:[[0,0]],2:[[-7,-7],[7,7]],3:[[-7,-7],[0,0],[7,7]],4:[[-7,-7],[7,7],[-7,7],[7,-7]],5:[[-7,-7],[7,7],[-7,7],[7,-7],[0,0]],6:[[-7,-7],[7,7],[-7,7],[7,-7],[-7,0],[7,0]]})[N].forEach(([a,b])=>ell(X+a,Yy+3+b,2,2,N==1?RED:'#1a1014'))};
 die(38,28,a,1);die(74,34,b,2);g=G;cv.width=bw;cv.height=bh;cv.getContext('2d').drawImage(o,0,0)};
// the chessboard on the ice. k: 0 at the start, 1 when he has all but lost. He plays red.
self.drawChess=(cv,k)=>{const G=g,bw=112,bh=84,o=mk(bw,bh);g=o.getContext('2d');grad(0,0,bw,bh,['#a9c4d4','#d5e6ee','#8fb0c4']);
 const at2=(c,r)=>[18+c*9.5+(7-r)*.6*(c-3.5)*-.25,12+r*8.2];poly([[10,8],[102,8],[106,82],[6,82]],'#2a1a18');for(let r=0;r<8;r++)for(let c=0;c<8;c++){const[x,y]=at2(c,r);R(x,y,9.6,8.4,(r+c)%2?'#5a3a30':'#d9c4a0')}
 const pc=(c,r,kind,cl)=>{const[x,y]=at2(c,r),X=x+5,Yy=y+7,hi=mix(cl,'#ffffff',.35);R(X-3,Yy-1,7,2,'#140c10');const h=kind=='p'?6:kind=='k'?12:9;poly([[X-2.5,Yy],[X-1,Yy-h+2],[X+2,Yy-h+2],[X+3,Yy]],cl);ell(X+.5,Yy-h+1,2,2,cl);R(X-1,Yy-h+1,1,h-2,hi);if(kind=='k'){R(X,Yy-h-4,1,4,cl);R(X-1,Yy-h-3,3,1,cl)}if(kind=='r')R(X-2,Yy-h,5,3,cl)};
 const D='#e8e4dc',S='#c01030',black=[[0,0,'r'],[2,1,'p'],[4,0,'k'],[5,1,'p'],[3,2,'b'],[7,0,'r'],[6,2,'p'],[1,2,'n'],[4,2,'p']],red=[[4,7,'k'],[0,7,'r'],[7,7,'r'],[3,6,'b'],[2,6,'p'],[5,6,'p'],[1,5,'n'],[6,6,'p'],[3,5,'q'],[0,6,'p'],[7,6,'p'],[4,5,'p']];
 const keep=Math.max(1,Math.round(red.length*(1-k)));black.forEach(([c,r,q],i)=>pc(c,Math.min(6,r+Math.round(k*(i%4))),q,D));red.slice(0,keep).sort((a,b)=>a[1]-b[1]).forEach(p=>pc(...p,S));g=G;cv.width=bw;cv.height=bh;cv.getContext('2d').drawImage(o,0,0)};
// one speaker's face, cut from their own sprite
self.drawFace=(cv,o)=>{const p={...o};['d','dx','dy','lie','n','kneel','sit','item','arm2'].forEach(k=>delete p[k]);p.k=1;p.arm='down';const c=human(p);cv.width=30;cv.height=30;const x=cv.getContext('2d');x.fillStyle='#0008';x.drawImage(c,17,2,30,30,0,0,30,30)};
}
