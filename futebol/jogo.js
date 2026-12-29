// Simão Dias 19 · Futebol 27 — lógica do jogo
(()=>{
"use strict";
const FW=1600, FH=1040, GH=72, GD=34, CX=FW/2, CY=FH/2, BAR=48, PR=11, GRAV=520;
let TEAMS=NATIONS, league='sel';
const $=id=>document.getElementById(id);
const rnd=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const len=(x,y)=>Math.hypot(x,y);
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function hexRgb(h){h=h.replace('#','');return[parseInt(h.substr(0,2),16),parseInt(h.substr(2,2),16),parseInt(h.substr(4,2),16)]}
function colorDist(a,b){const A=hexRgb(a),B=hexRgb(b);return Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])}

// ---------- Som ----------
let AC=null, soundOn=store('golaco_som')!==false, crowdGain=null;
function audio(){ if(!soundOn) return null; if(!AC){ try{AC=new (window.AudioContext||window.webkitAudioContext)(); startCrowd();}catch(e){return null} } if(AC.state==='suspended') AC.resume(); return AC; }
function noiseBuf(sec){const b=AC.createBuffer(1,AC.sampleRate*sec,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
function startCrowd(){ const s=AC.createBufferSource(); s.buffer=noiseBuf(2); s.loop=true; const f=AC.createBiquadFilter(); f.type='bandpass'; f.frequency.value=700; f.Q.value=.6; crowdGain=AC.createGain(); crowdGain.gain.value=0; s.connect(f).connect(crowdGain).connect(AC.destination); s.start(); }
function crowdLevel(v){ if(crowdGain&&AC) crowdGain.gain.setTargetAtTime(soundOn?v:0,AC.currentTime,.3); }
function sKick(power=.5){const a=audio();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(160+power*60,a.currentTime);o.frequency.exponentialRampToValueAtTime(50,a.currentTime+.12);g.gain.setValueAtTime(.5,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+.15);o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.16)}
function sWhistle(long=false){const a=audio();if(!a)return;const t=a.currentTime;const reps=long?3:1;for(let r=0;r<reps;r++){const st=t+r*.42,du=long&&r==2?.8:.32;const o=a.createOscillator(),l=a.createOscillator(),lg=a.createGain(),g=a.createGain();o.frequency.value=2900;l.frequency.value=28;lg.gain.value=120;l.connect(lg).connect(o.frequency);g.gain.setValueAtTime(0,st);g.gain.linearRampToValueAtTime(.18,st+.02);g.gain.setValueAtTime(.18,st+du-.04);g.gain.linearRampToValueAtTime(0,st+du);o.connect(g).connect(a.destination);o.start(st);l.start(st);o.stop(st+du);l.stop(st+du)}}
function sCheer(){const a=audio();if(!a)return;const s=a.createBufferSource();s.buffer=noiseBuf(3);const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=.5;const g=a.createGain();const t=a.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.7,t+.25);g.gain.exponentialRampToValueAtTime(.01,t+2.8);s.connect(f).connect(g).connect(a.destination);s.start();s.stop(t+3)}
function sOoh(){const a=audio();if(!a)return;const s=a.createBufferSource();s.buffer=noiseBuf(1.5);const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=500;const g=a.createGain();const t=a.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.45,t+.15);g.gain.exponentialRampToValueAtTime(.01,t+1.2);s.connect(f).connect(g).connect(a.destination);s.start();s.stop(t+1.5)}

// ---------- Comentário (voz do aparelho, em português) ----------
let lastSay=0,ptVoice=null;
function pickVoice(){try{const v=speechSynthesis.getVoices();ptVoice=v.find(x=>/pt-PT/i.test(x.lang))||v.find(x=>/^pt/i.test(x.lang))||null}catch(e){}}
try{speechSynthesis.onvoiceschanged=pickVoice;pickVoice()}catch(e){}
function say(t,force){if(!soundOn||!window.speechSynthesis)return;const n=performance.now();if(!force&&n-lastSay<2500)return;lastSay=n;
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='pt-PT';if(ptVoice)u.voice=ptVoice;u.rate=1.08;u.pitch=1.05;u.volume=.9;speechSynthesis.speak(u)}catch(e){}}
const pick=a=>a[Math.floor(Math.random()*a.length)];
let bannerT=null;
function banner(k,t,ms){$('bk').innerHTML=k;$('bt').innerHTML=t;const b=$('banner');b.classList.add('on');clearTimeout(bannerT);bannerT=setTimeout(()=>b.classList.remove('on'),ms||2600)}

// ---------- Conquistas ----------
const ACH=[['golo1','⚽','Primeiro golo','O Simão marca um golo'],['assist','🎯','Assistência','O Simão faz um passe para golo'],['vit','✅','Primeira vitória','Ganha um jogo'],['hat','🎩','Hat-trick','3 golos do Simão num jogo'],['longe','🚀','Golo de longe','Marca de muito longe'],['goleada','💥','Goleada','Ganha por 4 ou mais'],['zero','🧤','Baliza a zeros','Ganha sem sofrer golos'],['finta','✨','Mestre da finta','Faz 10 fintas'],['motm','⭐','Homem do jogo','Nota 7.5 ou mais'],['dificil','🔥','Coragem','Ganha no Difícil'],['ouro','🥇','Golo de Ouro','Ganha no golo de ouro'],['campeao','🏆','Campeão da Taça','Ganha um torneio'],['g25','💯','25 golos','25 golos do Simão no total'],['carreira','👑','Campeão da Liga','Ganha a liga na Carreira'],['transfer','✈️','Transferência','Muda de clube na Carreira'],['amigo','🤝','Jogo com amigo','Joga online com um amigo'],['persiste','💪','Nunca desiste','Joga outra vez depois de perder ou empatar'],['treino','🧠','Treino a sério','Joga 10 jogos: o treino faz crescer'],['cabeca','💫','Golo de cabeça','O Simão marca de cabeça'],['penaltis','🥅','Sangue-frio','Ganha um desempate por penáltis']];
const toastQ=[];let toastBusy=false;
function unlock(id){const C=store('golaco_conq')||{};if(C[id])return;C[id]=Date.now();store('golaco_conq',C);const a=ACH.find(x=>x[0]===id);if(a){toastQ.push(`${a[1]} Conquista: ${a[2]}!`);nextToast()}}
function nextToast(){if(toastBusy||!toastQ.length)return;toastBusy=true;const t=$('toast');t.textContent=toastQ.shift();t.classList.add('on');setTimeout(()=>{t.classList.remove('on');setTimeout(()=>{toastBusy=false;nextToast()},450)},2300)}

// ---------- Ecrã ----------
const gl=$('gl'), ui=$('ui'), ctx=ui.getContext('2d');
let cw=0,ch=0,dpr=1,portrait=false,R3ok=false;
try{R3.init(gl);R3ok=true}catch(e){console.error(e);$('noGL').classList.remove('hidden')}
if(R3ok)R3.loadHumans(['https://cdn.jsdelivr.net/gh/mrdoob/three.js@r128/examples/models/gltf/Xbot.glb','https://raw.githubusercontent.com/mrdoob/three.js/r128/examples/models/gltf/Xbot.glb']);
function resize(){dpr=Math.min(window.devicePixelRatio||1,2);cw=innerWidth;ch=innerHeight;ui.width=cw*dpr;ui.height=ch*dpr;portrait=ch>cw*1.05;if(R3ok)R3.resize(cw,ch,portrait)}
addEventListener('resize',resize);resize();

// ---------- Estado ----------
let mode='quick', myTeam=0, oppTeam=1, diffKey=store('golaco_dif')||'normal', durMin=store('golaco_dur')||2;
let cup=null, G=null, state='menu';
let net=null;
const isGuest=()=>!!(net&&net.role==='guest'&&net.live);
const hum=(g,t)=>t===0||!!g.online;
function setCtrl(g,p){if(hum(g,p.team))g.pad[p.team].ctrl=p}
const SIMAO={num:19,name:'SIMÃO',simao:1},CRAQUE={num:10,name:'CRAQUE',simao:0};
function heroLabel(t){const h=G&&G.heroes&&G.heroes[t];return h?h.num+' '+h.name:'19 SIMÃO'}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---------- Input ----------
const input={joy:null,kx:0,ky:0,sprintKey:false,shoot:false,passPressed:false,shootReleased:false,shootDown:false,passHeld:false,passRel:false,passT0:0,passDur:0,skillPressed:false};
function passDown(){input.passPressed=true;input.passHeld=true;input.passT0=performance.now()}
function passUp(){if(!input.passHeld)return;input.passHeld=false;input.passRel=true;input.passDur=(performance.now()-input.passT0)/1000}
function joyWorld(){
  let jx=0,jy=0,m=0;
  if(input.joy){const dx=input.joy.x-input.joy.ox,dy=input.joy.y-input.joy.oy,l=len(dx,dy);m=Math.min(1,l/60);if(m>.15){jx=dx/l;jy=dy/l}else m=0}
  else if(input.kx||input.ky){const l=len(input.kx,input.ky);jx=input.kx/l;jy=input.ky/l;m=input.sprintKey?1:.8}
  if(!m) return {x:0,y:0,m:0};
  return portrait?{x:-jy,y:jx,m}:{x:jx,y:jy,m};
}
const playing=()=>state==='play'||state==='kickoff'||state==='goal'||state==='set';
ui.addEventListener('pointerdown',e=>{ audio(); if(state==='replay'){skipReplay();return} if(state==='intro'&&G){G.introT=0;return} if(!playing()) return; if(!input.joy && e.clientX<cw*.6){input.joy={id:e.pointerId,ox:e.clientX,oy:e.clientY,x:e.clientX,y:e.clientY};ui.setPointerCapture(e.pointerId)} });
ui.addEventListener('pointermove',e=>{ if(input.joy&&e.pointerId===input.joy.id){const j=input.joy;j.x=e.clientX;j.y=e.clientY;const dx=j.x-j.ox,dy=j.y-j.oy,l=len(dx,dy);if(l>80){j.ox=j.x-dx/l*80;j.oy=j.y-dy/l*80}} });
const endJoy=e=>{ if(input.joy&&e.pointerId===input.joy.id) input.joy=null; };
ui.addEventListener('pointerup',endJoy);ui.addEventListener('pointercancel',endJoy);
function bindBtn(el,down,up){el.addEventListener('pointerdown',e=>{e.preventDefault();audio();if(state==='replay'){skipReplay();return}el.classList.add('down');try{el.setPointerCapture(e.pointerId)}catch(_){}down()});const u=()=>{if(!el.classList.contains('down'))return;el.classList.remove('down');up()};el.addEventListener('pointerup',u);el.addEventListener('pointercancel',u);el.addEventListener('lostpointercapture',u)}
bindBtn($('bShoot'),()=>{input.shoot=true;input.shootDown=true},()=>{input.shoot=false;input.shootReleased=true});
bindBtn($('bPass'),passDown,passUp);
bindBtn($('bSkill'),()=>{input.skillPressed=true},()=>{});
const keys={};
addEventListener('keydown',e=>{if(keys[e.code])return;keys[e.code]=true;audio();
  if(state==='replay'&&(e.code==='Space'||e.code==='Enter')){skipReplay();return}
  if(e.code==='Space'||e.code==='KeyJ'){input.shoot=true;input.shootDown=true}
  if(e.code==='KeyX'||e.code==='KeyK'){passDown()}
  if(e.code==='KeyC'||e.code==='KeyL'){input.skillPressed=true}
  if(state==='intro'&&G&&(e.code==='Space'||e.code==='Enter')){G.introT=0}
  if(e.code==='Escape'||e.code==='KeyP'){if(state==='play')pause()}
  updKeys()});
addEventListener('keyup',e=>{keys[e.code]=false;if(e.code==='KeyX'||e.code==='KeyK')passUp();if(e.code==='Space'||e.code==='KeyJ'){input.shoot=false;input.shootReleased=true}updKeys()});
function updKeys(){input.kx=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0);input.ky=(keys.ArrowDown||keys.KeyS?1:0)-(keys.ArrowUp||keys.KeyW?1:0);input.sprintKey=!!(keys.ShiftLeft||keys.ShiftRight)}

// ---------- Jogo ----------
// 11 contra 11 (4-3-3), como nos jogos a sério; o avançado-centro (hero) é o Simão
const FORM=[{r:'GK',x:30,y:CY,n:1},
  {r:'DEF',x:290,y:CY-330,n:2},{r:'DEF',x:250,y:CY-115,n:4},{r:'DEF',x:250,y:CY+115,n:5},{r:'DEF',x:290,y:CY+330,n:3},
  {r:'MID',x:520,y:CY-200,n:8},{r:'MID',x:470,y:CY,n:6},{r:'MID',x:520,y:CY+200,n:10},
  {r:'ATT',x:730,y:CY-330,n:7},{r:'ATT',x:760,y:CY,n:9,hero:1},{r:'ATT',x:730,y:CY+330,n:11}];
const NP=FORM.length,HERO_I=FORM.findIndex(f=>f.hero);
const GKC=['#16c172','#9aa4ad'];
function newGame(home,away,dk,minutes){
  const tob=x=>typeof x==='object'?x:TEAMS[x];
  const g={teams:[tob(home),tob(away)],ti:[home,away],diff:DIFF[dk],dk,score:[0,0],shots:[0,0],time:minutes*60,golden:false,players:[],
    ball:{x:CX,y:CY,h:0,vh:0,vx:0,vy:0,owner:null,shotT:-9,shotTeam:-1,last:null},
    ctrl:null,switchT:0,charging:false,power:0,t:0,msg:null,msgT:0,kickoffTeam:0,kickT:0,goalT:0,confetti:[],shirts:[],rec:[],recAfter:0,scorer:null,
    st:{poss:[0,0],shots:[0,0],onT:[0,0],passOK:[0,0],tackles:[0,0]},heroG:0,heroA:0,fintas:0,minutes,half:minutes*30,halfDone:false,goals:[],passing:false,heroG2:0,heroA2:0,fintas2:0,online:mode==='online',kc:0};
  g.pad=[0,1].map(()=>({ctrl:null,charging:false,power:0,passing:false,switchT:0}));
  ['ctrl','charging','power','passing'].forEach(k=>{delete g[k];Object.defineProperty(g,k,{get(){return this.pad[0][k]},set(v){this.pad[0][k]=v},configurable:true})});
  const A=g.teams[0],B=g.teams[1];
  g.shirts[0]={c1:A.c1,c2:A.c2,shorts:A.shorts,gk:A.gk};
  g.shirts[1]=colorDist(A.c1,B.c1)<140?{c1:B.c2,c2:B.c1}:{c1:B.c1,c2:B.c2,shorts:B.shorts,gk:B.gk};
  if(colorDist(g.shirts[0].c1,g.shirts[1].c1)<110) g.shirts[1]={c1:'#ffffff',c2:B.c1};
  for(let t=0;t<2;t++) FORM.forEach(f=>{
    const sgn=t===0?1:-1, bx=t===0?f.x:FW-f.x, by=t===0?f.y:FH-f.y;
    g.players.push({team:t,role:f.r,n:f.n,hero:!!f.hero,bx,by,x:bx,y:by,vx:0,vy:0,fx:sgn,fy:0,kickCD:0,tackleT:0,tackleCD:0,stun:0,aiT:rnd(0,.3),recvT:0,hold:0,wig:rnd(-1,1),sgn,phase:rnd(0,6),kickAnim:0,diveT:0,diveDir:0,cel:0,skillT:0,skillCD:0,pressT:0,runT:0,runTo:null});
  });
  return g;
}
const mates=(g,t)=>g.players.filter(p=>p.team===t);
const isHero=p=>p.team===0&&p.hero;
function heroBoost(p){return mode==='career'&&career&&isHero(p)?1+(career.ovr-62)/260:1}
function speedOf(g,p){const tm=g.teams[p.team];let s=158*(.86+tm.vel*.045)*heroBoost(p);if(p.team===1&&!g.online)s*=g.diff.spd;if(p.role==='GK')s=p.team===1&&!g.online?g.diff.gk:140;return s}
function p0(t){return t===0?1:-1}
function showMsg(g,t,d){g.msg=t;g.msgT=d;
  if(t==='Poste!'||t==='Na trave!')say(pick(['Ao poste! Que azar!','Na trave! Por pouco!','Uiii, ferro!']));
  else if(t==='Grande defesa!')say(pick(['Que defesa espetacular!','Grande defesa do guarda-redes!','Defendeu! Que reflexos!']));
  else if(t==='Por cima!')say(pick(['Por cima da barra!','Saiu alto demais!']));
  else if(t==='Ao lado!')say(pick(['Ao lado! Quase!','Passou muito perto do poste!']))}

