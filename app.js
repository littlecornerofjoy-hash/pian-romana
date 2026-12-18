/* Pian în română – logica aplicației */
{
const SONGS=window.PIAN_SONGS||[], LESSONS=window.PIAN_THEORY||[];
const NAMES=['Do','Do♯','Re','Re♯','Mi','Fa','Fa♯','Sol','Sol♯','La','La♯','Si'];
const COL=['#ff5c5c','#ff5c5c','#ffa13d','#ffa13d','#ffd93d','#72dc6a','#72dc6a','#3ec7ff','#3ec7ff','#7b94ff','#7b94ff','#d083ff'];
const pc=m=>((m%12)+12)%12, isBlack=m=>[1,3,6,8,10].includes(pc(m));
const nm=m=>NAMES[pc(m)], oct=m=>Math.floor(m/12)-1, col=m=>COL[pc(m)];
const $=id=>document.getElementById(id);
const store={get(){try{return JSON.parse(localStorage.getItem('pian-ro')||'{}')}catch(e){return{}}},set(v){try{localStorage.setItem('pian-ro',JSON.stringify(v))}catch(e){}}};
const saved=store.get();saved.best=saved.best||{};
const starStr=n=>'★'.repeat(n)+'<i>'+'★'.repeat(3-n)+'</i>';

/* ---------- parsare cântece ---------- */
const PCN={do:0,re:2,mi:4,fa:5,sol:7,la:9,si:11};
function parse(s,h){let t=0;const out=[];if(!s)return out;for(const tok of s.trim().split(/\s+/)){const[n,d0]=tok.split(':');const d=d0?parseFloat(d0):1;if(n!=='p')for(const p of n.split('+')){const x=p.match(/^([a-z]+)(#?)(\d)$/);out.push({m:12*(+x[3]+1)+PCN[x[1]]+(x[2]?1:0),t,d,h})}t+=d}return out}
SONGS.forEach(s=>{s.notes=parse(s.R,'R').concat(parse(s.L,'L')).sort((a,b)=>a.t-b.t||a.m-b.m);s.lo=Math.min(...s.notes.map(n=>n.m));s.hi=Math.max(...s.notes.map(n=>n.m))});

/* ---------- audio ---------- */
let ac,master;const voices={};
function audio(){if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.55;const c=ac.createDynamicsCompressor();master.connect(c);c.connect(ac.destination)}if(ac.state==='suspended')ac.resume().catch(()=>{});return ac}
function noteOff(m,fast){const v=voices[m];if(!v)return;delete voices[m];const t=ac.currentTime;v.g.gain.cancelScheduledValues(t);v.g.gain.setValueAtTime(Math.max(v.g.gain.value,.0002),t);v.g.gain.exponentialRampToValueAtTime(.0001,t+(fast?.03:.3));v.os.forEach(o=>{try{o.stop(t+.35)}catch(e){}})}
function noteOn(m,fromApp,vol=1){try{const a=audio(),f=440*2**((m-69)/12),t=a.currentTime;if(fromApp)MIC.ignoreUntil=performance.now()+160;noteOff(m,true);const g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.3*vol,t+.006);g.gain.exponentialRampToValueAtTime(.11*vol,t+.3);g.gain.exponentialRampToValueAtTime(.0001,t+2.8);const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(Math.min(8000,f*9),t);lp.frequency.exponentialRampToValueAtTime(Math.max(500,f*2.5),t+1.2);lp.connect(g);g.connect(master);const os=[['triangle',1,.8],['sine',2,.32],['sine',3,.12],['sawtooth',1,.035]].map(([ty,h,v])=>{const o=a.createOscillator(),og=a.createGain();o.type=ty;o.frequency.value=f*h;og.gain.value=v;o.connect(og);og.connect(lp);o.start(t);o.stop(t+2.9);return o});voices[m]={g,os}}catch(e){}}
function tick(strong){try{const a=audio(),t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=strong?1700:1100;g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.0001,t+.05);o.connect(g);g.connect(master);o.start(t);o.stop(t+.06)}catch(e){}}

/* ---------- claviatura ---------- */
let LO=48,HI=84,whites=[],W=1;
const kb=$('kb');let keyEl={};
const geom=m=>{if(!isBlack(m))return{x:whites.indexOf(m)*W,w:W};const bw=W*.62;return{x:(whites.indexOf(m-1)+1)*W-bw/2,w:bw}};
const KEYMAP={},KLAB={};
[['zxcvbnm,./',[48,50,52,53,55,57,59,60,62,64],'sdghjl;',[49,51,54,56,58,61,63]],['qwertyuiop',[60,62,64,65,67,69,71,72,74,76],'2356790',[61,63,66,68,70,73,75]]].forEach(([wk,wm,bk,bm],r)=>{const put=(k,m)=>{KEYMAP[k]=m;if(r===0?m<60:m>=60)KLAB[m]=k};[...wk].forEach((k,i)=>put(k,wm[i]));[...bk].forEach((k,i)=>put(k,bm[i]))});
function setRange(lo,hi){if(isBlack(lo))lo--;if(isBlack(hi))hi++;const cnt=()=>{let c=0;for(let m=lo;m<=hi;m++)if(!isBlack(m))c++;return c};let side=0;while(cnt()<15){if(side++%2){hi++;if(isBlack(hi))hi++}else{lo--;if(isBlack(lo))lo--}}
 if(lo===LO&&hi===HI&&kb.children.length)return;LO=lo;HI=hi;whites=[];for(let m=lo;m<=hi;m++)if(!isBlack(m))whites.push(m);W=1/whites.length;
 let h='';for(let m=lo;m<=hi;m++){const g=geom(m),b=isBlack(m),label=b?nm(m):(pc(m)===0?'Do'+oct(m):nm(m));h+=`<button class="k ${b?'b':'w'}" data-m="${m}" tabindex="-1" aria-label="${nm(m)}${oct(m)}" style="left:${g.x*100}%;width:${g.w*100}%;--c:${col(m)}"><span class="nm">${label}</span><small>${KLAB[m]||''}</small></button>`}
 kb.innerHTML=h;keyEl={};kb.querySelectorAll('.k').forEach(e=>keyEl[e.dataset.m]=e);kb.classList.toggle('dense',whites.length>22);if(view==='play')hint()}
const ensureRange=ms=>{if(ms.some(m=>m<LO||m>HI))setRange(Math.min(LO,...ms),Math.max(HI,...ms))};
const down=new Set();
function press(m,silent){down.add(m);if(!silent)noteOn(m);keyEl[m]?.classList.add('on');onInput(m)}
function release(m){if(!down.has(m))return;down.delete(m);noteOff(m);keyEl[m]?.classList.remove('on')}
const ptr={};
kb.addEventListener('pointerdown',e=>{const k=e.target.closest('.k');if(!k)return;e.preventDefault();try{kb.setPointerCapture(e.pointerId)}catch(_){}const m=+k.dataset.m;ptr[e.pointerId]=m;press(m)});
kb.addEventListener('pointermove',e=>{if(!(e.pointerId in ptr))return;const el=document.elementFromPoint(e.clientX,e.clientY)?.closest('.k');if(!el)return;const m=+el.dataset.m;if(m!==ptr[e.pointerId]){release(ptr[e.pointerId]);ptr[e.pointerId]=m;press(m)}});
const up=e=>{if(e.pointerId in ptr){release(ptr[e.pointerId]);delete ptr[e.pointerId]}};
kb.addEventListener('pointerup',up);kb.addEventListener('pointercancel',up);
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.repeat)return;if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)&&!/checkbox|range/.test(e.target.type))return;const m=KEYMAP[e.key.toLowerCase()];if(m==null)return;e.preventDefault();press(m)});
addEventListener('keyup',e=>{const m=KEYMAP[e.key.toLowerCase()];if(m!=null)release(m)});
function flashErr(m){const k=keyEl[m];if(!k)return;k.classList.add('err');setTimeout(()=>k.classList.remove('err'),220)}
function lightKey(m,ms){const k=keyEl[m];if(!k)return;k.classList.add('on');setTimeout(()=>{if(!down.has(m))k.classList.remove('on')},ms)}

