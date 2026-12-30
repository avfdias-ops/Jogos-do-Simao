// Planeta Bloco · jogar com um amigo: sala privada com código, um para um, sem chat, sem nomes e sem salas públicas
(function(){
'use strict';
var $=function(i){return document.getElementById(i)},T=B.T,PFX='planetabloco1-',LE='ABCDEFGHJKLMNPQRSTUVWXYZ',REAC=['👋','👍','😂','⚽','💪'],peer=null,con=null,papel='',cod='',tent=0,env=0,ult=0,ee=null,et=0,mt,lig=0;
var O=B.on={vivo:false,ilha:'',cp:0,e:null};
function chave(id,a,p){return id==='ilha'?'ilha:'+(a==='amigo'?(p==='a'?'b':'a'):p):id+':'+(a===undefined||a===null?'':a)}
function minha(){return B.w?chave(B.w.id,B.w.arg,papel):''}
var JUNTOS={praca:1,torre:1,ilha:1}; // mundos em que os dois se veem
O.perto=function(){return!!(O.vivo&&O.e&&B.w&&JUNTOS[B.w.id]&&O.e.k===minha())};
O.manda=function(m){if(O.vivo&&con&&con.open)try{con.send(m)}catch(e){}};
O.mandaAv=function(){O.manda({t:'av',av:B.meu()})};
O.mandaIlha=function(){if(!O.vivo)return;clearTimeout(mt);mt=setTimeout(function(){O.manda({t:'ilha',s:B.g.ilha||''})},350)};
// tudo o que chega é verificado antes de ser usado
function limpaAv(a){var o={};for(var k in B.PAD)o[k]=a&&B.CAT[k].l.some(function(x){return x[0]===a[k]})?a[k]:B.PAD[k];return o}
function n(v,m){v=+v;return v===v?B.lim(v,-m,m):0}
function recebe(m){if(!m||typeof m!=='object')return;ult=Date.now();
 if(m.t==='ola'||m.t==='av'){veste(limpaAv(m.av));if(m.t==='ola'&&!O.vivo){O.vivo=true;con.send({t:'ola',av:B.meu()});O.mandaIlha();B.conta('amigos');B.som('festa');desenha();setTimeout(function(){B.msg('O amigo chegou! Encontrem-se na praça.',5)},100);$('reac').style.display='flex'}}
 else if(m.t==='p'&&O.e){var e=O.e;e.id=String(m.w).slice(0,12);e.arg=m.a;e.k=chave(e.id,m.a,papel==='a'?'b':'a');e.tx=n(m.x,500);e.ty=n(m.y,500);e.tz=n(m.z,999);e.ta=n(m.g,1e6);e.v=n(m.s,20);e.ar=!!m.r;e.d=!!m.d;if(e.k!==e.k0){e.k0=e.k;e.x=e.tx;e.y=e.ty;e.z=e.tz}
  var perto=O.perto(),w=B.w;if(m.c!==undefined&&n(m.c,50)!==O.cp){O.cp=n(m.c,50);if(perto&&w.torre&&w.mostra)w.mostra()}
  if(perto&&papel==='b'&&m.q!==undefined&&w.relogio!==undefined&&Math.abs(w.relogio-m.q)>.15)w.relogio=n(m.q,1e6);
  if(perto&&w.bolaP&&m.b){var b=w.bolaP,q=m.b;if(q[6]>b.n||q[6]===b.n&&papel==='b'&&!b.meu){b.n=n(q[6],1e9);b.meu=0;b.x=n(q[0],30);b.y=B.lim(n(q[1],30),.42,30);b.z=n(q[2],30);b.vx=n(q[3],30);b.vy=n(q[4],30);b.vz=n(q[5],30)}}}
 else if(m.t==='e'){var r=REAC[m.i|0];if(r){ee=r;et=2.4;B.som('clique');if(!O.perto())B.msg('O amigo mandou '+r)}}
 else if(m.t==='ilha'){O.ilha=String(m.s||'').slice(0,90000);if(B.w&&B.w.id==='ilha'&&B.w.arg==='amigo')B.w.recarrega(O.ilha)}
 else if(m.t==='op'){if(B.w&&B.w.doAmigo&&B.w.arg!=='amigo')B.w.doAmigo(+m.x,+m.y,+m.z,m.s|0)}
 else if(m.t==='adeus')acaba('O amigo saiu. Podem voltar a ligar-se com o mesmo código.')}
function veste(av){if(!O.e){O.e={x:0,y:-99,z:0,tx:0,ty:0,tz:0,a:0,ta:0,v:0,k:'',s:B.sombra()};B.cena.add(O.e.s)}var e=O.e;if(e.g){B.cena.remove(e.g);e.g.larga()}e.g=B.boneco(av);var p=B.placa('Amigo',{e:1.8,fundo:'#e056a0'});p.position.y=2.8;e.g.add(p);e.g.visible=false;B.cena.add(e.g)}
function acaba(txt){var v=O.vivo;O.vivo=false;O.cp=0;$('reac').style.display='none';if(O.e){O.e.g.visible=O.e.s.visible=false}if(con){var c=con;con=null;try{c.close()}catch(e){}}if(v||txt){if(B.w&&B.w.id==='ilha'&&B.w.arg==='amigo')B.ir('praca');B.msg(txt||'A ligação caiu.',5)}desenha()}
function prende(c){if(con&&con!==c){try{con.close()}catch(e){}}con=c;c.on('open',function(){ult=Date.now();c.send({t:'ola',av:B.meu()})});c.on('data',function(m){if(con===c)recebe(m)});c.on('close',function(){if(con===c)acaba('A ligação ao amigo caiu. O código continua a servir.')});c.on('error',function(){})}
// a cada imagem: mostrar o amigo e enviar a minha posição
O.quadro=function(dt){if(!O.vivo)return;if(Date.now()-ult>12000)return acaba('O amigo ficou sem ligação. O código continua a servir.');
 var e=O.e,J=B.j,w=B.w,p=O.perto(),b=$('bamg');e.g.visible=p;if(!p)e.s.visible=false;else{var k=1-Math.exp(-dt*13);e.x+=(e.tx-e.x)*k;e.y+=(e.ty-e.y)*k;e.z+=(e.tz-e.z)*k;if(Math.abs(e.tx-e.x)+Math.abs(e.tz-e.z)>9){e.x=e.tx;e.y=e.ty;e.z=e.tz}e.a=B.vira(e.a,e.ta,dt*12);e.g.position.set(e.x,e.y,e.z);e.g.rotation.y=e.a;e.g.anima(dt,e.v,e.ar,e.d?'danca':'');B.poeSombra(e.s,e,w)}
 et-=dt;if(p&&et>0){var v=new T.Vector3(e.x,e.y+3.3,e.z).project(B.cam);b.textContent=ee;b.style.display=v.z<1?'block':'none';b.style.left=(v.x+1)/2*innerWidth+'px';b.style.top=(1-v.y)/2*innerHeight+'px'}else b.style.display='none'};
// o envio não depende do desenho, para não parar com um menu aberto
setInterval(function(){if(!O.vivo||!B.w)return;var J=B.j,w=B.w,r=function(v){return Math.round(v*100)/100},m={t:'p',w:w.id,a:w.arg,x:r(J.x),y:r(J.y),z:r(J.z),g:r(J.ang),s:B.pausado()?0:r(Math.sqrt(J.vx*J.vx+J.vz*J.vz)),r:!J.chao&&J.ar>.08?1:0,d:J.danca>0?1:0};if(w.torre){m.c=w.cp;m.q=r(w.relogio)}if(w.bolaP){var b=w.bolaP;m.b=[r(b.x),r(b.y),r(b.z),r(b.vx),r(b.vy),r(b.vz),b.n]}O.manda(m)},80);
// ---------- ligação ----------
function carrega(f){if(window.Peer)return f();var s=document.createElement('script');s.src='peerjs.min.js';s.onload=function(){window.Peer?f():erro()};s.onerror=function(){erro('Não consegui preparar o jogo a dois. Vê se há internet.')};document.head.appendChild(s)}
function turn(f){try{var user=(Math.floor(Date.now()/1000)+86400)+':pb1',en=new TextEncoder(),h='staticauth.openrelay.metered.ca';crypto.subtle.importKey('raw',en.encode('openrelayprojectsecret'),{name:'HMAC',hash:'SHA-1'},false,['sign']).then(function(k){return crypto.subtle.sign('HMAC',k,en.encode(user))}).then(function(g){var b='';new Uint8Array(g).forEach(function(x){b+=String.fromCharCode(x)});f([{urls:['turn:'+h+':80','turn:'+h+':80?transport=tcp','turn:'+h+':443','turns:'+h+':443?transport=tcp'],username:user,credential:btoa(b)}])}).catch(function(){f([])})}catch(e){f([])}}
function opt(ice){var o={debug:0,config:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}].concat(ice)}},q=location.search.match(/peer=([\w.]+):(\d+)/);if(q){o.host=q[1];o.port=+q[2];o.path='/';o.secure=false;o.config={iceServers:[]}}return o}
function fechaPeer(){lig++;if(con)O.manda({t:'adeus'});var p=peer;peer=null;setTimeout(function(){if(p)try{p.destroy()}catch(e){}},150)}
function abreSala(){fechaPeer();papel='a';est='cria';desenha();cod=B.g.rec.sala&&Date.now()-B.g.rec.salaT<216e5?B.g.rec.sala:'';if(!cod)for(var i=0;i<4;i++)cod+=LE[Math.floor(Math.random()*LE.length)];var id=lig;
 carrega(function(){turn(function(ice){if(id!==lig)return;var p=peer=new Peer(PFX+cod,opt(ice));p.on('open',function(){if(p!==peer)return;B.g.rec.sala=cod;B.g.rec.salaT=Date.now();B.grava();est='sala';desenha()});p.on('connection',function(c){if(p!==peer)return;if(O.vivo&&con&&con.open&&Date.now()-ult<4000){c.on('open',function(){c.close()});return}O.vivo=false;prende(c)});
  p.on('disconnected',function(){setTimeout(function(){if(p===peer&&!p.destroyed)try{p.reconnect()}catch(e){}},1500)});p.on('error',function(e){if(p!==peer)return;if(e.type==='unavailable-id'){B.g.rec.sala='';fechaPeer();if(tent++<4)setTimeout(abreSala,300);else erro();return}if(!O.vivo&&est==='cria')erro('Não consegui abrir a sala. Vê se há internet e tenta outra vez.')})})})}
