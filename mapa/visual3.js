/* Mapa do Mundo da Bola — camada visual v3: ecrã inicial vivo, nível de explorador,
   nuvens sobre o mapa e caderneta com a forma de cada país por descobrir.
   Funciona por cima de jogo.js e visual2.js sem mudar a lógica do jogo. */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var COR={EU:'#7cc4f5',AF:'#ffbd5c',SA:'#8fdc82',NA:'#ff92a8',AS:'#ffdc66',OC:'#bc9cff'};

var css=''+
/* ecrã inicial */
'#inicio .v3-ceu{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}'+
'#inicio .v3-sol{position:absolute;top:-120px;left:50%;width:520px;height:520px;margin-left:-260px;border-radius:50%;background:radial-gradient(circle,rgba(255,240,170,.55),rgba(255,210,90,.18) 40%,rgba(255,210,90,0) 70%);animation:v3pulso 5s ease-in-out infinite alternate}'+
'#inicio .v3-raios{position:absolute;top:-500px;left:50%;width:1200px;height:1200px;margin-left:-600px;background:repeating-conic-gradient(rgba(255,255,255,.07) 0 8deg,rgba(255,255,255,0) 8deg 20deg);border-radius:50%;animation:v3gira 80s linear infinite;-webkit-mask:radial-gradient(circle,#000 20%,transparent 60%);mask:radial-gradient(circle,#000 20%,transparent 60%)}'+
'#inicio .v3-bola{position:absolute;bottom:-60px;font-size:28px;opacity:.55;animation:v3sobe linear infinite}'+
'#inicio .v3-brilho{position:absolute;width:6px;height:6px;border-radius:50%;background:#fff;box-shadow:0 0 10px 3px rgba(255,255,255,.8);animation:v3pisca 2.4s ease-in-out infinite}'+
'#inicio .v3-aviao{position:absolute;top:24%;left:-260px;display:flex;align-items:center;gap:0;animation:v3voa 26s linear infinite;animation-delay:2s;filter:drop-shadow(0 6px 6px rgba(0,0,0,.25))}'+
'#inicio .v3-aviao .fx{background:linear-gradient(90deg,#ffd23f,#ff8a00);color:#5a2a00;font:700 15px Fredoka,system-ui,sans-serif;padding:5px 14px 5px 12px;border-radius:8px 4px 4px 8px;white-space:nowrap;transform-origin:right center;animation:v3bandeira .5s ease-in-out infinite alternate}'+
'#inicio .v3-aviao .fio{width:26px;height:2px;background:rgba(255,255,255,.8)}'+
'#inicio .v3-aviao .av{font-size:40px;transform:scaleX(-1)}'+
'#inicio .titulo,#inicio .menu,#inicio .niveis,#inicio .rodape,#inicio .v3-rank{position:relative;z-index:2}'+
'.bt-modo::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.45),transparent);transform:skewX(-18deg);animation:v3passa 5s ease-in-out infinite;pointer-events:none}'+
'.bt-modo.m2::after{animation-delay:1.2s}.bt-modo.m3::after{animation-delay:2.4s}.bt-modo.m4::after{animation-delay:3.6s}'+
'.bt-modo .ic{display:inline-block;animation:v3salta 2.6s ease-in-out infinite}'+
'.bt-modo.m2 .ic{animation-delay:.4s}.bt-modo.m3 .ic{animation-delay:.8s}.bt-modo.m4 .ic{animation-delay:1.2s}'+
/* nível de explorador */
'.v3-rank{display:flex;align-items:center;gap:12px;margin:10px auto 0;padding:8px 16px 8px 10px;border-radius:999px;background:rgba(5,25,80,.45);border:2px solid rgba(255,255,255,.3);box-shadow:0 6px 18px rgba(0,0,0,.25);max-width:min(560px,92vw);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}'+
'.v3-rank .med{width:48px;height:48px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:28px;background:radial-gradient(circle at 35% 30%,#fff8c4,#ffcc00 45%,#d08a00);box-shadow:0 3px 0 #8a5a00,inset 0 2px 3px rgba(255,255,255,.7);flex:none}'+
'.v3-rank .tx{display:flex;flex-direction:column;flex:1;min-width:0}'+
'.v3-rank .tx b{font-size:18px;line-height:1.1}.v3-rank .tx small{font-size:13px;opacity:.9}'+
'.v3-rank .br{height:9px;border-radius:9px;background:rgba(255,255,255,.2);margin-top:5px;overflow:hidden}'+
'.v3-rank .br i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#7CFC00,#ffd23f);box-shadow:0 0 8px rgba(255,230,80,.8)}'+
/* mapa: sombras de nuvens a passar e alfinetes a saltar */
'.mapa-wrap .v3-nuv{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:1}'+
'.mapa-wrap .v3-nuv i{position:absolute;border-radius:50%;background:radial-gradient(ellipse,rgba(255,255,255,.55),rgba(255,255,255,0) 70%);animation:v3deriva linear infinite}'+
'.mapa-wrap .v3-nuv i.s{background:radial-gradient(ellipse,rgba(0,30,80,.16),rgba(0,30,80,0) 70%)}'+
'.mapa-wrap .v3-vin{position:absolute;inset:0;pointer-events:none;z-index:1;box-shadow:inset 0 0 90px rgba(0,30,90,.45)}'+
'.mapa-wrap .painel,.mapa-wrap .banner{z-index:3}'+
'.pin{animation:v3pin 1.4s ease-in-out infinite}'+
/* caderneta: a forma do país por descobrir */
'.mini.v3s{border:3px solid rgba(255,255,255,.28);background:linear-gradient(160deg,rgba(255,255,255,.16),rgba(255,255,255,.04));box-shadow:inset 0 0 0 2px rgba(0,0,0,.06)}'+
'.mini.v3s svg{width:84%;height:62%;filter:drop-shadow(0 3px 0 rgba(0,0,0,.25))}'+
'.mini.v3s svg path{fill:var(--c);stroke:#fff;stroke-width:1.6;vector-effect:non-scaling-stroke;opacity:.85}'+
'.mini.v3s .q{position:absolute;top:6px;right:9px;font-size:22px;opacity:.85}'+
'.mini.v3s .lab{font-weight:700}'+
'.mini.v3s .dica{font-size:12px;opacity:.8}'+
'.mini.tem{animation:v3entra .5s ease-out both}'+
'.mini.tem.ouro .in,.mini.tem.prata .in{position:relative;overflow:hidden}'+
'.mini.tem.ouro .in::after,.mini.tem.prata .in::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.7) 48%,transparent 60%);animation:holo 3.2s infinite;pointer-events:none}'+
'.v3-prog{margin:0 14px 10px;height:12px;border-radius:12px;background:rgba(255,255,255,.18);overflow:hidden;flex:none}'+
'.v3-prog i{display:block;height:100%;background:linear-gradient(90deg,#ffd23f,#ff8a00);border-radius:12px;transition:width .6s}'+
'@keyframes v3pulso{from{transform:scale(.92);opacity:.8}to{transform:scale(1.08);opacity:1}}'+
'@keyframes v3gira{to{transform:rotate(360deg)}}'+
'@keyframes v3sobe{from{transform:translateY(0) rotate(0)}to{transform:translateY(-115vh) rotate(540deg)}}'+
'@keyframes v3pisca{0%,100%{opacity:0;transform:scale(.4)}50%{opacity:1;transform:scale(1)}}'+
'@keyframes v3voa{0%{transform:translateX(0) translateY(0)}50%{transform:translateX(calc(50vw + 130px)) translateY(-18px)}100%{transform:translateX(calc(100vw + 520px)) translateY(0)}}'+
'@keyframes v3bandeira{from{transform:skewY(-2deg)}to{transform:skewY(2deg)}}'+
'@keyframes v3passa{0%,60%{left:-60%}85%,100%{left:130%}}'+
'@keyframes v3salta{0%,100%{transform:translateY(0) rotate(0)}15%{transform:translateY(-8px) rotate(-6deg)}30%{transform:translateY(0) rotate(0)}}'+
'@keyframes v3deriva{from{transform:translateX(-30vw)}to{transform:translateX(130vw)}}'+
'@keyframes v3pin{0%,100%{transform:translateY(0)}50%{transform:translateY(-2.5px)}}'+
'@keyframes v3entra{from{transform:scale(.85);opacity:0}to{transform:scale(1);opacity:1}}'+
'@media (prefers-reduced-motion:reduce){#inicio .v3-ceu *,.bt-modo::after,.bt-modo .ic,.mapa-wrap .v3-nuv i,.pin{animation:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- ecrã inicial ---------- */
var ini=$('#inicio');
if(ini){
  var ceu=document.createElement('div');ceu.className='v3-ceu';
  var h='<div class="v3-raios"></div><div class="v3-sol"></div>';
  var bolas=['⚽','🌍','⭐','⚽','🏆','⚽','🌎','⭐'];
  for(var i=0;i<bolas.length;i++)h+='<span class="v3-bola" style="left:'+(6+i*12)+'%;animation-duration:'+(16+(i*7)%11)+'s;animation-delay:-'+((i*5)%17)+'s;font-size:'+(22+(i*9)%20)+'px">'+bolas[i]+'</span>';
  for(i=0;i<14;i++)h+='<span class="v3-brilho" style="left:'+((i*37)%96+2)+'%;top:'+((i*53)%60+4)+'%;animation-delay:'+((i*0.37)%2.4).toFixed(2)+'s"></span>';
  h+='<div class="v3-aviao"><span class="fx">⚽ À volta do mundo!</span><span class="fio"></span><span class="av">✈️</span></div>';
  ceu.innerHTML=h;ini.insertBefore(ceu,ini.firstChild);
  var rank=document.createElement('div');rank.className='v3-rank';
  var tit=ini.querySelector('.titulo');if(tit&&tit.nextSibling)ini.insertBefore(rank,tit.nextSibling);else ini.appendChild(rank);
}
var NIV=[[0,'🧭','Aprendiz de viajante'],[3,'🎒','Viajante'],[10,'🗺️','Explorador'],[20,'🧳','Grande Explorador'],[35,'🚀','Capitão do Mundo'],[50,'👑','Lenda do Mapa']];
function estado(){try{return JSON.parse(localStorage.getItem('mapa_bola_v1'))||{}}catch(e){return{}}}
function atualizaRank(){
  var r=$('.v3-rank');if(!r)return;var S=estado(),cr=S.cromos||{},n=Object.keys(cr).length,tot=(window.PAISES_RAW||[]).length||57;
  var k=0;for(var i=0;i<NIV.length;i++)if(n>=NIV[i][0])k=i;
  var prox=NIV[k+1],a=NIV[k][0],b=prox?prox[0]:tot,pct=prox?Math.round((n-a)/(b-a)*100):100;
  var falta=prox?(b-n):0;
  r.innerHTML='<div class="med">'+NIV[k][1]+'</div><div class="tx"><b>'+NIV[k][2]+'</b><small>'+(prox?('Mais '+falta+(falta===1?' cromo':' cromos')+' e chegas a '+prox[2]+'. Cada viagem é treino!'):'Completaste o mundo com muito treino! 🎉')+'</small><div class="br"><i style="width:'+Math.max(4,pct)+'%"></i></div></div>';
}
atualizaRank();
if(ini)new MutationObserver(atualizaRank).observe(ini,{attributes:true,attributeFilter:['class']});
var cr=$('#cad-resumo');if(cr)new MutationObserver(atualizaRank).observe(cr,{childList:true,characterData:true,subtree:true});