function setupKickoff(g,team){
  const b=g.ball;b.x=CX;b.y=CY;b.h=0;b.vh=0;b.vx=b.vy=0;b.owner=null;b.shotT=-9;b.cross=false;b.head=false;g.out=null;g.set=null;
  g.players.forEach(p=>{
    let x=p.bx,y=p.by;
    if(p.team===0) x=Math.min(x,CX-40); else x=Math.max(x,FW-(CX-40));
    if(p.team!==team && Math.abs(x-CX)<120 && Math.abs(y-CY)<120) x=CX+(p.team===0?-125:125);
    Object.assign(p,{setLock:null,hdT:0,x,y,vx:0,vy:0,fx:p.sgn,fy:0,kickCD:0,stun:0,tackleT:0,recvT:0,hold:0,kickAnim:0,diveT:0,cel:0,skillT:0,pressT:0,runT:0,runTo:null});
  });
  const k=g.players.find(p=>p.team===team&&p.hero); k.x=CX-p0(team)*12;k.y=CY; b.owner=k; k.fx=p0(team);k.fy=0;
  g.kickoffTeam=team; g.kickT=1.1; state='kickoff';
  g.ctrl= team===0?k:g.players.find(p=>p.team===0&&p.hero);
  if(g.online)g.pad[1].ctrl=team===1?k:g.players.find(p=>p.team===1&&p.hero);
  g.pad.forEach(q=>{q.charging=false;q.power=0;q.passing=false});g.rec=[];b.lastPass=null;b.assistBy=null;
  showMsg(g, g.golden?'Golo de Ouro!':'Apita!',1.0);
}

// ---------- Acções ----------
function kickBall(g,p,dx,dy,speed,vh=0){const b=g.ball;b.curve=0;b.curveT=0;b.head=false;p.setLock=null;const l=len(dx,dy)||1;b.owner=null;b.vx=dx/l*speed;b.vy=dy/l*speed;b.vh=vh;b.h=Math.max(b.h,.5);b.x=p.x+dx/l*(PR+5);b.y=p.y+dy/l*(PR+5);p.kickCD=.3;p.kickAnim=.28;p.fx=dx/l;p.fy=dy/l;b.last=p;g.kc=(g.kc||0)+1;sKick(Math.min(1,speed/900))}
function lineBlock(g,p,tx,ty,team){
  let m=999;const dx=tx-p.x,dy=ty-p.y,L2=dx*dx+dy*dy||1;
  for(const o of g.players){if(o.team===team)continue;let t=((o.x-p.x)*dx+(o.y-p.y)*dy)/L2;if(t<0||t>1)continue;m=Math.min(m,len(o.x-(p.x+dx*t),o.y-(p.y+dy*t)))}
  return m;
}
function bestMate(g,p,dir){
  let best=null,bs=-1e9;
  for(const m of mates(g,p.team)){
    if(m===p)continue;const dx=m.x-p.x,dy=m.y-p.y,d=len(dx,dy);if(d<45||d>560)continue;
    let s=0;const ux=dx/d,uy=dy/d;
    if(dir){const al=ux*dir.x+uy*dir.y;if(al<.35)continue;s+=al*3}
    s+=ux*p.sgn*.9;
    const bl=lineBlock(g,p,m.x,m.y,p.team);s+=Math.min(bl,60)/40;if(bl<14)s-=2.5;
    s-=d/700; if(m.role==='GK')s-=2.2;
    if(s>bs){bs=s;best=m}
  }
  return best;
}
function passTo(g,p,m,thru){
  let tx=m.x+m.vx*.28,ty=m.y+m.vy*.28;
  if(thru){tx=clamp(m.x+m.sgn*150,40,FW-40);ty=clamp(m.y*.75+CY*.25,50,FH-50);m.runTo={x:tx,y:ty};m.runT=1.6}
  const d=len(tx-p.x,ty-p.y);
  const lob=d>340&&lineBlock(g,p,tx,ty,p.team)<20;
  kickBall(g,p,tx-p.x,ty-p.y,lob?clamp(d*.95+120,260,600):clamp(d*1.15+170,260,thru?720:660),lob?150:0);m.recvT=thru?1.8:1.2;
  g.ball.lastPass=p;
  if(hum(g,p.team)){g.pad[p.team].ctrl=m;if(thru&&p.team===0)say(pick(['Passe em profundidade!','Que passe a rasgar!','Isolado!']))}
}
function gain(g,p){const b=g.ball,lp=b.lastPass;b.assistBy=lp&&lp.team===p.team&&lp!==p?lp:null;if(b.assistBy)g.st.passOK[p.team]++;b.lastPass=null;b.owner=p}
function doSkill(g,p,J){p.skillT=.45;p.skillCD=1.3;let dx=J&&J.m?J.x:p.fx,dy=J&&J.m?J.y:p.fy;const l=len(dx,dy)||1;p.fx=dx/l;p.fy=dy/l;sKick(.2);
  if(p.team===0){g.fintas++;if(Math.random()<.5)say(pick(['Que finta!','Olha a finta do Simão!','Passou por ele!','Que finta bem treinada!']))}else g.fintas2++}
function shoot(g,p,power,aimY,err){
  const gx=p.team===0?FW+8:-8;
  let ang=Math.atan2(aimY-p.y,gx-p.x)+rnd(-1,1)*(err+power*power*.05);
  const sp=(430+power*500)*(.9+g.teams[p.team].rem*.035);
  const sp2=sp*heroBoost(p),vh=15+Math.pow(power,3)*215,yAt=p.y+(gx-p.x)*Math.tan(ang);
  g.st.shots[p.team]++;if(Math.abs(yAt-CY)<GH-2&&power<.95)g.st.onT[p.team]++;
  kickBall(g,p,Math.cos(ang),Math.sin(ang),sp2,vh);g.ball.lastPass=null;g.ball.shotDist=Math.abs(gx-p.x);g.ball.curve=clamp((aimY-p.y)/220,-1,1)*(p.team===0?1:-1)*rnd(.5,1)*power;g.ball.curveT=.7;
  g.ball.shotT=g.t;g.ball.shotTeam=p.team;g.shots[p.team]++;
  g.players.forEach(q=>{if(q.role==='GK'){q.react=(q.team===1&&!g.online?g.diff.react:.32)*rnd(.75,1.3);q.dived=false}});
}
function tryTackle(g,p,chance){
  const b=g.ball,o=b.owner;
  if(o&&o.team!==p.team&&o.role!=='GK'&&dist(p,b)<PR+12){
    if(o.skillT>0){p.stun=.35;return false}
    if(Math.random()<chance){gain(g,p);g.st.tackles[p.team]++;o.stun=.55;o.kickCD=.6;p.kickCD=0;sKick(.3);setCtrl(g,p);return true}
    return false;
  }
  if(!o&&b.h<16&&dist(p,b)<PR+12&&p.kickCD<=0){gain(g,p);setCtrl(g,p);return true}
  return false;
}
function startTackle(p,J){if(J.m){p.fx=J.x;p.fy=J.y}p.tackleT=.3;p.tackleCD=.7;sKick(.15)}


// ---------- Bolas paradas: lançamentos, cantos e pontapés de baliza ----------
function cross(g,p,tx,ty){const d=len(tx-p.x,ty-p.y);kickBall(g,p,tx-p.x,ty-p.y,clamp(d/.8,260,720),clamp(150+d*.2,170,250));const b=g.ball;b.cross=true;b.crossT=g.t;b.lastPass=p;
  const at=mates(g,p.team).filter(q=>q!==p&&q.role!=='GK').sort((a,c)=>len(a.x-tx,a.y-ty)-len(c.x-tx,c.y-ty));
  at.slice(0,2).forEach((q,i)=>{q.recvT=1.3;q.runTo={x:tx-p.sgn*i*30,y:ty+(i?40:0)};q.runT=1.3});
  if(hum(g,p.team)&&at[0])g.pad[p.team].ctrl=at[0];
  if(p.team===0||g.online)say(pick(['Cruzamento para a área!','Bola levantada para a área!','Cruza!']))}
function inCrossZone(p){const gx=p.team===0?FW:0;return (gx-p.x)*p.sgn<210&&Math.abs(p.y-CY)>125}
function outOfPlay(g,o){const b=g.ball,lt=b.last?b.last.team:(b.x<CX?0:1);
  if(o&&o.k==='end'){const def=o.side?1:0;
    if(lt===def)startSet(g,'corner',1-def,o.side?FW-6:6,b.y<CY?6:FH-6);
    else startSet(g,'goal',def,o.side?FW-34:34,CY)}
  else startSet(g,'throw',1-lt,clamp(b.x,40,FW-40),b.y<CY?6:FH-6)}
function startSet(g,kind,team,x,y){const b=g.ball;Object.assign(b,{owner:null,vx:0,vy:0,vh:0,h:0,x,y,shotT:-9,cross:false,lastPass:null,assistBy:null});
  const taker=kind==='goal'?g.players.find(p=>p.team===team&&p.role==='GK'):mates(g,team).filter(p=>p.role!=='GK').sort((a,c)=>dist(a,b)-dist(c,b))[0];
  g.set={kind,team,x,y,t:kind==='throw'?1.2:kind==='corner'?2.4:1.6,taker};
  g.players.forEach(p=>p.cs=-1);
  if(kind==='corner'){const R={ATT:0,MID:1,DEF:2};
    mates(g,team).filter(p=>p.role!=='GK'&&p!==taker).sort((a,c)=>R[a.role]-R[c.role]).slice(0,4).forEach((p,i)=>p.cs=i);
    mates(g,1-team).filter(p=>p.role!=='GK').sort((a,c)=>R[c.role]-R[a.role]).slice(0,5).forEach((p,i)=>p.cs=i)}
  g.pad.forEach(q=>{q.charging=false;q.passing=false});
  for(const p of g.players){p.tackleT=0;p.skillT=0;p.runT=0;p.recvT=0;p.setLock=null;p.pressT=0}
  if(hum(g,team)&&kind!=='goal')g.pad[team].ctrl=taker;
  state='set';sWhistle();
  const me=team===0||g.online;
  showMsg(g,{throw:'Lançamento',corner:'Canto!',goal:'Pontapé de baliza'}[kind],1.2);
  if(kind==='corner')say(me?pick(['Canto! Boa oportunidade!','Canto! Atenção à área!']):pick(['Canto para eles. Atenção à marcação!','Canto contra. Vamos defender!']));
  else if(kind==='throw'&&Math.random()<.3)say('Lançamento lateral.')}
const CSLOT_A=[[90,-50],[105,45],[150,0],[210,-110]],CSLOT_D=[[45,-35],[60,40],[95,-80],[110,80],[150,0]];
function setTarget(g,p){const s=g.set,A=s.team===0?1:-1,X=s.team===0?FW:0;
  if(p===s.taker)return{x:s.x,y:s.kind==='goal'?CY:s.y};
  if(p.role==='GK')return{x:p.team===0?24:FW-24,y:CY};
  let t;
  if(s.kind==='corner'&&p.cs>=0){const sl=(p.team===s.team?CSLOT_A:CSLOT_D)[p.cs];t={x:X-A*sl[0],y:CY+sl[1]}}
  else{t={x:p.bx+(s.x-CX)*.55+(s.kind==='corner'?A*120:0),y:p.by+(s.y-CY)*.3};
    if(s.kind==='goal'&&p.team!==s.team){const gx=s.team===0?0:FW;if(Math.abs(t.x-gx)<190)t.x=gx+(s.team===0?190:-190)}
    if(s.kind==='throw'&&p.team===s.team){const L=mates(g,p.team).filter(q=>q.role!=='GK'&&q!==s.taker).sort((a,c)=>dist(a,s)-dist(c,s));if(L[0]===p)t={x:s.x+A*70,y:s.y<CY?90:FH-90};if(L[1]===p)t={x:s.x-A*60,y:s.y<CY?120:FH-120}}}
  if(p.team!==s.team){const d=len(t.x-s.x,t.y-s.y);if(d<75){t.x=s.x+(t.x-s.x)/(d||1)*75;t.y=s.y+(t.y-s.y)/(d||1)*75}}
  return{x:clamp(t.x,30,FW-30),y:clamp(t.y,30,FH-30)}}
function updateSet(g,dt){const s=g.set;s.t-=dt;
  for(const p of g.players){const t=setTarget(g,p),sp=speedOf(g,p)*(p===s.taker?1.8:1.5);const v=steer(p,seek(p,t.x,t.y,sp),dt,1400);if(v>20){p.fx=p.vx/v;p.fy=p.vy/v}}
  if(s.t>0)return;
  const k=s.taker,b=g.ball,A=k.sgn;k.vx=k.vy=0;
  if(s.kind==='goal'){k.x=s.x;k.y=CY;k.fx=A;k.fy=0;k.hold=0}
  else{k.x=s.x;k.y=s.y<CY?6:FH-6;const tx=(s.kind==='corner'?(s.team===0?FW-110:110):s.x+A*40)-k.x,ty=CY-k.y,l=len(tx,ty)||1;k.fx=tx/l;k.fy=ty/l}
  b.owner=k;b.last=k;k.kickCD=0;k.setLock=s.kind==='goal'?null:s.kind;k.setT=0;
  if(hum(g,k.team)&&k.role!=='GK')g.pad[k.team].ctrl=k;
  if(k.team===0&&s.kind!=='goal')showMsg(g,s.kind==='corner'?'Toca para cruzar!':'Toca em PASSE',1.6);
  g.set=null;state='play'}
