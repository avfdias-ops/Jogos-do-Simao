/* Mapa do Mundo da Bola — camada visual v2: relevo do mapa e estádio novo nos Penáltis do Saber.
   Funciona por cima de jogo.js sem mudar a lógica do jogo. */
(function(){
'use strict';
const $=s=>document.querySelector(s);
const NS='http://www.w3.org/2000/svg';
const el=(tag,attrs,pai,antes)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(pai)pai.insertBefore(e,antes||null);return e;};

/* ---------- mapa: mar com brilho, baixios à volta da costa e sombra da terra ---------- */
function melhoraMapa(svg){
  if(svg.dataset.v2)return;const M=window.MAPA,terra=svg.querySelector('path.terra');if(!M||!terra)return;svg.dataset.v2=1;
  const defs=svg.querySelector('defs'),gm=svg.querySelector('#gradMar');
  if(gm){gm.setAttribute('cy','40%');gm.setAttribute('r','70%');gm.innerHTML='';el('stop',{offset:'0%','stop-color':'#6ad8ff'},gm);el('stop',{offset:'55%','stop-color':'#2f9be8'},gm);el('stop',{offset:'100%','stop-color':'#1259b8'},gm);}
  if(defs&&!svg.querySelector('#gradTerra')){const gt=el('linearGradient',{id:'gradTerra',x1:0,y1:0,x2:0,y2:1},defs);el('stop',{offset:'0%','stop-color':'#f7ecc8'},gt);el('stop',{offset:'100%','stop-color':'#e9d6a0'},gt);}
  const toda=M.terra+Object.keys(M.paises).map(c=>M.paises[c].d).join('');const pai=terra.parentNode;
  el('path',{d:M.grelha,class:'ondas'},pai,terra);
  el('path',{d:toda,class:'baixio'},pai,terra);
  el('path',{d:toda,class:'sombra-terra',transform:'translate(.9,1.4)'},pai,terra);
}
const wrap=$('#mapa-wrap');
if(wrap){const ve=()=>{const s=wrap.querySelector('svg');if(s)melhoraMapa(s);};new MutationObserver(ve).observe(wrap,{childList:true});ve();}

/* ---------- penáltis: estádio à noite, holofotes, adeptos, baliza com profundidade ---------- */
function cenaNova(){const c=$('#cena');
const riscas=[0,1,2,3,4,5,6,7,8,9].map(i=>{const x0=-60+i*72,x1=x0+72,k=(y)=>(y-160)/240;const px=(x,y)=>300+(x-300)*(0.62+0.38*k(y));return i%2?`<path d="M${px(x0,160)} 160 L${px(x1,160)} 160 L${px(x1,400)} 400 L${px(x0,400)} 400Z" fill="rgba(255,255,255,.07)"/>`:'';}).join('');
c.innerHTML=`<g id="v2"></g>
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
const cena=$('#cena');
if(cena){
  new MutationObserver(()=>{if(cena.querySelector('#guarda')&&!cena.querySelector('#v2'))cenaNova();}).observe(cena,{childList:true});
  // sombra da bola: só aparece com a bola parada na marca
  new MutationObserver(ms=>{for(const m of ms){if(m.target.id==='bola'){const s=$('#bolaSombra');if(s){const parada=m.target.getAttribute('transform')==='translate(300,345)';s.style.transition=parada?'none':'opacity .25s';s.style.opacity=parada?1:0;}}}}).observe(cena,{subtree:true,attributes:true,attributeFilter:['transform']});
}
})();

/* v3: camada visual nova */
(function(){var s=document.createElement("script");s.src="visual3.js?v=13";document.body.appendChild(s)})();
