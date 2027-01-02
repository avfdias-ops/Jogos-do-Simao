/* Ilha do Saber: conteúdos do 5.º e 6.º ano e catálogo */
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
  /* ====================================================================
     5.º ANO (2.º ciclo)
     ==================================================================== */
  G[5] = {
    port: [
      function () {
        var q = escolher([['Eu gosto de ti mas tenho de ir.', 'mas', 'conjunção'], ['O livro está sobre a mesa.', 'sobre', 'preposição'], ['Ele chegou e sentou-se.', 'e', 'conjunção'],
          ['Vou com a minha irmã.', 'com', 'preposição'], ['Alguém tocou à campainha.', 'Alguém', 'pronome'], ['Ui, que susto!', 'Ui', 'interjeição'], ['Comprei três maçãs.', 'três', 'quantificador'],
          ['O cão ladrou muito alto.', 'muito', 'advérbio'], ['Aquela casa é antiga.', 'Aquela', 'determinante'], ['Ela leu o livro todo.', 'leu', 'verbo']]);
        return esc('Classes de palavras', 'Em «' + q[0] + '», «' + q[1] + '» é…', q[2], tirar(['nome', 'adjetivo', 'verbo', 'determinante', 'pronome', 'advérbio', 'preposição', 'conjunção', 'interjeição', 'quantificador'].filter(function (c) { return c !== q[2]; }), 3));
      },
      function () {
        var q = escolher([['A Rita comeu a sopa.', 'a sopa'], ['O Simão chutou a bola.', 'a bola'], ['Os alunos leram o conto.', 'o conto'], ['A mãe comprou flores.', 'flores'], ['O árbitro mostrou o cartão.', 'o cartão']]);
        var p = q[0].replace('.', '').split(' '), err = [p.slice(0, 2).join(' '), p[2], p[1]].filter(function (x) { return x !== q[1]; });
        return esc('Funções sintáticas', 'Em «' + q[0] + '», qual é o complemento direto?', q[1], err.slice(0, 3));
      },
      function () { return cls('Que tempo verbal?', ['Pretérito perfeito', 'Pretérito imperfeito', 'Futuro'], [['cantei', 0], ['comeste', 0], ['partiu', 0], ['cantava', 1], ['comias', 1], ['partíamos', 1], ['cantarei', 2], ['comerás', 2], ['partirão', 2]]); },
      function () { return lig('Liga a figura de estilo ao exemplo.', [['comparação', 'Os teus olhos são como o mar.'], ['personificação', 'O vento cantava na janela.'], ['onomatopeia', 'Tic-tac, fazia o relógio.'], ['enumeração', 'Havia maçãs, peras, uvas e figos.'], ['hipérbole', 'Já te disse isto um milhão de vezes!']]); },
      function () { return lig('Liga a palavra à família de palavras.', [['terra', 'terreno'], ['mar', 'marinheiro'], ['flor', 'florista'], ['pão', 'padaria'], ['livro', 'livraria'], ['sapato', 'sapataria']]); },
      function () { return lig('Liga o tipo de texto ao exemplo.', [['narrativo', 'Era uma vez um rei…'], ['poético', 'versos e estrofes com rima'], ['dramático', 'falas de personagens para teatro'], ['informativo', 'notícia de um jornal']]); }
    ],
    mat: [
      function () { var a = aleat(2, 9), b = aleat(2, 9), k = aleat(2, 5); return esc('Frações equivalentes', 'Qual é a fração equivalente a ' + a + '/' + (a + b) + '?', (a * k) + '/' + ((a + b) * k), [(a + k) + '/' + (a + b + k), (a * k) + '/' + (a + b), a + '/' + ((a + b) * k)]); },
      function () { var a = aleat(11, 99) / 10, b = aleat(2, 9); return tec('Decimais', num(a) + ' × ' + b + ' = ?', dec(a * b, 1)); },
      function () { var k = aleat(2, 9), m = escolher([10, 100, 1000]); var div = Math.random() < .5, v = aleat(12, 999) / 10; return tec(div ? 'Dividir por ' + m : 'Multiplicar por ' + m, num(v) + (div ? ' : ' : ' × ') + m + ' = ?', dec(div ? v / m : v * m, 4)); },
      function () { var b = escolher([2, 3, 4, 5, 6, 9, 10]), c = b * aleat(3, 15), cand = []; for (var x = c - 6; x <= c + 6; x++) if (x > 1 && x % b) cand.push(x); return esc('Múltiplos', 'Qual destes números é múltiplo de ' + b + '?', c, tirar(cand, 3), { grande: true }); },
      function () { var p = escolher([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37]); return esc('Números primos', 'Qual destes números é primo?', p, tirar([4, 6, 8, 9, 10, 12, 14, 15, 21, 25, 27, 33, 35], 3), { grande: true }); },
      function () { var t = escolher([['agudo', 45], ['reto', 90], ['obtuso', 120], ['raso', 180]]); return esc('Ângulos', 'Um ângulo de ' + t[1] + '° é…', t[0], ['agudo', 'reto', 'obtuso', 'raso'].filter(function (x) { return x !== t[0]; })); },
      function () { var b = aleat(3, 12), h = aleat(2, 10) * 2; return tec('Área do triângulo', 'Um triângulo tem base ' + b + ' cm e altura ' + h + ' cm. Qual é a área (em cm²)?', b * h / 2); },
      function () { var e = escolher([2, 3]), a = e === 2 ? aleat(2, 12) : aleat(2, 5); return tec('Potências', a + (e === 2 ? '²' : '³') + ' = ?', Math.pow(a, e)); }
    ],
    cn: [
      function () { return cls('Que classe de vertebrados?', ['🐟 Peixes', '🐸 Anfíbios', '🦎 Répteis', '🐦 Aves', '🐻 Mamíferos'], [['sardinha', 0], ['tubarão', 0], ['rã', 1], ['salamandra', 1], ['lagartixa', 2], ['crocodilo', 2], ['águia', 3], ['pinguim', 3], ['golfinho', 4], ['morcego', 4]], 8); },
      function () { return lig('Liga o tipo de rocha ao exemplo.', [['granito', 'rocha magmática'], ['calcário', 'rocha sedimentar'], ['mármore', 'rocha metamórfica'], ['basalto', 'rocha vulcânica']]); },
      function () {
        var q = escolher([['Que gás as plantas libertam na fotossíntese?', 'oxigénio', ['dióxido de carbono', 'azoto', 'hélio']], ['Que gás é mais abundante no ar?', 'azoto', ['oxigénio', 'dióxido de carbono', 'vapor de água']],
          ['A que temperatura ferve a água (ao nível do mar)?', '100 °C', ['0 °C', '50 °C', '37 °C']], ['Como se chama a água própria para beber?', 'água potável', ['água salgada', 'água destilada', 'água residual']],
          ['Os animais que comem plantas e carne são…', 'omnívoros', ['herbívoros', 'carnívoros', 'insetívoros']], ['Onde se faz a fotossíntese?', 'nas folhas', ['nas raízes', 'nas flores', 'nas sementes']],
          ['O que é a biodiversidade?', 'a variedade de seres vivos', ['o tipo de solo', 'a temperatura do ar', 'a quantidade de água']]]);
        return esc('Ciências Naturais', q[0], q[1], q[2]);
      },
      function () { return cls('Como se reproduzem?', ['🥚 Ovíparos', '🤰 Vivíparos'], [['galinha', 0], ['tartaruga', 0], ['sapo', 0], ['peixe-palhaço', 0], ['cão', 1], ['baleia', 1], ['vaca', 1], ['ser humano', 1]]); },
      function () { return lig('Liga a parte da flor à função.', [['pétalas', 'atraem os insetos'], ['estames', 'produzem o pólen'], ['carpelo', 'contém os óvulos'], ['sépalas', 'protegem o botão']]); }
    ],
    hgp: [
      function () { return ord('Põe os povos por ordem de chegada à Península Ibérica.', ['Celtas', 'Romanos', 'Visigodos', 'Muçulmanos'], ' → ', '🏛️'); },
      function () { return lig('Liga o povo ao que nos deixou.', [['Romanos', 'estradas, pontes e o latim'], ['Muçulmanos', 'a nora e palavras como «azeite»'], ['Fenícios', 'o alfabeto e o comércio'], ['Celtas', 'os castros (povoados fortificados)']]); },
      function () {
        var q = escolher([['Em que ano se deu a Batalha de São Mamede?', '1128', ['1143', '1147', '1385']], ['Que tratado reconheceu Portugal como reino?', 'Tratado de Zamora', ['Tratado de Tordesilhas', 'Tratado de Windsor', 'Tratado de Alcanises']],
          ['Que rei conquistou Lisboa aos mouros em 1147?', 'D. Afonso Henriques', ['D. Dinis', 'D. Sancho I', 'D. João I']], ['Em que ano se fixaram as fronteiras de Portugal (Tratado de Alcanises)?', '1297', ['1143', '1385', '1500']],
          ['Que rei mandou plantar o Pinhal de Leiria?', 'D. Dinis', ['D. Afonso Henriques', 'D. Manuel I', 'D. Pedro I']], ['Que batalha de 1385 garantiu a independência?', 'Aljubarrota', ['Ourique', 'São Mamede', 'Alcácer Quibir']],
          ['Que rio passa em Lisboa?', 'Tejo', ['Douro', 'Mondego', 'Guadiana']], ['Qual é o maior distrito de Portugal?', 'Beja', ['Lisboa', 'Évora', 'Bragança']]]);
        return esc('História e Geografia de Portugal', q[0], q[1], q[2]);
      },
      function () { return lig('Liga o relevo à definição.', [['planalto', 'terreno plano e alto'], ['planície', 'terreno plano e baixo'], ['serra', 'conjunto de montanhas'], ['vale', 'terreno entre montes, por onde corre um rio']]); },
      function () { return cls('Clima de Portugal: Norte ou Sul?', ['🌧️ Norte litoral', '☀️ Sul (Alentejo e Algarve)'], [['mais chuva', 0], ['temperaturas mais suaves', 0], ['muito verde', 0], ['verões muito quentes e secos', 1], ['pouca chuva', 1], ['planícies de cereais', 1]]); }
    ]
  };

  /* ====================================================================
     6.º ANO
     ==================================================================== */
  G[6] = {
    port: [
      function () { return cls('Que tipo de frase complexa?', ['Coordenada', 'Subordinada'], [['Estudei e passei no teste.', 0], ['Chovia, mas fomos à praia.', 0], ['Ou vens ou ficas.', 0], ['Fiquei em casa porque chovia.', 1], ['Quando cheguei, já tinham saído.', 1], ['Se estudares, vais conseguir.', 1]]); },
      function () { return lig('Liga a frase ativa à passiva.', [['O Rui escreveu a carta.', 'A carta foi escrita pelo Rui.'], ['O gato comeu o peixe.', 'O peixe foi comido pelo gato.'], ['A Ana pintou o quadro.', 'O quadro foi pintado pela Ana.'], ['Os alunos leram o livro.', 'O livro foi lido pelos alunos.']]); },
      function () { return lig('Liga o discurso direto ao indireto.', [['Ele disse: «Estou cansado.»', 'Ele disse que estava cansado.'], ['Ela perguntou: «Vens?»', 'Ela perguntou se eu ia.'], ['O pai disse: «Arruma o quarto!»', 'O pai mandou-me arrumar o quarto.'], ['A Ana disse: «Gosto de ler.»', 'A Ana disse que gostava de ler.']]); },
      function () { return cls('Que modo verbal?', ['Indicativo', 'Conjuntivo', 'Imperativo'], [['Eu canto.', 0], ['Ela comeu.', 0], ['Talvez ele venha.', 1], ['Espero que estudes.', 1], ['Fecha a porta!', 2], ['Arrumem o quarto!', 2]]); },
      function () { return lig('Liga a palavra ao processo de formação.', [['infeliz', 'derivação por prefixação'], ['felizmente', 'derivação por sufixação'], ['guarda-chuva', 'composição'], ['girassol', 'composição por aglutinação']]); },
      function () { return lig('Liga a figura de estilo ao exemplo.', [['metáfora', 'A vida é um rio.'], ['anáfora', 'Mar sem fim, mar sem dono, mar sem medo.'], ['antítese', 'É gelo e é fogo ao mesmo tempo.'], ['aliteração', 'O rato roeu a rolha.'], ['ironia', 'Que lindo, partiste o vidro todo!']]); }
    ],
    mat: [
      function () { var a = aleat(1, 9), b = aleat(1, 9), d = escolher([2, 3, 4, 5, 6, 8, 10]); var s = a + b; var g = function (x, y) { return y ? g(y, x % y) : x; }, k = g(s, d); return esc('Frações', a + '/' + d + ' + ' + b + '/' + d + ' = ? (simplificada)', (s / k) + '/' + (d / k), [s + '/' + (2 * d), (a * b) + '/' + d, (s + 1) + '/' + d].filter(function (x) { return x !== (s / k) + '/' + (d / k); })); },
      function () { var p = escolher([10, 20, 25, 50, 75]), v = escolher([20, 40, 60, 80, 100, 200, 120]); return tec('Percentagens', 'Quanto é ' + p + '% de ' + v + '?', dec(p * v / 100, 2)); },
      function () { var a = aleat(-9, 9), b = aleat(-9, 9); return tec('Números inteiros', '(' + a + ') + (' + b + ') = ?', a + b, { negativos: true }); },
      function () { var r = aleat(1, 10); return tec('Círculo (usa π ≈ 3,14)', 'Qual é o perímetro de uma circunferência com raio ' + r + ' cm? (em cm)', dec(2 * 3.14 * r, 2)); },
      function () { var a = aleat(2, 6), b = aleat(2, 6), c = aleat(2, 6); return tec('Volume', 'Um paralelepípedo tem ' + a + ' cm × ' + b + ' cm × ' + c + ' cm. Qual é o volume (em cm³)?', a * b * c); },
      function () { var k = aleat(2, 6), a = aleat(2, 9); return tec('Proporcionalidade', 'Se ' + a + ' cadernos custam ' + (a * k) + ' €, quanto custam ' + (a + 2) + ' cadernos? (em €)', (a + 2) * k); },
      function () { var v = tirar([3, 5, 6, 7, 8, 9, 10, 12, 15], 5), s = v.reduce(function (x, y) { return x + y; }, 0); var m = s / 5; if (m % 1 && (m * 10) % 1) return null; return tec('Média', 'Qual é a média de ' + v.join(', ') + '?', dec(m, 1)); },
      function () { var a = aleat(2, 12), b = aleat(2, 12), g = function (x, y) { return y ? g(y, x % y) : x; }, m = a * b / g(a, b); return tec('m.m.c.', 'Qual é o mínimo múltiplo comum de ' + a + ' e ' + b + '?', m); }
    ],
    cn: [
      function () { return lig('Liga o órgão ao sistema.', [['estômago', 'digestivo'], ['pulmões', 'respiratório'], ['coração', 'cardiovascular'], ['rins', 'urinário'], ['cérebro', 'nervoso']]); },
      function () { return ord('Põe o caminho do ar por ordem.', ['fossas nasais', 'faringe', 'laringe', 'traqueia', 'brônquios', 'pulmões'], ' → ', '🌬️'); },
      function () {
        var q = escolher([['Que células do sangue combatem as infeções?', 'glóbulos brancos', ['glóbulos vermelhos', 'plaquetas', 'plasma']], ['Que células transportam o oxigénio?', 'glóbulos vermelhos', ['glóbulos brancos', 'plaquetas', 'neurónios']],
          ['Onde se faz a troca de gases nos pulmões?', 'nos alvéolos', ['na traqueia', 'na faringe', 'no estômago']], ['Que microrganismos fazem crescer o pão?', 'leveduras', ['vírus', 'bactérias da cólera', 'algas']],
          ['Qual é a principal fonte de energia para os seres vivos na Terra?', 'o Sol', ['a Lua', 'o vento', 'o solo']], ['Que nome tem a passagem do pólen para o carpelo?', 'polinização', ['germinação', 'fecundação', 'digestão']]]);
        return esc('Ciências Naturais', q[0], q[1], q[2]);
      },
      function () { return ord('Põe a cadeia alimentar por ordem.', escolher([['erva', 'coelho', 'raposa', 'águia'], ['algas', 'pequenos peixes', 'atum', 'tubarão'], ['folhas', 'lagarta', 'pássaro', 'gato-bravo']]), ' → ', '🌿'); },
      function () { return cls('Bom ou mau para a saúde?', ['✅ Faz bem', '⚠️ Faz mal'], [['dormir 9 a 10 horas', 0], ['fazer exercício', 0], ['comer fruta', 0], ['lavar as mãos', 0], ['fumar', 1], ['comer muitos doces', 1], ['estar sempre sentado', 1], ['beber refrigerantes', 1]]); }
    ],
    hgp: [
      function () { return lig('Liga a data ao acontecimento.', [['1415', 'Conquista de Ceuta'], ['1488', 'Bartolomeu Dias passa o Cabo da Boa Esperança'], ['1580', 'Portugal perde a independência para Espanha'], ['1820', 'Revolução Liberal'], ['1910', 'Implantação da República'], ['1974', '25 de Abril'], ['1986', 'Portugal entra na CEE (atual UE)']]); },
      function () { return ord('Põe por ordem cronológica.', escolher([['Descobrimentos', 'Terramoto de Lisboa', 'Revolução Liberal', 'República'], ['Ceuta', 'Índia', 'Brasil', 'Restauração'], ['República', 'Estado Novo', '25 de Abril', 'Entrada na CEE']]), ' → ', '📜'); },
      function () {
        var q = escolher([['Quem chefiou a primeira viagem marítima à Índia?', 'Vasco da Gama', ['Pedro Álvares Cabral', 'Bartolomeu Dias', 'Fernão de Magalhães']], ['Que regime governou Portugal de 1933 a 1974?', 'Estado Novo', ['Monarquia', 'Primeira República', 'Democracia']],
          ['Que flor ficou símbolo do 25 de Abril?', 'cravo', ['rosa', 'túlipa', 'girassol']], ['Que tipo de barco usaram os portugueses nos Descobrimentos?', 'caravela', ['submarino', 'trirreme', 'catamarã']],
          ['Que ministro reconstruiu Lisboa depois de 1755?', 'Marquês de Pombal', ['D. João V', 'Salazar', 'Infante D. Henrique']], ['Quem foi o primeiro Presidente da República?', 'Manuel de Arriaga', ['Teófilo Braga', 'Mário Soares', 'Sidónio Pais']],
          ['Desde quando todos os adultos podem votar em Portugal em liberdade?', 'depois do 25 de Abril de 1974', ['desde 1143', 'desde 1910 só os homens', 'desde 1500']]]);
        return esc('História e Geografia de Portugal', q[0], q[1], q[2]);
      },
      function () { return cls('Setor de atividade', ['🌾 Primário', '🏭 Secundário', '🛒 Terciário'], [['agricultura', 0], ['pesca', 0], ['fábrica de carros', 1], ['construção', 1], ['comércio', 2], ['turismo', 2], ['saúde', 2], ['indústria têxtil', 1], ['pecuária', 0]], 8); }
    ]
  };

  /* ====================================================================
     Catálogo
     ==================================================================== */
  window.DISC = {
    port: { nome: 'Português', ic: '📖', cor: '#ff6b9a' },
    mat: { nome: 'Matemática', ic: '🔢', cor: '#4d96ff' },
    meio: { nome: 'Estudo do Meio', ic: '🌍', cor: '#3bb273' },
    cn: { nome: 'Ciências', ic: '🔬', cor: '#3bb273' },
    hgp: { nome: 'História e Geografia', ic: '🏰', cor: '#f08c00' }
  };
  window.ANOS = {
    1: { nome: '1.º ano', idade: 6, disc: ['port', 'mat', 'meio'], ler: true },
    2: { nome: '2.º ano', idade: 7, disc: ['port', 'mat', 'meio'], ler: true },
    3: { nome: '3.º ano', idade: 8, disc: ['port', 'mat', 'meio'] },
    4: { nome: '4.º ano', idade: 9, disc: ['port', 'mat', 'meio'] },
    5: { nome: '5.º ano', idade: 10, disc: ['port', 'mat', 'cn', 'hgp'] },
    6: { nome: '6.º ano', idade: 11, disc: ['port', 'mat', 'cn', 'hgp'] }
  };
  window.GERADORES = G;
  // Gera uma tarefa válida (alguns geradores devolvem null em certos níveis)
  window.gerarTarefa = function (ano, disc, nivel, evitar) {
    var lista = G[ano][disc];
    for (var t = 0; t < 30; t++) {
      var i = Math.floor(Math.random() * lista.length);
      if (evitar && evitar.indexOf(i) >= 0 && t < 20) continue;
      var tarefa = null; try { tarefa = lista[i](nivel); } catch (e) { if (window.console) console.error(e); }
      if (tarefa) { tarefa.idx = i; return tarefa; }
    }
    return null;
  };
})();
