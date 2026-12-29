/* Simão Dias 19 · Futebol 27 — desempate por penáltis (e desafio de penáltis).
   Cena desenhada em SVG: estádio à noite, baliza com rede, guarda-redes que mergulha,
   rematador visto de costas. Tu rematas (escolhes o sítio e a força) e defendes
   (escolhes para onde mergulhar). Feedback de mindset de crescimento. */
(function(){
'use strict';
var NS='http://www.w3.org/2000/svg';
var GL=290,GR=710,GT=170,GB=360,CXg=500; /* baliza */
var SPOT={x:500,y:548};
function el(t,a,p){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function rnd(a,b){return a+Math.random()*(b-a)}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}

var css=''+
'#pen{position:fixed;inset:0;z-index:15;display:none;background:#06102a;overflow:hidden;-webkit-user-select:none;user-select:none;touch-action:manipulation;font-family:"Russo One",system-ui,sans-serif}'+
'#pen.on{display:block}'+
'#pen svg.cena{position:absolute;inset:0;width:100%;height:100%}'+
'#pen .placar{position:absolute;top:max(8px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:10px;background:linear-gradient(180deg,#1b2a5c,#0b1430);border:3px solid #ffd23f;border-radius:18px;padding:6px 14px;color:#fff;box-shadow:0 8px 20px rgba(0,0,0,.5);z-index:3;white-space:nowrap}'+
'#pen .placar .eq{display:flex;align-items:center;gap:6px;font-size:clamp(14px,2.2vw,20px)}'+
'#pen .placar .bol{display:flex;gap:4px}'+
'#pen .placar .bol i{width:16px;height:16px;border-radius:50%;border:2px solid rgba(255,255,255,.6);display:block}'+
'#pen .placar .bol i.g{background:#2ecc71;border-color:#2ecc71;box-shadow:0 0 8px #2ecc71}'+
'#pen .placar .bol i.f{background:#ff4d6d;border-color:#ff4d6d}'+
'#pen .placar .res{font-size:clamp(22px,3.4vw,32px);color:#ffd23f;padding:0 6px}'+
'#pen .placar svg{display:block}'+
'#pen .msg{position:absolute;left:50%;top:22%;transform:translate(-50%,-50%) scale(.6);opacity:0;font-size:clamp(44px,9vw,96px);color:#ffd23f;-webkit-text-stroke:3px #3a2400;text-shadow:0 6px 0 #7a4a00,0 12px 24px rgba(0,0,0,.6);pointer-events:none;z-index:3;white-space:nowrap;transition:transform .35s cubic-bezier(.2,1.6,.4,1),opacity .25s}'+
'#pen .msg.on{transform:translate(-50%,-50%) scale(1);opacity:1}'+
'#pen .msg.az{color:#7cc4f5;-webkit-text-stroke-color:#0b2a50;text-shadow:0 6px 0 #0b2a50,0 12px 24px rgba(0,0,0,.6)}'+
'#pen .dica{position:absolute;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:center;z-index:3;width:min(900px,96vw)}'+
'#pen .dica .tx{background:rgba(8,18,48,.85);color:#fff;border:2px solid rgba(255,255,255,.3);border-radius:999px;padding:10px 20px;font-family:system-ui,sans-serif;font-weight:800;font-size:clamp(15px,2.3vw,20px);text-align:center}'+
'#pen .bt{border:0;border-radius:999px;padding:14px 26px;font:400 clamp(18px,2.8vw,26px) "Russo One",system-ui,sans-serif;color:#fff;background:linear-gradient(180deg,#ffb347,#ff6a3d);box-shadow:0 6px 0 #b0401a,0 10px 20px rgba(0,0,0,.4);cursor:pointer}'+
'#pen .bt:active{transform:translateY(4px);box-shadow:0 2px 0 #b0401a}'+
'#pen .bt.az{background:linear-gradient(180deg,#5ec8ff,#2f6fe0);box-shadow:0 6px 0 #1a4aa0,0 10px 20px rgba(0,0,0,.4)}'+
'#pen .bt.vd{background:linear-gradient(180deg,#35d07f,#14965a);box-shadow:0 6px 0 #0c6a3e,0 10px 20px rgba(0,0,0,.4)}'+
'#pen .forca{position:relative;width:min(420px,70vw);height:30px;border-radius:15px;background:linear-gradient(90deg,#ff4d6d 0,#ffd23f 22%,#2ecc71 40%,#2ecc71 60%,#ffd23f 78%,#ff4d6d 100%);border:3px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,.4)}'+
'#pen .forca i{position:absolute;top:-8px;width:8px;height:40px;margin-left:-4px;border-radius:4px;background:#fff;box-shadow:0 0 0 2px #0b1430,0 0 12px #fff}'+
'#pen .fim{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:4;background:rgba(4,10,30,.55)}'+
'#pen .fim .cx{background:#fff;color:#13233f;border-radius:28px;padding:22px 26px;text-align:center;width:min(560px,92vw);box-shadow:0 14px 40px rgba(0,0,0,.5);font-family:system-ui,sans-serif;animation:penEntra .5s cubic-bezier(.2,1.4,.4,1)}'+
'#pen .fim h3{margin:0 0 6px;font:400 clamp(26px,4.4vw,38px) "Russo One",system-ui,sans-serif}'+
'#pen .fim p{margin:6px 0;font-size:18px;font-weight:600}'+
'#pen .fim .bts{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:12px}'+
'#pen .conf{position:absolute;width:10px;height:16px;border-radius:2px;top:-20px;z-index:2;pointer-events:none;animation:penCai linear forwards}'+
'#pen .sair{position:absolute;top:max(8px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));width:48px;height:48px;border-radius:50%;border:0;background:rgba(0,0,0,.45);color:#fff;font-size:22px;z-index:4}'+
'#pen #pBola{transition:none}'+
'#pen #pGk{transition:transform .38s cubic-bezier(.2,.8,.3,1)}'+
'#pen #pRede{transform-origin:500px 265px;transition:transform .25s}'+
'#pen #pRede.bate{transform:scale(1.04,1.06)}'+
'#pen .zona{fill:rgba(255,255,255,0);stroke:none;cursor:pointer}'+
'#pen .zona.mira{fill:rgba(255,210,63,.18);stroke:#ffd23f;stroke-width:3;stroke-dasharray:10 8}'+
'#pen .alvo{animation:penAlvo 1s ease-in-out infinite;transform-box:fill-box;transform-origin:center}'+
'@keyframes penAlvo{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}'+
'@keyframes penCai{to{transform:translateY(110vh) rotate(720deg)}}'+
'@keyframes penEntra{from{transform:scale(.8);opacity:0}to{transform:none;opacity:1}}'+
'@keyframes penPisca{0%,100%{opacity:.55}50%{opacity:1}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

var root=document.createElement('div');root.id='pen';document.body.appendChild(root);

/* ---------- som ---------- */
var AC=null,somOn=true;
function ac(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function ruido(d,v,f,at){var a=ac();if(!a||!somOn)return;var n=a.createBuffer(1,a.sampleRate*d,a.sampleRate),c=n.getChannelData(0);for(var i=0;i<c.length;i++)c[i]=Math.random()*2-1;var s=a.createBufferSource();s.buffer=n;var fl=a.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f||900;fl.Q.value=.6;var g=a.createGain(),t=a.currentTime+(at||0);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(fl).connect(g).connect(a.destination);s.start(t);s.stop(t+d)}
function tom(f,d,tp,v,at,f2){var a=ac();if(!a||!somOn)return;var t=a.currentTime+(at||0),o=a.createOscillator(),g=a.createGain();o.type=tp||'triangle';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.2,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}
var SOM={apito:function(){tom(2200,.35,'square',.08);tom(2350,.35,'square',.05)},chuto:function(){tom(140,.18,'sine',.4,0,50);ruido(.12,.3,400)},golo:function(){ruido(2.4,.32,900);ruido(2,.18,2200,.15);[523,659,784,1047].forEach(function(f,i){tom(f,.3,'triangle',.15,i*.1)})},defesa:function(){ruido(.25,.3,300);ruido(1.4,.2,700,.15)},oh:function(){ruido(1.2,.22,500)}};

/* ---------- desenho ---------- */
function figCostas(g,o){ /* rematador visto de costas */
  var s=o.s||1,c1=o.c1,c2=o.c2,pele=o.pele||'#e9b48a',cab=o.cabelo||'#3a2416',bot=o.botas||'#111';
  var f=el('g',{},g);
  el('ellipse',{cx:0,cy:4,rx:44*s,ry:10*s,fill:'rgba(0,0,0,.35)'},f);
  el('rect',{x:-26*s,y:-70*s,width:18*s,height:70*s,rx:8*s,fill:pele},f);el('rect',{x:8*s,y:-70*s,width:18*s,height:70*s,rx:8*s,fill:pele},f);
  el('rect',{x:-27*s,y:-46*s,width:20*s,height:30*s,rx:5*s,fill:c2},f);el('rect',{x:7*s,y:-46*s,width:20*s,height:30*s,rx:5*s,fill:c2},f);
  el('rect',{x:-30*s,y:-8*s,width:24*s,height:12*s,rx:6*s,fill:bot},f);el('rect',{x:6*s,y:-8*s,width:24*s,height:12*s,rx:6*s,fill:bot},f);
  el('path',{d:'M'+(-34*s)+' '+(-110*s)+' L'+(34*s)+' '+(-110*s)+' L'+(30*s)+' '+(-66*s)+' L'+(-30*s)+' '+(-66*s)+'Z',fill:c2},f);
  el('path',{d:'M'+(-40*s)+' '+(-196*s)+' Q0 '+(-212*s)+' '+(40*s)+' '+(-196*s)+' L'+(36*s)+' '+(-108*s)+' L'+(-36*s)+' '+(-108*s)+'Z',fill:c1,stroke:'rgba(0,0,0,.25)','stroke-width':2},f);
  el('rect',{x:-58*s,y:-194*s,width:20*s,height:66*s,rx:9*s,fill:c1,transform:'rotate(12 '+(-48*s)+' '+(-194*s)+')'},f);
  el('rect',{x:38*s,y:-194*s,width:20*s,height:66*s,rx:9*s,fill:c1,transform:'rotate(-12 '+(48*s)+' '+(-194*s)+')'},f);
  el('circle',{cx:-56*s,cy:-122*s,r:9*s,fill:pele},f);el('circle',{cx:56*s,cy:-122*s,r:9*s,fill:pele},f);
  if(o.nome){var t=el('text',{x:0,y:-176*s,'text-anchor':'middle','font-family':'"Russo One",Arial,sans-serif','font-size':15*s,fill:c2},f);t.textContent=o.nome}
  var n=el('text',{x:0,y:-128*s,'text-anchor':'middle','font-family':'"Russo One",Arial,sans-serif','font-size':42*s,fill:c2,stroke:'rgba(0,0,0,.25)','stroke-width':1},f);n.textContent=o.num||'';
  el('rect',{x:-10*s,y:-214*s,width:20*s,height:14*s,fill:pele},f);
  el('circle',{cx:0,cy:-236*s,r:26*s,fill:pele},f);
  el('path',{d:'M'+(-27*s)+' '+(-236*s)+' Q'+(-28*s)+' '+(-266*s)+' 0 '+(-266*s)+' Q'+(28*s)+' '+(-266*s)+' '+(27*s)+' '+(-236*s)+' Q'+(20*s)+' '+(-222*s)+' 0 '+(-220*s)+' Q'+(-20*s)+' '+(-222*s)+' '+(-27*s)+' '+(-236*s)+'Z',fill:cab},f);
  return f;
}
function guardaRedes(g,o){ /* de frente, braços abertos */
  var c=o.c||'#16c172',pele=o.pele||'#d9a27a';
  var f=el('g',{id:'pGk'},g);
  var corpo=el('g',{},f);
  el('ellipse',{cx:0,cy:2,rx:40,ry:8,fill:'rgba(0,0,0,.35)'},corpo);
  el('rect',{x:-22,y:-52,width:15,height:52,rx:7,fill:'#222'},corpo);el('rect',{x:7,y:-52,width:15,height:52,rx:7,fill:'#222'},corpo);
  el('rect',{x:-24,y:-6,width:19,height:9,rx:4,fill:'#111'},corpo);el('rect',{x:5,y:-6,width:19,height:9,rx:4,fill:'#111'},corpo);
  el('rect',{x:-26,y:-80,width:52,height:32,rx:8,fill:'#1a1a1a'},corpo);
  el('path',{d:'M-30 -146 Q0 -156 30 -146 L28 -78 L-28 -78Z',fill:c,stroke:'rgba(0,0,0,.3)','stroke-width':2},corpo);
  el('path',{d:'M-28 -140 L-62 -176 M28 -140 L62 -176',stroke:c,'stroke-width':16,'stroke-linecap':'round'},corpo);
  el('circle',{cx:-66,cy:-182,r:13,fill:'#fff',stroke:'#ff6a3d','stroke-width':4},corpo);el('circle',{cx:66,cy:-182,r:13,fill:'#fff',stroke:'#ff6a3d','stroke-width':4},corpo);
  el('rect',{x:-7,y:-162,width:14,height:12,fill:pele},corpo);
  el('circle',{cx:0,cy:-178,r:20,fill:pele},corpo);
  el('path',{d:'M-21 -180 Q-20 -202 0 -202 Q20 -202 21 -180 Q12 -192 0 -192 Q-12 -192 -21 -180Z',fill:'#2a1a10'},corpo);
  el('circle',{cx:-7,cy:-178,r:2.6,fill:'#111'},corpo);el('circle',{cx:7,cy:-178,r:2.6,fill:'#111'},corpo);
  el('path',{d:'M-7 -168 Q0 -164 7 -168',stroke:'#7a3a2a','stroke-width':2.5,fill:'none','stroke-linecap':'round'},corpo);
  return f;
}
function bola(g){var b=el('g',{id:'pBola'},g);
  el('ellipse',{id:'pSombra',cx:0,cy:18,rx:22,ry:6,fill:'rgba(0,0,0,.45)'},b);
  var bb=el('g',{id:'pBB'},b);
  el('circle',{r:22,fill:'#fff',stroke:'#1d2230','stroke-width':2.5},bb);
  el('path',{d:'M0 -9 L8.5 -3 L5.3 7 L-5.3 7 L-8.5 -3Z',fill:'#1d2230'},bb);
  el('path',{d:'M0 -9 L0 -21 M8.5 -3 L20 -7 M5.3 7 L12 17 M-5.3 7 L-12 17 M-8.5 -3 L-20 -7',stroke:'#1d2230','stroke-width':2.5},bb);
  el('circle',{cx:-8,cy:-10,r:6,fill:'rgba(255,255,255,.7)'},bb);
  return b}

function cena(svg,A,B){
  var d=el('defs',{},svg);
  var lg=el('linearGradient',{id:'pCeu',x1:0,y1:0,x2:0,y2:1},d);el('stop',{offset:0,'stop-color':'#050a22'},lg);el('stop',{offset:1,'stop-color':'#1a2a6a'},lg);
  var rg=el('radialGradient',{id:'pLuz'},d);el('stop',{offset:0,'stop-color':'#fff'},rg);el('stop',{offset:.25,'stop-color':'rgba(255,248,220,.7)'},rg);el('stop',{offset:1,'stop-color':'rgba(255,248,220,0)'},rg);
  var gg=el('linearGradient',{id:'pRelva',x1:0,y1:0,x2:0,y2:1},d);el('stop',{offset:0,'stop-color':'#1f7a36'},gg);el('stop',{offset:1,'stop-color':'#2fae4f'},gg);
  var vg=el('radialGradient',{id:'pVin',cx:.5,cy:.55,r:.75},d);el('stop',{offset:.6,'stop-color':'rgba(0,0,0,0)'},vg);el('stop',{offset:1,'stop-color':'rgba(0,0,0,.55)'},vg);
  var pt=el('pattern',{id:'pNet',width:14,height:14,patternUnits:'userSpaceOnUse'},d);el('path',{d:'M0 0 L14 14 M14 0 L0 14',stroke:'rgba(255,255,255,.55)','stroke-width':1.3},pt);
  el('rect',{x:-200,y:-100,width:1400,height:800,fill:'url(#pCeu)'},svg);
  /* bancadas */
  el('path',{d:'M-200 40 L1200 40 L1200 250 L-200 250Z',fill:'#141d44'},svg);
  var cr=el('g',{},svg),cols=[A.c1,A.c2,B.c1,B.c2,'#fff','#ffd23f'];
  for(var y=58;y<240;y+=13){for(var x=-190+((y/13)%2)*7;x<1190;x+=14){el('circle',{cx:x+rnd(-2,2),cy:y+rnd(-2,2),r:4.6,fill:cols[Math.floor(Math.random()*cols.length)],opacity:rnd(.55,.95)},cr)}}
  cr.setAttribute('style','animation:penPisca 1.6s ease-in-out infinite');
  el('rect',{x:-200,y:30,width:1400,height:14,fill:'#0b1230'},svg);
  /* painéis publicitários */
  var pb=el('g',{},svg);var txt=['SIMÃO DIAS 19','FUTEBOL 27','FAIR PLAY','TREINO + ESFORÇO','JOGOS DO SIMÃO'];
  for(var i=0;i<7;i++){var px=-180+i*200;el('rect',{x:px,y:246,width:196,height:34,fill:i%2?'#1565c0':'#e63946'},pb);var tt=el('text',{x:px+98,y:269,'text-anchor':'middle','font-family':'"Russo One",Arial','font-size':15,fill:'#fff'},pb);tt.textContent=txt[i%txt.length]}
  /* holofotes */
  [[60,10],[940,10],[300,0],[700,0]].forEach(function(p){el('circle',{cx:p[0],cy:p[1],r:120,fill:'url(#pLuz)',opacity:.75},svg)});
  /* relva */
  el('path',{d:'M-200 280 L1200 280 L1200 700 L-200 700Z',fill:'url(#pRelva)'},svg);
  for(var k=0;k<8;k++){var y0=280+k*k*7,y1=280+(k+1)*(k+1)*7;if(k%2)el('rect',{x:-200,y:y0,width:1400,height:y1-y0,fill:'rgba(255,255,255,.05)'},svg)}
  /* linhas: pequena área e grande área */
  var ln={stroke:'rgba(255,255,255,.85)','stroke-width':4,fill:'none'};
  el('path',Object.assign({d:'M-200 362 L1200 362'},ln),svg);
  el('path',Object.assign({d:'M210 362 L150 450 L850 450 L790 362'},ln),svg);
  el('path',Object.assign({d:'M40 362 L-80 640 M960 362 L1080 640'},ln),svg);
  el('ellipse',{cx:SPOT.x,cy:SPOT.y+16,rx:9,ry:4,fill:'#fff'},svg);
  /* baliza: rede de fundo, laterais, postes */
  var rede=el('g',{id:'pRede'},svg);
  el('path',{d:'M'+(GL+30)+' '+(GT-22)+' L'+(GR-30)+' '+(GT-22)+' L'+(GR-30)+' '+(GB-10)+' L'+(GL+30)+' '+(GB-10)+'Z',fill:'url(#pNet)',stroke:'rgba(255,255,255,.5)','stroke-width':2},rede);
  el('path',{d:'M'+GL+' '+GT+' L'+(GL+30)+' '+(GT-22)+' L'+(GL+30)+' '+(GB-10)+' L'+GL+' '+GB+'Z',fill:'url(#pNet)',opacity:.8},rede);
  el('path',{d:'M'+GR+' '+GT+' L'+(GR-30)+' '+(GT-22)+' L'+(GR-30)+' '+(GB-10)+' L'+GR+' '+GB+'Z',fill:'url(#pNet)',opacity:.8},rede);
  el('path',{d:'M'+GL+' '+GT+' L'+(GL+30)+' '+(GT-22)+' L'+(GR-30)+' '+(GT-22)+' L'+GR+' '+GT+'Z',fill:'url(#pNet)',opacity:.8},rede);
  el('path',{d:'M'+(GL-4)+' '+(GB+2)+' L'+(GL-4)+' '+(GT-4)+' L'+(GR+4)+' '+(GT-4)+' L'+(GR+4)+' '+(GB+2),stroke:'#fff','stroke-width':11,fill:'none','stroke-linejoin':'round'},svg);
  el('path',{d:'M'+(GL+1)+' '+(GB+2)+' L'+(GL+1)+' '+(GT+1)+' L'+(GR-1)+' '+(GT+1)+' L'+(GR-1)+' '+(GB+2),stroke:'rgba(0,0,0,.18)','stroke-width':3,fill:'none'},svg);
}

/* ---------- jogo ---------- */
var P=null;
function start(o){
  somOn=o.som!==false;ac();
  var A=o.A,B=o.B;
  P={o:o,A:A,B:B,res:[[],[]],vez:0,ronda:0,fase:'',alvo:null,dif:o.dif==null?1:o.dif,tk:(P?P.tk:0)+1,feitos:0,defesas:0};
  root.innerHTML='';
  var svg=el('svg',{class:'cena',viewBox:'0 0 1000 620',preserveAspectRatio:'xMidYMid slice'},root);
  cena(svg,A,B);
  P.svg=svg;
  P.gkLayer=el('g',{},svg);
  P.zonas=el('g',{},svg);
  P.atirLayer=el('g',{},svg);
  P.bolaLayer=el('g',{},svg);
  el('rect',{x:-200,y:-100,width:1400,height:800,fill:'url(#pVin)','pointer-events':'none'},svg);
  root.insertAdjacentHTML('beforeend','<div class="placar"><div class="eq">'+(A.crest||'')+'<span>'+esc(A.short||A.name)+'</span></div><div class="bol" id="pB0"></div><div class="res" id="pRes">0 - 0</div><div class="bol" id="pB1"></div><div class="eq"><span>'+esc(B.short||B.name)+'</span>'+(B.crest||'')+'</div></div><div class="msg" id="pMsg"></div><div class="dica" id="pDica"></div>'+(o.sair?'<button class="sair" id="pSair" aria-label="Sair">✕</button>':''));
  if(o.sair)document.getElementById('pSair').onclick=function(){P.tk++;fecha();o.sair()};
  root.classList.add('on');
  placar();
  fala('Desempate por penáltis! Respira fundo e confia no teu treino.');
  setTimeout(function(){proximo()},900);
}
function fecha(){root.classList.remove('on');root.innerHTML=''}
function fala(t){try{if(P&&P.o.say)P.o.say(t,true)}catch(e){}}
function placar(){
  for(var t=0;t<2;t++){var h='',r=P.res[t],n=Math.max(5,r.length);for(var i=0;i<n;i++)h+='<i class="'+(r[i]===true?'g':r[i]===false?'f':'')+'"></i>';document.getElementById('pB'+t).innerHTML=h}
  document.getElementById('pRes').textContent=golos(0)+' - '+golos(1);
}
function golos(t){return P.res[t].filter(function(x){return x}).length}
function decidido(){
  var a=golos(0),b=golos(1),na=P.res[0].length,nb=P.res[1].length;
  if(na<=5&&nb<=5){var ra=5-na,rb=5-nb;if(a+ra<b||b+rb<a)return true;if(na===5&&nb===5)return a!==b;return false}
  return na===nb&&a!==b;
}
function msg(t,az){var m=document.getElementById('pMsg');m.textContent=t;m.className='msg on'+(az?' az':'');setTimeout(function(){if(m)m.className='msg'+(az?' az':'')},1500)}
function dica(h){document.getElementById('pDica').innerHTML=h}
function limpa(){P.gkLayer.innerHTML='';P.zonas.innerHTML='';P.atirLayer.innerHTML='';P.bolaLayer.innerHTML=''}

function proximo(){if(!P)return;
  if(decidido()){fim();return}
  var t=P.res[0].length<=P.res[1].length?0:1;P.vez=t;limpa();
  var eu=t===0,A=P.A,B=P.B;
  var gkc=eu?(B.gk||'#16c172'):(A.gk||'#9aa4ad');
  var gk=guardaRedes(P.gkLayer,{c:gkc});gk.setAttribute('transform','translate(500,'+(GB-4)+') scale(.8)');P.gk=gk;
  var sh=eu?{c1:A.c1,c2:A.c2,num:P.o.heroN||19,nome:P.o.heroName||'SIMÃO',botas:'#ff5fa2',cabelo:'#3a2416'}:{c1:B.c1,c2:B.c2,num:[9,10,7,11,8][P.res[1].length%5],cabelo:pick(['#1a1a1a','#5a3a1f','#c9a04a'])};
  sh.s=.95;var at=figCostas(P.atirLayer,sh);at.setAttribute('transform','translate(410,690)');P.atir=at;
  var b=bola(P.bolaLayer);b.setAttribute('transform','translate('+SPOT.x+','+SPOT.y+')');P.bola=b;
  if(eu)vezRematar();else vezDefender();
}
/* ---- tu rematas ---- */
function vezRematar(){
  P.fase='mira';P.alvo=null;
  var z=el('rect',{class:'zona',x:GL,y:GT,width:GR-GL,height:GB-GT},P.zonas);
  var mira=el('g',{},P.zonas);P.mira=mira;
  P.svg.onclick=function(e){if(P.fase!=='mira'&&P.fase!=='forca')return;var p=pt(e);if(p.x<GL+10||p.x>GR-10||p.y<GT+8||p.y>GB-6)return;P.alvo=p;desenhaMira();if(P.fase==='mira')barraForca()};
  dica('<span class="tx">👉 Toca na baliza no sítio onde queres rematar</span>');
  if(P.res[0].length===0)fala('Toca na baliza para escolher onde rematar.');
}
function desenhaMira(){P.mira.innerHTML='';var a=P.alvo;var g=el('g',{class:'alvo'},P.mira);el('circle',{cx:a.x,cy:a.y,r:24,fill:'rgba(255,210,63,.25)',stroke:'#ffd23f','stroke-width':4},g);el('path',{d:'M'+(a.x-34)+' '+a.y+' L'+(a.x-12)+' '+a.y+' M'+(a.x+12)+' '+a.y+' L'+(a.x+34)+' '+a.y+' M'+a.x+' '+(a.y-34)+' L'+a.x+' '+(a.y-12)+' M'+a.x+' '+(a.y+12)+' L'+a.x+' '+(a.y+34),stroke:'#ffd23f','stroke-width':4},g)}
function pt(e){var s=P.svg,p=s.createSVGPoint();var t=e.touches&&e.touches[0]||e;p.x=t.clientX;p.y=t.clientY;var m=s.getScreenCTM();return m?p.matrixTransform(m.inverse()):{x:0,y:0}}
function barraForca(){
  P.fase='forca';
  dica('<div class="forca" id="pForca"><i id="pAg" style="left:0%"></i></div><button class="bt" id="pRem">⚽ REMATA!</button><span class="tx" style="width:100%">Para a agulha no verde! Podes mudar o sítio antes de rematar.</span>');
  var t0=performance.now(),my=P.tk,vel=P.dif>=2?1.5:P.dif===0?0.85:1.15;
  function anda(now){if(!P||P.tk!==my||P.fase!=='forca')return;var x=((now-t0)/1000*vel)%2;P.forca=x<1?x:2-x;var ag=document.getElementById('pAg');if(ag)ag.style.left=(P.forca*100)+'%';requestAnimationFrame(anda)}
  requestAnimationFrame(anda);
  document.getElementById('pRem').onclick=function(e){e.stopPropagation();if(P.fase!=='forca')return;P.fase='voo';rematar(P.forca)};
}
function rematar(f){
  dica('');var a={x:P.alvo.x,y:P.alvo.y},d=Math.abs(f-.5);
  var fora=false;
  if(d>.4){fora=true;if(Math.random()<.5)a.y=GT-rnd(40,90);else a.x+=(a.x<CXg?-1:1)*rnd(90,150)}
  else if(d>.2){a.x+=rnd(-45,45);a.y+=rnd(-35,35);if(a.x<GL+4||a.x>GR-4||a.y<GT+4)fora=true}
  /* guarda-redes adversário escolhe lado */
  var lado=Math.random()<.34?'C':(Math.random()<.5?'E':'D');
  var acerta=[.3,.4,.5][P.dif]||.4;var zona=a.x<430?'E':a.x>570?'D':'C';
  if(Math.random()<acerta)lado=zona;
  corrida(function(){
    var def=!fora&&lado===zona&&!(canto(a)&&Math.random()<.55);
    mergulha(lado,a.y);
    voa(a,def,function(){
      var golo=!fora&&!def;
      P.res[0].push(golo);P.feitos+=golo?1:0;placar();
      if(golo){SOM.golo();bateRede();msg('GOLO!');confetes(P.A);fala(pick(['Golo! Escolheste o sítio e rematas com confiança!','Golo! O treino de remate está a dar frutos!','Golo! Calma e concentração!']))}
      else if(def){SOM.defesa();msg('DEFENDEU!',true);fala(pick(['O guarda-redes defendeu. Para a próxima tenta outro canto. Errar faz parte!','Boa tentativa! Os cantos de cima são mais difíceis de defender.']))}
      else{SOM.oh();msg('FORA!',true);fala(pick(['Foi por fora. Tenta parar a agulha no verde, com calma!','Quase! Respira fundo e tenta outra vez.']))}
      setTimeout(proximo,2300);
    });
  });
}
function canto(a){return a.y<GT+55&&(a.x<GL+90||a.x>GR-90)}
/* ---- tu defendes ---- */
function vezDefender(){
  P.fase='defesa';
  var alvo={x:rnd(GL+40,GR-40),y:rnd(GT+30,GB-30)};
  if(Math.random()<.5)alvo.x=Math.random()<.5?rnd(GL+30,GL+120):rnd(GR-120,GR-30);
  var fora=Math.random()<.12;P.alvoB=alvo;P.foraB=fora;
  var zona=alvo.x<430?'E':alvo.x>570?'D':'C';P.zonaB=zona;
  /* pista: o corpo do rematador inclina para o lado do remate (quase sempre) */
  var pista=Math.random()<.7?zona:pick(['E','C','D']);
  var ang=pista==='E'?-7:pista==='D'?7:0;P.atir.setAttribute('transform','translate(410,690) rotate('+ang+' 0 -120)');
  var h='<button class="bt az" data-l="E">⬅️ Esquerda</button><button class="bt az" data-l="C">⬆️ Meio</button><button class="bt az" data-l="D">Direita ➡️</button><span class="tx" style="width:100%">🧤 Tu és o guarda-redes! Olha para o corpo do rematador e escolhe para onde mergulhar.</span>';
  dica(h);
  if(P.res[1].length===0)fala('Agora és tu o guarda-redes! Olha para o corpo do rematador.');
  [].forEach.call(document.querySelectorAll('#pDica [data-l]'),function(b){b.onclick=function(e){e.stopPropagation();if(P.fase!=='defesa')return;P.fase='voo';defender(b.getAttribute('data-l'))}});
  P.svg.onclick=function(e){if(P.fase!=='defesa')return;var p=pt(e);if(p.y<GT-30||p.y>GB+40)return;P.fase='voo';defender(p.x<430?'E':p.x>570?'D':'C')};
}
function defender(lado){
  dica('');var a={x:P.alvoB.x,y:P.alvoB.y},fora=P.foraB;
  if(fora){if(Math.random()<.5)a.y=GT-rnd(40,80);else a.x+=(a.x<CXg?-1:1)*rnd(90,140)}
  corrida(function(){
    var def=!fora&&lado===P.zonaB&&!(canto(a)&&Math.random()<.35);
    mergulha(lado,a.y);
    voa(a,def,function(){
      var golo=!fora&&!def;
      P.res[1].push(golo);if(def)P.defesas++;placar();
      if(def){SOM.defesa();msg('GRANDE DEFESA!');confetes(P.A);fala(pick(['Grande defesa! Leste bem o corpo do rematador!','Defendeste! Estiveste mesmo atento!']))}
      else if(golo){SOM.oh();msg('Golo deles',true);fala(pick(['Golo deles. Observa o corpo do rematador e tenta outra vez!','Marcaram. Cabeça erguida, o próximo é teu!']))}
      else{SOM.oh();msg('FORA!');fala('Foi por fora! A pressão também conta. Boa concentração!')}
      setTimeout(proximo,2300);
    });
  });
}
/* ---- animações ---- */
function corrida(cb){
  var a=P.atir,t0=performance.now(),my=P.tk,base=P.atir.getAttribute('transform')||'';
  var rot=/rotate\(([^)]*)\)/.exec(base);rot=rot?' rotate('+rot[1]+')':'';
  function f(now){if(!P||P.tk!==my)return;var k=Math.min(1,(now-t0)/550);var x=410+(462-410)*k,y=690+(620-690)*k,bob=Math.sin(k*Math.PI*4)*6;
    a.setAttribute('transform','translate('+x+','+(y+bob)+')'+rot);
    if(k<1)requestAnimationFrame(f);else{SOM.chuto();cb()}}
  requestAnimationFrame(f);
}
function mergulha(lado,ay){
  var alto=ay<GT+80;
  var tr=lado==='E'?'translate(400,'+(alto?GB-30:GB-6)+') rotate('+(alto?-62:-80)+') scale(.8)':lado==='D'?'translate(600,'+(alto?GB-30:GB-6)+') rotate('+(alto?62:80)+') scale(.8)':'translate(500,'+(alto?GB-34:GB-4)+') scale(.8)';
  setTimeout(function(){if(P&&P.gk)P.gk.setAttribute('transform',tr)},90);
}
function voa(a,def,cb){
  var b=P.bola,bb=b.querySelector('#pBB'),so=b.querySelector('#pSombra'),t0=performance.now(),dur=480,my=P.tk;
  var x0=SPOT.x,y0=SPOT.y,ctl=rnd(-40,40);
  var fimX=a.x,fimY=a.y;if(def){fimX=a.x+(a.x<CXg?40:-40)*.5;fimY=a.y}
  function f(now){if(!P||P.tk!==my)return;var k=Math.min(1,(now-t0)/dur),e=1-(1-k)*(1-k);
    var x=x0+(fimX-x0)*e+ctl*Math.sin(Math.PI*e),y=y0+(fimY-y0)*e-60*Math.sin(Math.PI*e)*(1-e*.5);
    var s=1-.55*e;b.setAttribute('transform','translate('+x+','+y+')');bb.setAttribute('transform','scale('+s+') rotate('+(e*540)+')');
    so.setAttribute('transform','translate(0,'+((y0+(GB-y0)*e)-y)+') scale('+s+')');so.setAttribute('opacity',String(.6-.3*e));
    if(k<1)requestAnimationFrame(f);else if(def){ressalto(x,y,cb)}else cb()}
  requestAnimationFrame(f);
}
function ressalto(x,y,cb){var b=P.bola,t0=performance.now(),my=P.tk,vx=(x<CXg?-1:1)*rnd(160,260),vy=-120;
  function f(now){if(!P||P.tk!==my)return;var k=(now-t0)/1000;var nx=x+vx*k,ny=y+vy*k+300*k*k;b.setAttribute('transform','translate('+nx+','+Math.min(ny,GB+40)+')');if(k<.6)requestAnimationFrame(f);else cb()}
  requestAnimationFrame(f)}
function bateRede(){var r=document.getElementById('pRede');if(!r)return;r.classList.add('bate');setTimeout(function(){r.classList.remove('bate')},260)}
function confetes(T){var cs=[T.c1,T.c2,'#ffd23f','#fff','#ff4d6d'];for(var i=0;i<40;i++){var c=document.createElement('i');c.className='conf';c.style.left=rnd(0,100)+'%';c.style.background=cs[i%cs.length];c.style.animationDuration=rnd(1.6,3)+'s';c.style.animationDelay=rnd(0,.4)+'s';root.appendChild(c);(function(c){setTimeout(function(){c.remove()},3600)})(c)}}

function fim(){
  var a=golos(0),b=golos(1),ganhou=a>b;P.fase='fim';limpa();dica('');
  if(ganhou){confetes(P.A);setTimeout(function(){confetes(P.A)},600);SOM.golo()}
  var esforco='Marcaste '+P.feitos+(P.feitos===1?' penálti':' penáltis')+' e fizeste '+P.defesas+(P.defesas===1?' defesa':' defesas')+'.';
  var res={win:ganhou?0:1,pens:[a,b]};
  fala(ganhou?'Ganhaste nos penáltis! Mantiveste a calma em cada remate!':'Perderam nos penáltis. Foste corajoso em cada remate. Cada desempate é treino!');
  if(P.o.modo==='cup'){msg(ganhou?'VITÓRIA!':'Quase...',!ganhou);var my=P.tk;setTimeout(function(){if(!P||P.tk!==my)return;fecha();P.o.onEnd(res)},2600);return}
  root.insertAdjacentHTML('beforeend','<div class="fim"><div class="cx"><h3>'+(ganhou?'Ganhaste! 🏆':'Quase! 💪')+'</h3><p style="font-size:26px">'+a+' - '+b+'</p><p>'+esforco+'</p><p>'+(ganhou?'Mantiveste a calma e confiaste no teu treino!':'Foste corajoso em cada remate. Cada desafio é treino, e o treino faz-te melhor!')+'</p><div class="bts"><button class="bt vd" id="pOutra">🔁 Outra vez</button><button class="bt az" id="pMenu">🏠 Menu</button></div></div></div>');
  document.getElementById('pOutra').onclick=function(){start(P.o)};
  document.getElementById('pMenu').onclick=function(){P.tk++;fecha();P.o.onEnd(res)};
}
window.Penaltis={start:start,fecha:fecha,get estado(){return P&&{fase:P.fase,res:P.res,vez:P.vez}}};
})();