function takeSet(g,p,J){const k=p.setLock;p.setLock=null;const A=p.sgn;
  if(k==='corner'){const X=p.team===0?FW:0;let ty=CY+rnd(-60,60);if(J&&J.m)ty=CY+clamp(J.y*A*(p.team===0?1:1),-1,1)*75;cross(g,p,X-A*rnd(85,125),ty);return}
  const dir=J&&J.m?{x:J.x,y:J.y}:null,m=bestMate(g,p,dir)||bestMate(g,p,null);
  if(m){const tx=m.x+m.vx*.3,ty=m.y+m.vy*.3,d=len(tx-p.x,ty-p.y);kickBall(g,p,tx-p.x,ty-p.y,clamp(d*1.1+120,200,430),95);m.recvT=1.2;g.ball.lastPass=p;if(hum(g,p.team))g.pad[p.team].ctrl=m}
  else kickBall(g,p,A*.6,p.y<CY?.8:-.8,320,95)}
function header(g,p,attack){const b=g.ball,gx=p.team===0?FW+8:-8;b.hdT=g.t;b.cross=false;p.cel=1;p.hdT=.4;
  if(attack){const aimY=CY+(Math.random()<.5?-1:1)*rnd(8,GH-8),ang=Math.atan2(aimY-p.y,gx-p.x)+rnd(-.09,.09);
    kickBall(g,p,Math.cos(ang),Math.sin(ang),rnd(470,600),rnd(8,75));b.head=true;b.shotT=g.t;b.shotTeam=p.team;b.shotDist=Math.abs(gx-p.x);
    g.st.shots[p.team]++;g.shots[p.team]++;const yAt=p.y+(gx-p.x)*Math.tan(ang);if(Math.abs(yAt-CY)<GH-2)g.st.onT[p.team]++;
    g.players.forEach(q=>{if(q.role==='GK'){q.react=(q.team===1&&!g.online?g.diff.react:.32)*rnd(.9,1.4);q.dived=false}});
    showMsg(g,'Cabeceamento!',.9);if(p.team===0||g.online)say(pick(['Cabeceia!','De cabeça!','Salta mais alto que todos!']))}
  else kickBall(g,p,p.sgn,rnd(-.6,.6),rnd(380,470),rnd(110,170))}

// ---------- IA ----------
function seek(p,tx,ty,sp){const dx=tx-p.x,dy=ty-p.y,d=len(dx,dy);if(d<3)return{x:0,y:0};const k=Math.min(1,d/40);return{x:dx/d*sp*k,y:dy/d*sp*k}}
function nearestOpp(g,p){let m=null,md=1e9;for(const o of g.players){if(o.team===p.team)continue;const d=dist(o,p);if(d<md){md=d;m=o}}return[m,md]}
function aiCarrier(g,p,dt,sp){
  const gx=p.team===0?FW:0,gy=CY,dG=len(gx-p.x,gy-p.y);
  const D=p.team===1?g.diff:DIFF.normal;
  p.aiT-=dt;
  const [no,nd]=nearestOpp(g,p);
  if(p.aiT<=0){
    p.aiT=D.think*rnd(.7,1.3);
    if(dG<300&&Math.abs(p.y-gy)<230&&Math.random()<(dG<200?.9:.5)){
      const aim=gy+(Math.random()<.5?-1:1)*rnd(25,GH-6);shoot(g,p,rnd(.5,.92),aim,D.err);return{x:0,y:0};
    }
    if(inCrossZone(p)&&Math.random()<.65){const X=p.team===0?FW:0;cross(g,p,X-p.sgn*rnd(85,130),CY+rnd(-55,55));return{x:0,y:0}}
    if(no&&nd<48&&p.skillCD<=0&&Math.random()<(p.team===1?({facil:.12,normal:.28,dificil:.45}[g.dk]):.3)){const s=no.y>p.y?-1:1;p.fx=p.sgn*.6;p.fy=s*.8;p.skillT=.45;p.skillCD=1.8;return{x:0,y:0}}
    const ahead=no&&((no.x-p.x)*p.sgn>-5)&&nd<60;
    if((ahead&&Math.random()<.65)||Math.random()<.12){const m=bestMate(g,p,null);if(m&&(m.x-p.x)*p.sgn>-120){passTo(g,p,m);return{x:0,y:0}}}
  }
  let tx=gx,ty=gy+p.wig*120*Math.min(1,dG/500);
  if(no&&nd<80){const ax=p.x-no.x,ay=p.y-no.y,l=len(ax,ay)||1;ty+=ay/l*140}
  ty=clamp(ty,40,FH-40);
  return seek(p,tx,ty,sp*.9);
}
function aiGK(g,p,dt,sp){
  const b=g.ball,gx=p.team===0?20:FW-20,sgn=p.sgn;
  if(b.owner===p){p.hold+=dt;p.fx=sgn;p.fy=0;
    if(p.hold>.9){const m=bestMate(g,p,{x:sgn,y:0});if(m)passTo(g,p,m);else kickBall(g,p,sgn,rnd(-.4,.4),620,190)}
    return seek(p,gx+sgn*20,CY,sp*.5)}
  p.hold=0;
  let ty=CY+(b.y-CY)*.5,tx=gx;
  const toward=(b.vx*-sgn)>120, shotLive=toward&&b.shotTeam!==p.team&&g.t-b.shotT<2;
  if(shotLive&&g.t-b.shotT>(p.react||.35)){const tt=(gx-b.x)/(b.vx||1e-3);if(tt>0){ty=b.y+b.vy*tt;
    if(!p.dived&&tt<.45&&Math.abs(ty-p.y)>16&&Math.abs(ty-CY)<GH+20){p.dived=true;p.diveT=.6;p.diveDir=Math.sign(ty-p.y)}}}
  ty=clamp(ty,CY-GH-6,CY+GH+6);
  if(p.diveT>0){return{x:0,y:clamp((ty-p.y)*8,-sp*2.1,sp*2.1)}}
  const db=len(b.x-gx,b.y-CY);
  if(!b.owner&&db<150&&len(b.vx,b.vy)<260){tx=b.x;ty=b.y}
  else if(b.owner&&b.owner.team!==p.team&&db<120){tx=gx+sgn*Math.min(45,(120-db))}
  return seek(p,tx,ty,sp);
}
function aiOffBall(g,p,dt,sp){
  const b=g.ball,own=b.owner,sgn=p.sgn;
  if(p.recvT>0&&!own){if(p.runT>0&&p.runTo)return seek(p,p.runTo.x,p.runTo.y,sp*1.05);return seek(p,b.x+b.vx*.25,b.y+b.vy*.25,sp)}
  const attacking=own&&own.team===p.team;
  // desmarcações: o avançado ataca o espaço nas costas da defesa
  if(attacking&&own!==p&&p.role==='ATT'){if(p.runT<=0&&Math.random()<dt*.45){p.runT=1.4;const wing=Math.abs(p.by-CY)>150;p.runTo={x:clamp(own.x+sgn*(wing?220:260),60,FW-60),y:clamp(wing?p.by*.75+CY*.25+rnd(-60,60):CY+rnd(-120,120),60,FH-60)}}
    if(p.runT>0&&p.runTo)return seek(p,p.runTo.x,p.runTo.y,sp*1.02)}
  let tx=p.bx+(b.x-CX)*.6+(attacking?55*sgn:-25*sgn),ty=p.by+(b.y-CY)*.3;
  if(attacking&&p.role==='ATT'){tx=Math.max(tx*sgn,(own.x+150*sgn)*sgn)*sgn;ty=Math.abs(p.by-CY)>150?p.by*.8+CY*.2+(b.y-CY)*.15:CY+(p.wig*120)}
  if(attacking&&p.role==='MID'){tx=own.x+sgn*70;ty=p.by+(b.y-CY)*.15}
  tx=clamp(tx,50,FW-50);ty=clamp(ty,40,FH-40);
  return seek(p,tx,ty,sp*.82);
}
function aiDefend(g,p,dt,sp){
  const b=g.ball;const tm=mates(g,1).filter(q=>q.role!=='GK');
  tm.sort((a,c)=>dist(a,b)-dist(c,b));
  if(p===tm[0])return seek(p,b.x+b.vx*.25,b.y+b.vy*.25,sp);
  if(p===tm[1]&&g.dk!=='facil')return seek(p,(b.x*2+FW)/3,(b.y*2+CY)/3,sp*.85);
  if(p===tm[2]&&g.dk==='dificil'){const h=g.players.find(isHero);if(h)return seek(p,h.x+(FW-h.x)*.22,h.y+(CY-h.y)*.22,sp*.9)}
  return aiOffBall(g,p,dt,sp);
}
function aiDefendHome(g,p,dt,sp){
  const b=g.ball;if(p.pressT>0&&b.owner)return seek(p,b.x,b.y,sp*1.05);const tm=mates(g,p.team).filter(q=>q.role!=='GK'&&q!==g.pad[p.team].ctrl);
  tm.sort((a,c)=>dist(a,b)-dist(c,b));
  if(p===tm[0]&&!b.owner)return seek(p,b.x+b.vx*.25,b.y+b.vy*.25,sp);
  if(p===tm[0]&&b.owner)return seek(p,(b.x*2+(p.team?FW:0))/3,(b.y*2+CY)/3,sp*.8);
  return aiOffBall(g,p,dt,sp);
}
function steer(p,des,dt,acc){const dvx=des.x-p.vx,dvy=des.y-p.vy,dl=len(dvx,dvy),mx=acc*dt;
  if(dl>mx){p.vx+=dvx/dl*mx;p.vy+=dvy/dl*mx}else{p.vx=des.x;p.vy=des.y}
  p.x=clamp(p.x+p.vx*dt,6,FW-6);p.y=clamp(p.y+p.vy*dt,6,FH-6);
  const v=len(p.vx,p.vy);p.phase+=v*dt*.085;return v}

// ---------- Bola ----------
function ballPhysics(g,dt,live){
  const b=g.ball;
  if(b.owner){const o=b.owner,tch=len(o.vx,o.vy)>40?Math.abs(Math.sin(o.phase))*4.5:0;b.x=o.x+o.fx*(PR+4+tch);b.y=o.y+o.fy*(PR+4+tch);b.vx=o.vx;b.vy=o.vy;b.h=0;b.vh=0;return}
  if(b.h>0||b.vh>0){b.vh-=GRAV*dt;b.h+=b.vh*dt;if(b.h<=0){b.h=0;if(b.vh<-70){b.vh=-b.vh*.45;sKick(.08)}else b.vh=0}}
  const k=Math.exp(-(b.h>1?.25:1.05)*dt);b.vx*=k;b.vy*=k;if(len(b.vx,b.vy)<6&&b.h<=0){b.vx=b.vy=0}
  if(b.curveT>0&&b.curve){b.curveT-=dt;const sp=len(b.vx,b.vy);if(sp>200){const k=b.curve*190*dt/sp;const nx=b.vx-b.vy*k,ny=b.vy+b.vx*k;b.vx=nx;b.vy=ny}}
  b.x+=b.vx*dt;b.y+=b.vy*dt;
  if(!live){if(b.y<4){b.y=4;b.vy=Math.abs(b.vy)*.6}if(b.y>FH-4){b.y=FH-4;b.vy=-Math.abs(b.vy)*.6}return}
  const inMouth=Math.abs(b.y-CY)<GH-3;
  for(const px of[0,FW])for(const py of[CY-GH,CY+GH]){const dx=b.x-px,dy=b.y-py,d=len(dx,dy);if(d<8&&d>0&&b.h<BAR){const ux=dx/d,uy=dy/d,dot=b.vx*ux+b.vy*uy;if(dot<0){b.vx-=1.7*dot*ux;b.vy-=1.7*dot*uy;b.x=px+ux*8;b.y=py+uy*8;sKick(.25);if(b.shotT>g.t-2){sOoh();showMsg(g,'Poste!',1)}}}}
  for(const side of[0,1]){
    const crossing=side?b.x>FW-4:b.x<4;if(!crossing)continue;
    const shooter=side?0:1,recent=b.shotTeam===shooter&&g.t-b.shotT<2;
    if(inMouth&&b.h<BAR-2)continue; // vai para golo
    if(inMouth&&b.h<BAR+5){b.x=side?FW-4:4;b.vx=-b.vx*.55;b.vh=Math.abs(b.vh)*.4+40;sKick(.3);sOoh();showMsg(g,'Na trave!',1.1);b.shotT=-9;continue}
    if(recent){sOoh();showMsg(g,inMouth?'Por cima!':'Ao lado!',1);b.shotT=-9}
    if(!g.out)g.out={k:'end',side};
  }
}

