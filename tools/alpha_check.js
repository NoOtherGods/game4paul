// Checks every event: positions exist, no choice repeats, text length. node tools/alpha_check.js
const fs=require('fs'),p=__dirname+'/../alpha/js/';const b=require(p+'brain.js');
const load=()=>new Function('SUBJ',fs.readdirSync(p+'events').sort().map(f=>fs.readFileSync(p+'events/'+f,'utf8')).join('\n')+'\nreturn EV')(b.SUBJ);
module.exports={b,load};
if(require.main===module){const E=load(),ids=new Set();let w=0;const by={};E.forEach(e=>{if(ids.has(e.id))console.log('dup',e.id);ids.add(e.id);if(e.kind=='belief'){by[e.s]=(by[e.s]||0)+1;e.o.forEach(o=>{if(!b.SUBJ[e.s].p[o[2]])console.log('bad position',e.id,o[2])})}const n=[].concat(e.x||[]).join(' ').split(' ').length;w+=n;if(n>150)console.log('long',e.id,n)});console.log(E.length,'events, average words',Math.round(w/E.length));
const cov={};b.TR.split('').forEach((t,i)=>cov[t]=0);E.filter(e=>e.kind=='belief').forEach(e=>b.TR.split('').forEach((t,i)=>{const s=b.SUBJ[e.s].p;if(e.o.some(o=>+s[o[2]][1][i]>=6))cov[t]++}));console.log('events offering each tradition a choice it would clearly make',cov);console.log('subjects missing',Object.keys(b.SUBJ).filter(s=>!by[s]))}
