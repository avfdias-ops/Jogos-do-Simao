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
 var F=B.g.fab||(B.g.fab={e:0,c:[],n:0}),X=F.x||(F.x={motor:0,andar:0,terreno:0}),w=B.Mundo({ceu:{cima:'#3aa0f0',baixo:'#ffe9c9'}}),Z=-5,FIM=8.6,bolas=[],cofre=0,bot={},MQ={m1:[-9,1,'#ffffff'],m2:[-5.5,3,'#ff9f1c'],m3:[-2,8,'#e4572e'],m4:[-12.3,20,'#8e44ec']},tq={},pecas=0;
 w.nome='Fábrica de Bolas';w.spawn={x:0,y:0,z:12,a:0};w.dist=11;function tem(i){return F.c.indexOf(i)>=0}function mult(){return(tem('pinta')?2:1)*(tem('ouro')?2:1)*Math.pow(1.5,F.n)*Math.pow(1.25,X.motor)*Math.pow(1.15,X.andar)}function preco(p){return Math.round(p*Math.pow(1.6,F.n)/5)*5}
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
 function responde(i){if(!ENC||ENC.esp>0)return;if(ENC.o[i]===ENC.r){var g=Math.max(15,Math.round(ritmo()*12));F.e+=g;B.conta('encomendas');B.som('festa');B.faisca(alvos[i].position.x,1.5,ez,['#ffcf24','#fff','#5be37d'],20,4);B.msg('Encomenda pronta, conta bem pensada: +'+B.num(g)+' ⭐');ENC.esp=9;muda(pe,'Obrigado! Já vem outra...');mostra()}else{B.som('bip');B.msg('Ainda não. Uma pista: '+ENC.p+'.',6)}}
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
  if(id==='ecra'){var s=B.placa('⚽ Fábrica de Bolas'+(F.n?' × '+(F.n+1):''),{e:6.4,cor:'#ffe45c'});s.position.set(7,5.2,-13);w.g.add(s)}}
 var pop=[];
 function botoes(){LOJA.forEach(function(p){var on=!tem(p[0])&&(!p[3]||tem(p[3]));if(on&&!bot[p[0]]){var g=new T.Group(),m=B.malha([{x:0,y:.1,z:0,w:1.9,h:.2,d:1.9,cor:'#5be37d'}]),s=B.placa(p[1],{e:3.3}),v=B.placa((p[2]?B.num(preco(p[2])):'Grátis')+' ⭐',{e:2.2,fundo:'#ffcf24',cor:'#16264d'});s.position.y=2.35;v.position.y=1.55;g.add(m,s,v);g.position.set(p[4],0,p[5]);w.g.add(g);bot[p[0]]={g:g,m:m,z:w.zona(p[4],0,p[5],1.7,1.5,1.7,function(){compra(p)})}}})}
 function compra(p){var c=preco(p[2]);if(tem(p[0]))return;if(F.e<c){B.som('bip');return B.msg('Faltam '+B.num(c-Math.floor(F.e))+' ⭐. Recolhe no cofre ou resolve uma encomenda.')}F.e-=c;F.c.push(p[0]);var b=bot[p[0]];w.g.remove(b.g);w.zonas.splice(w.zonas.indexOf(b.z),1);delete bot[p[0]];monta(p[0],true);B.conta('maquinas');botoes();mostra();if(p[0]==='taca')fimF()}
 // depois da taça a fábrica cresce sem fim: cada melhoria custa mais e rende mais
 var INF={motor:['Motor',5000,1.5,-9,1.5],andar:['Andar',8000,1.6,-5,1.5],terreno:['Terreno',12000,1.7,2,1.5],ilha:['Ilha dos Sustos',20000,2,5.5,1.5]},ib={},tc=0,ta=0;
 function nivel(k){return k==='ilha'?B.ilhaS().x:X[k]}function custo(k){return Math.round(INF[k][1]*Math.pow(INF[k][2],nivel(k))*Math.pow(1.6,F.n)/100)*100}
 function infinito(){if(!tem('taca'))return;for(var k in INF)(function(k){if(ib[k])return;var q=INF[k],g=new T.Group(),m=B.malha([{x:0,y:.1,z:0,w:2.1,h:.2,d:2.1,cor:'#ffcf24'}]),s=B.placa(' ',{e:3.6}),v=B.placa(' ',{e:2.6,fundo:'#ffcf24',cor:'#16264d'});s.position.y=2.45;v.position.y=1.6;g.add(m,s,v);g.position.set(q[3],0,q[4]);w.g.add(g);ib[k]={s:s,v:v};w.zona(q[3],0,q[4],1.9,1.5,1.9,function(){melhora(k)}).sempre=1;rotulo(k)})(k)}
 function rotulo(k){muda(ib[k].s,INF[k][0]+' → '+(nivel(k)+1));muda(ib[k].v,B.num(custo(k))+' ⭐',{fundo:'#ffcf24',cor:'#16264d'})}
 function melhora(k){var a=Date.now();if(a-tc<650)return;var c=custo(k);if(F.e<c){if(a-ta>4000){ta=a;B.som('bip');B.msg('Faltam '+B.num(c-F.e)+' ⭐. A fábrica trabalha mesmo quando não estás cá.')}return}tc=a;F.e-=c;if(k==='ilha')B.ilhaS().x++;else X[k]++;B.conta('melhorias');rotulo(k);mostra();
  if(k==='andar'){andar(X.andar,true);B.msg('Mais um andar na torre! Tudo rende mais 15%.')}else if(k==='terreno'){terreno(X.terreno,true);B.msg('O teu terreno cresceu. Vai explorar o que apareceu!',4)}else{B.som('festa');B.faisca(INF[k][3],2,INF[k][4],['#ffcf24','#fff'],16,4);B.msg(k==='motor'?'Motores afinados: as bolas valem mais 25%.':'A Ilha dos Sustos ficou maior. Da próxima vez que lá fores, vais ver.',4)}}
 // torre de andares, com elevador que sobe sempre até ao cimo
 var CA=['#ff9ecb','#ffd166','#8fd0ff','#b8f2a0','#c9a7ff','#ffb27a'],el=null,tp=null;
 function junta(l,festa){l.forEach(function(b){if(!b.oca)w.solidos.push(b)});var m=B.malha(l);w.g.add(m);if(festa){B.som('festa');B.faisca(l[0].x,l[0].y+2,l[0].z,['#ffcf24','#3da5ff','#ff5a6e','#fff'],26,5)}return m}
 function andar(n,festa){var y=(n-1)*2.6,x=25,z=5,c=CA[n%6];if(n===1)junta([{x:24,y:-1.5,z:8,w:16,h:3,d:16,cor:'#7b6a8e',topo:'#c9d0e0'}]);junta([{x:x,y:y+1.2,z:z,w:4.4,h:2.4,d:4.4,cor:c},{x:x,y:y+2.5,z:z,w:4.9,h:.2,d:4.9,cor:'#ffffff'},{x:x,y:y+1.3,z:z+2.23,w:2.6,h:1,d:.06,cor:'#fff3b0',oca:1},{x:x-2.23,y:y+1.3,z:z,w:.06,h:1,d:2.6,cor:'#fff3b0',oca:1}],festa);
  if(!tp){tp=B.placa(' ',{e:4,fundo:'#e056a0'});w.g.add(tp);el=w.plat(x,.35,z+3.6,2.4,2.2,'#ffcf24',{dyn:1,h:.3});el.f=0}tp.position.set(x,n*2.6+2.6,z);muda(tp,n+(n>1?' andares':' andar'),{fundo:'#e056a0'})}
 // terrenos em espiral à volta da fábrica
 function lugar(n){var r=1,q=0,c=[];for(;;r++){c=[];for(var i=-1-r;i<=r;i++)for(var j=-1-r;j<=r;j++)if(i===-1-r||i===r||j===-1-r||j===r)if(i!==1||j!==0)c.push([i*16+8,j*16+8]);if(q+c.length>=n)break;q+=c.length}c.sort(function(a,b){return Math.abs(Math.atan2(a[0],a[1]))-Math.abs(Math.atan2(b[0],b[1]))||a[0]-b[0]});return c[n-1-q]}
 var TT=['parque','campo','aldeia','lago','castelo','pomar'];
 function terreno(n,festa){var p=lugar(n),X0=p[0],Z0=p[1],k=TT[(n-1)%6],l=[{x:X0,y:-1.5,z:Z0,w:16,h:3,d:16,cor:'#9a6a3e',topo:k==='castelo'?'#cfd6e4':k==='campo'?'#3fae4c':'#74c95f'}],r=B.semente(n*97+5),a=function(x,y,z,w,h,d,c,o){l.push({x:X0+x,y:y,z:Z0+z,w:w,h:h,d:d,cor:c,oca:o?1:0})},v=function(x,z,c){a(x,1,z,.7,2,.7,'#8a5a33');a(x,2.7,z,2.6,1.5,2.6,c,1);a(x,3.9,z,1.5,1,1.5,c,1)};
  if(k==='parque'){for(var i=0;i<5;i++)v(-6+r()*12,-6+r()*12,['#3fae49','#ff9ecb','#ffc14d'][i%3]);a(0,.4,0,3,.8,3,'#cfd6e4')}
  if(k==='pomar')for(i=0;i<9;i++)v(-5+(i%3)*5,-5+Math.floor(i/3)*5,i%2?'#e4572e':'#ffb703');
  if(k==='campo'){a(0,.03,0,.2,.06,14,'#fff',1);[-7,7].forEach(function(x){a(x,1.2,-2.4,.2,2.4,.2,'#fff');a(x,1.2,2.4,.2,2.4,.2,'#fff');a(x,2.5,0,.2,.2,5,'#fff')});a(0,.5,-7,10,1,1.4,'#3da5ff')}
  if(k==='aldeia')[[-4,-4],[4,-3],[-3,4]].forEach(function(q,i){a(q[0],1.3,q[1],4,2.6,4,CA[(n+i)%6]);a(q[0],2.9,q[1],4.8,.6,4.8,'#c94f4f');a(q[0],3.5,q[1],3,.6,3,'#c94f4f')});
  if(k==='lago'){a(0,.04,0,10,.08,10,'#3db7ff',1);for(i=0;i<5;i++)a(-4+i*2,.3,Math.sin(i)*2,1.3,.6,1.3,'#9aa3b5');v(-6,-6,'#3fae49');v(6,6,'#3fae49')}
  if(k==='castelo'){[[-5,-5],[5,-5],[-5,5],[5,5]].forEach(function(q){a(q[0],2.5,q[1],2.4,5,2.4,'#aab4c8');a(q[0],5.4,q[1],1.6,.8,1.6,'#e63946')});a(0,1.5,-5,8,3,1,'#bcc5d8');a(-5,1.5,0,1,3,8,'#bcc5d8');a(5,1.5,0,1,3,8,'#bcc5d8')}
  junta(l,festa);if(festa)for(i=0;i<4;i++)w.moeda(X0-5+i*3.3,0,Z0+7)}
 function fimF(){B.conta('fabricas');B.moedas(40);infinito();B.grande('🏆');B.msg('A fábrica está montada, peça a peça, com o teu plano. Agora cresce sem fim: motores, andares e terrenos!',8)}
 function recolhe(){if(cofre<1)return;var g=Math.floor(cofre);cofre-=g;F.e+=g;B.som('moeda');B.faisca(10.6,1,-1.6,['#ffcf24','#5be37d'],10,3);mostra();B.grava()}
 function mostra(){B.hud('⭐ '+B.num(F.e)+(tem('taca')?'   ⚙️ +'+B.num(ritmo())+'/s':'   🏭 '+F.c.length+'/'+LOJA.length))}w.mostra=mostra;
 w.fecha();F.c.forEach(function(id){monta(id)});botoes();for(i=1;i<=X.andar;i++)andar(i);for(i=1;i<=X.terreno;i++)terreno(i);infinito();
 // trabalha também quando o jogo está fechado, a um quarto da velocidade
 var fora=F.t?Math.max(0,(Date.now()-F.t)/1000):0,ganho=fora>30?Math.floor(ritmo()*fora*.25):0;F.t=Date.now();F.e+=ganho;
 // bolas em cima do tapete (um só desenho)
 var NB=70,im=new T.InstancedMesh(new T.SphereGeometry(.34,12,9),new T.MeshLambertMaterial({color:0xffffff}),NB),ob=new T.Object3D();im.castShadow=true;im.frustumCulled=false;for(i=0;i<NB;i++){ob.position.set(0,-50,0);ob.updateMatrix();im.setMatrixAt(i,ob.matrix);im.setColorAt(i,new T.Color(1,1,1));bolas.push({v:0,i:i})}w.g.add(im);
 w.entra=function(){mostra();B.msg(ganho>0?'Enquanto estiveste fora, a fábrica juntou '+B.num(ganho)+' ⭐!':F.c.length?'A tua fábrica esperou por ti. O que compras a seguir?':'Pisa o botão verde para montares a primeira máquina!',5)};
 w.passo=function(dt){if(w.acabou)return;for(var k in MQ)if(tem(k)){tq[k]=(tq[k]||0)+dt;if(tq[k]>1.2){tq[k]=0;var b=bolas.filter(function(b){return!b.v})[0];if(b){b.v=MQ[k][1];b.x=MQ[k][0];b.y=4;b.vy=0;b.c=k;im.setColorAt(b.i,B.cor(MQ[k][2]));im.instanceColor.needsUpdate=true}}}
  bolas.forEach(function(b){if(!b.v)return;if(b.y>1.26){b.vy-=20*dt;b.y=Math.max(1.26,b.y+b.vy*dt)}else{var a=b.x;b.x+=3.4*dt;if(tem('pinta')&&a<1&&b.x>=1){im.setColorAt(b.i,B.cor('#3da5ff'));im.instanceColor.needsUpdate=true}if(tem('ouro')&&a<5&&b.x>=5){im.setColorAt(b.i,B.cor('#ffcf24'));im.instanceColor.needsUpdate=true}}
   if(b.x>FIM){cofre+=b.v*mult();b.v=0;b.y=-50}ob.position.set(b.x,b.y,Z);ob.rotation.z=-b.x*2;ob.updateMatrix();im.setMatrixAt(b.i,ob.matrix)});im.instanceMatrix.needsUpdate=true;
  ri.forEach(function(r){r.position.x+=3.4*dt;if(r.position.x>8.8)r.position.x-=22.4});pop.forEach(function(m){m.scale.y=Math.min(1,m.scale.y+dt*2.6)});pop=pop.filter(function(m){return m.scale.y<1});
  if(tem('robo')&&cofre>=1&&(w.rt=(w.rt||0)+dt)>2){w.rt=0;recolhe()}
  if((w.pt=(w.pt||0)+dt)>.5){w.pt=0;F.t=Date.now();if((w.gt=(w.gt||0)+1)%12===0)B.grava();muda(ps,B.num(cofre)+' ⭐',{fundo:'#19a974'});for(k in bot){var p=LOJA.filter(function(l){return l[0]===k})[0];bot[k].m.position.y=F.e>=preco(p[2])?.12:0}}
  if(el){var ht=X.andar*2.6,pp=(1-Math.cos((el.f+=dt*Math.min(.9,7/Math.max(ht,3)))))/2,y=.2+pp*ht;el.dy=y-el.y;el.y=y;el.m.position.y=y}
  if(!ENC)nova();else if(ENC.esp>0&&(ENC.esp-=dt)<=0)nova()};
 w.oferta=function(m){var g=Math.max(50,Math.round(ritmo()*60*m));F.e+=g;mostra();return g};
 w.estado=function(){return{x:X,ritmo:ritmo(),e:F.e,c:F.c.slice(),cofre:cofre,enc:ENC,bot:Object.keys(bot),n:F.n}};
 return w};
