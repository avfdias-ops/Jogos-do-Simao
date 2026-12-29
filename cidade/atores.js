// Carros, pessoas, trânsito e bolas
var Atores=(function(){
'use strict';
var T=THREE,M=Mundo,Geo=M.Geo,cena,cache={},roda,rodaG;
var DIR=[[0,-1],[1,0],[0,1],[-1,0]]; // N E S O
// ---- carros ----
function corpo(tipo,cor,comRodas){var k=tipo+cor+(comRodas?1:0);if(cache[k])return cache[k];var d=CARROS[tipo],g=new Geo(),L=d.l/2,W=d.w/2,f=d.forma,vid=0x2b4a63,pre=0x23262e,R=raio(d),i;
 function luzes(y,zf,zt,w){[-1,1].forEach(function(s){g.box(s*(w||W*.68),y,zf,.34,.18,.1,0xfff6d0);g.box(s*(w||W*.68),y+.05,zt,.34,.16,.1,0xff2a2a)})}
 function cab(pts,tecto){g.perfil(pts,vid);if(tecto)g.box(0,tecto[0],tecto[1],tecto[3]*2,.09,tecto[2],cor)}
 if(f==='mini'){g.perfil([[-L,.3,W],[-L,.8,W],[-L+.15,.98,W*.95],[L*.62,.92,W*.95],[L-.1,.74,W*.9],[L,.3,W*.9]],cor);cab([[-L+.12,.95,W*.9],[-L+.4,1.5,W*.74],[.25,1.52,W*.74],[L*.55,.92,W*.88]],[1.5,-.5,1.55,W*.76]);luzes(.62,L-.03,-L)}
 else if(f==='sport'){g.perfil([[-L,.34,W],[-L,.82,W],[-L+.5,.93,W*.96],[.8,.84,W*.96],[L-.25,.58,W*.9],[L,.3,W*.86]],cor);cab([[-L+.7,.9,W*.86],[-.8,1.26,W*.62],[.15,1.27,W*.62],[1.15,.8,W*.84]],[1.25,-.35,.95,W*.63]);g.box(0,1.12,-L+.2,W*1.9,.07,.4,pre);[-1,1].forEach(function(s){g.box(s*W*.7,.85,-L+.22,.08,.3,.2,pre)});g.box(0,.86,L*.42,.34,.03,1.2,0xffffff,.12);luzes(.55,L-.14,-L)}
 else if(f==='jipe'){g.perfil([[-L,.5,W],[-L,1.1,W],[L-.05,1.08,W*.96],[L,.5,W*.96]],cor);cab([[-L+.08,1.08,W*.94],[-L+.2,1.8,W*.86],[.5,1.8,W*.86],[.95,1.08,W*.92]],[1.79,-.72,2.3,W*.9]);g.cil(0,.75,-L-.12,.36,.36,.22,pre,12,Math.PI/2);g.box(0,.5,L+.05,W*1.9,.22,.16,pre);for(i=-1;i<2;i++)g.box(i*.45,1.9,.35,.24,.16,.12,0xfff6d0);luzes(.8,L,-L)}
 else if(f==='buggy'){g.perfil([[-L,.45,W*.8],[-L,.85,W*.8],[-.3,.7,W*.85],[.6,.75,W*.7],[L,.5,W*.5],[L,.36,W*.5]],cor);[-1,1].forEach(function(s){g.box(s*W*.66,.7,-.75,.08,1.05,.08,pre);g.box(s*W*.62,1.15,.35,.08,1.25,.08,pre,-.9);g.box(s*W*.66,1.7,-.45,.08,.08,.75,pre)});g.box(0,1.7,-.8,W*1.4,.08,.08,pre);g.box(0,1.7,-.1,W*1.4,.08,.08,pre);g.box(0,.65,-.45,1,.75,.16,0x35506b);luzes(.6,L-.1,-L,W*.4)}
 else if(f==='carrinha'){g.perfil([[-L,.4,W],[-L,2,W*.94],[L*.42,2,W*.94],[L*.72,1.15,W],[L,.95,W*.95],[L,.4,W*.95]],cor);g.quad([W*.85,1.2,L*.725],[-W*.85,1.2,L*.725],[-W*.8,1.93,L*.46],[W*.8,1.93,L*.46],vid);[-1,1].forEach(function(s){g.box(s*W*.965,1.25,L*.3,.08,.58,.95,vid)});g.box(0,.85,-L*.35,W*2.02,.3,L*.9,0xff7a00);luzes(.7,L,-L)}
 else if(f==='bus'){g.perfil([[-L,.45,W],[-L,2.9,W*.96],[-L+.2,3.05,W*.9],[L-.3,3.05,W*.9],[L,2.7,W*.95],[L,.45,W]],cor);g.box(0,1.45,-.2,W*2.02,.95,d.l*.88,vid);g.box(0,1.35,L+.01,W*1.75,1.2,.06,vid);g.box(0,.95,0,W*2.03,.22,d.l*.97,0xffffff);for(i=-3;i<4;i++)g.box(0,1.45,i*1.25,W*2.04,.95,.12,cor);luzes(.65,L+.02,-L)}
 else if(f==='bombeiros'){g.perfil([[L*.3,.5,W],[L*.3,2.4,W*.95],[L*.85,2.4,W*.95],[L,1.4,W],[L,.5,W]],cor);g.quad([W*.88,1.45,L*.99],[-W*.88,1.45,L*.99],[-W*.85,2.28,L*.87],[W*.85,2.28,L*.87],vid);g.box(0,.5,-L*.36,W*2,1.75,d.l*.64,cor);g.box(0,.95,-L*.36,W*2.03,.25,d.l*.63,0xffffff);[-1,1].forEach(function(s){g.box(s*W*.97,1.45,L*.6,.1,.6,1.1,vid);g.box(s*.35,2.55,-L*.3,.1,.12,4.4,0xdfe5ea);g.box(s*.6,2.4,L*.62,.6,.25,.35,0x2a7bff)});for(i=0;i<8;i++)g.box(0,2.57,-L*.3-2+i*.57,.7,.08,.08,0xdfe5ea);luzes(.75,L,-L)}
 g.box(0,.32,0,W*1.7,.2,d.l*.9,pre);
 if(comRodas)eixos(d).forEach(function(e){g.cil(e[0],R-.14,e[1],R,R,.28,0x1b1d22,10,0,Math.PI/2);g.cil(e[0],R-.15,e[1],R*.5,R*.5,.3,0xc9ced6,8,0,Math.PI/2)});
 return cache[k]=g.malha()}
function raio(d){return{jipe:.48,buggy:.46,bus:.5,bombeiros:.52}[d.forma]||.36}
function eixos(d){var a=d.w/2-.12,z=d.l*.31;return[[-a,z],[a,z],[-a,-z],[a,-z]]}
function carro(tipo,cor){var d=CARROS[tipo],g=new T.Group(),c;cor=cor==null?d.cor:cor;c=new T.Mesh(corpo(tipo,cor),M.mats.carro);c.castShadow=true;g.add(c);
 if(!rodaG){var r=new Geo();r.cil(0,-.14,0,1,1,.28,0x1b1d22,14,0,Math.PI/2);r.cil(0,-.15,0,.58,.58,.3,0xd5dae2,10,0,Math.PI/2);r.box(0,-.5,0,.31,1,.16,0x7d8590);r.box(0,-.08,0,.31,.16,1,0x7d8590);rodaG=r.malha()}
 g.rodas=eixos(d).map(function(e,i){var p=new T.Group(),m=new T.Mesh(rodaG,M.mats.cor),R=raio(d);m.scale.set(1,R,R);m.castShadow=false;p.position.set(e[0],R,e[1]);p.add(m);g.add(p);p.roda=m;p.frente=i<2;return p});
 var far=new T.Mesh(luzGeo(),M.mats.farol);far.position.set(0,0,d.l/2);g.add(far);g.corpo=c;cena.add(g);
 return{tipo:tipo,d:d,cor:cor,m:g,x:0,y:0,z:0,h:0,vx:0,vz:0,v:0,vy:0,ar:0,s:0,rot:0,chao:true}}
var lg;function luzGeo(){if(lg)return lg;var g=new Geo();g.quad([-2.8,.3,9],[2.8,.3,9],[.8,.3,.3],[-.8,.3,.3],0xffe9b0);g.quad([-.8,.3,.3],[.8,.3,.3],[2.8,.3,9],[-2.8,.3,9],0xffe9b0);lg=g.malha();var c=lg.attributes.color,p=lg.attributes.position;for(var i=0;i<c.count;i++)if(p.getZ(i)>5)c.setXYZ(i,0,0,0);return lg}
function pinta(c,cor){c.cor=cor;c.m.corpo.geometry=corpo(c.tipo,cor)}
function poeCarro(c,dt){var m=c.m;m.position.set(c.x,c.y,c.z);m.rotation.set(c.incl||0,c.h,c.rol||0,'YXZ');c.rot+=c.v*(dt||0)/raio(c.d);m.rodas.forEach(function(p){p.roda.rotation.x=c.rot%6.283;if(p.frente)p.rotation.y=c.s*.45})}
function circulos(c){var n=Math.max(2,Math.round(c.d.l/c.d.w)+(c.d.l>4?1:0)),r=c.d.w/2,o=[],e=c.d.l/2-r,sx=Math.sin(c.h),sz=Math.cos(c.h);for(var i=0;i<n;i++){var a=-e+2*e*i/(n-1);o.push({x:c.x+sx*a,z:c.z+sz*a,r:r})}return o}
// ---- pessoas ----
function boneco(o){o=o||{};var g=new T.Group(),t=new Geo(),pele=o.pele||0xf0c39a,cab=o.cabelo||0x4a2f1d,ca=o.camisola||0xd32f2f,cl=o.calcao||0x23262e,bo=o.botas||0x23262e;
 t.cil(0,.72,0,.27,.22,.52,ca,10);t.cil(0,.62,0,.23,.24,.18,cl,10);t.cil(0,1.2,0,.09,.1,.12,pele,8);t.esf(0,1.52,0,.27,.29,.26,pele);t.add(new T.SphereGeometry(1,14,8,0,6.283,0,1.75),0,1.56,-.025,.295,.3,.29,cab,-.22);
 t.esf(-.09,1.52,.235,.035,.05,.03,0x1b1d22);t.esf(.09,1.52,.235,.035,.05,.03,0x1b1d22);t.box(0,1.4,.243,.1,.025,.02,0xb2563f);t.esf(-.27,1.5,0,.05,.07,.05,pele);t.esf(.27,1.5,0,.05,.07,.05,pele);
 if(o.longo){t.esf(0,1.38,-.17,.24,.32,.14,cab)}
 var tr=new T.Mesh(t.malha(),M.mats.cor);tr.castShadow=true;g.add(tr);
 function membro(x,y,fn){var q=new Geo();fn(q);var m=new T.Mesh(q.malha(),M.mats.cor);m.position.set(x,y,0);m.castShadow=true;g.add(m);return m}
 function br(q){q.cil(0,-.2,0,.085,.08,.22,ca,8);q.cil(0,-.42,0,.055,.06,.24,pele,8);q.esf(0,-.45,0,.07,.07,.07,pele)}function pe(q){q.cil(0,-.2,0,.105,.11,.22,cl,8);q.cil(0,-.42,0,.075,.08,.24,pele,8);q.cil(0,-.56,0,.075,.07,.2,o.meias||0xffffff,8);q.box(0,-.68,.05,.15,.13,.29,bo)}
 g.br=[membro(-.32,1.19,br),membro(.32,1.19,br)];g.pe=[membro(-.115,.69,pe),membro(.115,.69,pe)];
 if(o.num){var tx=M.tex(M.tela(64,64,function(c){c.fillStyle='#fff';c.font='900 50px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(o.num,32,35)}));var n=new T.Mesh(new T.PlaneGeometry(.34,.34),new T.MeshBasicMaterial({map:tx,transparent:true}));n.position.set(0,1.02,-.275);n.rotation.y=Math.PI;n.rotation.x=.0;g.add(n)}
 if(o.escala)g.scale.setScalar(o.escala);cena.add(g);return g}
function anda(g,f,amp){var s=Math.sin(f)*amp;g.pe[0].rotation.x=s;g.pe[1].rotation.x=-s;g.br[0].rotation.x=-s*.9;g.br[1].rotation.x=s*.9;g.br[0].rotation.z=-.12;g.br[1].rotation.z=.12}
function cao(){var g=new T.Group(),t=new Geo(),c=0xc98d52,b=0xfff6e6;t.box(0,.3,0,.26,.28,.62,c);t.box(0,.3,.2,.27,.18,.2,b);t.esf(0,.68,.4,.19,.18,.18,c);t.esf(0,.62,.57,.09,.08,.11,b);t.esf(0,.66,.67,.04,.03,.03,0x1b1d22);t.esf(-.17,.68,.36,.05,.15,.08,0x7a4a26);t.esf(.17,.68,.36,.05,.15,.08,0x7a4a26);t.esf(-.07,.73,.55,.025,.03,.02,0x1b1d22);t.esf(.07,.73,.55,.025,.03,.02,0x1b1d22);t.box(0,.5,-.4,.07,.3,.07,c,-.5);t.box(0,.5,.3,.3,.06,.24,0xe53935);[[-.09,.22],[.09,.22],[-.09,-.22],[.09,-.22]].forEach(function(p){t.box(p[0],0,p[1],.08,.32,.09,c)});var m=new T.Mesh(t.malha(),M.mats.cor);m.castShadow=true;m.scale.setScalar(1.25);g.add(m);cena.add(g);return g}
// ---- trânsito ----
var transito=[],ocup={},CT=[0xe53935,0x1e66f5,0xffffff,0x9aa3ad,0x23262e,0x00a86b,0xffc400,0x7fb2d9];
function haRua(i,j,d){var a=i+DIR[d][0],b=j+DIR[d][1];if(a<0||a>NC||b<0||b>NR)return false;return DIR[d][0]?true:!M.semEstrada(i,Math.min(j,b),true)}
function pt(i,j,d,ao,lado){var e=DIR[(d+1)%4];return[RX(i)+DIR[d][0]*ao+e[0]*lado,RZ(j)+DIR[d][1]*ao+e[1]*lado]}
function escolhe(t){var o=[];for(var k=0;k<4;k++)if(k!==(t.dir+2)%4&&haRua(t.i,t.j,k))o.push(k);if(!o.length)o=[(t.dir+2)%4];t.prox=o[Math.floor(Math.random()*o.length)]}
function nasce(t,f,min,max){for(var n=0;n<40;n++){var i=Math.floor(Math.random()*(NC+1)),j=Math.floor(Math.random()*(NR+1)),d=Math.floor(Math.random()*4);if(!haRua(i,j,d))continue;var s=9+Math.random()*50,p=pt(i,j,d,s,3),D=Math.hypot(p[0]-f.x,p[1]-f.z);if(D<min||D>max)continue;if(transito.some(function(o){return o!==t&&Math.hypot(o.x-p[0],o.z-p[1])<14}))continue;
  for(var k in ocup)if(ocup[k]===t)delete ocup[k];t.i=i+DIR[d][0];t.j=j+DIR[d][1];t.dir=d;t.s=s;t.curva=0;t.v=6;t.x=p[0];t.z=p[1];t.h=Math.atan2(DIR[d][0],DIR[d][1]);t.par=0;escolhe(t);return true}return false}
function criaTransito(n,f){var tp=['mini','jipe','mini','carrinha','sport','mini'];for(var i=0;i<n;i++){var taxi=i%5===4,k={mini:'pinga',jipe:'jipe',carrinha:'carrinha',sport:'sport'}[tp[i%tp.length]],m=new T.Mesh(corpo(k,taxi?0xffc400:CT[i%CT.length],true),M.mats.carro);m.castShadow=true;cena.add(m);var t={m:m,d:CARROS[k],v:0,x:0,z:0,h:0,ped:0};transito.push(t);nasce(t,f,25,170)}}
function mexeTransito(dt,J,obst){for(var n=0;n<transito.length;n++){var t=transito[n],D=Math.hypot(t.x-J.x,t.z-J.z);if(D>175){nasce(t,J,85,165);continue}
  var alvo=t.curva?5.5:9.5,sx=Math.sin(t.h),sz=Math.cos(t.h),k;
  function ve(o,folga){var dx=o.x-t.x,dz=o.z-t.z,a=dx*sx+dz*sz,b=Math.abs(-dx*sz+dz*sx);if(a>0&&a<folga+t.d.l/2&&b<2.1)return true}
  var tapa=false;for(k=0;k<transito.length;k++)if(k!==n&&ve(transito[k],5.5)){alvo=0;break}for(k=0;k<obst.length;k++)if(ve(obst[k],6.5)){alvo=0;tapa=true}
  if(t.susto>0){t.susto-=dt;alvo=0}
  if(tapa){t.par+=dt;if(t.par>4&&D<30){t.par=-5;Som.buzina()}}else if(alvo===0){t.par+=dt;if(t.par>14&&D>45){nasce(t,J,85,165);continue}}else t.par=0;
  var ch=t.i+'_'+t.j;if(!t.curva&&t.s>48&&t.s<=61){if(!ocup[ch]||ocup[ch]===t)ocup[ch]=t;else if(t.s>56)alvo=0}
  t.v+=Math.max(-16*dt,Math.min(5*dt,alvo-t.v));if(t.v<0)t.v=0;t.s+=t.v*dt;
  if(!t.curva){if(t.s>=61){if(ocup[ch]&&ocup[ch]!==t){t.s=61;t.v=0}else{ocup[ch]=t;t.curva=1;t.s=0;var a=pt(t.i,t.j,t.dir,-9,3),c=pt(t.i,t.j,t.prox,9,3),e=DIR[(t.dir+1)%4],q=DIR[(t.prox+1)%4],reto=t.dir===t.prox;t.q=[a,reto?[(a[0]+c[0])/2,(a[1]+c[1])/2]:[RX(t.i)+e[0]*3+q[0]*3,RZ(t.j)+e[1]*3+q[1]*3],c];t.len=reto?18:Math.hypot(a[0]-t.q[1][0],a[1]-t.q[1][1])*1.62}}
   if(!t.curva){var p=pt(t.i-DIR[t.dir][0],t.j-DIR[t.dir][1],t.dir,t.s,3);t.x=p[0];t.z=p[1];t.h=Math.atan2(DIR[t.dir][0],DIR[t.dir][1])}}
  if(t.curva){var u=Math.min(1,t.s/t.len),w=1-u,A=t.q[0],B=t.q[1],C=t.q[2];t.x=w*w*A[0]+2*w*u*B[0]+u*u*C[0];t.z=w*w*A[1]+2*w*u*B[1]+u*u*C[1];t.h=Math.atan2(w*(B[0]-A[0])+u*(C[0]-B[0]),w*(B[1]-A[1])+u*(C[1]-B[1]));if(u>=1){if(ocup[ch]===t)delete ocup[ch];t.dir=t.prox;t.i+=DIR[t.dir][0];t.j+=DIR[t.dir][1];t.s=9;t.curva=0;escolhe(t)}}
  t.m.position.set(t.x,0,t.z);t.m.rotation.y=t.h}}
// ---- peões ----
var peoes=[];
function criaPeoes(n){var pe=[0xf0c39a,0xd9a273,0x8a5a3c,0xf6d2b3],cb=[0x4a2f1d,0x1b1d22,0xc98d32,0x8a3b1f,0x9a9a9a];for(var i=0;i<n;i++){var g=boneco({pele:pe[i%4],cabelo:cb[(i*3)%5],camisola:CT[(i*5+1)%8],calcao:[0x35506b,0x6b4a2b,0x23262e,0x4d6472][i%4],meias:pe[i%4],botas:0x3b3f48,longo:i%2,escala:i%5===3?.8:1.06});peoes.push({m:g,f:i,v:1.3+Math.random()*.5,sen:i%2?1:-1,b:null,s:Math.random()*200,fuga:0})}}
function mexePeoes(dt,J,jv,fala){peoes.forEach(function(p){if(!p.b||Math.hypot(p.x-J.x,p.z-J.z)>95){for(var n=0;n<12;n++){var c=Math.floor(Math.random()*NC),r=Math.floor(Math.random()*NR),x=RX(c)+35,z=RZ(r)+35,D=Math.hypot(x-J.x,z-J.z);if(MAPA[r][c]==='='||MAPA[r][c+1]==='='||D>90||(p.b&&D<45))continue;p.b=[x,z];p.s=Math.random()*208;break}if(!p.b)return}
  p.para=Math.max(0,(p.para||0)-dt);if(!p.para)p.s=(p.s+p.v*p.sen*dt+208)%208;var l=Math.floor(p.s/52),a=p.s%52-26,q=[[a,-26],[26,a],[-a,26],[-26,-a]][l],nx=[0,1,0,-1][l],nz=[-1,0,1,0][l];
  var bx=p.b[0]+q[0],bz=p.b[1]+q[1],d=Math.hypot(bx-J.x,bz-J.z);
  if(jv>4&&d<6&&!p.susto){p.susto=2.2;fala(p,SUSTOS[Math.floor(Math.random()*SUSTOS.length)]);J.susto&&J.susto()}
  if(p.susto){p.susto=Math.max(0,p.susto-dt)}p.fuga+=((p.susto?1:0)-p.fuga)*Math.min(1,dt*9);
  if(!p.para&&jv<=2&&d<2.6&&!(p.disse>0)){p.para=2.4;p.disse=14;fala(p,FALAS[Math.floor(Math.random()*FALAS.length)]);p.olha=1}p.disse=(p.disse||0)-dt;
  p.x=bx-nx*p.fuga*3;p.z=bz-nz*p.fuga*3;p.f+=dt*p.v*4.6;var y=M.altura(p.x,p.z)+Math.abs(Math.sin(p.fuga*3.14))*.8;p.m.position.set(p.x,y,p.z);
  p.m.rotation.y=p.para?Math.atan2(J.x-p.x,J.z-p.z):Math.atan2([1,0,-1,0][l]*p.sen,[0,1,0,-1][l]*p.sen);anda(p.m,p.f,p.para?0:.5);if(p.para)p.m.br[1].rotation.set(-2.7,0,Math.sin(p.para*12)*.3);p.m.visible=d<90})}
// ---- bolas de futebol ----
var bolas=[];
function bola(x,z){var t=M.tex(M.tela(128,64,function(c){c.fillStyle='#fff';c.fillRect(0,0,128,64);c.fillStyle='#20242c';for(var i=0;i<5;i++)for(var j=0;j<3;j++){c.beginPath();for(var k=0;k<5;k++)c.lineTo(i*25.6+(j%2)*12.8+Math.cos(k*1.257)*6.5,j*22+10+Math.sin(k*1.257)*6);c.fill()}}));
 var m=new T.Mesh(new T.SphereGeometry(.34,18,12),new T.MeshLambertMaterial({map:t}));m.castShadow=true;cena.add(m);var b={m:m,x:x,z:z,y:.5,vx:0,vy:0,vz:0,ox:x,oz:z};bolas.push(b);return b}
var ax=new T.Vector3(),qt=new T.Quaternion();
function mexeBolas(dt,aoGolo){bolas.forEach(function(b){var sp=Math.hypot(b.vx,b.vz),n=Math.max(1,Math.ceil(sp*dt/.3)),h=dt/n;for(var k=0;k<n;k++){var px=b.x;b.x+=b.vx*h;b.z+=b.vz*h;b.y+=b.vy*h;b.vy-=17*h;
   M.balizas.forEach(function(g){if(b.golo)return;if((px-g.x)*g.s<=0&&(b.x-g.x)*g.s>0&&b.z>g.z0&&b.z<g.z1&&b.y<g.h){b.golo=2.4;aoGolo(b,g)}});
   var hit=M.resolve(b,.34,b.y-.34);if(hit){var vn=b.vx*hit[0]+b.vz*hit[1];if(vn<0){var r=b.golo?1.05:1.6;b.vx-=r*vn*hit[0];b.vz-=r*vn*hit[1]}}
   var c=M.altura(b.x,b.z)+.34;if(b.y<c){b.y=c;b.vy=b.vy<-2?-b.vy*.55:0}}
  var at=b.y<M.altura(b.x,b.z)+.4?1.1:.15;b.vx*=Math.exp(-at*dt);b.vz*=Math.exp(-at*dt);if(sp>.02){ax.set(b.vz/sp,0,-b.vx/sp);qt.setFromAxisAngle(ax,sp*dt/.34);b.m.quaternion.premultiply(qt)}
  if(b.golo){b.golo-=dt;if(b.golo<=0){b.golo=0;volta(b)}}if(b.z>262||Math.hypot(b.x-b.ox,b.z-b.oz)>60)volta(b);b.m.position.set(b.x,b.y,b.z)})}
function volta(b){b.x=b.ox;b.z=b.oz;b.y=3;b.vx=b.vz=b.vy=0}
return{ini:function(c){cena=c;M.mats.carro=new T.MeshPhongMaterial({vertexColors:true,shininess:70,specular:0x555a60});M.mats.farol=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false})},
 carro:carro,pinta:pinta,poeCarro:poeCarro,circulos:circulos,boneco:boneco,anda:anda,cao:cao,transito:transito,criaTransito:criaTransito,mexeTransito:mexeTransito,peoes:peoes,criaPeoes:criaPeoes,mexePeoes:mexePeoes,bolas:bolas,bola:bola,mexeBolas:mexeBolas,volta:volta,haRua:haRua,DIR:DIR}
})();
