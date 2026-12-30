// Planeta Bloco · jogo: ciclo principal, menus, guarda-roupa e medalhas
(function(){
'use strict';
var PN=['inicio','torres','fim','roupa','medalhas','online'];var $=function(i){return document.getElementById(i)},T=B.T,J,pausa=true,tr=0;
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!==undefined)e.innerHTML=html;return e}
function toque(e,f){e.addEventListener('click',function(ev){ev.preventDefault();B.ligaSom();f(ev)})}
B.hud=function(t){$('hud').textContent=t;$('hud').style.display=t?'block':'none'};
var tm;B.msg=function(t,s){var m=$('msg');m.textContent=t;m.className='on';clearTimeout(tm);tm=setTimeout(function(){m.className=''},(s||3.2)*1000)};
var tg;B.grande=function(t){var m=$('grande');m.textContent=t;m.className='';void m.offsetWidth;m.className='on';clearTimeout(tg);tg=setTimeout(function(){m.className=''},950)};
var pv=new T.Vector3(),falante=null;B.balao=function(e){falante=e};
function balao(){var b=$('balao');if(!falante||pausa||!B.w.npc){b.style.display='none';return}pv.set(falante.x,falante.y+3.1,falante.z).project(B.cam);if(pv.z>1){b.style.display='none';return}if(b.q!==falante){b.q=falante;b.textContent=falante.frase}b.style.display='block';b.style.left=B.lim((pv.x+1)/2*innerWidth,130,innerWidth-130)+'px';b.style.top=Math.max(120,(1-pv.y)/2*innerHeight)+'px'}
// ---------- mudar de mundo ----------
B.renasce=function(){var s=B.w.spawn;J.x=s.x;J.y=s.y+.05;J.z=s.z;J.vx=J.vy=J.vz=J.ex=J.ez=0;J.chao=null;J.ang=Math.PI+s.a;B.v.a=s.a;B.faisca(s.x,s.y+1,s.z,['#fff','#9fe3ff'],12,3)};
function vesteJ(){if(J&&J.g){J.g.parent&&J.g.parent.remove(J.g);J.g.larga()}J.g=B.boneco(B.meu());B.cena.add(J.g)}
B.ir=function(n,a){if(tr)return;tr=1;B.solta();fecha();$('veu').className='on';setTimeout(function(){troca(n,a);$('veu').className='';tr=0},330)};
function troca(n,a){B.hud('');$('barra').style.display='none';falante=null;$('msg').className='';var w=B.MUNDOS[n](a);w.id=n;w.arg=a;B.poe(w);J.preso=0;J.danca=0;J.toque=0;B.v.p=n==='praca'?.3:.42;B.v.livre=0;B.renasce();B.camara(J,0,true);
 $('bacao').style.display=w.accao?'flex':'none';$('bcasa').style.display=n==='praca'?'none':'flex';document.body.setAttribute('data-m',n);B.rato=w.toque||null;pausa=false;if(w.entra)w.entra();if(w.mostra)w.mostra()}
// ---------- painéis ----------
function abre(id){B.solta();pausa=true;PN.forEach(function(p){$(p).style.display=p===id?'flex':'none'});document.body.classList.add('painel')}
function fecha(){PN.forEach(function(p){$(p).style.display='none'});document.body.classList.remove('painel');pausa=false;if(B.w)B.w.camara=null}
B.escolheTorre=function(){var l=$('ltorres');l.innerHTML='';B.NIVEIS.forEach(function(n,i){var r=B.g.rec['torre_'+n.id],b=el('button','cartao','<b>'+n.n+'</b><span>'+n.d+'</span><i>'+(n.id==='dia'?(B.g.rec.diaFeito===B.hoje()?'✔ Já o subiste hoje':'🎁 +15 moedas'):r?'⏱ O teu tempo: '+r+' s':'Por explorar')+'</i>');b.style.background=n.cor;toque(b,function(){B.som('clique');B.ir('torre',i)});l.appendChild(b)});abre('torres')};
B.fim=function(o){B.moedas(o.m);B.som('festa');J.danca=2;B.grande('🎉');setTimeout(function(){$('ft').textContent=o.t;$('fl').innerHTML=o.l.map(function(x){return'<div><span>'+x[0]+'</span><b>'+x[1]+'</b></div>'}).join('');$('ff').textContent=o.f;$('fm').textContent='+'+o.m+' moedas pelo teu esforço';var b=$('fb');b.innerHTML='';
  function bt(t,c,f){var e=el('button','bot '+c,t);toque(e,function(){B.som('clique');f()});b.appendChild(e)}
  bt('🔁 Outra vez','v',function(){B.ir(o.outra[0],o.outra[1])});if(o.prox)bt('⬆ Próximo','a',function(){B.ir(o.prox[0],o.prox[1])});bt('🏠 Praça','c',function(){B.ir('praca')});abre('fim')},1500)};