/* MIDI */
if(navigator.requestMIDIAccess){navigator.requestMIDIAccess().then(acc=>{const hook=()=>{let n=0;acc.inputs.forEach(i=>{n++;i.onmidimessage=ev=>{const[s,d,v]=ev.data;const c=s&0xf0;if(c===0x90&&v>0)press(d);else if(c===0x80||(c===0x90&&v===0))release(d)};$('midi').textContent='Pian MIDI: '+i.name});$('midi').hidden=!n};hook();acc.onstatechange=hook}).catch(()=>{})}

/* ---------- demonstrații ---------- */
let demoT=[];
function stopDemo(){demoT.forEach(clearTimeout);demoT=[];kb.querySelectorAll('.demo').forEach(e=>e.classList.remove('demo'))}
function playSeq(seq,bpm=90,o={}){stopDemo();audio();ensureRange(seq.flatMap(([n])=>[].concat(n)));const sp=60000/bpm;let t=o.click?sp*(o.meter||4):0;
 if(o.click){const total=seq.reduce((a,[,d])=>a+d,0)+(o.meter||4);for(let b=0;b<total;b++)demoT.push(setTimeout(()=>tick(b%(o.meter||4)===0),b*sp))}
 seq.forEach(([n,d])=>{const ms=[].concat(n);demoT.push(setTimeout(()=>ms.forEach(m=>{noteOn(m,true);keyEl[m]?.classList.add('demo')}),t));demoT.push(setTimeout(()=>ms.forEach(m=>{noteOff(m);keyEl[m]?.classList.remove('demo')}),t+d*sp*.92));t+=d*sp})}

/* ---------- portativ ---------- */
const LET=[0,0,1,1,2,3,3,4,4,5,5,6], LN=['Do','Re','Mi','Fa','Sol','La','Si'], LP=[0,2,4,5,7,9,11];
const ACC={'-2':'𝄫','-1':'♭','1':'♯','2':'𝄪'};
/* items: {m,x,h,d,cls,sp:{l,a}} ; o: {grand,labels,s} -> {svg,h} */
function staff(w,items,o={}){const s=o.s||8,grand=!!o.grand,yT=7.6*s,yB=yT+6*s,H=grand?yB+4*s+(o.labels?3.4*s:2*s):yT+(o.labels?4.4*s:2.6*s);
 let out='';const lines=y0=>{for(let i=0;i<5;i++){const y=y0+i*s;out+=`<line class="sl" x1="0" x2="${w}" y1="${y}" y2="${y}"/>`}};
 lines(yT-4*s);out+=`<text class="clef" x="${s*.3}" y="${yT+1.15*s}" font-size="${s*6.4}">𝄞</text>`;
 if(grand){lines(yB);const x0=s*.9,yF=yB+s;out+=`<g class="fclef"><circle cx="${x0+.45*s}" cy="${yF}" r="${s*.45}"/><path d="M${x0+.2*s} ${yF-.1*s}C${x0} ${yF-1.5*s} ${x0+3.1*s} ${yF-1.7*s} ${x0+3*s} ${yF+.3*s}C${x0+2.9*s} ${yF+2*s} ${x0+1.4*s} ${yF+3*s} ${x0} ${yF+3.5*s}" fill="none" stroke-width="${s*.32}"/><circle cx="${x0+3.9*s}" cy="${yF-.5*s}" r="${s*.22}"/><circle cx="${x0+3.9*s}" cy="${yF+.5*s}" r="${s*.22}"/></g><line class="sl" x1="1" x2="1" y1="${yT-4*s}" y2="${yB+4*s}"/>`}
 const groups={};
 for(const it of items){const L=grand&&it.h==='L';const a=it.sp?it.sp.a:(isBlack(it.m)?1:0),l=it.sp?it.sp.l:LET[pc(it.m)],nat=it.m-a,step=oct(nat)*7+l;
  const y=L?yB+4*s-(step-18)*s/2:yT-(step-30)*s/2,x=it.x;let g='';
  const led=(a0,b0,dir)=>{for(let st=a0;dir<0?st>=step:st<=step;st+=2*dir){const yy=L?yB+4*s-(st-18)*s/2:yT-(st-30)*s/2;g+=`<line class="sl" x1="${x-1.5*s}" x2="${x+1.5*s}" y1="${yy}" y2="${yy}"/>`}};
  if(L){led(16,0,-1);led(28,0,1)}else{led(28,0,-1);led(40,0,1)}
  const ax=x-2.3*s;
  if(a===1)g+=`<g class="accd" stroke-linecap="butt"><line x1="${ax-.3*s}" x2="${ax-.3*s}" y1="${y-1.4*s}" y2="${y+1.3*s}" stroke-width="${s*.14}"/><line x1="${ax+.3*s}" x2="${ax+.3*s}" y1="${y-1.3*s}" y2="${y+1.4*s}" stroke-width="${s*.14}"/><line x1="${ax-.75*s}" x2="${ax+.75*s}" y1="${y-.25*s}" y2="${y-.6*s}" stroke-width="${s*.3}"/><line x1="${ax-.75*s}" x2="${ax+.75*s}" y1="${y+.6*s}" y2="${y+.25*s}" stroke-width="${s*.3}"/></g>`;
  else if(a===-1)g+=`<g class="accd"><line x1="${ax-.4*s}" x2="${ax-.4*s}" y1="${y-2.2*s}" y2="${y+.6*s}" stroke-width="${s*.16}"/><path d="M${ax-.4*s} ${y}C${ax+.5*s} ${y-.9*s} ${ax+1.1*s} ${y-.2*s} ${ax-.4*s} ${y+.6*s}" fill="none" stroke-width="${s*.22}"/></g>`;
  else if(a)g+=`<text class="acc" x="${x-2.7*s}" y="${y+.75*s}" font-size="${s*2.5}">${ACC[a]}</text>`;
  const d=it.d||1,hollow=d>=2;
  g+=`<ellipse class="nh${hollow?' ho':''}" cx="${x}" cy="${y}" rx="${s*.82}" ry="${s*.6}" transform="rotate(-20 ${x} ${y})"/>`;
  if(d===1.5||d===3||d===.75)g+=`<circle class="dot" cx="${x+1.4*s}" cy="${y-(step%2?0:s*.35)}" r="${s*.18}"/>`;
  const key=x+(L?'L':'R');(groups[key]=groups[key]||{x,L,ys:[],steps:[],d,cls:it.cls,names:[],m:it.m}).ys.push(y);groups[key].steps.push(step);groups[key].names.push(it.sp?LN[l]+(ACC[a]||''):nm(it.m));
  out+=`<g class="${it.cls||''}">${g}</g>`}
 for(const k in groups){const G=groups[k];if(G.d<4&&!o.noStem){const avg=G.steps.reduce((a,b)=>a+b,0)/G.steps.length,upS=avg<(G.L?22:34),lo=Math.max(...G.ys),hi=Math.min(...G.ys);out+=`<g class="${G.cls||''}">`+(upS?`<line class="stem" x1="${G.x+s*.78}" x2="${G.x+s*.78}" y1="${lo-1}" y2="${hi-3.5*s}"/>`:`<line class="stem" x1="${G.x-s*.78}" x2="${G.x-s*.78}" y1="${hi+1}" y2="${lo+3.5*s}"/>`)+'</g>'}
  if(o.labels){const ly=G.L?yB+4*s+2.6*s:yT+(grand?3.1*s:3.4*s);out+=`<text class="nl ${G.cls||''}" x="${G.x}" y="${ly}" font-size="${Math.max(11,s*1.45)}" fill="${col(G.m)}">${G.names.join('·')}</text>`}}
 return{svg:out,h:H}}

