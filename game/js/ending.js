// The ending: his list, the light, the voice, the window, and what your rulings were like.
{
const N={};['zero','one','two','three','four','five'].forEach((w,i)=>N[i]=w);
// what he has noticed. [when, what he reads out]
const LIST=[
 [G=>G.is('wives',0)&&G.is('wives2',1),'“A vow is not undone by a mistake.” That was in the morning. By the afternoon you had told the man that he was free of her. It was the same marriage. It was the same day.'],
 [G=>G.is('three',0)&&G.is('onename',1),'Constantinople. “Father, Son and Spirit. I have never been alone.” They have been saying that every Sunday for fifteen hundred years, because of you. And then two men by a river ask you for your name, and you tell them one word. I nearly fell in.'],
 [G=>G.is('three',1)&&G.is('onename',0),'You told that old man from Libya, “I am one. It was I who came.” He knelt down. It hurt his knees. And then, when somebody else came to you with the very same thing, you sent him back to the other side’s words. He had only said what you said.'],
 [G=>G.is('change',1)&&G.is('chosen',0),'You told Keturah that she had moved you. “You asked, and I turned.” You told two professors in Leiden that it had all been settled before there was a morning. I would love to hear those two sentences in the same room.'],
 [G=>G.is('change',0)&&save.miracles.length>0,'“I do not change. He was always going to live.” And then somebody looked sad enough, and you broke the rules of nature for them. I counted. Do you know how many people had just been told that it was settled?'],
 [G=>G.is('hell',0)&&G.is('deathbed',0)||G.is('hell',0)&&G.is('deathbed',1),'The soldier who killed Marcella’s boy: “for ever.” The soldier who killed Marijke’s family: come in, come in. What was it, the three weeks? The ladder? I could have told the first one, if you’d let me know that it was down to timing.'],
 [G=>G.is('hell',1)&&G.is('unheard',1),'“I will not lose any of them.” You said that in Rome, and I was moved. Then a girl dies on an island, with bread on a stone, and you tell the monk that he should have rowed faster.'],
 [G=>G.is('hell',0)&&G.is('dead',0),'You told Yoram to keep on asking for his brother. And you told Marcella that it was for ever. So what was it that he was asking for, every night, with that little boy learning the words?'],
 [G=>G.is('water',0)&&(G.is('ice',0)||G.is('ice',3)),'In the desert there were two men, and one skin of water. “Drink,” you said. “I have not commanded you to die.” In Holland there were two men, and some thin ice, and you told him to turn around. One of them got to grow old, and one of them got to be burned. I have looked for the difference. I think it was the weather.'],
 [G=>(G.is('water',1)||G.is('water',2))&&G.is('ice',1),'You told a man in the desert to give up his water, and his life with it, for a stranger. And on the ice you said, “Run.” I liked the second one better. I just wondered what the first man would think.'],
 [G=>G.is('tigress',1)&&(G.is('ice',0)||G.is('ice',3)),'“His life was not his to throw away.” That was the prince, with the tigress. Then there was Dirk, on the ice, and you had him throw it away for a man who was chasing him. Was it only that he’d asked you first?'],
 [G=>G.is('liar',1)&&G.is('statue',3),'“A true verdict cannot rest on a lie.” I wrote that one down. I thought it was very fine. And then that monk, with his sponge and his bit of string. “I can use a crooked pipe.” Can you? Or can’t you?'],
 [G=>(G.is('ferry',0)||G.is('ferry',2))&&G.is('liar',1),'When the ferryman lied, he was a hero. When the potter lied, you let a murderer walk out into the sun. They were both doing it for the dead girl’s sake, or somebody’s. I expect it’s in how you say it.'],
 [G=>G.is('parents',1)&&G.is('born',0),'“No one answers for a sin that is not theirs.” The orange, do you remember? She was saving it. And then somebody’s newborn cries, down the hall, and there is something wrong with it already. It was an hour old.'],
 [G=>G.is('parents',0)&&(G.is('hell',1)||G.is('hell',2)),'You sold an eleven-year-old, to pay for what her father did. The same voice told Marcella that the door was not locked. The girl’s door was locked. I was there. I heard it.'],
 [G=>G.is('book',0)&&G.is('bread',2),'Felix’s baptisms were good, you said. “It was never his to give. It was mine.” So the water is really you. But the bread is only bread. I’m sure that there’s a chart somewhere.'],
 [G=>G.is('icons',1)&&G.is('mary',1),'You had Theodote put away a painting the size of her hand. But a woman kneels in a pantry, and prays to somebody else altogether, and that one you passed along.'],
 [G=>G.is('theotokos',1)&&G.is('bread',0),'“I had no beginning, and I have no mother.” You were very firm. But you do have a body, and it’s on a plate in Picardy. She’d have been glad to know that she’d been leaving something out.'],
 [G=>G.is('seat',0)&&(G.is('split',0)||G.is('pope',0)),'In Medina you let the people choose. In Rome, you gave the keys to one man. I’m not saying that it’s because of who they were. I’m only saying that somebody will.'],
 [G=>G.is('pope',1)&&G.is('isthis',0),'“If anyone tells you what is not in the book, let him go hungry.” Then they started to shout in a stable in Los Angeles, and rolled on the floor, and it was “me, all of it”. I looked it up. The rolling isn’t in there.'],
 [G=>G.is('isthis',3)&&G.is('vatican',1),'You told Seymour that they did not need a new fire. That was fifty-six years ago. And tonight you told a square full of cardinals to go on. He was a better man than most of them. He had his head in a box.'],
 [G=>G.mir('curse')||G.mir('plague'),'You stopped a fever once. It was one camp, or one village, I forget. You were sorry for them. I went and stood in the next one along. I thought that somebody should.'],
 [G=>G.is('doctor',1)&&!G.mir('doctor'),'“I healed you, and I have not changed.” That’s what you told Henry Voss. He held on. Clara had her hand on the latch, do you remember? You never did mention what you were going to do.'],
 [G=>G.is('runaway',2)&&G.is('ferry',0),'A ferryman lied to hide nine people, and you told him he’d done right. A girl came down the steps, with nobody, and you sent her back.'],
 [G=>G.has('runaway2')&&G.is('runaway2',2),'“I am sorry.” You said that. I had never heard you say it before. I looked up. I want you to know that I looked up.'],
 [G=>5-save.sil>=2&&save.mode=='full'||3-save.sil>=2&&save.mode!='full','There are the ones you didn’t answer, too. They’re on a separate page. You would be surprised at how many of them took it for a yes.'],
 [G=>G.is('voice',1),'You let Hodesh think that it had been a test. You let him think that I was you. I have always wondered if you noticed how easy that was.'],
 [G=>G.is('voice',0)||G.is('voice',2)||G.is('voice',3)||G.quiet('voice'),'That boy on the hill. I’d been at it for eleven years, every single night, and you never said a word to anyone until the knife was up. I only mention it because he did.'],
 [G=>G.has('runaway'),'Chloris came down the steps in the rain, and you gave a ruling. It was a good ruling. Somebody else paid for it. They always do, and it’s never on the bill.']];
function lines(){const l=LIST.filter(([w])=>{try{return w(G)}catch{return 0}}).map(x=>x[1]).slice(0,save.mode=='full'?5:4);
 return['Don’t get up. I only need a moment of your time. I’ve been keeping notes.','You did very well. I mean that. They’ll be talking about you for years. I’ve just got one or two small things that I couldn’t make add up, and I thought, who better to ask?',...l,'I could go on. There’s a page here about the look on your face. The point is, old friend, that I have worked with him. I know how he talks. And you never once sounded like you knew. You sounded like somebody who was trying as hard as they possibly could, in the dark, and hoping that nobody would']}
const F0=$('finale'),page=(...n)=>{F0.replaceChildren(...n);F0.scrollTop=0};

function start(where){if(where=='results')return results(1);clearInterval(self.ptE);
 const go=()=>{home.hidden=true;F0.hidden=true;game.hidden=false;setScene('vatican');fitView();paintSec('vatican');place(SECS.vatican.place);soundEra('vatican');game.classList.add('satan');game.classList.remove('wide');ST.cast=null;ST.t=80;ST.speak=1;setMode('speak');$('count').textContent='';speech()};
 if(ST.key!='vatican'||game.hidden)black(go);else go()}
function speech(){const L=lines();let k=0;const cv=el('canvas',{role:'img','aria-label':'Satan, with a sheaf of notes'}),box=el('div'),btn=el('button',{on:()=>add()},'Go on');clearInterval(pt);
 const dr=()=>{if(cv.isConnected)drawPortrait(cv,'vatican',OPT.anim=='off'?1:performance.now()/1000,k>=L.length?'none':k==1?'wide':'');else clearInterval(self.ptE)};
 fresh(el('div',{cls:'devil'},cv,el('h1',{},'Satan')),box,choices([btn]));dr();self.ptE=setInterval(dr,90);
 const add=()=>{box.querySelectorAll('p').forEach(e=>e.classList.add('old'));box.append(el('p',{cls:'fade'},L[k++]));body.scrollTo({top:body.scrollHeight,behavior:'auto'});if(k==L.length){btn.disabled=true;setTimeout(light,FAST?50:9000)}};add()}
// the light comes while he is still talking
function light(){clearInterval(self.ptE);const cv=el('canvas',{cls:'fall',role:'img','aria-label':'Satan on his knees with his face to the ground, his papers scattered, in a great white light'}),say=el('div',{cls:'say1'});page(el('div',{cls:'white'},cv,say));F0.hidden=false;F0.className='flash';game.hidden=true;game.classList.remove('satan');ST.speak=0;SOUND.on&&bell(98);
 const t0=performance.now(),D=FAST?.05:1;const dr=()=>{if(!cv.isConnected)return;const t=(performance.now()-t0)/1000/D;fall(cv,OPT.anim=='off'?12:t);requestAnimationFrame(dr)};dr();
 const after=(s,f)=>setTimeout(f,s*1000*D);after(6.5,()=>say.append(el('p',{cls:'fade red'},'“Lord.”')));after(9.5,()=>say.append(el('button',{cls:'fade',on:voice},'Look up')))}
function fall(cv,t){const w=160,h=120;if(cv.width!=w){cv.width=w;cv.height=h}const G0=g;g=cv.getContext('2d');for(let y=0;y<h;y+=1){const v=y/h;R(0,y,w,1,mix('#ffffff',v>.5?'#d9d2c4':'#f4eee0',v))}
 for(let i=0;i<40;i++)R(rnd(i)*w,64+rnd(i+9)*40,6+rnd(i)*14,1,'#c9c0b0');
 const down=span(t,3.4,5);g.save();g.translate(0,-24);
 // his shadow, small, falling the right way, with no wings
 at(.35,()=>poly([[74,104],[90,104],[90+18*(1-down*.4),114],[72-2,114]],'#4a4454'));
 const S={...SAT,...SCENES.vatican.satan};if(t<3.4)put({...S,arm:t>1.6?'cover':'fwd',nod:t>1.6?-2:0,item:t>1.6?undefined:'paper'},82,106,-1);
 else if(t<4.6)put({...S,kneel:1,arm:'cover',nod:F(down*3),item:0},82,106,-1);
 else{ // face to the ground
  poly([[74,106],[78,97],[88,92],[98,95],[102,106]],'#14111a');poly([[78,97],[88,92],[96,94],[88,96],[80,100]],'#2f2838');ell(70,102,5,4,'#120c14');R(66,103,3,2,'#ecc9b0');seg(76,104,60,106,3,'#1f1a28');R(56,105,5,3,'#ecc9b0');poly([[87,93],[91,93],[93,106],[89,106]],RED);R(100,103,7,3,'#0a080e')}
 for(let i=0;i<11;i++){const p=clamp((t-1.6-i*.07)*.8);if(p>0){const x=70+(rnd(i)-.5)*90*p,y=78+p*p*(18+rnd(i+5)*18);poly([[x,y],[x+7,y-1+rnd(i)*2],[x+8,y+3],[x+1,y+4]],'#fffdf6');R(x+2,y+1,4,1,'#b9ae9c')}}
 g.restore();g=G0}
const V=r=>VERSES[r][OPT.tr=='kjv'?0:1];
function voice(){const T_=[
 [V('Job 38:4'),V('Job 38:7')],
 ['You were not there. It was very beautiful. I would have liked to show you.','You have sat in my place for a while. You have found out how high up it is, and how far they carry, those voices. You found out that whatever you say to one of them is overheard by another.'],
 ['He is right about your list. He is nearly always right. It is the least important thing about him.','No one can understand me but me. I did not ask you to. Every one of those people you were frightened for, I have known since before the light. The girl with the orange. The boy who carried the wood. I know how each of them turned out. I will not tell you. But you can stop holding your breath.'],
 ['You tried so hard for them.','You would lie awake over one of them, and there were so many of them, and you did not turn a single one away without looking at their face. I was watching you do it. I have been where you were sitting. I have also been where they were standing.','You have wondered, all this time, what I would have said. Go and ask me. You know how it is done. You have been listening to people do it all night.']];
 let k=0;const box=el('div',{cls:'iam'}),b=el('button',{on:()=>k<T_.length?add():glass()},'…');page(el('div',{cls:'white voice'},box,b));F0.className='';const add=()=>{box.replaceChildren(...T_[k].map((p,i)=>el('p',{cls:'fade',style:''},p)));if(k==0)box.append(el('p',{cls:'cite fade'},'Job 38:4 and 7'));k++;b.textContent=k<T_.length?'Go on':'Get up';b.focus({preventScroll:true})};add()}

// ---- the window: one pane for every ruling, each made of the letters of its own title ----
const HUE={desert:['#e8743a','#f2b04a','#d94f34','#f6cf7a'],jerusalem:['#d8344f','#f0b03c','#b8407a','#f29a5a'],rome:['#f08a2c','#a83a2a','#ffc65c','#c96a34'],council:['#8a4fd0','#d9a23a','#5a3fb0','#c97ae0'],wide:['#17a79c','#ffd05c','#2a7fd0','#5fdcc0'],ice:['#7fc4e8','#e8f2f6','#3f86c4','#b8dcf0'],azusa:['#ff6a1e','#ffd23f','#ff3b30','#ff9d3c'],vatican:['#e8364f','#fff0c4','#ffb02e','#c9243c']};
const SEC=['desert','jerusalem','rome','council','wide','ice','azusa','vatican'];
function panes(){const by=SEC.map(s=>save.steps.filter(x=>CASES[x].sec==s&&x in save.picks&&!CASES[x].satan));const X0=70,X1=930,cw=(X1-X0)/8,yb=1230,out=[];
 by.forEach((ids,c)=>{const x=X0+c*cw,top=560+Math.abs(c-3.5)*16,n=Math.max(1,ids.length),h=(yb-top)/n;ids.forEach((id,i)=>{const y1=yb-i*h,y0=y1-h,last=i==n-1,p=new Path2D();const L=x+7,Rr=x+cw-7;if(last){const m=(L+Rr)/2,r=Math.min(70,h*.7);p.moveTo(L,y1-3);p.lineTo(L,y0+r);p.quadraticCurveTo(L,y0+r*.35,m,y0-10);p.quadraticCurveTo(Rr,y0+r*.35,Rr,y0+r);p.lineTo(Rr,y1-3)}else p.rect(L,y0+3,Rr-L,h-6);p.closePath();
  const pk=save.picks[id],pal=HUE[SEC[c]];out.push({id,p,box:[L,y0-12,Rr-L,h+14],col:pk==-1?'#8f96a6':pk==-2?'#fff2b0':pal[(i+pk)%4],word:CASES[id].t})})});
 // the rose, coloured by what you leaned towards
 const s=score(save.picks),v=s.ax,m=Math.max(1,...v.map(Math.abs)),R0=[[500,300,72,150,12],[500,300,154,232,16]];const pc=[['#ffc93f','#d8263f'],['#5fdcc0','#b0561f'],['#3a6fe0','#7fce5a'],['#ff6a1e','#8fa8c4'],['#a45cf0','#2fa88a'],['#e8364f','#f4e2b8']];
 const rose=[];R0.forEach(([cx,cy,a,b,n],r)=>{for(let i=0;i<n;i++){const A=i/n*TAU-Math.PI/2+.02+(r?TAU/32:0),B=A+TAU/n-.04,p=new Path2D();p.arc(cx,cy,b,A,B);p.arc(cx,cy,a,B,A,true);p.closePath();const q=i%6,k=v[q]/m;rose.push({p,box:[cx-b,cy-b,b*2,b*2],col:mix(pc[q][k>=0?0:1],'#20304a',.32-Math.abs(k)*.3),word:'THY WILL BE DONE'})}});
 const c=new Path2D();c.arc(500,300,66,0,TAU);rose.push({p:c,box:[434,234,132,132],col:'#fff6d8',word:'I AM'});return{out,rose}}
function drawPane(x,q,seed){const cw=13,ch=19,[a,b,w,h]=q.box,L=q.word.toUpperCase().replace(/[^A-Z]/g,'')||'AMEN';x.save();x.clip(q.p);x.fillStyle=dim(q.col,.5);x.fillRect(a,b,w,h);x.font=`700 ${ch*.98}px ui-monospace,Menlo,Consolas,"DejaVu Sans Mono",monospace`;x.textAlign='center';x.textBaseline='middle';let n=0;const x0=Math.floor(a/cw)*cw,y0=Math.floor(b/ch)*ch;
 for(let y=y0;y<b+h;y+=ch)for(let X=x0;X<a+w;X+=cw){const v=(y-b)/h,k=.86+rnd(seed*7+n)*.28;x.fillStyle=mix(q.col,'#ffffff',clamp((.32-v*.42)+(k-1)*.7));x.fillText(L[n++%L.length],X+cw/2,y+ch/2+1)}x.restore()}
function windowFrame(x){x.fillStyle='#08060a';x.beginPath();x.moveTo(40,1262);x.lineTo(40,560);x.bezierCurveTo(40,250,250,60,500,18);x.bezierCurveTo(750,60,960,250,960,560);x.lineTo(960,1262);x.closePath();x.fill();x.lineWidth=10;x.strokeStyle='#4a4038';x.stroke();x.lineWidth=3;x.strokeStyle='#a08c62';x.stroke()}
function paintWindow(cv,anim2){const d=Math.min(2,devicePixelRatio||1)*Math.min(1.4,Math.max(.6,cv.clientWidth/560));cv.width=1000*d;cv.height=1280*d;const x=cv.getContext('2d');x.scale(d,d);windowFrame(x);const{out,rose}=panes();const all=[];rose.forEach((r,i)=>all.push([r,i]));const seq=[...out.map((o,i)=>[o,i+40]),...all.reverse()];
 // the dark spandrels hold faint letters too
 cv.panes=out;if(!anim2||OPT.anim=='off'){seq.forEach(([q,s])=>drawPane(x,q,s));return}
 let i=0;const total_=FAST?.2:9,t0=performance.now(),st=()=>{if(!cv.isConnected)return;const want=Math.min(seq.length,Math.floor((performance.now()-t0)/1000/total_*seq.length)+1);while(i<want){drawPane(x,seq[i][0],seq[i][1]);if(SOUND.on&&SOUND.ctx&&i%3==0)pluck(196*Math.pow(2,[0,2,4,7,9,12,14,16][i%8]/12),'sine',0,.04);i++}if(i<seq.length)requestAnimationFrame(st)};st()}
function glass(){save.done=1;keep();store.set('done',1);const cv=el('canvas',{cls:'glass',role:'img','aria-label':'A tall stained glass window made of letters, with one pane for every ruling you made'});
 const cap=el('p',{cls:'cap','aria-live':'polite'},'One pane for each thing that you were asked.');page(el('div',{cls:'gl'},cv,cap,el('button',{cls:'go',on:()=>results()},'See what your rulings were like')));tapPane(cv,cap);requestAnimationFrame(()=>paintWindow(cv,1))}
const tapPane=(cv,cap)=>cv.onclick=e=>{const r=cv.getBoundingClientRect(),x=cv.getContext('2d'),X=(e.clientX-r.left)/r.width*1000,Y=(e.clientY-r.top)/r.height*1280;x.save();x.setTransform(1,0,0,1,0,0);const q=(cv.panes||[]).find(q=>x.isPointInPath(q.p,X,Y));x.restore();if(q)cap.textContent=nameOf(q.id)+': '+saidOf(q.id)};
const nameOf=id=>CASES[id].t,saidOf=id=>{const p=save.picks[id];return p==-1?'you kept silent.':p==-2?'you worked a miracle.':T(T(CASES[id].opts)[p][0])};

// ---- the results ----
const IMAGE=[
 [[1,.6,0,0,-.2,0],'The Father on the road','You were always looking down the road for somebody. You ran to meet people before they had finished apologizing, and it was other people, usually the ones who had stayed at home, who had to live with that.'],
 [[-1,-.1,.3,-.3,.6,.2],'The Judge who cannot be bribed','You believed that what people do matters, and that saying so is a form of respect. People knew where they stood with you. Some of them wished that they had not.'],
 [[.8,-.6,-.7,0,-.4,-.3],'The One who asks','You kept on handing the question back. You trusted people with more than they thought they could carry, and quite often they carried it.'],
 [[0,.7,1,.1,.2,0],'The Potter','You held on to things. In your hands nothing was finally an accident, and frightened people slept better for it. The ones who asked you “why?” were harder to look at.'],
 [[.2,.1,-.2,1,-.4,-.6],'The Fire that does not burn the bush','You were never where they had left you. You liked an open door, and a raised voice, and a thing that nobody had planned. It is hard to build a church on that. It is hard to have one without it.'],
 [[.2,0,0,.1,1,.9],'The Builder of the house','You cared about the house, and the table, and the words that get handed down, because one person’s courage does not last for very long by itself. You knew what it cost the ones who stood outside.'],
 [[.8,0,-.2,-.2,-.9,-.8],'The Still Small Voice','You did not care much for buildings. You went into kitchens, and you spoke to people one at a time, too quietly for anyone else to write down.'],
 [[.9,.2,0,.2,.6,.7],'The Physician','You saw illness where others saw crimes. You used what was to hand, water and bread and oil, and you did not expect anyone to be well by the morning.'],
 [[-.3,-.9,-.5,0,.1,0],'The Taskmaster who stays late','You asked a great deal of them. But you never asked them to do it alone, and you never once told them that it was easy.'],
 [[.6,.7,.3,.7,0,0],'The Host who fills the table','There was always room. There was always more bread than there had been. You let the wrong people in, and you put them beside each other, and you called it supper.']];
const WHO=[['E',[.9,0,-.4,.4,.5,.6],'Gregory of Nyssa','a gentle and stubborn bishop of the fourth century, who could not believe that God would ever stop looking for anyone'],
 ['C',[.7,-.3,-.2,.5,.6,.7],'Francis of Assisi','who gave away everything that he owned, down to his clothes, and then asked the pope for permission'],
 ['C',[0,0,.2,-.2,1,.7],'Thomas Aquinas','who tried to make all of it fit together, and near the end of his life put down his pen, and said that it was all straw'],
 ['L',[.3,1,.7,0,-.1,.2],'Martin Luther','who was so frightened of God that he found out he was loved'],
 ['R',[-.5,.8,1,-.5,.4,-.2],'John Calvin','who was sure that nothing is in our hands, and worked as if everything was'],
 ['A',[.5,.3,.1,-.2,.3,.6],'Julian of Norwich','who lived in one small room through the plague, and wrote that all shall be well'],
 ['M',[.7,0,-.8,.3,0,-.1],'John Wesley','who rode a quarter of a million miles on horseback, to tell people that they could still say yes'],
 ['B',[-.1,.6,0,-.2,-.8,-.5],'Roger Williams','who founded a town where nobody could be made to believe anything'],
 ['N',[.5,-.8,-.7,-.2,-.5,-.4],'Dirk Willems','who turned around on the ice'],
 ['Q',[.9,-.3,-.5,.1,-1,-1],'John Woolman','who walked from farm to farm, and asked his fellow Quakers, very kindly, how they could own slaves'],
 ['P',[.4,.3,-.3,1,-.4,-.8],'William Seymour','who prayed with his head in a wooden crate, and would not let anyone be made to sit in the hallway'],
 ['U',[0,0,-.3,1,0,-.3],'Garfield Haywood','a pastor in Indianapolis, who was baptized again in the one Name, and led a church of black and white together when almost nobody else would'],
 ['E',[.2,-.7,-.6,.2,.1,.4],'Mary of Egypt','who walked out into the desert alone, and stayed there for forty-seven years']];
const ECHO=[['Donatist','Christians in North Africa who held that a church must be kept clean by clean hands',[['book',1],['informer',1],['born',1],['killer',0],['hell',0]]],
 ['Pelagian','a movement that believed people are free, and are able to do what God asks of them',[['born',1],['chosen',1],['water',3],['parents',1],['oldman',0],['change',1]]],
 ['Origenist','those who hoped, with Origen of Alexandria, that in the end nothing at all would be lost',[['hell',1],['dead',0],['unheard',0],['deathbed',1],['mandaean',2],['runaway2',3]]],
 ['Montanist','a movement of the second century that believed the Spirit was still speaking, often through women, and often loudly',[['isthis',0],['pope',3],['preach',0],['voice',1],['tongues',2],['vatican',1]]],
 ['Desert Father','the men and women who went out into the Egyptian desert, and said very little, and judged no one',[['seat',2],['tigress',0],['informer',0],['water',2],['oldman',3],['wives2',2],['three',2]]]];
const cosine=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)/((Math.hypot(...a)||1)*(Math.hypot(...b)||1));
function compute(){const s=score(save.picks),a=s.ax;const img=IMAGE.map(i=>[cosine(a,i[0]),i]).sort((x,y)=>y[0]-x[0])[0][1];const who=WHO.map(w=>[cosine(a,w[1])+.45*(s.list.find(l=>l.k==w[0]).v),w]).sort((x,y)=>y[0]-x[0])[0][1];
 const sil=Object.values(save.picks).filter(p=>p==-1).length;const e=ECHO.map(([n,d,l])=>{const seen=l.filter(([id])=>id in save.picks),h=seen.filter(([id,p])=>save.picks[id]==p).length+(n=='Desert Father'&&sil>=3?1:0);return[h/Math.max(3,seen.length),h,n,d]}).filter(x=>x[1]>=3&&x[0]>=.6).sort((x,y)=>y[0]-x[0])[0];return{s,img,who,e}}