B.abre=abre;B.fecha=fecha;
// ---------- guarda-roupa ----------
var aba='camisola',prova=null;
function roupa(){prova=B.meu();abre('roupa');desenhaRoupa();var w=B.w;J.danca=0;w.camara=function(c){var r=innerWidth>innerHeight,k=J.ang;B.v.x=J.x;B.v.y=J.y+1.5;B.v.z=J.z;var fx=Math.sin(k+vr),fz=Math.cos(k+vr),q=r?1.35:0;c.position.set(J.x+fx*4.4-fz*-q,J.y+1.7,J.z+fz*4.4-fx*q);c.lookAt(J.x-fz*-q,J.y+(r?1.15:.35),J.z-fx*q)}}
var vr=.35;
function desenhaRoupa(){var a=$('abas'),g=$('artigos');a.innerHTML='';g.innerHTML='';for(var k in B.CAT)(function(k){var b=el('button','aba'+(k===aba?' on':''),B.CAT[k].n);toque(b,function(){aba=k;vr=k==='costas'?2.6:.35;B.som('clique');desenhaRoupa()});a.appendChild(b)})(k);
 B.CAT[aba].l.forEach(function(x){var id=x[0],vip=x[2]==='vip',pr=x[2]||0,tem=!pr||B.g.tem[aba+'_'+id]||vip&&B.on&&B.on.admin(),cor=/^#/.test(x[1]),b=el('button','art'+(B.meu()[aba]===id?' on':''),(cor?'<em style="background:'+x[1]+'"></em>':'<strong>'+x[1]+'</strong>')+(tem?'':'<i>'+(vip?'👑 Prémio':'🪙 '+pr)+'</i>'));
  toque(b,function(){if(!tem&&vip){B.som('bip');prova=B.meu();prova[aba]=id;veste(prova);$('dicar').textContent='Este não se compra: é um prémio que só o administrador dá.';return}if(!tem){if(B.g.moedas<pr){B.som('bip');prova=B.meu();prova[aba]=id;veste(prova);$('dicar').textContent='Faltam '+(pr-B.g.moedas)+' moedas. Ganham-se a tentar, mesmo quando não corre bem. Por agora, fica só a prova.';return}B.moedas(-pr);B.g.tem[aba+'_'+id]=1;B.som('festa')}else B.som('clique');B.g.av[aba]=id;B.conta('roupa');B.grava();$('dicar').textContent='';veste(B.meu());desenhaRoupa()});g.appendChild(b)})}