/* ---------- jocul ---------- */
const G={song:null,notes:[],groups:[],req:[],auto:[],autoI:0,beat:-4,playing:false,mode:'wait',hands:'both',tempo:1,cur:0,hits:0,miss:0,wrong:0,total:0,done:false,end:0,metro:false,lastTick:-99,staffOn:true};
const cv=$('fall'),cx=cv.getContext('2d');
const bps=()=>G.song.bpm*G.tempo/60;
const win=()=>Math.min(.5,Math.max(.25,.22*bps()));
function loadSong(id){const s=SONGS.find(x=>x.id===id);if(!s)return;G.song=s;G.notes=s.notes.map(n=>({...n}));G.end=Math.max(...G.notes.map(n=>n.t+n.d));
 $('ptitle').innerHTML=`${s.title}<small>${s.sub} · ${s.two?'2 mâini':'o mână'}</small>`;$('handsRow').hidden=!s.two;if(!s.two)G.hands='both';
 setRange(s.lo,s.hi);show('play');reset()}
function reset(){G.notes.forEach(n=>n.r=null);const act=n=>G.mode!=='listen'&&(G.hands==='both'||n.h===G.hands);
 const map=new Map();for(const n of G.notes){const k=n.t.toFixed(3);if(!map.has(k))map.set(k,{t:n.t,all:[]});map.get(k).all.push(n)}
 G.groups=[...map.values()].sort((a,b)=>a.t-b.t);G.groups.forEach(g=>g.need=g.all.filter(act));G.req=G.groups.filter(g=>g.need.length);G.auto=G.notes.filter(n=>!act(n));G.total=G.req.reduce((a,g)=>a+g.need.length,0);
 G.autoI=0;G.beat=-4;G.cur=0;G.hits=G.miss=G.wrong=0;G.done=false;G.lastTick=-99;setPlay(false);$('res').classList.remove('on');
 const f=G.req[0];$('first').textContent=f?f.need.map(n=>nm(n.m)+oct(n.m)).join(' + '):'';$('firstWrap').hidden=!f;$('pmsg').hidden=false;if(G.req[0])G.req[0].readyAt=performance.now();stripCur=-1;hint()}
let wake=null;
function setPlay(p){G.playing=p;$('pp').textContent=p?'Pauză':(G.beat>-4&&!G.done?'Continuă':'Start');if(p){$('pmsg').hidden=true;$('set').hidden=true;try{navigator.wakeLock?.request('screen').then(w=>wake=w).catch(()=>{})}catch(e){}}else{try{wake?.release();wake=null}catch(e){}}}
function hint(){kb.querySelectorAll('.next').forEach(e=>e.classList.remove('next'));const g=G.req[G.cur];if(g&&!G.done&&view==='play')g.need.forEach(n=>{if(!n.r)keyEl[n.m]?.classList.add('next')})}
function advance(){G.cur++;const g=G.req[G.cur];if(g)g.readyAt=performance.now();hint()}
function finish(){G.done=true;setPlay(false);hint();let st=0,title,p;
 if(G.mode==='listen'){title='Gata!';p='Acum încearcă tu în modul „Așteaptă-mă”. Începe cu fiecare mână separat.';$('rstars').innerHTML=''}
 else{const acc=Math.round(100*G.hits/Math.max(1,G.total+G.wrong));st=acc>=95?3:acc>=80?2:acc>=50?1:0;title=['Mai încearcă!','Bun început!','Foarte bine!','Bravo!'][st];
  p=`Precizie ${acc}% · ${G.hits} din ${G.total} note · ${G.wrong} greșeli`+(G.hands!=='both'?' · doar mâna '+(G.hands==='R'?'dreaptă':'stângă'):'')+(G.tempo<1?` · tempo ${Math.round(G.tempo*100)}%`:'');
  $('rstars').innerHTML=starStr(st);if(G.hands==='both'&&G.tempo>=1){const b=saved.best[G.song.id]||0;if(st>b){saved.best[G.song.id]=st;store.set(saved);renderLib()}}
  if(st===3&&G.tempo<1)p+='. Încearcă acum cu tempo mai mare!';else if(st===3&&G.hands!=='both')p+='. Acum cu ambele mâini!'}
 $('rt').textContent=title;$('rp').textContent=p;$('res').classList.add('on')}
