// Ciclo do jogo, controlos, câmara, mapa e ecrãs
(function(){
'use strict';
var $=function(i){return document.getElementById(i)},T=window.THREE;
if(!T){$('iniT').textContent='Não foi possível carregar o 3D. Confirma a internet e abre outra vez.';return}
var C=$('c'),rend,cena,cam,W,H,M=Mundo,X=Atores,t=0,jogando=false,pausa=true,nivel=0;
// ---- gravação ----
var KEY='cidade_golaco_v1',S={moedas:0,feitos:{},carros:['pinga'],carro:'pinga',cores:{},camisolas:[0],camisola:0,bolas:[],som:true,hora:9};
try{var g0=JSON.parse(localStorage.getItem(KEY));if(g0)for(var kk in g0)S[kk]=g0[kk]}catch(e){}
function grava(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function moedas(n){S.moedas+=n;$('moe').textContent=S.moedas;grava()}
// ---- estado ----
var casa=LUGAR.casa.p,J={x:casa[0]+.5,y:0,z:casa[1]-.2,h:.4,vy:0,v:0,carro:null,chao:true,fase:0},eu,meu,carros=[],cy=Math.PI,cp=.3,mexeu=0,camD=6,camL=6,treme=0,foco=new T.Vector3(),camP=new T.Vector3();
var ctl={x:0,y:0,a:0,b:0},teclas={},pets=null,petSegue=false,alvo=null,alvoIc='',rotaP=[],rotaT=0,extra=[],veiculo=null;
function P2(id){return S.feitos[id]}
// ---- partículas, moedas, cones ----
var parts=[],pInst,mInst,ms=[],bInst,douradas=[],cInst,cones=[],D=null,setas;
var DOUR=[[RX(0)+34,RZ(4)+22],[RX(2)-42,RZ(1)+25],[RX(1)+60,RZ(2)+12],[-14,RZ(3)+26],[RX(5)+55,RZ(0)+13],[RX(6)+50,RZ(4)+52],[RX(0)+36,RZ(2)+50],[RX(6)+11,RZ(5)+11],[RX(3)+37,RZ(5)+30],[RX(2)+14,RZ(0)+40],[RX(1)+16,RZ(5)+37],[RX(4)+35,RZ(1)+43],[-38,RZ(6)+36],[215,RZ(6)+32],[-225,RZ(6)+33]];
function preparaCoisas(){
 pInst=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial({transparent:true,opacity:.85}),90);pInst.frustumCulled=false;for(var i=0;i<90;i++){pInst.setColorAt(i,new T.Color(1,1,1));parts.push({v:0})}cena.add(pInst);
 var mg=new T.CylinderGeometry(.42,.42,.1,18);mg.rotateX(Math.PI/2);mInst=new T.InstancedMesh(mg,new T.MeshPhongMaterial({color:0xffb800,emissive:0x7a4a00,shininess:90}),100);mInst.frustumCulled=false;cena.add(mInst);
 M.rampas.forEach(function(r){for(var k=0;k<3;k++)ms.push({x:r.x+r.fx*(r.l/2+1+k*2.4),z:r.z+r.fz*(r.l/2+1+k*2.4),y:r.h+1.5-k*.15})});
 var n=0;while(ms.length<100&&n++<4000){var h=n%3===0,o;if(h)o={x:(Math.random()-.5)*430,z:RZ(NR)+14+Math.random()*22};else{var i2=Math.floor(Math.random()*NC),j2=Math.floor(Math.random()*NR),l=(Math.random()-.5)*48;o=n%2?{x:RX(i2)+35+l,z:RZ(j2)+8.8}:{x:RX(i2)+8.8,z:RZ(j2)+35+l}}if(livre(o)&&!ms.some(function(q){return Math.hypot(q.x-o.x,q.z-o.z)<9})){o.y=M.altura(o.x,o.z)+.9;ms.push(o)}}
 bInst=new T.InstancedMesh(new T.SphereGeometry(.5,16,12),new T.MeshPhongMaterial({color:0xffc400,emissive:0xa06000,shininess:120,specular:0xffffff}),DOUR.length);bInst.frustumCulled=false;cena.add(bInst);douradas=DOUR.map(function(p){return{x:p[0],z:p[1]}});
 var cg=new M.Geo();cg.box(0,0,0,.6,.07,.6,0x23262e);cg.cil(0,.06,0,.05,.22,.75,0xff6a13,10);cg.cil(0,.34,0,.13,.17,.18,0xffffff,10);cInst=new T.InstancedMesh(cg.malha(),M.mats.cor,40);cInst.castShadow=true;cInst.frustumCulled=false;cena.add(cInst);
 for(i=0;i<40;i++){var c=i<14?{x:RX(6)+12+(i%7)*3.4,z:RZ(4)+(i<7?20:33)}:i<26?{x:RX(0)+12+((i-14)%6)*3,z:RZ(4)+(i<20?33:37)}:i<33?{x:RX(5)+14+(i-26)*3,z:RZ(3)+58}:{x:RX(5)+20+(i-33)*3.2,z:RZ(1)+58};c.ox=c.x;c.oz=c.z;c.y=M.altura(c.x,c.z);c.vx=c.vy=c.vz=c.r=c.t=0;cones.push(c)}
 var sg=new M.Geo();sg.quad([-1.1,0,.7],[0,0,-.9],[0,0,-.1],[-1.1,0,1.5],0x35c8ff);sg.quad([0,0,-.9],[1.1,0,.7],[1.1,0,1.5],[0,0,-.1],0x35c8ff);setas=new T.InstancedMesh(sg.malha(),new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.85,side:T.DoubleSide,depthWrite:false}),30);setas.frustumCulled=false;cena.add(setas);D=new T.Object3D()}