function shareText(){const{s,img,who,e}=compute(),t=s.list;return['Thy Will Be Done','',`I ruled as ${img[1]}.`,`My rulings most resemble: ${t.slice(0,3).map(x=>x.name).join(', ')}.`,`They are furthest from: ${t[10].name}.`,`A little like ${who[2]}.`,e?`An old echo: ${e[2]}.`:'',`Silences kept: ${Object.values(save.picks).filter(p=>p==-1).length}. Miracles: ${save.miracles.length}.`].filter((x,i)=>x||i==1).join('\n')}
function results(again){const{s,img,who,e}=compute(),L=s.list;const cv=el('canvas',{cls:'glass small',role:'img','aria-label':'Your stained glass window'}),cap=el('p',{cls:'cap'},'Touch a pane to see the ruling.');
 const evid=l=>{const h=l.hits.map(id=>[id,T(CASES[id].opts)[save.picks[id]][2].length]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);return el('details',{},el('summary',{},`Agreed with ${l.hits.length} of your ${l.of} rulings`),el('ul',{},h.slice(0,8).map(id=>el('li',{},el('b',{},nameOf(id).replace(/[.?!”]*$/,m=>m||'.')+' '),saidOf(id)))))};
 const st=save.trad&&TRAD[save.trad]?L.findIndex(l=>l.k==save.trad):-1;const ord=['closest','second closest','third closest','fourth closest','fifth closest','sixth closest','seventh closest','eighth closest','ninth closest','tenth closest','furthest'];
 const msg=el('span',{role:'status'}),copy=async()=>{const t=shareText();let ok=0;try{await navigator.clipboard.writeText(t);ok=1}catch{const a=el('textarea',{value:t});document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove()}msg.textContent=ok?'Copied.':'Your browser did not allow copying.'};
 const seen=save.steps.filter(x=>CASES[x].truth&&x in save.picks),tag=v=>v===true?'True':v=='partly'?'Partly true':'Invented';
 page(el('main',{cls:'res'},el('div',{cls:'top'},el('div',{cls:'gw'},cv,cap),el('div',{},el('p',{cls:'lead'},'You ruled as'),el('h1',{},img[1]),el('p',{},img[2]),el('h2',{},'Your rulings most resemble'),
  L.slice(0,3).map((l,i)=>el('section',{cls:'tr'},el('h3',{},l.name),evid(l))),
  el('p',{},'They are furthest from ',el('b',{},L[10].name),'. ',st>=0?`You said that you come from the ${L[st].name} tradition. Of the eleven here it was the ${ord[st]} to how you ruled.`:''),
  el('p',{cls:'note'},'The order allows for chance, because some traditions would agree with more of the answers than others. This is about your rulings, and not about you. No tradition here is as simple as a list of answers, and there are people in every one of them who would have ruled as you did.'))),
  el('h2',{},'Somebody you are a little like'),el('p',{},el('b',{},who[2]),', '+who[3]+'.'),e?el('p',{},'There is an old echo in it, too. Some of your rulings would have been at home among the ',el('b',{},e[2]+'s'),', '+e[3]+'.'):null,
  el('h2',{},'Which stories were true'),el('div',{cls:'truth'},seen.map(id=>el('details',{},el('summary',{},el('span',{},nameOf(id)),el('i',{},tag(CASES[id].truth[0]))),el('p',{},CASES[id].truth[1])))),
  el('div',{cls:'row end'},el('button',{cls:'go',on:copy},'Copy results'),el('button',{on:()=>black(goHome)},'Home'),msg)));
 F0.className='';tapPane(cv,cap);const show=()=>{F0.hidden=false;home.hidden=true;game.hidden=true;requestAnimationFrame(()=>paintWindow(cv,0))};show()}
self.ENDING={start,compute,results,light,voice,glass,lines};
}