function onInput(m,src){
 if(view==='quiz')return quizInput(m,src==='loose');
 if(view==='theory')return earInput?.(m);
 if(view!=='play'||!G.song||G.done||G.mode==='listen'||src==='loose')return;
 const g=G.req[G.cur];if(!g)return;const pend=g.need.filter(n=>!n.r),hit=pend.find(n=>n.m===m);
 if(!G.playing){if(!hit)return;if(G.beat<g.t)G.beat=g.t;setPlay(true)}
 if(G.mode==='wait'&&G.beat<g.t-1)return;
 if(G.mode==='rhythm'&&Math.abs(G.beat-g.t)>win())return;
 if(hit){hit.r='hit';G.hits++;if(pend.length===1){if(G.beat<g.t)G.beat=g.t;advance()}else keyEl[m]?.classList.remove('next')}
 else if(!g.need.some(n=>n.m===m)&&src!=='mic'){G.wrong++;flashErr(m)}}
let last=performance.now(),stripCur=-1;
function frame(now){const dt=Math.min(.1,(now-last)/1000);last=now;
 if(view==='play'&&G.song){
  if(G.playing){G.beat+=dt*bps();const g=G.req[G.cur];
   if(G.mode==='wait'){if(g&&G.beat>g.t)G.beat=g.t}
   else if(G.mode==='rhythm'){while(G.req[G.cur]&&G.beat>G.req[G.cur].t+win()){G.req[G.cur].need.forEach(n=>{if(!n.r){n.r='miss';G.miss++}});advance()}}
   while(G.autoI<G.auto.length&&G.auto[G.autoI].t<=G.beat+1e-6){const n=G.auto[G.autoI++];n.r='auto';noteOn(n.m,true,G.mode==='listen'?1:.7);lightKey(n.m,Math.max(120,n.d/bps()*900));setTimeout(()=>noteOff(n.m),Math.max(120,n.d/bps()*950))}
   if(G.metro&&G.beat>=0){const b=Math.floor(G.beat);if(b!==G.lastTick){G.lastTick=b;tick(false)}}
   if(G.cur>=G.req.length&&G.autoI>=G.auto.length&&G.beat>G.end+.3)finish()}
  draw();if(stripCur!==G.cur)renderStrip();$('progi').style.width=Math.max(0,Math.min(100,G.beat/G.end*100))+'%'}
 requestAnimationFrame(frame)}
function rr(x,y,w,h,r){cx.beginPath();if(cx.roundRect)cx.roundRect(x,y,w,h,Math.min(r,h/2,w/2));else cx.rect(x,y,w,h)}
function draw(){const dpr=devicePixelRatio||1,w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;if(cv.width!==Math.round(w*dpr)||cv.height!==Math.round(h*dpr)){cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr)}
 cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,w,h);
 for(let m=LO;m<=HI;m++)if(isBlack(m)){const g=geom(m);cx.fillStyle='rgba(0,0,0,.2)';cx.fillRect(g.x*w,0,g.w*w,h)}
 whites.forEach((m,i)=>{cx.fillStyle=pc(m)===0?'rgba(251,239,230,.17)':'rgba(251,239,230,.05)';cx.fillRect(i*W*w,0,1,h)});
 const ppb=Math.max(44,h/4.2),cur=G.req[G.cur];
 for(const n of G.notes){const yb=h-(n.t-G.beat)*ppb,yt=yb-n.d*ppb+3;if(yb<-2||yt>h)continue;const g=geom(n.m),x=g.x*w+1.5,bw=Math.max(4,g.w*w-3),c=n.r==='miss'?'#7a5560':col(n.m);
  cx.globalAlpha=n.r==='hit'?.28:(n.r==='auto'||(G.hands!=='both'&&n.h!==G.hands&&G.mode!=='listen'))?.45:1;rr(x,yt,bw,yb-yt,6);
  if(n.h==='L'){cx.fillStyle='rgba(29,8,16,.85)';cx.fill();cx.strokeStyle=c;cx.lineWidth=2.5;cx.stroke()}else{cx.fillStyle=c;cx.fill()}
  if(cur&&cur.need.includes(n)&&!n.r){cx.strokeStyle='#fbefe6';cx.lineWidth=2;cx.stroke()}
  if(yb-yt>18&&n.r!=='hit'&&bw>12){cx.fillStyle=n.h==='L'?c:'#1d0810';const fs=Math.max(9,Math.min(14,bw*.42));cx.font=`800 ${fs}px Nunito,sans-serif`;cx.textAlign='center';cx.fillText(nm(n.m),x+bw/2,yb-6);if(yb-yt>40&&G.song.two){cx.font=`700 ${Math.max(9,fs-2)}px Nunito,sans-serif`;cx.globalAlpha*=.7;cx.fillText(n.h==='L'?'S':'D',x+bw/2,yt+fs+2)}}}
 cx.globalAlpha=1;if(G.mode==='wait'&&G.playing&&cur&&G.beat>=cur.t){cx.fillStyle='rgba(46,230,197,.13)';cx.fillRect(0,h-24,w,24)}}
function renderStrip(){stripCur=G.cur;const svg=$('strip');if(!G.staffOn||!G.song)return;const two=!!G.song.two,w=svg.clientWidth||600,hh=svg.clientHeight||120;
 const s=two?Math.max(5,Math.min(8,hh/23)):Math.max(6,Math.min(9,hh/13)),gap=s*6.2,start=s*7.5,n=Math.max(3,Math.floor((w-start)/gap));
 const ct=G.req[G.cur]?.t??Infinity,ci=G.groups.findIndex(g=>g.t>=ct-1e-6);const idx=ci<0?G.groups.length:ci,from=Math.max(0,Math.min(idx-2,G.groups.length-n));const items=[];
 G.groups.slice(from,from+n).forEach((g,i)=>g.all.forEach(nt=>items.push({m:nt.m,h:nt.h,d:nt.d,x:start+i*gap,cls:nt.r==='miss'?'bad':Math.abs(g.t-ct)<1e-6&&!G.done?'cur':g.t<ct?'past':''})));
 const r=staff(w,items,{grand:two,labels:true,s});svg.setAttribute('viewBox',`0 0 ${w} ${r.h}`);svg.innerHTML=r.svg}
