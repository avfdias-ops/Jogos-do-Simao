// CIDADE GOLAÇO · dados. Para aumentar o jogo, começa por aqui:
// quarteirões (MAPA), sítios (LUGAR), carros (CARROS) e missões (MISSOES).
var P=70, NC=7, NR=6, MEIA=7; // tamanho do quarteirão, colunas, linhas, meia largura da estrada
function RX(i){return (i-3.5)*P} function RZ(j){return (j-3)*P}
var MAPA=[
 ['casas','casas','escola','casas','estadio','=','casas'],
 ['casas','parque','=','lojas','torres','bombeiros','casas'],
 ['hospital','casa','lojas','torres','torres','lojas','abrigo'],
 ['casas','biblioteca','torres','praca','torres','oficina','casas'],
 ['skate','casas','lojas','torres','correios','casas','obras'],
 ['casas','gelataria','lojas','campo','lojas','casas','jardim']
];
// Ponto junto ao passeio de um quarteirão. lado: s, n, e, o. d = desvio ao longo da rua.
function rua(c,r,lado,d){d=d||0;var x=(RX(c)+RX(c+1))/2,z=(RZ(r)+RZ(r+1))/2;
  if(lado==='n')return [x+d,RZ(r)+7.5]; if(lado==='e')return [RX(c+1)-7.5,z+d]; if(lado==='o')return [RX(c)+7.5,z+d]; return [x+d,RZ(r+1)-7.5]}
