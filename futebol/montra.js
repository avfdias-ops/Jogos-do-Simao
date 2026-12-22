// Montra do menu: estádio 3D ao vivo por trás dos menus (quando não há jogo)
(function(){var last=performance.now();
function f(now){var dt=Math.min(.05,(now-last)/1000);last=now;
  try{if(window.R3&&R3.showcase&&window.__jogo&&!window.__jogo.G&&!document.hidden)R3.showcase(dt,now/1000)}catch(e){}
  requestAnimationFrame(f)}
requestAnimationFrame(f);
// botão da câmara no menu: Longe / Normal / Perto
var Z=[['Longe',1.2],['Normal',1],['Perto',.8]],k=1;
try{var v=JSON.parse(localStorage.getItem('golaco_cam'));if(v===0||v===1||v===2)k=v}catch(e){}
function apply(){try{if(window.R3&&R3.setZoom)R3.setZoom(Z[k][1])}catch(e){}if(b)b.textContent='🎥 Câmara: '+Z[k][0]}
var row=document.getElementById('soundBtn'),b=null;
if(row&&row.parentNode){b=document.createElement('button');b.className='chip';b.id='camBtn';row.parentNode.insertBefore(b,row.nextSibling);
  b.addEventListener('click',function(){k=(k+1)%3;try{localStorage.setItem('golaco_cam',JSON.stringify(k))}catch(e){}apply()})}
apply()})();
// gráficos v11 (sombras dos holofotes, feixes de luz, equipamentos, relva a saltar)
(function(){var s=document.createElement('script');s.src='visual11.js?v=12';document.head.appendChild(s)})();
// festejos de golo v13
(function(){var s=document.createElement('script');s.src='festejo.js?v=13';document.head.appendChild(s)})();