const stripObs=new ResizeObserver(()=>{if(view==='play')renderStrip()});stripObs.observe($('strip'));
/* setări */
const segs=(id,cb)=>document.querySelectorAll(`#${id} button`).forEach(b=>b.onclick=()=>{document.querySelectorAll(`#${id} button`).forEach(x=>x.setAttribute('aria-pressed',x===b));cb(b.dataset.v);snap()});
segs('modeSeg',v=>{G.mode=v;reset()});
segs('handSeg',v=>{G.hands=v;reset()});
$('tempo').oninput=e=>{G.tempo=e.target.value/100;$('tval').textContent=e.target.value+'%';snap()};
$('metro').onchange=e=>{G.metro=e.target.checked;snap()};
$('staffOn').onchange=e=>{G.staffOn=e.target.checked;document.body.classList.toggle('nostaff',!G.staffOn);renderStrip();snap()};
$('sens').oninput=e=>{MIC.sens=+e.target.value;snap()};
$('setBtn').onclick=()=>{$('set').hidden=!$('set').hidden;if(!$('set').hidden)setPlay(false)};
$('setClose').onclick=()=>$('set').hidden=true;
$('pp').onclick=()=>{audio();if(G.done)reset();setPlay(!G.playing)};
$('restart').onclick=reset;$('again').onclick=()=>{reset();setPlay(true)};
$('back').onclick=$('other').onclick=()=>show('lib');

/* ---------- biblioteca ---------- */
function card(s){return`<button class="card" data-id="${s.id}"><span class="lvl">${s.lvl}${s.two?' · 2 mâini':''}</span><b>${s.title}</b><span class="notes">${s.notes.filter(n=>n.h==='R').slice(0,6).map(n=>`<span style="background:${col(n.m)}">${nm(n.m)}</span>`).join('')}</span>${s.tip?`<span class="tip">${s.tip}</span>`:''}<span class="meta"><span>${s.sub}</span><span class="stars">${starStr(saved.best[s.id]||0)}</span></span></button>`}
function renderLib(){$('songs2').innerHTML=SONGS.filter(s=>s.two).map(card).join('');$('songs1').innerHTML=SONGS.filter(s=>!s.two).map(card).join('');document.querySelectorAll('#lib .card').forEach(c=>c.onclick=()=>{audio();loadSong(c.dataset.id)})}

/* ---------- exercițiu note ---------- */
const wr=(a,b)=>{const r=[];for(let m=a;m<=b;m++)if(!isBlack(m))r.push(m);return r};
const POOL={1:{p:[60,62,64,65,67]},2:{p:wr(60,72)},3:{p:wr(60,81)},4:{p:wr(43,60),h:'L'},5:{p:wr(43,81),mix:1},6:{p:Array.from({length:25},(_,i)=>48+i),mix:1}};
const Q={type:'read',lvl:'1',t:null,h:'R',s:0,st:0,b:saved.qbest||0,lock:false};
function qDraw(cls,lab){const r=staff(260,[{m:Q.t,h:Q.h,x:165,d:1,cls}],{grand:true,labels:lab,s:8,noStem:true});const q=$('qstaff');q.setAttribute('viewBox',`0 0 260 ${r.h}`);q.innerHTML=r.svg}
function qNext(){const P=POOL[Q.lvl];setRange(Math.min(...P.p),Math.max(...P.p));let m;do m=P.p[Math.floor(Math.random()*P.p.length)];while(m===Q.t&&P.p.length>1);Q.t=m;Q.lock=false;Q.h=P.h||(P.mix?(m<60?'L':m>60?'R':(Math.random()<.5?'L':'R')):'R');
 if(Q.type==='read'){qDraw('',false);$('qstaff').style.display='';$('qname').hidden=true;$('qfb').textContent='Ce notă este? Apasă clapa ei.'}
 else{$('qstaff').style.display='none';$('qname').hidden=false;$('qname').textContent=nm(m);$('qname').style.color=col(m);$('qfb').textContent='Găsește clapa (oricare octavă).'}
 $('qfb').className=''}
function quizInput(m,loose){if(Q.lock||Q.t==null)return;const ok=Q.type==='read'&&!loose?m===Q.t:pc(m)===pc(Q.t);
 if(ok){Q.lock=true;Q.s++;Q.st++;if(Q.st>Q.b){Q.b=Q.st;saved.qbest=Q.b;store.set(saved)}$('qfb').textContent=`Corect! Este ${nm(Q.t)}${Q.type==='read'?oct(Q.t):''}.`;$('qfb').className='ok';if(Q.type==='read')qDraw('cur',true);setTimeout(qNext,850)}
 else{Q.st=0;flashErr(m);$('qfb').textContent=`Ai apăsat ${nm(m)}${oct(m)}. Mai încearcă!`;$('qfb').className='no'}
 $('qs').textContent=Q.s;$('qst').textContent=Q.st;$('qb').textContent=Q.b}
$('qtype').onchange=e=>{Q.type=e.target.value;qNext();snap()};
$('qlvl').onchange=e=>{Q.lvl=e.target.value;qNext();snap()};
$('qskip').onclick=()=>{Q.st=0;$('qst').textContent=0;qNext()};