// ---------- Update ----------
function snapshot(g){return{t:g.t,p:g.players.map(p=>({x:p.x,y:p.y,fx:p.fx,fy:p.fy,v:len(p.vx,p.vy),ph:p.phase,k:p.kickAnim,tk:p.tackleT>0?1:0,dv:p.diveT>0?p.diveDir:0,dt:p.diveT,c:p.cel,st:p.stun>0&&p.diveT<=0?1:0,sk:p.skillT>0?p.skillT:0})),b:{x:g.ball.x,y:g.ball.y,h:g.ball.h}}}
function humanPad(g,team,inp,J,dt){
  const b=g.ball,own=b.owner,pd=g.pad[team];
  pd.switchT-=dt;
  if(own&&own.team===team&&own.role!=='GK') pd.ctrl=own;
  else if(pd.switchT<=0&&!(own&&own.team===team)){
    pd.switchT=.25;
    const recv=mates(g,team).find(p=>p.recvT>0&&p.role!=='GK');
    if(!recv){let best=null,bd=1e9;for(const p of mates(g,team)){if(p.role==='GK')continue;const d=len(p.x-(b.x+b.vx*.3),p.y-(b.y+b.vy*.3));if(d<bd){bd=d;best=p}}
      if(best&&best!==pd.ctrl&&(!pd.ctrl||dist(pd.ctrl,b)-bd>35))pd.ctrl=best}
  }
  const C=pd.ctrl;if(!C)return;
  if(team===0){const att=!!(own&&own.team===0);$('controls').classList.toggle('defend',!att);if(att!==g.lblAtt){g.lblAtt=att;$('lSkill').textContent=att?'FINTA':'PRESSÃO'}}
  if(C.setLock&&own===C){if(inp.passPressed||inp.shootDown){inp.passPressed=false;inp.shootDown=false;takeSet(g,C,J)}inp.passRel=false;inp.shootReleased=false;inp.skillPressed=false;return}
  if(inp.passPressed){inp.passPressed=false;
    if(own===C)pd.passing=true;
    else if(C.tackleCD<=0)startTackle(C,J);
  }
  if(inp.passRel){inp.passRel=false;
    if(pd.passing&&own===C&&inCrossZone(C)&&(!J.m||J.x*C.sgn>-.3)&&inp.passDur<=.28){const X=team===0?FW:0;let ty=CY+rnd(-50,50);cross(g,C,X-C.sgn*rnd(85,125),ty)}
    else if(pd.passing&&own===C){const dir=J.m?{x:J.x,y:J.y}:{x:C.fx,y:C.fy};const m=bestMate(g,C,dir),thru=inp.passDur>.28;if(m)passTo(g,C,m,thru);else kickBall(g,C,dir.x,dir.y,thru?560:420)}
    pd.passing=false}
  if(pd.passing&&own!==C)pd.passing=false;
  if(inp.skillPressed){inp.skillPressed=false;
    if(own===C){if(C.skillCD<=0)doSkill(g,C,J)}
    else if(own&&own.team!==team){const hp=mates(g,team).filter(q=>q!==C&&q.role!=='GK').sort((a,c)=>dist(a,b)-dist(c,b))[0];if(hp){hp.pressT=2.5;if(team===0){g.msg='Pressão!';g.msgT=.8}}}
  }
  if(inp.shootDown){inp.shootDown=false;
    if(own===C){pd.charging=true;pd.power=0}
    else if(C.tackleCD<=0){startTackle(C,J);inp.shootReleased=false}
  }
  if(pd.charging){if(own!==C){pd.charging=false;inp.shootReleased=false}else pd.power=Math.min(1,pd.power+dt/.85)}
  if(inp.shootReleased){inp.shootReleased=false;
    if(pd.charging&&own===C){const aimY=CY+(J.m?clamp(J.y*1.6,-1,1):clamp((C.y-CY)/200,-.5,.5)*-1)*(GH-8);shoot(g,C,pd.power,aimY,.035)}
    pd.charging=false}
}
function update(g,dt){
  g.t+=dt;
  const b=g.ball, D=g.diff;
  if(g.msgT>0)g.msgT-=dt;
  g.confetti=g.confetti.filter(c=>{c.x+=c.vx*dt;c.y+=c.vy*dt;c.vy+=300*dt;c.r+=c.vr*dt;c.l-=dt;return c.l>0});
  for(const p of g.players){if(p.kickAnim>0)p.kickAnim-=dt;if(p.diveT>0){p.diveT-=dt;if(p.diveT<=0)p.stun=.3}}
  if(state==='goal'){celebrate(g,dt);if(g.recAfter>0){g.recAfter-=dt;g.rec.push(snapshot(g))}
    g.goalT-=dt;if(g.goalT<=0){if(g.rec.length>20){state='replay';g.repT=Math.max(g.rec[0].t,g.rec[g.rec.length-1].t-2.8);g.repI=0;g.repSnap=true}else afterGoal(g)}return}
  if(state==='kickoff'){g.kickT-=dt;if(g.kickT<=0){state='play';sWhistle()}else return}
  if(!g.golden){g.time-=dt;if(!g.halfDone&&g.time<=g.half){g.halfDone=true;halfTime(g);return}if(g.time<=0){g.time=0;timeUp(g);return}}

  if(state==='set'){updateSet(g,dt);g.rec.push(snapshot(g));if(g.rec.length>230)g.rec.shift();return}
  const own=b.owner;if(own)g.st.poss[own.team]+=dt;
  const J=joyWorld(),Js=[J,null];
  humanPad(g,0,input,J,dt);
  if(g.online){const ri=netIn();Js[1]=ri.J;humanPad(g,1,ri,ri.J,dt)}
  const isC=p=>hum(g,p.team)&&p===g.pad[p.team].ctrl;

  for(const p of g.players){
    if(p.hdT>0){p.hdT-=dt;if(p.hdT<=0)p.cel=0}
    if(p.setLock&&b.owner!==p)p.setLock=null;
    p.kickCD-=dt;p.tackleCD-=dt;p.recvT-=dt;if(p.stun>0)p.stun-=dt;if(p.skillT>0)p.skillT-=dt;p.skillCD-=dt;p.pressT-=dt;p.runT-=dt;
    let sp=speedOf(g,p),des,acc=1100;
    if(p.tackleT>0){p.tackleT-=dt;des={x:p.fx*sp*1.9,y:p.fy*sp*1.9};acc=4000;tryTackle(g,p,D.hTackle)}
    else if(p.role==='GK'&&p.diveT>0){des=aiGK(g,p,dt,sp);acc=3000}
    else if(p.skillT>0){des={x:p.fx*sp*1.45,y:p.fy*sp*1.45};acc=3200}
    else if(p.stun>0) des={x:0,y:0};
    else if(p.setLock){p.setT+=dt;des={x:0,y:0};if(isC(p)){const Jp=Js[p.team];if(Jp&&Jp.m){p.fx=Jp.x;p.fy=Jp.y}if(p.setT>5)takeSet(g,p,null)}else if(p.setT>.8)takeSet(g,p,null)}
    else if(isC(p)){const Jp=Js[p.team]||{x:0,y:0,m:0};
      const fast=Jp.m>.88;let s=sp*(fast?1.22:1)*(b.owner===p?.92:1)*(Jp.m?Math.max(.55,Jp.m):0);
      if(g.pad[p.team].charging)s*=.6;
      des={x:Jp.x*s,y:Jp.y*s};if(Jp.m){p.fx=Jp.x;p.fy=Jp.y}
    }
    else if(p.role==='GK') des=aiGK(g,p,dt,sp);
    else if(b.owner===p) des=aiCarrier(g,p,dt,sp);
    else if(!(b.owner&&b.owner.team===p.team)) des=hum(g,p.team)?aiDefendHome(g,p,dt,sp):aiDefend(g,p,dt,sp);
    else des=aiOffBall(g,p,dt,sp);
    const v=steer(p,des,dt,acc);
    if(!isC(p)&&v>25&&p.tackleT<=0&&p.diveT<=0&&p.kickAnim<=0){p.fx=p.vx/v;p.fy=p.vy/v}
  }
  const P=g.players;
  for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const a=P[i],c=P[j],dx=c.x-a.x,dy=c.y-a.y,d=len(dx,dy);if(d>0&&d<PR*2){const o=(PR*2-d)/2,ux=dx/d,uy=dy/d;a.x-=ux*o;a.y-=uy*o;c.x+=ux*o;c.y+=uy*o}}
  if(b.owner&&!b.owner.setLock){const o=b.owner;for(const p of P){if(p.team===o.team||p.role==='GK'||isC(p)||p.tackleCD>0||p.stun>0)continue;if(dist(p,o)<PR*2+6){p.tackleCD=p.team===1?rnd(.8,1.4):1.1;if(!tryTackle(g,p,p.team===1&&!g.online?D.tackle:.38))p.stun=.2}}}

  ballPhysics(g,dt,true);
  if(b.x<-2&&Math.abs(b.y-CY)<GH&&b.h<BAR){goal(g,1);return}
  if(b.x>FW+2&&Math.abs(b.y-CY)<GH&&b.h<BAR){goal(g,0);return}
  if(g.out||b.y<-3||b.y>FH+3){const o=g.out;g.out=null;outOfPlay(g,o);return}
  if(!b.owner&&b.h>=13&&b.h<=62&&g.t-(b.hdT||-9)>.3){let hp=null,hd=1e9;
    for(const p of P){if(p.role==='GK'||p.kickCD>0||p.stun>0)continue;const d=dist(p,b);if(d<PR+13&&d<hd){hd=d;hp=p}}
    if(hp){const gx=hp.team===0?FW:0,dG=len(gx-hp.x,CY-hp.y),crossOn=b.cross&&g.t-b.crossT<2.5;
      const attack=dG<300&&(crossOn||dG<190),defend=dG>FW-250;
      if(attack||defend||crossOn)header(g,hp,attack&&!(defend&&!crossOn))}}
  if(!b.owner){const bs=len(b.vx,b.vy);
    const order=P.slice().sort((a,c)=>dist(a,b)-dist(c,b));
    for(const p of order){if(p.kickCD>0||(p.stun>0&&p.diveT<=0))continue;const d=dist(p,b);
      if(p.role==='GK'){const inBox=p.team===0?b.x<200:b.x>FW-200,reach=PR+(p.diveT>0?17:11);if(d<reach&&inBox&&b.h<(p.diveT>0?62:56)){
        if(bs>600&&Math.random()<.5){b.vx=-b.vx*.35+p.sgn*80;b.vy=b.vy*.3+rnd(-180,180);b.vh=rnd(40,120);p.kickCD=.4;sKick(.4);if(b.shotTeam!==p.team)showMsg(g,'Defesa!',.9);break}
        gain(g,p);p.hold=0;if(bs>350&&b.shotTeam!==p.team&&g.t-b.shotT<2){showMsg(g,'Grande defesa!',1);sOoh()}break}}
      else if(d<PR+6&&b.h<16&&(bs<520||Math.random()<.12)){
        if(bs>430&&Math.random()<(p.team===0?.15:.3)){b.vx*=.45;b.vy*=.45;p.kickCD=.12;sKick(.1);break} // primeiro toque falhado
        gain(g,p);p.recvT=0;setCtrl(g,p);break}
      if(d>40)break;
    }
  }
  g.rec.push(snapshot(g));if(g.rec.length>230)g.rec.shift();
}
function celebrate(g,dt){
  const b=g.ball,sc=g.scorer,team=g.scoreTeam;
  ballPhysics(g,dt,false);
  if(b.x>FW+GD-4)b.x=FW+GD-4;if(b.x<-GD+4)b.x=-GD+4;if(Math.abs(b.x-CX)>CX){b.vx*=.85;b.vy*=.85}
  const cornerX=team===0?FW-30:30,cornerY=sc&&sc.y<CY?30:FH-30;
  for(const p of g.players){
    let des;
    if(p===sc){des=seek(p,cornerX,cornerY,185);p.cel=dist(p,{x:cornerX,y:cornerY})<40?4:2}
    else if(p.team===team){if(p.role==='GK'){des={x:0,y:0};p.cel=1}else{const d=sc?dist(p,sc):999;des=sc&&d>34?seek(p,sc.x,sc.y,200):{x:0,y:0};p.cel=d<70?1:0}}
    else{des=seek(p,p.bx,p.by,35);p.cel=3}
    const v=steer(p,des,dt,900);if(v>20){p.fx=p.vx/v;p.fy=p.vy/v}
  }
}
function goal(g,team){
  const b=g.ball;g.score[team]++;b.owner=null;b.vx*=.3;b.vy*=.3;
  state='goal';g.goalT=2.6;g.kickoffTeam=1-team;g.charging=false;g.scoreTeam=team;g.recAfter=.8;
  const l=b.last;g.scorer=l&&l.team===team&&l.role!=='GK'?l:g.players.find(p=>p.team===team&&p.hero);
  const mine=team===0;showMsg(g,mine?'GOLO!!!':'Golo deles...',2.4);
  const tm=g.teams[team],hero=mine&&g.scorer&&g.scorer.hero;
  const as=b.assistBy,heroAs=mine&&as&&as!==g.scorer&&isHero(as);
  const mn=Math.max(1,Math.min(90,Math.ceil((g.minutes*60-g.time)/(g.minutes*60)*90)));
  const hero2=g.online&&team===1&&g.scorer&&g.scorer.hero;
  g.goals.push({team,min:mn,txt:hero?heroLabel(0):hero2?heroLabel(1):('Nº '+(g.scorer?g.scorer.n:'')+' '+tm.short)});
  if(hero2)g.heroG2++;if(g.online&&team===1&&as&&as!==g.scorer&&as.team===1&&as.hero)g.heroA2++;
  if(hero&&b.head){unlock('cabeca');setTimeout(()=>say('Golo de cabeça do Simão! Saltou com tanta vontade!',true),2600)}
  if(hero){g.heroG++;unlock('golo1');if(g.heroG>=3)unlock('hat');if((b.shotDist||0)>380)unlock('longe')}
  if(heroAs){g.heroA++;unlock('assist')}
  setTimeout(()=>banner('⚽ GOLO!',`${miniCrest(tm,30)} ${hero?heroLabel(0):hero2?heroLabel(1):('Nº '+(g.scorer?g.scorer.n:''))} · ${tm.short} <b style="margin-left:8px">${g.score[0]} - ${g.score[1]}</b>`,3200),500);
  const simG=hero&&!(g.heroes&&g.heroes[0]&&!g.heroes[0].simao);
  say(simG?pick(['Goooolo! Golo do Simão! Todo aquele treino deu resultado!','Goooolo! Que golaço do Simão! Não desistiu da jogada!','Goooolo! O Simão lutou pela bola e marcou!']):mine?pick(['Goooolo! Que jogada da equipa!','Goooolo! Que esforço de toda a equipa!']):pick(['Golo do adversário... vamos lá dar a volta!','Marcaram eles... Cabeça erguida, ainda há tempo!','Não faz mal! Vamos continuar a lutar!']),true);
  sWhistle();if(mine){sCheer();for(let i=0;i<140;i++)g.confetti.push({x:cw/2+rnd(-40,40),y:ch*.4,vx:rnd(-420,420),vy:rnd(-650,-150),r:rnd(0,6),vr:rnd(-8,8),l:rnd(1.6,3),c:['#ffd23f','#fff',g.shirts[0].c1,g.shirts[0].c2,'#ff4d6d'][i%5]})}
  else sOoh();
  updHud();
  if(g.golden)g.goldenWin=team;
}
function afterGoal(g){if(g.golden&&g.goldenWin!==undefined){endMatch(g);return}setupKickoff(g,g.kickoffTeam);if(R3ok)R3.snapCam()}
function skipReplay(){if(isGuest()){netSend({t:'skip'});return}if(G&&state==='replay')afterGoal(G)}
function updateReplay(g,dt){
  g.t+=dt;g.repT+=dt*.5;
  const r=g.rec;while(g.repI<r.length-1&&r[g.repI+1].t<=g.repT)g.repI++;
  if(g.repI>=r.length-1)afterGoal(g);
}
function timeUp(g){
  if(mode==='cup'&&g.score[0]===g.score[1]&&!g.golden&&window.Penaltis){sWhistle(true);state='pens';crowdLevel(.05);
    setTimeout(()=>{window.Penaltis.start({A:penTeam(g.teams[0],g.shirts[0]),B:penTeam(g.teams[1],g.shirts[1]),heroN:19,heroName:'SIMÃO',som:soundOn,say,dif:g.dk==='facil'?0:g.dk==='dificil'?2:1,modo:'cup',onEnd:r=>{g.pens=r.pens;g.penWin=r.win;endMatch(g)}})},1200);return}
  if(mode==='cup'&&g.score[0]===g.score[1]&&!g.golden){g.golden=true;sWhistle(true);setupKickoff(g,Math.random()<.5?0:1);g.msg='Golo de Ouro! Quem marcar ganha!';g.msgT=2.4;updHud();return}
  sWhistle(true);endMatch(g);
}

