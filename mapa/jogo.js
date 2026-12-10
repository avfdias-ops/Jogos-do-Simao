/* Mapa do Mundo da Bola — jogo educativo (pt-PT) */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const baralha=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const espera=ms=>new Promise(r=>setTimeout(r,ms));
const SVGNS='http://www.w3.org/2000/svg';
const el=(tag,attrs,pai)=>{const e=document.createElementNS(SVGNS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(pai)pai.appendChild(e);return e;};

/* ---------- dados ---------- */
const CONT={EU:{n:'Europa',cor:'#2f80ed',taca:'Taça da Europa'},AF:{n:'África',cor:'#f2994a',taca:'Taça de África'},SA:{n:'América do Sul',cor:'#27ae60',taca:'Taça da América do Sul'},NA:{n:'América do Norte e Central',cor:'#eb5757',taca:'Taça das Américas do Norte e Central'},AS:{n:'Ásia',cor:'#d4a017',taca:'Taça da Ásia'},OC:{n:'Oceânia',cor:'#9b51e0',taca:'Taça da Oceânia'}};
const ORDEM=['EU','AF','SA','NA','AS','OC'];
const P=PAISES_RAW.map((r,i)=>({c:r[0],nome:r[2],cap:r[3],cont:r[4],tier:r[5],c1:r[6],c2:r[7],cur:r[8],num:i+1}));
const PC={};P.forEach(p=>PC[p.c]=p);
const FLAG={};let baseFlag=CDN.bandeiras[0];const poeFlags=()=>P.forEach(p=>FLAG[p.c]=baseFlag+p.c+'.svg');poeFlags();
document.addEventListener('error',e=>{const t=e.target;if(t&&t.tagName==='IMG'&&t.src.startsWith(CDN.bandeiras[0]))t.src=t.src.replace(CDN.bandeiras[0],CDN.bandeiras[1]);},true);
const imgFlag=c=>`<img src="${FLAG[c]}" alt="bandeira" draggable="false">`;
// artigos para frases naturais
const ART={'Portugal':'','Espanha':'a ','França':'a ','Alemanha':'a ','Itália':'a ','Inglaterra':'a ','Países Baixos':'os ','Bélgica':'a ','Croácia':'a ','Suíça':'a ','Dinamarca':'a ','Polónia':'a ','Suécia':'a ','Noruega':'a ','Áustria':'a ','Grécia':'a ','Turquia':'a ','Sérvia':'a ','Ucrânia':'a ','Irlanda':'a ','Chéquia':'a ','Brasil':'o ','Argentina':'a ','Uruguai':'o ','Colômbia':'a ','Chile':'o ','Peru':'o ','Equador':'o ','Paraguai':'o ','Estados Unidos':'os ','México':'o ','Canadá':'o ','Costa Rica':'a ','Jamaica':'a ','Panamá':'o ','Marrocos':'','Senegal':'o ','Egito':'o ','Nigéria':'a ','Gana':'o ','Camarões':'os ','Costa do Marfim':'a ','Argélia':'a ','Tunísia':'a ','África do Sul':'a ','Angola':'','Moçambique':'','Cabo Verde':'','Japão':'o ','Coreia do Sul':'a ','Arábia Saudita':'a ','Irão':'o ','Catar':'o ','China':'a ','Índia':'a ','Austrália':'a ','Nova Zelândia':'a '};
const DE={'':'de ','a ':'da ','o ':'do ','os ':'dos ','as ':'das '};
const de=n=>DE[ART[n]??'']+n;      // "de Portugal", "do Brasil"
const comArt=n=>(ART[n]??'')+n;  // "o Brasil"
const Cap=s=>s.charAt(0).toUpperCase()+s.slice(1);

/* ---------- estado guardado ---------- */
const CHAVE='mapa_bola_v1';
let S={nivel:1,som:true,cromos:{},volta:null,tacas:{},voltas:0,recPen:0,recOnde:0};
try{Object.assign(S,JSON.parse(localStorage.getItem(CHAVE)||'{}'));}catch(e){}
const guarda=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(S));}catch(e){}};
const pool=()=>P.filter(p=>p.tier<=S.nivel);
const nOp=()=>S.nivel===1?3:4;
const totalEstrelas=()=>Object.values(S.cromos).reduce((a,b)=>a+b,0);
const tipoCromo=e=>e>=3?'ouro':e>=2?'prata':'bronze';
const nomeTipo={ouro:'🥇 Cromo de OURO!',prata:'🥈 Cromo de prata',bronze:'🥉 Cromo de bronze'};

/* ---------- som (WebAudio, sem ficheiros) ---------- */
let AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC;}
function tom(f,d,tipo='sine',vol=.2,quando=0,fim){const a=ac();if(!a||!S.som)return;const t=a.currentTime+quando;const o=a.createOscillator(),g=a.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(fim)o.frequency.exponentialRampToValueAtTime(fim,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05);}
function ruido(d,vol=.25,freq=1200,quando=0){const a=ac();if(!a||!S.som)return;const n=a.sampleRate*d,b=a.createBuffer(1,n,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(Math.random()*2-1);const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=freq;f.Q.value=.6;const g=a.createGain();const t=a.currentTime+quando;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+d*.2);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(f).connect(g).connect(a.destination);s.start(t);}
const SOM={
  certo(){tom(660,.12,'triangle',.25);tom(880,.12,'triangle',.25,.1);tom(1320,.25,'triangle',.22,.2);},
  errado(){tom(220,.25,'square',.12);tom(165,.35,'square',.12,.18);},
  clique(){tom(900,.05,'triangle',.12);},
  voo(){tom(300,.9,'sine',.12,0,900);ruido(.9,.08,800);},
  apito(){const a=ac();if(!a||!S.som)return;const t=a.currentTime;const o=a.createOscillator(),l=a.createOscillator(),lg=a.createGain(),g=a.createGain();o.type='square';o.frequency.value=2600;l.frequency.value=28;lg.gain.value=180;l.connect(lg).connect(o.frequency);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.08,t+.02);g.gain.setValueAtTime(.08,t+.35);g.gain.linearRampToValueAtTime(0,t+.45);o.connect(g).connect(a.destination);o.start(t);l.start(t);o.stop(t+.5);l.stop(t+.5);},
  chuto(){ruido(.12,.4,300);tom(120,.15,'sine',.3,0,60);},
  golo(){ruido(2.2,.3,900);ruido(2.2,.18,2400,.1);[523,659,784,1047].forEach((f,i)=>tom(f,.3,'triangle',.18,i*.12));},
  defesa(){ruido(.8,.2,500);tom(300,.4,'sawtooth',.08,0,120);},
  cromo(){[784,988,1175,1568].forEach((f,i)=>tom(f,.35,'triangle',.18,i*.09));tom(2093,.6,'sine',.12,.4);},
  taca(){[523,659,784,1047,784,1047,1319].forEach((f,i)=>tom(f,.32,'triangle',.2,i*.14));ruido(2,.2,900,.3);}
};