/* ---------- teorie ---------- */
const ROOTS=[['Do',0,0],['Re',2,1],['Mi',4,2],['Fa',5,3],['Sol',7,4],['La',9,5],['Si',11,6],['Si♭',10,6],['Mi♭',3,2],['La♭',8,5],['Fa♯',6,3],['Do♯',1,0]];
const spell=(p,l)=>{const d=((p-LP[l])%12+12)%12;const a=d>6?d-12:d;return{l,a,name:LN[l]+(ACC[a]||'')}};
const SCALES={maj:{n:'majoră',st:[2,2,1,2,2,2,1]},min:{n:'minoră naturală',st:[2,1,2,2,1,2,2]},harm:{n:'minoră armonică',st:[2,1,2,2,1,3,1]}};
const CHORDS={maj:{n:'major',iv:[0,4,7]},min:{n:'minor',iv:[0,3,7]},dim:{n:'micșorat',iv:[0,3,6]},aug:{n:'mărit',iv:[0,4,8]},dom7:{n:'cu septimă (7)',iv:[0,4,7,10]}};
let lesson=LESSONS[0]?.id,earInput=null;
function renderTheoryNav(){$('tnav').innerHTML=LESSONS.map((l,i)=>`<button data-id="${l.id}" aria-pressed="${l.id===lesson}"><span>${i+1}</span>${l.title}</button>`).join('');$('tnav').querySelectorAll('button').forEach(b=>b.onclick=()=>{lesson=b.dataset.id;renderLesson();snap();$('tbody').scrollIntoView({block:'start',behavior:'smooth'})})}
function staffBox(items,grand,labels){const n=items.length,w=Math.max(260,90+n*52);const r=staff(w,items.map((it,i)=>({...it,x:it.x??(84+i*52)})),{grand,labels,s:8});return`<svg class="tstaff" viewBox="0 0 ${w} ${r.h}" style="max-width:${w*1.25}px">${r.svg}</svg>`}
function renderLesson(){stopDemo();earInput=null;renderTheoryNav();const L=LESSONS.find(l=>l.id===lesson)||LESSONS[0];const i=LESSONS.indexOf(L);
 let h=`<p class="step">Lecția ${i+1} din ${LESSONS.length}</p><h2>${L.title}</h2>`;
 if(L.staff)h+=`<div class="paper">${staffBox(L.staff,true,true)}</div>`;
 h+=`<div class="txt">${L.html}</div>`;
 if(L.demos)h+=`<div class="demos">${L.demos.map((d,j)=>`<button class="btn" data-d="${j}">▶ ${d.label}</button>`).join('')}</div>`;
 if(L.widget)h+=`<div class="wid" id="wid"></div>`;
 h+=`<div class="tnext">${i>0?`<button class="btn" id="tprev">← ${LESSONS[i-1].title}</button>`:'<span></span>'}${i<LESSONS.length-1?`<button class="btn pri" id="tnxt">${LESSONS[i+1].title} →</button>`:''}</div>`;
 $('tbody').innerHTML=h;
 $('tbody').querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=L.demos[+b.dataset.d];playSeq(d.seq,d.bpm||90,d)});
 $('tprev')&&($('tprev').onclick=()=>{lesson=LESSONS[i-1].id;renderLesson();$('theory').scrollTop=0});$('tnxt')&&($('tnxt').onclick=()=>{lesson=LESSONS[i+1].id;renderLesson();$('theory').scrollTop=0});
 if(L.widget==='scale')scaleWidget(L.preset);if(L.widget==='chord')chordWidget();if(L.widget==='ear')earWidget()}
const sel=(id,opts,v)=>`<select id="${id}">${opts.map(([k,t])=>`<option value="${k}"${String(k)===String(v)?' selected':''}>${t}</option>`).join('')}</select>`;
function scaleWidget(p){const el=$('wid');el.innerHTML=`<h3>Construiește o gamă</h3><div class="wrow"><label class="f">Tonica ${sel('scR',ROOTS.map((r,i)=>[i,r[0]]),ROOTS.findIndex(r=>r[1]===p.root))}</label><label class="f">Tipul ${sel('scT',Object.entries(SCALES).map(([k,v])=>[k,v.n]),p.type)}</label></div><div id="scOut"></div><div class="demos"><button class="btn pri" id="scPlay">▶ Cântă gama</button><button class="btn" id="scShow">Arată pe clape</button></div>`;
 const calc=()=>{const r=ROOTS[$('scR').value],sc=SCALES[$('scT').value];let m=(r[1]<5?60:48)+r[1];const ms=[m],sp=[spell(r[1],r[2])];sc.st.forEach((st,i)=>{m+=st;ms.push(m);sp.push(spell(pc(m),(r[2]+i+1)%7))});return{ms,sp,sc}};
 const out=()=>{const{ms,sp,sc}=calc();$('scOut').innerHTML=`<div class="paper">${staffBox(ms.map((m,i)=>({m,sp:sp[i]})),false,true)}</div><div class="chain">${sp.map((x,i)=>`<span class="nn" style="border-color:${col(ms[i])}">${x.name}</span>${i<7?`<em>${sc.st[i]===1?'S':sc.st[i]===2?'T':'T+S'}</em>`:''}`).join('')}</div><p class="note">${sp.filter(x=>x.a).length?'Alterații: '+sp.slice(0,7).filter(x=>x.a).map(x=>x.name).join(', '):'Fără diezi sau bemoli: doar clape albe.'}</p>`};
 $('scR').onchange=$('scT').onchange=out;out();
 $('scPlay').onclick=()=>{const{ms}=calc();playSeq([...ms,...ms.slice(0,-1).reverse()].map((m,i,a)=>[m,i===a.length-1?2:.5]),100)};
 $('scShow').onclick=()=>{const{ms}=calc();stopDemo();ensureRange(ms);ms.forEach(m=>keyEl[m]?.classList.add('demo'));demoT.push(setTimeout(stopDemo,3500))}}
function chordWidget(){const el=$('wid');el.innerHTML=`<h3>Construiește un acord</h3><div class="wrow"><label class="f">Nota de bază ${sel('chR',ROOTS.map((r,i)=>[i,r[0]]),0)}</label><label class="f">Tipul ${sel('chT',Object.entries(CHORDS).map(([k,v])=>[k,v.n]),'maj')}</label><label class="f">Așezare ${sel('chI',[[0,'stare directă'],[1,'răsturnarea 1'],[2,'răsturnarea 2']],0)}</label></div><div id="chOut"></div><div class="demos"><button class="btn pri" id="chPlay">▶ Cântă acordul</button><button class="btn" id="chArp">▶ Arpegiu</button></div>`;
 const calc=()=>{const r=ROOTS[$('chR').value],c=CHORDS[$('chT').value],base=(r[1]<7?60:48)+r[1];let ms=c.iv.map(x=>base+x),sp=c.iv.map((x,i)=>spell(pc(base+x),(r[2]+2*i)%7));for(let k=0;k<+$('chI').value;k++){ms.push(ms.shift()+12);sp.push(sp.shift())}return{ms,sp,r,c}};
 const out=()=>{const{ms,sp,r,c}=calc();$('chOut').innerHTML=`<div class="paper">${staffBox(ms.map((m,i)=>({m,sp:sp[i],x:110})).concat(ms.map((m,i)=>({m,sp:sp[i],x:200+i*52}))),false,false)}</div><div class="chain">${sp.map((x,i)=>`<span class="nn" style="border-color:${col(ms[i])}">${x.name}</span>${i<sp.length-1?`<em>${ms[i+1]-ms[i]} st</em>`:''}`).join('')}</div><p class="note">${r[0]} ${c.n}. Distanțele sunt în semitonuri.</p>`};
 $('chR').onchange=$('chT').onchange=$('chI').onchange=out;out();
 $('chPlay').onclick=()=>playSeq([[calc().ms,2.5]],80);$('chArp').onclick=()=>{const{ms}=calc();playSeq([...ms.map(m=>[m,.5]),[ms,2]],100)}}
