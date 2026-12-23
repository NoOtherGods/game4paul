// Reading level of everything a player reads (Flesch-Kincaid school grade). node tools/reading_level.js [ceiling]
// Bible quotations are left out, because their wording is fixed. Lists anything above the ceiling.
const {b,load}=require('./alpha_check.js'),MAX=+process.argv[2]||10;
const syl=w=>{w=w.toLowerCase().replace(/[^a-z]/g,'');if(!w)return 0;if(w.length<4)return 1;w=w.replace(/(?:[^laeiouy]es|[^dt]ed|[^laeiouy]e)$/,'').replace(/^y/,'');return Math.max(1,(w.match(/[aeiouy]{1,2}/g)||[]).length)};
const clean=t=>t.replace(/\[\[[^\]]*\]\]/g,'').replace(/[“”]/g,'').replace(/\b(St|Mr|Mrs|Dr|vs)\./g,'$1');
const grade=t=>{t=clean(t);const s=t.split(/[.!?…]+(?:\s|$)/).filter(x=>/[a-z]/i.test(x)).length||1,w=t.split(/\s+/).filter(x=>/[a-z]/i.test(x)),n=w.length;return n<12?0:.39*n/s+11.8*w.reduce((a,x)=>a+syl(x),0)/n-15.59};
module.exports={grade};
if(require.main===module){let k=0,sum=0,bad=0;const see=(id,part,t)=>{if(!t)return;const g=grade(t);k++;sum+=g;if(g>MAX){bad++;console.log(g.toFixed(1),id,part,'|',t.slice(0,110))}};
for(const e of load()){if(typeof e.x!='function')see(e.id,'story',[].concat(e.x||[]).join(' '));see(e.id,'note',e.bg);see(e.id,'stakes',e.why);see(e.id,'question',e.ask);(e.lines||[]).forEach(l=>see(e.id,'line',l[1]));e.o.forEach(o=>see(e.id,'choice',o[0]+' '+o[1]))}
for(const s in b.SUBJ)see('subject '+s,'positions',Object.values(b.SUBJ[s].p).map(p=>p[0]+'.').join(' '));
console.log(k,'passages, average grade',(sum/k).toFixed(1),',',bad,'above grade',MAX);process.exitCode=bad?1:0}
