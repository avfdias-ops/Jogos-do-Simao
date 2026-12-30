// Planeta Bloco · boneco: peças, animação e catálogo do guarda-roupa
(function(){
'use strict';
var T=B.T,geo={};
// caixa com cantos redondos
function cr(w,h,d,r){var k=[w,h,d,r].join('_');if(geo[k])return geo[k];var a=w/2-r,b=h/2-r,s=new T.Shape(),q=.0001;s.moveTo(-a,-b-q);s.lineTo(a,-b-q);s.lineTo(a+q,-b);s.lineTo(a+q,b);s.lineTo(a,b+q);s.lineTo(-a,b+q);s.lineTo(-a-q,b);s.lineTo(-a-q,-b);
 var g=new T.ExtrudeGeometry(s,{depth:d-2*r,bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:3,curveSegments:2});g.translate(0,0,-(d-2*r)/2);g.computeVertexNormals();g.fixo=1;return geo[k]=g}
function pe(pai,g,c,x,y,z,br){var m=new T.Mesh(g,typeof c==='string'?B.mat(c,br):c);m.position.set(x,y,z);m.castShadow=true;pai.add(m);return m}
// catálogo: acrescentar uma linha = novo artigo na loja
B.CAT={
 pele:{n:'Pele',l:[['p1','#ffd9b8'],['p2','#f2b98a'],['p3','#c98755'],['p4','#8d5733'],['p5','#5d3820'],['p6','#7fd3ff',30],['p7','#9be36b',30]]},
 cabelo:{n:'Cabelo',l:[['curto','Curto'],['picos','Picos'],['franja','Franja'],['rabo','Rabo de cavalo'],['caracois','Caracóis'],['crista','Crista',40],['nada','Sem cabelo']]},
 corcab:{n:'Cor do cabelo',l:[['c1','#33231a'],['c2','#7a4a22'],['c3','#e9b949'],['c4','#d5562b'],['c5','#1b1b22'],['c6','#2f7bff',25],['c7','#ff4fa0',25],['c8','#35d07f',25]]},
 cara:{n:'Cara',l:[['riso','Sorriso'],['calma','Calma'],['oculos','Óculos'],['pisca','Piscadela'],['heroi','Máscara',50],['robo','Robô',80]]},
 camisola:{n:'Camisola',l:[['s1','#e63946'],['s2','#1d6ff2'],['s3','#19a974'],['s4','#ffb703'],['s5','#ffffff'],['s6','#23283b'],['s7','#8e44ec'],['s8','#ff7a1a']]},
 numero:{n:'Número',l:[['','Sem'],['7','7'],['9','9'],['10','10'],['1','1'],['11','11'],['19','19'],['23','23'],['99','99']]},
 calcas:{n:'Calças',l:[['a1','#23283b'],['a2','#2b59c3'],['a3','#ffffff'],['a4','#b3202c'],['a5','#6b7a3a'],['a6','#ffb703']]},
 tenis:{n:'Ténis',l:[['t1','#ffffff'],['t2','#ff3d8b'],['t3','#b6ff3b'],['t4','#23283b'],['t5','#ffcf24',60]]},
 chapeu:{n:'Chapéu',l:[['nada','Nenhum'],['bone','Boné'],['gorro','Gorro',30],['fones','Auscultadores',45],['cone','Cone',50],['mago','Feiticeiro',90],['astro','Capacete espacial',140],['coroa','Coroa',200],['estrelas','Auréola de estrelas','vip']]},
 costas:{n:'Costas',l:[['nada','Nada'],['mochila','Mochila',35],['capa','Capa',70],['bola','Bola às costas',60],['jato','Mochila a jato',150],['asas','Asas',220],['ouro','Capa dourada','vip']]},
 rasto:{n:'Rasto',l:[['nada','Nenhum'],['po','Pó',25],['agua','Bolhas',60],['fogo','Fogo',110],['arco','Arco-íris',180],['ouro','Pó de estrelas','vip']]}};
B.RASTO={po:['#e8d9b8','#cdbb92'],agua:['#6fd3ff','#c9f1ff'],fogo:['#ff5a1f','#ffb703','#ffe45c'],ouro:['#ffcf24','#fff3b0','#ffffff'],arco:['#ff4d5e','#ffb703','#5be37d','#3da5ff','#b26bff']};
B.PAD={pele:'p2',cabelo:'curto',corcab:'c2',cara:'riso',camisola:'s2',numero:'10',calcas:'a1',tenis:'t1',chapeu:'nada',costas:'nada',rasto:'nada'};
B.meu=function(){var o={};for(var k in B.PAD)o[k]=B.g.av[k]===undefined?B.PAD[k]:B.g.av[k];return o};
B.artigo=function(c,id){return B.CAT[c].l.filter(function(a){return a[0]===id})[0]||B.CAT[c].l[0]};
B.aleatorio=function(){var o={};for(var k in B.CAT)o[k]=B.um(B.CAT[k].l)[0];o.pele=B.um(['p1','p2','p3','p4','p5']);if(o.cara==='robo')o.cara='riso';o.rasto='nada';return o};
function v(o,c){return B.artigo(c,o[c])[1]}
function cara(t){var x=B.tela(128,128,function(c){function ol(x,y){c.fillStyle='#1c2236';c.beginPath();c.ellipse(x,y,9,14,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+3,y-6,4,0,7);c.fill()}
 function boca(a,b,r){c.strokeStyle='#1c2236';c.lineWidth=6;c.lineCap='round';c.beginPath();c.arc(64,a,r,b,Math.PI-b);c.stroke()}
 if(t==='robo'){c.fillStyle='#1c2236';c.fillRect(16,34,96,38);c.fillStyle='#4df0ff';c.fillRect(28,44,22,18);c.fillRect(78,44,22,18);c.fillStyle='#1c2236';for(var i=0;i<5;i++)c.fillRect(34+i*13,88,8,14);return}
 c.fillStyle='rgba(255,90,110,.32)';c.beginPath();c.arc(22,80,10,0,7);c.arc(106,80,10,0,7);c.fill();
 if(t==='heroi'){c.fillStyle='#20263f';c.beginPath();c.moveTo(4,36);c.lineTo(124,36);c.lineTo(116,70);c.lineTo(72,66);c.lineTo(64,58);c.lineTo(56,66);c.lineTo(12,70);c.fill();c.fillStyle='#fff';c.beginPath();c.ellipse(38,53,12,9,.1,0,7);c.ellipse(90,53,12,9,-.1,0,7);c.fill();c.fillStyle='#1c2236';c.beginPath();c.arc(40,54,5,0,7);c.arc(88,54,5,0,7);c.fill();boca(80,.5,18);return}
 ol(40,54);if(t==='pisca'){c.strokeStyle='#1c2236';c.lineWidth=6;c.lineCap='round';c.beginPath();c.arc(88,60,11,Math.PI*1.1,Math.PI*1.9);c.stroke()}else ol(88,54);
 if(t==='oculos'){c.strokeStyle='#e63946';c.lineWidth=6;c.strokeRect(20,34,38,38);c.strokeRect(70,34,38,38);c.beginPath();c.moveTo(58,50);c.lineTo(70,50);c.stroke()}
 if(t==='calma')boca(68,1,26);else{c.fillStyle='#7c1f33';c.beginPath();c.arc(64,82,19,.05,Math.PI-.05);c.fill();c.fillStyle='#fff';c.fillRect(50,83,28,5)}});return x}
B.boneco=function(o){var g=new T.Group(),corpo=new T.Group();g.add(corpo);var pele=v(o,'pele'),cam=v(o,'camisola'),cal=v(o,'calcas'),ten=v(o,'tenis'),hc=v(o,'corcab');
 pe(corpo,cr(.82,.72,.46,.1),cam,0,.98,0);pe(corpo,cr(.84,.16,.48,.05),cal,0,.62,0);
 if(o.numero){var nt=B.tela(128,128,function(c){c.font='900 88px Verdana,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';var cl=(cam==='#ffffff'||cam==='#ffb703');c.fillStyle=cl?'#1c2236':'#fff';c.fillText(o.numero,64,68,116)}),nm=new T.MeshLambertMaterial({map:nt,transparent:true}),ng=new T.PlaneGeometry(.56,.56);
  var a=new T.Mesh(ng,nm);a.position.set(0,1,.236);corpo.add(a);a=new T.Mesh(ng,nm);a.position.set(0,1,-.236);a.rotation.y=Math.PI;corpo.add(a)}
 function membro(x,y,larg,alt,c1,c2,h2){var q=new T.Group();q.position.set(x,y,0);corpo.add(q);pe(q,cr(larg,alt,larg,.07),c1,0,-alt/2+.06,0);pe(q,cr(larg+(h2>.2?.06:0),h2,larg+(h2>.2?.12:.01),.05),c2,0,-alt+h2/2+.03,h2>.2?.04:0);return q}
 var be=membro(-.54,1.26,.24,.66,cam,pele,.19),bd=membro(.54,1.26,.24,.66,cam,pele,.19),pe1=membro(-.2,.62,.3,.62,cal,ten,.22),pd=membro(.2,.62,.3,.62,cal,ten,.22);
 var cb=new T.Group();cb.position.y=1.36;corpo.add(cb);pe(cb,cr(.72,.64,.64,.14),pele,0,.32,0);
 var f=new T.Mesh(new T.PlaneGeometry(.6,.56),new T.MeshLambertMaterial({map:cara(o.cara),transparent:true}));f.position.set(0,.29,.327);cb.add(f);
 var H=function(w,h,d,x,y,z,r){return pe(cb,cr(w,h,d,r||.05),hc,x,y,z)},hat=o.chapeu,ca=o.cabelo;
 if(hat==='astro')ca='nada';
 if(ca!=='nada'){H(.78,.2,.7,0,.6,-.02,.08);H(.78,.42,.16,0,.42,-.29);
  if(ca==='curto'){H(.7,.12,.1,0,.6,.32)}
  if(ca==='picos'&&(hat==='nada'||hat==='fones'))for(var i=0;i<5;i++){var s=pe(cb,geo.pico||(geo.pico=pico()),hc,-.28+i*.14,.76,(i%2)*.16-.06);s.rotation.z=(2-i)*.16}
  if(ca==='franja'){H(.74,.16,.12,0,.58,.31);H(.1,.4,.6,-.38,.42,0);H(.1,.4,.6,.38,.42,0)}
  if(ca==='rabo'){H(.7,.12,.1,0,.6,.32);H(.24,.24,.22,0,.56,-.46);H(.2,.52,.18,0,.26,-.52)}
  if(ca==='caracois')for(i=0;i<9;i++)H(.28,.28,.28,Math.cos(i*.7)*.34,.62+(i%3)*.06,Math.sin(i*.7)*.28,.11);
  if(ca==='crista'&&(hat==='nada'||hat==='fones'))for(i=0;i<4;i++)H(.13,.3-.04*Math.abs(i-1),.2,0,.78,.22-i*.17)}
 if(hat==='bone'){pe(cb,cr(.8,.26,.74,.1),cam==='#ffffff'?'#e63946':cam,0,.68,0);pe(cb,cr(.62,.07,.36,.03),'#23283b',0,.6,.46)}
 if(hat==='gorro'){pe(cb,cr(.82,.3,.76,.12),'#e63946',0,.68,0);pe(cb,cr(.86,.14,.8,.06),'#ffffff',0,.56,0);pe(cb,cr(.22,.22,.22,.09),'#ffffff',0,.92,0)}
 if(hat==='fones'){pe(cb,cr(.92,.1,.16,.04),'#23283b',0,.76,0);pe(cb,cr(.14,.34,.3,.06),'#ff3d8b',-.42,.36,0);pe(cb,cr(.14,.34,.3,.06),'#ff3d8b',.42,.36,0);pe(cb,cr(.07,.44,.12,.03),'#23283b',-.43,.6,0);pe(cb,cr(.07,.44,.12,.03),'#23283b',.43,.6,0)}
 if(hat==='cone'){pe(cb,cr(.8,.08,.8,.03),'#ff7a1a',0,.72,0);pe(cb,cone(.3,.7,12),'#ff7a1a',0,1.08,0);pe(cb,new T.CylinderGeometry(.17,.225,.14,12),'#ffffff',0,1.06,0)}
 if(hat==='mago'){pe(cb,cr(1.1,.07,1.1,.03),'#5b34c9',0,.7,0);pe(cb,cone(.36,.95,8),'#5b34c9',0,1.18,0);pe(cb,cr(.74,.1,.74,.04),'#ffcf24',0,.78,0)}
 if(hat==='astro'){pe(cb,cr(.98,.92,.92,.2),new T.MeshLambertMaterial({color:0xbfe9ff,transparent:true,opacity:.3,depthWrite:false}),0,.36,0);pe(cb,cr(.92,.14,.8,.05),'#ffffff',0,-.02,0)}
 if(hat==='coroa'){pe(cb,cr(.7,.16,.64,.04),'#ffcf24',0,.72,0,.25);[[-.3,.28],[0,.28],[.3,.28],[-.3,-.28],[0,-.28],[.3,-.28]].forEach(function(p,i){pe(cb,cr(.13,.26,.1,.04),'#ffcf24',p[0],.88,p[1],.25);if(i<3)pe(cb,cr(.08,.08,.06,.02),i===1?'#e63946':'#1d6ff2',p[0],.72,.33,.4)})}
 if(hat==='estrelas')for(i=0;i<6;i++){var es=pe(cb,cr(.16,.16,.16,.04),'#ffe45c',Math.cos(i*1.047)*.52,.98,Math.sin(i*1.047)*.52,.7);es.rotation.set(.8,i,.8)}
 var co=o.costas,capa=null,asas=[];
 if(co==='mochila'){pe(corpo,cr(.6,.6,.28,.1),'#ff7a1a',0,1,-.38);pe(corpo,cr(.4,.24,.12,.05),'#ffcf24',0,.88,-.55)}
 if(co==='capa'||co==='ouro'){capa=new T.Group();capa.position.set(0,1.3,-.26);corpo.add(capa);pe(capa,cr(.78,1,.06,.02),co==='ouro'?'#ffcf24':'#e63946',0,-.5,0,co==='ouro'?.35:0)}
 if(co==='bola'){pe(corpo,new T.IcosahedronGeometry(.3,1),B.mat("#ffffff"),0,1,-.5);pe(corpo,cr(.2,.2,.05,.02),'#23283b',0,1,-.79)}
 if(co==='jato'){[-.2,.2].forEach(function(x){pe(corpo,cr(.28,.66,.28,.1),'#c9d3e6',x,1.02,-.4);pe(corpo,cone(.14,.2,8),'#e63946',x,1.45,-.4);pe(corpo,cr(.16,.16,.16,.05),'#ff7a1a',x,.64,-.4,.7)})}
 if(co==='asas')[-1,1].forEach(function(l){var q=new T.Group();q.position.set(l*.12,1.16,-.28);corpo.add(q);for(var i=0;i<3;i++){var m=pe(q,cr(.62-.12*i,.2,.07,.03),'#ffffff',l*(.38-.05*i),.16-i*.19,0,.15);m.rotation.z=l*.35}q.l=l;asas.push(q)});
 g.anima=function(dt,vel,ar,modo){g.t=(g.t||0)+dt*(4+vel*1.55);var s=Math.sin(g.t),k=Math.min(1,vel/5),a=.95*k;g.ch=Math.max(0,(g.ch||0)-dt*3.2);
  if(modo==='danca'){g.d=(g.d||0)+dt*9;be.rotation.set(0,0,-2.4+Math.sin(g.d)*.5);bd.rotation.set(0,0,2.4+Math.sin(g.d)*.5);pe1.rotation.x=Math.sin(g.d)*.5;pd.rotation.x=-Math.sin(g.d)*.5;corpo.position.y=Math.abs(Math.sin(g.d))*.25;corpo.rotation.y=Math.sin(g.d*.5)*.5}
  else if(ar){be.rotation.set(-2.6,0,-.25);bd.rotation.set(-2.6,0,.25);pe1.rotation.x=-.55;pd.rotation.x=.45;corpo.position.y=0;corpo.rotation.y=0}
  else{be.rotation.set(s*a,0,-.06);bd.rotation.set(-s*a,0,.06);pe1.rotation.x=-s*a;pd.rotation.x=s*a;corpo.position.y=k?Math.abs(s)*.07*k:Math.sin(g.t*.5)*.015;corpo.rotation.y=0}
  if(g.ch>0)pd.rotation.x=-Math.sin(g.ch*Math.PI)*1.7;corpo.rotation.x=ar?.1:.1*k;
  if(capa)capa.rotation.x=.12+.75*k+(ar?.7:0)+Math.sin(g.t*1.3)*.06;asas.forEach(function(q){q.rotation.y=q.l*(.3+Math.sin(g.t*(ar?2:.7))*(ar?.7:.18))})};
 g.larga=function(){g.traverse(function(m){if(m.geometry&&!m.geometry.fixo)m.geometry.dispose();if(m.material&&!m.material.fixo){if(m.material.map)m.material.map.dispose();m.material.dispose()}})};
 return g};
function cone(r,h,n){var k='k'+r+h+n;if(!geo[k]){geo[k]=new T.ConeGeometry(r,h,n);geo[k].fixo=1}return geo[k]}
function pico(){var g=new T.ConeGeometry(.12,.34,4);g.fixo=1;return g}
// sombra redonda por baixo do boneco: ajuda a ver onde se vai aterrar
var st=B.tela(64,64,function(c){var g=c.createRadialGradient(32,32,4,32,32,31);g.addColorStop(0,'rgba(0,0,0,.6)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,64,64)});st.fixo=1;
var sm=new T.MeshBasicMaterial({map:st,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});sm.fixo=1;var sg=new T.PlaneGeometry(1.3,1.3);sg.rotateX(-Math.PI/2);sg.fixo=1;
B.sombra=function(){return new T.Mesh(sg,sm)};
B.poeSombra=function(m,e,w){var L=w.perto(e,30),y=-999;for(var i=0;i<L.length;i++){var s=L[i];if(!s.fora&&Math.abs(e.x-s.x)<s.w/2+.1&&Math.abs(e.z-s.z)<s.d/2+.1){var t=s.y+s.h/2;if(t<=e.y+.1&&t>y)y=t}}m.visible=y>-900;m.position.set(e.x,y+.03,e.z)};
// personagem controlada pelo jogo
B.bot=function(w,x,y,z,o){var e=B.corpo(x,y,z);e.g=B.boneco(o||B.aleatorio());e.s=B.sombra();w.g.add(e.g,e.s);e.passo=function(dt,dx,dz,vel){var l=Math.sqrt(dx*dx+dz*dz)||1;vel=vel||0;e.vx=dx/l*vel;e.vz=dz/l*vel;if(vel>.1)e.ang=vira(e.ang,Math.atan2(dx,dz),dt*10);B.move(e,dt,w)};
 e.pinta=function(dt,modo){e.g.position.set(e.x,e.y,e.z);e.g.rotation.y=e.ang;e.g.anima(dt,Math.sqrt(e.vx*e.vx+e.vz*e.vz),e.ar>.08,modo);B.poeSombra(e.s,e,w)};return e};
function vira(a,b,k){var d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return a+d*Math.min(1,k)}B.vira=vira;
})();