const IVN={1:'secundă mică',2:'secundă mare',3:'terță mică',4:'terță mare',5:'cvartă',6:'triton',7:'cvintă',8:'sextă mică',9:'sextă mare',10:'septimă mică',11:'septimă mare',12:'octavă'};
function earWidget(){const el=$('wid');const E={kind:'interval',lvl:'1',ans:null,base:0,s:0,n:0};
 el.innerHTML=`<h3>Antrenează-ți urechea</h3><div class="wrow"><label class="f">Ce ghicești ${sel('eK',[['interval','Intervale'],['chord','Acord major sau minor']],'interval')}</label><label class="f">Nivel ${sel('eL',[[1,'Ușor'],[2,'Toate']],1)}</label></div><div class="demos"><button class="btn pri" id="eNew">▶ Întrebare nouă</button><button class="btn" id="eAgain">Ascultă din nou</button></div><div class="ans" id="eAns"></div><p class="note" id="eFb">Apasă „Întrebare nouă”, ascultă, apoi alege răspunsul.</p>`;
 const choices=()=>E.kind==='interval'?(E.lvl==='1'?[2,3,4,5,7,12]:[1,2,3,4,5,6,7,8,9,10,11,12]).map(k=>[k,IVN[k]]):(E.lvl==='1'?[['maj','major'],['min','minor']]:[['maj','major'],['min','minor'],['dim','micșorat'],['aug','mărit']]);
 const play=()=>{if(E.ans==null)return;if(E.kind==='interval')playSeq([[E.base,1],[E.base+ +E.ans,1],[[E.base,E.base+ +E.ans],2]],90);else{const ms=CHORDS[E.ans].iv.map(x=>E.base+x);playSeq([...ms.map(m=>[m,.5]),[ms,2]],100)}};
 const draw=()=>{$('eAns').innerHTML=choices().map(([k,t])=>`<button class="btn" data-k="${k}">${t}</button>`).join('');$('eAns').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(E.ans==null)return;E.n++;const ok=String(b.dataset.k)===String(E.ans);if(ok)E.s++;const right=choices().find(([k])=>String(k)===String(E.ans))[1];$('eFb').innerHTML=(ok?'<b class="ok">Corect!</b> ':'<b class="no">Nu chiar.</b> Era '+right+'. ')+`Scor: ${E.s} din ${E.n}.`;b.classList.add(ok?'good':'badb');E.ans=ok?null:E.ans})};
 $('eK').onchange=e=>{E.kind=e.target.value;E.ans=null;draw()};$('eL').onchange=e=>{E.lvl=e.target.value;E.ans=null;draw()};
 $('eNew').onclick=()=>{const c=choices();E.ans=c[Math.floor(Math.random()*c.length)][0];E.base=55+Math.floor(Math.random()*10);draw();$('eFb').textContent='Ce ai auzit?';play()};$('eAgain').onclick=play;draw()}

/* ---------- microfon ---------- */
const MIC={on:false,stream:null,an:null,an2:null,buf:null,spec:null,hist:[],cand:-1,candN:0,last:-1,armed:true,peak:0,timer:0,onsetAt:0,ignoreUntil:0,sens:5};
function yin(b,sr){const Wn=1024,minT=Math.floor(sr/1500),maxT=Math.min(Wn-2,Math.ceil(sr/90));const d=new Float32Array(maxT+2);let run=0;d[0]=1;
 for(let t=1;t<=maxT+1;t++){let s=0;for(let i=0;i<Wn;i++){const x=b[i]-b[i+t];s+=x*x}run+=s;d[t]=run?s*t/run:1}
 for(let t=minT;t<=maxT;t++){if(d[t]<.18){while(t<maxT&&d[t+1]<d[t])t++;const a=d[t-1],c=d[t+1],den=a-2*d[t]+c,sh=den?(a-c)/(2*den):0;return{f:sr/(t+sh),q:1-d[t]}}}return null}
function salience(m,lin,bw){const f=440*2**((m-69)/12);const wt=m<55?[.5,1,.9,.7]:[1,.9,.6,.4];let s=0;for(let k=0;k<4;k++){const i=Math.round(f*(k+1)/bw);if(i+1>=lin.length)break;s+=wt[k]*Math.max(lin[i-1],lin[i],lin[i+1])}return s}
function micTick(){if(!MIC.on)return;const b=MIC.buf;MIC.an.getFloatTimeDomainData(b);let e=0;for(let i=0;i<b.length;i++)e+=b[i]*b[i];const rms=Math.sqrt(e/b.length),now=performance.now();
 $('micLvl').style.width=Math.min(100,rms*600)+'%';
 const h=MIC.hist;h.push(rms);if(h.length>6)h.shift();const before=Math.min(...h.slice(0,-1)),gate=.004+.012*(10-MIC.sens)/9;
 if(rms>gate&&rms>before*1.4+.003&&now>MIC.ignoreUntil){MIC.armed=true;MIC.peak=rms;MIC.onsetAt=now}
 MIC.peak=Math.max(MIC.peak*.995,rms);
 if(rms<gate*.7){MIC.last=-1;MIC.cand=-1;MIC.candN=0;return}
 if(view==='play'&&G.song&&G.mode!=='listen'&&!G.done){const g=G.req[G.cur];if(!g||now-MIC.onsetAt>900||MIC.onsetAt<(g.readyAt||0)-120)return;
  if(G.mode==='wait'&&G.playing&&G.beat<g.t-1)return;if(G.mode==='rhythm'&&G.playing&&Math.abs(G.beat-g.t)>win())return;
  MIC.an2.getFloatFrequencyData(MIC.spec);const lin=MIC.lin,bw=ac.sampleRate/MIC.an2.fftSize;for(let i=0;i<lin.length;i++)lin[i]=10**(MIC.spec[i]/20);
  let mx=0;for(let m=36;m<=96;m++)mx=Math.max(mx,salience(m,lin,bw));const rel=.5-MIC.sens*.035;
  const heard=[];for(const n of g.need){if(n.r)continue;const s=salience(n.m,lin,bw);if(s>=mx*rel&&s>1.15*Math.max(salience(n.m-1,lin,bw),salience(n.m+1,lin,bw)))heard.push(n.m)}
  heard.forEach(m=>{lightKey(m,200);onInput(m,'mic')});if(heard.length)$('micNote').textContent='Aud: '+heard.map(m=>nm(m)+oct(m)).join(' + ');return}
 const p=yin(b,ac.sampleRate);if(!p||p.q<.75){MIC.candN=0;return}
 const m=Math.round(69+12*Math.log2(p.f/440));if(m<28||m>108)return;
 if(m===MIC.cand)MIC.candN++;else{MIC.cand=m;MIC.candN=1}
 if(MIC.candN===2){$('micNote').textContent='Aud: '+nm(m)+oct(m);if(MIC.armed||(m!==MIC.last&&rms>MIC.peak*.45)){MIC.armed=false;MIC.last=m;lightKey(m,220);onInput(m,'loose')}}}
