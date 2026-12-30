// Planeta Bloco · jogar com colegas: sala privada com código (até 6), sem chat, sem nomes reais e sem salas públicas.
// Modo administrador: a chave que assina os prémios só se abre com o código do administrador, que não está neste ficheiro.
// Os colegas só aceitam prémios de uma sala que prove, com assinatura, ser do administrador.
(function(){
'use strict';
var ADM={"pub":{"kty":"EC","crv":"P-256","x":"ZqUEnVg8PE4cWmHSGlUT_JPEcXwkABusZfXrfNbzFmI","y":"Jk-KDsBWcO0BGq1xXqEzVDqywy-pLjKjSD36ipPhivI"},"sal":"TMUvluAjvr1WruYB50o9cQ==","iv":"H0ezSbRPV4MRWTWx","cif":"QfKO86pZitJOTkKkWWHUGIQ8HV7dyjMY6wUdArcZwh/x7G16UUSiO5dqLGza/dpvfxcMTiGEn9f2QICmJlDUFIpzCP0DPgfJgmYQ/n5GAt6mnb+lu9F5PpjaHT6sQj7SbSaxC5RIW+2jjn7YYvKvX02Vp1gEQCMNWdMF39zUlPYq1tSq5FJ2vPHkcDpQXYE132QstgM0eE1Gs9oMVYWJOyFntzKeYDfPEMZQ1guHj0a+A3i2XY4joZzdYf1+I5Vx"};
var $=function(i){return document.getElementById(i)},T=B.T,PFX='planetabloco2-',LE='ABCDEFGHJKLMNPQRSTUVWXYZ',REAC=['👋','👍','😂','⚽','💪'],MAXJ=5;
var ANI=['Raposa','Panda','Tigre','Golfinho','Falcão','Lince','Coelho','Tartaruga','Dragão','Lontra','Ouriço','Urso'],QUA=['Veloz','Feliz','Valente','Alegre','Audaz','Gentil','Brilhante','Saltitante','Paciente','Persistente'];
// cargos por ordem: cada um soma aos poderes do anterior
var CARGO=[['Explorador','#e056a0',''],['Ajudante','#19a974','pode lançar festas'],['Construtor','#ff8c1a','festas e tirar blocos na ilha do administrador'],['Capitão','#5b4bd6','tudo isso e chuva de moedas']];
var MOT=['por ajudares os outros','por não desistires','por uma boa ideia','por jogares em equipa','por ensinares um colega'];
var peer=null,papel='',eu=0,cod='',tent=0,lig=0,host=null,est='',msgE='',cs={},ult=0,mt,priv=null,nonce='',banidos={},tf=0,alvo='eu',mot=0;
var O=B.on={vivo:false,ilhas:{},ent:{},adm:false,cargo:0};
if(!B.g.id){B.g.id='';for(var i=0;i<20;i++)B.g.id+=LE[Math.floor(Math.random()*LE.length)];B.g.nk=[Math.floor(Math.random()*ANI.length),Math.floor(Math.random()*QUA.length)];B.g.cargos={};B.grava()}
function nome(k){return ANI[k[0]]+' '+QUA[k[1]]}
function chave(id,a,dono){return id==='ilha'?'ilha:'+(typeof a==='number'?a:dono):id+':'+(a===undefined||a===null?'':a)}
function minha(){return B.w?chave(B.w.id,B.w.arg,eu):''}
var JUNTOS={praca:1,torre:1,ilha:1}; // mundos em que todos se veem
function todos(f){for(var i in O.ent)f(O.ent[i],+i)}
function cabe(e){return O.vivo&&B.w&&JUNTOS[B.w.id]&&e.k===minha()}
O.perto=function(){var r=false;todos(function(e){if(cabe(e))r=true});return r};
O.cps=function(){var l=[];todos(function(e){if(cabe(e))l.push(e.cp||0)});return l.join(' · ')};
O.donoCa=function(i){var e=O.ent[i];return!!(O.vivo&&e&&e.k==='ilha:'+i)};
O.podeTirar=function(i){return i===0&&O.cargo>=2};
O.admin=function(){return!!priv};
function envia(c,m){if(c&&c.open)try{c.send(m)}catch(e){}}
function difunde(m,menos){for(var i in cs)if(+i!==menos&&cs[i].ok)envia(cs[i].c,m)}
O.manda=function(m){if(!O.vivo)return;if(papel==='a'){m.i=0;encaminha(m,0)}else envia(host,m)};
O.mandaAv=function(){O.manda({t:'av',av:B.meu(),nk:B.g.nk})};
O.mandaIlha=function(){if(!O.vivo)return;clearTimeout(mt);mt=setTimeout(function(){O.manda({t:'ilha',s:B.g.ilha||''})},400)};
// ---------- verificar tudo o que chega ----------
function limpaAv(a){var o={};for(var k in B.PAD)o[k]=a&&B.CAT[k].l.some(function(x){return x[0]===a[k]})?a[k]:B.PAD[k];return o}
function limpaNk(k){return[B.lim(k&&k[0]|0,0,ANI.length-1),B.lim(k&&k[1]|0,0,QUA.length-1)]}
function n(v,m){v=+v;return v===v?B.lim(v,-m,m):0}
function et(i,cg,coroa){return(coroa?'👑 ':'')+nome(O.ent[i].nk)}
function veste(i,av,nk,cg){var e=O.ent[i];if(!e){e=O.ent[i]={x:0,y:-99,z:0,tx:0,ty:0,tz:0,a:0,ta:0,v:0,k:'',f:1,s:B.sombra(),cp:0};B.cena.add(e.s)}if(av)e.av=limpaAv(av);if(nk)e.nk=limpaNk(nk);if(cg!==undefined)e.cg=B.lim(cg|0,0,3);if(e.g){B.cena.remove(e.g);e.g.larga()}e.g=B.boneco(e.av);var ad=papel==='b'&&i===0&&O.adm,p=B.placa((ad?'👑 ':'')+nome(e.nk),{e:2.4,fundo:ad?'#c98a00':CARGO[e.cg||0][1]});p.position.y=2.75;e.g.add(p);e.g.visible=false;B.cena.add(e.g)}
function tira(i){var e=O.ent[i];if(!e)return;B.cena.remove(e.g,e.s);e.g.larga();if(e.r)e.r.remove();delete O.ent[i];delete O.ilhas[i];if(B.w&&B.w.id==='ilha'&&B.w.arg===i){B.msg('O dono da ilha saiu.');B.ir('praca')}}
// mensagens de jogo, iguais para dono da sala e colegas; m.i diz de quem é (o dono da sala é que o escreve)
function aplica(m,i){var e=O.ent[i],w=B.w;if(!e)return;
 if(m.t==='av')veste(i,m.av,m.nk);
 else if(m.t==='p'){e.id=String(m.w).slice(0,12);e.arg=typeof m.a==='number'?m.a|0:undefined;e.k=chave(e.id,e.arg,i);e.tx=n(m.x,2e3);e.ty=n(m.y,2e3);e.tz=n(m.z,2e3);e.ta=n(m.g,1e6);e.v=n(m.s,30);e.ar=!!m.r;e.d=!!m.d;e.f=B.lim(n(m.f,3)||1,.4,2.4);if(e.k!==e.k0){e.k0=e.k;e.x=e.tx;e.y=e.ty;e.z=e.tz}
  var ca=cabe(e);if(m.c!==undefined&&(m.c|0)!==e.cp){e.cp=B.lim(m.c|0,0,99);if(ca&&w.torre&&w.mostra)w.mostra()}
  if(ca&&i<eu&&m.q!==undefined&&w.relogio!==undefined&&Math.abs(w.relogio-m.q)>.15)w.relogio=n(m.q,1e6);
  if(ca&&w.bolaP&&m.b){var b=w.bolaP,q=m.b;if(q[6]>b.n||q[6]===b.n&&i<eu&&!b.meu){b.n=n(q[6],1e9);b.meu=0;b.x=n(q[0],30);b.y=B.lim(n(q[1],30),.42,30);b.z=n(q[2],30);b.vx=n(q[3],30);b.vy=n(q[4],30);b.vz=n(q[5],30)}}}
 else if(m.t==='e'){var r=REAC[m.e|0];if(r){e.em=r;e.et=2.4;B.som('clique');if(!cabe(e))B.msg(nome(e.nk)+' mandou '+r)}}
 else if(m.t==='ilha'){O.ilhas[i]=String(m.s||'').slice(0,90000);if(w&&w.id==='ilha'&&w.arg===i)w.recarrega(O.ilhas[i])}
 else if(m.t==='op'&&(m.p|0)===eu&&w&&w.id==='ilha'&&typeof w.arg!=='number'){if(m.d){if(eu===0&&priv&&e.cg>=2)w.doAmigoTira(+m.x,+m.y,+m.z)}else w.doAmigo(+m.x,+m.y,+m.z,m.s|0)}}
var REL={av:1,p:1,e:1,ilha:1};
// o dono da sala recebe, verifica e reenvia aos outros
function encaminha(m,i){if(m.t==='op'){var p=m.p|0;if(p===0)aplica(m,i);else if(cs[p]&&cs[p].ok)envia(cs[p].c,{t:'op',i:i,p:p,x:+m.x,y:+m.y,z:+m.z,s:m.s|0,d:m.d?1:0});return}if(!REL[m.t])return;if(i)aplica(m,i);m.i=i;difunde(m,i)}
// ---------- dono da sala ----------
function recebeDono(c,m){if(!m||typeof m!=='object')return;c.ult=Date.now();
 if(m.t==='ola'&&!c.ix){var id=String(m.id||'').slice(0,30);if(banidos[id]){envia(c,{t:'fora'});return setTimeout(function(){c.close()},400)}for(var k in cs)if(cs[k].id===id)sai(+k);var ix=1;while(cs[ix])ix++;if(ix>MAXJ){envia(c,{t:'cheia'});return setTimeout(function(){c.close()},400)}
  var cg=priv?B.lim(B.g.cargos[id]|0,0,3):0;c.ix=ix;cs[ix]={c:c,id:id,ok:false};assina(String(m.ch||'').slice(0,60),function(sig){if(!cs[ix]||cs[ix].c!==c)return;cs[ix].ok=true;var l=[{i:0,av:B.meu(),nk:B.g.nk,cg:0}];todos(function(e,i){if(i!==ix)l.push({i:i,av:e.av,nk:e.nk,cg:e.cg})});veste(ix,m.av,m.nk,cg);envia(c,{t:'ola',i:ix,l:l,sig:sig,cg:cg});envia(c,{t:'ilha',i:0,s:B.g.ilha||''});for(var q in O.ilhas)if(+q!==ix)envia(c,{t:'ilha',i:+q,s:O.ilhas[q]});difunde({t:'novo',i:ix,av:O.ent[ix].av,nk:O.ent[ix].nk,cg:cg},ix);if(!O.vivo){O.vivo=true;$('reac').style.display='flex'}B.conta('amigos');B.som('festa');desenha();B.msg(nome(O.ent[ix].nk)+' entrou na sala!',4)});return}
 if(!c.ix||!cs[c.ix]||cs[c.ix].c!==c)return;
 if(m.t==='adeus')return sai(c.ix);
 if(m.t==='pede'){var e=O.ent[c.ix],a=Date.now();if(priv&&a-tf>15000&&(m.k==='festa'&&e.cg>=1||m.k==='chuva'&&e.cg>=3)){tf=a;poder('todos',{k:m.k})}return}
 encaminha(m,c.ix)}
function sai(i){var c=cs[i];if(!c)return;delete cs[i];c.c.ix=0;try{c.c.close()}catch(e){}var e=O.ent[i];if(e)B.msg(nome(e.nk)+' saiu da sala.');tira(i);difunde({t:'sai',i:i});if(alvo===i)alvo='eu';if(!Object.keys(cs).length){O.vivo=false;$('reac').style.display='none'}desenha()}
// ---------- colega ----------
function recebeColega(m){if(!m||typeof m!=='object')return;ult=Date.now();
 if(m.t==='ola'){eu=B.lim(m.i|0,1,MAXJ);O.adm=false;O.cargo=0;(m.l||[]).slice(0,6).forEach(function(q){veste(q.i|0,q.av,q.nk,q.cg)});O.vivo=true;O.mandaIlha();$('reac').style.display='flex';B.conta('amigos');B.som('festa');var cg=B.lim(m.cg|0,0,3);confirma(m.sig,function(ok){if(!O.vivo)return;O.adm=ok;if(ok){O.cargo=cg;veste(0)}desenha();B.msg(ok?'Entraste na sala do administrador 👑. O teu cargo: '+CARGO[cg][0]+'.':'Entraste na sala! Encontrem-se na praça.',5)});desenha();return}
 if(m.t==='cheia'||m.t==='fora'){fechaPeer();limpaSala();return erro(m.t==='cheia'?'A sala já está cheia. Tenta mais tarde.':'O dono da sala terminou a tua visita.')}
 if(!O.vivo)return;if(m.t==='novo'){veste(m.i|0,m.av,m.nk,m.cg);B.msg(nome(O.ent[m.i|0].nk)+' entrou na sala!');desenha()}else if(m.t==='sai'){tira(m.i|0);desenha()}
 else if(m.t==='cg'){if(O.adm&&O.ent[m.i|0])veste(m.i|0,null,null,m.cg)}
 else if(m.t==='pod'){if(O.adm)recebePoder(m)}
 else if(m.t==='adeus')acaba('O dono fechou a sala.');else if((m.i|0)!==eu)aplica(m,m.i|0)}
function limpaSala(){O.vivo=false;O.adm=false;O.cargo=0;for(var i in O.ent){var e=O.ent[i];B.cena.remove(e.g,e.s);e.g.larga();if(e.r)e.r.remove()}O.ent={};O.ilhas={};cs={};alvo='eu';$('reac').style.display='none';if(papel==='b')normal();eu=0;if(B.w&&B.w.id==='ilha'&&typeof B.w.arg==='number')B.ir('praca')}
function acaba(t){fechaPeer();limpaSala();est='';desenha();B.msg(t,5)}
// ---------- assinatura do administrador ----------
function de64(s){var b=atob(s),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
function pa64(b){var s='';new Uint8Array(b).forEach(function(x){s+=String.fromCharCode(x)});return btoa(s)}
var EC={name:'ECDSA',namedCurve:'P-256'},ES={name:'ECDSA',hash:'SHA-256'};
function txt(ch){return new TextEncoder().encode('planetabloco|'+cod+'|'+ch)}
function assina(ch,f){if(!priv)return f('');try{crypto.subtle.sign(ES,priv,txt(ch)).then(function(s){f(pa64(s))},function(){f('')})}catch(e){f('')}}
function confirma(sig,f){if(!sig)return f(false);try{crypto.subtle.importKey('jwk',ADM.pub,EC,false,['verify']).then(function(k){return crypto.subtle.verify(ES,k,de64(sig),txt(nonce))}).then(f,function(){f(false)})}catch(e){f(false)}}
function importa(j){return crypto.subtle.importKey('jwk',j,EC,false,['sign'])}
function desbloqueia(c,f){c=String(c).toUpperCase().replace(/[^A-Z0-9]/g,'');try{crypto.subtle.importKey('raw',new TextEncoder().encode(c),'PBKDF2',false,['deriveKey']).then(function(m){return crypto.subtle.deriveKey({name:'PBKDF2',salt:de64(ADM.sal),iterations:200000,hash:'SHA-256'},m,{name:'AES-GCM',length:256},false,['decrypt'])}).then(function(k){return crypto.subtle.decrypt({name:'AES-GCM',iv:de64(ADM.iv)},k,de64(ADM.cif))}).then(function(b){var j=JSON.parse(new TextDecoder().decode(b));return importa(j).then(function(k){priv=k;B.g.adm=j;B.grava();f(true)})}).catch(function(){f(false)})}catch(e){f(false)}}
if(B.g.adm)try{importa(B.g.adm).then(function(k){priv=k;desenha()},function(){})}catch(e){}
// ---------- poderes ----------
function normal(){var J=B.j;J.esc=J.pv=J.ps=0;B.GRAV=26}
function chuva(){var w=B.w;if(!w||w.id!=='praca')return B.msg('Chovem moedas na praça!');for(var i=0;i<14&&w.moedas.length<40;i++)w.moeda(B.rnd(-20,20),0,B.rnd(5.5,19));B.msg('Chuva de moedas! Apanha as que conseguires.',4);B.som('moeda')}
function festa(){B.grande('🎉');B.som('festa');var J=B.j;J.danca=2;for(var i=0;i<6;i++)B.faisca(J.x+B.rnd(-5,5),J.y+4,J.z+B.rnd(-5,5),['#ffcf24','#ff5a6e','#3da5ff','#5be37d','#fff'],20,6)}
// só chega aqui o que vem do administrador já confirmado (ou de mim próprio, se eu for o administrador)
function recebePoder(m,meu){var J=B.j,mo=MOT[m.m|0]?', '+MOT[m.m|0]:'',pr=0;if(meu)mo='';
 if(m.k==='moedas'){var q=[10,25,50][m.v|0]||10;B.moedas(q);pr=1;B.msg('👑 Recebeste '+q+' moedas'+mo+'!',5)}
 else if(m.k==='estrelas'){pr=1;var F=B.g.fab||(B.g.fab={e:0,c:[],n:0});if(B.w.id==='fabrica')B.msg('👑 A tua fábrica recebeu '+B.num(B.w.oferta(5))+' ⭐'+mo+'!',5);else{F.of=0;F.e+=B.ritmoF()*300+50;B.msg('👑 A tua fábrica recebeu estrelas'+mo+'!',5)}}
 else if(m.k==='item'){var it=['chapeu_estrelas','costas_ouro','rasto_ouro'][m.v|0];if(it){B.g.tem[it]=1;pr=1;B.msg('👑 Ganhaste um artigo raro para o teu boneco'+mo+'!',5)}}
 else if(m.k==='tam')J.esc=[0,.55,1.9][m.v|0]||0;else if(m.k==='salto')J.ps=m.v?1.45:0;else if(m.k==='vel')J.pv=m.v?1.45:0;else if(m.k==='lua')B.GRAV=m.v?12:26;
 else if(m.k==='normal')normal();else if(m.k==='festa')festa();else if(m.k==='chuva')chuva();
 else if(m.k==='cargo'){var c=B.lim(m.v|0,0,3),sobe=c>O.cargo;O.cargo=c;if(sobe){pr=1;B.grande(CARGO[c][0]+'!')}B.msg('👑 O teu cargo agora é '+CARGO[c][0]+(sobe?mo+': '+CARGO[c][2]:'')+'.',6);desenha()}
 else if(m.k==='vem'){var i=0,w=O.ent[0];if(w&&JUNTOS[w.id]&&minha()!==w.k)vai(0);B.msg('O administrador chamou todos!')}
 if(pr&&!meu){B.conta('premios');B.som('festa');B.faisca(J.x,J.y+2,J.z,['#ffcf24','#fff3b0','#fff'],22,4)}B.grava()}
B.ritmoF=function(){var F=B.g.fab,x=F.x||{motor:0,andar:0},s=0,v={m1:1,m2:3,m3:8,m4:20};F.c.forEach(function(c){s+=(v[c]||0)/1.2;});return s*(F.c.indexOf('pinta')>=0?2:1)*(F.c.indexOf('ouro')>=0?2:1)*Math.pow(1.5,F.n)*Math.pow(1.25,x.motor)*Math.pow(1.15,x.andar)};
function poder(a,m){if(!priv)return;m.t='pod';if(a==='eu')return recebePoder(m,true);if(a==='todos'){difunde(m);recebePoder(m,true);return}if(cs[a]&&cs[a].ok)envia(cs[a].c,m)}
function daCargo(i,c){var q=cs[i];if(!priv||!q)return;B.g.cargos[q.id]=c;B.grava();veste(i,null,null,c);envia(q.c,{t:'pod',k:'cargo',v:c,m:mot});difunde({t:'cg',i:i,cg:c});desenha()}
O.poder=poder;
// ---------- a cada imagem ----------
O.quadro=function(dt){if(!O.vivo)return;var a=Date.now();if(papel==='b'&&a-ult>12000)return acaba('A ligação à sala caiu. O código continua a servir.');if(papel==='a')for(var i in cs)if(cs[i].ok&&a-cs[i].c.ult>12000)sai(+i);
 todos(function(e){var p=cabe(e);e.g.visible=p;if(!p)e.s.visible=false;else{var k=1-Math.exp(-dt*12);if(Math.abs(e.tx-e.x)+Math.abs(e.tz-e.z)>9){e.x=e.tx;e.y=e.ty;e.z=e.tz}e.x+=(e.tx-e.x)*k;e.y+=(e.ty-e.y)*k;e.z+=(e.tz-e.z)*k;e.a=B.vira(e.a,e.ta,dt*12);e.g.position.set(e.x,e.y,e.z);e.g.rotation.y=e.a;e.g.scale.setScalar(e.f);e.g.anima(dt,e.v,e.ar,e.d?'danca':'');B.poeSombra(e.s,e,B.w)}
  if(e.et>0){e.et-=dt;if(!e.r){e.r=B.placa(e.em,{e:3.4,fundo:'rgba(255,255,255,.92)',fs:110});e.re=e.em;B.cena.add(e.r);e.r.remove=function(){B.cena.remove(e.r);e.r.material.map.dispose();e.r.material.dispose()}}else if(e.re!==e.em){e.r.remove();e.r=null;return}e.r.position.set(e.x,e.y+3.7*e.f,e.z);e.r.visible=p&&e.et>0}else if(e.r)e.r.visible=false})};
// o envio não depende do desenho, para não parar com um menu aberto
setInterval(function(){if(!O.vivo||!B.w)return;var J=B.j,w=B.w,r=function(v){return Math.round(v*100)/100},m={t:'p',w:w.id,a:w.arg,x:r(J.x),y:r(J.y),z:r(J.z),g:r(J.ang),s:B.pausado()?0:r(Math.sqrt(J.vx*J.vx+J.vz*J.vz)),r:!J.chao&&J.ar>.08?1:0,d:J.danca>0?1:0,f:J.esc||1};if(w.torre){m.c=w.cp;m.q=r(w.relogio)}if(w.bolaP){var b=w.bolaP;m.b=[r(b.x),r(b.y),r(b.z),r(b.vx),r(b.vy),r(b.vz),b.n]}O.manda(m)},95);
// ---------- ligação ----------
function carrega(f){if(window.Peer)return f();var s=document.createElement('script');s.src='peerjs.min.js';s.onload=function(){window.Peer?f():erro()};s.onerror=function(){erro('Não consegui preparar o jogo com amigos. Vê se há internet.')};document.head.appendChild(s)}
function turn(f){try{var user=(Math.floor(Date.now()/1000)+86400)+':pb1',en=new TextEncoder(),h='staticauth.openrelay.metered.ca';crypto.subtle.importKey('raw',en.encode('openrelayprojectsecret'),{name:'HMAC',hash:'SHA-1'},false,['sign']).then(function(k){return crypto.subtle.sign('HMAC',k,en.encode(user))}).then(function(g){f([{urls:['turn:'+h+':80','turn:'+h+':80?transport=tcp','turn:'+h+':443','turns:'+h+':443?transport=tcp'],username:user,credential:pa64(g)}])}).catch(function(){f([])})}catch(e){f([])}}
function opt(ice){var o={debug:0,config:{iceServers:[{urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302']}].concat(ice)}},q=location.search.match(/peer=([\w.]+):(\d+)/);if(q){o.host=q[1];o.port=+q[2];o.path='/';o.secure=false;o.config={iceServers:[]}}return o}
function fechaPeer(){lig++;if(papel==='a')difunde({t:'adeus'});else envia(host,{t:'adeus'});var p=peer;peer=null;host=null;setTimeout(function(){if(p)try{p.destroy()}catch(e){}},200)}
function teima(p){p.on('disconnected',function(){setTimeout(function(){if(p===peer&&!p.destroyed)try{p.reconnect()}catch(e){}},1500)})}
function abreSala(){fechaPeer();limpaSala();papel='a';eu=0;est='cria';desenha();cod=B.g.rec.sala&&Date.now()-B.g.rec.salaT<216e5?B.g.rec.sala:'';if(!cod)for(var i=0;i<4;i++)cod+=LE[Math.floor(Math.random()*LE.length)];var id=lig;
 carrega(function(){turn(function(ice){if(id!==lig)return;var p=peer=new Peer(PFX+cod,opt(ice));teima(p);p.on('open',function(){if(p!==peer)return;B.g.rec.sala=cod;B.g.rec.salaT=Date.now();B.grava();est='sala';desenha()});
  p.on('connection',function(c){if(p!==peer)return;c.ult=Date.now();c.on('data',function(m){if(p===peer)recebeDono(c,m)});c.on('close',function(){if(c.ix&&cs[c.ix]&&cs[c.ix].c===c)sai(c.ix)});c.on('error',function(){})});
  p.on('error',function(e){if(p!==peer)return;if(e.type==='unavailable-id'){B.g.rec.sala='';fechaPeer();if(tent++<4)setTimeout(abreSala,300);else erro();return}if(est==='cria'){fechaPeer();erro('Não consegui abrir a sala. Vê se há internet e tenta outra vez.')}})})})}
function entra(c){c=(c||'').toUpperCase().replace(/[^A-Z]/g,'');if(c.length!==4)return erro('O código tem 4 letras.');fechaPeer();limpaSala();papel='b';cod=c;est='liga';desenha();var id=lig,k=0;
 carrega(function(){turn(function(ice){if(id!==lig)return;var p=peer=new Peer(opt(ice)),tl;teima(p);function liga(){clearTimeout(tl);if(p!==peer||O.vivo)return;if(k++>12){fechaPeer();return erro('Ainda não encontrei essa sala. Confirma o código e se o dono tem o jogo aberto.')}var h=host;if(h)try{h.close()}catch(e){}var x=host=p.connect(PFX+c,{reliable:true});x.on('open',function(){if(x!==host)return;ult=Date.now();nonce='';for(var i=0;i<24;i++)nonce+=LE[Math.floor(Math.random()*LE.length)];envia(x,{t:'ola',av:B.meu(),nk:B.g.nk,id:B.g.id,ch:nonce})});x.on('data',function(m){if(x===host)recebeColega(m)});x.on('close',function(){if(x===host&&O.vivo)acaba('A ligação à sala caiu. O código continua a servir.')});x.on('error',function(){});tl=setTimeout(liga,9000)}
  p.on('open',liga);p.on('error',function(e){if(p!==peer)return;if(e.type==='peer-unavailable'){clearTimeout(tl);tl=setTimeout(liga,2500);return}if(!O.vivo&&k<2){fechaPeer();erro('Não consegui ligar. Vê se há internet e tenta outra vez.')}})})})}
document.addEventListener('visibilitychange',function(){if(!document.hidden){ult=Date.now();for(var i in cs)cs[i].c.ult=ult;if(peer&&peer.disconnected&&!peer.destroyed)try{peer.reconnect()}catch(e){}}});
// ---------- painel ----------
function erro(t){est='';msgE=t||'Este tablet não conseguiu preparar o jogo com amigos.';desenha()}
function vai(i){var e=O.ent[i];if(!e||!e.id)return;if(!JUNTOS[e.id]){B.fecha();return B.msg('Está num jogo a solo. Espera na praça.')}var d=e.id==='ilha'?(typeof e.arg==='number'?e.arg:i):e.arg;if(e.id==='torre')d=B.lim(d|0,0,B.NIVEIS.length-1);B.ir(e.id,e.id==='ilha'&&d===eu?undefined:d)}
function el(tag,cls,t){var e=document.createElement(tag);if(cls)e.className=cls;if(t!==undefined)e.textContent=t;return e}
function bt(t,c,f){var e=el('button',c.length<2?'bot '+c:c,t);e.addEventListener('click',function(){B.ligaSom();B.som('clique');f(e)});return e}
function campo(id,mx,rot){var i=el('input');i.id=id;i.maxLength=mx;i.setAttribute('autocomplete','off');i.setAttribute('autocapitalize','characters');i.setAttribute('aria-label',rot);i.addEventListener('keydown',function(e){e.stopPropagation()});i.addEventListener('keyup',function(e){e.stopPropagation()});return i}
var pedeAdm=false,dica='';
function desenha(){var d=$('onc'),sc=d.parentNode.scrollTop;d.innerHTML='';function p(t){return d.appendChild(el('p','',t))}
 if(O.vivo){p(papel==='a'?'Sala '+cod+'. Toca num colega para ires ter com ele.':'Estás ligado! Toca em alguém para ires ter com essa pessoa.');todos(function(e,i){var b=bt((papel==='b'&&i===0&&O.adm?'👑 ':'🏃 ')+nome(e.nk),'jog',function(){vai(i)});b.appendChild(el('small','',papel==='b'&&i===0?'dono da sala':CARGO[e.cg||0][0]));d.appendChild(b)});
  if(papel==='b')d.appendChild(bt('🏝 Visitar a ilha do dono','a',function(){B.ir('ilha',0)}));
  if(papel==='b'&&O.cargo>=1)d.appendChild(bt('🎉 Lançar festa','a',function(){O.manda2({t:'pede',k:'festa'});B.fecha()}));if(papel==='b'&&O.cargo>=3)d.appendChild(bt('🪙 Chuva de moedas','a',function(){O.manda2({t:'pede',k:'chuva'});B.fecha()}));
  if(papel==='a')d.appendChild(bt('📨 Convidar mais','v',convida));d.appendChild(bt(papel==='a'?'Fechar sala':'Sair da sala','c',function(){acaba('Saíste do jogo com amigos.')}))}
 else if(est==='cria'||est==='liga'){p(est==='cria'?'A abrir a sala...':'À procura da sala '+cod+'...');d.appendChild(bt('Cancelar','c',function(){fechaPeer();est='';desenha()}));return}
 else if(est==='sala'){p('Diz este código aos teus amigos, ou envia-lhes o convite. Cabem '+(MAXJ+1)+' na sala.');var c=el('div','',cod);c.id='cod';d.appendChild(c);d.appendChild(bt('📨 Enviar convite','v',convida));d.appendChild(bt('Continuar a jogar','a',function(){B.fecha()}));d.appendChild(bt('Fechar sala','c',function(){fechaPeer();est='';desenha()}))}
 else{if(msgE){p(msgE).id='one';msgE=''}
  p('Só entra quem tiver o teu código. Não há conversa escrita nem nomes reais.');d.appendChild(bt('🔑 Criar sala','v',function(){tent=0;abreSala()}));d.appendChild(bt('🎲 '+nome(B.g.nk),'c',function(b){B.g.nk=[Math.floor(Math.random()*ANI.length),Math.floor(Math.random()*QUA.length)];B.grava();b.textContent='🎲 '+nome(B.g.nk)}));d.appendChild(el('hr'));p('Já tens um código?');var i=campo('oni',4,'Código da sala');if(convite)i.value=convite;d.appendChild(i);d.appendChild(bt('Entrar','a',function(){entra(i.value)}))}
 painelAdm(d);d.parentNode.scrollTop=sc}
O.manda2=function(m){envia(host,m)};
function convida(b){var o={title:'Planeta Bloco',text:'Vem jogar comigo ao Planeta Bloco! Código: '+cod,url:location.origin+location.pathname+'?sala='+cod};if(navigator.share)navigator.share(o).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(o.text+' '+o.url).then(function(){b.textContent='✔ Convite copiado'})}
function painelAdm(d){var a=el('div');a.id='adm';if(papel==='b'&&O.vivo)return;d.appendChild(a);
 if(!priv){if(!pedeAdm){a.appendChild(bt('👑 Sou o administrador','lig',function(){pedeAdm=true;desenha()}));return}a.appendChild(el('p','','Escreve o código de administrador. Só é preciso uma vez neste tablet.'));var i=campo('admc',16,'Código de administrador');a.appendChild(i);a.appendChild(bt('Confirmar','a',function(b){b.textContent='A confirmar...';desbloqueia(i.value,function(ok){if(ok){pedeAdm=false;B.som('festa');desenha();B.msg('Modo administrador ligado neste tablet.');if(papel==='a'&&est==='sala')abreSala()}else{b.textContent='Confirmar';dica='Esse código não está certo. Confirma letra a letra.';desenha()}})}));if(dica){a.appendChild(el('p','',dica)).id='one';dica=''}return}
 a.appendChild(el('h3','','👑 Administrador: a quem?'));var l=a.appendChild(el('div','chs'));function ch(v,t){l.appendChild(bt(t,'ch'+(alvo===v?' on':''),function(){alvo=v;desenha()}))}ch('eu','Eu');if(papel==='a'&&O.vivo){ch('todos','Todos');todos(function(e,i){ch(i,nome(e.nk))})}
 function grupo(t,x){a.appendChild(el('h3','',t));var g=a.appendChild(el('div','chs'));x.forEach(function(q){g.appendChild(bt(q[0],'ch'+(q[2]?' '+q[2]:''),function(b){q[1]();if(!q[3]){var o=b.textContent;b.textContent='✔ Feito';setTimeout(function(){b.textContent=o},900)}}))})}
 function pd(k,v){return function(){poder(alvo,{k:k,v:v,m:mot})}}var col=alvo!=='eu';
 if(col){grupo('Porquê?',MOT.map(function(t,i){return[t,function(){mot=i;desenha()},mot===i?'on':'',1]}));
  grupo('Prémios para crescer',[['🪙 10 moedas',pd('moedas',0),'p'],['🪙 25',pd('moedas',1),'p'],['🪙 50',pd('moedas',2),'p'],['⭐ Fábrica: 5 minutos',pd('estrelas'),'p'],['✨ Auréola',pd('item',0),'p'],['🦸 Capa dourada',pd('item',1),'p'],['💫 Pó de estrelas',pd('item',2),'p']]);
  if(typeof alvo==='number'&&O.ent[alvo])grupo('Cargo',CARGO.map(function(c,i){return[c[0],function(){daCargo(alvo,i)},(O.ent[alvo].cg||0)===i?'on':'',1]}))}
 grupo('Poderes',[['🔎 Mini',pd('tam',1)],['🦕 Gigante',pd('tam',2)],['🦘 Supersalto',pd('salto',1)],['⚡ Supervelocidade',pd('vel',1)],['🌙 Lua',pd('lua',1)],['↩ Tudo normal',pd('normal')]]);
 grupo('Na praça',[['🎉 Festa',function(){poder(O.vivo?'todos':'eu',{k:'festa'});B.fecha()},'',1],['🪙 Chuva de moedas',function(){poder(O.vivo?'todos':'eu',{k:'chuva'});B.fecha()},'',1]].concat(O.vivo?[['📣 Chamar todos',function(){difunde({t:'pod',k:'vem'})}]]:[]).concat(typeof alvo==='number'?[['🚪 Terminar a visita',function(){var q=cs[alvo],i=alvo;if(q){banidos[q.id]=1;envia(q.c,{t:'fora'});setTimeout(function(){sai(i)},300)}},'',1]]:[]));
 a.appendChild(bt('Desligar o modo administrador neste tablet','lig',function(){priv=null;delete B.g.adm;B.grava();normal();if(papel==='a'&&peer)acaba('Modo administrador desligado.');else desenha()}))}
$('bamigo').addEventListener('click',function(){B.som('clique');desenha();B.abre('online')});
REAC.forEach(function(r,i){var b=el('button','',r);b.addEventListener('click',function(){O.manda({t:'e',e:i});B.j.danca=i===4||i===2?1:0;B.som('clique')});$('reac').appendChild(b)});
var convite=(location.search.match(/[?&]sala=([A-Za-z]{4})\b/)||[])[1]||'';if(convite){convite=convite.toUpperCase();desenha();B.abre('online')}
O.teste={abreSala:abreSala,entra:entra,aplica:aplica,recebeColega:recebeColega,desbloqueia:desbloqueia,daCargo:daCargo,cs:function(){return cs},cod:function(){return cod},sai:acaba,eu:function(){return eu}};
})();
