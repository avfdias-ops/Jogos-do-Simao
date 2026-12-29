/* Ilha do Saber: nova disciplina "🧩 Desafios" (lógica e raciocínio) para todos os anos.
   Padrões, sequências, código secreto, relógio, adivinhas, intrusos, balança, mini-sudoku,
   quadrados mágicos e quem é quem. Tarefas só com dados (podem ir para "Treinar o que custa"). */
(function () {
  var E = window.E, G = window.GERADORES, DES = window.DESENHOS;
  if (!G || !window.DISC || !window.ANOS) return;
  var baralhar = E.baralhar, escolher = E.escolher;
  function aleat(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function escolha(instr, pergunta, certa, erradas, extra) {
    var vistos = {}; vistos[String(certa)] = 1;
    var errs = erradas.map(String).filter(function (x) { if (vistos[x]) return false; vistos[x] = 1; return true; });
    var t = { tipo: 'escolha', instr: instr, pergunta: pergunta, certa: String(certa), opcoes: baralhar([String(certa)].concat(errs)) };
    for (var k in extra || {}) t[k] = extra[k];
    return t;
  }
  function tec(instr, pergunta, resposta, extra) { var t = { tipo: 'teclado', instr: instr, pergunta: pergunta, resposta: String(resposta) }; for (var k in extra || {}) t[k] = extra[k]; return t; }
  function errNum(c, n, min) { var s = {}, out = [], g = 0; s[c] = 1; while (out.length < n && g++ < 300) { var v = c + aleat(1, 4) * (Math.random() < .5 ? -1 : 1); if (v >= (min || 0) && !s[v]) { s[v] = 1; out.push(v); } } return out; }

  /* 1. Padrões: o que vem a seguir? */
  var CONJ = [['🔴', '🔵', '⚪', '⚫'], ['🍎', '🍌', '🍇', '🍓'], ['⚽', '🏀', '🎾', '🏐'], ['🐱', '🐶', '🐰', '🐸'], ['⭐', '🌙', '☀️', '☁️']];
  function padrao(ano) {
    return function (n) {
      var c = baralhar(escolher(CONJ)), tipos = [[0, 1], [0, 0, 1], [0, 1, 1]];
      if (n >= 2 || ano >= 2) tipos.push([0, 1, 2]);
      if (n >= 3 || ano >= 3) tipos.push([0, 1, 2, 2], [0, 0, 1, 2], [0, 1, 2, 3]);
      var tp = escolher(tipos), len = Math.max(6, tp.length * 2 + aleat(0, 1)), seq = [];
      for (var i = 0; i < len; i++) seq.push(c[tp[i % tp.length]]);
      var certa = c[tp[len % tp.length]], usados = c.slice(0, Math.min(4, Math.max(3, tp.length + 1)));
      return escolha('O que vem a seguir?', '', certa, usados.filter(function (x) { return x !== certa; }),
        { imagem: '<div class="seq-padrao">' + seq.join(' ') + ' <span class="seq-q">?</span></div>', grande: true });
    };
  }

  /* 2. Sequências de números */
  function sequencia(ano) {
    return function (n) {
      var r = [], a, p, tipo;
      if (ano <= 1) { p = escolher(n === 1 ? [1, 2] : n === 2 ? [2, 1, 10] : [2, 5, 10]); a = aleat(0, p === 10 ? 20 : 10); tipo = '+'; }
      else if (ano === 2) { p = escolher([2, 5, 10, 3]); a = aleat(0, 30); tipo = n >= 3 && Math.random() < .4 ? '-' : '+'; if (tipo === '-') a += p * 6; }
      else if (ano <= 4) { tipo = escolher(n >= 2 ? ['+', '-', 'x2', '+'] : ['+', '-']); p = aleat(3, 9); a = aleat(1, 40); if (tipo === '-') a += p * 6; if (tipo === 'x2') a = aleat(1, 5); }
      else { tipo = escolher(['+', 'x2', 'x3', 'cresce', 'quad']); p = aleat(4, 15); a = aleat(1, 50); if (tipo === 'x2' || tipo === 'x3') a = aleat(1, 4); }
      for (var i = 0; i < 6; i++) {
        var v;
        if (tipo === '+') v = a + p * i; else if (tipo === '-') v = a - p * i;
        else if (tipo === 'x2') v = a * Math.pow(2, i); else if (tipo === 'x3') v = a * Math.pow(3, i);
        else if (tipo === 'cresce') v = a + i * (i + 1) / 2; else v = (i + 1) * (i + 1);
        r.push(v);
      }
      var certa = r[5], mostra = r.slice(0, 5).join(', ') + ', …';
      return tec('Descobre o número que vem a seguir.', mostra, certa, { dica: 'Vê quanto muda de um número para o seguinte.' });
    };
  }

  /* 3. Código secreto (cada desenho vale um número) */
  var FRUT = ['🍎', '🍌', '🍓', '🍐', '🍊', '🍇', '⚽', '⭐'];
  function codigo(ano) {
    return function (n) {
      var f = baralhar(FRUT), a = f[0], b = f[1];
      if (ano <= 2 || n === 1) {
        var x = aleat(1, ano <= 1 ? 5 : 9), k = ano <= 1 ? 2 : aleat(2, 3), linha = [];
        for (var i = 0; i < k; i++) linha.push(a);
        return tec('Código secreto! Quanto vale ' + a + '?', a + ' = ?', x, { imagem: '<div class="codigo"><div>' + linha.join(' + ') + ' = ' + (x * k) + '</div></div>', imgPequena: true, dica: 'Pensa: que número somado ' + k + ' vezes dá ' + (x * k) + '?' });
      }
      var va = aleat(2, 9), vb = aleat(2, ano >= 5 ? 15 : 9);
      var l1 = a + ' + ' + a + ' = ' + (2 * va), l2 = a + ' + ' + b + ' = ' + (va + vb);
      if (ano >= 5 && n >= 3) { l1 = a + ' + ' + a + ' + ' + a + ' = ' + (3 * va); l2 = a + ' × ' + b + ' = ' + (va * vb); return tec('Código secreto! Quanto vale ' + b + '?', b + ' = ?', vb, { imagem: '<div class="codigo"><div>' + l1 + '</div><div>' + l2 + '</div></div>', imgPequena: true }); }
      return tec('Código secreto! Quanto vale ' + b + '?', b + ' = ?', vb, { imagem: '<div class="codigo"><div>' + l1 + '</div><div>' + l2 + '</div></div>', imgPequena: true, dica: 'Descobre primeiro quanto vale ' + a + '.' });
    };
  }

  /* 4. Relógio de ponteiros */
  var EXT = ['', 'uma', 'duas', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'];
  function horaTxt(h, m, ano) {
    if (ano >= 3) return h + ':' + (m < 10 ? '0' : '') + m;
    var base = h === 1 ? 'uma hora' : h === 12 ? 'meio-dia' : EXT[h] + ' horas';
    if (h === 1 && m) base = 'uma';
    if (h !== 1 && h !== 12 && m) base = EXT[h];
    if (h === 12 && m) base = 'meio-dia';
    return m === 30 ? base + ' e meia' : base;
  }
  function relogio(ano) {
    return function (n) {
      var h = aleat(1, 12), m = 0;
      if (ano <= 2) m = n >= 2 && Math.random() < .5 ? 30 : 0;
      else m = n === 1 ? escolher([0, 30]) : n === 2 ? escolher([0, 15, 30, 45]) : aleat(0, 11) * 5;
      var certa = horaTxt(h, m, ano), err = [], g = 0;
      while (err.length < 3 && g++ < 50) {
        var h2 = Math.random() < .5 ? h : aleat(1, 12), m2 = ano <= 2 ? escolher([0, 30]) : (n === 1 ? escolher([0, 30]) : n === 2 ? escolher([0, 15, 30, 45]) : aleat(0, 11) * 5);
        if (ano >= 3 && Math.random() < .35) { h2 = m / 5 || 12; m2 = (h % 12) * 5; } // troca ponteiros
        var tx = horaTxt(h2, m2, ano);
        if (tx !== certa && err.indexOf(tx) < 0) err.push(tx);
      }
      return escolha('Que horas marca o relógio?', '', certa, err, { imagem: DES ? DES.relogio(h, m) : '🕐', dica: 'O ponteiro pequeno (vermelho) mostra as horas. O grande (azul) mostra os minutos.' });
    };
  }

  /* 5. Adivinhas */
  var ADIV1 = [
    ['Tenho dentes mas não como. Quem sou?', 'o pente', ['a boca', 'o cão', 'o garfo']],
    ['Quanto mais seca, mais molhada fica. O que é?', 'a toalha', ['a esponja', 'a chuva', 'o sabão']],
    ['Tenho cara e coroa, mas não sou rei. O que sou?', 'a moeda', ['o relógio', 'o espelho', 'o chapéu']],
    ['Tenho ponteiros mas não aponto o caminho. O que sou?', 'o relógio', ['a bússola', 'o lápis', 'a régua']],
    ['Tenho folhas mas não sou árvore. O que sou?', 'o livro', ['a flor', 'a alface', 'o vento']],
    ['Corro sem ter pernas e tenho margens. O que sou?', 'o rio', ['o carro', 'o comboio', 'o vento']],
    ['Tenho um olho só e uma linha comprida. O que sou?', 'a agulha', ['o pirata', 'o telescópio', 'a câmara']],
    ['Sobe e desce, mas não sai do lugar. O que é?', 'a escada', ['o elevador', 'o balão', 'a bola']],
    ['De dia estou cheio, de noite estou vazio, com os teus pés dentro. O que sou?', 'o sapato', ['a cama', 'a meia', 'o chinelo']],
    ['Tenho asas mas não sou pássaro, voo alto e levo pessoas. O que sou?', 'o avião', ['o balão', 'a borboleta', 'o foguetão']],
    ['Sou branca, caio do céu no inverno e derreto ao sol. O que sou?', 'a neve', ['a nuvem', 'a chuva', 'o gelado']],
    ['Tenho chaves mas não abro portas. O que sou?', 'o piano', ['o cofre', 'o carro', 'a gaveta']]
  ];
  var ADIV2 = [
    ['Quanto mais tiras, maior fico. O que sou?', 'o buraco', ['a pilha', 'a sombra', 'o balão']],
    ['Tenho cidades mas não tenho casas, tenho rios mas não tenho água. O que sou?', 'o mapa', ['o globo', 'o livro', 'a fotografia']],
    ['O pai do Rui tem três filhos: o Mar, o Sol e… quem?', 'o Rui', ['a Lua', 'o Céu', 'a Terra']],
    ['Se me disseres o meu nome, eu desapareço. Quem sou?', 'o silêncio', ['o segredo', 'a sombra', 'o eco']],
    ['Tenho um pescoço mas não tenho cabeça. O que sou?', 'a garrafa', ['a girafa', 'a camisola', 'o cisne']],
    ['Vou para a frente e para trás, nunca saio do meu lugar e fico sempre ao teu lado. O que sou?', 'a sombra', ['o baloiço', 'o relógio', 'o espelho']],
    ['Que número fica igual se o virares de pernas para o ar: 6, 8 ou 9?', '8', ['6', '9', '7']],
    ['Um galo põe um ovo no topo do telhado. Para que lado cai o ovo?', 'os galos não põem ovos', ['para a esquerda', 'para a direita', 'para o meio']],
    ['Numa corrida, passas o segundo lugar. Em que lugar ficas?', 'em segundo', ['em primeiro', 'em terceiro', 'em último']],
    ['Quantos meses do ano têm 28 dias?', 'todos', ['um', 'dois', 'nenhum']]
  ];
  function adivinha(ano) {
    return function () {
      var l = ano <= 2 ? ADIV1 : ano <= 3 ? ADIV1.concat(ADIV2.slice(0, 6)) : ADIV1.slice(4).concat(ADIV2);
      var a = escolher(l);
      return escolha('Adivinha!', a[0], a[1], a[2]);
    };
  }

  /* 6. Qual é o intruso? */
  var GRUPOS1 = [
    [['🍎', '🍌', '🍐', '🍇'], ['🚗', '🐶', '⚽']], [['🐶', '🐱', '🐰', '🐮'], ['🍓', '🚲', '🌙']],
    [['🚗', '🚌', '🚲', '✈️'], ['🐟', '🍪', '🌷']], [['🌷', '🌻', '🌹', '🌼'], ['🍕', '🐸', '🚀']],
    [['👕', '👖', '🧦', '🧢'], ['🍌', '🐝', '⛄']], [['☀️', '🌙', '⭐', '☁️'], ['🐄', '🍰', '🧸']]
  ];
  var GRUPOS2 = [
    [['Mercúrio', 'Vénus', 'Marte', 'Júpiter'], ['Sol', 'Lua']], [['Tejo', 'Douro', 'Mondego', 'Guadiana'], ['Serra da Estrela', 'Lisboa']],
    [['baleia', 'golfinho', 'morcego', 'cão'], ['tubarão', 'pinguim', 'águia']], [['triângulo', 'quadrado', 'pentágono', 'hexágono'], ['esfera', 'cilindro', 'cubo']],
    [['correr', 'saltar', 'ler', 'nadar'], ['bonito', 'mesa', 'azul']], [['Porto', 'Braga', 'Faro', 'Coimbra'], ['Madrid', 'Paris', 'Roma']],
    [['águia', 'pardal', 'pinguim', 'galinha'], ['morcego', 'abelha', 'borboleta']], [['cobre', 'ferro', 'ouro', 'prata'], ['madeira', 'plástico', 'vidro']]
  ];
  function intruso(ano) {
    return function (n) {
      if (ano <= 2 || (ano <= 3 && n === 1)) {
        var g = escolher(GRUPOS1), bons = baralhar(g[0]).slice(0, 3), mau = escolher(g[1]);
        return escolha('Qual não pertence ao grupo?', '', mau, bons, { grande: true });
      }
      if (Math.random() < .3) { // números
        var m = escolher(ano >= 5 ? [3, 4, 6, 7, 9] : [2, 5, 10]), bonsN = [], k = 0;
        while (bonsN.length < 3 && k++ < 50) { var v = m * aleat(2, 12); if (bonsN.indexOf(v) < 0) bonsN.push(v); }
        var x; do { x = aleat(10, m * 12); } while (x % m === 0);
        return escolha('Qual não pertence ao grupo?', 'Três destes números são da tabuada do ' + m + '.', x, bonsN);
      }
      var g2 = escolher(GRUPOS2);
      return escolha('Qual não pertence ao grupo?', '', escolher(g2[1]), baralhar(g2[0]).slice(0, 3));
    };
  }

  /* 7. Balança */
  function balanca(ano) {
    return function (n) {
      var f = baralhar(['🍉', '🍍', '🎃', '🥥']), p = baralhar(['🍎', '🍓', '🍋', '🍒']), a = f[0], b = p[0];
      var k = aleat(2, ano <= 2 ? 4 : 6), q = ano <= 1 ? 2 : aleat(2, ano <= 2 ? 3 : 5);
      return tec('A balança está equilibrada.', q + ' ' + a + ' = quantos ' + b + '?', k * q, { imagem: '<div class="balanca"><span>1 ' + a + '</span><span class="bal-eq">⚖️</span><span>' + k + ' ' + b + '</span></div>', imgPequena: true, dica: 'Se 1 ' + a + ' pesa o mesmo que ' + k + ' ' + b + ', quantos são ' + q + ' vezes ' + k + '?' });
    };
  }

  /* 8. Mini-sudoku 4×4 */
  function sudoku() {
    return function (n) {
      var base = [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]];
      var nums = baralhar([1, 2, 3, 4]), linhas = baralhar([0, 1]).concat(baralhar([2, 3]));
      if (Math.random() < .5) linhas = linhas.slice(2).concat(linhas.slice(0, 2));
      var g = linhas.map(function (r) { return base[r].map(function (v) { return nums[v - 1]; }); });
      var r = aleat(0, 3), c = aleat(0, 3), certa = g[r][c];
      var vazios = [[r, c]], extra = n === 1 ? 0 : n === 2 ? 3 : 6, guarda = 0;
      while (vazios.length < extra + 1 && guarda++ < 50) {
        var rr = aleat(0, 3), cc = aleat(0, 3);
        if (rr === r || cc === c) continue; // a linha e a coluna do "?" ficam com pistas
        if (vazios.some(function (v) { return v[0] === rr && v[1] === cc; })) continue;
        vazios.push([rr, cc]);
      }
      var html = '<table class="sudoku">';
      for (var i = 0; i < 4; i++) {
        html += '<tr>';
        for (var j = 0; j < 4; j++) {
          var vazio = vazios.some(function (v) { return v[0] === i && v[1] === j; });
          html += '<td class="' + (i === r && j === c ? 'sq-q' : vazio ? 'sq-v' : '') + (j === 1 ? ' sq-dir' : '') + (i === 1 ? ' sq-baixo' : '') + '">' + (i === r && j === c ? '?' : vazio ? '' : g[i][j]) + '</td>';
        }
        html += '</tr>';
      }
      html += '</table>';
      return tec('Mini-sudoku: cada linha, coluna e quadrado tem 1, 2, 3 e 4.', 'Que número vai no lugar do ?', certa, { imagem: html, imgPequena: true, dica: 'Vê que números já estão na linha e na coluna do ?' });
    };
  }

  /* 9. Quadrado mágico (todas as linhas somam o mesmo) */
  function magico(ano) {
    return function (n) {
      var q = [[2, 7, 6], [9, 5, 1], [4, 3, 8]], rot = aleat(0, 3), k = n === 1 ? 0 : aleat(1, ano >= 5 ? 10 : 4);
      for (var t = 0; t < rot; t++) q = [[q[2][0], q[1][0], q[0][0]], [q[2][1], q[1][1], q[0][1]], [q[2][2], q[1][2], q[0][2]]];
      if (Math.random() < .5) q = q.map(function (l) { return l.slice().reverse(); });
      q = q.map(function (l) { return l.map(function (v) { return v + k; }); });
      var soma = 15 + 3 * k, r = aleat(0, 2), c = aleat(0, 2), html = '<table class="sudoku magico">';
      for (var i = 0; i < 3; i++) { html += '<tr>'; for (var j = 0; j < 3; j++) html += '<td class="' + (i === r && j === c ? 'sq-q' : '') + '">' + (i === r && j === c ? '?' : q[i][j]) + '</td>'; html += '</tr>'; }
      html += '</table>';
      return tec('Quadrado mágico: cada linha e cada coluna soma ' + soma + '.', 'Que número vai no lugar do ?', q[r][c], { imagem: html, imgPequena: true, dica: 'Soma os outros dois números da linha e vê quanto falta para ' + soma + '.' });
    };
  }

  /* 10. Quem é quem? (lógica) */
  var NOMES = ['Ana', 'Rui', 'Zé', 'Inês', 'Tiago', 'Rita', 'Duarte', 'Maria', 'Tomás', 'Leonor'];
  function quem() {
    return function () {
      var p = baralhar(NOMES).slice(0, 3); // ordem: p[0] > p[1] > p[2]
      var tema = escolher([
        ['tem mais cromos do que', 'Quem tem mais cromos?', 'Quem tem menos cromos?'],
        ['marcou mais golos do que', 'Quem marcou mais golos?', 'Quem marcou menos golos?'],
        ['leu mais livros do que', 'Quem leu mais livros?', 'Quem leu menos livros?'],
        ['chegou antes de', 'Quem chegou primeiro?', 'Quem chegou em último?']
      ]);
      var frases = baralhar([p[0] + ' ' + tema[0] + ' ' + p[1] + '.', p[1] + ' ' + tema[0] + ' ' + p[2] + '.']).join(' ');
      var mais = Math.random() < .5;
      return escolha('Lê com atenção e pensa.', frases + ' ' + (mais ? tema[1] : tema[2]), mais ? p[0] : p[2], [p[1], mais ? p[2] : p[0]]);
    };
  }

  /* 11. Contar o que se vê (desenhos), para os mais novos */
  function contar() {
    return function (n) {
      var nomes = ['estrela', 'maca', 'peixe', 'balao', 'abelha'], k = escolher(nomes), q = aleat(n === 1 ? 2 : 4, n === 1 ? 6 : n === 2 ? 9 : 12);
      var NOME = { estrela: 'estrelas', maca: 'maçãs', peixe: 'peixes', balao: 'balões', abelha: 'abelhas' };
      var html = '<div class="contar-des">';
      for (var i = 0; i < q; i++) html += '<span>' + (DES ? DES.d[k] : '⭐') + '</span>';
      html += '</div>';
      return tec('Conta com o dedo, devagar.', (k === 'peixe' || k === 'balao' ? 'Quantos ' : 'Quantas ') + NOME[k] + ' há?', q, { imagem: html, imgPequena: true });
    };
  }

  window.DISC.logica = { nome: 'Desafios', ic: '🧩', cor: '#7048e8' };
  Object.keys(window.ANOS).forEach(function (a) {
    a = +a;
    if (!G[a]) return;
    var l = [padrao(a), sequencia(a), codigo(a), adivinha(a), intruso(a), balanca(a)];
    if (a <= 4) l.push(relogio(a));
    if (a <= 2) l.push(contar(a), relogio(a), padrao(a));
    if (a >= 2) l.push(sudoku(a));
    if (a >= 3) l.push(quem(a), magico(a));
    G[a].logica = l;
    var disc = window.ANOS[a].disc;
    if (disc.indexOf('logica') < 0) disc.push('logica');
  });
})();
