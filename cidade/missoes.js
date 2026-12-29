// Motor das missões. Cada passo (k) tem: começa(p) e tick(p,dt) -> true quando acaba.
var Missoes=(function(){
'use strict';
var A=null,M=null,passos=[],ip=0,ps={},tempo=0,cache; // A = ponte para o jogo
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function baralha(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=ri(0,i),t=a[i];a[i]=a[j];a[j]=t}return a}
function L(k){return{x:LUGAR[k].p[0],z:LUGAR[k].p[1]}}
function dist(o){return Math.hypot(A.J.x-o.x,A.J.z-o.z)}
function vel(){return A.J.carro?Math.abs(A.J.carro.v):0}
function conta(n){var a,b,c,r,q,d;if(n===1){a=ri(6,9);b=ri(4,9);r=a*b;q=a+' × '+b;d=a+' × '+b+' é o mesmo que '+a+' × '+(b-1)+' e mais '+a+'.'}
 else if(n===2){a=ri(4,9);r=ri(6,12);q=(a*r)+' ÷ '+a;d='Que número vezes '+a+' dá '+(a*r)+'?'}
 else{a=ri(3,9);b=ri(5,9);c=ri(5,25);r=a*b+c;q=a+' × '+b+' + '+c;d='Faz primeiro '+a+' × '+b+' e só depois soma '+c+'.'}
 var o=[r],e=baralha(n===1?[r+a,r-a,r+1,r-2,r+10]:[r+1,r-1,r+2,r+10,r-2]);while(o.length<3)o.push(e.pop());return{q:q,r:r,d:d,o:baralha(o)}}
var K={
 ir:{ini:function(p){ps.l=L(p.a);A.alvo(p.oculto?null:ps.l,LUGAR[p.a].i);ps.t=0;if(p.gente){ps.b=A.espera(ps.l)}if(p.segue)A.segue(true)},
  tick:function(p,dt){ps.t+=dt;if(p.v&&(!A.J.carro||A.J.carro.tipo!==p.v)){if(!ps.fora){ps.fora=1;A.alvo(A.veiculo,'🚍');A.tarefa('Volta ao '+CARROS[p.v].n.toLowerCase())}return false}if(ps.fora){ps.fora=0;A.alvo(ps.l,LUGAR[p.a].i);A.tarefa(p.t)}
   if(p.oculto&&ps.t>50&&!ps.dica){ps.dica=1;A.dica('Mostrar o caminho',function(){A.alvo(ps.l,LUGAR[p.a].i)})}
   if(dist(ps.l)<8&&vel()<5){if(p.gente){A.sobe(ps.b);A.aviso('Entrou! Obrigado pela boleia')}else A.aviso(p.oculto?'É aqui mesmo! Bem lido no mapa':'Chegaste!');return true}return false}},
 veiculo:{ini:function(p){A.missaoCarro(p.v,LUGAR[p.a].p);A.alvo(A.veiculo,'🚍')},tick:function(p){return A.J.carro===A.veiculo}},
 escolher:{ini:function(p){var q=ps.q=conta(p.n),s=baralha(Object.keys(LUGAR).filter(function(k){var d=dist(L(k));return k!=='praia'&&d>45&&d<240})).slice(0,3);ps.p=q.o.map(function(v,i){var l=L(s[i]);l.v=v;l.f=A.farol(l,String(v));return l});A.tarefa('Carta '+p.n+' de 3 · Porta '+q.q);A.alvo(null);A.mapaExtra(ps.p)},
  tick:function(p){for(var i=0;i<ps.p.length;i++){var o=ps.p[i];if(o.f&&dist(o)<7.5&&vel()<6){A.tiraFarol(o.f);o.f=null;if(o.v===ps.q.r){A.aviso(ps.q.q+' = '+ps.q.r+'. Carta entregue!');ps.p.forEach(function(x){if(x.f)A.tiraFarol(x.f)});A.mapaExtra([]);return true}Som.nao();A.tenta();A.aviso('Ainda não é esta porta. '+ps.q.d);A.tarefa('Porta '+ps.q.q,ps.q.d);A.mapaExtra(ps.p.filter(function(x){return x.f}))}}return false}},
 pontos:{ini:function(p){ps.i=0;ps.go=function(){var n=p.p[ps.i];ps.l={x:RX(n[0]),z:RZ(n[1])};A.alvo(ps.l,'🏁');A.arco(ps.l,p.p[ps.i+1]?{x:RX(p.p[ps.i+1][0]),z:RZ(p.p[ps.i+1][1])}:null);A.tarefa('Arco '+(ps.i+1)+' de '+p.p.length)};ps.go();ps.crono=1},
  tick:function(p){if(dist(ps.l)<9){Som.moeda();ps.i++;if(ps.i>=p.p.length){A.arco(null);return true}ps.go()}return false}},
 recolher:{ini:function(p){ps.g=[];for(var i=0;i<p.n;i++){var z=p.zona,o={x:z[0]-z[2]/2+z[2]*(i+Math.random()*.7)/p.n,z:z[1]+(Math.random()-.5)*z[3]};o.m=A.garrafa(o);ps.g.push(o)}ps.n=0;A.alvo(null);A.tarefa(p.t,'0 de '+p.n);A.mapaExtra(ps.g)},
  tick:function(p){ps.g=ps.g.filter(function(o){if(dist(o)<1.7){A.tira(o.m);ps.n++;Som.moeda();A.tarefa(p.t,ps.n+' de '+p.n);return false}return true});A.mapaExtra(ps.g);return !ps.g.length}},
 golos:{ini:function(p){ps.n=0;ps.rem=0;A.alvo({x:RX(5),z:(RZ(0)+RZ(1))/2},'⚽');A.tarefa(p.t,'0 de '+p.n)},golo:function(p){ps.n++;A.tarefa(p.t,ps.n+' de '+p.n)},tick:function(p){return ps.n>=p.n}},
 saltos:{ini:function(p){ps.s=0;A.alvo(null);A.tarefa(p.t,'0,0 de '+p.n+' segundos')},salto:function(p,s){ps.s+=s;A.tarefa(p.t,Math.min(p.n,ps.s).toFixed(1).replace('.',',')+' de '+p.n+' segundos')},tick:function(p){return ps.s>=p.n}},
 procurar:{ini:function(p){var z=p.zona;for(var i=0;i<30;i++){ps.l={x:z[0]+(Math.random()*2-1)*z[2],z:z[1]+(Math.random()*2-1)*z[3]};if(dist(ps.l)>22&&A.livre(ps.l))break}A.poeCao(ps.l);A.alvo(null);A.mapaExtra([{x:z[0],z:z[1],r:52}]);ps.b=0},
  tick:function(p,dt){var d=dist(ps.l);ps.b-=dt;if(ps.b<=0){Som.coracao();ps.b=Math.max(.25,d/28);A.tarefa(p.t,d<8?'Quente! Está mesmo aqui':d<20?'Morno, estás a chegar perto':d<40?'Frio, continua a procurar':'Muito frio, experimenta outro lado')}if(d<2.4&&!A.J.carro){Som.latido();A.aviso('Encontraste o Pipoca!');A.mapaExtra([]);return true}return false}},
 apagar:{ini:function(p){ps.l=L(p.a);ps.f=100;A.alvo(ps.l,'🔥');A.fumo(ps.l,1)},tick:function(p,dt){var ok=A.J.carro&&A.J.carro.tipo==='bombeiros'&&dist(ps.l)<17;A.agua(ok);if(A.veiculo&&(!A.J.carro||A.J.carro!==A.veiculo)){A.tarefa('Volta ao carro dos bombeiros');ps.f0=null}else{var f=Math.ceil(ps.f/10)*10;if(f!==ps.f0||ok!==ps.ok){ps.f0=f;ps.ok=ok;A.tarefa(p.t,ok?'Carrega na água · falta '+f+'%':'')}}if(ok&&A.jorra(ps.l)){ps.f-=dt*26;A.fumo(ps.l,ps.f/100)}if(ps.f<=0){A.fumo(null);A.agua(false);A.aviso('Apagado!');return true}return false}},
 pergunta:{ini:function(p){A.pergunta(p,function(){ps.ok=1})},tick:function(){return ps.ok}}
};
function expande(m){var o=[];m.passos.forEach(function(p){if(p.k!=='taxi'){o.push(p);return}
 var s=baralha(Object.keys(LUGAR).filter(function(k){return dist(L(k))>50&&k!=='praia'})),a=s[0],b=s.filter(function(k){return k!==a&&Math.hypot(LUGAR[k].p[0]-LUGAR[a].p[0],LUGAR[k].p[1]-LUGAR[a].p[1])>100})[0]||s[1],c=ri(3,17)+(Math.random()<.5?.5:0),n=c<10&&Math.random()<.6?10:20,e=function(v){return v.toFixed(2).replace('.',',')+' €'},t=n-c;
 o.push({k:'ir',a:a,gente:1,t:'Apanha o passageiro: '+LUGAR[a].n},{k:'ir',a:b,t:'Leva o passageiro: '+LUGAR[b].n},{k:'pergunta',q:'A viagem custa '+e(c)+'. O passageiro paga com uma nota de '+n+' €. Quanto dás de troco?',r:e(t),o:baralha([e(t),e(t+1),e(Math.abs(t-.5)||1.5)]),d:'Conta a subir: de '+e(c)+' até ao euro certo, e depois até '+n+' €.'})});return o}
function passo(){ps={};var p=passos[ip];A.tarefa(p.t||'');K[p.k].ini(p)}
return{liga:function(a){A=a},get atual(){return M},get tempo(){return tempo},get crono(){return !!ps.crono},get passo(){return passos[ip]},ps:function(){return ps},
 comeca:function(m){M=m;passos=expande(m);ip=0;tempo=0;passo()},
 para:function(){if(!M)return;if(ps.p)ps.p.forEach(function(x){if(x.f)A.tiraFarol(x.f)});if(ps.g)ps.g.forEach(function(o){A.tira(o.m)});if(ps.b&&ps.b.isObject3D)A.sobe(ps.b);M=null;ps={};A.limpa()},
 golo:function(){if(M&&K[passos[ip].k].golo)K[passos[ip].k].golo(passos[ip])},salto:function(s){if(M&&K[passos[ip].k].salto)K[passos[ip].k].salto(passos[ip],s)},
 tick:function(dt){if(!M)return;tempo+=dt;var p=passos[ip];if(K[p.k].tick(p,dt)){Som.ok();ip++;if(ip>=passos.length){var m=M,t=tempo;M=null;ps={};A.limpa();A.fim(m,t)}else passo()}}}
})();