/* ---------- voz (pt-PT) ---------- */
let VOZ=null;
function escolheVoz(){const v=speechSynthesis.getVoices();VOZ=v.find(x=>/pt[-_]PT/i.test(x.lang))||v.find(x=>/^pt/i.test(x.lang))||null;}
if('speechSynthesis' in window){escolheVoz();speechSynthesis.onvoiceschanged=escolheVoz;}
function fala(txt){if(!S.som||!('speechSynthesis' in window))return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(txt.replace(/[^\p{L}\p{N}\s.,!?:;'’\-]/gu,''));u.lang='pt-PT';if(VOZ)u.voice=VOZ;u.rate=.95;u.pitch=1.05;speechSynthesis.speak(u);}catch(e){}}
const calaVoz=()=>{try{speechSynthesis.cancel();}catch(e){}};

/* ---------- confetes ---------- */
const cv=$('#confetes'),cx=cv.getContext('2d');let conf=[],confA=false;
function confetes(n=140){cv.width=innerWidth;cv.height=innerHeight;const cores=['#ffd23f','#ff5a5f','#2ecc71','#3fa9ff','#c77dff','#ff9f1c','#fff'];for(let i=0;i<n;i++)conf.push({x:innerWidth/2+(Math.random()-.5)*200,y:innerHeight*.45,vx:(Math.random()-.5)*16,vy:-Math.random()*16-6,r:Math.random()*7+4,c:rnd(cores),a:Math.random()*6,va:(Math.random()-.5)*.4,t:0});if(!confA){confA=true;requestAnimationFrame(passoConf);}}
function passoConf(){cx.clearRect(0,0,cv.width,cv.height);conf.forEach(p=>{p.vy+=.45;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;p.t++;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.fillRect(-p.r/2,-p.r/3,p.r,p.r*.66);cx.restore();});conf=conf.filter(p=>p.y<cv.height+40&&p.t<400);if(conf.length)requestAnimationFrame(passoConf);else{confA=false;cx.clearRect(0,0,cv.width,cv.height);}}
function voa(txt,x,y){const d=document.createElement('div');d.className='voa';d.textContent=txt;d.style.left=x+'px';d.style.top=y+'px';document.body.appendChild(d);setTimeout(()=>d.remove(),1300);}

/* ---------- modal ---------- */
function modal(html,botoes){return new Promise(res=>{const m=$('#modal'),c=$('#caixa');c.innerHTML=html+'<div class="bts"></div>';const b=c.querySelector('.bts');botoes.forEach(([t,cls,v])=>{const x=document.createElement('button');x.className=cls||'bt-pri';x.innerHTML=t;x.onclick=()=>{SOM.clique();m.classList.remove('on');calaVoz();res(v);};b.appendChild(x);});c.style.animation='none';c.offsetHeight;c.style.animation='';m.classList.add('on');});}

function htmlCromo(p,est,virar){const t=tipoCromo(est);return `<div class="cromo ${t} ${virar?'virar':''}"><div class="dentro">
<span class="cont" style="background:${CONT[p.cont].cor}">${CONT[p.cont].n}</span><span class="num">#${p.num}</span>
<img class="bd" src="${FLAG[p.c]}" alt="">
<div class="nome">${p.nome}</div><div class="cap">🏛️ Capital: <b>${p.cap}</b></div>
<div class="linha">${camisola(p,44)}<span class="estr">${'⭐'.repeat(est)}${'☆'.repeat(3-est)}</span></div></div></div>`;}
function camisola(p,w){return `<svg width="${w}" height="${w}" viewBox="0 0 40 40"><path d="M12 4 L4 9 L7 17 L11 15 L11 36 L29 36 L29 15 L33 17 L36 9 L28 4 Q20 9 12 4Z" fill="${p.c1}" stroke="#13233f" stroke-width="1.4"/><path d="M11 22 L29 22 L29 27 L11 27Z" fill="${p.c2}" opacity=".9"/><path d="M15 5 Q20 10 25 5" fill="none" stroke="${p.c2}" stroke-width="2"/></svg>`;}

async function mostraCromo(p,est,titulo){
  const ant=S.cromos[p.c]||0;const novo=!ant;if(est>ant)S.cromos[p.c]=est;guarda();
  const melhor=Math.max(est,ant);
  SOM.cromo();if(est>=3)confetes(160);
  const msg=novo?'Novo cromo para a caderneta!':(est>ant?'Melhoraste o teu cromo!':'Já tinhas este cromo, boa revisão!');
  setTimeout(()=>fala(`${titulo||''} ${p.nome}. Curiosidade: ${p.cur}`),500);
  await modal(`<div class="tipo-cromo">${nomeTipo[tipoCromo(melhor)]}</div>${htmlCromo(p,melhor,true)}<p style="margin:6px 0 0;font-weight:600">${msg}</p><div class="curiosidade">💡 ${p.cur}</div>`,[['Continuar ➜']]);
}

/* ---------- navegação ---------- */
let ecraAtual='inicio',cancelar=0;
function vai(id){calaVoz();cancelar++;$$('.ecra').forEach(e=>e.classList.toggle('on',e.id===id));ecraAtual=id;}
$$('[data-voltar]').forEach(b=>b.onclick=()=>{SOM.clique();irInicio();});
$$('[data-ir]').forEach(b=>b.onclick=()=>{ac();SOM.clique();const m=b.dataset.ir;if(m==='volta')iniciaVolta();else if(m==='penaltis')iniciaPenaltis();else if(m==='ondefica')iniciaOnde();else abreCaderneta();});
function irInicio(){vai('inicio');atualizaInicio();}
function atualizaInicio(){
  $$('#niveis button').forEach(b=>b.classList.toggle('sel',+b.dataset.n===S.nivel));
  const n=Object.keys(S.cromos).length;$('#cad-resumo').textContent=`${n} de ${P.length} cromos`;
  $('#prog-txt').textContent=`⭐ ${totalEstrelas()} estrelas · 🃏 ${n}/${P.length}`;$('#prog-barra').style.width=(n/P.length*100)+'%';
  $('#bt-som').textContent=S.som?'🔊':'🔇';
}
$$('#niveis button').forEach(b=>b.onclick=()=>{ac();S.nivel=+b.dataset.n;SOM.clique();guarda();atualizaInicio();fala(['','Fácil','Médio','Difícil'][S.nivel]);});
$('#bt-som').onclick=()=>{S.som=!S.som;guarda();atualizaInicio();if(S.som){ac();SOM.certo();}else calaVoz();};

/* ================= MAPA ================= */
let M;let svg,gZoom,gPaises,gPins,gRota,gBola,vb=[0,0,1000,500],pathEl={};
function criaMapa(){
  const wrap=$('#mapa-wrap');svg=el('svg',{viewBox:`0 0 ${M.W} ${M.H}`,preserveAspectRatio:'xMidYMid meet'});
  const defs=el('defs',{},svg);
  const gm=el('radialGradient',{id:'gradMar',cx:'50%',cy:'40%',r:'70%'},defs);el('stop',{offset:'0%','stop-color':'#6ad8ff'},gm);el('stop',{offset:'55%','stop-color':'#2f9be8'},gm);el('stop',{offset:'100%','stop-color':'#1259b8'},gm);
  const gt=el('linearGradient',{id:'gradTerra',x1:0,y1:0,x2:0,y2:1},defs);el('stop',{offset:'0%','stop-color':'#f7ecc8'},gt);el('stop',{offset:'100%','stop-color':'#e9d6a0'},gt);
  const f=el('filter',{id:'brilhoF',x:'-50%',y:'-50%',width:'200%',height:'200%'},defs);el('feGaussianBlur',{stdDeviation:'1.6',result:'b'},f);const mg=el('feMerge',{},f);el('feMergeNode',{in:'b'},mg);el('feMergeNode',{in:'SourceGraphic'},mg);
  for(const c in FLAG){const pt=el('pattern',{id:'pf-'+c,patternContentUnits:'objectBoundingBox',width:1,height:1},defs);el('image',{href:FLAG[c],width:1,height:1,preserveAspectRatio:'xMidYMid slice'},pt);}
  gZoom=el('g',{},svg);
  el('path',{d:M.esfera,class:'oceano'},gZoom);
  el('path',{d:M.grelha,class:'grelha'},gZoom);
  const todaTerra=M.terra+P.map(p=>M.paises[p.c].d).join('');
  el('path',{d:M.grelha,class:'ondas'},gZoom);
  el('path',{d:todaTerra,class:'baixio'},gZoom);
  el('path',{d:todaTerra,class:'sombra-terra',transform:'translate(.9,1.4)'},gZoom);
  el('path',{d:M.terra,class:'terra'},gZoom);
  gPaises=el('g',{},gZoom);
  P.forEach(p=>{const e=el('path',{d:M.paises[p.c].d,class:'pais '+p.cont,'data-c':p.c},gPaises);pathEl[p.c]=e;});
  gRota=el('g',{},gZoom);gPins=el('g',{},gZoom);gBola=el('g',{style:'pointer-events:none'},gZoom);
  wrap.insertBefore(svg,wrap.firstChild);
}
function pintaColecao(){P.forEach(p=>{const e=pathEl[p.c];e.classList.remove('apagado','cand','alvo','certo','errado');e.style.fill=S.cromos[p.c]?`url(#pf-${p.c})`:'';});}
function setVB(v){vb=v;svg.setAttribute('viewBox',v.map(x=>x.toFixed(2)).join(' '));}
function ajustaAspeto(v){// alarga o retângulo para o formato do ecrã (assim nada fica cortado)
  const r=svg.getBoundingClientRect();const ar=r.width/Math.max(1,r.height);let [x,y,w,h]=v;
  if(w/h<ar){const nw=h*ar;x-=(nw-w)/2;w=nw;}else{const nh=w/ar;y-=(nh-h)/2;h=nh;}
  if(w>M.W*1.15){const k=M.W*1.15/w;const cxx=x+w/2,cyy=y+h/2;w*=k;h*=k;x=cxx-w/2;y=cyy-h/2;}
  return [x,y,w,h];}
function zoomPara(v,ms=900,subir=0){const alvo=ajustaAspeto(v);alvo[1]+=alvo[3]*subir;const ini=vb.slice(),t0=performance.now();const tk=cancelar;
  return new Promise(res=>{function f(t){if(tk!==cancelar)return res();let k=Math.min(1,(t-t0)/ms);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;setVB(ini.map((a,i)=>a+(alvo[i]-a)*k));escalaPins();k<1?requestAnimationFrame(f):res();}requestAnimationFrame(f);});}
const vbCont=c=>{const [x,y,w,h]=M.continentes[c];return [x-w*.04,y-h*.04,w*1.08,h*1.08];};
const vbPais=c=>{const p=M.paises[c],[cx_,cy_]=p.c;let [[x0,y0],[x1,y1]]=p.b;let w=Math.min(x1-x0,90),h=Math.min(y1-y0,70);w=Math.max(w,26);h=Math.max(h,20);return [cx_-w*1.4,cy_-h*1.4,w*2.8,h*2.8];};
function escala(){return vb[2]/M.W;}
function escalaPins(){const s=escala();gPins.querySelectorAll('[data-pin]').forEach(g=>{const [x,y]=g.dataset.pin.split(',').map(Number);g.setAttribute('transform',`translate(${x},${y}) scale(${s})`);});
  gRota.querySelectorAll('path').forEach(p=>p.style.strokeWidth=2.2*s);
  gPaises.style.strokeWidth='';$$('.etiqueta').forEach(t=>{t.style.fontSize=(22*s)+'px';t.style.strokeWidth=(5*s)+'px';});
  if(gBola.firstChild){const [x,y]=gBola.dataset.p.split(',').map(Number);gBola.setAttribute('transform',`translate(${x},${y}) scale(${s})`);}}
function poeBola(x,y){gBola.innerHTML='';gBola.dataset.p=x+','+y;el('ellipse',{cx:0,cy:12,rx:11,ry:4,fill:'rgba(0,0,0,.25)'},gBola);const t=el('text',{x:0,y:8,'text-anchor':'middle','font-size':26},gBola);t.textContent='⚽';escalaPins();}
function voaBola(de_,para){SOM.voo();const [x0,y0]=de_,[x1,y1]=para;const dx=x1-x0,dy=y1-y0,dist=Math.hypot(dx,dy);const mx=(x0+x1)/2,my=(y0+y1)/2-dist*.35;const ms=Math.min(1800,600+dist*6);const t0=performance.now();const tk=cancelar;
  const trilho=el('path',{d:`M${x0},${y0} Q${mx},${my} ${x1},${y1}`,class:'rota'},gRota);const L=trilho.getTotalLength();trilho.style.strokeDasharray=`${L}`;trilho.style.strokeDashoffset=L;escalaPins();
  return new Promise(res=>{function f(t){if(tk!==cancelar)return res();let k=Math.min(1,(t-t0)/ms);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;const x=(1-e)*(1-e)*x0+2*(1-e)*e*mx+e*e*x1,y=(1-e)*(1-e)*y0+2*(1-e)*e*my+e*e*y1;gBola.dataset.p=x+','+y;const s=escala()*(1+Math.sin(e*Math.PI)*.8);gBola.setAttribute('transform',`translate(${x},${y}) scale(${s}) rotate(${e*720})`);trilho.style.strokeDashoffset=L*(1-e);
    if(k<1)requestAnimationFrame(f);else{trilho.style.strokeDasharray='';trilho.setAttribute('class','rota');res();}}requestAnimationFrame(f);});}
function banner(txt,amarelo){const b=$('#banner');if(!txt){b.style.display='none';return;}b.innerHTML=txt;b.className='banner'+(amarelo?' amarelo':'');b.style.display='block';}

/* ---------- painel de perguntas ---------- */
function pergunta({passo,estrelas,texto,falar,opcoes,flags,certa}){
  return new Promise(res=>{const tk=cancelar;
    $('#p-passo').textContent=passo;$('#p-estrelas').textContent=estrelas;$('#p-perg').textContent=texto;
    const box=$('#p-opcoes');box.innerHTML='';box.className='opcoes'+(opcoes.length===3?' tres':'');box.classList.remove('bloqueado');
    $('#p-voz').onclick=()=>fala(falar||texto);
    opcoes.forEach(o=>{const b=document.createElement('button');b.className='op'+(flags?' flag':'');b.innerHTML=flags?imgFlag(o):o;b.onclick=async()=>{if(tk!==cancelar)return;box.classList.add('bloqueado');const ok=o===certa;
      if(ok){b.classList.add('ok');SOM.certo();const r=b.getBoundingClientRect();voa('+⭐',r.left+r.width/2-20,r.top);}else{b.classList.add('ko');SOM.errado();[...box.children].forEach((x,i)=>{if(opcoes[i]===certa)x.classList.add('ok');else if(x!==b)x.classList.add('fora');});
        fala(flags?'Esta é a certa!':`A resposta certa é ${certa}`);}
      await espera(ok?900:1900);if(tk!==cancelar)return;$('#painel').classList.remove('on');await espera(350);res(ok);};box.appendChild(b);});
    $('#painel').classList.add('on');fala(falar||texto);});}
function opcoesPara(p,campo,n,mesmoCont){
  let cand=(S.nivel===3?P:pool()).filter(q=>q.c!==p.c);
  if(mesmoCont||S.nivel===3){const mc=cand.filter(q=>q.cont===p.cont);if(mc.length>=n-1)cand=mc;}
  else if(S.nivel===2&&Math.random()<.5){const mc=cand.filter(q=>q.cont===p.cont);if(mc.length>=n-1)cand=mc;}
  const vistos=new Set([p[campo]]);const out=[];for(const q of baralha(cand)){if(out.length>=n-1)break;if(vistos.has(q[campo]))continue;vistos.add(q[campo]);out.push(q[campo]);}
  return baralha([p[campo],...out]);}

/* ================= VOLTA AO MUNDO ================= */
function novaEtapa(i){const cont=ORDEM[i];let lista=pool().filter(p=>p.cont===cont);
  const nPins=Math.min(lista.length,S.nivel===1?3:4);
  let esc=[...baralha(lista.filter(p=>!S.cromos[p.c])),...baralha(lista.filter(p=>S.cromos[p.c]))].slice(0,nPins);
  if(cont==='EU'&&S.voltas===0&&!esc.find(p=>p.c==='pt'))esc[0]=PC.pt;
  return {etapa:i,pins:esc.map(p=>p.c),feitos:[],nivel:S.nivel};}
async function iniciaVolta(){
  vai('mapa');const tk=cancelar;$('#mapa-titulo').textContent='⚽ Volta ao Mundo';$('#painel').classList.remove('on');
  if(!S.volta||S.volta.nivel!==S.nivel){S.volta=novaEtapa(0);S.volta.pos=[M.paises.pt.c[0]-16,M.paises.pt.c[1]+4];guarda();}
  pintaColecao();gRota.innerHTML='';gPins.innerHTML='';
  const V=S.volta;const cont=ORDEM[V.etapa];
  setVB(ajustaAspeto([0,0,M.W,M.H]));poeBola(...V.pos);
  banner(`Etapa ${V.etapa+1} de 6: ${CONT[cont].n}`,true);
  await espera(500);if(tk!==cancelar)return;
  await zoomPara(vbCont(cont),1200);if(tk!==cancelar)return;
  desenhaPins();atualizaChip();
  if(V.feitos.length===0){fala(`Etapa ${V.etapa+1}: ${CONT[cont].n}. Toca num ponto de interrogação para voar até um país mistério!`);}
  banner(`${CONT[cont].n} · toca num <b>?</b> para voar ✈️`);
}
function atualizaChip(){$('#mapa-chip').textContent=`⭐ ${totalEstrelas()} · 🃏 ${Object.keys(S.cromos).length}`;}
function desenhaPins(){gPins.innerHTML='';const V=S.volta;
  V.pins.forEach(c=>{const [x,y]=M.paises[c].c;const g=el('g',{class:'pin','data-pin':x+','+y},gPins);const feito=V.feitos.includes(c);
    if(feito){el('circle',{r:13,fill:'#fff',stroke:'#2ecc71','stroke-width':3},g);el('image',{href:FLAG[c],x:-11,y:-8,width:22,height:16.5,preserveAspectRatio:'xMidYMid slice'},g);const t=el('text',{x:10,y:-8,'font-size':12},g);t.textContent='✅';}
    else{g.setAttribute('class','pin novo');el('circle',{r:15,fill:'#ffd23f',class:'pulso'},g);el('circle',{r:15,fill:'#ffd23f',stroke:'#fff','stroke-width':3},g);const t=el('text',{y:7,'text-anchor':'middle','font-size':21,'font-weight':700,fill:'#13233f'},g);t.textContent='?';
      el('circle',{r:26,fill:'transparent'},g);// área de toque maior
      g.addEventListener('click',()=>visitaPais(c));}
  });escalaPins();}
let ocupado=false;
async function visitaPais(c){if(ocupado)return;ocupado=true;const tk=cancelar;const p=PC[c];const V=S.volta;
  try{
  ac();banner('');gPins.querySelectorAll('.pin').forEach(g=>g.style.pointerEvents='none');
  await voaBola(V.pos,M.paises[c].c);if(tk!==cancelar)return;V.pos=M.paises[c].c;guarda();gPins.innerHTML='';
  pathEl[c].classList.add('alvo');pathEl[c].style.fill='#ffd23f';gPaises.appendChild(pathEl[c]);
  const bb=M.paises[c].b;let anel=null;if(Math.max(bb[1][0]-bb[0][0],bb[1][1]-bb[0][1])<8){anel=el('circle',{cx:M.paises[c].c[0],cy:M.paises[c].c[1],r:6,fill:'none',stroke:'#ff3d00','stroke-width':1.2,class:'anel'},gRota);}
  await zoomPara(vbPais(c),900,.25);if(tk!==cancelar)return;gBola.style.opacity=.25;
  let est=0;const passos=3;const st=()=>'⭐'.repeat(est)+'☆'.repeat(passos-est);
  // 1. Que país é este?
  if(await pergunta({passo:'1/3 · Mapa',estrelas:st(),texto:'Aterraste aqui! Que país é este?',opcoes:opcoesPara(p,'nome',nOp(),false),certa:p.nome}))est++;
  if(tk!==cancelar)return;banner(`📍 ${p.nome}`,true);
  // 2. Bandeira
  if(await pergunta({passo:'2/3 · Bandeira',estrelas:st(),texto:`Qual é a bandeira ${de(p.nome)}?`,opcoes:opcoesPara(p,'c',nOp(),false),flags:true,certa:p.c}))est++;
  if(tk!==cancelar)return;
  pathEl[c].style.fill=`url(#pf-${c})`;
  // 3. Capital
  if(await pergunta({passo:'3/3 · Capital',estrelas:st(),texto:`Qual é a capital ${de(p.nome)}?`,opcoes:opcoesPara(p,'cap',nOp(),S.nivel>1),certa:p.cap}))est++;
  if(tk!==cancelar)return;
  pathEl[c].classList.remove('alvo');gBola.style.opacity='';if(anel)anel.remove();
  await mostraCromo(p,Math.max(1,est),'');if(tk!==cancelar)return;
  V.feitos.push(c);guarda();atualizaChip();pintaColecao();
  if(V.feitos.length>=V.pins.length){await fimEtapa();return;}
  await zoomPara(vbCont(ORDEM[V.etapa]),900);desenhaPins();banner(`Faltam ${V.pins.length-V.feitos.length} países · toca num <b>?</b>`);
  }finally{ocupado=false;}
}
async function fimEtapa(){const tk=cancelar;const V=S.volta;const cont=ORDEM[V.etapa];S.tacas[cont]=(S.tacas[cont]||0)+1;guarda();
  SOM.taca();confetes(220);fala(`Parabéns! Ganhaste a ${CONT[cont].taca}!`);
  const ultima=V.etapa===ORDEM.length-1;
  await modal(`<div class="grande">🏆</div><h3>${CONT[cont].taca}!</h3><p>Visitaste ${V.pins.length} países da ${CONT[cont].n}.</p>${ultima?'<p><b>Completaste a VOLTA AO MUNDO! 🌍🎉</b></p>':`<p>Próxima etapa: <b>${CONT[ORDEM[V.etapa+1]].n}</b></p>`}`,[[ultima?'Nova volta ➜':'Voar para lá ✈️']]);
  if(tk!==cancelar)return;
  const pos=V.pos;
  if(ultima){S.voltas++;S.volta=novaEtapa(0);}else S.volta=novaEtapa(V.etapa+1);
  S.volta.pos=pos;guarda();
  await zoomPara([0,0,M.W,M.H],900);if(tk!==cancelar)return;
  const [x,y,w,h]=M.continentes[ORDEM[S.volta.etapa]];await voaBola(pos,[x+w/2,y+h/2]);if(tk!==cancelar)return;S.volta.pos=[x+w/2,y+h/2];guarda();
  gRota.innerHTML='';iniciaVolta();
}

/* ================= ONDE FICA? ================= */
async function iniciaOnde(){vai('mapa');const tk=cancelar;$('#mapa-titulo').textContent='📍 Onde Fica?';$('#painel').classList.remove('on');
  pintaColecao();gRota.innerHTML='';gPins.innerHTML='';gBola.innerHTML='';
  setVB(ajustaAspeto([0,0,M.W,M.H]));
  const rondas=baralha(pool()).slice(0,10);let pontos=0;
  $('#mapa-chip').textContent=`⭐ 0/10`;
  for(let i=0;i<rondas.length;i++){if(tk!==cancelar)return;const p=rondas[i];
    const ok=await rondaOnde(p,i,rondas.length);if(tk!==cancelar)return;if(ok)pontos++;$('#mapa-chip').textContent=`⭐ ${pontos}/10`;}
  banner('');S.recOnde=Math.max(S.recOnde||0,pontos);guarda();await fimMini(pontos,10,'onde');
}
function rondaOnde(p,i,n){return new Promise(async res=>{const tk=cancelar;
  pintaColecao();$$('.etiqueta').forEach(e=>e.remove());
  let cand=null;
  if(S.nivel===1){cand=[p.c,...baralha(P.filter(q=>q.cont===p.cont&&q.c!==p.c)).slice(0,2).map(q=>q.c)];P.forEach(q=>{if(!cand.includes(q.c))pathEl[q.c].classList.add('apagado');else pathEl[q.c].classList.add('cand');});}
  else if(S.nivel===3){P.forEach(q=>pathEl[q.c].classList.add('apagado'));}
  const vista=S.nivel===3?[0,0,M.W,M.H]:vbCont(p.cont);
  await zoomPara(vista,800);if(tk!==cancelar)return;
  banner(`${i+1}/${n} · Toca ${S.nivel===1?'em':'no mapa em'}: <b>${p.nome}</b> ${S.nivel===1?'<img src="'+FLAG[p.c]+'" style="height:1em;vertical-align:-3px;border-radius:3px">':''}`,true);
  fala(`Onde fica ${comArt(p.nome)}?`);
  const toque=async ev=>{ev.preventDefault();const pt=svg.createSVGPoint();pt.x=ev.clientX;pt.y=ev.clientY;const q=pt.matrixTransform(gZoom.getScreenCTM().inverse());
    let tocado=ev.target&&ev.target.dataset?ev.target.dataset.c:null;
    if(cand&&tocado&&!cand.includes(tocado))tocado=null;
    const s=escala();const tol=(S.nivel===3?20:14)*Math.max(s,.35);
    const dist=c=>Math.hypot(M.paises[c].c[0]-q.x,M.paises[c].c[1]-q.y);
    const lista=cand||P.map(x=>x.c);
    if(!tocado){const perto=lista.map(c=>[c,dist(c)]).sort((a,b)=>a[1]-b[1])[0];if(perto&&perto[1]<tol*1.6)tocado=perto[0];}
    const ok=tocado===p.c||dist(p.c)<tol;
    if(cand&&!tocado&&!ok)return;// no fácil só conta tocar nos amarelos
    svg.removeEventListener('pointerdown',toque);
    const r=svg.getBoundingClientRect();
    pathEl[p.c].classList.remove('apagado','cand');pathEl[p.c].style.fill=`url(#pf-${p.c})`;pathEl[p.c].classList.add('certo','alvo');gPaises.appendChild(pathEl[p.c]);
    if(ok){SOM.certo();voa('+⭐',ev.clientX-20,ev.clientY-30);banner(`✅ Boa! É ${comArt(p.nome)}!`,true);fala(`Boa! ${Cap(comArt(p.nome))}!`);}
    else{SOM.errado();if(tocado){pathEl[tocado].classList.add('errado');}
      banner(tocado?`Isso é ${comArt(PC[tocado].nome)}. ${Cap(comArt(p.nome))} é aqui! 👉`:`${Cap(comArt(p.nome))} fica aqui! 👉`);
      fala(`${Cap(comArt(p.nome))} fica aqui.`);await zoomPara(vbPais(p.c),700);}
    const [x,y]=M.paises[p.c].c;const t=el('text',{x,y:y-6,'text-anchor':'middle',class:'etiqueta'},gPins);t.textContent=p.nome;escalaPins();
    await espera(ok?1300:2300);if(tk!==cancelar)return;pathEl[p.c].classList.remove('certo','alvo');res(ok);};
  svg.addEventListener('pointerdown',toque);
});}

/* ================= PENÁLTIS DO SABER ================= */
let PEN=null;
function desenhaCena(){const c=$('#cena');
const riscas=[0,1,2,3,4,5,6,7,8,9].map(i=>{const x0=-60+i*72,x1=x0+72,k=(y)=>(y-160)/240;const px=(x,y)=>300+(x-300)*(0.62+0.38*k(y));return i%2?`<path d="M${px(x0,160)} 160 L${px(x1,160)} 160 L${px(x1,400)} 400 L${px(x0,400)} 400Z" fill="rgba(255,255,255,.07)"/>`:'';}).join('');
c.innerHTML=`
<defs><linearGradient id="relva" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f9e45"/><stop offset=".5" stop-color="#3cb653"/><stop offset="1" stop-color="#1f7f34"/></linearGradient>
<linearGradient id="ceuN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050c2a"/><stop offset="1" stop-color="#1b2f78"/></linearGradient>
<linearGradient id="bancada" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121a3c"/><stop offset="1" stop-color="#26346e"/></linearGradient>
<linearGradient id="poste" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9e0ea"/><stop offset=".45" stop-color="#ffffff"/><stop offset="1" stop-color="#b8c2d0"/></linearGradient>
<linearGradient id="camisola" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b6ff4a"/><stop offset="1" stop-color="#52c400"/></linearGradient>
<linearGradient id="painel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1565c0"/><stop offset=".33" stop-color="#ff6a3d"/><stop offset=".66" stop-color="#14965a"/><stop offset="1" stop-color="#7b2ff7"/></linearGradient>
<radialGradient id="holofote" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="rgba(255,248,220,.75)"/><stop offset="1" stop-color="rgba(255,248,220,0)"/></radialGradient>
<radialGradient id="bolaG" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#eef1f5"/><stop offset="1" stop-color="#b9c2cf"/></radialGradient>
<pattern id="rede" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0L10 10M10 0L0 10" stroke="rgba(255,255,255,.6)" stroke-width=".9"/></pattern>
<pattern id="rede2" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 0L7 7M7 0L0 7" stroke="rgba(255,255,255,.35)" stroke-width=".7"/></pattern>
<radialGradient id="luz" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="rgba(255,255,230,.22)"/><stop offset="1" stop-color="rgba(255,255,230,0)"/></radialGradient>
<radialGradient id="sombra" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="rgba(0,0,0,.45)"/><stop offset="1" stop-color="rgba(0,0,0,0)"/></radialGradient></defs>
<rect width="600" height="170" fill="url(#ceuN)"/>
${[[40,8],[150,18],[260,6],[380,14],[470,5],[560,16],[95,30],[520,32]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.2" fill="#fff" opacity=".8"/>`).join('')}
<path d="M0 26 L600 26 L600 150 L0 150Z" fill="url(#bancada)"/>
<g id="adeptos"></g>
<rect y="24" width="600" height="5" fill="#0a1030"/><rect y="25" width="600" height="2" fill="#fff3c4" opacity=".7"/>
<circle cx="18" cy="12" r="40" fill="url(#holofote)"/><circle cx="582" cy="12" r="40" fill="url(#holofote)"/>
<rect x="6" y="6" width="24" height="12" rx="2" fill="#fffbe8"/><rect x="570" y="6" width="24" height="12" rx="2" fill="#fffbe8"/>
<rect y="146" width="600" height="16" fill="url(#painel)"/><rect y="146" width="600" height="5" fill="rgba(255,255,255,.18)"/>
<text x="150" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" letter-spacing="2">MAPA DO MUNDO</text><text x="450" y="158" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" letter-spacing="2">DA BOLA ⚽</text>
<rect y="160" width="600" height="240" fill="url(#relva)"/>
${riscas}
<rect width="600" height="400" fill="url(#luz)"/>
<path d="M60 395 L120 250 L480 250 L540 395" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="3"/>
<path d="M30 400 L106 252 M570 400 L494 252" stroke="rgba(255,255,255,.5)" stroke-width="2"/>
<g id="baliza">
<path d="M110 250 L135 225 L135 82 L110 60Z" fill="url(#rede2)"/><path d="M490 250 L465 225 L465 82 L490 60Z" fill="url(#rede2)"/>
<rect x="135" y="82" width="330" height="143" fill="rgba(10,25,60,.25)"/><rect x="135" y="82" width="330" height="143" fill="url(#rede)"/>
<path d="M110 60 L135 82 L465 82 L490 60Z" fill="url(#rede2)"/>
<path d="M135 225 L135 82 L465 82 L465 225" fill="none" stroke="#c7d0dc" stroke-width="2.5"/>
<ellipse cx="300" cy="252" rx="200" ry="6" fill="rgba(0,0,0,.18)"/>
<path d="M110 252 L110 60 L490 60 L490 252" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="11" transform="translate(3,3)" stroke-linejoin="round"/>
<path d="M110 252 L110 60 L490 60 L490 252" fill="none" stroke="url(#poste)" stroke-width="10" stroke-linejoin="round"/></g>
<ellipse cx="300" cy="352" rx="9" ry="4" fill="#fff" opacity=".85"/>
<g id="guarda" transform="translate(300,250)"><g id="guarda-in">
<ellipse cx="0" cy="2" rx="36" ry="7" fill="url(#sombra)"/>
<rect x="-16" y="-58" width="13" height="40" rx="6" fill="#1b1b1b"/><rect x="3" y="-58" width="13" height="40" rx="6" fill="#1b1b1b"/>
<rect x="-16" y="-24" width="13" height="20" rx="4" fill="#52c400"/><rect x="3" y="-24" width="13" height="20" rx="4" fill="#52c400"/>
<path d="M-19 -2 h16 v5 h-18Z" fill="#ff3b6b"/><path d="M3 -2 h16 l2 5 h-18Z" fill="#ff3b6b"/>
<rect x="-25" y="-66" width="50" height="16" rx="6" fill="#1b1b1b"/>
<path d="M-26 -116 Q0 -126 26 -116 L24 -62 L-24 -62Z" fill="url(#camisola)" stroke="#2f7a00" stroke-width="2.5"/>
<path d="M-8 -121 L0 -112 L8 -121" fill="none" stroke="#1b1b1b" stroke-width="3"/>
<text x="0" y="-78" text-anchor="middle" font-size="24" font-weight="700" fill="#24510a">1</text>
<path d="M-24 -114 L-52 -132" stroke="url(#camisola)" stroke-width="13" stroke-linecap="round"/><path d="M24 -114 L52 -132" stroke="url(#camisola)" stroke-width="13" stroke-linecap="round"/>
<circle cx="-54" cy="-136" r="11" fill="#ff8c00" stroke="#c45f00" stroke-width="2"/><circle cx="54" cy="-136" r="11" fill="#ff8c00" stroke="#c45f00" stroke-width="2"/>
<rect x="-5" y="-128" width="10" height="8" fill="#e8b886"/>
<circle cx="0" cy="-140" r="19" fill="#f1c27d"/><circle cx="-18" cy="-139" r="4" fill="#e8b075"/><circle cx="18" cy="-139" r="4" fill="#e8b075"/>
<path d="M-20 -142 Q-18 -164 0 -163 Q18 -164 20 -142 Q14 -152 0 -152 Q-12 -152 -20 -142Z" fill="#3b2314"/>
<circle cx="-6.5" cy="-140" r="2.8" fill="#13233f"/><circle cx="6.5" cy="-140" r="2.8" fill="#13233f"/><circle cx="-5.6" cy="-141" r=".9" fill="#fff"/><circle cx="7.4" cy="-141" r=".9" fill="#fff"/>
<path d="M-6 -131 Q0 -126 6 -131" stroke="#13233f" stroke-width="2" fill="none" stroke-linecap="round"/>
<circle cx="-11" cy="-133" r="3" fill="#ff9a8a" opacity=".5"/><circle cx="11" cy="-133" r="3" fill="#ff9a8a" opacity=".5"/>
</g></g>
<ellipse id="bolaSombra" cx="303" cy="360" rx="15" ry="4" fill="rgba(0,0,0,.3)"/>
<g id="bola" transform="translate(300,345)"><circle r="16" fill="url(#bolaG)" stroke="#2a2f3a" stroke-width="1.5"/><path d="M0 -6 L6 -2 L4 5 L-4 5 L-6 -2Z" fill="#1d2230"/><path d="M0 -6 L0 -15.5 M6 -2 L15 -5 M4 5 L9 12.5 M-4 5 L-9 12.5 M-6 -2 L-15 -5" stroke="#1d2230" stroke-width="1.8"/><path d="M-10 -15 L-4 -16 L-1 -12 M10 -15 L4 -16 M15 3 L12 9 M-15 3 L-12 9" stroke="#1d2230" stroke-width="1.4" fill="none"/><ellipse cx="-6" cy="-8" rx="5" ry="3" fill="#fff" opacity=".7"/></g>`;
  const ad=c.querySelector('#adeptos');const cores=['#ff5a5f','#ffd23f','#ffffff','#3fa9ff','#2ecc71','#ff9f1c','#c77dff'],pele=['#f1c27d','#c68642','#8d5524','#e0ac69','#ffdbac'];let h='';
  for(let r=0;r<6;r++){h+=`<rect x="0" y="${34+r*19}" width="600" height="3" fill="rgba(255,255,255,.05)"/>`;for(let i=0;i<40;i++){const x=i*15+(r%2)*7+5,y=36+r*19,cl=cores[(i*7+r*3)%7],sk=pele[(i*3+r)%5],br=(i*5+r*7)%9===0;
    h+=`<g class="adp" style="animation-delay:${((i*13+r*7)%10)/10}s"><path d="M${x-5} ${y+16} L${x-5} ${y+9} Q${x} ${y+5} ${x+5} ${y+9} L${x+5} ${y+16}Z" fill="${cl}"/>${br?`<path d="M${x-5} ${y+9} L${x-8} ${y} M${x+5} ${y+9} L${x+8} ${y}" stroke="${cl}" stroke-width="2.4" stroke-linecap="round"/>`:''}<circle cx="${x}" cy="${y+3}" r="3.6" fill="${sk}"/></g>`;}}
  ad.innerHTML=h;
}
const ZONAS3=[[120,70,115,170],[242,70,115,170],[364,70,115,170]];
const ZONAS4=[[120,68,175,85],[305,68,175,85],[120,158,175,85],[305,158,175,85]];
function perguntaPen(){const pl=pool();const p=rnd(pl.filter(q=>q.c!==(PEN.ult||'')));PEN.ult=p.c;
  const tipos=['band','pais_band','mapa'];if(S.nivel>=2)tipos.push('cap','cap');if(S.nivel>=3)tipos.push('cap_pais');
  const t=rnd(tipos);const n=nOp();
  if(t==='band')return{p,txt:'De que país é esta bandeira?',vis:imgFlag(p.c),ops:opcoesPara(p,'nome',n,false),certa:p.nome};
  if(t==='pais_band')return{p,txt:`Qual é a bandeira ${de(p.nome)}?`,ops:opcoesPara(p,'c',n,false),flags:true,certa:p.c};
  if(t==='mapa')return{p,txt:'Que país está pintado no mapa?',vis:miniMapa(p.c),ops:opcoesPara(p,'nome',n,false),certa:p.nome};
  if(t==='cap')return{p,txt:`Qual é a capital ${de(p.nome)}?`,ops:opcoesPara(p,'cap',n,S.nivel>1),certa:p.cap};
  return{p,txt:`${p.cap} é a capital de que país?`,ops:opcoesPara(p,'nome',n,true),certa:p.nome};}
function iniciaPenaltis(){vai('penaltis');desenhaCena();PEN={i:0,golos:0,res:[],seq:0};marcador();setTimeout(()=>{SOM.apito();proximoPen();},400);}
function marcador(){$('#pen-marc').innerHTML=Array.from({length:10},(_,i)=>`<i class="${PEN.res[i]===true?'g':PEN.res[i]===false?'f':''} ${i===PEN.i?'a':''}">${PEN.res[i]===true?'⚽':PEN.res[i]===false?'✋':i+1}</i>`).join('');$('#pen-chip').textContent=`⚽ ${PEN.golos} ${PEN.golos===1?'golo':'golos'}`;}
function proximoPen(){const tk=cancelar;if(PEN.i>=10){S.recPen=Math.max(S.recPen||0,PEN.golos);guarda();fimMini(PEN.golos,10,'pen');return;}
  marcador();const Q=perguntaPen();PEN.Q=Q;
  $('#pen-perg').textContent=Q.txt;const pv=$('#pen-vis');pv.innerHTML='';if(Q.vis instanceof Element)pv.appendChild(Q.vis);else pv.innerHTML=Q.vis||'';$('#pen-voz').onclick=()=>fala(Q.txt);fala(Q.txt);
  const est=$('#estadio');est.querySelectorAll('.zona').forEach(z=>z.remove());
  const ZS=Q.ops.length===3?ZONAS3:ZONAS4;
  // reset bola e guarda-redes
  const bola=$('#bola'),gr=$('#guarda-in');const bs=$('#bolaSombra');if(bs){bs.style.transition='none';bs.style.opacity=1;}bola.style.transition='none';bola.setAttribute('transform','translate(300,345)');gr.style.transition='none';gr.style.transform='';
  Q.ops.forEach((o,i)=>{const [x,y,w,h]=ZS[i];const z=document.createElement('button');z.className='zona';z.style.left=(x/6)+'%';z.style.top=(y/4)+'%';z.style.width=(w/6)+'%';z.style.height=(h/4)+'%';z.innerHTML=Q.flags?imgFlag(o):o;
    z.onclick=()=>{if(tk!==cancelar||PEN.bloq)return;remata(i,o===Q.certa,ZS);};est.appendChild(z);});
  PEN.bloq=false;}
async function remata(i,ok,ZS){const tk=cancelar;PEN.bloq=true;const Q=PEN.Q;const zonas=[...$('#estadio').querySelectorAll('.zona')];
  const [x,y,w,h]=ZS[i];const alvoX=x+w/2,alvoY=y+h/2;
  zonas.forEach((z,j)=>{if(j!==i)z.classList.add('fora');});
  SOM.chuto();
  // guarda-redes: se a resposta está errada, defende; se está certa, mergulha para outro lado
  let gi;if(ok){const outros=ZS.map((_,j)=>j).filter(j=>j!==i);gi=rnd(outros);}else gi=i;
  const [gx,gy,gw,gh]=ZS[gi];const gcx=gx+gw/2-300,gcy=gy+gh/2;const rot=gcx<-30?-70:gcx>30?70:0;const sobe=gcy<150?-60:-10;
  const gr=$('#guarda-in');gr.style.transition='transform .45s cubic-bezier(.2,.8,.3,1)';gr.style.transformOrigin='0px -60px';gr.style.transform=`translate(${gcx*.85}px,${sobe+ (rot?30:0)}px) rotate(${rot}deg)`;
  const bola=$('#bola');const bs=$('#bolaSombra');if(bs){bs.style.transition='opacity .25s';bs.style.opacity=0;}bola.style.transition='transform .5s cubic-bezier(.3,.7,.4,1)';
  const fimX=ok?alvoX:(alvoX*.6+300*.4),fimY=ok?alvoY:(alvoY+40);
  bola.setAttribute('transform',`translate(${fimX},${fimY}) scale(.62) rotate(540)`);
  await espera(520);if(tk!==cancelar)return;
  zonas.forEach((z,j)=>{if(Q.ops[j]===Q.certa){z.classList.remove('fora');z.classList.add('ok');}});
  if(ok){zonas[i].classList.add('ok');PEN.golos++;PEN.seq++;PEN.res[PEN.i]=true;SOM.golo();const g=$('#golo-txt');g.textContent=PEN.seq>=3?`GOLO! 🔥x${PEN.seq}`:'GOLO!';g.classList.remove('on');void g.offsetWidth;g.classList.add('on');confetes(90);
    const rede=$('#baliza');rede.animate([{transform:'translate(0,0)'},{transform:'translate(0,-4px)'},{transform:'translate(0,3px)'},{transform:'translate(0,0)'}],{duration:500});fala('Golo!');}
  else{zonas[i].classList.add('ko');PEN.seq=0;PEN.res[PEN.i]=false;SOM.defesa();const g=$('#golo-txt');g.textContent='DEFESA! 🧤';g.classList.remove('on');void g.offsetWidth;g.classList.add('on');
    fala(`Defendeu! A resposta certa era ${Q.flags?'esta bandeira':Q.certa}.`);}
  PEN.i++;marcador();await espera(ok?1800:2600);if(tk!==cancelar)return;proximoPen();}

/* ---------- fim de mini-jogo (prémio: cromo) ---------- */
async function fimMini(pts,tot,modo){const tk=cancelar;const nome=modo==='pen'?'Penáltis do Saber':'Onde Fica?';
  const emo=pts>=9?'🏆':pts>=7?'🥇':pts>=5?'👏':'💪';const frase=pts>=9?'Fenomenal!':pts>=7?'Muito bem!':pts>=5?'Boa!':'Continua a treinar!';
  if(pts>=7){SOM.taca();confetes(200);}else SOM.certo();
  const rec=modo==='pen'?S.recPen:S.recOnde;fala(`${frase} Fizeste ${pts} em ${tot}.`);
  const premio=pts>=7;
  const r=await modal(`<div class="grande">${emo}</div><h3>${frase}</h3><p style="font-size:30px;font-weight:700">${pts} / ${tot} ${modo==='pen'?'golos':'certas'}</p><p>Recorde: ${rec}</p>${premio?'<p>🎁 Ganhaste um <b>cromo</b> para a caderneta!</p>':'<p>Faz 7 ou mais para ganhar um cromo! 🎁</p>'}`,premio?[['Abrir cromo 🎁','bt-pri','premio']]:[['Jogar outra vez','bt-pri','rep'],['Menu','bt-sec','menu']]);
  if(tk!==cancelar)return;
  if(r==='premio'){const falta=pool().filter(p=>!S.cromos[p.c]);const melh=pool().filter(p=>S.cromos[p.c]&&S.cromos[p.c]<3);const p=rnd(falta.length?falta:(melh.length?melh:pool()));
    const est=pts>=10?3:pts>=8?2:1;await mostraCromo(p,falta.length?est:Math.min(3,(S.cromos[p.c]||0)+1),'Cromo ganho:');if(tk!==cancelar)return;
    const r2=await modal(`<h3>E agora?</h3>`,[['Jogar outra vez','bt-pri','rep'],['Menu','bt-sec','menu']]);if(tk!==cancelar)return;return r2==='rep'?(modo==='pen'?iniciaPenaltis():iniciaOnde()):irInicio();}
  if(r==='rep')modo==='pen'?iniciaPenaltis():iniciaOnde();else irInicio();}

/* ================= CADERNETA ================= */
let tabCad='EU';
function abreCaderneta(){vai('caderneta');const n=Object.keys(S.cromos).length;$('#cad-chip').textContent=`${n}/${P.length}`;
  $('#tacas').innerHTML=ORDEM.map(c=>`<span class="taca ${S.tacas[c]?'tem':''}">🏆 ${CONT[c].n}${S.tacas[c]>1?' x'+S.tacas[c]:''}</span>`).join('');
  $('#tabs').innerHTML=ORDEM.map(c=>{const tot=P.filter(p=>p.cont===c).length,tem=P.filter(p=>p.cont===c&&S.cromos[p.c]).length;return `<button data-t="${c}" class="${c===tabCad?'sel':''}">${CONT[c].n} ${tem}/${tot}</button>`;}).join('');
  $$('#tabs button').forEach(b=>b.onclick=()=>{SOM.clique();tabCad=b.dataset.t;abreCaderneta();});
  const al=$('#album');al.innerHTML='';
  P.filter(p=>p.cont===tabCad).forEach(p=>{const e=S.cromos[p.c];const d=document.createElement('button');
    if(e){d.className='mini tem '+tipoCromo(e);d.innerHTML=`<div class="in">${imgFlag(p.c)}<b>${p.nome}</b><span>${'⭐'.repeat(e)}</span></div>`;d.onclick=()=>{SOM.clique();fala(`${p.nome}. Capital: ${p.cap}. ${p.cur}`);modal(`${htmlCromo(p,e,false)}<div class="curiosidade">💡 ${p.cur}</div>`,[['Fechar']]);};}
    else{d.className='mini';d.innerHTML=`<div class="q">?</div><div class="lab">#${p.num}</div>`;d.onclick=()=>{SOM.errado();};}
    al.appendChild(d);});}