function micAttach(src){const a=audio();MIC.an=a.createAnalyser();MIC.an.fftSize=2048;MIC.an2=a.createAnalyser();MIC.an2.fftSize=8192;MIC.an2.smoothingTimeConstant=0;src.connect(MIC.an);src.connect(MIC.an2);MIC.buf=new Float32Array(2048);MIC.spec=new Float32Array(4096);MIC.lin=new Float32Array(4096);
 MIC.on=true;clearInterval(MIC.timer);MIC.timer=setInterval(micTick,30);document.querySelectorAll('.micb').forEach(b=>b.setAttribute('aria-pressed','true'));$('micInfo').hidden=false;$('micNote').textContent='Cântă o notă'}
async function micStart(){const why=$('micWhy');
 if(!navigator.mediaDevices?.getUserMedia){why.textContent='Aici browserul nu oferă acces la microfon.';$('micHelp').hidden=false;return}
 try{audio();MIC.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});micAttach(ac.createMediaStreamSource(MIC.stream))}
 catch(err){why.textContent=err&&err.name==='NotAllowedError'?'Accesul la microfon a fost refuzat. Permite microfonul pentru această pagină din setările browserului, apoi încearcă din nou. În Claude, pagina nu are voie să folosească microfonul.':'Microfonul nu a putut porni ('+(err&&err.name||'eroare')+').';$('micHelp').hidden=false}}
function micStop(){MIC.on=false;clearInterval(MIC.timer);MIC.stream?.getTracks().forEach(t=>t.stop());MIC.stream=null;document.querySelectorAll('.micb').forEach(b=>b.setAttribute('aria-pressed','false'));$('micInfo').hidden=true}
document.querySelectorAll('.micb').forEach(b=>b.onclick=()=>MIC.on?micStop():micStart());
$('micClose').onclick=()=>$('micHelp').hidden=true;
/* test fără microfon: window.__pianTest([60,64,67]) simulează sunetul unui pian */
window.__pianTest=(ms,dur=1)=>{const a=audio();if(!MIC.testBus){MIC.testBus=a.createGain();micAttach(MIC.testBus)}const t=a.currentTime;ms.forEach(m=>{const f=440*2**((m-69)/12),g=a.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.25,t+.01);g.gain.exponentialRampToValueAtTime(.01,t+dur);g.connect(MIC.testBus);[[1,1],[2,.5],[3,.3],[4,.15]].forEach(([h,v])=>{const o=a.createOscillator(),og=a.createGain();o.frequency.value=f*h;og.gain.value=v;o.connect(og);og.connect(g);o.start(t);o.stop(t+dur)})})};

/* ---------- vederi ---------- */
let view='lib';
const TABS={lib:'tabLib',quiz:'tabQuiz',theory:'tabTheory'};
function show(v){view=v;['lib','play','quiz','theory'].forEach(x=>$(x).classList.toggle('on',x===v));for(const k in TABS)$(TABS[k]).setAttribute('aria-pressed',k===v||(v==='play'&&k==='lib'));
 document.body.classList.toggle('inplay',v==='play');stopDemo();
 if(v!=='play'){setPlay(false);kb.querySelectorAll('.next').forEach(e=>e.classList.remove('next'))}else{renderStrip();hint()}
 if(v==='lib')setRange(48,84);if(v==='theory'){setRange(48,84);renderLesson()}if(v==='quiz')qNext();snap()}
$('tabLib').onclick=()=>show('lib');$('tabQuiz').onclick=()=>show('quiz');$('tabTheory').onclick=()=>show('theory');
const applyOpts=()=>{document.body.classList.toggle('nonames',!$('optNames').checked);document.body.classList.toggle('nokeys',!$('optKeys').checked)};
$('optNames').onchange=()=>{applyOpts();snap()};$('optKeys').onchange=()=>{applyOpts();snap()};
function snap(){window.claude?.hot?.snapshot?.(()=>({view,song:G.song?.id,mode:G.mode,hands:G.hands,tempo:$('tempo').value,metro:G.metro,staff:G.staffOn,sens:MIC.sens,qt:Q.type,ql:Q.lvl,lesson,names:$('optNames').checked,keys:$('optKeys').checked}))}
function setSeg(id,v){document.querySelectorAll(`#${id} button`).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===v))}
function start(d){d=d||{};const sv=saved.ui||{};d={...sv,...d};
 if(d.names===false)$('optNames').checked=false;if(d.keys===false)$('optKeys').checked=false;applyOpts();
 if(d.tempo){$('tempo').value=d.tempo;G.tempo=d.tempo/100;$('tval').textContent=d.tempo+'%'}
 if(d.mode){G.mode=d.mode;setSeg('modeSeg',d.mode)}if(d.hands){G.hands=d.hands;setSeg('handSeg',d.hands)}
 if(d.metro){G.metro=true;$('metro').checked=true}if(d.staff===false){G.staffOn=false;$('staffOn').checked=false;document.body.classList.add('nostaff')}
 if(d.sens){MIC.sens=+d.sens;$('sens').value=d.sens}
 if(d.qt){Q.type=d.qt;$('qtype').value=d.qt}if(d.ql){Q.lvl=d.ql;$('qlvl').value=d.ql}if(d.lesson&&LESSONS.some(l=>l.id===d.lesson))lesson=d.lesson;
 $('qb').textContent=Q.b;setRange(48,84);renderLib();
 if(d.view==='play'&&d.song)loadSong(d.song);else show(TABS[d.view]?d.view:'lib');
 requestAnimationFrame(frame)}
addEventListener('pagehide',()=>{saved.ui={mode:G.mode,hands:G.hands,tempo:$('tempo').value,metro:G.metro,staff:G.staffOn,sens:MIC.sens,qt:Q.type,ql:Q.lvl,lesson,names:$('optNames').checked,keys:$('optKeys').checked};store.set(saved)});
if('serviceWorker' in navigator&&/^https:|^http:\/\/(127\.0\.0\.1|localhost)/.test(location.href)&&!location.hostname.endsWith('claude.ai')&&!location.hostname.endsWith('claudeusercontent.com'))navigator.serviceWorker.register('sw.js').catch(()=>{});
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
