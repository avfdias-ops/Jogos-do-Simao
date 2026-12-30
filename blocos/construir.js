// Planeta Bloco · A Minha Ilha: construir com blocos, com gravação automática no tablet
(function(){
'use strict';
var T=B.T,N=28,ALT=16,MAX=3500;
// acrescentar uma linha = bloco novo (só no fim, para não estragar ilhas gravadas)
var BL=B.BLOCOS=[['Relva','#8a5f38',{topo:'#63c74d'}],['Pedra','#9aa3b5'],['Madeira','#b9793f'],['Tijolo','#c65b45'],['Areia','#ecd7a4'],['Neve','#f5f9ff'],['Vidro','#9fe3ff',{vidro:1}],['Luz','#ffe680',{luz:1}],['Vermelho','#e63946'],['Laranja','#ff8c1a'],['Amarelo','#ffd23f'],['Verde','#19a974'],['Azul','#1d6ff2'],['Roxo','#8e44ec'],['Rosa','#ff6fb0'],['Preto','#2a2f45'],['Folhas','#3fae49'],['Mola','#ff3d8b',{mola:1}]];
var ID=['Constrói um estádio com bancadas e duas balizas.','Faz uma casa com janelas de vidro e luz lá dentro.','Inventa um percurso de saltos com molas.','Desenha a primeira letra do teu nome, bem grande.','Constrói uma ponte que passe por cima de um rio azul.','Faz um castelo com quatro torres iguais. Quantos blocos leva cada uma?','Cria um pódio com três alturas: 1, 2 e 3 blocos.','Constrói um foguetão com 10 blocos de altura.','Faz um jardim em que metade das flores são amarelas.','Constrói uma escada em caracol à volta de uma torre.'];
function ch(x,y,z){return x+','+y+','+z}
B.MUNDOS.ilha=function(arg){var visita=typeof arg==='number';
 var w=B.Mundo({ceu:{cima:'#1f9bd8',baixo:'#d8f7ff'}}),h=N/2,V={},lista=[],m1=null,m2=null,m3=null,desf=[],modo='por',sel=1;w.nome=visita?'Ilha de um colega':'A Minha Ilha';w.spawn={x:0,y:0,z:11,a:0};w.ilha=true;
 var base={x:0,y:-1.5,z:0,w:N,h:3,d:N};for(var i=0;i<7;i++)for(var j=0;j<7;j++)w.caixa({x:-h+2+i*4,y:-1.5,z:-h+2+j*4,w:4,h:3,d:4,cor:'#9a6a3e',topo:(i+j)%2?'#7fd36a':'#74c95f',oca:1});
 w.caixa({x:0,y:-4.6,z:0,w:20,h:3.2,d:20,cor:'#86583a',oca:1});w.caixa({x:0,y:-7.6,z:0,w:11,h:3,d:11,cor:'#6b6f7d',oca:1});w.solidos.push(base);w.fecha();
 var hx=[];
 function mete(x,y,z,t){if(x!==Math.floor(x)||y!==Math.floor(y)||z!==Math.floor(z)||x<-h||z<-h||x>=h||z>=h||y<0||y>=ALT||lista.length>=MAX||V[ch(x,y,z)]||!BL[t])return false;var b=BL[t],o=b[2]||{},s={x:x+.5,y:y+.5,z:z+.5,w:1,h:1,d:1,cor:b[1],topo:o.topo,t:t,i:x,j:y,k:z,vidro:o.vidro,luz:o.luz};if(o.mola)s.pisa=function(e){e.vy=17;e.chao=null;e.ar=.2;if(e===B.j)B.som('mola')};V[ch(x,y,z)]=s;lista.push(s);return s}
 function saca(x,y,z){var s=V[ch(x,y,z)];if(!s)return null;delete V[ch(x,y,z)];lista.splice(lista.indexOf(s),1);return s}
 function casa(x,y,z){for(var a=0;a<5;a++)for(var c=0;c<5;c++)for(var b=0;b<3;b++){var bor=!a||!c||a===4||c===4;if(!bor||(a===2&&c===4&&b<2))continue;mete(x+a,y+b,z+c,(b===1&&(a===2||c===2))?6:2)}for(a=-1;a<6;a++)for(c=-1;c<6;c++)mete(x+a,y+3,z+c,3);for(a=1;a<4;a++)for(c=1;c<4;c++)mete(x+a,y+4,z+c,3);mete(x+2,y+2,z+2,7)}
 function arv(x,y,z){for(var b=0;b<3;b++)mete(x,y+b,z,2);for(var a=-1;a<2;a++)for(var c=-1;c<2;c++){mete(x+a,y+3,z+c,16);if(!a||!c)mete(x+a,y+4,z+c,16)}}
 function le(s){String(s||'').slice(0,90000).split(';').forEach(function(s){if(!s)return;var p=s.split(',');mete(+p[0],+p[1],+p[2],+p[3])})}
 if(visita)le(B.on.ilhas[arg]);
 else if(B.g.ilha===null){casa(-9,0,-9);arv(5,0,-7);arv(9,0,-3);[[2,0],[3,1],[4,2]].forEach(function(p){for(var y=0;y<=p[1];y++)mete(p[0]+3,y,4,10)});mete(-3,0,4,17);grava()}
 else le(B.g.ilha);
 w.recarrega=function(s){lista=[];V={};le(s);malhas();w.mostra()};
 function grava(){if(visita)return;B.g.ilha=lista.map(function(s){return s.i+','+s.j+','+s.k+','+s.t}).join(';');B.grava();if(B.on)B.on.mandaIlha()}
 var ML=new T.MeshBasicMaterial({vertexColors:true,map:B.matBloco.map});
 function malhas(){[m1,m2,m3].forEach(function(m){if(m){w.g.remove(m);m.geometry.dispose()}});
  function tapa(b,f){var q=V[ch(b.i+f[0],b.j+f[1],b.k+f[2])];return q&&(!q.vidro||b.vidro)}
  m1=B.malha(lista.filter(function(b){return!b.vidro&&!b.luz}),null,tapa);m2=B.malha(lista.filter(function(b){return b.vidro}),B.matVidro,tapa);m3=B.malha(lista.filter(function(b){return b.luz}),ML,tapa);m2.castShadow=false;w.g.add(m1,m2,m3)}
 malhas();
 var perto=[];w.perto=function(e,r){if(r)return[base].concat(hx,lista);perto.length=0;perto.push(base);for(var q=0;q<hx.length;q++)perto.push(hx[q]);var x=Math.floor(e.x),y=Math.floor(e.y),z=Math.floor(e.z);for(var a=-1;a<2;a++)for(var b=-1;b<3;b++)for(var c=-1;c<2;c++){var s=V[ch(x+a,y+b,z+c)];if(s)perto.push(s)}return perto};
 // tocar para pôr ou tirar
 var rc=new T.Raycaster(),mv=new T.Vector2(),cx=new T.Mesh(new T.BoxGeometry(1.04,1.04,1.04),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5}));cx.visible=false;w.g.add(cx);
 w.toque=function(px,py){if(modo==='andar')return;mv.set(px/innerWidth*2-1,-(py/innerHeight)*2+1);rc.setFromCamera(mv,B.cam);var o=rc.ray.origin,d=rc.ray.direction;
  // percorre a grelha célula a célula
  var x=Math.floor(o.x),y=Math.floor(o.y),z=Math.floor(o.z),sx=d.x>0?1:-1,sy=d.y>0?1:-1,sz=d.z>0?1:-1,tx=((sx>0?x+1:x)-o.x)/d.x,ty=((sy>0?y+1:y)-o.y)/d.y,tz=((sz>0?z+1:z)-o.z)/d.z,ax=Math.abs(1/d.x),ay=Math.abs(1/d.y),az=Math.abs(1/d.z),n=[0,0,0],q=0;
  while(q++<140){var alvo=V[ch(x,y,z)],chao=y===-1&&x>=-h&&z>=-h&&x<h&&z<h;if(alvo||chao){if(modo==='tirar'){if(visita){if(!alvo)return;if(!B.on.podeTirar(arg))return B.msg('Podes ajudar a pôr blocos. Para tirar, precisas do cargo de Construtor.');if(!B.on.donoCa(arg))return B.msg('O dono tem de estar na ilha dele.');B.on.manda({t:'op',p:arg,x:x,y:y,z:z,d:1});return}if(!alvo)return B.msg('A relva da base fica sempre. Toca num bloco.');saca(x,y,z);desf.push([[x,y,z,alvo.t,0]]);B.som('tirar');B.faisca(x+.5,y+.5,z+.5,[alvo.cor],8,2.5);fecha()}else por(x+n[0],y+n[1],z+n[2]);return}
   if(tx<ty&&tx<tz){x+=sx;tx+=ax;n=[-sx,0,0]}else if(ty<tz){y+=sy;ty+=ay;n=[0,-sy,0]}else{z+=sz;tz+=az;n=[0,0,-sz]}}};
 function fecha(){malhas();grava();if(desf.length>60)desf.shift();w.mostra()}
 // o amigo ajuda a construir: só pode pôr blocos, quem tira é o dono
 w.doAmigo=function(x,y,z,t){if(visita)return;var s=mete(x,y,z,t);if(!s)return;if(B.toca(B.j,s)){saca(x,y,z);return}desf.push([[x,y,z,t,1]]);B.som('por');fecha()};
 w.doAmigoTira=function(x,y,z){if(visita)return;var a=saca(x,y,z);if(!a)return;desf.push([[x,y,z,a.t,0]]);B.som('tirar');fecha()};
 function por(x,y,z){var J=B.j;if(visita){if(sel>=100)return B.msg('Na ilha de um colega, põe um bloco de cada vez.');if(!B.on.donoCa(arg))return B.msg('Para construírem juntos, o dono tem de estar na ilha dele.');B.on.manda({t:'op',p:arg,x:x,y:y,z:z,s:sel});return}if(sel===100||sel===101){var a=lista.length;(sel===100?arv:casa)(x,y,z);var nv=lista.slice(a);if(!nv.length)return;nv.filter(function(s){return B.toca(J,s)}).forEach(function(s){saca(s.i,s.j,s.k)});desf.push(nv.map(function(s){return[s.i,s.j,s.k,s.t,1]}));B.som('por');ganha(nv.length);return fecha()}
  if(lista.length>=MAX)return B.msg('A ilha está cheia. Tira alguns blocos para teres espaço.');var s=mete(x,y,z,sel);if(!s)return;if(B.toca(J,s)){saca(x,y,z);return B.msg('Estás em cima desse sítio. Dá um passo ao lado.')}desf.push([[x,y,z,sel,1]]);B.som('por');B.faisca(x+.5,y+.5,z+.5,['#fff',s.cor],5,1.8);ganha(1);fecha()}
 function ganha(n){var a=B.g.cont.blocos||0,b=B.conta('blocos',n),k=Math.floor(b/10)-Math.floor(a/10),g=B.g.rec;if(g.diaB!==B.hoje()){g.diaB=B.hoje();g.nB=0}k=Math.min(k,20-g.nB);if(k>0){g.nB+=k;B.moedas(k);B.som('moeda')}}
 w.desfaz=function(){if(visita)return B.msg('Só o dono da ilha pode desfazer.');var u=desf.pop();if(!u)return B.msg('Não há mais nada para desfazer.');u.forEach(function(q){if(q[4])saca(q[0],q[1],q[2]);else mete(q[0],q[1],q[2],q[3])});B.som('tirar');fecha()};
 w.limpa=function(){if(visita)return B.msg('Só o dono da ilha a pode limpar.');desf.push(lista.map(function(s){return[s.i,s.j,s.k,s.t,0]}));lista=[];V={};fecha();B.msg('Ilha vazia, pronta para uma ideia nova. Se foi engano, toca em ↩.',5)};
 w.ideia=function(){B.msg('Ideia: '+B.um(ID),8)};
 w.modo=function(m){modo=m};w.escolhe=function(i){sel=i;if(modo!=='por')modo='por'};w.estado=function(){return{n:lista.length,modo:modo,sel:sel}};
 w.mostra=function(){B.hud('🧱 '+lista.length+' blocos')};
 w.entra=function(){w.mostra();B.barra(w);B.msg(visita?'Estás de visita! Podes ajudar a construir.':'Toca no chão ou num bloco para construir. Fica tudo guardado.',5)};
 w.passo=function(){};return w};
})();
