// Planeta Bloco · mundos da versão 2: Fábrica de Bolas (fazer crescer) e Ilha dos Sustos (sobreviver a surpresas)
(function(){
'use strict';
var T=B.T,M=B.MUNDOS;
// troca o texto de uma placa sem criar outra
function muda(s,txt,o){if(s.txt===txt)return;s.txt=txt;var n=B.placa(txt,o);s.material.map.dispose();s.material.map=n.material.map;s.material.needsUpdate=true}
function luz(w,b){var m=B.malha([b],new T.MeshBasicMaterial({vertexColors:true}));m.castShadow=false;w.g.add(m);return m}
// ---------- Fábrica de Bolas ----------
// cada linha: id, nome, preço, depende de, posição do botão. Acrescentar uma linha + a peça em PECA = nova máquina.
var LOJA=B.LOJA=[
 ['m1','Máquina de bolas',0,'',-9,1.5],['m2','Máquina de futebol',20,'m1',-5,1.5],['pinta','Pintura: vale o dobro',60,'m2',2,1.5],
 ['muros','Muros',90,'pinta',-11,8],['m3','Máquina de basquete',160,'pinta',-1.5,1.5],['robo','Robô que recolhe',300,'m3',10.5,1.5],
 ['ouro','Banho de ouro: dobro outra vez',450,'m3',5.5,1.5],['teto','Telhado',600,'muros',-7,8],['m4','Máquina gigante',900,'ouro',-9,4.6],
 ['campo','Campo de treino',1500,'m4',-3,8],['banc','Bancadas',2200,'campo',1,8],['ecra','Ecrã gigante',3500,'banc',-5,4.6],['taca','Taça da fábrica',6000,'ecra',0,4.6]];
M.fabrica=function(){
 var F=B.g.fab||(B.g.fab={e:0,c:[],n:0}),w=B.Mundo({ceu:{cima:'#3aa0f0',baixo:'#ffe9c9'}}),Z=-5,FIM=8.6,bolas=[],cofre=0,bot={},MQ={m1:[-9,1,'#ffffff'],m2:[-5.5,3,'#ff9f1c'],m3:[-2,8,'#e4572e'],m4:[-12.3,20,'#8e44ec']},tq={},pecas=0;
 w.nome='Fábrica de Bolas';w.spawn={x:0,y:0,z:12,a:0};w.dist=11;function tem(i){return F.c.indexOf(i)>=0}function mult(){return(tem('pinta')?2:1)*(tem('ouro')?2:1)*Math.pow(1.5,F.n)}function preco(p){return Math.round(p*Math.pow(1.6,F.n)/5)*5}
 w.solidos.push({x:0,y:-1.5,z:0,w:32,h:3,d:32});for(var i=0;i<8;i++)for(var j=0;j<8;j++)w.caixa({x:-14+i*4,y:-1.5,z:-14+j*4,w:4,h:3,d:4,cor:'#7b6a8e',topo:(i+j)%2?'#c9d0e0':'#bcc5d8',oca:1});w.caixa({x:0,y:-4.5,z:0,w:22,h:3,d:22,cor:'#5f5273',oca:1});
 // tapete rolante e cofre
 w.caixa({x:-2.5,y:.45,z:Z,w:23,h:.9,d:2.2,cor:'#3a4468',topo:'#23283b'});w.caixa({x:-2.5,y:1,z:Z-1.05,w:23,h:.35,d:.2,cor:'#ffcf24'});w.caixa({x:-2.5,y:1,z:Z+1.05,w:23,h:.35,d:.2,cor:'#ffcf24'});
 w.caixa({x:10.6,y:1.3,z:Z,w:3.2,h:2.6,d:3.4,cor:'#19a974',topo:'#5be37d'});w.caixa({x:10.6,y:.1,z:-1.6,w:3,h:.2,d:2.6,cor:'#5be37d'});
 var ps=B.placa('0 ⭐',{e:4,fundo:'#19a974'});ps.position.set(10.6,3.7,Z+1);w.g.add(ps);var pr=B.placa('Recolher',{e:2.6,fundo:'#16264d'});pr.position.set(10.6,1.5,-1.6);w.g.add(pr);w.zona(10.6,0,-1.6,3,2,2.6,recolhe).sempre=0;
 // riscas do tapete a andar
 var ri=[];for(i=0;i<11;i++){var rr=luz(w,{x:0,y:0,z:0,w:.25,h:.04,d:1.8,cor:'#5a678f'});rr.position.set(-13+i*2.1,.93,Z);ri.push(rr)}
 // encomendas: contas com clientes
 var ENC=null,ez=11.5;w.caixa({x:11,y:.1,z:ez-3.4,w:8,h:.2,d:2,cor:'#ffe08a'});var pe=B.placa('Encomenda a caminho...',{e:7.6});pe.position.set(11,4.6,ez-4);w.g.add(pe);var alvos=[8.2,11,13.8].map(function(x,i){w.caixa({x:x,y:.1,z:ez,w:2.3,h:.2,d:2.3,cor:'#8e7bff',topo:'#b9adff'});var s=B.placa('?',{e:2.2,fundo:'#fff',cor:'#3b2a99',fs:100});s.position.set(x,2.1,ez-.6);w.g.add(s);w.zona(x,0,ez,1.7,1.5,1.7,function(){responde(i)});return s});
 function nova(){var a=3+Math.floor(Math.random()*7),b=2+Math.floor(Math.random()*8),k=Math.floor(Math.random()*3),q,r,p;
  if(k===0){q=a+' caixas de '+b+' bolas. Total?';r=a*b;p=a+' × '+b+' é o mesmo que '+a+' × '+(b-1)+' e mais '+a}
  else if(k===1){q=a*b+' bolas para '+a+' equipas. Cada?';r=b;p='que número vezes '+a+' dá '+a*b+'?'}
  else{var t=20+Math.floor(Math.random()*6)*10,g=3+Math.floor(Math.random()*15);q='Pagam '+t+', custa '+g+'. Troco?';r=t-g;p='de '+g+' até '+t+': vai primeiro à dezena seguinte'}
  var o=[r],d=[1,-1,2,10,-2,a];while(o.length<3){var x=r+d.splice(Math.floor(Math.random()*d.length),1)[0];if(x>0&&o.indexOf(x)<0)o.push(x)}o.sort(function(){return Math.random()-.5});ENC={r:r,p:p,o:o,esp:0};muda(pe,q);o.forEach(function(v,i){muda(alvos[i],String(v),{fundo:'#fff',cor:'#3b2a99',fs:100})})}
 function ritmo(){var s=0;for(var k in MQ)if(tem(k))s+=MQ[k][1]/1.2;return s*mult()}
 function responde(i){if(!ENC||ENC.esp>0)return;if(ENC.o[i]===ENC.r){var g=Math.max(15,Math.round(ritmo()*12));F.e+=g;B.conta('encomendas');B.som('festa');B.faisca(alvos[i].position.x,1.5,ez,['#ffcf24','#fff','#5be37d'],20,4);B.msg('Encomenda pronta, conta bem pensada: +'+g+' ⭐');ENC.esp=9;muda(pe,'Obrigado! Já vem outra...');mostra()}else{B.som('bip');B.msg('Ainda não. Uma pista: '+ENC.p+'.',6)}}
 // peças
 var PECA={muros:function(a){[-15.6,15.6].forEach(function(x){for(var k=0;k<4;k++)a({x:x,y:1.5,z:-12+k*6,w:.6,h:3,d:5.9,cor:k%2?'#ff9ecb':'#ffd166'})});a({x:0,y:1.5,z:-15.4,w:31,h:3,d:.6,cor:'#ff9ecb'})},
  pinta:function(a){a({x:1,y:1.8,z:Z-1.4,w:1.4,h:3.6,d:.4,cor:'#1d6ff2'});a({x:1,y:1.8,z:Z+1.4,w:1.4,h:3.6,d:.4,cor:'#1d6ff2'});a({x:1,y:3.6,z:Z,w:1.6,h:.8,d:3.4,cor:'#3da5ff'})},
  ouro:function(a){a({x:5,y:1.8,z:Z-1.4,w:1.4,h:3.6,d:.4,cor:'#ffb703'});a({x:5,y:1.8,z:Z+1.4,w:1.4,h:3.6,d:.4,cor:'#ffb703'});a({x:5,y:3.6,z:Z,w:1.6,h:.8,d:3.4,cor:'#ffe08a'})},
  teto:function(a){[[-14,-13.5],[14,-13.5],[-14,-1.8],[14,-1.8]].forEach(function(p){a({x:p[0],y:3.4,z:p[1],w:.6,h:6.8,d:.6,cor:'#ffffff'})});for(var k=0;k<8;k++)a({x:-14+k*4,y:7,z:-11.2,w:4,h:.4,d:7.6,cor:k%2?'#ff5a6e':'#ffffff'})},
  campo:function(a){a({x:-9,y:.03,z:12,w:12,h:.08,d:6.5,cor:'#3fae4c',oca:1});a({x:-14.6,y:1,z:10.6,w:.2,h:2,d:.2,cor:'#fff'});a({x:-14.6,y:1,z:13.4,w:.2,h:2,d:.2,cor:'#fff'});a({x:-14.6,y:2.1,z:12,w:.2,h:.2,d:3,cor:'#fff'});a({x:-9,y:.06,z:12,w:.15,h:.08,d:6.5,cor:'#fff',oca:1})},
  banc:function(a){for(var k=0;k<3;k++){a({x:-9,y:.3+k*.3,z:-9.5-k*1.4,w:9,h:.6+k*.6,d:1.4,cor:['#1d6ff2','#3da5ff','#8fd0ff'][k]})}},
  ecra:function(a){a({x:5,y:2,z:-13.6,w:.5,h:4,d:.5,cor:'#3a4468'});a({x:9,y:2,z:-13.6,w:.5,h:4,d:.5,cor:'#3a4468'});a({x:7,y:5.2,z:-13.6,w:7,h:3.6,d:.5,cor:'#16264d'})},
  robo:function(a){a({x:13.4,y:1,z:-1.8,w:1.1,h:1.2,d:.9,cor:'#c9d3e6'});a({x:13.4,y:2,z:-1.8,w:.9,h:.7,d:.8,cor:'#8f97c9'});a({x:13.4,y:2.05,z:-1.38,w:.6,h:.2,d:.1,cor:'#4df0ff',oca:1});a({x:13.4,y:.2,z:-1.8,w:1.3,h:.4,d:1.1,cor:'#23283b'})},
  taca:function(a){a({x:0,y:.4,z:7.5,w:2.4,h:.8,d:2.4,cor:'#fff'});a({x:0,y:1.3,z:7.5,w:.8,h:1,d:.8,cor:'#ffb703'});a({x:0,y:2.7,z:7.5,w:2,h:1.8,d:2,cor:'#ffcf24',topo:'#fff3b0'})}};
 function monta(id,festa){var l=[],a=function(b){l.push(b);if(!b.oca)w.solidos.push(b)},q=MQ[id];if(q){var x=q[0],g=id==='m4'?1.3:1;a({x:x,y:3.6*g,z:Z-2.1,w:2.4,h:7.2*g,d:1.6,cor:'#59658f'});a({x:x,y:6*g,z:Z-.4,w:2.6,h:2.2,d:3,cor:q[2],topo:'#fff'});a({x:x,y:4.6*g,z:Z,w:1,h:.7,d:1,cor:'#23283b'});tq[id]=Math.random()}
  if(PECA[id])PECA[id](a);if(l.length){var m=B.malha(l);w.g.add(m);if(festa){m.scale.y=.02;pop.push(m)}}if(festa){B.som('festa');var b=l[0]||{x:0,y:2,z:0};B.faisca(b.x,3,b.z,['#ffcf24','#3da5ff','#ff5a6e','#fff'],26,5)}
  if(id==='ecra'){var s=B.placa('⚽ Fábrica n.º '+(F.n+1),{e:6.4,cor:'#ffe45c'});s.position.set(7,5.2,-13);w.g.add(s)}}
 var pop=[];
 function botoes(){LOJA.forEach(function(p){var on=!tem(p[0])&&(!p[3]||tem(p[3]));if(on&&!bot[p[0]]){var g=new T.Group(),m=B.malha([{x:0,y:.1,z:0,w:1.9,h:.2,d:1.9,cor:'#5be37d'}]),s=B.placa(p[1],{e:3.3}),v=B.placa((p[2]?preco(p[2]):'Grátis')+' ⭐',{e:2.2,fundo:'#ffcf24',cor:'#16264d'});s.position.y=2.35;v.position.y=1.55;g.add(m,s,v);g.position.set(p[4],0,p[5]);w.g.add(g);bot[p[0]]={g:g,m:m,z:w.zona(p[4],0,p[5],1.7,1.5,1.7,function(){compra(p)})}}})}
 function compra(p){var c=preco(p[2]);if(tem(p[0]))return;if(F.e<c){B.som('bip');return B.msg('Faltam '+(c-Math.floor(F.e))+' ⭐. Recolhe no cofre ou resolve uma encomenda.')}F.e-=c;F.c.push(p[0]);var b=bot[p[0]];w.g.remove(b.g);w.zonas.splice(w.zonas.indexOf(b.z),1);delete bot[p[0]];monta(p[0],true);B.conta('maquinas');botoes();mostra();if(p[0]==='taca')fimF()}
 function fimF(){var n=F.n;F.e=0;F.c=[];F.n++;B.conta('fabricas');w.acabou=true;B.fim({t:'Fábrica completa!',l:[['Peças montadas',LOJA.length],['Fábricas que já construíste',n+1],['A próxima rende','× '+Math.pow(1.5,n+1).toFixed(2).replace('.',',')]],f:'Foste juntando, esperando e escolhendo o que comprar primeiro. Isso é planear. Na próxima, experimenta outra ordem e vê se é mais rápido.',m:40,outra:['fabrica']})}
 function recolhe(){if(cofre<1)return;var g=Math.floor(cofre);cofre-=g;F.e+=g;B.som('moeda');B.faisca(10.6,1,-1.6,['#ffcf24','#5be37d'],10,3);mostra();B.grava()}
 function mostra(){B.hud('⭐ '+Math.floor(F.e)+'   🏭 '+F.c.length+'/'+LOJA.length)}w.mostra=mostra;
 w.fecha();F.c.forEach(function(id){monta(id)});botoes();
 // bolas em cima do tapete (um só desenho)
 var NB=70,im=new T.InstancedMesh(new T.SphereGeometry(.34,12,9),new T.MeshLambertMaterial({color:0xffffff}),NB),ob=new T.Object3D();im.castShadow=true;im.frustumCulled=false;for(i=0;i<NB;i++){ob.position.set(0,-50,0);ob.updateMatrix();im.setMatrixAt(i,ob.matrix);im.setColorAt(i,new T.Color(1,1,1));bolas.push({v:0,i:i})}w.g.add(im);
 w.entra=function(){mostra();B.msg(F.c.length?'A tua fábrica esperou por ti. O que compras a seguir?':'Pisa o botão verde para montares a primeira máquina!',5)};
 w.passo=function(dt){if(w.acabou)return;for(var k in MQ)if(tem(k)){tq[k]=(tq[k]||0)+dt;if(tq[k]>1.2){tq[k]=0;var b=bolas.filter(function(b){return!b.v})[0];if(b){b.v=MQ[k][1];b.x=MQ[k][0];b.y=4;b.vy=0;b.c=k;im.setColorAt(b.i,B.cor(MQ[k][2]));im.instanceColor.needsUpdate=true}}}
  bolas.forEach(function(b){if(!b.v)return;if(b.y>1.26){b.vy-=20*dt;b.y=Math.max(1.26,b.y+b.vy*dt)}else{var a=b.x;b.x+=3.4*dt;if(tem('pinta')&&a<1&&b.x>=1){im.setColorAt(b.i,B.cor('#3da5ff'));im.instanceColor.needsUpdate=true}if(tem('ouro')&&a<5&&b.x>=5){im.setColorAt(b.i,B.cor('#ffcf24'));im.instanceColor.needsUpdate=true}}
   if(b.x>FIM){cofre+=b.v*mult();b.v=0;b.y=-50}ob.position.set(b.x,b.y,Z);ob.rotation.z=-b.x*2;ob.updateMatrix();im.setMatrixAt(b.i,ob.matrix)});im.instanceMatrix.needsUpdate=true;
  ri.forEach(function(r){r.position.x+=3.4*dt;if(r.position.x>8.8)r.position.x-=22.4});pop.forEach(function(m){m.scale.y=Math.min(1,m.scale.y+dt*2.6)});pop=pop.filter(function(m){return m.scale.y<1});
  if(tem('robo')&&cofre>=1&&(w.rt=(w.rt||0)+dt)>2){w.rt=0;recolhe()}
  if((w.pt=(w.pt||0)+dt)>.5){w.pt=0;muda(ps,Math.floor(cofre)+' ⭐',{fundo:'#19a974'});for(k in bot){var p=LOJA.filter(function(l){return l[0]===k})[0];bot[k].m.position.y=F.e>=preco(p[2])?.12:0}}
  if(!ENC)nova();else if(ENC.esp>0&&(ENC.esp-=dt)<=0)nova()};
 w.estado=function(){return{e:F.e,c:F.c.slice(),cofre:cofre,enc:ENC,bot:Object.keys(bot),n:F.n}};
 return w};
// ---------- Ilha dos Sustos ----------
var SUS={mare:['A maré está a subir!','Sobe ao ponto mais alto.'],bolas:['Chuva de bolas gigantes!','Foge das sombras redondas.'],lava:['O chão é lava!','Salta para cima de qualquer bloco.'],vento:['Ventania!','Anda contra o vento.'],rolo:['Bolões a rolar!','Salta ou desvia-te a tempo.'],gelo:['Tudo gelado!','Passos curtos: aqui escorrega.']};
M.sustos=function(){
 var w=B.Mundo({ceu:{cima:'#1c6fb5',baixo:'#bfeaf5'}}),H=13,cor=3,feitos=0,ev=null,te=0,esp=4.5,fila=[],bs=[],tocado={},t=0,dir=[1,0],LIM=8;w.nome='Ilha dos Sustos';w.spawn={x:0,y:3.6,z:0,a:0};w.fundo=-7;w.dist=11;
 w.solidos.push({x:0,y:-1.5,z:0,w:26,h:3,d:26});for(var i=0;i<13;i++)for(var j=0;j<13;j++)w.caixa({x:-12+i*2,y:-1.5,z:-12+j*2,w:2,h:3,d:2,cor:'#b98a52',topo:Math.max(Math.abs(i-6),Math.abs(j-6))>5?'#f0dca6':(i+j)%2?'#63c74d':'#58bb45',oca:1});
 [[10,1.2,'#c08a4e','#d9a566'],[7,2.4,'#a87641','#c9935a'],[4,3.6,'#8f6235','#ffd166']].forEach(function(q){w.caixa({x:0,y:q[1]/2,z:0,w:q[0],h:q[1],d:q[0],cor:q[2],topo:q[3]})});
 [[-9.5,-9.5],[9.5,-9.5],[-9.5,9.5],[9.5,9.5]].forEach(function(p,k){w.caixa({x:p[0],y:.6,z:p[1],w:3,h:1.2,d:3,cor:'#9aa3b5',topo:['#ff9ecb','#8fd0ff','#b8f2a0','#ffd166'][k]})});
 var mar=new T.Mesh(new T.PlaneGeometry(240,240),new T.MeshLambertMaterial({color:B.cor('#1fa3e0'),transparent:true,opacity:.82}));mar.rotation.x=-Math.PI/2;mar.position.y=-1.6;w.g.add(mar);
 var lava=luz(w,{x:0,y:0,z:0,w:26,h:.3,d:26,cor:'#ff5a1f',topo:'#ff7a1a'});lava.position.y=-.4;
 var gelo=luz(w,{x:0,y:0,z:0,w:26.05,h:.1,d:26.05,cor:'#c9f1ff'});gelo.position.y=-.2;
 var gb=new T.SphereGeometry(1.5,18,12),cg=new T.CircleGeometry(1.5,24);cg.rotateX(-Math.PI/2);var CB=['#ff5a6e','#ffcf24','#3da5ff','#8e44ec'];for(i=0;i<9;i++){var b={m:new T.Mesh(gb,B.mat(CB[i%4])),s:new T.Mesh(cg,new T.MeshBasicMaterial({color:0x16264d,transparent:true,opacity:.45,depthWrite:false})),v:0};b.m.castShadow=true;b.m.visible=b.s.visible=false;w.g.add(b.m,b.s);bs.push(b)}
 w.fecha();
 function alt(x,z){var a=Math.max(Math.abs(x),Math.abs(z));return a<2?3.6:a<3.5?2.4:a<5?1.2:0}
 function mostra(){B.hud((cor>0?'❤️❤️❤️'.slice(0,cor*2):'💤')+'   😱 '+feitos+'/'+LIM+(ev?'   ⏱ '+Math.max(0,Math.ceil(te)):''))}w.mostra=mostra;
 function limpa(){bs.forEach(function(b){b.v=0;b.m.visible=b.s.visible=false});w.gelo=false}
 function dano(f){var J=B.j;if(J.toque>0||w.acabou)return;J.toque=2;cor--;B.som('cair');B.faisca(J.x,J.y+1,J.z,['#ff5a6e','#fff'],18,4);mostra();if(cor<=0)return acaba();if(f)B.renasce();B.msg(B.um(['Foi um susto! Respira e volta a olhar em volta.','Já sabes como este funciona. Pensa no próximo passo.','Ainda tens '+cor+(cor>1?' corações':' coração')+'. O que podes fazer diferente?']))}
 function acaba(){w.acabou=true;limpa();var R=B.g.rec,ant=R.sustos;R.sustos=Math.max(ant||0,feitos);B.fim({t:cor>0?'A ilha acalmou!':'Que aventura!',l:[['Sustos enfrentados',feitos+' de '+LIM],['Corações que sobraram',Math.max(0,cor)],['O teu máximo até hoje',ant===undefined?'primeira vez':ant]],f:cor>0?'Leste os avisos e escolheste para onde ir antes de correr. Boa estratégia.':ant!==undefined&&feitos>ant?'Foste mais longe do que antes, porque já reconheces os avisos. Isso é treino.':'Cada susto tem um truque. Qual foi o mais difícil? Pensa num plano só para esse.',m:6+feitos*3,outra:['sustos']})}
 w.caiu=function(){dano(true);if(w.acabou||B.j.y<w.fundo)B.renasce()};
 w.entra=function(){mostra();B.msg('Lê o aviso e pensa depressa: para onde vais?',4)};
 w.passo=function(dt){var J=B.j;t+=dt;J.toque=(J.toque||0)-dt;w.relogio=t;if(w.acabou)return;
  if(!ev){esp-=dt;mar.position.y+=(-1.6-mar.position.y)*dt*1.5;lava.position.y+=(-.4-lava.position.y)*dt*4;gelo.position.y=-.2;
   if(esp<=0){if(!fila.length)fila=Object.keys(SUS).sort(function(){return Math.random()-.5});ev=fila.pop();te=15;tocado={};var a=Math.floor(Math.random()*4);dir=[[1,0],[-1,0],[0,1],[0,-1]][a];w.sn=0;B.grande(SUS[ev][0]);B.som('bip');B.msg(SUS[ev][1],3.5);if(ev==='gelo'){w.gelo=true;gelo.position.y=-.02}mostra()}return}
  te-=dt;var g=15-te,f=1+feitos*.07;if(Math.ceil(te)!==w.ht){w.ht=Math.ceil(te);mostra()}
  if(ev==='mare'){mar.position.y=Math.min(2.9,-1.6+Math.max(0,g-1.5)*.62*f);if(J.y<mar.position.y-.35)dano(true)}
  if(ev==='lava'){lava.position.y=g<3?-.4+Math.sin(g*14)*.02+(g>1.5?.27:0):Math.min(.25,-.13+(g-3)*.4);if(g>3.6&&J.y<.4&&J.chao)dano(true)}
  if(ev==='vento'||ev==='gelo'){var fo=ev==='vento'?(g<1.5?0:3.6+Math.sin(g*1.7)*1.6)*Math.min(1.35,f):0;if(ev==='vento'&&g>8&&!tocado.v){tocado.v=1;dir=[-dir[0],-dir[1]];B.msg('O vento virou!')}J.ex+=(dir[0]*fo-J.ex)*.1;J.ez+=(dir[1]*fo-J.ez)*.1;if(Math.random()<.5)B.faisca(B.rnd(-12,12)-dir[0]*6,B.rnd(.5,5),B.rnd(-12,12)-dir[1]*6,['#fff'],1,1)}
  if((ev==='bolas'||ev==='gelo')&&te>2&&(w.sn-=dt)<=0){w.sn=(ev==='gelo'?1.7:.75)/f;b=bs.filter(function(b){return!b.v})[0];if(b){var pe=Math.random()<.45;b.x=B.lim(pe?J.x+B.rnd(-1.5,1.5):B.rnd(-11,11),-11.5,11.5);b.z=B.lim(pe?J.z+B.rnd(-1.5,1.5):B.rnd(-11,11),-11.5,11.5);b.c=alt(b.x,b.z);b.y=b.c+19;b.v=1;b.t=0;b.m.visible=b.s.visible=true;b.s.position.set(b.x,b.c+.06,b.z)}}
  if(ev==='rolo'&&te>3&&(w.sn-=dt)<=0){w.sn=1.5/f;b=bs.filter(function(b){return!b.v})[0];if(b){var l=B.rnd(-11,11);if(Math.random()<.5)l=B.lim(dir[0]?J.z:J.x,-11,11);b.v=2;b.t=0;b.x=dir[0]?-dir[0]*13:l;b.z=dir[1]?-dir[1]*13:l;b.y=1.5;b.m.visible=true}}
  bs.forEach(function(b){if(!b.v)return;b.t+=dt;if(b.v===1){b.y-=12.5*f*dt;b.s.material.opacity=.2+.5*Math.min(1,b.t);if(b.y<b.c+1.5){B.faisca(b.x,b.c+.4,b.z,['#fff','#e8d9b8'],8,4);B.som('chuto');b.v=0;b.m.visible=b.s.visible=false}}
   else{b.x+=dir[0]*7*f*dt;b.z+=dir[1]*7*f*dt;var y=alt(b.x,b.z)+1.5;b.y+=B.lim(y-b.y,-9*dt,14*dt);b.m.rotation.set(b.t*5*dir[1],0,-b.t*5*dir[0]);if(Math.abs(b.x)>14||Math.abs(b.z)>14){b.v=0;b.m.visible=false}}
   b.m.position.set(b.x,b.y,b.z);var dx=J.x-b.x,dy=J.y+.9-b.y,dz=J.z-b.z;if(b.v&&dx*dx+dy*dy*.7+dz*dz<3){if(!(J.toque>0)){J.ex=dx*5;J.ez=dz*5;J.vy=7;J.chao=null}dano(false)}});
  if(w.acabou)return;
  if(te<=0){limpa();ev=null;feitos++;esp=4;B.conta('sustos');B.som('bandeira');mostra();if(feitos>=LIM)acaba();else B.msg(B.um(['Passou! Prepara-te, já vem outro.','Aguentaste firme. Escolhe um bom sítio para esperar.','Mais um enfrentado com calma.']))}};
 w.estado=function(){return{ev:ev,te:te,cor:cor,feitos:feitos,dir:dir,bs:bs,mar:mar.position.y,acabou:w.acabou}};
 return w};
})();