function entra(c){c=(c||'').toUpperCase().replace(/[^A-Z]/g,'');if(c.length!==4)return erro('O código tem 4 letras.');fechaPeer();papel='b';cod=c;est='liga';desenha();var id=lig,n=0;
 carrega(function(){turn(function(ice){if(id!==lig)return;var p=peer=new Peer(opt(ice));var tl;function liga(){clearTimeout(tl);if(p!==peer||O.vivo)return;if(n++>12){fechaPeer();return erro('Ainda não encontrei essa sala. Confirma o código e se o amigo tem o jogo aberto.')}prende(p.connect(PFX+c,{reliable:true}));tl=setTimeout(liga,9000)}p.on('open',liga);p.on('disconnected',function(){setTimeout(function(){if(p===peer&&!p.destroyed)try{p.reconnect()}catch(e){}},1500)});p.on('error',function(e){if(p===peer&&e.type==='peer-unavailable'){clearTimeout(tl);tl=setTimeout(liga,2500);return}if(p===peer&&!O.vivo&&n<2){fechaPeer();erro('Não consegui ligar. Vê se há internet e tenta outra vez.')}})})})}
document.addEventListener('visibilitychange',function(){if(!document.hidden){ult=Date.now();if(peer&&peer.disconnected&&!peer.destroyed)try{peer.reconnect()}catch(e){}}});
// ---------- painel ----------
var est='',msgE='';
function erro(t){est='';msgE=t||'Este tablet não conseguiu preparar o jogo a dois.';desenha()}
function link(){return location.origin+location.pathname+'?sala='+cod}
function bt(t,c,f){var e=document.createElement('button');e.className='bot '+c;e.textContent=t;e.addEventListener('click',function(){B.ligaSom();B.som('clique');f(e)});return e}
function desenha(){var d=$('onc');d.innerHTML='';function p(t){var e=document.createElement('p');e.textContent=t;d.appendChild(e);return e}
 if(O.vivo){p('Estão ligados! Podem passear na praça, subir a mesma torre e construir juntos.');d.appendChild(bt('🏃 Ir ter com o amigo','v',function(){var e=O.e;if(!e||!e.id)return;if(!JUNTOS[e.id])return B.fecha(),B.msg('O amigo está num jogo a solo. Espera por ele na praça.');if(e.id==='ilha')B.ir('ilha',e.arg==='amigo'?undefined:'amigo');else B.ir(e.id,e.id==='torre'?B.lim(e.arg|0,0,B.NIVEIS.length-1):undefined)}));d.appendChild(bt('🏝 Visitar a ilha dele','a',function(){B.ir('ilha','amigo')}));d.appendChild(bt('Desligar','c',function(){fechaPeer();est='';acaba('Desligaste o jogo a dois.')}));return}
 if(est==='cria'||est==='liga'){p(est==='cria'?'A abrir a sala...':'À procura da sala '+cod+'...');d.appendChild(bt('Cancelar','c',function(){fechaPeer();est='';desenha()}));return}
 if(est==='sala'){p('Diz este código ao teu amigo, ou envia-lhe o convite:');var c=document.createElement('div');c.id='cod';c.textContent=cod;d.appendChild(c);d.appendChild(bt('📨 Enviar convite','v',function(b){var o={title:'Planeta Bloco',text:'Vem jogar comigo ao Planeta Bloco! Código: '+cod,url:link()};if(navigator.share)navigator.share(o).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(o.text+' '+o.url).then(function(){b.textContent='✔ Convite copiado'})}));d.appendChild(bt('Continuar a jogar','a',function(){B.fecha()}));d.appendChild(bt('Fechar sala','c',function(){fechaPeer();est='';desenha()}));return}
 if(msgE){p(msgE).id='one';msgE=''}
 p('Só entra quem tiver o teu código. Não há conversa escrita nem nomes, só bonecos e emojis.');d.appendChild(bt('🔑 Criar sala','v',function(){tent=0;abreSala()}));d.appendChild(document.createElement('hr'));p('Já tens um código?');var i=document.createElement('input');i.id='oni';i.maxLength=4;i.setAttribute('autocomplete','off');i.setAttribute('autocapitalize','characters');i.setAttribute('aria-label','Código da sala');i.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Enter')entra(i.value)});i.addEventListener('keyup',function(e){e.stopPropagation()});if(convite)i.value=convite;d.appendChild(i);d.appendChild(bt('Entrar','a',function(){entra(i.value)}))}
$('bamigo').addEventListener('click',function(){B.som('clique');desenha();B.abre('online')});
REAC.forEach(function(r,i){var b=document.createElement('button');b.textContent=r;b.addEventListener('click',function(){O.manda({t:'e',i:i});B.j.danca=i===4||i===2?1:0;B.som('clique')});$('reac').appendChild(b)});
var convite=(location.search.match(/[?&]sala=([A-Za-z]{4})\b/)||[])[1]||'';if(convite){convite=convite.toUpperCase();desenha();B.abre('online')}
O.papel=function(){return papel};O.teste={abreSala:abreSala,entra:entra,recebe:recebe,cod:function(){return cod}};
})();
