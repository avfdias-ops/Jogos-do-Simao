// Planeta Bloco · núcleo: gravação, som, 3D, física, câmara e comandos
var B=(function(){
'use strict';
var T=THREE,B={T:T};
// ---------- gravação ----------
var CH='planeta_bloco_v1',DEF={moedas:20,som:1,av:{},tem:{},rec:{},cont:{},med:{},ilha:null};
B.g=(function(){var o={};try{o=JSON.parse(localStorage.getItem(CH))||{}}catch(e){}for(var k in DEF)if(o[k]===undefined)o[k]=JSON.parse(JSON.stringify(DEF[k]));return o})();
B.grava=function(){try{localStorage.setItem(CH,JSON.stringify(B.g))}catch(e){}};
B.conta=function(k,n){B.g.cont[k]=(B.g.cont[k]||0)+(n||1);if(B.verMedalhas)B.verMedalhas();B.grava();return B.g.cont[k]};
B.moedas=function(n){B.g.moedas+=n;B.grava();var e=document.getElementById('nmoedas');if(e)e.textContent=B.g.moedas};
// números grandes em português: 12,3 mil; 4,5 M; 7,8 mil M; 1,2 B
B.num=function(n){n=Math.floor(n);if(n<1e4)return String(n);var u=['','mil','M','mil M','B','mil B','T','mil T','Q'],i=0;while(n>=1e3&&i<u.length-1){n/=1e3;i++}return(n<100?(Math.floor(n*10)/10).toString().replace('.',','):Math.floor(n))+' '+u[i]};
B.rnd=function(a,b){return a+Math.random()*(b-a)};
B.um=function(l){return l[Math.floor(Math.random()*l.length)]};
B.semente=function(s){return function(){s=(s*16807)%2147483647;return s/2147483647}};
B.lim=function(v,a,b){return v<a?a:v>b?b:v};
// ---------- som ----------
var ac;B.ligaSom=function(){if(!ac){var A=window.AudioContext||window.webkitAudioContext;if(A)ac=new A()}if(ac&&ac.state!=='running'&&ac.resume)ac.resume()};
function nota(f,f2,d,t,v,q){if(!ac||!B.g.som)return;var o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+(q||0);o.type=t;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(ac.destination);o.start(n);o.stop(n+d+.02)}
B.som=function(k){switch(k){
case 'salto':nota(260,520,.16,'square',.05);break;
case 'moeda':nota(880,880,.08,'square',.05);nota(1320,1320,.16,'square',.05,.08);break;
case 'bandeira':[523,659,784].forEach(function(f,i){nota(f,f,.16,'triangle',.14,i*.09)});break;
case 'cair':nota(420,90,.4,'sawtooth',.06);break;
case 'mola':nota(180,900,.3,'triangle',.16);break;
case 'por':nota(300,190,.08,'square',.07);break;
case 'tirar':nota(190,90,.1,'square',.07);break;
case 'chuto':nota(170,60,.14,'triangle',.3);break;
case 'bip':nota(600,600,.12,'square',.06);break;
case 'clique':nota(500,700,.06,'triangle',.1);break;
case 'festa':[523,659,784,1047,784,1047].forEach(function(f,i){nota(f,f,.2,'triangle',.14,i*.12)});break}};
// ---------- 3D ----------
var cv=document.getElementById('c'),R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;
var pr=Math.min(window.devicePixelRatio||1,1.6);R.setPixelRatio(pr);
B.R=R;B.cam=new T.PerspectiveCamera(58,1,.1,260);
B.cor=function(c){return new T.Color(c).convertSRGBToLinear()};
var mats={};B.mat=function(c,brilho){var k=c+'_'+(brilho||0);if(!mats[k]){mats[k]=new T.MeshLambertMaterial({color:B.cor(c)});if(brilho)mats[k].emissive=B.cor(c).multiplyScalar(brilho);mats[k].fixo=1}return mats[k]};
B.tela=function(w,h,f){var c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);var t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};
var tb=B.tela(64,64,function(c){c.fillStyle='#fff';c.fillRect(0,0,64,64);for(var i=0;i<70;i++){c.fillStyle='rgba(0,0,0,'+Math.random()*.045+')';c.fillRect(Math.floor(Math.random()*8)*8,Math.floor(Math.random()*8)*8,8,8)}
 c.strokeStyle='rgba(0,0,0,.17)';c.lineWidth=3;c.strokeRect(0,0,64,64);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(3,3,58,2);c.fillRect(3,3,2,58)});
tb.wrapS=tb.wrapT=T.RepeatWrapping;tb.anisotropy=Math.min(4,R.capabilities.getMaxAnisotropy());tb.fixo=1;
B.matBloco=new T.MeshLambertMaterial({map:tb,vertexColors:true});B.matBloco.fixo=1;
B.matVidro=new T.MeshLambertMaterial({map:tb,vertexColors:true,transparent:true,opacity:.45,depthWrite:false});B.matVidro.fixo=1;
// junta muitas caixas numa só malha (1 desenho por mundo)
var F=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
B.malha=function(cs,mat,tapa){var p=[],n=[],u=[],k=[],ix=[],v=0;
 cs.forEach(function(b){var c=B.cor(b.cor),ct=b.topo?B.cor(b.topo):c;
  F.forEach(function(f,fi){if(tapa&&tapa(b,f))return;
   var eu=fi<2?2:0,ev=fi===2||fi===3?2:1,en=fi>>1,D=[b.w,b.h,b.d],P=[b.x,b.y,b.z],s=f[en],cc=fi===2?ct:c;
   for(var i=0;i<4;i++){var a=(i===1||i===2)?1:-1,e=i>1?1:-1,q=[0,0,0];q[en]=P[en]+s*D[en]/2;q[eu]=P[eu]+a*D[eu]/2;q[ev]=P[ev]+e*D[ev]/2;
    p.push(q[0],q[1],q[2]);n.push(f[0],f[1],f[2]);u.push((a+1)/2*Math.max(1,Math.round(D[eu])),(e+1)/2*Math.max(1,Math.round(D[ev])));
    var z=ev===1&&e<0?.78:1;k.push(cc.r*z,cc.g*z,cc.b*z)}
   var vira=(fi===0||fi===2||fi===5);if(vira)ix.push(v,v+2,v+1,v,v+3,v+2);else ix.push(v,v+1,v+2,v,v+2,v+3);v+=4})});
 var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('color',new T.Float32BufferAttribute(k,3));g.setIndex(ix);
 var m=new T.Mesh(g,mat||B.matBloco);m.castShadow=m.receiveShadow=true;return m};
// placa com texto (sempre virada para a câmara)
B.placa=function(txt,o){o=o||{};var t=B.tela(512,160,function(c,w,h){var fs=o.fs||74;c.font='900 '+fs+'px Verdana,Arial,sans-serif';while(c.measureText(txt).width>470&&fs>20){fs-=4;c.font='900 '+fs+'px Verdana,Arial,sans-serif'}
  var l=c.measureText(txt).width+44,x=(w-l)/2,r=34;c.fillStyle=o.fundo||'#16264d';c.beginPath();c.moveTo(x+r,20);c.arcTo(x+l,20,x+l,140,r);c.arcTo(x+l,140,x,140,r);c.arcTo(x,140,x,20,r);c.arcTo(x,20,x+l,20,r);c.fill();c.fillStyle=o.cor||'#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,w/2,84)});
 var s=new T.Sprite(new T.SpriteMaterial({map:t}));var e=o.e||4;s.scale.set(e,e*160/512,1);return s};
// ---------- mundo ----------
B.Mundo=function(o){var w={o:o,g:new T.Group(),solidos:[],est:[],moveis:[],zonas:[],moedas:[],spawn:{x:0,y:0,z:0,a:0},fundo:-14,t:0};
 w.caixa=function(b){b.h=b.h||1;w.est.push(b);if(!b.oca)w.solidos.push(b);return b};
 // plataforma: y é o topo
 w.plat=function(x,y,z,l,d,cor,ex){var b={x:x,y:y-.4,z:z,w:l,h:.8,d:d,cor:cor};for(var k in ex||{})b[k]=ex[k];if(ex&&ex.h)b.y=y-ex.h/2;if(b.dyn){b.m=B.malha([{x:0,y:0,z:0,w:l,h:b.h,d:d,cor:cor,topo:b.topo}]);b.m.position.set(b.x,b.y,b.z);w.g.add(b.m);w.solidos.push(b);w.moveis.push(b);b.x0=b.x;b.y0=b.y;b.z0=b.z;return b}return w.caixa(b)};
 w.zona=function(x,y,z,l,h,d,f){var q={x:x,y:y+h/2,z:z,w:l,h:h,d:d,f:f,dentro:false};w.zonas.push(q);return q};
 w.moeda=function(x,y,z){var m=new T.Mesh(gMoeda,B.mat('#ffcf24',.35));m.position.set(x,y+.9,z);w.g.add(m);w.moedas.push(m)};
 w.perto=function(){return w.solidos};
 w.arvore=function(x,y,z,c,k){k=k||1;w.caixa({x:x,y:y+1*k,z:z,w:.7*k,h:2*k,d:.7*k,cor:'#8a5a33'});w.caixa({x:x,y:y+2.7*k,z:z,w:2.6*k,h:1.5*k,d:2.6*k,cor:c||'#3fae49',oca:1});w.caixa({x:x,y:y+3.9*k,z:z,w:1.5*k,h:1*k,d:1.5*k,cor:c||'#55c659',oca:1})};
 w.fecha=function(){if(w.est.length)w.g.add(B.malha(w.est));ceu(w,o.ceu||{})};return w};
var gMoeda=new T.CylinderGeometry(.38,.38,.12,14);gMoeda.rotateX(Math.PI/2);gMoeda.fixo=1;
B.cena=new T.Scene();
var hemi=new T.HemisphereLight(0xffffff,0x8899aa,.75),sol=new T.DirectionalLight(0xfff2d8,.95);sol.castShadow=true;sol.shadow.mapSize.set(1024,1024);
(function(s){s.left=s.bottom=-20;s.right=s.top=20;s.near=1;s.far=90;sol.shadow.bias=-.0015;sol.shadow.normalBias=.04})(sol.shadow.camera);
B.cena.add(hemi,sol,sol.target);
function ceu(w,c){var a=c.cima||'#3d8bf2',b=c.baixo||'#c9ecff';
 var t=B.tela(8,256,function(x){var g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,a);g.addColorStop(.52,b);g.addColorStop(1,c.fundo||b);x.fillStyle=g;x.fillRect(0,0,8,256)});
 var d=new T.Mesh(new T.SphereGeometry(220,20,14),new T.MeshBasicMaterial({map:t,side:T.BackSide,fog:false,depthWrite:false}));d.renderOrder=-5;w.g.add(d);w.domo=d;
 w.nevoa=new T.Fog(B.cor(b),c.n0||55,c.n1||170);w.luz=c.luz||1;
 var r=B.semente(77),cs=[];for(var i=0;i<34;i++){var an=r()*6.28,di=45+r()*90,y=(r()<.5?-26-r()*14:16+r()*30),l=6+r()*10;cs.push({x:Math.cos(an)*di,y:y,z:Math.sin(an)*di,w:l,h:2,d:l*.6,cor:c.nuvem||'#ffffff'},{x:Math.cos(an)*di+l*.15,y:y+1.6,z:Math.sin(an)*di,w:l*.5,h:1.6,d:l*.4,cor:c.nuvem||'#ffffff'})}
 var nm=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.86});w.nuvens=B.malha(cs,nm);w.nuvens.castShadow=w.nuvens.receiveShadow=false;w.g.add(w.nuvens);
 if(c.estrelas){var p=[];for(i=0;i<500;i++){var u=r()*6.28,v=r()*1.5-.2;p.push(Math.cos(u)*Math.cos(v)*200,Math.sin(v)*200,Math.sin(u)*Math.cos(v)*200)}var g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));w.est2=new T.Points(g,new T.PointsMaterial({color:0xffffff,size:1.6,fog:false}));w.domo.add(w.est2)}}
