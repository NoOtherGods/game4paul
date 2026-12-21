// Which traditions would have ruled as the player did. Always "your rulings most resemble", never "you are".
const TRAD={C:'Catholic',E:'Eastern Orthodox',L:'Lutheran',R:'Reformed',A:'Anglican',M:'Methodist',B:'Baptist',N:'Anabaptist',Q:'Quaker',P:'Pentecostal',U:'Oneness Pentecostal'};
const AXES='mgswhr',TVEC={C:[.3,-.3,0,.4,1,1],E:[.6,-.2,-.5,.6,.7,1],L:[.3,1,.7,-.2,.3,.4],R:[-.6,.9,1,-.6,.4,-.3],A:[.4,.2,.1,-.4,.4,.6],M:[.7,-.1,-.8,.2,0,0],B:[-.3,.6,.1,-.4,-.6,-.5],N:[.5,-.8,-.7,-.3,-.4,-.4],Q:[.8,-.3,-.4,.2,-1,-1],P:[.3,.3,-.4,1,-.4,-.9],U:[-.1,-.2,-.4,1,0,-.3]};
const axes=s=>{const v={};(s||'').replace(/([mgswhr])(-?\d)/g,(_,k,n)=>v[k]=+n);return v};
function score(picks){
 const S={},Vr={},hit={},n={},ax=[0,0,0,0,0,0],av=[0,0,0,0,0,0];Object.keys(TRAD).forEach(k=>{S[k]=0;Vr[k]=0;hit[k]=[]});let c=0;
 for(const[id,p]of Object.entries(picks)){const s=CASES[id];if(!s||!s.opts||p<0||!s.opts[p]||!s.opts[p][2])continue;c++;const o=s.opts.filter(q=>q[2]);
  for(const k in TRAD){const mu=o.filter(q=>q[2].includes(k)).length/o.length,h=s.opts[p][2].includes(k);S[k]+=(h?1:0)-mu;Vr[k]+=mu*(1-mu);if(h)hit[k].push(id)}
  // each lean is measured against what this case's options average, so no answer is favoured by how the cases were written
  const all=o.map(q=>axes(q[3])),v=axes(s.opts[p][3]);[...AXES].forEach((a,i)=>{const mu=all.reduce((x,q)=>x+(q[a]||0),0)/o.length;ax[i]+=(v[a]||0)-mu;av[i]+=all.reduce((x,q)=>x+((q[a]||0)-mu)**2,0)/o.length})}
 ax.forEach((x,i)=>ax[i]=x/Math.sqrt(av[i]||1));
 const len=v=>Math.hypot(...v)||1;
 const list=Object.keys(TRAD).map(k=>{const z=S[k]/Math.sqrt(Vr[k]||1),cos=ax.reduce((a,b,i)=>a+b*TVEC[k][i],0)/len(ax)/len(TVEC[k]);return{k,name:TRAD[k],z,cos,v:z+cos*.35,hits:hit[k],of:c}}).sort((a,b)=>b.v-a.v);
 return{list,ax,of:c}}
