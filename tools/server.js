// What runs on the public site: it serves the game, keeps answers, and shows them to whoever holds the private key.
// tools/build_site.py puts PAGE and VIEW (the two pages) above this. DB is a D1 database, VIEW_KEY a secret.
// No names, addresses or IP numbers are kept: only a random id per game, the choices, and the times.
const html=(t,priv)=>new Response(t,{headers:{'content-type':'text/html; charset=utf-8','cache-control':priv?'no-store':'public, max-age=300','x-content-type-options':'nosniff','referrer-policy':'no-referrer',...(priv?{'x-robots-tag':'noindex'}:{})}});
const json=(o,status=200)=>new Response(JSON.stringify(o),{status,headers:{'content-type':'application/json','cache-control':'no-store'}});
const sha=async s=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));
const same=async(a,b)=>{const[x,y]=await Promise.all([sha(a),sha(b)]);let d=0;for(let i=0;i<32;i++)d|=x[i]^y[i];return d===0};
function check(b){if(!b||!/^[0-9a-f]{32}$/.test(b.id)||!['short','full'].includes(b.mode)||!/^[A-Z]?$/.test(b.trad??'')||!['kjv','web'].includes(b.tr)||typeof b.picks!='object'||!b.picks||Array.isArray(b.picks))return null;
 const e=Object.entries(b.picks);if(!e.length||e.length>90||e.some(([k,v])=>!/^[a-z0-9-]{1,24}$/.test(k)||!Number.isInteger(v)||v<-2||v>5))return null;return{...b,picks:JSON.stringify(b.picks),done:b.done?1:0}}
export default{async fetch(q,env){const u=new URL(q.url),p=u.pathname;
 if(p==='/'||p==='/index.html')return html(PAGE);
 if(p==='/answers')return html(VIEW,1);
 if(p==='/api/save'&&q.method==='POST'){if(q.headers.get('origin')!==u.origin)return json({error:'origin'},403);const t=await q.text();if(t.length>6000)return json({error:'size'},413);let b;try{b=check(JSON.parse(t))}catch{}if(!b)return json({error:'format'},400);const now=Date.now();
  await env.DB.prepare('INSERT INTO games(id,started,updated,mode,trad,tr,picks,done)VALUES(?1,?2,?2,?3,?4,?5,?6,?7)ON CONFLICT(id)DO UPDATE SET updated=?2,picks=?6,done=max(done,?7),tr=?5').bind(b.id,now,b.mode,b.trad||'',b.tr,b.picks,b.done).run();return json({ok:1})}
 if(p==='/api/games'){const k=(q.headers.get('authorization')||'').replace('Bearer ','');if(!env.VIEW_KEY||!await same(k,env.VIEW_KEY))return json({error:'key'},401);
  const[r,n]=await Promise.all([env.DB.prepare('SELECT id,started,updated,mode,trad,tr,picks,done FROM games ORDER BY updated DESC LIMIT 1000').all(),env.DB.prepare('SELECT count(*) n FROM games').first()]);return json({total:n.n,games:r.results.map(g=>({...g,picks:JSON.parse(g.picks)}))})}
 return new Response('Not found',{status:404,headers:{'content-type':'text/plain'}})}};
