// Soft sound for each era, made on the spot: a wash of noise, a slow plucked tune, now and then a bell. Off until asked for.
const SOUND={ctx:null,on:0,era:'',nodes:null,next:0};
const ERA={
 desert:{f:420,q:.6,v:.05,lfo:.07,scale:[146.8,155.6,185,196,220,233.1,293.7],wave:'triangle',gap:[1.4,3.8]},
 jerusalem:{f:700,q:.5,v:.035,lfo:.3,scale:[164.8,196,220,246.9,293.7,329.6],wave:'triangle',gap:[1.1,3]},
 rome:{f:3400,q:.2,v:.06,lfo:.05,scale:[130.8,146.8,155.6,196,207.7],wave:'sine',gap:[3,7]},
 council:{f:520,q:.9,v:.05,lfo:.5,scale:[110,130.8,146.8,164.8,196],wave:'sine',gap:[3,6],long:1},
 wide:{f:900,q:.4,v:.03,lfo:.12,scale:[146.8,174.6,196,220,261.6,293.7,349.2],wave:'triangle',gap:[.5,1.8]},
 ice:{f:1500,q:.8,v:.03,lfo:.09,scale:[196,220,246.9,293.7,329.6,392],wave:'sine',gap:[2.4,5],bell:14},
 azusa:{f:600,q:.7,v:.04,lfo:.6,scale:[174.6,207.7,233.1,261.6,311.1,349.2],wave:'triangle',gap:[.45,1.3]},
 vatican:{f:800,q:.4,v:.04,lfo:.2,scale:[146.8,185,220,246.9,293.7],wave:'sine',gap:[2.6,5],bell:9}};
function pluck(f,wave,long,vol=.09){const a=SOUND.ctx,o=a.createOscillator(),v=a.createGain(),q=a.currentTime+.02;o.type=wave;o.frequency.value=f;v.gain.setValueAtTime(.0001,q);v.gain.linearRampToValueAtTime(vol,q+(long?.5:.012));v.gain.exponentialRampToValueAtTime(.0001,q+(long?4:1.9));o.connect(v).connect(SOUND.out);o.start(q);o.stop(q+4.2)}
const bell=(f=196)=>[1,2.01,2.76,4.1].forEach((m,i)=>pluck(f*m,'sine',0,.07/(i+1)));
function soundEra(k){SOUND.era=k;const a=SOUND.ctx;if(!a||!SOUND.on)return;const e=ERA[k]||ERA.desert;SOUND.nodes?.forEach(n=>{try{n.stop?.();n.disconnect()}catch{}});
 const n=a.createBufferSource(),f=a.createBiquadFilter(),v=a.createGain(),l=a.createOscillator(),lg=a.createGain();n.buffer=SOUND.buf;n.loop=true;f.type=k=='rome'?'highshelf':'bandpass';if(k=='rome')f.type='lowpass';f.frequency.value=e.f;f.Q.value=e.q;v.gain.value=e.v;l.frequency.value=e.lfo;lg.gain.value=e.v*.5;l.connect(lg).connect(v.gain);n.connect(f).connect(v).connect(SOUND.out);n.start();l.start();SOUND.nodes=[n,l,f,v,lg]}
function soundOn(on){SOUND.on=on;if(!on){SOUND.ctx?.suspend();return}try{if(!SOUND.ctx){const a=SOUND.ctx=new(self.AudioContext||self.webkitAudioContext)();SOUND.out=a.createGain();SOUND.out.gain.value=.8;SOUND.out.connect(a.destination);const b=SOUND.buf=a.createBuffer(1,a.sampleRate*4,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 let bt=0;SOUND.timer=setInterval(()=>{if(!SOUND.on||a.state!='running'||document.hidden)return;const e=ERA[SOUND.era];if(!e)return;const q=a.currentTime;if(q>SOUND.next){SOUND.i=clamp((SOUND.i??2)+Math.round(Math.random()*4-2),0,e.scale.length-1);pluck(e.scale[SOUND.i],e.wave,e.long);if(Math.random()>.8)pluck(e.scale[0]/2,e.wave,e.long);SOUND.next=q+e.gap[0]+Math.random()*(e.gap[1]-e.gap[0])}if(e.bell&&q>bt){bell();bt=q+e.bell*(1+Math.random())}},120)}
 SOUND.ctx.resume();soundEra(SOUND.era)}catch{SOUND.on=0}}
document.addEventListener('visibilitychange',()=>{if(SOUND.ctx)document.hidden?SOUND.ctx.suspend():SOUND.on&&SOUND.ctx.resume()});
