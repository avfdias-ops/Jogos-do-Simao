/* Futebol — festejos de golo v13: raios de luz nas cores da equipa, estrelas a
   explodir, onda de choque, ecrã a tremer e uma frase que elogia o esforço.
   Só lê o estado do jogo (window.__jogo); não muda a lógica. */
(function(){
'use strict';
var css=''+
'#fest{position:fixed;inset:0;pointer-events:none;z-index:5;overflow:hidden;display:none}'+
'#fest.on{display:block}'+
'#fest .flash{position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,rgba(255,255,255,.85),rgba(255,240,170,.35) 30%,rgba(255,240,170,0) 65%);animation:fFlash .9s ease-out both}'+
'#fest .raios{position:absolute;left:50%;top:42%;width:240vmax;height:240vmax;margin:-120vmax 0 0 -120vmax;border-radius:50%;opacity:0;background:repeating-conic-gradient(var(--c1) 0 7deg,transparent 7deg 15deg,var(--c2) 15deg 22deg,transparent 22deg 30deg);-webkit-mask:radial-gradient(circle,rgba(0,0,0,.55) 0,rgba(0,0,0,.25) 18%,transparent 42%);mask:radial-gradient(circle,rgba(0,0,0,.55) 0,rgba(0,0,0,.25) 18%,transparent 42%);animation:fRaios 3.4s ease-out both}'+
'#fest .onda{position:absolute;left:50%;top:42%;width:60px;height:60px;margin:-30px 0 0 -30px;border-radius:50%;border:8px solid #ffd23f;box-shadow:0 0 30px #ffd23f;animation:fOnda 1.1s ease-out both}'+
'#fest .onda.b{animation-delay:.25s;border-color:#fff}'+
'#fest .est{position:absolute;left:50%;top:42%;font-size:34px;margin:-20px 0 0 -20px;animation:fEst 1.6s cubic-bezier(.15,.8,.3,1) both;filter:drop-shadow(0 3px 4px rgba(0,0,0,.4))}'+
'#fest .frase{position:absolute;left:50%;top:13%;transform:translateX(-50%);white-space:nowrap;font:400 clamp(18px,3.4vw,34px) "Russo One",system-ui,sans-serif;color:#fff;padding:10px 26px;border-radius:999px;background:linear-gradient(180deg,rgba(27,42,92,.92),rgba(11,20,48,.92));border:3px solid #ffd23f;box-shadow:0 8px 24px rgba(0,0,0,.45);animation:fFrase 3.2s cubic-bezier(.2,1.4,.4,1) both}'+
'#fest.deles .frase{border-color:#7cc4f5}'+
'#fest .vin{position:absolute;inset:0;box-shadow:inset 0 0 160px rgba(20,60,140,.55);animation:fVin 3s ease-out both}'+
'#gl.treme,#ui.treme{animation:fTreme .5s linear}'+
'@keyframes fFlash{from{opacity:1}to{opacity:0}}'+
'@keyframes fRaios{0%{opacity:0;transform:rotate(0) scale(.6)}15%{opacity:1}70%{opacity:.9}100%{opacity:0;transform:rotate(50deg) scale(1)}}'+
'@keyframes fOnda{from{transform:scale(.2);opacity:1}to{transform:scale(14);opacity:0}}'+
'@keyframes fEst{0%{transform:translate(0,0) scale(.3) rotate(0);opacity:1}80%{opacity:1}100%{transform:translate(var(--x),var(--y)) scale(1.3) rotate(var(--r));opacity:0}}'+
'@keyframes fFrase{0%{transform:translate(-50%,-60px) scale(.6);opacity:0}12%{transform:translate(-50%,0) scale(1.08);opacity:1}20%{transform:translate(-50%,0) scale(1)}85%{opacity:1}100%{transform:translate(-50%,0) scale(1);opacity:0}}'+
'@keyframes fVin{0%{opacity:0}20%{opacity:1}100%{opacity:0}}'+
'@keyframes fTreme{0%,100%{transform:none}20%{transform:translate(-6px,3px)}40%{transform:translate(5px,-4px)}60%{transform:translate(-4px,-2px)}80%{transform:translate(3px,3px)}}'+
'@media (prefers-reduced-motion:reduce){#fest *{animation-duration:.01s!important}#gl.treme,#ui.treme{animation:none}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var F=document.createElement('div');F.id='fest';document.body.appendChild(F);

var NOSSO=['Treino + persistência = golo! 💪','Que vontade de chegar à baliza!','Lutaste pela bola e conseguiste!','Não desististe da jogada! ⚽','Todo esse esforço deu frutos!','Remate bem treinado! 🎯','Grande trabalho de equipa! 🤝'];
var DELES=['Cabeça erguida! Vamos reagir 💪','Cada lance é treino. Bora!','Ainda há tempo, vamos lutar!','Aprende com o lance e tenta outra vez!'];
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function cor(c,f){return (c&&typeof c==='string')?c:f}
var tid=0;
function festeja(nosso,sh){
  clearTimeout(tid);
  var c1=cor(sh&&sh.c1,'#ffd23f'),c2=cor(sh&&sh.c2,'#ffffff');
  F.className='on'+(nosso?'':' deles');
  F.style.setProperty('--c1',hexA(c1,.55));F.style.setProperty('--c2',hexA(c2,.45));
  var h='';
  if(nosso){
    h+='<div class="raios"></div><div class="flash"></div><div class="onda"></div><div class="onda b"></div>';
    var em=['⭐','✨','⚽','🌟','🎉','⭐','✨','🏆'];
    for(var i=0;i<18;i++){var a=i/18*Math.PI*2+Math.random()*.3,d=28+Math.random()*22;
      h+='<span class="est" style="--x:'+(Math.cos(a)*d).toFixed(1)+'vmax;--y:'+(Math.sin(a)*d*.8).toFixed(1)+'vmax;--r:'+Math.round(Math.random()*720-360)+'deg;animation-delay:'+(Math.random()*.25).toFixed(2)+'s">'+em[i%em.length]+'</span>';}
    h+='<div class="frase">'+pick(NOSSO)+'</div>';
    ['gl','ui'].forEach(function(id){var e=document.getElementById(id);if(e){e.classList.remove('treme');void e.offsetWidth;e.classList.add('treme')}})
  }else{
    h+='<div class="vin"></div><div class="frase">'+pick(DELES)+'</div>';
  }
  F.innerHTML=h;
  tid=setTimeout(function(){F.className='';F.innerHTML=''},3500);
}
function hexA(c,a){
  var m=/^#([0-9a-f]{6})$/i.exec(c);if(!m){m=/^#([0-9a-f]{3})$/i.exec(c);if(m)c='#'+m[1].replace(/(.)/g,'$1$1');m=/^#([0-9a-f]{6})$/i.exec(c)}
  if(!m)return 'rgba(255,210,63,'+a+')';var n=parseInt(m[1],16);
  return 'rgba('+(n>>16&255)+','+(n>>8&255)+','+(n&255)+','+a+')';
}
var ant='';
function vigia(){
  try{var J=window.__jogo;if(J){var s=J.state,G=J.G;
    if(s==='goal'&&ant!=='goal'&&G){var t=G.scoreTeam;festeja(t===0,G.shirts&&G.shirts[t])}
    ant=s;}}catch(e){}
  requestAnimationFrame(vigia);
}
requestAnimationFrame(vigia);
window.__festeja=festeja;
})();
