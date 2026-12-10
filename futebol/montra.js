// Montra do menu: estádio 3D ao vivo por trás dos menus (quando não há jogo)
(function(){var last=performance.now();
function f(now){var dt=Math.min(.05,(now-last)/1000);last=now;
  try{if(window.R3&&R3.showcase&&window.__jogo&&!window.__jogo.G&&!document.hidden)R3.showcase(dt,now/1000)}catch(e){}
  requestAnimationFrame(f)}
requestAnimationFrame(f)})();