// ---------- Desenho (camada 2D por cima do 3D) ----------
function drawUI(g){
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,cw,ch);
  if(!g)return;
  if(g.charging&&g.ctrl&&state==='play'){const[px,py]=R3.project(g.ctrl.x,g.ctrl.y,64);const w=54,h=10,x=px-w/2,y=py-16;ctx.fillStyle='rgba(0,0,0,.65)';ctx.fillRect(x-2,y-2,w+4,h+4);ctx.fillStyle=g.power<.6?'#7CFC00':g.power<.88?'#ffd23f':'#ff3b30';ctx.fillRect(x,y,w*g.power,h)}
  if(state==='play'&&g.ctrl){const c=g.ctrl,[px,py]=R3.project(c.x,c.y,58);const lab=(c.hero?heroLabel(c.team):String(c.n));ctx.font='800 13px system-ui,sans-serif';const tw=ctx.measureText(lab).width+12;ctx.fillStyle='rgba(13,21,48,.8)';ctx.fillRect(px-tw/2,py-30,tw,18);ctx.fillStyle='#ffd23f';ctx.fillRect(px-tw/2,py-12,tw,2);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(lab,px,py-21)}
  if(g.passing&&input.passHeld&&g.ctrl&&state==='play'&&(performance.now()-input.passT0)/1000>.28){const[px,py]=R3.project(g.ctrl.x,g.ctrl.y,64);ctx.font='900 15px system-ui,sans-serif';ctx.textAlign='center';ctx.lineWidth=4;ctx.strokeStyle='rgba(0,0,0,.7)';ctx.strokeText('⚡ PROFUNDIDADE',px,py-40);ctx.fillStyle='#7CFC00';ctx.fillText('⚡ PROFUNDIDADE',px,py-40)}
  if(state!=='replay')drawRadar(g);
  drawJoy();
  if(state==='replay'){
    const bw=190,x=cw-bw-70,y=14;ctx.fillStyle='rgba(0,0,0,.7)';ctx.fillRect(x,y,bw,40);ctx.fillStyle=Math.sin(g.t*6)>0?'#ff3b30':'#7a1010';ctx.beginPath();ctx.arc(x+22,y+20,7,0,7);ctx.fill();
    ctx.fillStyle='#fff';ctx.font='900 18px system-ui,sans-serif';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText('REPETIÇÃO',x+40,y+21);
    ctx.font='700 15px system-ui,sans-serif';ctx.textAlign='center';ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillText('Toca no ecrã para saltar',cw/2,ch-28);
    ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillRect(0,0,cw,8);ctx.fillRect(0,ch-8,cw,8);
  }
  if(g.msgT>0&&g.msg&&state!=='replay'){const big=g.msg.startsWith('GOLO');const a=Math.min(1,g.msgT*3);ctx.globalAlpha=a;const sz=big?Math.min(cw*.17,130):Math.min(cw*.08,44);const pulse=big?1+Math.sin(g.t*14)*.05:1;
    ctx.save();ctx.translate(cw/2,ch*.38);ctx.scale(pulse,pulse);ctx.font=`900 ${sz}px system-ui,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=sz*.12;ctx.strokeStyle='rgba(0,0,0,.75)';ctx.strokeText(g.msg,0,0);ctx.fillStyle=big?'#ffd23f':'#fff';ctx.fillText(g.msg,0,0);ctx.restore();ctx.globalAlpha=1}
  for(const c of g.confetti){ctx.save();ctx.translate(c.x,c.y);ctx.rotate(c.r);ctx.fillStyle=c.c;ctx.fillRect(-5,-3,10,6);ctx.restore()}
}
function drawRadar(g){
  const L=Math.min(cw,ch)>500?130:96,Sm=L*FH/FW,rw=portrait?Sm:L,rh=portrait?L:Sm;
  const x0=cw/2-rw/2,y0=ch-rh-12;
  const X=(x,y)=>portrait?[x0+y/FH*rw,y0+(1-x/FW)*rh]:[x0+x/FW*rw,y0+y/FH*rh];
  ctx.fillStyle='rgba(0,50,20,.55)';ctx.fillRect(x0,y0,rw,rh);ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=1.5;ctx.strokeRect(x0,y0,rw,rh);
  const[a1,b1]=X(CX,0),[a2,b2]=X(CX,FH);ctx.beginPath();ctx.moveTo(a1,b1);ctx.lineTo(a2,b2);ctx.stroke();
  for(const p of g.players){const[x,y]=X(p.x,p.y);ctx.fillStyle=p===g.ctrl?'#ffd23f':g.shirts[p.team].c1;ctx.beginPath();ctx.arc(x,y,p===g.ctrl?4:3,0,7);ctx.fill();ctx.strokeStyle='#000';ctx.lineWidth=1;ctx.stroke()}
  const[bx,by]=X(g.ball.x,g.ball.y);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(bx,by,2.5,0,7);ctx.fill();
}
function drawJoy(){
  if(!playing())return;
  let ox,oy,kx,ky,a=.9;
  if(input.joy){ox=input.joy.ox;oy=input.joy.oy;kx=input.joy.x;ky=input.joy.y}else{ox=90;oy=ch-100;kx=ox;ky=oy;a=.35}
  ctx.globalAlpha=a;ctx.fillStyle='rgba(255,255,255,.15)';ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(ox,oy,60,0,7);ctx.fill();ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.85)';ctx.beginPath();ctx.arc(kx,ky,28,0,7);ctx.fill();ctx.globalAlpha=1;
}

// ---------- HUD & ecrãs ----------
function updHud(){if(!G)return;$('hs').textContent=G.score[0];$('as').textContent=G.score[1];
  const tot=G.minutes*60,ms=Math.min(5400,Math.floor(Math.max(0,tot-G.time)/tot*5400));$('clock').textContent=G.golden?'OURO':`${Math.floor(ms/60)}:${String(ms%60).padStart(2,'0')}`;$('clock').classList.toggle('gold',G.golden)}
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.add('hidden'));if(id)$(id).classList.remove('hidden');
  $('hud').classList.toggle('hidden',!G||(id&&id!=='sPause'&&id!=='sEnd'&&id!=='sHalf'));$('pauseBtn').classList.toggle('hidden',!!id);$('exitBtn').classList.toggle('hidden',!!id);$('controls').classList.toggle('hidden',!!id);
  $('gl').style.visibility=G?'visible':'hidden'}
function crest(t,size=54){return t.icon?`<div class="crest" style="width:${size}px;height:${size}px;background:${t.c1};border-color:${t.c2};font-size:${size*.48}px">${t.icon}</div>`:`<div class="crestc" style="width:${size}px;height:${Math.round(size*1.2)}px">${emblemSVG(t,size)}</div>`}
function miniCrest(t,size){return t.icon?`<span class="fl" style="font-size:${size*.9}px">${t.icon}</span>`:emblemSVG(t,size)}
function stars(n){return'★'.repeat(n)+'☆'.repeat(5-n)}
let pickStep=0;
function openTeams(m,lg){if(lg){league=lg;TEAMS=lg==='clu'?CLUBS:NATIONS}mode=m;pickStep=0;myTeam=store('golaco_eq_'+league);if(myTeam==null)myTeam=0;if(!(myTeam>=0&&myTeam<TEAMS.length))myTeam=0;oppTeam=(myTeam+1+Math.floor(Math.random()*(TEAMS.length-1)))%TEAMS.length;renderTeams();show('sTeams')}
function renderTeams(){
  $('tTitle').textContent=pickStep===0?(league==='clu'?'Escolhe o teu clube':'Escolhe a tua seleção'):'Escolhe o adversário';
  $('teamGrid').innerHTML=TEAMS.map((t,i)=>{const on=pickStep===0?i===myTeam:i===oppTeam;const off=pickStep===1&&i===myTeam;return`<button class="team ${on?'on':''} ${off?'off':''}" data-t="${i}">${crest(t)}<b>${t.name}</b><div class="stars">Velocidade ${stars(t.vel)}<br>Remate ${stars(t.rem)}</div></button>`}).join('');
  $('setup').style.display=(pickStep===0)?'':'none';
  $('durWrap').style.display=mode==='quick'?'':'none';
  $('diffRow').innerHTML=Object.entries(DIFF).map(([k,d])=>`<button class="chip ${k===diffKey?'on':''}" data-d="${k}">${d.name}</button>`).join('');
  $('durRow').innerHTML=[2,3,5].map(m=>`<button class="chip ${m===durMin?'on':''}" data-m="${m}">${m} min</button>`).join('');
  $('nextBtn').textContent=(mode==='quick'&&pickStep===0)?'Seguinte ➜':(mode==='cup'?'Começar torneio 🏆':'Jogar! ⚽');
}
$('teamGrid').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;const i=+b.dataset.t;if(pickStep===0)myTeam=i;else if(i!==myTeam)oppTeam=i;if(oppTeam===myTeam)oppTeam=(myTeam+1)%TEAMS.length;renderTeams()});
$('diffRow').addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;diffKey=b.dataset.d;store('golaco_dif',diffKey);renderTeams()});
$('durRow').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b)return;durMin=+b.dataset.m;store('golaco_dur',durMin);renderTeams()});
$('nextBtn').addEventListener('click',()=>{audio();store('golaco_eq_'+league,myTeam);
  if(mode==='quick'){if(pickStep===0){pickStep=1;renderTeams();$('sTeams').scrollTop=0;return}startMatch(myTeam,oppTeam)}
  else{const others=TEAMS.map((_,i)=>i).filter(i=>i!==myTeam).sort(()=>Math.random()-.5);cup={opps:others.slice(0,3),round:0,results:[],team:myTeam};renderCup();show('sCup')}
});
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(!b)return;audio();const go=b.dataset.go;
  if(go==='menu'){if(pickStep===1&&!$('sTeams').classList.contains('hidden')&&b.closest('#sTeams')){pickStep=0;renderTeams();return}menu()}
  else if(go==='quick')openTeams('quick',b.dataset.lg);else if(go==='cup')openTeams('cup',b.dataset.lg);else if(go==='help')show('sHelp');else if(go==='pens'){if(window.Penaltis)penChallenge()}
  else if(go==='career'){renderCareer();show('sCareer')}else if(go==='ach'){renderAch();show('sAch')}
  else if(go==='online'){netClose();renderOnline('pick');show('sOnline')}});
function menu(){netClose();G=null;state='menu';crowdLevel(0);const n=store('golaco_trofeus')||0;const nm=Object.keys(store('golaco_conq')||{}).length;$('trophies').textContent=[n?`🏆 Troféus: ${n}`:'',nm?`🏅 Conquistas: ${nm}/${ACH.length}`:''].filter(Boolean).join('  ·  ');$('soundBtn').textContent=soundOn?'🔊 Som: Ligado':'🔇 Som: Desligado';show('sMenu')}
$('soundBtn').addEventListener('click',()=>{soundOn=!soundOn;store('golaco_som',soundOn);if(!soundOn)crowdLevel(0);menu()});
$('fsBtn').addEventListener('click',()=>{const d=document.documentElement;try{if(document.fullscreenElement)document.exitFullscreen();else (d.requestFullscreen||d.webkitRequestFullscreen).call(d)}catch(e){}});
function renderCup(){
  const me=TEAMS[cup.team];$('cupTitle').textContent=league==='clu'?'🏆 Taça dos Clubes':'🏆 Taça das Seleções';
  $('bracket').innerHTML=`<div style="text-align:center;margin-bottom:6px">${crest(me,64)}<div style="font-weight:900;font-size:20px;margin-top:4px">${me.name}</div><div style="opacity:.8">${DIFF[diffKey].name}</div></div>`+
   ROUNDS.map((r,i)=>{const o=TEAMS[cup.opps[i]];const res=cup.results[i];return`<div class="round ${i===cup.round?'cur':''}"><span><small style="opacity:.75">${r}</small><br><span class="mi">${miniCrest(o,22)}</span>${o.name}</span><span class="res">${res?`${res[0]}-${res[1]} ${res[0]>res[1]?'✅':'❌'}`:(i===cup.round?'⚽':'🔒')}</span></div>`}).join('');
  $('cupPlay').textContent=`Jogar ${ROUNDS[cup.round].toLowerCase()} ⚽`;
}
$('cupPlay').addEventListener('click',()=>{audio();startMatch(cup.team,cup.opps[cup.round])});
function penTeam(t,sh){sh=sh||{};return{name:t.name,short:t.short||t.name,c1:sh.c1||t.c1,c2:sh.c2||t.c2,gk:sh.gk||t.gk,crest:miniCrest(t,26)}}
function penChallenge(){const L=CLUBS,me=L.find(t=>/AFS/.test(t.short||t.name))||L[0];let op=L[Math.floor(Math.random()*L.length)];if(op===me)op=L[(L.indexOf(me)+1)%L.length];
  G=null;state='pens';crowdLevel(0);show(null);
  window.Penaltis.start({A:penTeam(me),B:penTeam(op),heroN:19,heroName:'SIMÃO',som:soundOn,say,dif:diffKey==='facil'?0:diffKey==='dificil'?2:1,modo:'treino',sair:()=>menu(),onEnd:r=>{if(r.win===0)unlock('penaltis');const T=store('golaco_tot')||{};T.pen=(T.pen||0)+1;store('golaco_tot',T);menu()}})}
function startMatch(h,a){
  if(!R3ok)return;
  const minutes=mode==='cup'?2:durMin;
  G=newGame(h,a,diffKey,minutes);G.heroes=[SIMAO,null];
  startCommon(GKC);
}
function effortLine(g){const s=g.st,b=[];if(s.shots[0])b.push(s.shots[0]+(s.shots[0]===1?' remate':' remates'));if(s.tackles[0])b.push(s.tackles[0]+(s.tackles[0]===1?' desarme':' desarmes'));if(g.fintas)b.push(g.fintas+(g.fintas===1?' finta':' fintas'));if(s.passOK[0])b.push(s.passOK[0]+(s.passOK[0]===1?' passe certo':' passes certos'));
  return b.length?`💪 O teu esforço: ${b.join(' · ')}. Cada tentativa é treino!`:'💪 Para a próxima, tenta rematar, passar e desarmar mais vezes. É assim que se treina!'}
function startCommon(gk){
  if(store('golaco_persiste')){store('golaco_persiste',false);unlock('persiste')}
  const A=G.teams[0],B=G.teams[1];
  $('hb').innerHTML=miniCrest(A,24);$('ab').innerHTML=miniCrest(B,24);
  $('hn').textContent=A.short;$('an').textContent=B.short;
  R3.setTeams(G.shirts,gk,{heroes:G.heroes,nums:FORM.map(f=>f.n),heroIdx:HERO_I});R3.snapCam();
  updHud();show(null);setupKickoff(G,0);crowdLevel(.06);
  G.introT=3.2;G.msgT=0;state='intro';
  banner(`${miniCrest(A,30)} ${A.name}`,`vs ${miniCrest(B,30)} ${B.name}`,2800);
  const sim=G.heroes[0]&&G.heroes[0].simao;
  say(pick([`Bem-vindos! ${A.name} contra ${B.name}. ${sim?'O Simão, número dezanove, está pronto!':'Vai começar!'}`,`Grande ambiente no estádio! ${A.name} frente a ${B.name}. Vai começar!`]),true);
}
function pause(){if(!G)return;$('restartBtn').style.display=mode==='online'?'none':'';if(mode==='online'){show('sPause');return}G._prev=state;state='paused';show('sPause');crowdLevel(0)}
$('pauseBtn').addEventListener('click',pause);$('exitBtn').addEventListener('click',pause);
$('resumeBtn').addEventListener('click',()=>{if(mode==='online'){show(state==='half'?'sHalf':state==='end'?'sEnd':null);return}state=G._prev||'play';show(null);crowdLevel(.06)});
$('restartBtn').addEventListener('click',()=>{startMatch(G.ti[0],G.ti[1])});
$('quitBtn').addEventListener('click',()=>{cup=null;menu()});
$('halfGo').addEventListener('click',()=>{audio();if(!G||state!=='half')return;if(isGuest()){netSend({t:'go'});$('halfGo').textContent='⏳ À espera do amigo…';return}secondHalf()});
function secondHalf(){show(null);setupKickoff(G,1);if(R3ok)R3.snapCam();crowdLevel(.06)}
function halfTime(g){state='half';sWhistle(true);crowdLevel(.03);g.pad.forEach(q=>{q.charging=false;q.passing=false});halfUI(g)}
function halfUI(g){$('halfGo').textContent='▶ 2.ª parte';
  $('halfScore').innerHTML=`${crest(g.teams[0],48)}<span>${g.score[0]} - ${g.score[1]}</span>${crest(g.teams[1],48)}`;$('halfStats').innerHTML=statsHTML(g);show('sHalf');
  say(pick(['Intervalo! Vamos ver as estatísticas da primeira parte.','Fim da primeira parte! Já a seguir, a segunda.']),true)}
function statsHTML(g){
  const s=g.st,pt=(s.poss[0]+s.poss[1])||1,p0=Math.round(s.poss[0]/pt*100);
  const rows=[['Posse de bola',p0+'%',(100-p0)+'%',p0/100],['Remates',s.shots[0],s.shots[1]],['Remates à baliza',s.onT[0],s.onT[1]],['Passes certos',s.passOK[0],s.passOK[1]],['Desarmes',s.tackles[0],s.tackles[1]]];
  const sc=t=>g.goals.filter(x=>x.team===t).map(x=>`${x.min}' ${esc(x.txt)}`).join(', ');
  const scl=g.goals.length?`<div class="scorers">⚽ ${[sc(0),sc(1)].filter(Boolean).join('  |  ')}</div>`:'';
  return scl+`<div class="stats">${rows.map(r=>{const a=parseFloat(r[1]),c=parseFloat(r[2]),f=r[3]!==undefined?r[3]:(a+c?a/(a+c):.5);return`<div class="srow"><span>${r[1]}</span><div><div class="lb">${r[0]}</div><div class="bar"><i style="width:${Math.round(f*100)}%"></i></div></div><span style="text-align:right">${r[2]}</span></div>`}).join('')}</div>`;
}
function renderAch(){const C=store('golaco_conq')||{},T=store('golaco_tot')||{};
  $('achBox').innerHTML=`<div class="tots"><span>Jogos ${T.jogos||0}</span><span>Vitórias ${T.vit||0}</span><span>⚽ Golos do Simão ${T.golos||0}</span><span>🎯 Assistências ${T.assist||0}</span><span>✨ Fintas ${T.fintas||0}</span><span>🏅 ${ACH.filter(a=>C[a[0]]).length}/${ACH.length}</span></div><div class="achs">${ACH.map(a=>`<div class="ach ${C[a[0]]?'on':'off'}"><div class="ic">${a[1]}</div><b>${a[2]}</b><small>${a[3]}</small></div>`).join('')}</div>`}