function part(x,y,z,vx,vy,vz,s,cor,vida,g){for(var i=0;i<parts.length;i++)if(parts[i].v<=0){var p=parts[i];p.x=x;p.y=y;p.z=z;p.vx=vx;p.vy=vy;p.vz=vz;p.s=s;p.v=p.v0=vida;p.g=g||0;pInst.setColorAt(i,new T.Color(cor).convertSRGBToLinear());pInst.instanceColor.needsUpdate=true;return}}
function rd(a){return(Math.random()-.5)*2*a}
function festa(x,y,z,n){for(var i=0;i<n;i++)part(x,y,z,rd(5),4+Math.random()*5,rd(5),.13,[0xffc400,0xe53935,0x1e66f5,0x2fbf63,0xffffff][i%5],1.6,12)}
function livre(o){var q={x:o.x,z:o.z};return!M.resolve(q,1.3,0)&&!M.lagos.some(function(l){return Math.hypot(o.x-l[0],o.z-l[1])<l[2]})}
// ---- faróis (marcadores) ----
var farolG,FAR=[];
function icone(txt,cor){return new T.CanvasTexture(M.tela(128,128,function(g){g.fillStyle='#fff';g.beginPath();g.arc(64,64,60,0,7);g.fill();g.fillStyle=cor||'#ffc400';g.beginPath();g.arc(64,64,52,0,7);g.fill();g.fillStyle='#12203f';g.font='900 '+(txt.length>2&&/\d/.test(txt)?46:62)+'px "Trebuchet MS",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,64,69)}))}
function farol(o,txt,cor,fixo){var g=new T.Group(),c=new T.Color(cor||'#ffc400').convertSRGBToLinear();if(!farolG)farolG=new T.CylinderGeometry(3.2,3.2,3,28,1,true);
 var m=new T.Mesh(farolG,new T.MeshBasicMaterial({color:c,transparent:true,opacity:.32,side:T.DoubleSide,depthWrite:false}));m.position.y=1.5;g.add(m);var s=new T.Sprite(new T.SpriteMaterial({map:icone(txt,cor),depthTest:false,fog:false}));s.scale.set(2.6,2.6,1);s.position.y=5.4;g.add(s);g.sp=s;g.position.set(o.x,.1,o.z);cena.add(g);FAR.push(g);return g}
function tiraFarol(g){var i=FAR.indexOf(g);if(i>=0)FAR.splice(i,1);cena.remove(g)}
// ---- rota pelas estradas ----
var EDG=[],NODE=function(i,j){return i+j*(NC+1)};
for(var ej=0;ej<=NR;ej++)for(var ei=0;ei<=NC;ei++){if(ei<NC)EDG.push([ei,ej,ei+1,ej]);if(ej<NR&&!M.semEstrada(ei,ej,true))EDG.push([ei,ej,ei,ej+1])}
function naRua(x,z){var b=null,bd=1e9;EDG.forEach(function(e){var ax=RX(e[0]),az=RZ(e[1]),dx=RX(e[2])-ax,dz=RZ(e[3])-az,k=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(P*P))),px=ax+dx*k,pz=az+dz*k,d=Math.hypot(x-px,z-pz);if(d<bd){bd=d;b={x:px,z:pz,e:e,d:d}}});return b}
function rota(a,b){var s=naRua(a.x,a.z),f=naRua(b.x,b.z);if(s.e===f.e)return[s,f,b];var N=(NC+1)*(NR+1),d=[],pv=[],fe=[],i;for(i=0;i<N;i++){d[i]=1e9;pv[i]=-1}function xy(n){return{x:RX(n%(NC+1)),z:RZ(Math.floor(n/(NC+1)))}}function L(p,n){var q=xy(n);return Math.abs(p.x-q.x)+Math.abs(p.z-q.z)}
 [0,2].forEach(function(k){var n=NODE(s.e[k],s.e[k+1]);d[n]=L(s,n)});for(i=0;i<N;i++){var u=-1;for(var n=0;n<N;n++)if(!fe[n]&&(u<0||d[n]<d[u]))u=n;if(d[u]>=1e9)break;fe[u]=1;EDG.forEach(function(e){var p=NODE(e[0],e[1]),q=NODE(e[2],e[3]),o=p===u?q:q===u?p:-1;if(o>=0&&d[u]+P<d[o]){d[o]=d[u]+P;pv[o]=u}})}
 var p=NODE(f.e[0],f.e[1]),q=NODE(f.e[2],f.e[3]),n2=d[p]+L(f,p)<d[q]+L(f,q)?p:q,r=[];while(n2>=0){r.unshift(xy(n2));n2=pv[n2]}r.unshift(s);r.push(f,b);return r}
function desenhaSetas(){var n=0,falta=((t*6)%7),k,dk=0;if(alvo&&rotaP.length>1){for(k=0;k<rotaP.length-1&&n<30;k++){var a=rotaP[k],b=rotaP[k+1],l=Math.hypot(b.x-a.x,b.z-a.z);if(l<.5)continue;for(dk=falta;dk<l&&n<30;dk+=7){D.position.set(a.x+(b.x-a.x)*dk/l,0,a.z+(b.z-a.z)*dk/l);D.position.y=M.altura(D.position.x,D.position.z)+.1;D.rotation.set(0,Math.atan2(b.x-a.x,b.z-a.z)+Math.PI,0);D.scale.setScalar(1);D.updateMatrix();setas.setMatrixAt(n++,D.matrix)}falta=dk-l}}setas.count=n;setas.visible=n>0;setas.instanceMatrix.needsUpdate=true}
// ---- interface ----
var avT;function aviso(s,d){var a=$('aviso');a.textContent=s;a.style.opacity=1;clearTimeout(avT);avT=setTimeout(function(){a.style.opacity=0},d||3200)}
function tarefa(s,p){var e=$('tarefa');e.textContent='';e.classList.toggle('esc',!s);if(s){e.appendChild(document.createTextNode(s));if(p){var m=document.createElement('small');m.textContent=p;e.appendChild(m)}}}
var falas=[];function fala(p,s){var e=document.createElement('div');e.className='fala';e.textContent=s;$('falas').appendChild(e);falas.push({p:p,e:e,t:2.2})}
var vv=new T.Vector3();function mexeFalas(dt){falas=falas.filter(function(f){f.t-=dt;if(f.t<=0){f.e.remove();return false}vv.set(f.p.x,2.5,f.p.z).project(cam);var v=vv.z<1;f.e.style.display=v?'':'none';f.e.style.left=(vv.x*.5+.5)*W+'px';f.e.style.top=(-vv.y*.5+.5)*H+'px';return true})}
function abre(html,bts){pausa=true;Som.motor(false,0);soltaTudo();var c=$('cx');c.innerHTML=html;if(bts){var f=document.createElement('div');f.className='fila';bts.forEach(function(b){var e=document.createElement('button');e.className='bt '+(b.c||'');e.textContent=b.t;e.onclick=function(){if(b.f()!==false)fecha()};f.appendChild(e)});c.appendChild(f)}$('modal').classList.remove('esc');c.scrollTop=0}
function fecha(){$('modal').classList.add('esc');pausa=false}
function cab(i,n,q){return'<div class="top"><div class="ic">'+i+'</div><div>'+(q?'<div class="q">'+q+'</div>':'')+'<h2>'+n+'</h2></div></div>'}
function tmp(s){s=Math.round(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)}
// ---- missões ----
var marc={};
function abertas(){var n=0,o=[];MISSOES.forEach(function(m){var f=S.feitos[m.id];if(m.sempre){if(Object.keys(S.feitos).length)o.push(m)}else if(f)o.push(m);else if(n<3){n++;o.push(m)}});return o}
function marcadores(){for(var k in marc)tiraFarol(marc[k].f);marc={};if(Missoes.atual)return;abertas().forEach(function(m){var l=LUGAR[m.em].p,o={x:l[0],z:l[1],m:m,f:null};if(m.id==='livres'||m.id==='equipa')o.x+=0;o.f=farol(o,m.i,S.feitos[m.id]&&!m.sempre?'#bfe8cc':'#ffc400');marc[m.id]=o})}
var perguntou=null;
function convite(m){perguntou=m.id;var f=S.feitos[m.id];abre(cab(m.i,m.n,m.q)+'<p>'+m.t+'</p>'+(m.tempo&&f&&f.melhor?'<p><b>O teu melhor tempo: '+tmp(f.melhor)+'</b></p>':'')+'<p>Recompensa: 🪙 '+premio(m)+'</p>',[{t:'Vamos a isso!',c:'v',f:function(){comeca(m)}},{t:'Agora não',c:'b',f:function(){}}])}
function premio(m){return S.feitos[m.id]&&!m.sempre?Math.round(m.premio/2):m.premio}
var tent=0;function comeca(m){tent=0;fecha();for(var k in marc)tiraFarol(marc[k].f);marc={};alvo=null;Missoes.comeca(m)}
var arcoM,cachorro,fumoL=null,fumoK=0,aguaOn=false,jorro=false;
var ponte={J:J,get veiculo(){return veiculo},alvo:function(a,i){if(alvoF){tiraFarol(alvoF);alvoF=null}alvo=a;alvoIc=i;rotaT=0;if(a&&!a.d)alvoF=farol(a,i,'#35c8ff')},tarefa:tarefa,aviso:aviso,farol:farol,tiraFarol:tiraFarol,livre:livre,
 mapaExtra:function(l){extra=l},tenta:function(){tent++},
 espera:function(l){var b=X.boneco({camisola:0xffc400,calcao:0x1e66f5,longo:Math.random()<.5,cabelo:[0x4a2f1d,0xc98d32,0x1b1d22][Math.floor(Math.random()*3)]});b.position.set(l.x,M.altura(l.x,l.z),l.z);b.br[1].rotation.x=-2.7;return b},sobe:function(b){cena.remove(b);Som.porta()},
 segue:function(v){petSegue=v},poeCao:function(l){if(!cachorro)cachorro=X.cao();cachorro.visible=true;cachorro.position.set(l.x,M.altura(l.x,l.z),l.z);petSegue=false},
 missaoCarro:function(tp,p){if(veiculo)tiraCarro(veiculo);veiculo=novoCarro(tp,null,p[0],p[1]+2.4,-Math.PI/2);veiculo.missao=1},
 arco:function(l,n){if(!arcoM){var g=new M.Geo();g.box(-6.4,0,0,.6,6,.6,0x1e66f5);g.box(6.4,0,0,.6,6,.6,0x1e66f5);for(var i=0;i<10;i++)g.box(-6+i*1.34,5.6,0,1.34,1.3,.5,i%2?0xffffff:0x23262e);arcoM=new T.Mesh(g.malha(),M.mats.cor);cena.add(arcoM)}arcoM.visible=!!l;if(l){arcoM.position.set(l.x,0,l.z);var a=naRua(J.x,J.z);arcoM.rotation.y=Math.abs(l.x-a.x)>Math.abs(l.z-a.z)?Math.PI/2:0}},
 garrafa:function(o){var g=new M.Geo();g.cil(0,.05,0,.13,.15,.42,0x35c8a0,8);g.cil(0,.47,0,.05,.1,.16,0x35c8a0,8);g.cil(0,.62,0,.07,.07,.07,0xe53935,8);var m=new T.Mesh(g.malha(),M.mats.cor);m.position.set(o.x,M.altura(o.x,o.z)+.05,o.z);m.rotation.set(.5,Math.random()*6,.3);m.scale.setScalar(1.5);m.castShadow=true;cena.add(m);return m},tira:function(m){cena.remove(m)},
 fumo:function(l,k){fumoL=l;fumoK=k},agua:function(v){aguaOn=v},jorra:function(){return jorro},
 dica:function(txt,f){aviso('Precisas de uma pista? Abre o mapa');dicaF=f},
 pergunta:function(p,ok){var c=cab('🤔','Hora das contas')+'<p>'+p.q+'</p><p class="q" id="dq"></p>';abre(c,p.o.map(function(o){return{t:o,c:'b',f:function(){if(o===p.r){Som.ok();ok();aviso('Troco certo: '+p.r);return true}tent++;Som.nao();$('dq').textContent='Ainda não. '+p.d;return false}}}))},
 limpa:function(){dicaF=null;extra=[];ponte.alvo(null);tarefa('');aguaOn=false;fumoL=null;if(arcoM)arcoM.visible=false;if(cachorro)cachorro.visible=false;petSegue=false;if(veiculo&&J.carro!==veiculo){tiraCarro(veiculo);veiculo=null}marcadores()},
 fim:function(m,tp){var p=premio(m),f=S.feitos[m.id]||{n:0},x='';perguntou=m.id;f.n++;if(m.tempo){x=f.melhor?(tp<f.melhor?'Fizeste '+tmp(tp)+' e baixaste o teu tempo ('+tmp(f.melhor)+'). O treino nota-se.':'Fizeste '+tmp(tp)+'. O teu tempo de referência é '+tmp(f.melhor)+'. Que curva queres treinar?'):'Primeiro tempo registado: '+tmp(tp)+'. Agora tens uma referência para melhorar.';f.melhor=Math.min(f.melhor||1e9,tp)}
  S.feitos[m.id]=f;if(tent)x+=' Erraste '+tent+(tent>1?' vezes':' vez')+', pensaste outra vez e continuaste. Isso vale +'+Math.min(10,tent*5)+' moedas!';moedas(p+Math.min(10,tent*5));Som.festa();festa(J.x,J.y+2,J.z,40);marcadores();
  var novas=f.n===1?'<p>Há novidades no mapa. 🗺️</p>':'';setTimeout(function(){abre(cab('🎉','Missão concluída',m.n)+'<p>'+m.fim+'</p>'+(x?'<p>'+x+'</p>':'')+'<p><b>🪙 +'+p+'</b></p>'+novas,[{t:'Continuar',c:'v',f:function(){}},{t:'Repetir para treinar',c:'b',f:function(){comeca(m)}}])},1100)}};
var alvoF=null,dicaF=null;
// ---- carros do jogador ----
function novoCarro(tp,cor,x,z,h){var c=X.carro(tp,cor);c.x=x;c.z=z;c.h=h;c.y=M.altura(x,z);X.poeCarro(c,0);carros.push(c);return c}
function tiraCarro(c){cena.remove(c.m);var i=carros.indexOf(c);if(i>=0)carros.splice(i,1)}
function chama(){if(J.carro)return;var r=naRua(J.x,J.z),h=r.e[1]===r.e[3],o={x:h?Math.max(-235,Math.min(235,J.x+3.2)):r.x-5,z:h?r.z-5:Math.max(-200,Math.min(200,J.z+3.2))};if(!meu||meu.tipo!==S.carro){if(meu)tiraCarro(meu);meu=novoCarro(S.carro,S.cores[S.carro],o.x,o.z,0);meu.meu=1}
 meu.x=o.x;meu.z=o.z;meu.h=h?-Math.PI/2:0;meu.v=meu.vx=meu.vz=0;meu.y=M.altura(o.x,o.z);M.resolve(meu,1.2,0);X.poeCarro(meu,0);aviso('O teu carro chegou');Som.buzina()}
function maisPerto(){var b=null,bd=4.3;carros.forEach(function(c){X.circulos(c).forEach(function(q){var d=Math.hypot(q.x-J.x,q.z-J.z)-q.r+1;if(d<bd){bd=d;b=c}})});return b}
function entra(){if(J.carro){var c=J.carro;if(Math.abs(c.v)>5){aviso('Trava primeiro para sair');return}var o,ok=false;[1,-1].forEach(function(s){if(ok)return;o={x:c.x+Math.cos(c.h)*s*(c.d.w/2+.8),z:c.z-Math.sin(c.h)*s*(c.d.w/2+.8)};var q={x:o.x,z:o.z};if(!M.resolve(q,.4,0))ok=true});J.x=o.x;J.z=o.z;M.resolve(J,.4,0);J.y=M.altura(J.x,J.z);J.h=c.h;J.carro=null;c.v=c.vx=c.vz=c.s=0;eu.visible=true;Som.porta();Som.motor(false,0);if(veiculo===c&&!Missoes.atual)setTimeout(function(){if(J.carro!==c){tiraCarro(c);if(veiculo===c)veiculo=null}},4000);botoes();return}
 var n=maisPerto();if(n){J.carro=n;eu.visible=false;Som.porta();mexeu=0;botoes();aviso(n.d.n+(n.d.d?' · '+n.d.d:''),1800)}else chama()}
function salta(){if(J.chao){J.vy=7.4;J.chao=false;Som.salto()}}
function bolaPerto(){var b=null,d=2.3;X.bolas.forEach(function(o){var q=Math.hypot(o.x-J.x,o.z-J.z);if(q<d){d=q;b=o}});return b}
function chuta(){var b=bolaPerto();if(!b){J.pe=.3;return}var h=J.h,g=null,bd=42;M.balizas.forEach(function(q){var d=Math.hypot(q.x-b.x,(q.z0+q.z1)/2-b.z);if(d<bd){bd=d;g=q}});if(g){var a=Math.atan2(g.x-b.x,(g.z0+g.z1)/2+rd(3)-b.z),df=Math.atan2(Math.sin(a-h),Math.cos(a-h));if(Math.abs(df)<.75)h+=df*.8}J.h=h;var f=17+Math.min(4,J.v*.5);b.vx=Math.sin(h)*f;b.vz=Math.cos(h)*f;b.vy=2.2+Math.random()*2.6;J.pe=.3;Som.chuta()}
// ---- física ----
function conduz(c,dt){var ac=ctl.a,tr=ctl.b,d=c.d,vm=d.vmax*(c.z>RZ(NR)+14&&d.forma!=='buggy'&&d.forma!=='jipe'?.65:1);if(ctl.y<-.75&&!ac&&!tr)tr=.0;
 var fx=Math.sin(c.h),fz=Math.cos(c.h),vf=c.vx*fx+c.vz*fz,vl=-c.vx*fz+c.vz*fx,al=-ctl.x;al=al*Math.abs(al)*.55+al*.45;c.s+=(al-c.s)*Math.min(1,dt*7);
 if(c.chao){if(ac)vf+=d.acc*(1-Math.max(0,vf)/vm)*1.25*dt*ac;if(tr)vf-=(vf>0?24:d.acc*.6*(1+vf/8))*dt;if(!ac&&!tr)vf-=vf*Math.min(1,.55*dt)+Math.sign(vf)*Math.min(Math.abs(vf),1.4*dt);
  c.h+=c.s*Math.sign(vf)*Math.min(1,Math.abs(vf)/5)*(2.05-1.05*Math.min(1,Math.abs(vf)/32))*(d.l>6?.72:1)*dt;vl*=Math.exp(-d.grip*dt*(tr&&vf>9?.35:1));fx=Math.sin(c.h);fz=Math.cos(c.h);
  if(Math.abs(vl)>3.2&&Math.random()<.5)part(c.x-fx*d.l*.35,c.y+.2,c.z-fz*d.l*.35,rd(1),.8,rd(1),.32,0xe8e8e8,.6)}
 var ox=c.x,oz=c.z;c.vx=fx*vf-fz*vl;c.vz=fz*vf+fx*vl;c.x+=c.vx*dt;c.z+=c.vz*dt;
 var gh=M.altura(c.x,c.z);if(gh-c.y>.75&&c.chao){c.x=ox;c.z=oz;c.vx*=-.3;c.vz*=-.3;Som.bate(vf);gh=M.altura(ox,oz)}
 if(c.chao){if(gh<c.y-.12&&c.vy>-1){c.chao=false;c.ar=0;c.vy=Math.min(9,Math.max(0,c.vy))}else{var nv=(gh-c.y)/Math.max(dt,.004);c.vy=nv>0?c.vy+(Math.min(nv,Math.abs(vf)*.5)-c.vy)*.5:0;c.y=gh}}
 if(!c.chao){c.vy-=15*dt;c.y+=c.vy*dt;c.ar+=dt;if(c.y<=gh){c.y=gh;c.chao=true;if(c.ar>.35){var s=c.ar;Som.bate(6);treme=.25;for(var i=0;i<6;i++)part(c.x+rd(1),c.y+.2,c.z+rd(1),rd(3),1.5,rd(3),.3,0xe0d8c8,.6);if(s>.55){aviso('Salto de '+s.toFixed(1).replace('.',',')+' segundos!',1600);moedas(Math.round(s*4))}Missoes.salto(s)}c.vy=0}}
 // choques
 var cs=X.circulos(c),mx=0,mz=0,imp=0;cs.forEach(function(q){var a={x:q.x,z:q.z},h=M.resolve(a,q.r,c.y);if(h){mx+=a.x-q.x;mz+=a.z-q.z;var vn=c.vx*h[0]+c.vz*h[1];if(vn<0){imp=Math.max(imp,-vn);c.vx-=1.25*vn*h[0];c.vz-=1.25*vn*h[1]}}
  function outro(o,ts){X.circulos(o).forEach(function(k){var dx=q.x-k.x,dz=q.z-k.z,D2=Math.hypot(dx,dz),r=q.r+k.r;if(D2<r&&D2>.01&&c.y<1.4){dx/=D2;dz/=D2;mx+=dx*(r-D2);mz+=dz*(r-D2);var vn=c.vx*dx+c.vz*dz;if(vn<0){imp=Math.max(imp,-vn);c.vx-=1.3*vn*dx;c.vz-=1.3*vn*dz;if(ts)o.susto=1.4;else{o.x-=dx*.15;o.z-=dz*.15;X.poeCarro(o,0)}}}})}
  X.transito.forEach(function(o){if(Math.abs(o.x-c.x)+Math.abs(o.z-c.z)<14)outro(o,1)});carros.forEach(function(o){if(o!==c&&Math.abs(o.x-c.x)+Math.abs(o.z-c.z)<16)outro(o,0)})});
 var n=cs.length;c.x+=mx/n*1.6;c.z+=mz/n*1.6;if(imp>5){Som.bate(imp);treme=Math.min(.5,imp*.03);for(i=0;i<5;i++)part(c.x+fx*d.l/2,c.y+.7,c.z+fz*d.l/2,rd(3),2,rd(3),.12,0xffe08a,.5,9)}
 c.v=c.vx*fx+c.vz*fz;var e=d.l*.32,hf=M.altura(c.x+fx*e,c.z+fz*e),ht=M.altura(c.x-fx*e,c.z-fz*e),ai=c.chao?-Math.atan2(Math.max(-.9,Math.min(.9,hf-ht)),2*e):Math.max(-.35,Math.min(.3,-c.vy*.045));c.incl=(c.incl||0)+(ai-(c.incl||0))*Math.min(1,dt*(c.chao?14:4));c.rol=-c.s*Math.min(1,Math.abs(c.v)/20)*.05;
 X.poeCarro(c,dt);J.x=c.x;J.y=c.y;J.z=c.z;J.h=c.h;J.v=Math.abs(c.v);
 Som.motor(true,Math.min(1,Math.abs(c.v)/d.vmax));
 X.bolas.forEach(function(b){cs.forEach(function(q){var dx=b.x-q.x,dz=b.z-q.z,D2=Math.hypot(dx,dz);if(D2<q.r+.4&&b.y<2){b.x+=dx/D2*(q.r+.4-D2);b.z+=dz/D2*(q.r+.4-D2);b.vx=c.vx*1.2+dx*3;b.vz=c.vz*1.2+dz*3;b.vy=Math.max(b.vy,J.v*.25)}})});
 cones.forEach(function(k){if(k.t>0||c.y>1)return;cs.forEach(function(q){if(!k.t&&Math.hypot(k.x-q.x,k.z-q.z)<q.r+.35){k.vx=c.vx*1.15+rd(2);k.vz=c.vz*1.15+rd(2);k.vy=3+J.v*.22;k.w=4+Math.random()*8;k.t=14;Som.chuta()}})})}
function anda(dt){var m=Math.min(1,Math.hypot(ctl.x,ctl.y)),alvoV=m<.12?0:(m<.6?3.6:7.6);if(m>=.12){var s=Math.sin(cy),c=Math.cos(cy),dx=s*ctl.y-c*ctl.x,dz=c*ctl.y+s*ctl.x,a=Math.atan2(dx,dz),df=Math.atan2(Math.sin(a-J.h),Math.cos(a-J.h));J.h+=df*Math.min(1,dt*12)}
 J.v+=(alvoV-J.v)*Math.min(1,dt*10);var agua=J.z>254||M.lagos.some(function(l){return Math.hypot(J.x-l[0],J.z-l[1])<l[2]});var v=J.v*(agua?.55:1),ox=J.x,oz=J.z;J.x+=Math.sin(J.h)*v*dt;J.z+=Math.cos(J.h)*v*dt;M.resolve(J,.38,J.y);
 var q={x:J.x,z:J.z};function sai(o){X.circulos(o).forEach(function(k){var dx=J.x-k.x,dz=J.z-k.z,d=Math.hypot(dx,dz),r=k.r+.35;if(d<r&&d>.01&&J.y<1.3){J.x+=dx/d*(r-d);J.z+=dz/d*(r-d)}})}carros.forEach(sai);X.transito.forEach(function(o){if(Math.abs(o.x-J.x)+Math.abs(o.z-J.z)<9)sai(o)});
 var g=M.altura(J.x,J.z);if(g-J.y>.8){J.x=ox;J.z=oz;g=M.altura(ox,oz)}if(J.chao&&g<J.y-.4){J.chao=false;J.vy=0}if(!J.chao){J.vy-=19*dt;J.y+=J.vy*dt;if(J.y<=g){J.y=g;J.chao=true}}else J.y+=(g-J.y)*Math.min(1,dt*18);
 if(agua&&v>1&&Math.random()<.4)part(J.x,J.y+.5,J.z,rd(1.5),2,rd(1.5),.12,0xbfe8ff,.5,8);
 J.fase+=v*dt*(J.v>5?1.75:2.3);X.anda(eu,J.fase,J.v<.3?0:J.v>5?1:.6);if(!J.chao){eu.br[0].rotation.x=eu.br[1].rotation.x=-2.4;eu.pe[0].rotation.x=-.7;eu.pe[1].rotation.x=.5}if(J.v<.3&&J.chao)eu.br[0].rotation.x=eu.br[1].rotation.x=Math.sin(t*2)*.05;if(J.pe>0){J.pe-=dt;eu.pe[1].rotation.x=-1.4*Math.sin(J.pe/.3*3.14)}
 eu.position.set(J.x,J.y,J.z);eu.rotation.y=J.h;eu.rotation.x=J.v>5?.12:0;
 X.bolas.forEach(function(b){var dx=b.x-J.x,dz=b.z-J.z,d=Math.hypot(dx,dz);if(d<.72&&b.y-J.y<1.4){d=d||.1;b.x=J.x+dx/d*.72;b.z=J.z+dz/d*.72;var f=J.v*1.22+.6;b.vx=(Math.sin(J.h)*.75+dx/d*.25)*f;b.vz=(Math.cos(J.h)*.75+dz/d*.25)*f}});
 cones.forEach(function(k){if(!k.t&&J.v>5&&Math.hypot(k.x-J.x,k.z-J.z)<.6){k.vx=Math.sin(J.h)*4;k.vz=Math.cos(J.h)*4;k.vy=2.5;k.w=6;k.t=14}})}
function coisas(dt){var i,o;
 for(i=0;i<parts.length;i++){o=parts[i];if(o.v>0){o.v-=dt;o.vy-=o.g*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;D.position.set(o.x,o.y,o.z);D.rotation.set(o.v*4,o.v*3,0);D.scale.setScalar(o.g?o.s:o.s*(1.7-o.v/o.v0)*Math.min(1,o.v/o.v0*2.5))}else D.scale.setScalar(0);D.updateMatrix();pInst.setMatrixAt(i,D.matrix)}pInst.instanceMatrix.needsUpdate=true;
 var r=J.carro?2:1.3;for(i=0;i<ms.length;i++){o=ms[i];if(o.t>0)o.t-=dt;else if(jogando&&Math.abs(o.x-J.x)<r&&Math.abs(o.z-J.z)<r&&Math.abs(o.y-J.y-.9)<1.6){o.t=120;moedas(1);Som.moeda();for(var k=0;k<5;k++)part(o.x,o.y,o.z,rd(2),2,rd(2),.09,0xffd23f,.5,6)}D.position.set(o.x,o.y+Math.sin(t*3+i)*.1,o.z);D.rotation.set(0,t*3+i,0);D.scale.setScalar(o.t>0?0:1);D.updateMatrix();mInst.setMatrixAt(i,D.matrix)}mInst.instanceMatrix.needsUpdate=true;
 for(i=0;i<douradas.length;i++){o=douradas[i];var tem=S.bolas.indexOf(i)>=0;if(!tem&&jogando&&Math.hypot(o.x-J.x,o.z-J.z)<r+.3){S.bolas.push(i);moedas(20);Som.festa();festa(o.x,1.5,o.z,24);aviso('Bola dourada! '+S.bolas.length+' de '+douradas.length+' · explorar compensa');tem=true}D.position.set(o.x,M.altura(o.x,o.z)+1+Math.sin(t*2+i)*.15,o.z);D.rotation.set(0,t,0);D.scale.setScalar(tem?0:1);D.updateMatrix();bInst.setMatrixAt(i,D.matrix)}bInst.instanceMatrix.needsUpdate=true;
 for(i=0;i<cones.length;i++){o=cones[i];if(o.t>0){o.t-=dt;if(o.t<=0){o.t=0;o.x=o.ox;o.z=o.oz;o.r=0;o.y=M.altura(o.x,o.z)}else{o.vy-=18*dt;o.x+=o.vx*dt;o.z+=o.vz*dt;o.y+=o.vy*dt;var g=M.altura(o.x,o.z)+.15;if(o.y<g){o.y=g;o.vy*=-.35;o.vx*=.6;o.vz*=.6;o.w*=.5;if(Math.abs(o.w)<1){o.w=0;o.r=1.5}}M.resolve(o,.3,o.y);o.r+=o.w*dt}}D.position.set(o.x,o.y,o.z);D.rotation.set(o.r,i,0);D.scale.setScalar(1);D.updateMatrix();cInst.setMatrixAt(i,D.matrix)}cInst.instanceMatrix.needsUpdate=true;
 if(fumoL){if(Math.random()<dt*16)part(fumoL.x+rd(.8),1,fumoL.z+rd(.8),.6+rd(.5),3,rd(.5),.5+fumoK*.9,Math.random()<.35?0xff8a2a:0x5b606b,1.7)}
 jorro=aguaOn&&!!ctl.k;if(jorro){Som.agua();for(i=0;i<3;i++){var dx=fumoL.x-J.x,dz=fumoL.z-J.z;part(J.x,J.y+3,J.z,dx*1.25+rd(1),5.5,dz*1.25+rd(1),.22,0x8fd8ff,.8,14)}}
 if(cachorro&&petSegue){var p=cachorro.position,ddx=J.x-p.x,ddz=J.z-p.z,d=Math.hypot(ddx,ddz);cachorro.visible=!J.carro;if(J.carro){p.set(J.x,J.y,J.z)}else if(d>1.7){var vv2=Math.min(9,d*2.4)*dt;p.x+=ddx/d*vv2;p.z+=ddz/d*vv2;p.y=M.altura(p.x,p.z)+Math.abs(Math.sin(t*13))*.16;cachorro.rotation.y=Math.atan2(ddx,ddz)}}
 FAR.forEach(function(f){var d=Math.hypot(f.position.x-cam.position.x,f.position.z-cam.position.z),s=Math.max(2.4,Math.min(8,d*.062));f.sp.scale.set(s,s,1);f.sp.position.y=3.6+s*.7+Math.sin(t*3)*.2;f.sp.material.opacity=d>170?0:1;f.sp.material.transparent=true})}
// ---- câmara ----
function camara(dt,ja){var c=J.carro,dd=c?(c.d.l>6?14:8.6)+Math.abs(c.v)*.09:5.6,retr=H>W?1.25:1;mexeu-=dt;
 if(c){if(mexeu<0){var a=c.h+(c.v<-2?Math.PI:0),df=Math.atan2(Math.sin(a-cy),Math.cos(a-cy));cy+=df*Math.min(1,dt*(c.v<-2?1.5:3.4));cp+=(.27-cp)*Math.min(1,dt*2)}}else if(mexeu<0&&J.v>1&&Math.abs(ctl.x)>.2&&ctl.y>-.5)cy-=ctl.x*dt*1.15;
 camD+=(dd*retr-camD)*(ja?1:Math.min(1,dt*4));var fy=J.y+(c?1.6+c.d.l*.06:1.55);foco.x+=(J.x-foco.x)*(ja?1:Math.min(1,dt*22));foco.z+=(J.z-foco.z)*(ja?1:Math.min(1,dt*22));foco.y+=(fy-foco.y)*(ja?1:Math.min(1,dt*9));
 var sx=-Math.sin(cy)*Math.cos(cp),sy=Math.sin(cp),sz=-Math.cos(cy)*Math.cos(cp),L=camD,q={};for(var k=1.2;k<=camD+.01;k+=.6){q.x=foco.x+sx*k;q.z=foco.z+sz*k;if(M.resolve(q,.35,foco.y+sy*k)&&q.x<257&&q.x>-257||k>1.8&&M.copa(foco.x+sx*k,foco.y+sy*k,foco.z+sz*k)){L=Math.max(1.6,k-.5);break}}camL=L<camL||ja?L:Math.min(L,camL+dt*7);L=camL;
 camP.set(foco.x+sx*L,foco.y+sy*L,foco.z+sz*L);camP.y=Math.max(camP.y,M.altura(camP.x,camP.z)+.5);cam.position.copy(camP);if(treme>0){treme-=dt;cam.position.x+=rd(treme*.6);cam.position.y+=rd(treme*.6)}cam.lookAt(foco.x-sx*2,foco.y+.35,foco.z-sz*2);
 var fv=(H>W?74:58)+(c?Math.min(12,Math.abs(c.v)*.35):0);if(Math.abs(cam.fov-fv)>.2){cam.fov+=(fv-cam.fov)*Math.min(1,dt*4);cam.updateProjectionMatrix()}}
// ---- mapa ----
var mapa,ESC=1.6,MO=300,mc=$('mc').getContext('2d');
function fazMapa(){var s=MO*2*ESC;mapa=M.tela(s,s,function(g){g.scale(ESC,ESC);g.translate(MO,MO);g.fillStyle='#8cc56b';g.fillRect(-MO,-MO,2*MO,2*MO);g.fillStyle='#f2dca4';g.fillRect(-MO,RZ(NR)+7,2*MO,60);g.fillStyle='#4aa8dc';g.fillRect(-MO,253,2*MO,60);g.fillStyle='#5a606c';g.fillRect(RX(0)-7,RZ(0)-7,P*NC+14,P*NR+14);
  for(var r=0;r<NR;r++)for(var c=0;c<NC;c++){var k=MAPA[r][c];if(k==='=')continue;var w=MAPA[r][c+1]==='='?126:56;g.fillStyle={parque:'#79bf57',jardim:'#79bf57',estadio:'#4fba56',casas:'#a9d48a',casa:'#a9d48a',skate:'#b7a6e8',obras:'#d8b37a',campo:'#6fa8dc',praca:'#e6dcc6'}[k]||'#d9d6cf';g.fillRect(RX(c)+7,RZ(r)+7,w,56)}
  g.fillStyle='rgba(60,50,60,.28)';M.col.forEach(function(o){var w=o.x1-o.x0,h=o.z1-o.z0;if(w>3&&h>3)g.fillRect(o.x0,o.z0,w,h)});g.fillStyle='#4aa8dc';M.lagos.forEach(function(l){g.beginPath();g.arc(l[0],l[1],l[2],0,7);g.fill()})})}
function sobreMapa(g,k,tam){ // desenha por cima, em coordenadas do mundo
 g.lineJoin='round';if(alvo&&rotaP.length){g.strokeStyle='#19b4ff';g.lineWidth=5/k*tam;g.beginPath();rotaP.forEach(function(p){g.lineTo(p.x,p.z)});g.stroke()}
 function ic(x,z,s,b){var r=11/k*tam;g.fillStyle=b||'#fff';g.beginPath();g.arc(x,z,r,0,7);g.fill();g.fillStyle='#12203f';g.font='800 '+r*1.25+'px "Trebuchet MS",Arial';g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,z+r*.1)}
 extra.forEach(function(e){if(e.r){g.fillStyle='rgba(255,196,0,.35)';g.beginPath();g.arc(e.x,e.z,e.r,0,7);g.fill()}else ic(e.x,e.z,e.v!=null?String(e.v):'•','#ffc400')});for(var i in marc)ic(marc[i].x,marc[i].z,marc[i].m.i,S.feitos[i]?'#fff':'#ffc400');if(meu&&J.carro!==meu)ic(meu.x,meu.z,'🚗');if(alvo)ic(alvo.x,alvo.z,alvoIc||'📍','#8fe0ff');
 g.save();g.translate(J.x,J.z);g.rotate(-J.h+Math.PI);g.fillStyle='#e53935';g.strokeStyle='#fff';g.lineWidth=2/k*tam;var a=9/k*tam;g.beginPath();g.moveTo(0,-a);g.lineTo(a*.75,a*.8);g.lineTo(0,a*.4);g.lineTo(-a*.75,a*.8);g.closePath();g.fill();g.stroke();g.restore()}
function mini(){var g=mc,k=.95;g.setTransform(1,0,0,1,0,0);g.fillStyle='#8cc56b';g.fillRect(0,0,200,200);g.translate(100,100);g.scale(k,k);g.translate(-J.x,-J.z);g.drawImage(mapa,-MO,-MO,MO*2,MO*2);sobreMapa(g,k,1.15);
 if(alvo){var dx=alvo.x-J.x,dz=alvo.z-J.z,d=Math.hypot(dx,dz)*k;if(d>82){g.setTransform(1,0,0,1,100+dx*k/d*84,100+dz*k/d*84);g.fillStyle='#19b4ff';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(0,0,9,0,7);g.fill();g.stroke()}}}
function ecraMapa(){abre('<h2>Mapa da cidade</h2><canvas id="gm" width="1000" height="820"></canvas><p>Toca num sítio para o GPS te mostrar o caminho.</p><div class="gr" id="gl"></div>',[{t:'Voltar ao jogo',c:'v',f:function(){}}]);
 var c=$('gm'),g=c.getContext('2d'),k=1.75;function des(){g.setTransform(1,0,0,1,0,0);g.fillStyle='#8cc56b';g.fillRect(0,0,1000,820);g.translate(500,390);g.scale(k,k);g.drawImage(mapa,-MO,-MO,MO*2,MO*2);sobreMapa(g,k,1.75);g.font='800 10px "Trebuchet MS",Arial';g.textAlign='center';g.lineWidth=3;g.strokeStyle='rgba(255,255,255,.9)';g.fillStyle='#12203f';for(var l in LUGAR){var p=LUGAR[l].p,q=RO[l]||[0,-22];g.strokeText(LUGAR[l].n,p[0]+q[0],p[1]+q[1]);g.fillText(LUGAR[l].n,p[0]+q[0],p[1]+q[1])}}des();
 function gps(o,i){if(Missoes.atual){aviso('Durante a missão, o GPS segue a missão');return}ponte.alvo(o,i);livreGps=1;rotaP=rota(J,o);des()}
 c.onclick=function(e){var r=c.getBoundingClientRect(),x=((e.clientX-r.left)/r.width*1000-500)/k,z=((e.clientY-r.top)/r.height*820-390)/k,b=null,bd=48;for(var l in LUGAR){var p=LUGAR[l].p,q=RO[l]||[0,-14],d=Math.hypot(p[0]+q[0]-x,p[1]+q[1]-z);if(d<bd){bd=d;b=l}}if(b)gps({x:LUGAR[b].p[0],z:LUGAR[b].p[1]},LUGAR[b].i)};
 var gl=$('gl');if(dicaF){var e=document.createElement('button');e.className='it sel';e.textContent='🧭 Mostrar o caminho';e.onclick=function(){dicaF();dicaF=null;fecha()};gl.appendChild(e)}
 if(!Missoes.atual)abertas().forEach(function(m){var b=document.createElement('button');b.className='it';var f=S.feitos[m.id];b.innerHTML=m.i+' '+m.n+'<small>'+LUGAR[m.em].n+(f?' · treinada '+f.n+(f.n>1?' vezes':' vez'):' · nova')+'</small>';b.onclick=function(){var l=LUGAR[m.em].p;gps({x:l[0],z:l[1]},m.i);fecha()};gl.appendChild(b)})}
var livreGps=0,RO={jardim:[0,6],praia:[0,10],skate:[-26,0],obras:[28,0],campo:[0,-30]};
function garagem(){var h='<h2>Garagem</h2><p>🪙 '+S.moedas+' moedas</p><div class="gr" id="gc"></div><p><b>Cor do carro</b></p><div class="cores" id="cc"></div><p><b>Camisola</b></p><div class="cores" id="ck"></div>';abre(h,[{t:'Está pronto',c:'v',f:function(){}}]);
 Object.keys(CARROS).forEach(function(k){var d=CARROS[k];if(d.preco==null)return;var tem=S.carros.indexOf(k)>=0,b=document.createElement('button');b.className='it'+(S.carro===k?' sel':'')+(!tem&&S.moedas<d.preco?' fx0':'');b.innerHTML=d.n+'<small>'+d.d+'</small><small>'+(tem?(S.carro===k?'A usar':'Escolher'):'🪙 '+d.preco)+'</small>';b.onclick=function(){if(!tem){if(S.moedas<d.preco){Som.nao();b.lastChild.textContent='Faltam '+(d.preco-S.moedas)+' moedas. Continua as missões!';return}moedas(-d.preco);S.carros.push(k);Som.festa()}S.carro=k;grava();trocaCarro();garagem()};$('gc').appendChild(b)});
 CORES.forEach(function(c){var b=document.createElement('button'),a=S.cores[S.carro]==null?CARROS[S.carro].cor:S.cores[S.carro];b.style.background='#'+('00000'+c.toString(16)).slice(-6);b.className=a===c?'sel':'';b.setAttribute('aria-label','Cor');b.onclick=function(){S.cores[S.carro]=c;grava();if(meu&&meu.tipo===S.carro)X.pinta(meu,c);garagem()};$('cc').appendChild(b)});
 CAMISOLAS.forEach(function(c,i){var tem=S.camisolas.indexOf(i)>=0,b=document.createElement('button');b.style.background='#'+('00000'+c.c.toString(16)).slice(-6);b.style.color='#fff';b.textContent=tem?'':c.p;b.setAttribute('aria-label',tem?'Camisola':'Camisola, '+c.p+' moedas');b.className=S.camisola===i?'sel':'';b.onclick=function(){if(!tem){if(S.moedas<c.p){Som.nao();return}moedas(-c.p);S.camisolas.push(i)}S.camisola=i;grava();fazEu();garagem()};$('ck').appendChild(b)})}
function trocaCarro(){if(meu&&meu.tipo!==S.carro){if(J.carro===meu)return;var x=meu.x,z=meu.z,h=meu.h;tiraCarro(meu);meu=novoCarro(S.carro,S.cores[S.carro],x,z,h);meu.meu=1}}
function fazEu(){var v=eu?eu.visible:true;if(eu)cena.remove(eu);eu=X.boneco({camisola:CAMISOLAS[S.camisola].c,calcao:CAMISOLAS[S.camisola].c,cabelo:0x3b2415,botas:0xff5fa2,num:'19'});eu.visible=v;eu.position.set(J.x,J.y,J.z);eu.rotation.y=J.h}
function menuPausa(){var b=[{t:'Continuar',c:'v',f:function(){}},{t:'🗺️ Mapa',c:'b',f:function(){ecraMapa();return false}},{t:'🚗 Garagem',c:'b',f:function(){if(J.carro&&J.carro.meu){aviso('Sai do carro para o trocares')}garagem();return false}},{t:S.som?'🔊 Som ligado':'🔇 Som desligado',c:'b',f:function(){S.som=!S.som;Som.liga(S.som);grava();menuPausa();return false}}];if(Missoes.atual)b.push({t:'Parar a missão',c:'b',f:function(){perguntou=Missoes.atual.id;Missoes.para();aviso(PERSISTE[Math.floor(Math.random()*PERSISTE.length)])}});
 abre('<h2>Pausa</h2><p>Bolas douradas: <b>'+S.bolas.length+' de '+douradas.length+'</b> · Missões treinadas: <b>'+Object.keys(S.feitos).length+' de '+MISSOES.length+'</b></p><p>A pé: manípulo para andar, arrasta no lado direito para olhar. No carro: manípulo para virar, ▲ acelera e ▼ trava ou anda para trás.</p>',b)}
// ---- botões e toque ----
var bEst='';function botoes(){var c=J.carro,p=c?null:maisPerto(),b=!c&&bolaPerto(),e=[!!c,p&&p.tipo,!!b,aguaOn].join();if(e===bEst)return;bEst=e;$('bA').innerHTML=c?'▲<span>Acelerar</span>':'⤴<span>Saltar</span>';$('bB').classList.toggle('esc',!c);$('bE').innerHTML=c?'🚶<span>Sair</span>':p?'🚗<span>Entrar</span>':'📱<span>Chamar carro</span>';$('bK').innerHTML=c?(aguaOn?'💧<span>Água</span>':'📣<span>Buzina</span>'):'⚽<span>Chutar</span>';$('bK').classList.toggle('esc',!c&&!b);$('bK').style.background=aguaOn||b?'#8fe0ff':'';$('vel').classList.toggle('esc',!c)}
function bot(id,d,u){var e=$(id);e.addEventListener('pointerdown',function(v){v.preventDefault();v.stopPropagation();Som.ini();e.classList.add('on');try{e.setPointerCapture(v.pointerId)}catch(x){}d()});function f(){e.classList.remove('on');u&&u()}e.addEventListener('pointerup',f);e.addEventListener('pointercancel',f);e.addEventListener('lostpointercapture',f)}
bot('bA',function(){if(J.carro)ctl.a=1;else salta()},function(){ctl.a=0});bot('bB',function(){ctl.b=1},function(){ctl.b=0});bot('bE',function(){entra()});bot('bK',function(){ctl.k=1;if(J.carro){if(!aguaOn)Som.buzina()}else chuta()},function(){ctl.k=0});
var joy=null,olha=null,jx,jy,RJ=54,je=$('joy'),jp=je.firstChild,tq=$('toque');
function soltaTudo(){joy=olha=null;ctl.x=ctl.y=ctl.a=ctl.b=ctl.k=0;teclas={};jp.style.transform='';je.style.cssText=''}
tq.addEventListener('pointerdown',function(e){e.preventDefault();if(!jogando||pausa)return;Som.ini();try{tq.setPointerCapture(e.pointerId)}catch(x){}if(e.clientX<W*.45&&joy===null){joy=e.pointerId;jx=e.clientX;jy=e.clientY;je.style.left=jx-66+'px';je.style.top=jy-66+'px';je.style.bottom='auto'}else if(olha===null){olha={id:e.pointerId,x:e.clientX,y:e.clientY}}});
tq.addEventListener('pointermove',function(e){if(e.pointerId===joy){var dx=e.clientX-jx,dy=e.clientY-jy,d=Math.hypot(dx,dy);if(d>RJ){dx*=RJ/d;dy*=RJ/d}ctl.x=dx/RJ;ctl.y=-dy/RJ;jp.style.transform='translate('+dx+'px,'+dy+'px)'}else if(olha&&e.pointerId===olha.id){cy-=(e.clientX-olha.x)*.0065;cp=Math.max(-.05,Math.min(1.15,cp+(e.clientY-olha.y)*.004));olha.x=e.clientX;olha.y=e.clientY;mexeu=1.6}});
function larga(e){if(e.pointerId===joy){joy=null;ctl.x=ctl.y=0;jp.style.transform='';je.style.cssText=''}else if(olha&&e.pointerId===olha.id)olha=null}tq.addEventListener('pointerup',larga);tq.addEventListener('pointercancel',larga);
document.addEventListener('contextmenu',function(e){e.preventDefault()});document.addEventListener('gesturestart',function(e){e.preventDefault()});
function tk(){if(joy!==null)return;var k=teclas;ctl.x=(k.d||k.arrowright?1:0)-(k.a||k.arrowleft?1:0);ctl.y=(k.w||k.arrowup?1:0)-(k.s||k.arrowdown?1:0);if(J.carro){ctl.a=ctl.y>0?1:0;ctl.b=ctl.y<0?1:0}}
addEventListener('keydown',function(e){if(!jogando||pausa||e.repeat)return;var k=e.key.toLowerCase();Som.ini();teclas[k]=1;if(k===' '){e.preventDefault();if(J.carro)Som.buzina();else salta()}if(k==='e')entra();if(k==='f'){ctl.k=1;if(!J.carro)chuta()}if(k==='m')ecraMapa();if(k==='escape')menuPausa();if(/arrow/.test(k)||'wasd'.indexOf(k)>=0){e.preventDefault();tk()}});
addEventListener('keyup',function(e){var k=e.key.toLowerCase();if(teclas[k]){teclas[k]=0;if(k==='f')ctl.k=0;if(/arrow/.test(k)||'wasd'.indexOf(k)>=0)tk()}});
$('mini').onclick=function(){if(!pausa)ecraMapa()};$('bP').onclick=function(){if(!pausa)menuPausa()};$('bR').onclick=function(){Som.ini();aviso('📻 '+Som.muda(),1600)};
document.addEventListener('visibilitychange',function(){if(document.hidden){grava();if(jogando&&!pausa)menuPausa()}});
// ---- ciclo ----
function tamanho(){W=innerWidth;H=innerHeight;rend.setPixelRatio(Math.min(devicePixelRatio||1,[1.6,1.25,1,.8][nivel]));rend.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
var fps=0,fn=0;function qualidade(dt){fps+=dt;fn++;if(fps>3){var f=fn/fps;fps=fn=0;if(f<27&&nivel<3&&!window.__fixo){nivel++;tamanho();if(nivel===3){rend.shadowMap.enabled=false;M.luz.sol.castShadow=false;cena.traverse(function(o){if(o.material)o.material.needsUpdate=true})}}}}
var ult=0,hud=0;
function passo(dt){t+=dt;S.hora=(S.hora+dt*(S.hora>20.5||S.hora<5.5?.09:.045))%24;if(J.carro)conduz(J.carro,dt);else anda(dt);
 var ob=[J.carro?{x:J.x,z:J.z}:J].concat(X.circulos(J.carro||{d:{l:.8,w:.8},h:0,x:J.x,z:J.z}));X.mexeTransito(dt,J,ob);X.mexePeoes(dt,J,J.carro?Math.abs(J.carro.v):0,fala);X.mexeBolas(dt,function(b){Som.golo();festa(b.x,1.5,b.z,36);aviso(['GOLO! Boa colocação','GOLO! O treino a dar frutos','GOLO! Insististe e entrou'][Math.floor(Math.random()*3)]);if(b===X.bolas[0])Missoes.golo();moedas(2)});
 Missoes.tick(dt);coisas(dt);
 if(!Missoes.atual){var dentro=null;for(var k in marc)if(Math.hypot(marc[k].x-J.x,marc[k].z-J.z)<4.4)dentro=marc[k].m;if(!dentro)perguntou=null;else if(perguntou!==dentro.id&&J.v<4)convite(dentro);if(alvo&&livreGps&&Math.hypot(alvo.x-J.x,alvo.z-J.z)<9){ponte.alvo(null);livreGps=0;aviso('Chegaste ao destino')}}
 rotaT-=dt;if(alvo&&rotaT<0){rotaT=.8;rotaP=rota(J,alvo)}else if(!alvo)rotaP=[];
 hud-=dt;if(hud<0){hud=.09;mini();botoes();if(J.carro)$('vel').innerHTML=Math.round(Math.abs(J.carro.v)*3.1)+' <small>km/h</small>'+(Missoes.crono?'<br><small>⏱ '+tmp(Missoes.tempo)+'</small>':'')}}
function quadro(n){requestAnimationFrame(quadro);var dt=Math.min(.05,(n-ult)/1000||.016);ult=n;desenha(dt)}
function desenha(dt){if(jogando){if(!pausa){passo(dt);qualidade(dt)}camara(pausa?0:dt)}else{t+=dt;X.mexeTransito(dt,J,[]);X.mexePeoes(dt,J,0,function(){});coisas(dt);var a=t*.045+2.2;foco.set(20,0,10);cam.position.set(20+Math.sin(a)*150,64,10+Math.cos(a)*150);cam.lookAt(20,6,10)}
 desenhaSetas();M.anima(t);M.mats.farol.opacity=M.hora(S.hora,jogando?J:{x:20,z:10})*.3;if(!jogando){M.luz.sol.shadow.camera.right!==110&&sombra(110)}Som.radio();rend.render(cena,cam);mexeFalas(pausa?0:dt)}
function sombra(r){var c=M.luz.sol.shadow.camera;c.left=c.bottom=-r;c.right=c.top=r;c.updateProjectionMatrix()}
function joga(){Som.ini();Som.liga(S.som);jogando=true;pausa=false;sombra(48);$('ini').classList.add('esc');$('hud').classList.remove('esc');cy=.45;camara(0,true);marcadores();moedas(0);
 if(!Object.keys(S.feitos).length)abre(cab('👋','Bem-vindo à Cidade Golaço')+'<p>O teu carro está à porta. Mexe o <b>manípulo da esquerda</b> para andar e carrega em <b>Entrar</b> junto ao carro.</p><p>Os círculos amarelos são pessoas que precisam de ti. A Dona Rosa, da padaria, é a primeira.</p>',[{t:'Vou lá!',c:'v',f:function(){var l=LUGAR.padaria.p;ponte.alvo({x:l[0],z:l[1]},'🥖');livreGps=1}}])}
function arranca(){rend=new T.WebGLRenderer({canvas:C,antialias:true,powerPreference:'high-performance'});rend.outputEncoding=T.sRGBEncoding;rend.shadowMap.enabled=true;rend.shadowMap.type=T.PCFSoftShadowMap;cena=new T.Scene();cam=new T.PerspectiveCamera(58,1,.3,900);tamanho();addEventListener('resize',tamanho);
 M.cria(cena);X.ini(cena);fazEu();meu=novoCarro(S.carro,S.cores[S.carro],casa[0]+3,casa[1]+2.4,-Math.PI/2);meu.meu=1;
 [['jipe',0,1,3],['sport',5,1,1],['pinga',4,3,2],['buggy',2,5,3],['jipe',6,5,2],['pinga',0,4,6],['carrinha',3,1,0],['sport',5,4,4]].forEach(function(a){novoCarro(a[0],CORES[a[3]],RX(a[1])+48,RZ(a[2]+1)-5.1,-Math.PI/2)});
 X.bola(RX(5),RZ(0)+35);X.bola(RX(3)+35,RZ(5)+35);X.bola(30,RZ(6)+26);X.bola(RX(2)+22,RZ(0)+46);
 X.criaTransito(16,J);X.criaPeoes(12);preparaCoisas();fazMapa();Missoes.liga(ponte);var b=$('bJ');b.disabled=false;b.textContent=Object.keys(S.feitos).length?'Continuar':'Jogar';b.onclick=joga;requestAnimationFrame(quadro)}
window.__cidade={J:J,S:S,ctl:ctl,passo:passo,desenha:desenha,entra:entra,chuta:chuta,comeca:comeca,fecha:fecha,livre:livre,DOUR:DOUR,ms:ms,carros:carros,naRua:naRua,rota:rota,get rend(){return rend},get pausa(){return pausa},get alvo(){return alvo},cam:function(a,b){cy=a;cp=b;mexeu=5},get veiculo(){return veiculo}};
setTimeout(arranca,60);
})();
