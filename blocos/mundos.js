// Planeta Bloco · mundos: praça, Torre das Nuvens, Arena dos Golos e Chão Fugidio
// Para criar um mundo novo: B.MUNDOS.nome=function(arg){var w=B.Mundo({...}); ... return w.fecha()} e um portal na praça.
(function(){
'use strict';
var T=B.T,M=B.MUNDOS={};
// ---------- bola ----------
var bt=B.tela(256,128,function(c){c.fillStyle='#fff';c.fillRect(0,0,256,128);c.fillStyle='#1d2338';[[0,64],[52,40],[102,88],[154,40],[204,88],[256,64],[76,8],[180,8],[30,118],[128,120],[228,120]].forEach(function(p){c.beginPath();for(var i=0;i<5;i++)c.lineTo(p[0]+15*Math.cos(i*1.257),p[1]+13*Math.sin(i*1.257));c.fill()})});bt.fixo=1;
B.bola=function(w,x,z,r){var b={x:x,y:r,z:z,vx:0,vy:0,vz:0,r:r,q:0};b.m=new T.Mesh(new T.SphereGeometry(r,20,14),new T.MeshLambertMaterial({map:bt}));b.m.castShadow=true;w.g.add(b.m);
 var ei=new T.Vector3(),qq=new T.Quaternion();
 b.passo=function(dt){b.q-=dt;b.vy-=22*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;if(b.y<r){b.y=r;b.vy=b.vy<-2?-b.vy*.55:0;var f=Math.exp(-dt*.9);b.vx*=f;b.vz*=f}
  var v=Math.sqrt(b.vx*b.vx+b.vz*b.vz);if(v>.05){ei.set(b.vz/v,0,-b.vx/v);qq.setFromAxisAngle(ei,v*dt/r);b.m.quaternion.premultiply(qq)}b.m.position.set(b.x,b.y,b.z)};return b};
// ---------- praça ----------
M.praca=function(){
 var w=B.Mundo({ceu:{cima:'#2f86f0',baixo:'#d3f1ff'}});w.nome='Praça';w.spawn={x:0,y:0,z:15,a:0};
 var r=B.semente(5),i,j;w.solidos.push({x:0,y:-1.5,z:0,w:52,h:3,d:44});
 for(i=0;i<13;i++)for(j=0;j<11;j++){var X=-24+i*4,Z=-20+j*4,cam=Math.abs(X)<3||(Z>-14&&Z<-6&&Math.abs(X)<27);w.caixa({x:X,y:-1.5,z:Z,w:4,h:3,d:4,cor:'#9a6a3e',topo:cam?((i+j)%2?'#ecd7a4':'#e4cb92'):((i+j)%2?'#63c74d':'#58bb45'),oca:1})}
 [[40,32,3],[28,22,4],[14,12,4]].forEach(function(q,k){w.caixa({x:0,y:-4.5-k*3.6,z:0,w:q[0],h:q[2],d:q[1],cor:['#86583a','#7a5036','#6b6f7d'][k],oca:1})});
 // fonte
 w.caixa({x:0,y:.3,z:0,w:7,h:.6,d:7,cor:'#cfd6e4'});w.caixa({x:0,y:.62,z:0,w:6,h:.1,d:6,cor:'#3db7ff',oca:1});w.caixa({x:0,y:1.2,z:0,w:1.4,h:2.4,d:1.4,cor:'#b9c2d6'});w.caixa({x:0,y:2.6,z:0,w:2.6,h:.5,d:2.6,cor:'#cfd6e4'});
 [[-22,-18],[-23,14],[21,-18],[23,-2],[-12,17],[-14,-18],[12,-19],[-23,-4],[8,18]].forEach(function(p,k){w.arvore(p[0],0,p[1],k%4===1?'#ff9ecb':k%4===3?'#ffc14d':null,.9+r()*.5)});
 for(i=0;i<46;i++){X=B.lim(r()*48-24,-24,24);Z=r()*40-20;if(Math.abs(X)>4&&(Z<-15||Z>-5)&&!(X>9&&Z>2))w.caixa({x:X,y:.18,z:Z,w:.3,h:.36,d:.3,cor:['#ff5a7a','#ffd23f','#ffffff','#b26bff'][i%4],oca:1})}
 [[-4,8],[4,8],[-4,-8],[4,-8]].forEach(function(p){w.caixa({x:p[0],y:1.6,z:p[1],w:.35,h:3.2,d:.35,cor:'#3a4468'});var l=B.malha([{x:0,y:0,z:0,w:.8,h:.7,d:.8,cor:'#ffe9a3'}],new T.MeshBasicMaterial({vertexColors:true}));l.position.set(p[0],3.5,p[1]);w.g.add(l)});
 // casas
 [[-18,3.5,'#ffb4a2','#c94f4f'],[-17,11,'#a8d8ff','#3a6ea5']].forEach(function(c){w.caixa({x:c[0],y:1.6,z:c[1],w:5,h:3.2,d:5,cor:c[2]});w.caixa({x:c[0],y:3.5,z:c[1],w:6,h:.8,d:6,cor:c[3]});w.caixa({x:c[0],y:4.3,z:c[1],w:4,h:.8,d:4,cor:c[3]});w.caixa({x:c[0]+2.52,y:1,z:c[1],w:.1,h:2,d:1.1,cor:'#6b4226',oca:1});w.caixa({x:c[0]+2.52,y:2,z:c[1]+1.6,w:.1,h:.9,d:.9,cor:'#fff3b0',oca:1});w.caixa({x:c[0]+2.52,y:2,z:c[1]-1.6,w:.1,h:.9,d:.9,cor:'#fff3b0',oca:1})});
 // campinho com bola
 w.caixa({x:17,y:.03,z:10,w:14,h:.06,d:14,cor:'#3da843',oca:1});[[17,3.2,14,.2],[17,16.8,14,.2],[10.2,10,.2,14],[23.8,10,.2,14],[17,10,14,.15]].forEach(function(l){w.caixa({x:l[0],y:.05,z:l[1],w:l[2],h:.08,d:l[3],cor:'#ffffff',oca:1})});
 [[14.6,3.2],[19.4,3.2]].forEach(function(p){w.caixa({x:p[0],y:1.2,z:p[1],w:.25,h:2.4,d:.25,cor:'#ffffff'})});w.caixa({x:17,y:2.5,z:3.2,w:5.05,h:.25,d:.25,cor:'#ffffff'});
 // miradouro: trampolim + ilhas suspensas com moedas
 mola(w,-9,0,9,20);w.plat(-9,7,3,4,4,'#7bdc68');w.plat(-3.5,8,2,3,3,'#7bdc68');w.plat(2.5,9,2.5,4,4,'#ffd166');w.moeda(-9,7,3);w.moeda(-3.5,8,2);w.moeda(2,9,2);w.moeda(3,9,3);w.arvore(2.5,9,3.6,'#ff9ecb',.6);
 [[0,11],[0,-5],[-12,3],[12,-2],[20,-12],[-22,-5],[9,13],[21,6]].forEach(function(p){w.moeda(p[0],0,p[1])});
 // portais
 portal(w,-22.2,-11,'#e056a0','Fábrica de Bolas',function(){B.ir('fabrica')});
 portal(w,22.2,-11,'#2aa7c9','Ilha dos Sustos',function(){B.ir('sustos')});
 portal(w,-13.4,-12,'#ff5a6e','Torre das Nuvens',function(){B.escolheTorre()});
 portal(w,-4.7,-13,'#19c37d','Arena dos Golos',function(){B.ir('arena')});
 portal(w,4.7,-13,'#ff9f1c','Chão Fugidio',function(){B.ir('chao')});
 portal(w,13.4,-12,'#7a5cff','A Minha Ilha',function(){B.ir('ilha')});
 w.fecha();
 var b=w.bolaP=B.bola(w,17,10,.42),nb=b.n=0,dicas=[['Pipo','No Chão Fugidio, anda sempre. Parado, cais!'],['Luna','Na Torre, olha para a tua sombra antes de aterrar.'],['Tito','Eu caí 20 vezes na Torre. À 21.ª mudei de plano!'],['Nina','Na tua ilha podes construir o que imaginares.'],['Duda','Vira o boneco para o canto da baliza e chuta.']];
 w.npc=dicas.map(function(d,k){var e=B.bot(w,[-7,9,-12,12,5][k],0,[4,-4,-4,2,11][k]);e.nome=d[0];e.frase=d[1];e.hx=e.x;e.hz=e.z;e.tx=e.x;e.tz=e.z;e.esp=k;var p=B.placa(d[0],{e:1.7,fundo:'rgba(22,38,77,.75)'});p.position.y=2.75;e.g.add(p);return e});
 w.passo=function(dt){var J=B.j,fala=null,md=3.2;w.npc.forEach(function(e){var dx=J.x-e.x,dz=J.z-e.z,d=Math.sqrt(dx*dx+dz*dz);if(d<md){md=d;fala=e}
   if(d<3.2){e.passo(dt,dx,dz,0);e.ang=B.vira(e.ang,Math.atan2(dx,dz),dt*8)}else{e.esp-=dt;var ax=e.tx-e.x,az=e.tz-e.z,l=Math.sqrt(ax*ax+az*az);if(e.esp<=0){e.esp=B.rnd(3,7);e.tx=e.hx+B.rnd(-2.5,2.5);e.tz=e.hz+B.rnd(-2.5,2.5)}e.passo(dt,ax,az,l>.3&&e.esp>.5?1.8:0)}});
  B.balao(fala);
  var dx=b.x-J.x,dz=b.z-J.z,d=Math.sqrt(dx*dx+dz*dz);if(d<.95&&J.y<1&&b.q<=0){d=d||1;var v=Math.sqrt(J.vx*J.vx+J.vz*J.vz);b.vx=dx/d*(3+v*1.15);b.vz=dz/d*(3+v*1.15);b.vy=v>4?3:0;b.q=.15;b.n++;b.meu=1;if(v>4)B.som('chuto')}
  b.passo(dt);if(b.x<10.6||b.x>23.4){b.x=B.lim(b.x,10.6,23.4);b.vx*=-.7}if(b.z>16.4){b.z=16.4;b.vz*=-.7}
  if(b.z<3){if(Math.abs(b.x-17)<2.2&&b.y<2.3){nb++;B.som('festa');B.faisca(b.x,1.5,3,['#ffcf24','#ff5a6e','#3da5ff','#fff'],24,5);B.moedas(1);B.msg('Golo no campinho! +1 moeda')}b.x=17;b.z=10;b.y=3;b.vx=b.vz=b.vy=0}};
 w.pinta=function(dt){w.npc.forEach(function(e){e.pinta(dt)})};
 return w};
function portal(w,x,z,cor,nome,f){w.caixa({x:x-1.9,y:2,z:z,w:.9,h:4,d:1,cor:cor});w.caixa({x:x+1.9,y:2,z:z,w:.9,h:4,d:1,cor:cor});w.caixa({x:x,y:4.4,z:z,w:5.4,h:.9,d:1.3,cor:cor});w.caixa({x:x,y:.1,z:z+.6,w:5.4,h:.2,d:3,cor:'#ffffff'});
 var t=B.tela(128,128,function(c){var g=c.createRadialGradient(64,64,5,64,64,75);g.addColorStop(0,'#fff');g.addColorStop(.5,cor);g.addColorStop(1,'#16264d');c.fillStyle=g;c.fillRect(0,0,128,128);c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=4;for(var i=1;i<5;i++)c.strokeRect(64-i*14,64-i*14,i*28,i*28)});
 var m=new T.Mesh(new T.PlaneGeometry(2.9,3.9),new T.MeshBasicMaterial({map:t,transparent:true,opacity:.92,side:T.DoubleSide}));m.position.set(x,2.1,z);w.g.add(m);var s=B.placa(nome,{e:5.6,fundo:cor});s.position.set(x,5.55,z);w.g.add(s);w.zona(x,0,z,2.4,3,.9,f)}
function mola(w,x,y,z,v){w.caixa({x:x,y:y+.1,z:z,w:2.4,h:.2,d:2.4,cor:'#23283b'});w.caixa({x:x,y:y+.28,z:z,w:2,h:.2,d:2,cor:'#ff3d8b',pisa:function(e){e.vy=v;e.chao=null;e.ar=.2;if(e===B.j)B.som('mola')}})}
B.mola=mola;
// ---------- Torre das Nuvens ----------
B.NIVEIS=[
 {id:'n1',n:'Ilhas Verdes',d:'Para aquecer',cor:'#49b95a',ceu:{cima:'#2f86f0',baixo:'#d3f1ff'},pal:['#63c74d','#ffd166','#7bdc68','#ff9f68'],gap:2.4,sem:11,c:1,s:['saltos4','escada4','contas','movel2','trampolim','saltos4']},
 {id:'n2',n:'Vulcão Trapalhão',d:'Lava, e chão que desaparece',cor:'#e4572e',ceu:{cima:'#3b1530',baixo:'#ff9a5a',fundo:'#c2361d',nuvem:'#7d3b45',n0:45,n1:140},pal:['#6b4a57','#a3525a','#59445c','#e08e45'],gap:2.9,sem:23,c:2,s:['saltos4','lava4','desaparece4','contas','barra','movel3','trampolim']},
 {id:'n3',n:'Estação Lunar',d:'Para quem gosta de insistir',cor:'#5b4bd6',ceu:{cima:'#070a24',baixo:'#2b2f7a',fundo:'#0c0f33',nuvem:'#4a4fa8',estrelas:1,luz:.95,n0:55,n1:160},pal:['#8f97c9','#6f7bd8','#c0c6ea','#47d7e8'],gap:3.4,sem:37,c:3,s:['fininho','desaparece5','barra','contas','movel3','lava5','escada6','trampolim','saltos5']},
 {id:'dia',n:'Percurso do Dia',d:'Todos os dias há um novo',cor:'#ff9f1c',ceu:{cima:'#7a3fd1',baixo:'#ffc7a6',nuvem:'#fff0e6'},pal:['#ff8fab','#ffd166','#8ecae6','#b8f2a0'],gap:2.8,c:2},
 {id:'n4',n:'Cidade dos Doces',d:'Elevadores e gomas saltitonas',cor:'#e0559a',ceu:{cima:'#ff8fc7',baixo:'#fff0d9',nuvem:'#ffffff'},pal:['#ff9ecb','#fff1a8','#a8e6ff','#c9a7ff'],gap:2.7,sem:52,c:2,s:['trampolim','saltos5','elevador','contas','movel3','elevador','desaparece4','escada5']},
 {id:'n5',n:'Fundo do Mar',d:'O mais comprido de todos',cor:'#1583a8',ceu:{cima:'#0a3a6b',baixo:'#39b6c8',fundo:'#062a4d',nuvem:'#5fd0d8',n0:40,n1:130},pal:['#2fb5a5','#f2a65a','#5fd3c0','#ff7f6e'],gap:3.1,sem:71,c:3,s:['saltos5','barra','elevador','lava4','fininho','contas','desaparece5','movel4','trampolim','elevador','barra','saltos5']}];
B.hoje=function(){var d=new Date();return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()};
function baralha(l,r){for(var i=l.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=l[i];l[i]=l[j];l[j]=t}return l}
// contas: sempre com uma pista de estratégia
function conta(n){var a=2+Math.floor(Math.random()*8),b=3+Math.floor(Math.random()*7),q,r,p;
 if(n===1){q=a+' × '+b;r=a*b;p=a+' × '+b+' é '+a+' × '+(b-1)+' (dá '+a*(b-1)+') e mais '+a}
 else if(n===2){q=a*b+' : '+a;r=b;p='pensa ao contrário: '+a+' vezes quanto dá '+a*b+'?'}
 else{var c=5+Math.floor(Math.random()*20);q=a+' × '+b+' + '+c;r=a*b+c;p='primeiro a multiplicação: '+a+' × '+b+' = '+a*b+'. Depois junta '+c}
 var o=[r],k=[a,1,-1,10,-a,2,-2];while(o.length<3){var x=r+k.splice(Math.floor(Math.random()*k.length),1)[0];if(x>0&&o.indexOf(x)<0)o.push(x)}return{q:q,r:r,p:p,o:baralha(o,Math.random)}}
M.torre=function(ni){
 var N=B.NIVEIS[ni],w=B.Mundo({ceu:N.ceu}),r=B.semente(N.sem||B.hoje()),P=N.pal,c={x:0,y:0,z:4},nc=0,secs=N.s,ncp=0,tot;
 if(!secs)secs=['saltos4'].concat(baralha(['escada5','movel3','lava4','desaparece4','barra','fininho','trampolim','elevador'],r).slice(0,5),['contas']);
 w.nome=N.n;w.torre=true;w.rota=[];w.quedas=0;w.cp=0;w.fundo=-12;w.tempo=0;w.relogio=0;tot=secs.length;
 function cor(){return P[nc++%P.length]}
 // avança o cursor e põe uma plataforma com a frente a "gap" de distância
 function pl(gap,dx,dy,l,d,co,ex){c.z-=gap+d/2;c.x+=dx;c.y+=dy;var b=w.plat(c.x,c.y,c.z,l,d,co||cor(),ex);c.z-=d/2;return b}
 function rota(b,t){w.rota.push({b:b,t:t||''});return b}
 function lado(m){var v=(r()<.5?-1:1)*m;if(Math.abs(c.x+v)>7)v=-v;return v}
 function bandeira(larg){var i=++ncp,b=rota(pl(2.2,0,0,larg||4.4,4.4,'#ffffff',{topo:'#dfe8ff'}),'cp'),x=b.x+(b.w/2-.5),y=c.y,z=b.z,f=new T.Mesh(new T.BoxGeometry(1.1,.7,.08),new T.MeshLambertMaterial({color:B.cor('#9aa6c4')}));w.caixa({x:x,y:y+1.3,z:z,w:.14,h:2.6,d:.14,cor:'#3a4468',oca:1});f.position.set(x-.6,y+2.2,z);w.g.add(f);
  w.zona(b.x,y,z,b.w,3,b.d,function(){if(i<=w.cp)return;w.cp=i;w.spawn={x:b.x,y:y,z:z,a:0};f.material.color=B.cor('#ff3d5a');B.som('bandeira');B.faisca(x-.6,y+2.2,z,['#ff3d5a','#ffcf24','#fff'],16,3);B.msg(B.um(['Bandeira! Se caíres, voltas aqui.','Mais uma etapa passada, passo a passo.','Guardado! Continua com o teu plano.']));w.mostra()})}
 var S={
  saltos:function(n){for(var i=0;i<n;i++){rota(pl(N.gap*(.85+r()*.3),lado(.6+r()*1.4),[0,.6,1,-.5][Math.floor(r()*4)],2.8,2.8));if(i%2)w.moeda(c.x,c.y,c.z+1.4)}},
  escada:function(n){for(var i=0;i<n;i++)rota(pl(.9,i%2?1.6:-1.6,1.5,2.6,2.4));w.moeda(c.x,c.y,c.z+1.2)},
  movel:function(n){for(var i=0;i<n;i++){var b=rota(pl(2,0,.2,3,3,'#3da5ff',{dyn:1,topo:'#8fd0ff'}),'movel');b.amp=2.6;b.vel=.9+r()*.3+N.c*.08;b.fase=r()*6}},
  elevador:function(){var b=rota(pl(2,0,0,3.4,3.4,'#ff6fb0',{dyn:1,topo:'#ffb0d6'}),'elev');b.ampy=4.2;b.vel=1.05;b.fase=r()*6;w.moeda(c.x,c.y+4.4,c.z+1.7);rota(pl(1.6,0,4.2,3.6,3.2),'alto')},
  desaparece:function(n){for(var i=0;i<n;i++)rota(pl(N.gap*.8,lado(1.2),i%2?.5:0,2.6,2.6,'#ffb703',{dyn:1,topo:'#ffe08a',some:1}))},
  lava:function(n){var L=n*4.4+3.3,b=pl(2,0,0,4.4,L,cor()),z0=b.z+L/2;for(var i=0;i<n;i++){var z=z0-5.4-i*4.4;fogo(w,b.x,c.y,z,4.4,1.3);w.rota.push({x:b.x,z:z+1.75,y:c.y,t:'lava'});w.rota.push({x:b.x,z:z-1.6,y:c.y,t:'plo'});if(i%2)w.moeda(b.x,c.y+1.1,z)}},
  fininho:function(){rota(pl(1.8,0,0,1.1,6));var x=c.x,z=c.z;w.rota.push({x:x,z:z+.5,y:c.y,t:'anda'});c.x+=3;w.plat(x+1.5,c.y,z-.55,4.1,1.1,cor());w.rota.push({x:x+3,z:z-.55,y:c.y,t:'anda'});c.z=z-1.1;var b=w.plat(c.x,c.y,c.z-3,1.1,6,cor());c.z-=6;w.rota.push({x:c.x,z:c.z+.6,y:c.y,t:'anda'});w.moeda(c.x,c.y,b.z)},
  barra:function(){var b=pl(2,0,0,10,10,cor()),m=B.malha([{x:0,y:0,z:0,w:9.4,h:.5,d:.5,cor:'#ff3d5a'},{x:0,y:.1,z:0,w:1,h:1.1,d:1,cor:'#23283b'}]),k={x:b.x,y:c.y,z:b.z,a0:r()*3,v:1.1+N.c*.22};m.position.set(b.x,c.y+.45,b.z);w.g.add(m);w.moeda(b.x+3,c.y,b.z);w.moeda(b.x-3,c.y,b.z);
   w.solidos.push({x:b.x,y:c.y+.6,z:b.z,w:1,h:1.2,d:1});w.rota.push({x:b.x-3.6,z:b.z+3.4,y:c.y,t:'barra',k:k},{x:b.x-3.6,z:b.z-3.4,y:c.y,t:'barra',k:k},{x:b.x,z:b.z-4.4,y:c.y,t:'barra',k:k});
   w.gira.push(function(dt){k.a=k.a0+k.v*w.relogio;m.rotation.y=k.a;var J=B.j,dx=J.x-k.x,dz=J.z-k.z,ux=Math.cos(k.a),uz=-Math.sin(k.a),lg=dx*ux+dz*uz,pp=dx*-uz+dz*ux;if(Math.abs(lg)<4.9&&Math.abs(pp)<.6&&J.y<k.y+.7&&J.y>k.y-1&&!(J.toque>0)){J.toque=.6;var s=lg>0?-1:1;J.ex=-uz*-s*11;J.ez=ux*-s*11;if(J.ex*dx+J.ez*dz<0){J.ex+=dx*2;J.ez+=dz*2}J.vy=7;J.chao=null;B.som('mola')}})},
  trampolim:function(){var b=pl(2,0,0,3.4,3.4,cor());mola(w,b.x,c.y,b.z,18.5);w.rota.push({x:b.x,z:b.z,y:c.y,t:'mola'});rota(pl(2.4,0,5,4.4,4.4),'alto');w.moeda(c.x-1,c.y,c.z+2);w.moeda(c.x+1,c.y,c.z+2)},
  contas:function(){var q=conta(N.c),b=rota(pl(2,0,0,9,3.4,'#dfe8ff'),'conta'),s=B.placa(q.q+' = ?',{e:7,fundo:'#16264d',cor:'#ffe45c'});s.position.set(c.x,c.y+4.3,c.z-3);w.g.add(s);var z=c.z-2.2-1.4;
   q.o.forEach(function(v,i){var x=c.x-3.6+i*3.6,p=w.plat(x,c.y,z,2.8,2.8,'#8e7bff',{dyn:1,topo:'#b9adff'}),t=B.placa(String(v),{e:2.8,fundo:'#fff',cor:'#3b2a99',fs:100});t.position.set(x,c.y+2.9,z-1.2);w.g.add(t);if(v===q.r){rota(p,'certa');p.pisa=function(e,p){if(!p.ok){p.ok=1;B.som('bandeira');B.faisca(p.x,p.y+1,p.z,['#5be37d','#fff'],14,3);B.msg('Isso! Paraste para pensar e resultou.');B.conta('contas')}}}
    else{p.some=1;p.rapido=1;p.falsa=q.p}});c.z=z-1.4;w.larga=9}};
 w.gira=[];
 w.plat(0,0,0,7,8,P[0],{h:2});w.arvore(-2.6,0,-2.6,null,.7);w.arvore(2.7,0,-2.4,null,.6);c.z=-4;
 secs.forEach(function(s){var k=s.replace(/\d+/,''),n=+(s.match(/\d+/)||[0])[0];S[k](n);if(k==='contas')bandeira(10);else bandeira()});
 var f=rota(pl(2.4,0,.4,9,9,'#ffe08a',{h:2}),'fim');w.caixa({x:c.x,y:c.y+.4,z:f.z,w:3,h:.8,d:3,cor:'#ffffff'});w.caixa({x:c.x,y:c.y+1.1,z:f.z,w:1.2,h:.6,d:1.2,cor:'#ffcf24'});w.caixa({x:c.x,y:c.y+2.1,z:f.z,w:1.8,h:1.4,d:1.8,cor:'#ffcf24',topo:'#fff3b0'});w.caixa({x:c.x-1.2,y:c.y+2.2,z:f.z,w:.4,h:.8,d:.4,cor:'#ffb703',oca:1});w.caixa({x:c.x+1.2,y:c.y+2.2,z:f.z,w:.4,h:.8,d:.4,cor:'#ffb703',oca:1});
 w.zona(c.x,c.y-.2,f.z,5,3,5,function(){w.ganhou()});w.minY=0;
 w.solidos.forEach(function(b){w.minY=Math.min(w.minY,b.y)});w.fundo=w.minY-9;
 w.fecha();
 w.passo=function(dt){w.relogio+=dt;if(!w.acabou)w.tempo+=dt;B.j.toque=(B.j.toque||0)-dt;w.moveis.forEach(function(b){
   if(b.amp){var x=b.x0+Math.sin(w.relogio*b.vel+b.fase)*b.amp;b.dx=x-b.x;b.x=x;b.m.position.x=x}
   if(b.ampy){var y=b.y0+(1-Math.cos(w.relogio*b.vel+b.fase))/2*b.ampy;b.dy=y-b.y;b.y=y;b.m.position.y=y}
   if(b.some){if(b.cai>0){b.cai+=dt;var lim=b.rapido?.25:1.1;if(b.cai<lim)b.m.position.x=b.x0+Math.sin(b.cai*50)*.06;else{if(!b.fora){b.fora=true;if(b.falsa)w.dica=b.falsa}b.m.position.y=b.y0-(b.cai-lim)*14;if(b.cai>lim+2.4&&!b.falsa)volta(b)}}else if(!b.pisa)b.pisa=function(e,b){if(!b.cai)b.cai=.001}}});
  w.gira.forEach(function(f){f(dt)});if(Math.floor(w.tempo*2)!==w.hm){w.hm=Math.floor(w.tempo*2);w.mostra()}};
 function volta(b){b.cai=0;b.fora=false;b.m.position.set(b.x0,b.y0,b.z0)}
 w.mostra=function(){B.hud('🚩 '+w.cp+'/'+tot+(B.on&&B.on.perto()?'  👫 '+B.on.cps():'')+'  ⏱ '+Math.floor(w.tempo)+' s')};
 w.caiu=function(){w.quedas++;B.conta('quedas');w.moveis.forEach(function(b){if(b.some)volta(b)});B.renasce();if(w.dica){B.msg('Ainda não. Uma pista: '+w.dica+'.',6);w.dica=null}else B.msg(B.um(['Quase! O que podes fazer diferente?','Cada queda mostra-te uma coisa nova.','Respira, olha para a sombra e tenta outra vez.','Já conheces melhor este salto.']))};
 w.ganhou=function(){if(w.acabou)return;w.acabou=true;var R=B.g.rec,k='torre_'+N.id,ant=R[k],t=Math.round(w.tempo),b=12+Math.min(12,w.quedas);if(N.id==='dia'&&R.diaFeito!==B.hoje()){R.diaFeito=B.hoje();b+=15}if(N.id!=='dia'&&(!ant||t<ant)&&!B.j.ps&&!B.j.pv)R[k]=t;B.conta('torres');
  B.fim({t:'Chegaste ao topo!',l:[['Tempo',t+' s'],['Quedas de que te levantaste',w.quedas],['O teu tempo anterior',N.id==='dia'||!ant?'primeira vez':ant+' s']],f:w.quedas>=8?'Caíste '+w.quedas+' vezes e nunca largaste o percurso. É essa persistência que te trouxe até aqui.':w.quedas?'Foste ajustando os saltos depois de cada queda. Essa estratégia funciona.':'Foste com calma e escolheste bem cada salto. Que tal um percurso que te obrigue a treinar mais?',m:b,outra:['torre',ni],prox:{0:1,1:2,2:4,4:5}[ni]?['torre',{0:1,1:2,2:4,4:5}[ni]]:null})};
 return w};
function fogo(w,x,y,z,l,d){var m=B.malha([{x:0,y:0,z:0,w:l,h:.16,d:d,cor:'#ff5a1f',topo:'#ff8c1a'}],new T.MeshBasicMaterial({vertexColors:true}));m.castShadow=false;m.position.set(x,y+.08,z);w.g.add(m);w.zona(x,y,z,l,.25,d-.4,function(){B.faisca(B.j.x,B.j.y+.5,B.j.z,['#ff5a1f','#ffb703'],14,4);w.caiu()}).sempre=1}
// ---------- Arena dos Golos ----------
M.arena=function(){
 var w=B.Mundo({ceu:{cima:'#10194a',baixo:'#5a6fd0',fundo:'#1a2358',nuvem:'#4b59ad',estrelas:1,n0:70,n1:190}}),i,j,LX=13,LZ=18,GW=4;w.nome='Arena dos Golos';w.spawn={x:0,y:0,z:10,a:0};w.dist=10.5;
 w.solidos.push({x:0,y:-1,z:0,w:60,h:2,d:70});
 for(i=0;i<9;i++)w.caixa({x:0,y:-1,z:-16+i*4,w:26,h:2,d:4,cor:'#2f9440',topo:i%2?'#3fae4c':'#48bd55',oca:1});
 [[0,-17.9,26,.2],[0,17.9,26,.2],[-12.9,0,.2,36],[12.9,0,.2,36],[0,0,26,.2],[0,-12,14,.2],[-7,-15,.2,6],[7,-15,.2,6]].forEach(function(l){w.caixa({x:l[0],y:.02,z:l[1],w:l[2],h:.05,d:l[3],cor:'#ffffff',oca:1})});
 var CB=['#ff5a6e','#1d6ff2','#ffb703','#19a974'];
 for(i=0;i<18;i++)[-1,1].forEach(function(s){w.caixa({x:s*13.6,y:.55,z:-17+i*2,w:1,h:1.1,d:2,cor:CB[i%4]})});for(i=0;i<14;i++){w.caixa({x:-13+i*2,y:.55,z:18.6,w:2,h:1.1,d:1,cor:CB[i%4]});if(Math.abs(-13+i*2)>GW)w.caixa({x:-13+i*2,y:.55,z:-18.6,w:2,h:1.1,d:1,cor:CB[i%4]})}
 // bancadas com público de blocos
 var r=B.semente(9);[-1,1].forEach(function(s){for(i=0;i<4;i++){w.caixa({x:s*(16+i*2),y:i*.6,z:0,w:2,h:1.2+i*1.2,d:40,cor:'#39436f',oca:1});for(j=0;j<26;j++)if(r()<.82){var c=['#ff5a6e','#ffd23f','#3da5ff','#ffffff','#5be37d','#b26bff'][Math.floor(r()*6)],y=.6+i*1.2;w.caixa({x:s*(16+i*2),y:y+.45,z:-19+j*1.5,w:.7,h:.9,d:.7,cor:c,oca:1});w.caixa({x:s*(16+i*2),y:y+1.15,z:-19+j*1.5,w:.5,h:.5,d:.5,cor:['#ffd9b8','#c98755','#8d5733'][j%3],oca:1})}}});
 [[-22,-22],[22,-22],[-22,22],[22,22]].forEach(function(p){w.caixa({x:p[0],y:6,z:p[1],w:.8,h:14,d:.8,cor:'#8f97c9',oca:1});var l=B.malha([{x:0,y:0,z:0,w:4,h:2,d:.6,cor:'#fffbe0'}],new T.MeshBasicMaterial({vertexColors:true}));l.position.set(p[0],13.5,p[1]);l.lookAt(0,4,0);w.g.add(l)});
 // baliza
 [-GW,GW].forEach(function(x){w.caixa({x:x,y:1.4,z:-18,w:.3,h:2.8,d:.3,cor:'#ffffff'})});w.caixa({x:0,y:2.95,z:-18,w:8.3,h:.3,d:.3,cor:'#ffffff'});
 var rede=B.tela(64,64,function(c){c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=3;c.strokeRect(0,0,64,64)});rede.wrapS=rede.wrapT=T.RepeatWrapping;rede.repeat.set(16,6);var rm=new T.Mesh(new T.PlaneGeometry(8,2.9),new T.MeshBasicMaterial({map:rede,transparent:true,side:T.DoubleSide}));rm.position.set(0,1.45,-20);w.g.add(rm);
 [-3.3,3.3].forEach(function(x){var a=new T.Mesh(new T.TorusGeometry(.55,.09,6,20),B.mat('#ffcf24',.5));a.position.set(x,1.9,-18.1);w.g.add(a)});
 w.fecha();
 var EQ={camisola:'s1',calcas:'a3',numero:'',chapeu:'nada',costas:'nada',rasto:'nada'};function eq(o){var a=B.aleatorio();for(var k in o)a[k]=o[k];if(a.cabelo==='crista')a.cabelo='curto';return a}
 var b=B.bola(w,0,5,.45),gr=B.bot(w,0,0,-17,eq({camisola:'s4',calcas:'a1',numero:'1',chapeu:'nada',costas:'nada'})),df=[B.bot(w,-4,0,-7,eq(EQ)),B.bot(w,4,0,-9,eq(EQ))],golos=0,rem=0,cant=0,def=0,t=90,pausa=0,posse=false,cont=3.2,uc=9;df.forEach(function(d){d.atordoa=0});
 w.bola=b;w.accaoNome='⚽';function repoe(){b.x=0;b.z=6;b.y=.45;b.vx=b.vy=b.vz=0;var J=B.j;J.x=1.5;J.y=0;J.z=9;J.vy=0;J.ang=Math.PI;df[0].x=-4;df[0].z=-7;df[1].x=4;df[1].z=-9;B.v.a=0}
 w.entra=function(){repoe();B.msg('Vira o boneco para o canto e carrega na bola para chutar.',4)};
 w.accao=function(){var J=B.j;if(cont>0||pausa>0)return;J.g.ch=1;var dx=b.x-J.x,dz=b.z-J.z;if(dx*dx+dz*dz>3.2||b.y>2)return;var ax=Math.sin(J.ang),az=Math.cos(J.ang);
  if(az<-.35){var gx=B.lim(J.x+ax/-az*(J.z+18),-3.45,3.45),lx=gx-b.x,lz=-18.3-b.z,l=Math.sqrt(lx*lx+lz*lz);ax=lx/l;az=lz/l;rem++;B.conta('remates')}
  b.vx=ax*21;b.vz=az*21;b.vy=4.6;b.q=.45;b.y=Math.max(b.y,.5);b.alvo=true;posse=false;B.som('chuto');B.faisca(b.x,.4,b.z,['#fff','#5be37d'],8,2.5)};
 function pl(){B.hud('⚽ '+golos+'  🥅 '+rem+' remates  ⏱ '+Math.max(0,Math.ceil(t))+' s')}
 w.passo=function(dt){var J=B.j;if(w.acabou){b.passo(dt);return}
  if(cont>0){cont-=dt;var n=Math.ceil(cont-.2);if(n!==uc){uc=n;B.grande(n>0?n:'Joga!');B.som('bip')}J.x=1.5;J.z=9;pl();b.passo(dt);return}
  if(pausa>0){pausa-=dt;b.passo(dt);if(b.z<-19.6){b.z=-19.6;b.vz=0;b.vx*=.5}if(pausa<=0)repoe();return}
  t-=dt;if(Math.ceil(t)!==w.ht){w.ht=Math.ceil(t);pl()}
  var dx=b.x-J.x,dz=b.z-J.z,d=Math.sqrt(dx*dx+dz*dz),v=Math.sqrt(J.vx*J.vx+J.vz*J.vz);posse=d<1.35&&b.q<=0&&J.y<1&&b.y<1.4;
  if(posse){var k=Math.min(1,dt*14),tx=J.x+Math.sin(J.ang)*.95,tz=J.z+Math.cos(J.ang)*.95;b.vx=(tx-b.x)*k/dt*.55+J.vx*.45;b.vz=(tz-b.z)*k/dt*.55+J.vz*.45}
  df.forEach(function(e,i){e.atordoa-=dt;var ax=b.x-e.x,az=b.z-e.z,l=Math.sqrt(ax*ax+az*az),alvoZ=e.atordoa>0?null:1;if(alvoZ===null){e.passo(dt,0,0,0);return}var perto=l<(i?8:11);if(!perto){ax=(i?4:-4)+b.x*.4-e.x;az=-9-e.z}var ll=Math.sqrt(ax*ax+az*az);e.passo(dt,ax,az,ll>.3?(perto?3.7:2.8):0);e.z=Math.min(e.z,9);
    e.junto=l<1&&b.q<=0&&b.y<1.3?(e.junto||0)+dt:0;if(e.junto>.3){e.junto=0;var s=B.rnd(-1,1);b.vx=s*7;b.vz=B.rnd(4,7);b.vy=3;b.q=.4;e.atordoa=2.4;B.som('chuto')}});
  var pz=-17.2,px=B.lim(b.x*.34,-2.2,2.2);if(b.alvo&&b.vz<-6&&b.q<.32)px=B.lim(b.x+b.vx*(pz-b.z)/b.vz,-3.2,3.2);gr.passo(dt,px-gr.x,0,Math.min(4.6,Math.abs(px-gr.x)*7));gr.z=pz;gr.ang=B.vira(gr.ang,0,dt*10);
  if(b.vz<0&&b.z<pz+.7&&b.z>pz-.5&&Math.abs(b.x-gr.x)<.95&&b.y<2.3&&!b.def){b.def=1;b.vz=9;b.vx=B.rnd(-8,8);b.vy=4;b.q=.3;b.alvo=false;def++;B.som('chuto');B.msg(B.um(['O guarda-redes leu esse remate. Tenta o outro canto.','Defendido. E se rematares mais de lado?','Boa tentativa. Engana-o: corre para um lado, chuta para o outro.']))}
  b.passo(dt);if(b.z>-10)b.def=0;
  if(Math.abs(b.x)>12.6){b.x=B.lim(b.x,-12.6,12.6);b.vx*=-.75}if(b.z>17.5){b.z=17.5;b.vz*=-.75}
  if(b.z<-18&&Math.abs(b.x)<GW-.1&&b.y<2.9){golos++;B.conta('golos');var c=Math.abs(b.x)>2.4;if(c)cant++;pausa=1.6;b.vz*=.3;b.alvo=false;B.grande(c?'GOLO AO CANTINHO!':'GOLO!');B.som('festa');for(var q=0;q<4;q++)B.faisca(-6+q*4,3,-16,['#ffcf24','#ff5a6e','#3da5ff','#5be37d','#fff'],20,6);J.danca=1.5;pl()}
  else if(b.z<-17.6&&Math.abs(b.x)>=GW-.1||b.z<-18&&b.y>=2.9){b.z=-17.5;b.vz=Math.abs(b.vz)*.6;b.alvo=false}
  if(t<=0){w.acabou=true;var R=B.g.rec,ant=R.arenaR;R.arenaR=Math.max(ant||0,rem);B.fim({t:'Apito final!',l:[['Golos',golos],['Ao cantinho',cant],['Remates tentados',rem],['Remates na vez anterior mais ativa',ant===undefined?'primeira vez':ant]],f:rem===0?'Ainda não remataste. Experimenta chegar mais perto e arriscar, sem medo de falhar.':golos*3<rem?rem+' remates é muito treino. Repara para que lado o guarda-redes foge e muda de canto.':'Procuraste espaço antes de chutar. Essa estratégia deu resultado, experimenta agora só cantinhos.',m:5+rem+golos*2+cant,outra:['arena']})}};
 w.pinta=function(dt){gr.pinta(dt);df.forEach(function(e){e.pinta(dt)})};w.estado=function(){return{golos:golos,rem:rem,t:t,def:def}};
 return w};
// ---------- Chão Fugidio ----------
M.chao=function(){
 var w=B.Mundo({ceu:{cima:'#ff7eb3',baixo:'#ffe3b8',fundo:'#ff9f68',nuvem:'#fff4ea'}}),n=8,L=2.5,H=[0,-7,-14,-21],Q=[],CO=['#ff5a6e','#ffb703','#3da5ff','#19c37d'],ob=new T.Object3D(),gm=new T.BoxGeometry(L-.08,.7,L-.08);w.nome='Chão Fugidio';w.spawn={x:1.25,y:0,z:6.25,a:0};w.fundo=-31;w.dist=11;
 var IM=H.map(function(h,c){var m=new T.InstancedMesh(gm,new T.MeshLambertMaterial({color:0xffffff,map:B.matBloco.map}),n*n);m.receiveShadow=true;m.frustumCulled=false;for(var i=0;i<n*n;i++){var a=i%n,b=Math.floor(i/n),q={x:(a-n/2+.5)*L,y:h-.35,z:(b-n/2+.5)*L,w:L,h:.7,d:L,c:c,i:i,cai:0,a:a,b:b,pisa:function(e,q){if(!q.cai&&cont<=0)q.cai=.001}};Q.push(q);w.solidos.push(q);var k=B.cor(CO[c]);if((a+b)%2)k.lerp(new T.Color(1,1,1),.35);m.setColorAt(i,k);ob.position.set(q.x,q.y,q.z);ob.updateMatrix();m.setMatrixAt(i,ob.matrix)}w.g.add(m);return m});
 w.caixa({x:0,y:-34,z:0,w:60,h:2,d:60,cor:'#7ad7ff',oca:1});w.fecha();
 var cont=3.2,uc=9,t=0,bots=[],ordem=0;for(var i=0;i<5;i++){var a=i*1.05+2.3,e=B.bot(w,Math.cos(a)*6,0,Math.sin(a)*6-1);e.pe=B.rnd(.25,.75);e.pensa=0;bots.push(e)}w.bots=bots;
 w.entra=function(){B.msg('O chão cai onde pisas. Anda sempre e escolhe o caminho!',4)};
 function mapa(c,a,b){return a<0||b<0||a>=n||b>=n?null:Q[c*n*n+b*n+a]}
 function vivos(){return bots.filter(function(e){return!e.fora}).length}
 function acaba(){w.acabou=true;var R=B.g.rec,s=Math.floor(t),ant=R.chao;R.chao=Math.max(ant||0,s);B.conta('chao');B.fim({t:vivos()?'Foi até ao fim das tuas forças!':'Foste o último a cair!',l:[['Aguentaste',s+' s'],['O teu máximo até hoje',ant===undefined?'primeira vez':ant+' s'],['Ainda em jogo',vivos()]],f:ant!==undefined&&s>ant?'Mais '+(s-ant)+' s do que antes. Nota-se o treino a planear o caminho.':B.um(['Uma ideia: faz curvas largas e guarda chão para depois.','Uma ideia: não gastes o andar de cima todo de seguida, poupa os cantos.','Uma ideia: olha dois quadrados à frente e não só para os pés.']),m:5+Math.floor(s/5),outra:['chao']})}
 w.caiu=function(){if(!w.acabou)acaba();B.renasce();B.j.y=-2;B.j.preso=1};
 w.passo=function(dt){var J=B.j;if(cont>0){cont-=dt;var k=Math.ceil(cont-.2);if(k!==uc){uc=k;B.grande(k>0?k:'Corre!');B.som('bip')}J.x=w.spawn.x;J.z=w.spawn.z;bots.forEach(function(e){e.passo(dt,-e.x,-e.z,0)});return}
  if(!w.acabou)t+=dt;if(Math.floor(t)!==w.ht){w.ht=Math.floor(t);B.hud('⏱ '+w.ht+' s   🧍 '+(vivos()+(w.acabou?0:1))+' em jogo')}
  var mx={};Q.forEach(function(q){if(!q.cai||q.morto)return;q.cai+=dt;if(q.cai<.55){ob.position.set(q.x+Math.sin(q.cai*60)*.05,q.y-.08,q.z)}else{q.fora=true;ob.position.set(q.x,q.y-Math.pow(q.cai-.55,2)*16,q.z);if(q.cai>1.5){q.morto=1;ob.position.y=-60}}ob.updateMatrix();IM[q.c].setMatrixAt(q.i,ob.matrix);mx[q.c]=1});for(var c in mx)IM[c].instanceMatrix.needsUpdate=true;
  bots.forEach(function(e){if(e.fora)return;e.pensa-=dt;if(e.chao&&(e.pensa<=0||!e.al||e.al.cai||Math.abs(e.al.x-e.x)+Math.abs(e.al.z-e.z)<.6)){var q=e.chao,op=[];for(var a=-1;a<2;a++)for(var b=-1;b<2;b++){if(!a&&!b)continue;var x=mapa(q.c,q.a+a,q.b+b);if(x&&!x.cai){var liv=0;for(var u=-1;u<2;u++)for(var v=-1;v<2;v++){var y=mapa(q.c,x.a+u,x.b+v);if(y&&!y.cai)liv++}op.push([liv+B.rnd(0,3+6*e.pe),x])}}op.sort(function(a,b){return b[0]-a[0]});e.al=op[0]?op[0][1]:null;e.pensa=B.rnd(.3,.7);if(!op.length||Math.random()<.06)e.vy=10}
    var dx=e.al?e.al.x-e.x:Math.sin(e.ang),dz=e.al?e.al.z-e.z:Math.cos(e.ang);e.passo(dt,dx,dz,6);if(e.y<w.fundo){e.fora=true;e.g.visible=false;e.s.visible=false}});
  if(!w.acabou&&!vivos()&&!w.so){w.so=1;B.msg('Só faltas tu! Quanto tempo mais aguentas?')}};
 w.pinta=function(dt){bots.forEach(function(e){if(!e.fora)e.pinta(dt)})};
 return w};
})();