// ---------- Carreira do Simão ----------
let career=store('golaco_carreira');
function newSeason(c){const pool=CLUBS.map((_,i)=>i).filter(i=>i!==c.club).sort(()=>Math.random()-.5).slice(0,5);c.teams=[c.club,...pool];c.table={};c.teams.forEach(t=>c.table[t]={j:0,v:0,e:0,d:0,gm:0,gs:0,p:0});
  const T=c.teams.slice(),R=[];for(let r=0;r<5;r++){const m=[];for(let i=0;i<3;i++)m.push([T[i],T[5-i]]);R.push(m);T.splice(1,0,T.pop())}
  c.fix=R;c.round=0;c.sg=0;c.sa=0;c.sj=0;c.endPos=0;c.offers=[]}
function careerStart(){const afs=CLUBS.findIndex(t=>t.short==='AFS');career={club:afs<0?0:afs,season:1,ovr:62,tg:0,ta:0,tj:0,trof:0,hist:[]};newSeason(career);store('golaco_carreira',career)}
function myFix(c){const m=c.fix[c.round].find(f=>f[0]===c.club||f[1]===c.club);return m[0]===c.club?m[1]:m[0]}
function addRes(c,a,b,ga,gb){const A=c.table[a],B=c.table[b];A.j++;B.j++;A.gm+=ga;A.gs+=gb;B.gm+=gb;B.gs+=ga;if(ga>gb){A.v++;A.p+=3;B.d++}else if(ga<gb){B.v++;B.p+=3;A.d++}else{A.e++;B.e++;A.p++;B.p++}}
function simScore(a,b){const f=s=>{let n=0;for(let i=0;i<5;i++)if(Math.random()<.1+s*.022)n++;return n};return[f(CLUBS[a].vel+CLUBS[a].rem),f(CLUBS[b].vel+CLUBS[b].rem)]}
function sortedTable(c){return c.teams.slice().sort((x,y)=>{const A=c.table[x],B=c.table[y];return B.p-A.p||(B.gm-B.gs)-(A.gm-A.gs)||B.gm-A.gm})}
const strength=i=>CLUBS[i].vel+CLUBS[i].rem;
function careerResult(g){const c=career,opp=myFix(c);addRes(c,c.club,opp,g.score[0],g.score[1]);
  c.fix[c.round].forEach(f=>{if(f[0]===c.club||f[1]===c.club)return;const s=simScore(f[0],f[1]);addRes(c,f[0],f[1],s[0],s[1])});
  c.sg+=g.heroG;c.sa+=g.heroA;c.sj++;c.tg+=g.heroG;c.ta+=g.heroA;c.tj++;
  const old=c.ovr;c.ovr=Math.min(99,c.ovr+g.heroG+(g.heroA?1:0)+(g.score[0]>g.score[1]?1:0)+(g.fintas>=3||g.st.tackles[0]>=3||g.st.shots[0]>=4?1:0));
  c.round++;let msg=c.ovr>old?`O treino está a dar resultado: o Simão subiu para ${c.ovr}! 📈`:'Continua a treinar, cada jogo conta!';
  if(c.round>=5){const pos=sortedTable(c).indexOf(c.club)+1;c.endPos=pos;c.hist.push({s:c.season,club:c.club,pos,g:c.sg});
    if(pos===1){c.trof++;unlock('carreira');msg='🏆 CAMPEÕES DA LIGA! '+msg}else msg=`Fim da época: ${pos}.º lugar. `+msg;
    c.offers=CLUBS.map((_,i)=>i).filter(i=>i!==c.club&&strength(i)>=strength(c.club)-1+(pos===1?1:0)).sort(()=>Math.random()-.5).slice(0,2)}
  store('golaco_carreira',c);return msg}
function renderCareer(){
  if(!career||!career.fix)careerStart();const c=career,club=CLUBS[c.club];
  let h=`<div class="pcard"><div class="ovr">${c.ovr}<small>GERAL</small></div><div style="flex:1"><div class="nm">19 SIMÃO</div><div class="st">${club.name} · Época ${c.season}</div><div class="st">Esta época: ⚽ ${c.sg} · 🎯 ${c.sa} · Jogos ${c.sj}</div><div class="st">Carreira: ⚽ ${c.tg} · 🎯 ${c.ta} · 🏆 ${c.trof}</div></div>${crest(club,52)}</div>`;
  h+=`<table class="lg"><tr><th>#</th><th style="text-align:left">Equipa</th><th>J</th><th>V</th><th>E</th><th>D</th><th>DG</th><th>P</th></tr>`+sortedTable(c).map((t,i)=>{const r=c.table[t];return`<tr class="${t===c.club?'me':''}"><td>${i+1}</td><td class="n"><span class="mi">${miniCrest(CLUBS[t],18)}</span>${CLUBS[t].name}</td><td>${r.j}</td><td>${r.v}</td><td>${r.e}</td><td>${r.d}</td><td>${r.gm-r.gs}</td><td><b>${r.p}</b></td></tr>`}).join('')+`</table>`;
  if(c.round<5){const o=myFix(c);h+=`<button class="big" id="carPlay">⚽ Jornada ${c.round+1}/5 · vs ${CLUBS[o].name}</button><div class="sub" style="margin:4px 0">Dificuldade: ${DIFF[diffKey].name} · ${durMin} min (muda em Jogo Rápido)</div>`}
  else{h+=`<p class="sub">${c.endPos===1?'🏆 CAMPEÕES DA LIGA!':`Terminaste em ${c.endPos}.º lugar.`} Onde vai jogar o Simão na próxima época?</p>`+c.offers.map(i=>`<button class="big blue offer" data-offer="${i}"><span class="mi">${miniCrest(CLUBS[i],26)}</span>Proposta: ${CLUBS[i].name}</button>`).join('')+`<button class="big grey" data-offer="${c.club}">Ficar no ${club.name}</button>`}
  h+=`<div class="row"><button class="chip" id="carReset">↺ Nova carreira</button></div>`;
  $('careerBox').innerHTML=h;
}
$('careerBox').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;audio();
  if(t.id==='carPlay'){mode='career';league='clu';TEAMS=CLUBS;startMatch(career.club,myFix(career))}
  else if(t.dataset.offer!==undefined){const i=+t.dataset.offer;if(i!==career.club){career.club=i;unlock('transfer')}career.season++;newSeason(career);store('golaco_carreira',career);renderCareer();$('sCareer').scrollTop=0}
  else if(t.id==='carReset'){if(t.dataset.ok){careerStart();renderCareer()}else{t.dataset.ok=1;t.textContent='Toca outra vez para começar do zero'}}});
function endMatch(g){
  state='end';crowdLevel(.02);const[s0,s1]=g.score;const pw=g.pens?g.penWin:-1;const win=s0>s1||pw===0,draw=s0===s1&&pw<0;
  $('endScore').innerHTML=`${crest(g.teams[0],56)}<span>${s0} - ${s1}${g.pens?`<small style="display:block;font-size:.5em">penáltis ${g.pens[0]}-${g.pens[1]}</small>`:''}</span>${crest(g.teams[1],56)}`;
  let title=win?'Vitória! 🎉':draw?'Empate!':'Derrota...',sub=win?'Lutaste em cada bola, e isso fez a diferença!':draw?'Jogaste com garra! Treina os remates e tenta outra vez.':'Esforçaste-te muito! Cada jogo é treino, e o treino faz-te melhor.';
  let main='Jogar outra vez',act=()=>startMatch(g.ti[0],g.ti[1]);
  const T=store('golaco_tot')||{};T.jogos=(T.jogos||0)+1;T.vit=(T.vit||0)+(win?1:0);T.golos=(T.golos||0)+g.heroG;T.assist=(T.assist||0)+g.heroA;T.fintas=(T.fintas||0)+g.fintas;store('golaco_tot',T);
  if(win){unlock('vit');if(s0-s1>=4)unlock('goleada');if(s1===0)unlock('zero');if(g.dk==='dificil')unlock('dificil');if(g.golden)unlock('ouro');if(g.pens)unlock('penaltis')}
  if(!win)store('golaco_persiste',true);if(T.jogos>=10)unlock('treino');if(T.golos>=25)unlock('g25');if(T.fintas>=10)unlock('finta');
  const rating=Math.min(10,6+g.heroG*1.2+g.heroA*.6+(win?.6:draw?.2:0)+Math.min(.6,g.fintas*.1));if(rating>=7.5)unlock('motm');
  $('endStats').innerHTML=`<div class="motm">⭐ Nota do ${g.heroes&&g.heroes[0]&&!g.heroes[0].simao?'craque':'Simão'}: ${rating.toFixed(1)} · ⚽ ${g.heroG} · 🎯 ${g.heroA}${rating>=7.5?' · HOMEM DO JOGO!':''}</div><div class="motm">${effortLine(g)}</div>`+statsHTML(g);
  if(mode==='online'){unlock('amigo');main='🔁 Revanche';act=()=>netRematch()}
  if(mode==='career'&&career){sub=careerResult(g);main='Continuar ➜';act=()=>{G=null;state='menu';renderCareer();show('sCareer')}}
  if(mode==='cup'&&cup){cup.results[cup.round]=[s0,s1];
    if(win){if(cup.round===2){title='CAMPEÃO! 🏆';sub=`Ganhaste a ${league==='clu'?'Taça dos Clubes':'Taça das Seleções'} com ${g.teams[0].name}!`;store('golaco_trofeus',(store('golaco_trofeus')||0)+1);unlock('campeao');main='Novo torneio';act=()=>openTeams('cup');sCheer();cup=null}
      else{sub=`Passaste aos ${ROUNDS[cup.round+1].toLowerCase()}!`;main='Continuar ➜';cup.round++;act=()=>{renderCup();show('sCup')}}}
    else{title='Eliminado...';sub='Lutaste até ao fim! Treina mais um bocadinho e tenta de novo.';main='Novo torneio';act=()=>openTeams('cup');cup=null}
  }
  if(win)for(let i=0;i<160;i++)g.confetti.push({x:rnd(0,cw),y:rnd(-200,0),vx:rnd(-60,60),vy:rnd(0,200),r:0,vr:rnd(-6,6),l:rnd(2,4),c:['#ffd23f','#fff','#3aa0ff','#ff4d6d'][i%4]});
  for(const p of g.players)p.cel=p.team===0?(win?1:draw?0:3):(win?3:draw?0:1);
  say(win?(cup===null&&mode==='cup'?'Campeão! Todo o treino valeu a pena!':'Vitória! Que esforço de toda a equipa!'):draw?'Empate! Jogaram com muita garra.':'Fim do jogo. Jogaste com garra! Treina e tenta de novo.',true);
  $('endTitle').textContent=title;$('endSub').textContent=sub;$('endMain').textContent=main;$('endMain').onclick=()=>{audio();act()};
  show('sEnd');
}
$('endMenu').addEventListener('click',()=>{cup=null;menu()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode!=='online'&&(state==='play'||state==='kickoff'))pause()});