// ---------- Ilha dos Sustos ----------
// a ilha cresce com os sustos enfrentados (total) e com o que se compra na fábrica (x)
B.ilhaS=function(){return B.g.isl||(B.g.isl={t:0,x:0})};B.nivelIlha=function(){var i=B.ilhaS();return Math.floor(Math.sqrt(i.t/2))+i.x};
var SUS={nevoa:['Nevoeiro!','Vêm bolões escondidos. Olha para todos os lados.'],mare:['A maré está a subir!','Sobe ao ponto mais alto.'],bolas:['Chuva de bolas gigantes!','Foge das sombras redondas.'],lava:['O chão é lava!','Salta para cima de qualquer bloco.'],vento:['Ventania!','Anda contra o vento.'],rolo:['Bolões a rolar!','Salta ou desvia-te a tempo.'],gelo:['Tudo gelado!','Passos curtos: aqui escorrega.']};
M.sustos=function(){
 var w=B.Mundo({ceu:{cima:'#1c6fb5',baixo:'#bfeaf5'}}),NI=B.nivelIlha(),S=13+Math.min(9,NI),cor=3,feitos=0,ev=null,te=0,esp=4.5,fila=[],bs=[],tocado={},t=0,dir=[1,0];w.nome='Ilha dos Sustos';w.spawn={x:0,y:3.6,z:0,a:0};w.fundo=-7;w.dist=11;
 w.solidos.push({x:0,y:-1.5,z:0,w:2*S,h:3,d:2*S});for(var i=0;i<S;i++)for(var j=0;j<S;j++)w.caixa({x:-S+1+i*2,y:-1.5,z:-S+1+j*2,w:2,h:3,d:2,cor:'#b98a52',topo:Math.max(Math.abs(i*2+1-S),Math.abs(j*2+1-S))>S-3?'#f0dca6':(i+j)%2?'#63c74d':'#58bb45',oca:1});
 [[10,1.2,'#c08a4e','#d9a566'],[7,2.4,'#a87641','#c9935a'],[4,3.6,'#8f6235','#ffd166']].forEach(function(q){w.caixa({x:0,y:q[1]/2,z:0,w:q[0],h:q[1],d:q[0],cor:q[2],topo:q[3]})});
 [[3.5-S,3.5-S],[S-3.5,3.5-S],[3.5-S,S-3.5],[S-3.5,S-3.5]].forEach(function(p,k){w.caixa({x:p[0],y:.6,z:p[1],w:3,h:1.2,d:3,cor:'#9aa3b5',topo:['#ff9ecb','#8fd0ff','#b8f2a0','#ffd166'][k]})});
 // o que a ilha ganha a cada nível: palmeiras, cabanas, barco e um farol sempre mais alto
 var rs=B.semente(31);for(i=0;i<Math.min(NI,22);i++){var an=i*2.4+.5,ra=S-1.6-(i%2)*2.6,px=B.lim(Math.cos(an)*ra*1.2,1.2-S,S-1.2),pz=B.lim(Math.sin(an)*ra*1.2,1.2-S,S-1.2);if(Math.abs(Math.abs(px)-S+3.5)<2.4&&Math.abs(Math.abs(pz)-S+3.5)<2.4)continue;w.caixa({x:px,y:1.4,z:pz,w:.5,h:2.8,d:.5,cor:'#a8763e'});w.caixa({x:px,y:3,z:pz,w:3,h:.35,d:.8,cor:'#3fae49',oca:1});w.caixa({x:px,y:3.05,z:pz,w:.8,h:.35,d:3,cor:'#55c659',oca:1})}
 if(NI>0){var fz=-S-7;w.caixa({x:0,y:-1.4,z:fz,w:9,h:3,d:8,cor:'#8f97a8',topo:'#b8c0d0'});w.caixa({x:0,y:-.2,z:-S-1.6,w:2.4,h:.4,d:3.4,cor:'#b9793f'});for(i=0;i<NI;i++)w.caixa({x:0,y:1.3+i*2.4,z:fz,w:Math.max(2.2,3.6-i*.05),h:2.4,d:Math.max(2.2,3.6-i*.05),cor:i%2?'#ffffff':'#e63946'});var fl=luz(w,{x:0,y:0,z:0,w:2.6,h:1.4,d:2.6,cor:'#ffe45c'});fl.position.set(0,.8+NI*2.4,fz);w.caixa({x:0,y:1.8+NI*2.4,z:fz,w:3.4,h:.5,d:3.4,cor:'#16264d'});var pn=B.placa('Ilha nível '+NI,{e:6,fundo:'#2aa7c9'});pn.position.set(0,Math.min(9,4+NI*2.4),fz+3);w.g.add(pn)}
 if(NI>2)[[S-4,0],[4-S,0]].forEach(function(p){w.caixa({x:p[0],y:1.2,z:p[1],w:3.4,h:2.4,d:3.4,cor:'#d9a566'});w.caixa({x:p[0],y:2.65,z:p[1],w:4.4,h:.5,d:4.4,cor:'#8a5a33'})});
 if(NI>4){w.caixa({x:S+7,y:-1,z:6,w:4,h:1.2,d:9,cor:'#8a5a33'});w.caixa({x:S+7,y:2.6,z:6,w:.3,h:6,d:.3,cor:'#6b4226'});w.caixa({x:S+7,y:3.4,z:6,w:.15,h:3.4,d:4.4,cor:'#ffffff',oca:1})}
 var mar=new T.Mesh(new T.PlaneGeometry(240,240),new T.MeshLambertMaterial({color:B.cor('#1fa3e0'),transparent:true,opacity:.82}));mar.rotation.x=-Math.PI/2;mar.position.y=-1.6;w.g.add(mar);
 var lava=luz(w,{x:0,y:0,z:0,w:2*S,h:.3,d:2*S,cor:'#ff5a1f',topo:'#ff7a1a'});lava.position.y=-.4;
 var gelo=luz(w,{x:0,y:0,z:0,w:2*S+.05,h:.1,d:2*S+.05,cor:'#c9f1ff'});gelo.position.y=-.2;
 var gb=new T.SphereGeometry(1.5,18,12),cg=new T.CircleGeometry(1.5,24);cg.rotateX(-Math.PI/2);var CB=['#ff5a6e','#ffcf24','#3da5ff','#8e44ec'];for(i=0;i<14;i++){var b={m:new T.Mesh(gb,B.mat(CB[i%4])),s:new T.Mesh(cg,new T.MeshBasicMaterial({color:0x16264d,transparent:true,opacity:.45,depthWrite:false})),v:0};b.m.castShadow=true;b.m.visible=b.s.visible=false;w.g.add(b.m,b.s);bs.push(b)}
 w.fecha();
 function alt(x,z){var a=Math.max(Math.abs(x),Math.abs(z));return a<2?3.6:a<3.5?2.4:a<5?1.2:0}
 function mostra(){B.hud((cor>0?'❤️❤️❤️'.slice(0,cor*2):'💤')+'   😱 '+feitos+(ev?'   ⏱ '+Math.max(0,Math.ceil(te)):''))}w.mostra=mostra;
 function limpa(){bs.forEach(function(b){b.v=0;b.m.visible=b.s.visible=false});w.gelo=false;w.nevoa.near=55;w.nevoa.far=170}
 function dano(f){var J=B.j;if(J.toque>0||w.acabou)return;J.toque=2;cor--;B.som('cair');B.faisca(J.x,J.y+1,J.z,['#ff5a6e','#fff'],18,4);mostra();if(cor<=0)return acaba();if(f)B.renasce();B.msg(B.um(['Foi um susto! Respira e volta a olhar em volta.','Já sabes como este funciona. Pensa no próximo passo.','Ainda tens '+cor+(cor>1?' corações':' coração')+'. O que podes fazer diferente?']))}
 function acaba(){w.acabou=true;limpa();var R=B.g.rec,ant=R.sustos;R.sustos=Math.max(ant||0,feitos);var nv=B.nivelIlha(),fa=2*Math.pow(nv-B.ilhaS().x+1,2)-B.ilhaS().t;B.fim({t:nv>NI?'A tua ilha cresceu!':'Que aventura!',l:[['Sustos enfrentados',feitos],['Nível da tua ilha',nv],['Para o próximo nível','faltam '+fa],['O teu máximo até hoje',ant===undefined?'primeira vez':ant]],f:nv>NI?'A ilha cresce com cada susto que enfrentas, corra bem ou mal. Vai ver o que apareceu de novo.':ant!==undefined&&feitos>ant?'Foste mais longe do que antes, porque já reconheces os avisos. Isso é treino.':'Cada susto tem um truque. Qual foi o mais difícil? Pensa num plano só para esse.',m:6,outra:['sustos']})}
 w.caiu=function(){dano(true);if(w.acabou||B.j.y<w.fundo)B.renasce()};
 w.entra=function(){mostra();B.msg('Lê o aviso e pensa depressa: para onde vais?',4)};
 w.passo=function(dt){var J=B.j;t+=dt;J.toque=(J.toque||0)-dt;w.relogio=t;if(w.acabou)return;
  if(!ev){esp-=dt;mar.position.y+=(-1.6-mar.position.y)*dt*1.5;lava.position.y+=(-.4-lava.position.y)*dt*4;gelo.position.y=-.2;
   if(esp<=0){if(!fila.length)fila=Object.keys(SUS).filter(function(k){return k!=='nevoa'||NI>1||feitos>5}).sort(function(){return Math.random()-.5});ev=fila.pop();te=15;tocado={};var a=Math.floor(Math.random()*4);dir=[[1,0],[-1,0],[0,1],[0,-1]][a];w.sn=0;B.grande(SUS[ev][0]);B.som('bip');B.msg(SUS[ev][1],3.5);if(ev==='gelo'){w.gelo=true;gelo.position.y=-.02}mostra()}return}
  te-=dt;var g=15-te,f=Math.min(3,1+feitos*.07);if(Math.ceil(te)!==w.ht){w.ht=Math.ceil(te);mostra()}
  if(ev==='nevoa'){w.nevoa.near=Math.max(3,55-g*30);w.nevoa.far=Math.max(15,170-g*80)}
  if(ev==='mare'){mar.position.y=Math.min(2.9,-1.6+Math.max(0,g-1.5)*.62*f);if(J.y<mar.position.y-.35)dano(true)}
  if(ev==='lava'){lava.position.y=g<3?-.4+Math.sin(g*14)*.02+(g>1.5?.27:0):Math.min(.25,-.13+(g-3)*.4);if(g>3.6&&J.y<.4&&J.chao)dano(true)}
  if(ev==='vento'||ev==='gelo'){var fo=ev==='vento'?(g<1.5?0:3.6+Math.sin(g*1.7)*1.6)*Math.min(1.35,f):0;if(ev==='vento'&&g>8&&!tocado.v){tocado.v=1;dir=[-dir[0],-dir[1]];B.msg('O vento virou!')}J.ex+=(dir[0]*fo-J.ex)*.1;J.ez+=(dir[1]*fo-J.ez)*.1;if(Math.random()<.5)B.faisca(B.rnd(-S,S)-dir[0]*6,B.rnd(.5,5),B.rnd(-S,S)-dir[1]*6,['#fff'],1,1)}
  if((ev==='bolas'||ev==='gelo')&&te>2&&(w.sn-=dt)<=0){w.sn=(ev==='gelo'?1.7:.75)/f;b=bs.filter(function(b){return!b.v})[0];if(b){var pe=Math.random()<.45;b.x=B.lim(pe?J.x+B.rnd(-1.5,1.5):B.rnd(2-S,S-2),1.5-S,S-1.5);b.z=B.lim(pe?J.z+B.rnd(-1.5,1.5):B.rnd(2-S,S-2),1.5-S,S-1.5);b.c=alt(b.x,b.z);b.y=b.c+19;b.v=1;b.t=0;b.m.visible=b.s.visible=true;b.s.position.set(b.x,b.c+.06,b.z)}}
  if((ev==='rolo'||ev==='nevoa')&&te>3&&(w.sn-=dt)<=0){w.sn=(ev==='nevoa'?1.9:1.5)*13/S/f;b=bs.filter(function(b){return!b.v})[0];if(b){var l=B.rnd(2-S,S-2);if(Math.random()<.5)l=B.lim(dir[0]?J.z:J.x,2-S,S-2);b.v=2;b.t=0;b.x=dir[0]?-dir[0]*S:l;b.z=dir[1]?-dir[1]*S:l;b.y=1.5;b.m.visible=true}}
  bs.forEach(function(b){if(!b.v)return;b.t+=dt;if(b.v===1){b.y-=12.5*f*dt;b.s.material.opacity=.2+.5*Math.min(1,b.t);if(b.y<b.c+1.5){B.faisca(b.x,b.c+.4,b.z,['#fff','#e8d9b8'],8,4);B.som('chuto');b.v=0;b.m.visible=b.s.visible=false}}
   else{b.x+=dir[0]*7*f*dt;b.z+=dir[1]*7*f*dt;var y=alt(b.x,b.z)+1.5;b.y+=B.lim(y-b.y,-9*dt,14*dt);b.m.rotation.set(b.t*5*dir[1],0,-b.t*5*dir[0]);if(Math.abs(b.x)>S+1||Math.abs(b.z)>S+1){b.v=0;b.m.visible=false}}
   b.m.position.set(b.x,b.y,b.z);var dx=J.x-b.x,dy=J.y+.9-b.y,dz=J.z-b.z;if(b.v&&dx*dx+dy*dy*.7+dz*dz<3){if(!(J.toque>0)){J.ex=dx*5;J.ez=dz*5;J.vy=7;J.chao=null}dano(false)}});
  if(w.acabou)return;
  if(te<=0){limpa();ev=null;feitos++;esp=4;B.ilhaS().t++;B.moedas(3);B.conta('sustos');B.som('bandeira');if(feitos%5===0&&cor<3){cor++;mostra();return B.msg('Cinco sustos seguidos sem desistir: recuperaste um coração.',4)}mostra();B.msg(B.um(['Passou! Prepara-te, já vem outro.','Aguentaste firme. Escolhe um bom sítio para esperar.','Mais um enfrentado com calma.']))}};
 w.estado=function(){return{ev:ev,S:S,NI:NI,te:te,cor:cor,feitos:feitos,dir:dir,bs:bs,mar:mar.position.y,acabou:w.acabou}};
 return w};
})();
