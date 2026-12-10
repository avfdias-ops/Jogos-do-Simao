/* Ilha do Saber: conteúdos do 3.º e 4.º ano */
(function () {
  var CT = window.CT, G = CT.G;
  var esc = CT.esc;
  var comp = CT.comp;
  var lig = CT.lig;
  var ord = CT.ord;
  var cls = CT.cls;
  var tec = CT.tec;
  var errNum = CT.errNum;
  var rep = CT.rep;
  var tirar = CT.tirar;
  var num = CT.num;
  var dec = CT.dec;
  var baralhar = CT.baralhar;
  var aleat = CT.aleat;
  var escolher = CT.escolher;
  var ANTONIMOS = CT.ANTONIMOS;
  /* ====================================================================
     3.º ANO
     ==================================================================== */
  var NOMES = ['casa', 'menino', 'cidade', 'Lisboa', 'cão', 'escola', 'árvore', 'livro', 'professora', 'mar', 'bola', 'Pedro'];
  var VERBOS = ['correr', 'saltar', 'come', 'escreveu', 'brincam', 'lê', 'dormir', 'nadou', 'pinta', 'cantar', 'joga', 'vimos'];
  var ADJETIVOS = ['bonito', 'alta', 'azul', 'feliz', 'rápido', 'pequena', 'frio', 'simpático', 'grande', 'doce', 'lento', 'cansada'];
  var SINONIMOS = [['contente', 'feliz'], ['bonito', 'belo'], ['rápido', 'veloz'], ['começar', 'iniciar'], ['casa', 'lar'], ['falar', 'conversar'],
    ['olhar', 'observar'], ['medo', 'receio'], ['oferecer', 'dar'], ['acabar', 'terminar'], ['enorme', 'gigante'], ['cara', 'rosto']];
  G[3] = {
    port: [
      function () { return cls('É nome ou verbo?', ['🏷️ Nome', '🏃 Verbo'], tirar(NOMES, 4).map(function (p) { return [p, 0]; }).concat(tirar(VERBOS, 4).map(function (p) { return [p, 1]; }))); },
      function () { return cls('É nome ou adjetivo?', ['🏷️ Nome', '🎨 Adjetivo'], tirar(NOMES, 4).map(function (p) { return [p, 0]; }).concat(tirar(ADJETIVOS, 4).map(function (p) { return [p, 1]; }))); },
      function () { return lig('Liga as palavras com o mesmo sentido.', SINONIMOS); },
      function () { return lig('Liga as palavras com sentido contrário.', ANTONIMOS.concat([['aceitar', 'recusar'], ['corajoso', 'medroso'], ['antes', 'depois'], ['perto', 'longe']])); },
      function () {
        var q = escolher([['Que horas são?', 'interrogativa'], ['Que lindo dia!', 'exclamativa'], ['O Rui foi ao cinema.', 'declarativa'], ['Fecha a porta, por favor.', 'imperativa'],
          ['Gostas de gelado?', 'interrogativa'], ['Que medo!', 'exclamativa'], ['Arruma o quarto.', 'imperativa'], ['Hoje está sol.', 'declarativa']]);
        return esc('Tipos de frase', '«' + q[0] + '» é uma frase…', q[1], ['declarativa', 'interrogativa', 'exclamativa', 'imperativa'].filter(function (x) { return x !== q[1]; }));
      },
      function () {
        var q = escolher([['Ontem eu ___ ao parque.', 'fui', ['vou', 'irei']], ['Amanhã nós ___ à praia.', 'iremos', ['fomos', 'vamos']], ['Agora a Inês ___ um livro.', 'lê', ['leu', 'lerá']],
          ['No ano passado, o Rui ___ dez anos.', 'fez', ['faz', 'fará']], ['Agora eu ___ com fome.', 'estou', ['estive', 'estarei']], ['Ontem choveu e eu ___ em casa.', 'fiquei', ['fico', 'ficarei']]]);
        return comp(q[0], q[1], q[2], '', 'Escolhe a forma certa do verbo.');
      },
      function () {
        var q = escolher([['açúcar', 'assúcar', 'açucar'], ['exemplo', 'ezemplo', 'eksemplo'], ['chávena', 'xávena', 'chavena'], ['hoje', 'oje', 'hoge'], ['ciência', 'siência', 'ciençia'],
          ['quinze', 'cinze', 'quinse'], ['excelente', 'escelente', 'exelente'], ['assim', 'açim', 'asim'], ['pêssego', 'pésego', 'pêsego']]);
        return esc('Qual está bem escrita?', 'Toca na palavra bem escrita.', q[0], q.slice(1), { naoLerOpcoes: true });
      }
    ],
    mat: [
      function (n) { var a = aleat(2, n === 1 ? 5 : 9), b = aleat(2, 10); return tec('Tabuada', a + ' × ' + b + ' = ?', a * b); },
      function (n) { var a = aleat(2, 9), b = aleat(2, 10); return tec('Divisão', (a * b) + ' : ' + a + ' = ?', b); },
      function (n) { var a = aleat(n === 1 ? 11 : 21, n === 3 ? 99 : 49), b = aleat(2, n === 1 ? 3 : 6); return tec('Multiplicação', a + ' × ' + b + ' = ?', a * b); },
      function (n) { var a = aleat(100, 900), b = aleat(10, n === 1 ? 99 : 999 - a); return tec('Faz a conta.', a + ' + ' + b + ' = ?', a + b); },
      function () { return lig('Liga a fração ao seu nome.', [['1/2', 'metade'], ['1/3', 'terça parte'], ['1/4', 'quarta parte'], ['1/10', 'décima parte'], ['1/5', 'quinta parte']]); },
      function () {
        var k = aleat(101, 999), c = Math.floor(k / 100), d = Math.floor(k / 10) % 10, u = k % 10;
        return esc('Centenas, dezenas e unidades', c + ' centenas, ' + d + ' dezenas e ' + u + ' unidades', k, [c * 100 + u * 10 + d, d * 100 + c * 10 + u, c * 100 + d + u].filter(function (x) { return x !== k; }).slice(0, 3), { grande: true });
      },
      function () { var l = aleat(2, 9), c = aleat(l + 1, 12); return tec('Perímetro', 'Um retângulo tem ' + c + ' cm de comprimento e ' + l + ' cm de largura. Qual é o perímetro (em cm)?', 2 * (c + l)); },
      function () { return lig('Liga as medidas iguais.', [['1 metro', '100 cm'], ['1 quilómetro', '1000 m'], ['1 quilograma', '1000 g'], ['1 litro', '1000 mL'], ['1 hora', '60 minutos'], ['1 minuto', '60 segundos']]); },
      function () {
        var preco = aleat(2, 9), qt = aleat(2, 6), obj = escolher([['cadernos', '📒'], ['bolos', '🍪'], ['canetas', '🖊️'], ['bilhetes', '🎟️']]);
        return tec('Problema', 'Cada ' + obj[0].replace(/s$/, '') + ' custa ' + preco + ' €. Quanto custam ' + qt + ' ' + obj[0] + '? (em €)', preco * qt, { imagem: obj[1] });
      }
    ],
    meio: [
      function () { return lig('Liga o órgão ao sistema do corpo.', [['❤️ coração', 'circulatório'], ['pulmões', 'respiratório'], ['estômago', 'digestivo'], ['cérebro', 'nervoso'], ['ossos', 'esquelético']]); },
      function () { return lig('Liga a parte da planta à sua função.', [['raiz', 'absorve água do solo'], ['caule', 'transporta a seiva'], ['folha', 'faz o alimento com luz'], ['flor', 'dá origem ao fruto']]); },
      function () {
        var q = escolher([['Onde nasce o Sol?', 'a Este (Nascente)', ['a Oeste', 'a Norte', 'a Sul']], ['Quantos pontos cardeais há?', '4', ['2', '8', '6']],
          ['Que arquipélago português fica no meio do Atlântico?', 'Açores', ['Canárias', 'Baleares', 'Cabo Verde']], ['Qual é a capital de Portugal?', 'Lisboa', ['Porto', 'Coimbra', 'Faro']],
          ['A água a ferver passa a…', 'vapor de água', ['gelo', 'areia', 'neve']], ['A água gelada passa a…', 'gelo', ['vapor', 'nuvem', 'chuva']],
          ['Em que ilha fica o Funchal?', 'Madeira', ['São Miguel', 'Porto Santo', 'Terceira']]]);
        return esc('Estudo do Meio', q[0], q[1], q[2]);
      },
      function () { return ord('Põe o ciclo da água por ordem.', ['evaporação', 'condensação', 'precipitação'], ' → ', '💧'); },
      function () { return cls('Que tipo de animal?', ['🥩 Carnívoro', '🌿 Herbívoro'], [['🦁 leão', 0], ['🐺 lobo', 0], ['🦈 tubarão', 0], ['🐯 tigre', 0], ['🐄 vaca', 1], ['🐰 coelho', 1], ['🐑 ovelha', 1], ['🦒 girafa', 1]]); },
      function () { return cls('Estado da água', ['🧊 Sólido', '💧 Líquido', '♨️ Gasoso'], [['gelo', 0], ['neve', 0], ['granizo', 0], ['chuva', 1], ['água do mar', 1], ['rio', 1], ['vapor', 2], ['névoa da chaleira', 2]]); }
    ]
  };

  /* ====================================================================
     4.º ANO
     ==================================================================== */
  var CLASSES4 = [ // frase, palavra, classe
    ['O gato preto dorme no sofá.', 'preto', 'adjetivo'], ['O gato preto dorme no sofá.', 'dorme', 'verbo'], ['O gato preto dorme no sofá.', 'sofá', 'nome'],
    ['A Inês correu muito depressa.', 'depressa', 'advérbio'], ['Ela gosta de futebol.', 'Ela', 'pronome'], ['Os meninos jogam à bola.', 'Os', 'determinante'],
    ['O Simão marcou um golo fantástico.', 'fantástico', 'adjetivo'], ['O Simão marcou um golo fantástico.', 'marcou', 'verbo'], ['Nós vamos ao estádio.', 'Nós', 'pronome'],
    ['Esta bola é nova.', 'Esta', 'determinante'], ['Amanhã vou à praia.', 'Amanhã', 'advérbio'], ['O rio Douro passa no Porto.', 'Porto', 'nome'],
    ['Eles chegaram cedo.', 'cedo', 'advérbio'], ['A professora explicou a lição.', 'explicou', 'verbo'], ['Tu és muito simpático.', 'Tu', 'pronome']
  ];
  var CL4 = ['nome', 'adjetivo', 'verbo', 'determinante', 'pronome', 'advérbio'];
  var SUJ_PRED = [
    [['O Simão', 'marcou dois golos.'], ['As andorinhas', 'voltaram na primavera.'], ['O comboio', 'chegou atrasado à estação.'], ['A minha irmã', 'pinta muito bem.']],
    [['Os bombeiros', 'apagaram o incêndio.'], ['A Terra', 'gira à volta do Sol.'], ['O árbitro', 'apitou o fim do jogo.'], ['As abelhas', 'fazem mel.']],
    [['D. Afonso Henriques', 'foi o primeiro rei de Portugal.'], ['O rio Tejo', 'desagua em Lisboa.'], ['Os alunos', 'visitaram o museu.'], ['A avó', 'fez um bolo de chocolate.']]
  ];
  var TONICAS = [['café', 0], ['sofá', 0], ['papel', 0], ['jardim', 0], ['avô', 0], ['mesa', 1], ['livro', 1], ['caneta', 1], ['escola', 1], ['lápis', 1],
    ['lâmpada', 2], ['música', 2], ['pássaro', 2], ['árvore', 2], ['matemática', 2]];
  G[4] = {
    port: [
      function () { var q = escolher(CLASSES4); return esc('Classes de palavras', 'Em «' + q[0] + '», a palavra «' + q[1] + '» é…', q[2], tirar(CL4.filter(function (c) { return c !== q[2]; }), 3)); },
      function () { return lig('Liga o sujeito ao predicado.', escolher(SUJ_PRED)); },
      function () { return cls('Onde está a sílaba tónica?', ['Aguda (última)', 'Grave (penúltima)', 'Esdrúxula (antepenúltima)'], TONICAS); },
      function () {
        return cls('Em que tempo está o verbo?', ['⏪ Passado', '⏺️ Presente', '⏩ Futuro'], [['joguei', 0], ['comeste', 0], ['fomos', 0], ['jogo', 1], ['comes', 1], ['vamos', 1], ['jogarei', 2], ['comerás', 2], ['iremos', 2]]);
      },
      function () { return lig('Liga as palavras com o mesmo sentido.', SINONIMOS.concat([['alegria', 'felicidade'], ['longe', 'distante'], ['perigo', 'risco'], ['construir', 'edificar'], ['ajudar', 'auxiliar']])); },
      function () {
        var q = escolher([['___ muito tempo que não te vejo.', 'Há', ['À', 'A']], ['Vou ___ praia no sábado.', 'à', ['há', 'ah']], ['O Rui ___-de ir ao jogo.', 'há', ['à', 'a']],
          ['Ele ___ a porta.', 'abriu', ['abril', 'abrio']], ['A Ana e o Rui ___ ao cinema.', 'foram', ['foi', 'fomos']], ['Nós ___ muito felizes.', 'somos', ['são', 'sou']],
          ['Os meninos ___ futebol.', 'jogam', ['joga', 'jogo']], ['Eu ___ o trabalho de casa.', 'fiz', ['fez', 'fizeram']]]);
        return comp(q[0], q[1], q[2], '', 'Escolhe a palavra certa.');
      },
      function () {
        var q = escolher([['plural de «cão»', 'cães', ['cãos', 'cãoes']], ['plural de «papel»', 'papéis', ['papels', 'papeles']], ['plural de «limão»', 'limões', ['limãos', 'limães']],
          ['plural de «alemão»', 'alemães', ['alemãos', 'alemões']], ['plural de «cidadão»', 'cidadãos', ['cidadões', 'cidadães']], ['plural de «réptil»', 'répteis', ['réptiles', 'répteles']], ['feminino de «ator»', 'atriz', ['atora', 'atoresa']], ['feminino de «cão»', 'cadela', ['cã', 'cãozinha']]]);
        return esc('Plural e feminino', 'Qual é o ' + q[0] + '?', q[1], q[2]);
      }
    ],
    mat: [
      function (n) { var a = aleat(12, n === 1 ? 50 : 99), b = aleat(11, n === 3 ? 99 : 30); return tec('Multiplicação', a + ' × ' + b + ' = ?', a * b); },
      function (n) { var d = aleat(2, 9), q = aleat(n === 1 ? 11 : 21, n === 3 ? 250 : 99); return tec('Divisão', (d * q) + ' : ' + d + ' = ?', q); },
      function () { return lig('Liga a fração ao número decimal.', [['1/2', '0,5'], ['1/4', '0,25'], ['3/4', '0,75'], ['1/10', '0,1'], ['1/5', '0,2'], ['1/100', '0,01'], ['3/10', '0,3']]); },
      function (n) {
        var a = aleat(10, 99) / 10, b = aleat(10, 99) / 10, soma = Math.random() < .6;
        if (!soma && b > a) { var t = a; a = b; b = t; }
        return tec('Números decimais', num(a) + (soma ? ' + ' : ' − ') + num(b) + ' = ?', dec(soma ? a + b : a - b, 1));
      },
      function () {
        var v = [], s = {}; while (v.length < 3) { var k = aleat(1, 99) / (Math.random() < .5 ? 10 : 100); if (!s[k]) { s[k] = 1; v.push(k); } }
        var m = Math.max.apply(null, v); return esc('Qual é o maior?', 'Qual é o maior número?', num(m), v.filter(function (x) { return x !== m; }).map(num), { grande: true });
      },
      function () {
        var q = escolher([['2,5 m = ? cm', 250], ['1,2 km = ? m', 1200], ['3 kg = ? g', 3000], ['1,5 L = ? mL', 1500], ['0,5 m = ? cm', 50], ['4500 g = ? kg', '4,5'], ['2 h = ? min', 120], ['350 cm = ? m', '3,5']]);
        return tec('Medidas', q[0], q[1]);
      },
      function () { var c = aleat(3, 12), l = aleat(2, 9), area = Math.random() < .5; return tec(area ? 'Área' : 'Perímetro', 'Um retângulo tem ' + c + ' m por ' + l + ' m. Qual é a ' + (area ? 'área (em m²)?' : 'medida do perímetro (em m)?'), area ? c * l : 2 * (c + l)); },
      function () {
        var k = aleat(10000, 999999), s = String(k), pos, g = 0; do { pos = aleat(0, s.length - 1); } while (s[pos] === '0' && g++ < 50);
        if (s[pos] === '0') return null;
        var nomes = ['unidades', 'dezenas', 'centenas', 'unidades de milhar', 'dezenas de milhar', 'centenas de milhar'];
        var casa = s.length - 1 - pos, dig = Number(s[pos]), val = dig * Math.pow(10, casa);
        var errs = [dig, val * 10, dig * Math.pow(10, casa === 0 ? 2 : casa - 1), dig * Math.pow(10, casa + 2)].filter(function (x, i, a) { return x !== val && a.indexOf(x) === i; }).slice(0, 3);
        return esc('Valor posicional', 'No número ' + s + ', quanto vale o algarismo ' + dig + ' (nas ' + nomes[casa] + ')?', val, errs);
      },
      function () {
        var a = aleat(3, 9), caixas = aleat(4, 12), bolas = a * caixas;
        return tec('Problema', 'O Simão tem ' + bolas + ' cromos e quer arrumá-los em ' + a + ' páginas, todas com o mesmo número. Quantos cromos põe em cada página?', caixas, { imagem: '⚽' });
      }
    ],
    meio: [
      function () { return lig('Liga a data ao acontecimento.', [['1143', 'Portugal torna-se reino independente'], ['1385', 'Batalha de Aljubarrota'], ['1498', 'Vasco da Gama chega à Índia'], ['1500', 'Pedro Álvares Cabral chega ao Brasil'], ['1640', 'Restauração da Independência'], ['1755', 'Terramoto de Lisboa'], ['1910', 'Implantação da República'], ['1974', 'Revolução do 25 de Abril']]); },
      function () { return lig('Liga o rio à cidade por onde passa.', [['Douro', 'Porto'], ['Tejo', 'Lisboa'], ['Mondego', 'Coimbra'], ['Sado', 'Setúbal'], ['Lis', 'Leiria'], ['Vouga', 'Aveiro']]); },
      function () {
        var q = escolher([['Quem foi o primeiro rei de Portugal?', 'D. Afonso Henriques', ['D. Dinis', 'D. Manuel I', 'D. João I']], ['Qual é o ponto mais alto de Portugal?', 'Montanha do Pico (Açores)', ['Serra da Estrela', 'Serra do Gerês', 'Serra de Sintra']],
          ['Qual é a serra mais alta de Portugal continental?', 'Serra da Estrela', ['Serra do Marão', 'Serra de Monchique', 'Serra da Arrábida']], ['Qual é o maior rio da Península Ibérica?', 'Tejo', ['Douro', 'Mondego', 'Guadiana']],
          ['Qual é o maior rio que nasce e corre só em Portugal?', 'Mondego', ['Tejo', 'Douro', 'Minho']], ['Que oceano banha Portugal?', 'Atlântico', ['Pacífico', 'Índico', 'Ártico']],
          ['Que país faz fronteira com Portugal?', 'Espanha', ['França', 'Itália', 'Marrocos']], ['Qual é o maior planeta do Sistema Solar?', 'Júpiter', ['Terra', 'Marte', 'Saturno']],
          ['Qual é o planeta mais perto do Sol?', 'Mercúrio', ['Vénus', 'Terra', 'Marte']], ['Quanto tempo demora a Terra a dar a volta ao Sol?', 'cerca de 365 dias', ['24 horas', '30 dias', '7 dias']]]);
        return esc('Estudo do Meio', q[0], q[1], q[2]);
      },
      function () { return ord('Põe os planetas por ordem, a partir do Sol.', escolher([['Mercúrio', 'Vénus', 'Terra', 'Marte'], ['Terra', 'Marte', 'Júpiter', 'Saturno'], ['Júpiter', 'Saturno', 'Úrano', 'Neptuno']]), ' → ', '☀️'); },
      function () { return ord('Põe o caminho dos alimentos por ordem.', ['boca', 'esófago', 'estômago', 'intestino delgado', 'intestino grosso'], ' → ', '🍎'); },
      function () { return lig('Liga o país à capital.', [['Espanha', 'Madrid'], ['França', 'Paris'], ['Itália', 'Roma'], ['Alemanha', 'Berlim'], ['Reino Unido', 'Londres'], ['Grécia', 'Atenas'], ['Bélgica', 'Bruxelas'], ['Irlanda', 'Dublin']]); },
      function () { return cls('Arquipélagos de Portugal', ['🌋 Açores', '🌺 Madeira'], [['São Miguel', 0], ['Terceira', 0], ['Pico', 0], ['Faial', 0], ['Flores', 0], ['Porto Santo', 1], ['Funchal', 1], ['Desertas', 1], ['Selvagens', 1]]); }
    ]
  };

  CT.SINONIMOS = SINONIMOS;
})();