B.poe=function(w){if(B.w){B.cena.remove(B.w.g);B.w.g.traverse(function(o){if(o.geometry&&!o.geometry.fixo)o.geometry.dispose();var m=o.material;if(m&&!m.fixo){if(m.map&&!m.map.fixo)m.map.dispose();m.dispose()}})}
 B.w=w;B.cena.add(w.g);B.cena.fog=w.nevoa;hemi.intensity=.75*w.luz;sol.intensity=.95*w.luz};
// ---------- partículas ----------
var NP=140,pg=new T.BoxGeometry(.2,.2,.2),pm=new T.MeshBasicMaterial({color:0xffffff}),pi=new T.InstancedMesh(pg,pm,NP),ps=[],pn=0,ob=new T.Object3D();pi.frustumCulled=false;B.cena.add(pi);
for(var i=0;i<NP;i++){ps.push({v:0});ob.scale.set(0,0,0);ob.updateMatrix();pi.setMatrixAt(i,ob.matrix);pi.setColorAt(i,new T.Color(1,1,1))}
B.faisca=function(x,y,z,cores,n,f){f=f||4;for(var i=0;i<n;i++){var p=ps[pn];p.x=x;p.y=y;p.z=z;p.vx=B.rnd(-f,f);p.vy=B.rnd(.3*f,1.6*f);p.vz=B.rnd(-f,f);p.v=B.rnd(.5,1.1);pi.setColorAt(pn,B.cor(B.um(cores)));pn=(pn+1)%NP}pi.instanceColor.needsUpdate=true};
function partic(dt){for(var i=0;i<NP;i++){var p=ps[i];if(p.v<=0&&!p.s)continue;p.v-=dt;p.vy-=12*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;var s=Math.max(0,Math.min(1,p.v*2));p.s=s;ob.position.set(p.x,p.y,p.z);ob.rotation.set(p.v*5,p.v*7,0);ob.scale.set(s,s,s);ob.updateMatrix();pi.setMatrixAt(i,ob.matrix)}pi.instanceMatrix.needsUpdate=true}
// ---------- física ----------
B.GRAV=26;B.SALTO=11;B.VEL=7;
function toca(e,s,ep){return !s.fora&&e.x+e.r>s.x-s.w/2&&e.x-e.r<s.x+s.w/2&&e.z+e.r>s.z-s.d/2&&e.z-e.r<s.z+s.d/2&&e.y+e.h>s.y-s.h/2+.01&&e.y<s.y+s.h/2-(ep===undefined?.01:ep)}
B.toca=toca;
B.corpo=function(x,y,z){return{x:x,y:y,z:z,vx:0,vy:0,vz:0,ex:0,ez:0,r:.4,h:1.75,ang:0,chao:null,ar:0}};
B.move=function(e,dt,w){var i,s,L;
 if(e.chao&&e.chao.fora)e.chao=null;
 if(e.chao&&e.chao.dyn){e.x+=e.chao.dx||0;e.y+=e.chao.dy||0;e.z+=e.chao.dz||0}
 e.ex*=.93;e.ez*=.93;
 e.x+=(e.vx+e.ex)*dt;L=w.perto(e);for(i=0;i<L.length;i++){s=L[i];if(toca(e,s)){var t=s.y+s.h/2;if(e.chao&&t-e.y<=.36)e.y=t;else e.x=e.x<s.x?s.x-s.w/2-e.r-.001:s.x+s.w/2+e.r+.001}}
 e.z+=(e.vz+e.ez)*dt;L=w.perto(e);for(i=0;i<L.length;i++){s=L[i];if(toca(e,s)){t=s.y+s.h/2;if(e.chao&&t-e.y<=.36)e.y=t;else e.z=e.z<s.z?s.z-s.d/2-e.r-.001:s.z+s.d/2+e.r+.001}}
 e.vy=Math.max(-28,e.vy-B.GRAV*dt);e.y+=e.vy*dt;e.chao=null;L=w.perto(e);
 for(i=0;i<L.length;i++){s=L[i];if(toca(e,s,0)){if(e.vy<=0){e.y=s.y+s.h/2;e.chao=s;e.vy=0}else{e.y=s.y-s.h/2-e.h;e.vy=0}}}
 if(e.chao){e.ar=0;if(e.chao.pisa)e.chao.pisa(e,e.chao)}else e.ar+=dt};