// ---------- Jogo online com um amigo (ligação direta entre aparelhos, sala privada com código) ----------
const PEER_PFX='sd19fut27-',CODE_CH='ABCDEFGHJKLMNPQRSTUVWXYZ';
let onLg=store('golaco_on_lg')==='sel'?'sel':'clu',onTeam=store('golaco_on_t'),onSimao=store('golaco_on_s')!==false;
const onList=()=>onLg==='clu'?CLUBS:NATIONS;
function teamRef(r){const L=r&&r.lg==='sel'?NATIONS:CLUBS;const i=r&&r.i>=0&&r.i<L.length?r.i|0:0;return L[i]}
const okCol=c=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c);
const heroOf=h=>h&&h.simao?SIMAO:CRAQUE;
// ligação: STUN do Google + TURN gratuito (Open Relay, autenticação estática) para quando os tablets estão em redes diferentes
const SALA_RE=/^[A-HJ-NP-Z]{4}$/;
let invite=(()=>{try{const s=(new URLSearchParams(location.search).get('sala')||'').toUpperCase();return SALA_RE.test(s)?s:''}catch(e){return''}})();
if(invite&&store('golaco_on_s')==null)onSimao=false;
let onRetry=null;
function inviteURL(code){return location.origin+location.pathname+'?sala='+code}
function turnServers(){
  try{if(!(window.crypto&&crypto.subtle&&window.TextEncoder&&window.Promise))return Promise.resolve([]);
    const user=(Math.floor(Date.now()/1000)+86400)+':sd19',enc=new TextEncoder(),h='staticauth.openrelay.metered.ca';
    return crypto.subtle.importKey('raw',enc.encode('openrelayprojectsecret'),{name:'HMAC',hash:'SHA-1'},false,['sign'])
      .then(k=>crypto.subtle.sign('HMAC',k,enc.encode(user)))
      .then(sig=>{let b='';new Uint8Array(sig).forEach(x=>b+=String.fromCharCode(x));
        return[{urls:['turn:'+h+':80','turn:'+h+':80?transport=tcp','turn:'+h+':443','turns:'+h+':443?transport=tcp'],username:user,credential:btoa(b)}]})
      .catch(()=>[])}catch(e){return Promise.resolve([])}}
function peerOpts(ice){const config={iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}].concat(ice||[])};
  const q=new URLSearchParams(location.search).get('peer');if(q){const a=q.split(':');return{host:a[0],port:+a[1]||9000,path:'/',secure:false,debug:0,config}}return{debug:0,config}}
function loadPeer(cb,fail){if(window.Peer)return cb();const urls=['https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js','https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js'];let i=0;
  (function next(){if(i>=urls.length)return fail();const s=document.createElement('script');s.src=urls[i++];s.onload=()=>window.Peer?cb():next();s.onerror=next;document.head.appendChild(s)})()}
let peerIce=null;
function getPeer(cb,fail){loadPeer(()=>{if(peerIce)return cb(peerIce);let done=false;const go=ice=>{if(done)return;done=true;peerIce=ice;cb(ice)};
  turnServers().then(go,()=>go([]));setTimeout(()=>go([]),2500)},fail)}
function loadQR(cb){if(window.qrcode)return cb();const urls=['https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js','https://unpkg.com/qrcode-generator@1.4.4/qrcode.js'];let i=0;
  (function next(){if(i>=urls.length)return;const s=document.createElement('script');s.src=urls[i++];s.onload=()=>window.qrcode?cb():next();s.onerror=next;document.head.appendChild(s)})()}