let MINI=null;
function miniMapa(c){if(!MINI){MINI=el('svg',{preserveAspectRatio:'xMidYMid meet',style:'background:#4fb6ef;border-radius:10px'});el('path',{d:M.terra,fill:'#f3e3b3',stroke:'#d2bd84','stroke-width':.8,'vector-effect':'non-scaling-stroke'},MINI);
    P.forEach(q=>{el('path',{d:M.paises[q.c].d,fill:'#f3e3b3',stroke:'#d2bd84','stroke-width':.8,'vector-effect':'non-scaling-stroke','data-m':q.c},MINI);});MINI.anel=el('circle',{fill:'none',stroke:'#ff3d00'},MINI);}
  const [x,y,w,h]=vbCont(PC[c].cont);MINI.setAttribute('viewBox',`${x} ${y} ${w} ${h}`);
  MINI.querySelectorAll('[data-m]').forEach(e=>{const on=e.dataset.m===c;e.setAttribute('fill',on?'#ff3d00':'#f3e3b3');e.setAttribute('stroke',on?'#fff':'#d2bd84');if(on)MINI.insertBefore(e,MINI.anel);});
  const pc=M.paises[c].c;MINI.anel.setAttribute('cx',pc[0]);MINI.anel.setAttribute('cy',pc[1]);MINI.anel.setAttribute('r',w/18);MINI.anel.setAttribute('stroke-width',w/120);return MINI;}

/* ---------- arranque ---------- */
atualizaInicio();
(async function arranca(){
  const bts=$$('[data-ir]');bts.forEach(b=>{b.disabled=true;b.style.opacity=.55;});const sub=$('.titulo p'),txt=sub.textContent;sub.textContent='A carregar o mapa-múndi… 🌍';
  // testa se as bandeiras chegam pelo primeiro servidor; se não, usa o segundo
  await new Promise(r=>{const i=new Image();i.onload=r;i.onerror=()=>{baseFlag=CDN.bandeiras[1];poeFlags();r();};i.src=CDN.bandeiras[0]+'pt.svg';setTimeout(r,6000);});
  try{M=await carregaMapa();}catch(e){sub.innerHTML='Não consegui carregar o mapa. Verifica a internet e <u>toca aqui</u> para tentar de novo.';sub.onclick=()=>location.reload();return;}
  criaMapa();sub.textContent=txt;bts.forEach(b=>{b.disabled=false;b.style.opacity='';});
})();
addEventListener('resize',()=>{if(ecraAtual==='mapa'&&svg)setVB(ajustaAspeto(vb));});
document.addEventListener('visibilitychange',()=>{if(document.hidden)calaVoz();});
})();