// ---------- comandos ----------
var I=B.i={x:0,y:0,salto:0,arr:0};var teclas={},joy=null,olha=null,jb=document.getElementById('joy'),jp=document.getElementById('joyp');
B.rato=null; // função chamada num toque curto (modo construir)
function ini(id,x,y){B.ligaSom();if(!joy&&x<innerWidth*.42&&y>innerHeight*.3){joy={id:id,x:x,y:y,t:Date.now(),m:0};jb.style.left=x+'px';jb.style.top=y+'px';jb.className='on';mexe(id,x,y)}else if(!olha)olha={id:id,x:x,y:y,x0:x,y0:y,t:Date.now(),m:0}}
function mexe(id,x,y){if(joy&&joy.id===id){var dx=x-joy.x,dy=y-joy.y,l=Math.sqrt(dx*dx+dy*dy),m=56;joy.m=Math.max(joy.m,l);if(l>m){dx*=m/l;dy*=m/l}I.x=dx/m;I.y=-dy/m;jp.style.transform='translate('+dx+'px,'+dy+'px)'}
 else if(olha&&olha.id===id){var ax=x-olha.x,ay=y-olha.y;olha.m+=Math.abs(ax)+Math.abs(ay);olha.x=x;olha.y=y;if(olha.m>10){B.v.a-=ax*.0065;B.v.p=B.lim(B.v.p+ay*.005,-.25,1.25);B.v.livre=1.6}}}