/* ---------- mapa: nuvens e vinheta ---------- */
var wrap=$('#mapa-wrap');
if(wrap){
  var nv=document.createElement('div');nv.className='v3-nuv';var hn='';
  var N=[[8,26,60,46,'s'],[30,40,48,58,''],[55,30,70,52,'s'],[70,22,44,66,''],[18,34,80,40,'']];
  for(var j=0;j<N.length;j++){var q=N[j];hn+='<i class="'+q[4]+'" style="top:'+q[0]+'%;width:'+q[1]+'vw;height:'+(q[1]*.45)+'vw;animation-duration:'+q[2]+'s;animation-delay:-'+q[3]+'s"></i>';}
  nv.innerHTML=hn;wrap.appendChild(nv);
  var vg=document.createElement('div');vg.className='v3-vin';wrap.appendChild(vg);
}

/* ---------- caderneta: silhueta do país por descobrir ---------- */
var album=$('#album'),NS='http://www.w3.org/2000/svg';
function silhueta(d){
  var M=window.MAPA,R=window.PAISES_RAW;if(!M||!R)return;
  var lab=d.querySelector('.lab');if(!lab)return;var num=parseInt(lab.textContent.replace('#',''),10);var row=R[num-1];if(!row)return;
  var p=M.paises[row[0]];if(!p||!p.b)return;
  var x0=p.b[0][0],y0=p.b[0][1],w=Math.max(p.b[1][0]-x0,2),hh=Math.max(p.b[1][1]-y0,2),pad=Math.max(w,hh)*.08;
  var s=document.createElementNS(NS,'svg');s.setAttribute('viewBox',(x0-pad)+' '+(y0-pad)+' '+(w+pad*2)+' '+(hh+pad*2));s.setAttribute('preserveAspectRatio','xMidYMid meet');
  var pa=document.createElementNS(NS,'path');pa.setAttribute('d',p.d);s.appendChild(pa);
  d.classList.add('v3s');d.style.setProperty('--c',COR[row[4]]||'#fff');
  d.innerHTML='';var q=document.createElement('div');q.className='q';q.textContent='❓';
  var l2=document.createElement('div');l2.className='lab';l2.textContent='#'+num;
  var di=document.createElement('div');di.className='dica';di.textContent='Que país é?';
  d.appendChild(q);d.appendChild(s);d.appendChild(l2);d.appendChild(di);
}
function caderneta(){
  if(!album)return;var bs=album.querySelectorAll('.mini');var tem=0;
  for(var i=0;i<bs.length;i++){var b=bs[i];if(b.classList.contains('tem'))tem++;else if(!b.classList.contains('v3s'))silhueta(b);}
  var pr=$('.v3-prog');if(!pr){pr=document.createElement('div');pr.className='v3-prog';pr.innerHTML='<i></i>';album.parentNode.insertBefore(pr,album);}
  pr.firstChild.style.width=(bs.length?Math.round(tem/bs.length*100):0)+'%';
}
if(album)new MutationObserver(caderneta).observe(album,{childList:true});
})();
/* modo Línguas do Mundo */
(function(){var s=document.createElement("script");s.src="linguas.js?v=14";document.body.appendChild(s)})();