function veste(o){if(J.g){B.cena.remove(J.g);J.g.larga()}J.g=B.boneco(o);B.cena.add(J.g)}
// ---------- medalhas de esforço ----------
var MED=[['quedas',10,'Levanta-te','Levantar-te de 10 quedas'],['quedas',50,'Nunca desisto','Levantar-te de 50 quedas'],['torres',1,'Primeira subida','Subir uma torre até ao fim'],['torres',10,'Explorador do céu','Subir 10 torres'],['remates',25,'Pé quente','Tentar 25 remates'],['remates',150,'Treino a sério','Tentar 150 remates'],['chao',5,'Pés ligeiros','Jogar 5 vezes ao Chão Fugidio'],['contas',10,'Paro e penso','Resolver 10 pontes de contas'],['blocos',50,'Construtor','Pôr 50 blocos'],['blocos',400,'Arquiteto','Pôr 400 blocos'],['saltos',500,'Pernas de mola','Dar 500 saltos'],['moedasc',60,'Olho vivo','Apanhar 60 moedas pelo caminho'],['maquinas',10,'Mãos à obra','Montar 10 peças na fábrica'],['encomendas',10,'Bom de contas','Resolver 10 encomendas'],['sustos',20,'Cabeça fria','Enfrentar 20 sustos'],['amigos',1,'Trabalho de equipa','Jogar com um amigo'],['premios',3,'Bom companheiro','Receber 3 prémios do administrador'],['melhorias',25,'Sempre a crescer','Fazer 25 melhorias na fábrica']];
B.verMedalhas=function(){MED.forEach(function(m,i){if(!B.g.med[i]&&(B.g.cont[m[0]]||0)>=m[1]){B.g.med[i]=1;B.moedas(15);setTimeout(function(){B.msg('🏅 Medalha "'+m[2]+'": +15 moedas pela tua persistência',5);B.som('festa')},600)}})};
function medalhas(){$('lmed').innerHTML=MED.map(function(m,i){var c=Math.min(m[1],B.g.cont[m[0]]||0);return'<div class="med'+(B.g.med[i]?' on':'')+'"><u>'+(B.g.med[i]?'🏅':'⚪')+'</u><b>'+m[2]+'</b><span>'+m[3]+'</span><p><s style="width:'+c/m[1]*100+'%"></s></p><small>'+c+' / '+m[1]+'</small></div>'}).join('');abre('medalhas')}
// ---------- barra de construção ----------
B.barra=function(w){var b=$('blocos'),f=$('ferr');$('barra').style.display='flex';b.innerHTML='';f.innerHTML='';var lp=0;
 function mostra(){var s=w.estado();[].forEach.call(b.children,function(e){e.classList.toggle('on',s.modo==='por'&&+e.getAttribute('data-i')===s.sel)});[].forEach.call(f.children,function(e){e.classList.toggle('on',e.getAttribute('data-m')===s.modo)})}
 B.BLOCOS.map(function(x,i){return[i,x[0],x[1]]}).concat([[100,'Árvore','#3fae49','🌳'],[101,'Casa','#c65b45','🏠']]).forEach(function(x){var e=el('button','blo',x[3]||(x[0]===17?'⤴':''));e.style.background=x[2];e.setAttribute('data-i',x[0]);e.setAttribute('aria-label',x[1]);toque(e,function(){w.escolhe(x[0]);B.som('clique');mostra()});b.appendChild(e)});
 [['por','🧱','Pôr'],['tirar','⛏️','Tirar'],['andar','🚶','Andar'],['','↩','Desfazer'],['','💡','Ideia'],['','🗑','Limpar']].forEach(function(x){var e=el('button','fer','<b>'+x[1]+'</b>'+x[2]);if(x[0])e.setAttribute('data-m',x[0]);toque(e,function(){B.som('clique');if(x[0])w.modo(x[0]);else if(x[2]==='Desfazer')w.desfaz();else if(x[2]==='Ideia')w.ideia();else if(Date.now()-lp<3000){lp=0;w.limpa()}else{lp=Date.now();B.msg('Toca outra vez em Limpar para tirares todos os blocos.')}mostra()});f.appendChild(e)});mostra()};