function drawQR(code){loadQR(()=>{const el=$('onQR');if(!el||el.dataset.c===code)return;try{const q=qrcode(0,'M');q.addData(inviteURL(code));q.make();el.innerHTML=q.createSvgTag({cellSize:4,margin:2,scalable:true});el.dataset.c=code;el.classList.add('on')}catch(e){}})}
function flash(msg){toastQ.push(msg);nextToast()}
function copyText(s,msg){const ok=()=>flash(msg||'✅ Link copiado! Cola-o no WhatsApp ou numa mensagem.');
  const old=()=>{const t=document.createElement('textarea');t.value=s;t.setAttribute('readonly','');t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();try{t.setSelectionRange(0,s.length)}catch(e){}let r=false;try{r=document.execCommand('copy')}catch(e){}t.remove();if(r)ok();else flash('Link: '+s)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(ok,old);else old()}
function inviteText(code){return'⚽ Anda jogar futebol comigo! Abre este link no tablet e carrega em "Entrar no jogo" (sala '+code+'):'}
function shareInvite(code){const url=inviteURL(code),text=inviteText(code);
  if(navigator.share){navigator.share({title:'Jogo de futebol online',text,url}).catch(()=>{});return}
  copyText(text+' '+url)}
function saveCode(c){store('golaco_on_code',{c,t:Date.now()})}
function savedCode(){const s=store('golaco_on_code');return s&&SALA_RE.test(s.c)&&Date.now()-s.t<6*3600e3?s.c:''}
function newCode(){return Array.from({length:4},()=>CODE_CH[Math.random()*CODE_CH.length|0]).join('')}
function teamPicker(){
  if(!(Number.isInteger(onTeam)&&onTeam>=0&&onTeam<onList().length))onTeam=onLg==='clu'?Math.max(0,CLUBS.findIndex(t=>t.short==='AFS')):0;
  return`<div class="row"><button class="chip ${onLg==='clu'?'on':''}" data-olg="clu">Clubes</button><button class="chip ${onLg==='sel'?'on':''}" data-olg="sel">Seleções</button></div>
    <div class="label" style="text-align:center">A tua equipa</div>
    <div class="teams onteams">${onList().map((t,i)=>`<button class="team ${i===onTeam?'on':''}" data-ot="${i}">${crest(t,40)}<b>${t.name}</b></button>`).join('')}</div>
    <div class="row"><button class="chip ${onSimao?'on':''}" id="onSim">⭐ Neste tablet joga o Simão</button></div>`}
let onPhase='pick',onInfo='';
function renderOnline(phase,info){
  onPhase=phase;onInfo=info;let h='';
  if(phase==='pick'){
    h=`<div class="onsteps"><span>1️⃣ Escolhe a equipa</span><span>2️⃣ Cria a sala</span><span>3️⃣ Envia o convite</span></div>`+teamPicker()+
    `<button class="big" id="onHost">📡 Criar sala e convidar</button><button class="big blue" id="onJoin">🔑 Tenho um código</button>`;
  }else if(phase==='invite'){
    h=`<div class="oninv">🎉 Foste convidado para um jogo!<small>Sala <b>${esc(info)}</b> · cada um joga no seu tablet</small></div>`+teamPicker()+
    `<button class="big" id="onInvGo">⚽ Entrar no jogo</button><button class="big grey" id="onInvNo">Agora não</button>`;
  }else if(phase==='host'){
    h=`<div class="onhost"><div class="onqr" id="onQR"></div><div class="oncode"><p class="sub">Código da sala</p><div class="code">${esc(info)}</div><p class="sub" id="onStat">⏳ À espera do amigo…</p></div></div>
    <button class="big" id="onShare">📤 Enviar convite</button>
    <div class="row"><button class="chip" id="onCopy">📋 Copiar link</button>${navigator.share?'':'<button class="chip" id="onWa">💬 WhatsApp</button>'}</div>
    <p class="sub onhint">Envia o link aos pais do teu amigo. Quando ele abrir o link e carregar em <b>Entrar no jogo</b>, o jogo começa sozinho. Se estiverem juntos, o amigo pode apontar a câmara ao código QR.</p>
    <button class="big grey" id="onCancel">Cancelar</button>`;
  }else if(phase==='join'){
    h=`<p class="sub">Escreve o código da sala do teu amigo:</p><input id="onCode" maxlength="4" autocomplete="off" autocorrect="off" autocapitalize="characters" spellcheck="false" placeholder="????"><button class="big" id="onGo">Entrar ➜</button><button class="big grey" id="onCancel">Voltar</button>`;
  }else if(phase==='wait'){
    h=`<p class="sub">⏳ ${esc(info)}</p><div class="onspin"></div><button class="big grey" id="onCancel">Cancelar</button>`;
  }else{
    h=`<p class="sub">😕 ${esc(info)}</p>${onRetry?'<button class="big" id="onRetry">↻ Tentar outra vez</button>':''}<button class="big ${onRetry?'grey':''}" id="onCancel">${onRetry?'Voltar':'OK'}</button>`;
  }
  $('onBox').innerHTML=h;
  if(phase==='host')drawQR(info);
  if(phase==='join'){const c=$('onCode');setTimeout(()=>{try{c.focus()}catch(e){}},50);c.addEventListener('input',()=>{c.value=c.value.toUpperCase().replace(/[^A-Z]/g,'').slice(0,4)});c.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')$('onGo').click()});c.addEventListener('keyup',e=>e.stopPropagation())}
}
function hostStat(t){const s=$('onStat');if(s)s.textContent=t}
$('onBox').addEventListener('click',e=>{const t=e.target.closest('button');if(!t)return;audio();
  if(t.dataset.olg){onLg=t.dataset.olg;onTeam=-1;store('golaco_on_lg',onLg);renderOnline(onPhase,onInfo)}
  else if(t.dataset.ot!==undefined){onTeam=+t.dataset.ot;store('golaco_on_t',onTeam);renderOnline(onPhase,onInfo)}
  else if(t.id==='onSim'){onSimao=!onSimao;store('golaco_on_s',onSimao);renderOnline(onPhase,onInfo)}
  else if(t.id==='onHost')netHost();
  else if(t.id==='onJoin')renderOnline('join');
  else if(t.id==='onGo'){const c=$('onCode').value.toUpperCase();if(SALA_RE.test(c))netJoin(c,true);else flash('O código tem 4 letras.')}
  else if(t.id==='onInvGo')netJoin(onInfo);
  else if(t.id==='onInvNo'){invite='';menu()}
  else if(t.id==='onShare'&&net)shareInvite(net.code);
  else if(t.id==='onCopy'&&net)copyText(inviteURL(net.code));
  else if(t.id==='onWa'&&net){const u='https://wa.me/?text='+encodeURIComponent(inviteText(net.code)+' '+inviteURL(net.code));window.open(u,'_blank')}
  else if(t.id==='onRetry'&&onRetry){const f=onRetry;onRetry=null;f()}
  else if(t.id==='onCancel'){onRetry=null;netClose();renderOnline('pick')}});
function netClose(){const n=net;net=null;if(!n)return;n.closed=true;try{n.conn&&n.conn.close()}catch(e){}try{n.peer&&n.peer.destroy()}catch(e){}clearTimeout(n.to);clearTimeout(n.rt)}
function netSend(o){if(net&&net.conn&&net.conn.open){try{net.conn.send(o)}catch(e){}}}
const NETMSG=t=>t==='peer-unavailable'?'Não encontrei essa sala. Confirma o código, e se o teu amigo ainda tem o jogo aberto na sala.':(t==='network'||t==='server-error'||t==='socket-error'||t==='socket-closed')?'Sem ligação à internet. Confirma o Wi-Fi e tenta outra vez.':t==='browser-incompatible'?'Este aparelho não suporta jogo online.':t==='timeout'?'Não consegui ligar os dois tablets. Tentem outra vez; se não der, liguem os dois ao mesmo Wi-Fi.':'Não foi possível ligar. Tenta outra vez.';
function netErr(e,my,retry){if(net!==my)return;const t=e&&e.type;netClose();onRetry=retry||null;
  renderOnline('err',NETMSG(t));
  if(!$('sOnline').classList.contains('hidden'))return;G=null;state='menu';show('sOnline')}
function netLost(my){if(!net||net!==my)return;const wasGame=!!G&&mode==='online';const code=my.code,role=my.role;netClose();
  onRetry=role==='guest'?()=>netJoin(code):()=>netHost(code);
  renderOnline('err',wasGame?'O jogo terminou: o teu amigo saiu ou a ligação caiu.':'A ligação terminou. Tenta outra vez.');
  if(wasGame){G=null;state='menu';crowdLevel(0)}show('sOnline')}
function bindConn(c,my){c.on('open',()=>{if(net!==my||my.conn!==c)return;clearTimeout(my.to);if(my.role==='guest')c.send({t:'hi',v:1,lg:my.me.lg,i:my.me.i,h:{simao:my.hero.simao}})});
  c.on('data',d=>{if(net===my&&my.conn===c)onNet(d)});c.on('close',()=>{if(my.conn===c)netLost(my)});c.on('error',()=>{if(my.conn===c)netLost(my)})}
// o anfitrião mantém o mesmo código mesmo que o tablet vá para o WhatsApp e volte (religa sozinho)
function netHost(keep,tries){netClose();renderOnline('wait','A criar a sala…');
  getPeer(ice=>{const code=keep||savedCode()||newCode();let peer;
    try{peer=new Peer(PEER_PFX+code,peerOpts(ice))}catch(e){return renderOnline('err','Este aparelho não suporta jogo online.')}
    const my=net={role:'host',peer,code,live:false,rin:{pc:0,sc:0,sk:0,J:{x:0,y:0,m:0}},rq:null,me:{lg:onLg,i:onTeam},hero:onSimao?SIMAO:CRAQUE,tx:0};
    peer.on('open',()=>{if(net!==my)return;saveCode(code);if(onPhase==='host'&&onInfo===code)hostStat('⏳ À espera do amigo…');else if(!my.conn)renderOnline('host',code)});
    peer.on('connection',c=>{if(net!==my||(my.conn&&my.conn.open)){try{c.close()}catch(e){}return}my.conn=c;hostStat('🤝 O amigo chegou! A ligar…');bindConn(c,my);
      clearTimeout(my.to);my.to=setTimeout(()=>{if(net===my&&!my.live&&my.conn===c){my.conn=null;try{c.close()}catch(e){}hostStat('⏳ À espera do amigo… (a ligação falhou, ele pode tentar outra vez)')}},25000)});
    peer.on('disconnected',()=>{if(net!==my||my.closed)return;hostStat('📶 A religar…');clearTimeout(my.rt);my.rt=setTimeout(()=>{if(net===my&&peer.disconnected&&!peer.destroyed){try{peer.reconnect()}catch(e){}}},1200)});
    peer.on('error',e=>{if(net!==my)return;const t=e&&e.type;
      if(t==='unavailable-id'&&!my.live){const n=(tries|0)+1;if(n<=4){hostStat('📶 A abrir a sala…');setTimeout(()=>{if(net===my)netHost(code,n)},2500)}else{store('golaco_on_code',null);netHost('',0)}return}
      if(t==='peer-unavailable')return;
      if((t==='network'||t==='server-error'||t==='socket-error'||t==='socket-closed')&&!my.live){hostStat('📶 Sem rede… a tentar outra vez');clearTimeout(my.rt);
        my.rt=setTimeout(()=>{if(net!==my)return;if(peer.destroyed)netHost(code,tries);else if(peer.disconnected){try{peer.reconnect()}catch(x){netHost(code,tries)}}},3000);return}
      netErr(e,my,()=>netHost(code))});
  },()=>{onRetry=()=>netHost(keep);renderOnline('err','Sem ligação à internet. Confirma o Wi-Fi e tenta outra vez.')})}
function netJoin(code,typed){netClose();renderOnline('wait','A ligar à sala '+code+'…');
  getPeer(ice=>{let peer;try{peer=new Peer(peerOpts(ice))}catch(e){return renderOnline('err','Este aparelho não suporta jogo online.')}
    const my=net={role:'guest',peer,code,live:false,pc:0,sc:0,sk:0,itx:0,me:{lg:onLg,i:onTeam},hero:onSimao?SIMAO:CRAQUE,last:null,miss:0};
    const dial=()=>{if(net!==my||my.live)return;const c=peer.connect(PEER_PFX+code,{reliable:true,serialization:'json'});my.conn=c;bindConn(c,my)};
    peer.on('open',()=>{if(net===my)dial()});
    peer.on('disconnected',()=>{if(net===my&&!my.closed&&!peer.destroyed)setTimeout(()=>{if(net===my&&peer.disconnected){try{peer.reconnect()}catch(e){}}},1200)});
    peer.on('error',e=>{if(net!==my)return;const t=e&&e.type;
      // a sala ainda não existe (o amigo pode estar a enviar o convite noutra app): espera um bocadinho e tenta de novo
      if(t==='peer-unavailable'&&!my.live&&++my.miss<=(typed?2:10)){renderOnline('wait','À espera que o amigo abra a sala '+code+'…');my.conn=null;clearTimeout(my.rt);my.rt=setTimeout(dial,4000);armTO();return}
      netErr(e,my,()=>netJoin(code,typed))});
    const armTO=()=>{clearTimeout(my.to);my.to=setTimeout(()=>{if(net===my&&!my.live)netErr({type:my.miss>(typed?2:10)?'peer-unavailable':'timeout'},my,()=>netJoin(code,typed))},30000)};armTO();
  },()=>{onRetry=()=>netJoin(code);renderOnline('err','Sem ligação à internet. Confirma o Wi-Fi e tenta outra vez.')})}
// ao voltar ao jogo (ex.: depois de enviar o convite no WhatsApp) religa ao servidor se a ligação caiu
document.addEventListener('visibilitychange',()=>{if(document.hidden||!net||!net.peer)return;const p=net.peer;if(p.disconnected&&!p.destroyed){try{p.reconnect()}catch(e){}}});
function onNet(d){if(!d||typeof d!=='object')return;
  if(net.role==='host'){
    if(d.t==='hi'&&!net.live){net.them={lg:d.lg==='sel'?'sel':'clu',i:d.i|0};net.themHero=heroOf(d.h);net.live=true;hostStart()}
    else if(d.t==='i')net.rq=d;
    else if(d.t==='go'){if(G&&state==='half')secondHalf()}
    else if(d.t==='skip')skipReplay();
    else if(d.t==='re'){if(G&&state==='end')hostStart()}
  }else{
    if(d.t==='start'){net.live=true;clearTimeout(net.to);guestStart(d)}
    else if(d.t==='s'&&Array.isArray(d.p)&&d.p.length===NP*2)net.last=d;
  }}
function hostStart(){if(!net||!R3ok)return;mode='online';
  G=newGame(teamRef(net.me),teamRef(net.them),'normal',durMin);G.heroes=[net.hero,net.themHero];
  startCommon(GKC);
  netSend({t:'start',me:net.me,them:net.them,shirts:G.shirts,gk:GKC,min:G.minutes,heroes:G.heroes.map(h=>({simao:h.simao}))});
}
function guestStart(m){if(!R3ok)return;mode='online';
  G=newGame(teamRef(m.them),teamRef(m.me),'normal',+m.min||2);
  const sh=s=>({c1:okCol(s&&s.c1)?s.c1:'#ffffff',c2:okCol(s&&s.c2)?s.c2:'#111111',shorts:okCol(s&&s.shorts)?s.shorts:undefined,gk:okCol(s&&s.gk)?s.gk:undefined});
  G.shirts=[sh(m.shirts&&m.shirts[1]),sh(m.shirts&&m.shirts[0])];
  const hs=Array.isArray(m.heroes)?m.heroes:[];G.heroes=[heroOf(hs[1]),heroOf(hs[0])];
  net.last=null;net.ps='intro';net.kc=0;net.lastMsg='';net.lastCm='';net.hudT=0;
  startCommon([GKC[1],GKC[0]]);
}
// anfitrião: comandos do amigo -> entradas da equipa 2 (o campo do amigo está rodado 180°)
function netIn(){const R=net.rin,q=net.rq;if(!q)return R;const now=performance.now();
  if((q.pc|0)>R.pc){R.pc=q.pc|0;R.passPressed=true;R.pHeld=true;R.pT0=now}
  if(R.pHeld&&!q.pa){R.pHeld=false;R.passRel=true;R.passDur=typeof q.pd==='number'?q.pd:(now-R.pT0)/1000}
  if((q.sc|0)>R.sc){R.sc=q.sc|0;R.shootDown=true;R.sHeld=true}
  if(R.sHeld&&!q.sh){R.sHeld=false;R.shootReleased=true}
  if((q.sk|0)>R.sk){R.sk=q.sk|0;R.skillPressed=true}
  const m=Math.min(1,Math.max(0,+q.m||0));R.J=m?{x:-(+q.x||0),y:-(+q.y||0),m}:{x:0,y:0,m:0};
  return R}
const r1=v=>Math.round(v*10)/10,r2=v=>Math.round(v*100)/100;
function hostSend(g,snap,camMode,opts){const n=performance.now();if(n-net.tx<28)return;net.tx=n;
  const p1=g.pad[1],m={t:'s',st:state,cm:camMode,
    p:snap.p.map(q=>[r1(q.x),r1(q.y),r2(q.fx),r2(q.fy),Math.round(q.v),r2(q.ph),r2(q.k),q.tk,q.dv,r2(q.dt),q.c,q.st,r2(q.sk)]),
    b:[r1(snap.b.x),r1(snap.b.y),r1(snap.b.h)],sc:g.score,tm:r1(g.time),gt:g.scoreTeam,
    c:[g.players.indexOf(g.pad[0].ctrl),g.players.indexOf(p1.ctrl)],pw:p1.charging?r2(p1.power):-1,pa:p1.passing?1:0,
    ow:g.ball.owner?g.players.indexOf(g.ball.owner):-1,msg:g.msgT>0?g.msg:'',mt:r2(Math.max(0,g.msgT)),
    fo:opts.focus,gx:opts.goalX,it:opts.intro||0,tt:r2(g.t),kc:g.kc};
  if(state==='half'||state==='end')m.x={st:g.st,goals:g.goals,h:[g.heroG,g.heroA,g.fintas,g.heroG2,g.heroA2,g.fintas2]};
  netSend(m)}
function applyX(g,x){if(!x)return;const sw=a=>Array.isArray(a)?[+a[1]||0,+a[0]||0]:[0,0];const st={};['poss','shots','onT','passOK','tackles'].forEach(k=>st[k]=sw(x.st&&x.st[k]));g.st=st;
  g.goals=(Array.isArray(x.goals)?x.goals:[]).map(o=>({team:o.team===0?1:0,min:+o.min||0,txt:String(o.txt||'').slice(0,30)}));const h=Array.isArray(x.h)?x.h:[];g.heroG=+h[3]||0;g.heroA=+h[4]||0;g.fintas=+h[5]||0}
// convidado: mostra o que o anfitrião envia, rodado para o seu lado, e envia os comandos
function guestFrame(g,dt){
  g.t+=dt;
  if(input.passPressed){input.passPressed=false;net.pc++}
  if(input.shootDown){input.shootDown=false;net.sc++}
  if(input.skillPressed){input.skillPressed=false;net.sk++}
  input.passRel=false;input.shootReleased=false;
  const n=performance.now();
  if(n-net.itx>=30){net.itx=n;const J=joyWorld();netSend({t:'i',x:r2(J.x),y:r2(J.y),m:r2(J.m),pa:input.passHeld?1:0,pd:r2(input.passDur||0),sh:input.shoot?1:0,pc:net.pc,sc:net.sc,sk:net.sk})}
  g.confetti=g.confetti.filter(c=>{c.x+=c.vx*dt;c.y+=c.vy*dt;c.vy+=300*dt;c.r+=c.vr*dt;c.l-=dt;return c.l>0});
  const m=net.last;
  if(!m){R3.render(snapshot(g),'intro',dt,{t:g.t,ctrl:-1,intro:Math.max(.001,(g.introT=Math.max(0,(g.introT||0)-dt))/3.2)});return}
  const M=i=>(typeof i==='number'&&i>=0&&i<NP*2)?(i+NP)%(NP*2):-1;
  const P=[];for(let i=0;i<NP*2;i++){const q=m.p[(i+NP)%(NP*2)];P.push({x:FW-q[0],y:FH-q[1],fx:-q[2],fy:-q[3],v:q[4],ph:q[5],k:q[6],tk:q[7],dv:q[8],dt:q[9],c:q[10],st:q[11],sk:q[12]})}
  g.players.forEach((p,i)=>{p.x=P[i].x;p.y=P[i].y;p.fx=P[i].fx;p.fy=P[i].fy});
  const B={x:FW-m.b[0],y:FH-m.b[1],h:m.b[2]};g.ball.x=B.x;g.ball.y=B.y;g.ball.h=B.h;
  g.score=[+m.sc[1]||0,+m.sc[0]||0];g.time=+m.tm||0;
  g.ctrl=g.players[M(m.c&&m.c[1])]||null;g.charging=m.pw>=0;g.power=Math.max(0,+m.pw||0);g.passing=!!m.pa;
  const own=M(m.ow),att=own>=0&&own<NP;$('controls').classList.toggle('defend',!att);if(att!==g.lblAtt){g.lblAtt=att;$('lSkill').textContent=att?'FINTA':'PRESSÃO'}
  let msg=m.msg==='GOLO!!!'?'Golo deles...':m.msg==='Golo deles...'?'GOLO!!!':m.msg==='Pressão!'?'':String(m.msg||'');
  if(msg&&msg!==net.lastMsg)showMsg(g,msg,+m.mt||1);else if(msg){g.msg=msg;g.msgT=+m.mt||0}else g.msgT=0;net.lastMsg=msg;
  if((m.kc|0)>net.kc){if(net.kc)sKick(.45);net.kc=m.kc|0}
  const ps=net.ps,ns=['intro','kickoff','play','goal','replay','half','end','set'].includes(m.st)?m.st:'play';
  if(ns!==ps){net.ps=ns;
    if(ps==='half'||ps==='end')show(null);
    if(ns==='play'&&ps==='kickoff')sWhistle();
    if(ns==='goal'){const team=m.gt===0?1:0,mine=team===0,tm=g.teams[team];updHud();
      banner('⚽ GOLO!',`${miniCrest(tm,30)} ${esc(tm.short)} <b style="margin-left:8px">${g.score[0]} - ${g.score[1]}</b>`,3200);
      say(mine?pick(['Goooolo! Grande golo!','Goooolo! Que golaço!','Goooolo! Que jogada!']):pick(['Golo do teu amigo... vamos dar a volta!','Marcaram eles... Ainda há tempo!']),true);
      sWhistle();if(mine){sCheer();for(let i=0;i<140;i++)g.confetti.push({x:cw/2+rnd(-40,40),y:ch*.4,vx:rnd(-420,420),vy:rnd(-650,-150),r:rnd(0,6),vr:rnd(-8,8),l:rnd(1.6,3),c:['#ffd23f','#fff',g.shirts[0].c1,g.shirts[0].c2,'#ff4d6d'][i%5]})}else sOoh()}
    if(ns==='half'){state='half';applyX(g,m.x);sWhistle(true);crowdLevel(.03);halfUI(g)}
    if(ns==='end'){applyX(g,m.x);if(g.heroG)unlock('golo1');if(g.heroG>=3)unlock('hat');sWhistle(true);endMatch(g)}
  }
  state=ns;
  net.hudT-=dt;if(net.hudT<=0){net.hudT=.2;updHud();if(state==='play'){const dg=Math.min(Math.abs(g.ball.x),Math.abs(FW-g.ball.x));crowdLevel(.05+Math.max(0,(260-dg)/260)*.13)}}
  const cm=['play','goal','replay','intro'].includes(m.cm)?m.cm:'play';
  const opts={t:+m.tt||g.t,ctrl:M(m.c&&m.c[1]),hype:cm==='replay',focus:M(m.fo),goalX:-(+m.gx||0),snap:cm==='replay'&&net.lastCm!=='replay',intro:+m.it||0};
  net.lastCm=cm;
  R3.render({p:P,b:B},cm,dt,opts);
}
function netRematch(){if(!net||!net.live)return menu();if(net.role==='host')hostStart();else{netSend({t:'re'});$('endMain').textContent='⏳ À espera do amigo…'}}

// ---------- Ciclo ----------
let last=performance.now(),hudT=0;const perf={t:0,n:0,done:false};
function loop(now){
  const rdt=(now-last)/1000,dt=Math.min(.05,rdt);last=now;
  if(state==='pens'){requestAnimationFrame(loop);return}
  if(G&&state==='play'&&!perf.done){perf.t+=rdt;perf.n++;if(perf.t>3){perf.done=true;if(perf.n/perf.t<32&&R3ok)R3.setLow()}}
  const g=G;
  if(g&&R3ok&&isGuest())guestFrame(g,dt);
  else if(g&&R3ok){
    let snap,camMode='play',opts={t:g.t,ctrl:g.players.indexOf(g.ctrl),hype:false,focus:-1,goalX:0};
    if(state==='play'||state==='kickoff'||state==='goal'||state==='set'){update(g,dt);hudT-=dt;if(hudT<=0){hudT=.2;updHud();if(state==='play'){const dg=Math.min(Math.abs(g.ball.x),Math.abs(FW-g.ball.x));crowdLevel(.05+Math.max(0,(260-dg)/260)*.13)}}}
    else if(state==='replay')updateReplay(g,dt);
    else if(state==='intro'){g.t+=dt;g.introT-=dt;if(g.introT<=0){state='kickoff';g.kickT=1.1;showMsg(g,'Apita!',1);if(R3ok)R3.snapCam()}}
    else if(state==='end'){g.t+=dt;g.confetti=g.confetti.filter(c=>{c.x+=c.vx*dt;c.y+=c.vy*dt;c.vy+=200*dt;c.r+=c.vr*dt;c.l-=dt;return c.l>0})}
    if(G===g){
      if(state==='replay'&&g.rec.length){snap=g.rec[g.repI];camMode='replay';opts.goalX=g.scoreTeam===0?1:-1;opts.snap=g.repSnap;g.repSnap=false;opts.hype=true}
      else{snap=snapshot(g);if(state==='goal'){camMode='goal';opts.focus=g.players.indexOf(g.scorer);opts.hype=g.scoreTeam===0}}
      if(state==='intro'){camMode='intro';opts.intro=Math.max(0.001,g.introT/3.2)}
      opts.t=g.t;R3.render(snap,camMode,dt,opts);
      if(net&&net.live&&net.role==='host')hostSend(g,snap,camMode,opts);
    }
  }
  drawUI(G);
  requestAnimationFrame(loop);
}
menu();if(invite){renderOnline('invite',invite);show('sOnline')}requestAnimationFrame(loop);
window.__jogo={get G(){return G},get state(){return state},get net(){return net},step(n){for(let i=0;i<n&&G;i++){if(state==='play'||state==='kickoff'||state==='set')update(G,1/30);else break}}};
})();