function fim(id,x,y){if(joy&&joy.id===id){if(joy.m<10&&Date.now()-joy.t<300&&B.rato)B.rato(joy.x,joy.y);joy=null;I.x=I.y=0;jb.className=''}else if(olha&&olha.id===id){if(olha.m<=10&&Date.now()-olha.t<400&&B.rato)B.rato(olha.x0,olha.y0);olha=null}}
function dedos(f){return function(ev){ev.preventDefault();for(var i=0;i<ev.changedTouches.length;i++){var t=ev.changedTouches[i];f(t.identifier,t.clientX,t.clientY)}}}
var np={passive:false};cv.addEventListener('touchstart',dedos(ini),np);cv.addEventListener('touchmove',dedos(mexe),np);cv.addEventListener('touchend',dedos(fim),np);cv.addEventListener('touchcancel',dedos(fim),np);
cv.addEventListener('mousedown',function(e){B.ligaSom();if(!olha)olha={id:'r',x:e.clientX,y:e.clientY,x0:e.clientX,y0:e.clientY,t:Date.now(),m:0}});
window.addEventListener('mousemove',function(e){mexe('r',e.clientX,e.clientY)});window.addEventListener('mouseup',function(e){fim('r',e.clientX,e.clientY)});
B.solta=function(){joy=olha=null;I.x=I.y=I.salto=I.arr=0;jb.className='';teclas={}};
function tec(d){return function(e){var k=e.key.toLowerCase();if(k===' '||k.indexOf('arrow')===0)e.preventDefault();if(d&&k===' '&&!teclas[k])B.saltar();if(d&&k==='e'&&!teclas[k]&&B.w&&B.w.accao)B.w.accao();if(k===' ')I.arr=d;teclas[k]=d;if(!joy){I.x=((teclas.d||teclas.arrowright)?1:0)-((teclas.a||teclas.arrowleft)?1:0);I.y=((teclas.w||teclas.arrowup)?1:0)-((teclas.s||teclas.arrowdown)?1:0)}}}
window.addEventListener('keydown',tec(1));window.addEventListener('keyup',tec(0));window.addEventListener('blur',function(){B.solta()});
B.saltar=function(){I.salto=.14}; // guarda o salto um instante: perdoa toques adiantados
// ---------- câmara ----------
var V=B.v={a:0,p:.42,d:8.5,livre:0,x:0,y:0,z:0};
function camara(e,dt,ja){var w=B.w;if(w.camara){w.camara(B.cam,dt);return}
 var k=ja?1:1-Math.exp(-dt*12);V.x+=(e.x-V.x)*k;V.z+=(e.z-V.z)*k;V.y+=(e.y+1.5-V.y)*(ja?1:1-Math.exp(-dt*7));
 V.livre-=dt;if(V.livre<=0&&(Math.abs(I.x)>.15)&&I.y>-.4)V.a-=I.x*dt*1.1; // a câmara acompanha as curvas
 var cp=Math.cos(V.p),ux=Math.sin(V.a)*cp,uy=Math.sin(V.p),uz=Math.cos(V.a)*cp,d=(w.dist||V.d)*(e.esc>1?1+(e.esc-1)*.6:1),L=w.perto(e,d),i,q;
 for(q=1.4;q<d;q+=.4){var px=V.x+ux*q,py=V.y+uy*q,pz=V.z+uz*q,bate=false;for(i=0;i<L.length;i++){var s=L[i];if(!s.fora&&!s.fino&&Math.abs(px-s.x)<s.w/2+.2&&Math.abs(py-s.y)<s.h/2+.2&&Math.abs(pz-s.z)<s.d/2+.2){bate=true;break}}if(bate){d=Math.max(1.6,q-.4);break}}
 V.r=V.r===undefined||ja?d:d<V.r?d:V.r+(d-V.r)*Math.min(1,dt*4);
 B.cam.position.set(V.x+ux*V.r,V.y+uy*V.r,V.z+uz*V.r);B.cam.lookAt(V.x,V.y,V.z)}
B.camara=camara;
B.tam=function(){var w=innerWidth,h=innerHeight;R.setSize(w,h,false);B.cam.aspect=w/h;B.cam.fov=w<h?72:58;B.cam.updateProjectionMatrix()};
window.addEventListener('resize',B.tam);B.tam();
// ---------- desenho + ajuste automático de qualidade ----------
var lento=0,nq=0,md=0;
B.desenha=function(e,dt){partic(dt);var w=B.w;w.domo.position.copy(B.cam.position);w.nuvens.rotation.y+=dt*.004;
 var bx=Math.round(e.x),by=Math.round(e.y),bz=Math.round(e.z);sol.target.position.set(bx,by,bz);sol.position.set(bx+16,by+34,bz+12);
 R.render(B.cena,B.cam);md++;if(md>60&&dt<.2){lento=dt>.03?lento+1:Math.max(0,lento-1);if(lento>50&&nq<3){lento=0;nq++;if(nq===1)R.setPixelRatio(Math.min(pr,1));if(nq===2){sol.castShadow=false}if(nq===3)R.setPixelRatio(.75);B.tam()}}};
B.qualidade=function(){return nq};
return B})();