// ---------- botões ----------
function prime(id,f,l){var b=$(id),d=function(e){e.preventDefault();b.classList.add('p');B.ligaSom();f()},u=function(e){e.preventDefault();b.classList.remove('p');if(l)l()};b.addEventListener('touchstart',d,{passive:false});b.addEventListener('touchend',u,{passive:false});b.addEventListener('touchcancel',u,{passive:false});b.addEventListener('mousedown',d);b.addEventListener('mouseup',u);b.addEventListener('mouseleave',function(){b.classList.remove('p');if(l)l()})}
prime('bsalto',function(){B.saltar();B.i.arr=1},function(){B.i.arr=0});prime('bacao',function(){if(!pausa&&B.w.accao)B.w.accao()});
toque($('bcasa'),function(){B.som('clique');B.ir('praca')});toque($('broupa'),function(){B.som('clique');roupa()});toque($('bmed'),function(){B.som('clique');medalhas()});
toque($('bsom'),function(){B.g.som=B.g.som?0:1;B.grava();som();B.som('clique')});function som(){$('bsom').textContent=B.g.som?'🔊':'🔇'}som();
toque($('jogar'),function(){B.som('festa');fecha();B.msg('Mexe o dedo do lado esquerdo para andar. Entra num portal!',6)});toque($('vestir'),function(){roupa()});
[].forEach.call(document.querySelectorAll('.fechar'),function(b){toque(b,function(){B.som('clique');var f=b.parentNode.parentNode.id;if(f==='roupa'){vesteJ();if(B.on)B.on.mandaAv();$('dicar').textContent=''}fecha();if(f==='torres'){J.z+=3;J.vz=0}})});
document.addEventListener('contextmenu',function(e){e.preventDefault()});document.addEventListener('gesturestart',function(e){e.preventDefault()});
document.addEventListener('visibilitychange',function(){B.solta();ult=0});
// ---------- ciclo ----------
var PF=1/60,ac=0,ult=0,qr=0;
function passo(dt){var w=B.w,I=B.i,m=Math.sqrt(I.x*I.x+I.y*I.y);if(m>1){I.x/=m;I.y/=m;m=1}
 var a=B.v.a,ix=J.danca>0?0:I.x,iy=J.danca>0?0:I.y,dx=-Math.sin(a)*iy+Math.cos(a)*ix,dz=-Math.cos(a)*iy-Math.sin(a)*ix,k=J.chao?(w.gelo?.03:.25):.12;if(m<.12)dx=dz=0;
 J.vx+=(dx*B.VEL*(J.pv||1)-J.vx)*k;J.vz+=(dz*B.VEL*(J.pv||1)-J.vz)*k;if(m>.12&&!(J.danca>0))J.ang=B.vira(J.ang,Math.atan2(dx,dz),dt*13);
 if(I.salto>0){I.salto-=dt;if(J.chao||J.ar<.1&&J.vy<=0){J.vy=B.SALTO*(J.ps||1);J.chao=null;J.ar=.2;I.salto=0;B.som('salto');B.conta2('saltos')}}
 if(w.passo)w.passo(dt);if(J.preso)return;var ch=J.chao,v0=J.vy;B.move(J,dt,w);if(!ch&&J.chao&&v0<-8)B.faisca(J.x,J.y+.1,J.z,['#ffffff','#e8d9b8'],6,1.6);
 if(J.danca>0)J.danca-=dt;
 for(var i=0;i<w.zonas.length;i++){var z=w.zonas[i],d=B.toca(J,z);if(d&&(!z.dentro||z.sempre)){z.dentro=true;z.f();if(B.w!==w||pausa)return;if(z.sempre)break}else if(!d)z.dentro=false}
 for(i=w.moedas.length-1;i>=0;i--){var q=w.moedas[i].position;if(Math.abs(q.x-J.x)<.9&&Math.abs(q.z-J.z)<.9&&q.y>J.y-.5&&q.y<J.y+2.3){w.g.remove(w.moedas[i]);w.moedas.splice(i,1);B.moedas(1);B.conta('moedasc');B.som('moeda');B.faisca(q.x,q.y,q.z,['#ffcf24','#fff3b0'],7,2.5)}}
 if(J.y<w.fundo){B.som('cair');if(w.caiu)w.caiu();else B.renasce()}}
var cs=0;B.conta2=function(k){B.g.cont[k]=(B.g.cont[k]||0)+1;if(++cs%10===0){B.verMedalhas();B.grava()}};
function quadro(t){requestAnimationFrame(quadro);if(!ult)ult=t;var dt=Math.min(.1,(t-ult)/1000);ult=t;if(!B.w)return;
 if(!pausa){ac+=dt;var n=0;while(ac>=PF&&n++<6){passo(PF);ac-=PF;if(pausa)break}if(n>6)ac=0}
 J.g.position.set(J.x,J.y,J.z);J.g.rotation.y=J.ang;J.g.visible=!J.preso;J.g.scale.setScalar(J.esc||1);var vel=pausa?0:Math.sqrt(J.vx*J.vx+J.vz*J.vz);J.g.anima(dt,vel,!J.chao&&J.ar>.08,J.danca>0?'danca':'');B.poeSombra(J.s,J,B.w);
 var ra=B.RASTO[B.meu().rasto];qr+=dt;if(ra&&vel>3&&qr>.06){qr=0;B.faisca(J.x,J.y+.2,J.z,ra,1,1)}
 if(B.w.pinta)B.w.pinta(pausa?0:dt);for(var i=0;i<B.w.moedas.length;i++)B.w.moedas[i].rotation.y=t/420+i;
 if($('inicio').style.display!=='none'){var a=t/9000;B.cam.position.set(Math.sin(a)*27,13,Math.cos(a)*27);B.cam.lookAt(0,2,0)}else B.camara(J,dt);
 if(B.on)B.on.quadro(dt);balao();B.desenha(J,dt)}
B.passo=passo;B.pausado=function(){return pausa};
J=B.j=B.corpo(0,0,0);J.s=B.sombra();B.cena.add(J.s);vesteJ();$('nmoedas').textContent=B.g.moedas;troca('praca');abre('inicio');
var dm=location.search.match(/mundo=(\w+)(?:&n=(\d))?/);if(dm&&B.MUNDOS[dm[1]]){fecha();troca(dm[1],+(dm[2]||0))}
B.quadro=quadro;requestAnimationFrame(quadro);
})();