var LUGAR={
 casa:{n:'Casa',i:'🏠',p:rua(1,2,'s')}, escola:{n:'Escola',i:'🏫',p:rua(2,0,'s')}, estadio:{n:'Estádio',i:'🏟️',p:[RX(5),RZ(1)-7.5]},
 parque:{n:'Parque',i:'🌳',p:[RX(2),RZ(2)-7.5]}, bombeiros:{n:'Bombeiros',i:'🚒',p:rua(5,1,'s')}, hospital:{n:'Hospital',i:'🏥',p:rua(0,2,'s')},
 abrigo:{n:'Abrigo dos animais',i:'🐾',p:rua(6,2,'s')}, biblioteca:{n:'Biblioteca',i:'📚',p:rua(1,3,'s')}, praca:{n:'Praça da Fonte',i:'⛲',p:rua(3,3,'s')},
 oficina:{n:'Oficina',i:'🔧',p:rua(5,3,'s')}, skate:{n:'Parque das Rampas',i:'🛹',p:rua(0,4,'e')}, correios:{n:'Correios',i:'📮',p:rua(4,4,'s')},
 obras:{n:'Obras',i:'🏗️',p:rua(6,4,'o')}, gelataria:{n:'Gelataria',i:'🍦',p:rua(1,5,'s')}, campo:{n:'Campo da rua',i:'⚽',p:rua(3,5,'s')},
 padaria:{n:'Padaria',i:'🥖',p:rua(2,2,'s')}, mercado:{n:'Mercado',i:'🍎',p:rua(3,1,'s')}, praia:{n:'Praia',i:'🏖️',p:[RX(3)+20,RZ(6)+12]},
 jardim:{n:'Jardim do Lago',i:'🦆',p:rua(6,5,'n')}
};
// vmax em m/s, preço em moedas
var CARROS={
 pinga:{n:'Pinga',d:'Pequeno e ágil',forma:'mini',w:1.7,l:3.4,vmax:21,acc:10,grip:7,preco:0,cor:0xe53935},
 jipe:{n:'Montanha',d:'Sobe tudo e salta bem',forma:'jipe',w:2,l:4.1,vmax:22,acc:11,grip:8,preco:120,cor:0x2e7d32},
 buggy:{n:'Areia',d:'Rei da praia',forma:'buggy',w:1.9,l:3.6,vmax:25,acc:14,grip:4.5,preco:200,cor:0xff9800},
 sport:{n:'Relâmpago',d:'Muito rápido, pede treino',forma:'sport',w:1.95,l:4.4,vmax:32,acc:16,grip:6,preco:350,cor:0x1e66f5},
 foguete:{n:'Foguete',d:'O mais rápido da cidade',forma:'sport',w:2,l:4.6,vmax:38,acc:20,grip:6.5,preco:700,cor:0x7b2ff7},
 carrinha:{n:'Carrinha',forma:'carrinha',w:2,l:4.8,vmax:19,acc:8,grip:7,cor:0xffffff},
 bus:{n:'Autocarro da equipa',forma:'bus',w:2.5,l:9,vmax:18,acc:7,grip:8,cor:0xd32f2f},
 bombeiros:{n:'Carro dos bombeiros',forma:'bombeiros',w:2.4,l:7,vmax:22,acc:9,grip:8,cor:0xd50000}
};
var CORES=[0xe53935,0x1e66f5,0xffc400,0x00a86b,0xff7a00,0x7b2ff7,0xf5f5f5,0x23262e,0xff5fa2];
var CAMISOLAS=[{c:0xd32f2f,p:0},{c:0x1e66f5,p:30},{c:0x00a86b,p:30},{c:0xffc400,p:40},{c:0x7b2ff7,p:40},{c:0x23262e,p:60}];
// Tipos de passo: ir, pergunta, escolher, veiculo, pontos, recolher, golos, saltos, procurar, apagar. Ver missoes.js
var MISSOES=[
 {id:'pao',n:'Pão quentinho',q:'Dona Rosa',i:'🥖',em:'padaria',premio:40,
  t:'Bom dia! Tenho pão a sair do forno. Levas um saco à escola e outro à biblioteca?',
  passos:[{k:'ir',a:'escola',t:'Leva o pão à escola'},{k:'ir',a:'biblioteca',t:'Agora leva o outro saco à biblioteca'}],
  fim:'Seguiste o caminho do princípio ao fim e o pão chegou quente!'},
 {id:'cao',n:'Onde está o Pipoca?',q:'Tiago',i:'🐶',em:'parque',premio:50,
  t:'O meu cão Pipoca fugiu para aqui perto. Procura a pé: quanto mais perto estiveres, mais forte bate o coração.',
  passos:[{k:'procurar',zona:[RX(2),(RZ(1)+RZ(2))/2,48,17],t:'Procura o Pipoca no parque, a pé'},{k:'ir',a:'abrigo',segue:1,t:'Leva o Pipoca ao abrigo para ver se está bem'}],
  fim:'Procuraste com calma, sítio a sítio. Foi essa paciência que encontrou o Pipoca.'},
 {id:'contas',n:'Contas do carteiro',q:'Sr. Joaquim',i:'📮',em:'correios',premio:60,
  t:'As moradas vêm em contas! Resolve cada uma e entrega a carta na porta com o número certo.',
  passos:[{k:'escolher',n:1},{k:'escolher',n:2},{k:'escolher',n:3}],
  fim:'Pensaste em cada conta antes de escolher a porta. É assim que se treina.'},
 {id:'equipa',n:'Autocarro da equipa',q:'Mister Rui',i:'🚌',em:'estadio',premio:70,
  t:'Há jogo hoje e faltam três jogadores! Vai buscar o autocarro à oficina e traz a equipa.',
  passos:[{k:'veiculo',v:'bus',a:'oficina',t:'Entra no autocarro, na oficina'},{k:'ir',a:'hospital',v:'bus',gente:1,t:'Apanha a guarda-redes no hospital, onde a mãe trabalha'},{k:'ir',a:'gelataria',v:'bus',gente:1,t:'Apanha o defesa na gelataria'},{k:'ir',a:'escola',v:'bus',gente:1,t:'Apanha a avançada na escola'},{k:'ir',a:'estadio',v:'bus',t:'Toda a gente a bordo! Para o estádio'}],
  fim:'Planeaste o caminho e ninguém ficou para trás. A equipa agradece!'},
 {id:'livres',n:'Treino de remates',q:'Mister Rui',i:'⚽',em:'campo',premio:50,
  t:'Os melhores treinos são os que se repetem. Marca 3 golos no estádio, com a bola nos pés!',
  passos:[{k:'ir',a:'estadio',t:'Vai até ao estádio'},{k:'golos',n:3,t:'Entra no campo e marca 3 golos. Usa o botão ⚽'}],
  fim:'Tentaste, ajustaste a direção e voltaste a tentar. É assim que se aprende a rematar.'},
 {id:'volta',n:'Volta à cidade',q:'Inês',i:'🏁',em:'oficina',premio:60,tempo:1,
  t:'Queres treinar a condução? Passa por todos os arcos. O adversário é o teu próprio tempo!',
  passos:[{k:'pontos',t:'Passa pelos arcos',p:[[6,4],[6,2],[4,2],[4,1],[1,1],[1,3],[3,3],[3,5],[1,5],[1,6],[5,6],[5,4]]}],
  fim:'Chegaste ao fim da volta. Cada volta ensina uma curva nova.'},
 {id:'praia',n:'Praia limpa',q:'Marta',i:'🏖️',em:'praia',premio:50,
  t:'Ficou lixo na areia e o mar não gosta. Ajudas-me a apanhar 10 garrafas?',
  passos:[{k:'recolher',n:10,zona:[0,RZ(6)+27,150,11],t:'Apanha as garrafas na areia'}],
  fim:'Garrafa a garrafa, deixaste a praia limpa. O mar agradece!'},
 {id:'fogo',n:'Fumo na cidade',q:'Chefe Alves',i:'🚒',em:'bombeiros',premio:80,
  t:'Há três caixotes a deitar fumo! Leva o nosso carro, aproxima-te e carrega na água até apagar.',
  passos:[{k:'veiculo',v:'bombeiros',a:'bombeiros',t:'Entra no carro dos bombeiros'},{k:'apagar',a:'mercado',t:'Apaga o fumo no mercado'},{k:'apagar',a:'hospital',t:'Apaga o fumo junto ao hospital'},{k:'apagar',a:'correios',t:'Último! Junto aos correios'}],
  fim:'Mantiveste a calma e foste até ao último. É isso que faz um bombeiro.'},
 {id:'bussola',n:'Exploradores da bússola',q:'Prof. Helena',i:'🧭',em:'escola',premio:70,
  t:'Hoje não há setas! Usa a bússola do mapa: norte é para cima, sul para baixo, este para a direita, oeste para a esquerda.',
  passos:[{k:'ir',a:'praca',t:'Primeiro vai à Praça da Fonte'},{k:'ir',a:'abrigo',oculto:1,t:'Da praça: 3 quarteirões para ESTE e 1 para NORTE. Que sítio é?'},{k:'ir',a:'skate',oculto:1,t:'Do abrigo: 6 quarteirões para OESTE e 2 para SUL. Onde é?'}],
  fim:'Leste o mapa e corrigiste o caminho pelo teu pé. É assim que se orienta um explorador.'},
 {id:'saltos',n:'Dia de saltos',q:'Beto',i:'🛹',em:'skate',premio:60,
  t:'Aqui treinam-se saltos! Soma 5 segundos no ar com o teu carro. Nas obras também há rampas.',
  passos:[{k:'saltos',n:5,t:'Soma 5 segundos no ar'}],
  fim:'Mudaste a velocidade e o ângulo até resultar. Grande treino!'},
 {id:'taxi',n:'Táxi Golaço',q:'Central de táxis',i:'🚕',em:'praca',premio:30,sempre:1,
  t:'Há sempre alguém a precisar de boleia. Leva o passageiro e faz bem as contas do troco!',
  passos:[{k:'taxi'}],fim:'Viagem tranquila e troco bem pensado.'}
];
var FALAS=['Olá, Simão!','Bom dia!','Vais ao treino?','Que dia bonito!','Boa viagem!','Já foste à praia?','Continua a treinar!','Viste o Pipoca?','Gosto do teu carro!'];
var SUSTOS=['Ei! Devagar!','Cuidado!','Olha a passadeira!'];
var PERSISTE=['Ainda não foi desta. O que podes mudar?','Já conheces melhor o caminho. Vamos outra vez?','Cada tentativa ensina qualquer coisa.'];
