/* Mapa do Mundo da Bola — modo "Línguas do Mundo": que língua se fala em cada país,
   como se diz olá e obrigado, ouvir a voz de cada língua e carimbar o passaporte.
   Feedback de mindset de crescimento: elogia o esforço e o voltar a tentar. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
/* código: [língua, voz, olá (escrito), olá (dito), obrigado (escrito), obrigado (dito), preposição, curiosidade] */
var L={
pt:['Português','pt-PT','Olá','Olá','Obrigado','Obrigado','em','É a nossa língua! Fala-se em 9 países de 4 continentes.'],
es:['Espanhol','es-ES','Hola','Hola','Gracias','Gracias','em','É a segunda língua com mais falantes nativos do mundo.'],
fr:['Francês','fr-FR','Bonjour','Bonjour','Merci','Merci','em','Fala-se em muitos países de África, como o Senegal e a Costa do Marfim.'],
de:['Alemão','de-DE','Hallo','Hallo','Danke','Danke','na','Também se fala na Áustria e em parte da Suíça.'],
it:['Italiano','it-IT','Ciao','Ciao','Grazie','Grazie','em','«Ciao» serve para dizer olá e também adeus!'],
'gb-eng':['Inglês','en-GB','Hello','Hello','Thank you','Thank you','em','É a língua mais estudada do mundo. Golo diz-se «goal»!'],
nl:['Neerlandês','nl-NL','Hallo','Hallo','Dank je','Dank je','nos','Também se chama holandês. Fala-se ainda na Bélgica.'],
be:['Neerlandês e Francês','nl-BE','Hallo','Hallo','Dank je','Dank je','na','A Bélgica tem três línguas oficiais: neerlandês, francês e alemão.'],
hr:['Croata','hr-HR','Bok','Bok','Hvala','Hvala','na','«Hvala» quer dizer obrigado em croata e também em sérvio.'],
ch:['Alemão, Francês e Italiano','de-CH','Grüezi','Grüezi','Merci','Merci','na','A Suíça tem quatro línguas oficiais! A quarta é o romanche.'],
dk:['Dinamarquês','da-DK','Hej','Hej','Tak','Tak','na','«Hej» lê-se «rai». É muito parecido com o sueco.'],
pl:['Polaco','pl-PL','Cześć','Cześć','Dziękuję','Dziękuję','na','«Cześć» lê-se mais ou menos «tchéchtch».'],
se:['Sueco','sv-SE','Hej','Hej','Tack','Tack','na','Os suecos, dinamarqueses e noruegueses conseguem entender-se uns aos outros.'],
no:['Norueguês','nb-NO','Hei','Hei','Takk','Takk','na','O norueguês tem letras especiais como «ø» e «å».'],
at:['Alemão','de-AT','Servus','Servus','Danke','Danke','na','Na Áustria fala-se alemão, mas com palavras próprias, como «Servus».'],
gr:['Grego','el-GR','Yássou','Γειά σου','Efcharistó','Ευχαριστώ','na','O alfabeto grego tem letras como α (alfa) e β (beta). Daí vem a palavra «alfabeto»!'],
tr:['Turco','tr-TR','Merhaba','Merhaba','Teşekkürler','Teşekkürler','na','O turco escreve-se com o mesmo alfabeto que nós, com algumas letras extra.'],
rs:['Sérvio','sr-RS','Zdravo','Здраво','Hvala','Хвала','na','O sérvio pode escrever-se com dois alfabetos: o latino e o cirílico.'],
ua:['Ucraniano','uk-UA','Pryvit','Привіт','Diakuiu','Дякую','na','O ucraniano escreve-se com o alfabeto cirílico.'],
ie:['Inglês e Irlandês','en-IE','Dia duit','Dia duit','Go raibh maith agat','Go raibh maith agat','na','«Dia duit» é irlandês e quer dizer «Deus contigo». É assim que se diz olá!'],
cz:['Checo','cs-CZ','Ahoj','Ahoj','Děkuji','Děkuji','na','«Ahoj» lê-se «arói». Parece o que dizem os piratas!'],
br:['Português','pt-BR','Oi','Oi','Obrigado','Obrigado','no','No Brasil fala-se português, com um sotaque diferente do nosso.'],
ar:['Espanhol','es-AR','Hola','Hola','Gracias','Gracias','na','Na Argentina diz-se muitas vezes «che» para chamar um amigo.'],
uy:['Espanhol','es-UY','Hola','Hola','Gracias','Gracias','no','Fala-se espanhol, como em quase toda a América do Sul.'],
co:['Espanhol','es-CO','Hola','Hola','Gracias','Gracias','na','A Colômbia é o país com mais falantes de espanhol na América do Sul.'],
cl:['Espanhol','es-CL','Hola','Hola','Gracias','Gracias','no','No Chile também se falam línguas antigas, como o mapuche.'],
pe:['Espanhol e Quéchua','es-PE','Hola','Hola','Gracias','Gracias','no','O quéchua era a língua dos Incas e ainda hoje se fala no Peru.'],
ec:['Espanhol','es-EC','Hola','Hola','Gracias','Gracias','no','«Ecuador» quer dizer Equador: a linha que divide a Terra ao meio passa lá!'],
py:['Espanhol e Guarani','es-PY',"Mba'éichapa","Mba'éichapa",'Aguyje','Aguyje','no','No Paraguai quase toda a gente fala guarani, uma língua indígena.'],
us:['Inglês','en-US','Hi','Hi','Thanks','Thanks','nos','Nos Estados Unidos, futebol diz-se «soccer».'],
mx:['Espanhol','es-MX','Hola','Hola','Gracias','Gracias','no','O México é o país com mais falantes de espanhol do mundo!'],
ca:['Inglês e Francês','en-CA','Hello, bonjour','Hello, bonjour','Thank you, merci','Thank you, merci','no','No Canadá há duas línguas oficiais, por isso muitas pessoas dizem olá nas duas!'],
cr:['Espanhol','es-CR','Hola','Hola','Gracias','Gracias','na','Na Costa Rica diz-se «Pura vida!» para quase tudo: olá, obrigado e está tudo bem!'],
jm:['Inglês','en-GB','Hello','Hello','Thank you','Thank you','na','Na Jamaica também se fala patois. Para dizer «tudo bem?» diz-se «Wah gwaan?».'],
pa:['Espanhol','es-PA','Hola','Hola','Gracias','Gracias','no','O Canal do Panamá liga dois oceanos: o Atlântico e o Pacífico.'],
ma:['Árabe e Berbere','ar-MA','Salam','السلام عليكم','Shukran','شكرا','em','Em Marrocos também se fala francês. O árabe escreve-se da direita para a esquerda!'],
sn:['Francês','fr-SN','Bonjour','Bonjour','Merci','Merci','no','No Senegal fala-se também wolof. «Nanga def?» quer dizer «Como estás?».'],
eg:['Árabe','ar-EG','Ahlan','أهلا','Shukran','شكرا','no','Os antigos egípcios escreviam com desenhos chamados hieróglifos.'],
ng:['Inglês','en-NG','Hello','Hello','Thank you','Thank you','na','Na Nigéria falam-se mais de 500 línguas! Em iorubá, olá diz-se «Bawo».'],
gh:['Inglês','en-GB','Hello','Hello','Thank you','Thank you','no','No Gana fala-se também twi. «Akwaaba» quer dizer «bem-vindo».'],
cm:['Francês e Inglês','fr-FR','Bonjour','Bonjour','Merci','Merci','nos','Os Camarões têm duas línguas oficiais: francês e inglês.'],
ci:['Francês','fr-FR','Bonjour','Bonjour','Merci','Merci','na','Na Costa do Marfim fala-se francês e mais de 60 línguas locais.'],
dz:['Árabe e Berbere','ar-DZ','Salam','السلام عليكم','Shukran','شكرا','na','A Argélia é o maior país de África.'],
tn:['Árabe','ar-TN','Aslema','عسلامة','Shukran','شكرا','na','Na Tunísia, para dizer olá diz-se «Aslema».'],
za:['Zulu, Inglês e mais 10','zu-ZA','Sawubona','Sawubona','Ngiyabonga','Ngiyabonga','na','A África do Sul tem 12 línguas oficiais! «Sawubona» é zulu e quer dizer «eu vejo-te».'],
ao:['Português','pt-PT','Olá','Olá','Obrigado','Obrigado','em','Em Angola fala-se português e também línguas como o quimbundo.'],
mz:['Português','pt-PT','Olá','Olá','Obrigado','Obrigado','em','Em Moçambique fala-se português e mais de 40 línguas locais.'],
cv:['Português','pt-PT','Olá','Olá','Obrigado','Obrigado','em','Em Cabo Verde também se fala crioulo: «Modi bu sta?» quer dizer «Como estás?».'],
jp:['Japonês','ja-JP','Konnichiwa','こんにちは','Arigatō','ありがとう','no','O japonês usa três tipos de escrita ao mesmo tempo!'],
kr:['Coreano','ko-KR','Annyeong','안녕하세요','Gamsahamnida','감사합니다','na','O alfabeto coreano chama-se hangul e foi inventado por um rei.'],
sa:['Árabe','ar-SA','Marhaba','مرحبا','Shukran','شكرا','na','O árabe escreve-se da direita para a esquerda.'],
ir:['Persa','fa-IR','Salam','سلام','Merci','مرسی','no','Os iranianos também dizem «merci» para agradecer, tal como os franceses!'],
qa:['Árabe','ar-QA','Marhaba','مرحبا','Shukran','شكرا','no','O Catar organizou o Mundial de 2022.'],
cn:['Chinês (mandarim)','zh-CN','Nǐ hǎo','你好','Xièxie','谢谢','na','O chinês tem milhares de caracteres e é a língua com mais falantes nativos do mundo!'],
'in':['Hindi e Inglês','hi-IN','Namaste','नमस्ते','Dhanyavaad','धन्यवाद','na','Na Índia falam-se centenas de línguas. Namaste diz-se de mãos juntas.'],
au:['Inglês','en-AU',"G'day","G'day",'Cheers','Cheers','na','Na Austrália, para dizer olá diz-se muitas vezes «G\'day, mate!».'],
nz:['Inglês e Maori','en-NZ','Kia ora','Kia ora','Kia ora','Kia ora','na','«Kia ora» é maori e serve para olá e para obrigado!']
};
var COR={EU:'#2f80ed',AF:'#f2994a',SA:'#27ae60',NA:'#eb5757',AS:'#d4a017',OC:'#9b51e0'};
var R=window.PAISES_RAW||[];
var P=R.map(function(r,i){return{c:r[0],nome:r[2],cont:r[4],tier:r[5],num:i+1,L:L[r[0]]}}).filter(function(p){return p.L});
function flag(c){var b=(window.CDN&&CDN.bandeiras&&CDN.bandeiras[0])||'https://cdn.jsdelivr.net/npm/flag-icons@7.6.0/flags/4x3/';return b+c+'.svg'}
function img(c){return '<img src="'+flag(c)+'" alt="bandeira" draggable="false">'}
function baralha(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function espera(ms){return new Promise(function(r){setTimeout(r,ms)})}
function linguas(p){return p.L[0].replace(/ e mais 10$/,'').split(/, | e /)}
function partilha(a,b){var x=linguas(a),y=linguas(b);for(var i=0;i<x.length;i++)if(y.indexOf(x[i])>=0)return true;return false}
function est(){try{return JSON.parse(localStorage.getItem('mapa_bola_v1'))||{}}catch(e){return{}}}
var K='mapa_linguas_v1',E={selos:{},rondas:0,tent:0};
try{var o=JSON.parse(localStorage.getItem(K));if(o)for(var k in o)E[k]=o[k]}catch(e){}
function guarda(){try{localStorage.setItem(K,JSON.stringify(E))}catch(e){}}
var SELOS=[];(function(){var vis={};P.forEach(function(p){linguas(p).forEach(function(l){if(!vis[l]){vis[l]=1;SELOS.push({l:l,p:p})}})})})();
/* um selo por língua: a primeira vez que acerta num país onde ela se fala */

/* ---------- som e voz ---------- */
var AC=null;function ac(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tom(f,d,tp,v,at){var a=ac();if(!a||est().som===false)return;var t=a.currentTime+(at||0),o=a.createOscillator(),g=a.createGain();o.type=tp||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.2,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}
var SOM={certo:function(){tom(660,.12);tom(880,.12,0,.2,.1);tom(1320,.25,0,.2,.2)},quase:function(){tom(330,.2,'sine',.15);tom(262,.3,'sine',.15,.15)},carimbo:function(){tom(140,.15,'square',.2);tom(90,.2,'sine',.3,.02);[784,988,1175].forEach(function(f,i){tom(f,.3,0,.15,.15+i*.09)})},clique:function(){tom(900,.05,0,.1)}};
var VOZES=[];function carregaVozes(){try{VOZES=speechSynthesis.getVoices()||[]}catch(e){VOZES=[]}}
if('speechSynthesis' in window){carregaVozes();try{speechSynthesis.addEventListener('voiceschanged',carregaVozes)}catch(e){}}
function vozPara(lang){var l=lang.toLowerCase(),b=l.split('-')[0],v=null;
  for(var i=0;i<VOZES.length;i++){var x=(VOZES[i].lang||'').toLowerCase().replace('_','-');if(x===l){return VOZES[i]}if(!v&&x.split('-')[0]===b)v=VOZES[i]}return v}
function temVoz(lang){return !!vozPara(lang)}
function diz(txt,lang,rate){return new Promise(function(res){
  if(est().som===false||!('speechSynthesis' in window)){res();return}
  try{var u=new SpeechSynthesisUtterance(txt);u.lang=lang;var v=vozPara(lang);if(v)u.voice=v;u.rate=rate||.9;var fim=false,f=function(){if(!fim){fim=true;res()}};u.onend=f;u.onerror=f;setTimeout(f,Math.max(2500,txt.length*180));speechSynthesis.speak(u)}catch(e){res()}})}
function cala(){try{speechSynthesis.cancel()}catch(e){}}

/* ---------- desenhos ---------- */
function mascote(){return '<svg viewBox="0 0 120 120" class="lg-masc" aria-hidden="true"><defs><radialGradient id="lgB" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfd8e6"/></radialGradient></defs>'+
 '<ellipse cx="60" cy="112" rx="30" ry="6" fill="rgba(0,0,0,.25)"/>'+
 '<circle cx="60" cy="58" r="46" fill="url(#lgB)" stroke="#1d2230" stroke-width="3"/>'+
 '<path d="M60 22 L74 32 L69 48 L51 48 L46 32Z" fill="#1d2230"/><path d="M18 52 L30 46 L36 60 L26 72 L16 66Z M102 52 L90 46 L84 60 L94 72 L104 66Z" fill="#1d2230"/>'+
 '<ellipse cx="46" cy="64" rx="7" ry="9" fill="#fff" stroke="#1d2230" stroke-width="2"/><ellipse cx="74" cy="64" rx="7" ry="9" fill="#fff" stroke="#1d2230" stroke-width="2"/>'+
 '<circle class="olho" cx="47" cy="66" r="4" fill="#1d2230"/><circle class="olho" cx="75" cy="66" r="4" fill="#1d2230"/>'+
 '<path d="M48 82 Q60 94 72 82" fill="#ff6a8a" stroke="#1d2230" stroke-width="2.5" stroke-linecap="round"/>'+
 '<circle cx="36" cy="78" r="5" fill="#ff9fb3" opacity=".7"/><circle cx="84" cy="78" r="5" fill="#ff9fb3" opacity=".7"/>'+
 '<path d="M18 50 Q60 -2 102 50" fill="none" stroke="#ff6a3d" stroke-width="6" stroke-linecap="round"/><rect x="8" y="46" width="16" height="22" rx="7" fill="#ff6a3d" stroke="#1d2230" stroke-width="2"/><rect x="96" y="46" width="16" height="22" rx="7" fill="#ff6a3d" stroke="#1d2230" stroke-width="2"/>'+
 '</svg>'}
function selo(s,tem,i){var p=s.p,c=COR[p.cont]||'#2f80ed',rot=((i*37)%17)-8;
  if(!tem)return '<div class="lg-selo vazio" style="--r:'+rot+'deg"><span class="q">?</span><small>'+s.l+'</small></div>';
  return '<div class="lg-selo" style="--c:'+c+';--r:'+rot+'deg"><div class="anel"><div class="fl">'+img(p.c)+'</div></div><b>'+s.l+'</b><small>«'+(OLA_L[s.l]||p.L[2])+'»</small></div>'}
var OLA_L={'Português':'Olá','Espanhol':'Hola','Francês':'Bonjour','Alemão':'Hallo','Italiano':'Ciao','Inglês':'Hello','Neerlandês':'Hallo','Árabe':'Marhaba','Berbere':'Azul','Quéchua':'Allillanchu','Irlandês':'Dia duit','Guarani':"Mba'éichapa",'Maori':'Kia ora','Zulu':'Sawubona','Hindi':'Namaste'};

var css=''+
'.bt-modo.m5{background:linear-gradient(160deg,#ff7eb3,#e0367a)}'+
'#inicio .menu{grid-template-columns:repeat(3,minmax(0,1fr))}#inicio .bt-modo.grande{grid-column:1/-1}'+
'@media (max-width:620px){#inicio .menu{grid-template-columns:repeat(2,minmax(0,1fr))}#inicio .bt-modo.m5{grid-column:1/-1}}'+
'#linguas{background:radial-gradient(ellipse at 50% -10%,#ffd6a5 0%,#ff9a8b 30%,#c94b9b 70%,#5b2a86 100%);overflow:hidden}'+
'#linguas::before{content:"";position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(circle at 12% 22%,rgba(255,255,255,.25) 0 2px,transparent 3px),radial-gradient(circle at 80% 15%,rgba(255,255,255,.2) 0 2px,transparent 3px),radial-gradient(circle at 60% 70%,rgba(255,255,255,.15) 0 2px,transparent 3px);background-size:180px 180px}'+
'#linguas .lg-bal{position:absolute;font-size:44px;opacity:.22;animation:lgFlut 9s ease-in-out infinite;pointer-events:none}'+
'#linguas .corpo{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px 16px max(16px,env(safe-area-inset-bottom));gap:12px;position:relative;z-index:2;min-height:0}'+
'.lg-palco{display:flex;align-items:center;gap:18px;width:min(820px,96vw)}'+
'.lg-masc{width:clamp(90px,15vw,140px);flex:none;filter:drop-shadow(0 8px 10px rgba(0,0,0,.25));animation:lgSalta 2.4s ease-in-out infinite}'+
'.lg-masc.fala{animation:lgFala .35s ease-in-out infinite}'+
'.lg-bolha{position:relative;flex:1;background:#fff;color:#2a2346;border-radius:26px;padding:14px 20px;font-size:clamp(20px,3.4vw,30px);font-weight:700;line-height:1.2;box-shadow:0 8px 0 rgba(0,0,0,.15),0 14px 30px rgba(0,0,0,.2);min-height:84px;display:flex;align-items:center;gap:14px}'+
'.lg-bolha::before{content:"";position:absolute;left:-18px;top:50%;margin-top:-14px;border:14px solid transparent;border-right:20px solid #fff;border-left:0}'+
'.lg-bolha img{width:clamp(64px,10vw,96px);border-radius:8px;box-shadow:0 2px 6px rgba(0,0,0,.3);flex:none}'+
'.lg-bolha .tx{flex:1}.lg-bolha .tx small{display:block;font-size:.62em;font-weight:600;color:#6a5f8a;margin-top:4px}'+
'.lg-bolha .ouve{flex:none;width:64px;height:64px;border-radius:50%;font-size:30px;background:linear-gradient(160deg,#ffb347,#ff6a3d);box-shadow:0 5px 0 #c2461f;color:#fff}'+
'.lg-bolha .ouve:active{transform:translateY(3px);box-shadow:0 2px 0 #c2461f}'+
'.lg-bolha .ouve.pulsa{animation:lgPulsa 1s ease-in-out infinite}'+
'#lg-ops{width:min(820px,96vw)}'+
'#lg-ops .op{font-size:clamp(19px,3vw,26px)}'+
'.lg-diz{width:min(820px,96vw);background:rgba(40,10,70,.55);border:3px solid rgba(255,255,255,.35);border-radius:24px;padding:12px 18px;color:#fff;font-size:clamp(17px,2.6vw,22px);display:none;align-items:center;gap:14px;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}'+
'.lg-diz.on{display:flex;animation:lgEntra .4s cubic-bezier(.2,1.4,.4,1)}'+
'.lg-diz .pal{font-family:"Russo One",Fredoka,sans-serif;font-size:1.5em;color:#ffe066;text-shadow:0 3px 0 rgba(0,0,0,.3)}'+
'.lg-diz .seg{margin-left:auto;flex:none}'+
'.lg-diz .seg button{background:#fff;color:#7a2a8a;font-weight:800;border-radius:999px;padding:12px 22px;font-size:20px;box-shadow:0 4px 0 rgba(0,0,0,.25)}'+
'.lg-barra{width:min(820px,96vw);height:14px;border-radius:14px;background:rgba(255,255,255,.25);overflow:hidden}'+
'.lg-barra i{display:block;height:100%;width:0;background:linear-gradient(90deg,#ffe066,#7CFC00);border-radius:14px;transition:width .5s}'+
'.lg-pass{width:min(900px,96vw);flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;background:linear-gradient(180deg,#fdf6e3,#f3e5c0);border-radius:24px;border:4px solid #8a5a2b;box-shadow:inset 0 0 0 6px #fdf6e3,inset 0 0 0 8px #c9a46a,0 12px 30px rgba(0,0,0,.3);padding:18px;color:#4a3420}'+
'.lg-pass h3{margin:0 0 4px;text-align:center;font-family:"Russo One",Fredoka,sans-serif;font-weight:400;font-size:clamp(22px,3.6vw,30px);color:#7a2a2a}'+
'.lg-pass p{margin:0 0 12px;text-align:center;font-size:17px}'+
'.lg-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:14px}'+
'.lg-selo{transform:rotate(var(--r));display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 6px;border:3px dashed var(--c);border-radius:16px;color:var(--c);background:rgba(255,255,255,.55);text-align:center;animation:lgCarimba .5s cubic-bezier(.2,1.6,.4,1) both}'+
'.lg-selo .anel{width:66px;height:66px;border-radius:50%;border:4px double var(--c);display:grid;place-items:center;background:#fff}'+
'.lg-selo .fl img{width:44px;border-radius:4px;display:block}'+
'.lg-selo b{font-size:15px;line-height:1.1}.lg-selo small{font-size:13px;color:#6b5030}'+
'.lg-selo.vazio{border-color:#c9b48a;color:#b39b6b;background:transparent;animation:none}'+
'.lg-selo.vazio .q{width:66px;height:66px;border-radius:50%;border:3px dashed #c9b48a;display:grid;place-items:center;font-size:30px}'+
'.lg-fim{width:min(640px,94vw);background:#fff;color:#2a2346;border-radius:30px;padding:22px;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.35);animation:lgEntra .5s cubic-bezier(.2,1.4,.4,1)}'+
'.lg-fim h3{margin:0 0 6px;font-size:clamp(26px,4.4vw,36px)}.lg-fim p{margin:6px 0;font-size:19px}'+
'.lg-fim .novos{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin:12px 0}'+
'.lg-fim .novos .lg-selo{width:120px}'+'.lg-fim .lg-masc{width:80px}'+'.lg-fim .bt-pri{margin:8px 6px 0}'+
'.lg-ini{display:flex;flex-direction:column;align-items:center;gap:14px;text-align:center;color:#fff}'+
'.lg-ini h3{margin:0;font-size:clamp(28px,5vw,44px);text-shadow:0 4px 0 rgba(0,0,0,.25)}'+
'.lg-ini p{margin:0;font-size:clamp(17px,2.6vw,22px);max-width:640px}'+
'.lg-ini .bts{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}'+
'.lg-ola{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;max-width:720px}'+
'.lg-ola span{background:rgba(255,255,255,.2);border:2px solid rgba(255,255,255,.4);border-radius:999px;padding:6px 14px;font-weight:700;animation:lgFlut 4s ease-in-out infinite}'+
'@keyframes lgSalta{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-8px) rotate(3deg)}}'+
'@keyframes lgFala{0%,100%{transform:scale(1)}50%{transform:scale(1.06,.95)}}'+
'@keyframes lgPulsa{0%,100%{box-shadow:0 5px 0 #c2461f,0 0 0 0 rgba(255,180,70,.7)}50%{box-shadow:0 5px 0 #c2461f,0 0 0 14px rgba(255,180,70,0)}}'+
'@keyframes lgEntra{from{transform:scale(.8) translateY(20px);opacity:0}to{transform:none;opacity:1}}'+
'@keyframes lgCarimba{0%{transform:rotate(var(--r)) scale(2.2);opacity:0}60%{transform:rotate(var(--r)) scale(.92);opacity:1}100%{transform:rotate(var(--r)) scale(1)}}'+
'@keyframes lgFlut{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}'+
'@media (max-height:600px){.lg-masc{width:84px}.lg-bolha{min-height:64px;padding:10px 14px}#linguas .corpo{gap:8px}}'+
'@media (prefers-reduced-motion:reduce){#linguas *{animation:none!important}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- ecrã ---------- */
var sec=document.createElement('section');sec.id='linguas';sec.className='ecra';
var bal='';['💬','🗣️','🌍','✈️','💬','📖'].forEach(function(e,i){bal+='<span class="lg-bal" style="left:'+(6+i*16)+'%;top:'+(18+(i*29)%60)+'%;animation-delay:-'+i*1.3+'s">'+e+'</span>'});
sec.innerHTML=bal+'<div class="topo"><button class="bt-ic" id="lg-volta" aria-label="Voltar">⬅️</button><h2>Línguas do Mundo</h2><span class="chip" id="lg-chip">🛂 0</span></div><div class="corpo" id="lg-corpo"></div>';
document.body.appendChild(sec);
var corpo=$('#lg-corpo',sec);
function mostra(on){var es=document.querySelectorAll('.ecra');for(var i=0;i<es.length;i++)es[i].classList.toggle('on',on?es[i]===sec:es[i].id==='inicio');}
function nSelos(){var n=0;for(var k in E.selos)n++;return n}
function chip(){$('#lg-chip').textContent='🛂 '+nSelos()+'/'+SELOS.length}
var tk=0;
$('#lg-volta',sec).onclick=function(){tk++;cala();SOM.clique();mostra(false)};

/* botão no menu inicial */
var menu=document.querySelector('#inicio .menu');
if(menu){var b=document.createElement('button');b.className='bt-modo m5';b.id='bt-linguas';
  b.innerHTML='<span class="ic">💬</span><b>Línguas do Mundo</b><small>Diz olá em '+SELOS.length+' línguas!</small>';
  var m4=menu.querySelector('.m4');
  menu.insertBefore(b,m4||null);
  b.onclick=function(){ac();SOM.clique();inicio()}}

function inicio(){tk++;cala();mostra(true);chip();
  var olas=baralha(P).slice(0,10).map(function(p){return '<span style="animation-delay:-'+(Math.random()*4).toFixed(1)+'s">'+p.L[2]+'</span>'}).join('');
  corpo.innerHTML='<div class="lg-ini">'+mascote()+'<h3>Olá! Hello! Hola! Ciao!</h3><p>Viaja pelo mundo a aprender a dizer olá e obrigado. Cada língua nova dá um carimbo no teu passaporte!</p><div class="lg-ola">'+olas+'</div><div class="bts"><button class="bt-pri" id="lg-jogar">▶ Começar a viagem</button><button class="bt-pri" id="lg-ver" style="background:linear-gradient(160deg,#c77dff,#7b2ff7);box-shadow:0 7px 0 #4b1a9a">🛂 Passaporte</button></div></div>';
  $('#lg-jogar').onclick=function(){SOM.clique();ronda()};$('#lg-ver').onclick=function(){SOM.clique();passaporte()};
  diz('Olá! Vamos aprender a dizer olá em muitas línguas!','pt-PT');
}
function passaporte(){tk++;cala();var h='';SELOS.forEach(function(s,i){h+=selo(s,!!E.selos[s.l],i)});
  corpo.innerHTML='<div class="lg-pass"><h3>🛂 O meu passaporte das línguas</h3><p>'+nSelos()+' de '+SELOS.length+' línguas carimbadas. Cada viagem é treino!</p><div class="lg-grade">'+h+'</div></div><div><button class="bt-pri" id="lg-jogar">▶ Viajar mais</button></div>';
  $('#lg-jogar').onclick=function(){SOM.clique();ronda()}}

/* ---------- perguntas ---------- */
function pool(){var S=est(),n=S.nivel||2;var a=P.filter(function(p){return p.tier<=n});if(a.length<8)a=P.slice();return{a:a,n:n,nop:n===1?3:4}}
function opcoesDe(certo,cands,chave,n){var vis={},res=[certo];vis[chave(certo)]=1;
  baralha(cands).forEach(function(p){if(res.length>=n)return;var k=chave(p);if(vis[k])return;if(chave===kLing&&(partilha(p,certo)||p.L[2]===certo.L[2]))return;vis[k]=1;res.push(p)});return baralha(res)}
function kLing(p){return p.L[0]}function kOla(p){return p.L[2]}function kObr(p){return p.L[4]}function kPais(p){return p.c}
function faz(p,tipo,cfg){
  if(tipo==='ouvir')return{p:p,tipo:tipo,txt:'Ouve com atenção! De que país é este «olá»?',ops:opcoesDe(p,cfg.a,kLing,cfg.nop).map(function(x){return{p:x,h:img(x.c),flag:true}}),fala:[p.L[3],p.L[1]]};
  if(tipo==='lingua')return{p:p,tipo:tipo,txt:'Que língua se fala '+p.L[6]+' '+p.nome+'?',ops:opcoesDe(p,cfg.a,kLing,cfg.nop).map(function(x){return{p:x,h:x.L[0]}})};
  if(tipo==='obrigado')return{p:p,tipo:tipo,txt:'Como se diz «obrigado» '+p.L[6]+' '+p.nome+'?',ops:opcoesDe(p,cfg.a,kObr,cfg.nop).map(function(x){return{p:x,h:x.L[4]}})};
  return{p:p,tipo:'ola',txt:'Como se diz «olá» '+p.L[6]+' '+p.nome+'?',ops:opcoesDe(p,cfg.a,kOla,cfg.nop).map(function(x){return{p:x,h:x.L[2]}})};
}
function certa(q,o){if(q.tipo==='ouvir')return partilha(o.p,q.p)&&o.p.L[2]===q.p.L[2];if(q.tipo==='lingua')return o.p.L[0]===q.p.L[0];if(q.tipo==='obrigado')return o.p.L[4]===q.p.L[4];return o.p.L[2]===q.p.L[2]}
var ELOGIO=['Boa! Estiveste mesmo atento!','Isso! Estás a treinar o ouvido!','Muito bem! Pensaste com calma.','Boa! Cada palavra nova é mais uma conquista do teu treino.','Excelente esforço!'];
var AINDA=['Ainda não, mas agora já sabes!','Boa tentativa! Errar faz parte de aprender.','Quase! Vamos voltar a esta mais à frente.'];

function ronda(){var my=++tk;cala();var cfg=pool();
  var paises=baralha(cfg.a).slice(0,8);var tipos=['lingua','ola','ouvir','lingua','ola','ouvir','ola','lingua'];if(cfg.n>=2){tipos[6]='obrigado'}if(cfg.n>=3){tipos[3]='obrigado'}
  var fila=paises.map(function(p,i){var t=tipos[i];if(t==='ouvir'&&!temVoz(p.L[1]))t='ola';if(t==='obrigado'&&p.L[4]===p.L[2])t='lingua';return faz(p,t,cfg)});
  var tot=fila.length,feitas=0,retry=0,certas=0,novos=[];
  corpo.innerHTML='<div class="lg-barra"><i id="lg-bar"></i></div><div class="lg-palco">'+mascote()+'<div class="lg-bolha" id="lg-bolha"></div></div><div class="opcoes" id="lg-ops"></div><div class="lg-diz" id="lg-diz"></div>';
  var masc=$('.lg-masc',corpo),bolha=$('#lg-bolha'),ops=$('#lg-ops'),dz=$('#lg-diz');
  function falaM(t,l,r){masc.classList.add('fala');return diz(t,l,r).then(function(){masc.classList.remove('fala')})}
  function prox(){if(my!==tk)return;
    if(!fila.length){fim();return}
    var q=fila.shift();$('#lg-bar').style.width=Math.round(feitas/(tot+retry)*100)+'%';
    dz.className='lg-diz';dz.innerHTML='';
    var vis=q.tipo==='ouvir'?'<button class="ouve pulsa" id="lg-ouve" aria-label="Ouvir">🔊</button>':img(q.p.c);
    bolha.innerHTML=(q.tipo==='ouvir'?'':vis)+'<div class="tx">'+q.txt+(q.tipo==='ouvir'?'<small>Toca no altifalante para ouvir outra vez.</small>':'')+'</div>'+(q.tipo==='ouvir'?vis:'');
    ops.className='opcoes'+(q.ops.length===3?' tres':'');ops.innerHTML='';
    if(q.tipo==='ouvir'){var ou=$('#lg-ouve');ou.onclick=function(){ac();falaM(q.fala[0],q.fala[1],.8)};falaM(q.txt.replace('«olá»','olá'),'pt-PT').then(function(){if(my===tk)return falaM(q.fala[0],q.fala[1],.8)})}
    else falaM(q.txt.replace(/[«»]/g,''),'pt-PT');
    var feito=false;
    q.ops.forEach(function(o){var bt=document.createElement('button');bt.className='op'+(o.flag?' flag':'');bt.innerHTML=o.h;ops.appendChild(bt);
      bt.onclick=function(){if(feito||my!==tk)return;feito=true;cala();var ok=certa(q,o);
        var bs=ops.querySelectorAll('.op');for(var i=0;i<bs.length;i++){var oo=q.ops[i];if(certa(q,oo))bs[i].classList.add('ok');else if(bs[i]!==bt)bs[i].classList.add('fora')}
        if(!ok)bt.classList.add('ko');
        E.tent=(E.tent||0)+1;
        if(ok){SOM.certo();certas++;var ls=linguas(q.p),ganhou=[];ls.forEach(function(l){if(!E.selos[l]){E.selos[l]=Date.now();ganhou.push(l)}});if(ganhou.length){novos=novos.concat(ganhou.map(function(l){return{l:l,p:q.p}}));setTimeout(SOM.carimbo,500)}guarda();chip()}
        else{SOM.quase();if(!q.rep){q.rep=1;retry++;var nq=faz(q.p,q.tipo==='ouvir'?'ola':q.tipo,cfg);nq.rep=1;fila.splice(Math.min(2,fila.length),0,nq)}}
        feitas++;mostraDiz(q,ok);
      }});
  }
  function mostraDiz(q,ok){var p=q.p,pal=q.tipo==='obrigado'?p.L[4]:p.L[2],pald=q.tipo==='obrigado'?p.L[5]:p.L[3],sig=q.tipo==='obrigado'?'obrigado':'olá';
    var msg=ok?rnd(ELOGIO):rnd(AINDA);
    dz.innerHTML='<div><div>'+msg+'</div><div>'+p.L[6].replace(/^./,function(c){return c.toUpperCase()})+' '+p.nome+' fala-se <b>'+p.L[0].toLowerCase()+'</b>. «'+sig+'» diz-se <span class="pal">'+pal+'</span></div><div style="opacity:.85;font-size:.9em;margin-top:4px">💡 '+p.L[7]+'</div></div><div class="seg"><button id="lg-seg">Seguinte ➜</button></div>';
    dz.className='lg-diz on';
    var my2=tk;$('#lg-seg').onclick=function(){SOM.clique();cala();prox()};
    falaM(msg,'pt-PT').then(function(){if(my2!==tk)return;return falaM(pald,p.L[1],.8)});
  }
  function fim(){if(my!==tk)return;E.rondas=(E.rondas||0)+1;guarda();$('#lg-bar').style.width='100%';
    var nv=novos.map(function(s,i){return selo(s,true,i)}).join('');
    corpo.innerHTML='<div class="lg-fim">'+mascote()+'<h3>Viagem completa! ✈️</h3><p>Respondeste a '+feitas+' perguntas'+(retry?' e voltaste a tentar '+retry+(retry===1?' vez':' vezes'):'')+'. Isso é treino a sério!</p>'+(nv?'<p><b>Carimbos novos no passaporte:</b></p><div class="novos">'+nv+'</div>':'<p>Treinaste línguas que já conhecias. Repetir ajuda a nunca esquecer! 💪</p>')+'<p>Já tens '+nSelos()+' de '+SELOS.length+' línguas.</p><div><button class="bt-pri" id="lg-mais">🔁 Mais uma viagem</button><button class="bt-pri" id="lg-ver" style="background:linear-gradient(160deg,#c77dff,#7b2ff7);box-shadow:0 7px 0 #4b1a9a">🛂 Passaporte</button></div></div>';
    if(novos.length)setTimeout(SOM.carimbo,300);
    $('#lg-mais').onclick=function(){SOM.clique();ronda()};$('#lg-ver').onclick=function(){SOM.clique();passaporte()};
    diz('Viagem completa! Isso é treino a sério!','pt-PT');
  }
  prox();
}
window.__linguas={inicio:inicio,ronda:ronda,passaporte:passaporte,L:L,SELOS:SELOS};
})();
