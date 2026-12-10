/* Ilha do Saber: conteúdos por ano e disciplina (baseados nas Aprendizagens Essenciais).
   Para acrescentar um ano: juntar uma entrada em ANOS e os geradores em G[ano].
   Cada gerador é function(nivel) -> tarefa. nivel = 1 (fácil), 2, 3 (difícil).
   Tipos de tarefa: escolha, completar, ligar, ordenar, classificar, teclado. */
(function () {
  var E = window.E;
  var baralhar = E.baralhar, aleat = E.aleat, escolher = E.escolher;
  function tirar(a, k) { return baralhar(a).slice(0, k); }
  function num(x) { return String(x).replace('.', ','); }           // 2.5 -> "2,5"
  function dec(x, casas) { return num(Number(x.toFixed(casas))); }

  /* ---------- Construtores de tarefas ---------- */
  function esc(instr, pergunta, certa, erradas, extra) {
    var vistos = {}; vistos[String(certa)] = 1;
    var errs = erradas.map(String).filter(function (x) { if (vistos[x]) return false; vistos[x] = 1; return true; });
    var t = { tipo: 'escolha', instr: instr, pergunta: pergunta, certa: String(certa), opcoes: baralhar([String(certa)].concat(errs)) };
    for (var k in extra || {}) t[k] = extra[k];
    return t;
  }
  function comp(frase, certa, erradas, imagem, instr) {
    return { tipo: 'completar', instr: instr || 'Completa a frase.', frase: frase, imagem: imagem || '', certa: certa, opcoes: baralhar([certa].concat(erradas)) };
  }
  // pares: lista de [esquerda, direita]; escolhe n pares com lados todos diferentes
  function lig(instr, pares, n) {
    n = n || 4; var esc_ = [], ve = {}, vd = {};
    baralhar(pares).forEach(function (p) {
      if (esc_.length < n && !ve[p[0]] && !vd[p[1]]) { esc_.push(p); ve[p[0]] = 1; vd[p[1]] = 1; }
    });
    return { tipo: 'ligar', instr: instr, pares: esc_ };
  }
  function ord(instr, pecas, juntar, imagem) {
    return { tipo: 'ordenar', instr: instr, pecas: pecas, juntar: juntar == null ? ' ' : juntar, imagem: imagem || '' };
  }
  function cls(instr, grupos, itens, n) {
    // itens: [[texto, indiceGrupo]]; garante pelo menos 1 de cada grupo
    n = n || 6; var porG = grupos.map(function (_, g) { return baralhar(itens.filter(function (i) { return i[1] === g; })); });
    var sel = [], g = 0, guarda = 0;
    while (sel.length < n && guarda++ < 100) { var l = porG[g % grupos.length]; if (l.length) sel.push(l.pop()); g++; }
    return { tipo: 'classificar', instr: instr, grupos: grupos, itens: baralhar(sel) };
  }
  function tec(instr, pergunta, resposta, extra) {
    var t = { tipo: 'teclado', instr: instr, pergunta: pergunta, resposta: String(resposta) };
    for (var k in extra || {}) t[k] = extra[k];
    return t;
  }
  function errNum(c, n, min, passo) {    // respostas erradas perto da certa
    var s = {}, out = []; s[c] = 1; passo = passo || 1; var g = 0;
    while (out.length < n && g++ < 200) { var v = c + (aleat(1, 3) * passo) * (Math.random() < .5 ? -1 : 1); if (v >= (min || 0) && !s[v]) { s[v] = 1; out.push(v); } }
    return out;
  }
  function rep(emo, n) { var s = ''; for (var i = 0; i < n; i++) s += emo; return s; }

  /* ====================================================================
     BANCOS PARTILHADOS
     ==================================================================== */
  var DESENHOS = [ // palavra, emoji, sílabas
    ['gato', '🐱', 'ga-to'], ['pato', '🦆', 'pa-to'], ['sapo', '🐸', 'sa-po'], ['bola', '⚽', 'bo-la'], ['casa', '🏠', 'ca-sa'],
    ['maçã', '🍎', 'ma-çã'], ['lua', '🌙', 'lu-a'], ['vaca', '🐄', 'va-ca'], ['cavalo', '🐴', 'ca-va-lo'], ['banana', '🍌', 'ba-na-na'],
    ['livro', '📖', 'li-vro'], ['peixe', '🐟', 'pei-xe'], ['leite', '🥛', 'lei-te'], ['galinha', '🐔', 'ga-li-nha'], ['coelho', '🐰', 'co-e-lho'],
    ['tartaruga', '🐢', 'tar-ta-ru-ga'], ['sapato', '👞', 'sa-pa-to'], ['macaco', '🐒', 'ma-ca-co'], ['uva', '🍇', 'u-va'], ['pera', '🍐', 'pe-ra'],
    ['cenoura', '🥕', 'ce-nou-ra'], ['bolo', '🎂', 'bo-lo'], ['balão', '🎈', 'ba-lão'], ['cama', '🛏️', 'ca-ma'], ['dado', '🎲', 'da-do'],
    ['abelha', '🐝', 'a-be-lha'], ['foguete', '🚀', 'fo-gue-te'], ['estrela', '⭐', 'es-tre-la'], ['tomate', '🍅', 'to-ma-te'], ['menina', '👧', 'me-ni-na'],
    ['bota', '👢', 'bo-ta'], ['mota', '🏍️', 'mo-ta'], ['panda', '🐼', 'pan-da'], ['pipoca', '🍿', 'pi-po-ca'], ['girafa', '🦒', 'gi-ra-fa'],
    ['caracol', '🐌', 'ca-ra-col'], ['ovelha', '🐑', 'o-ve-lha'], ['relógio', '⌚', 're-ló-gio'], ['urso', '🐻', 'ur-so'], ['ananás', '🍍', 'a-na-nás'],
    ['janela', '🪟', 'ja-ne-la'], ['óculos', '👓', 'ó-cu-los'], ['avião', '✈️', 'a-vi-ão'], ['comboio', '🚂', 'com-boi-o'], ['nuvem', '☁️', 'nu-vem']
  ].filter(function (d) { return d[0] !== 'janela'; }); // 🪟 não existe no iPad antigo

  var FORMAS = {
    'círculo': '<svg viewBox="0 0 60 60" width="62" height="62"><circle cx="30" cy="30" r="25" fill="#4cc9f0"/></svg>',
    'quadrado': '<svg viewBox="0 0 60 60" width="62" height="62"><rect x="7" y="7" width="46" height="46" fill="#ffd23f"/></svg>',
    'triângulo': '<svg viewBox="0 0 60 60" width="62" height="62"><polygon points="30,5 56,54 4,54" fill="#ff5fa2"/></svg>',
    'retângulo': '<svg viewBox="0 0 80 60" width="82" height="62"><rect x="3" y="14" width="74" height="34" fill="#5ad06a"/></svg>'
  };

  /* ====================================================================
     1.º ANO
     ==================================================================== */
  var P1_FRASES = [ // frase, palavra certa, erradas, desenho
    ['O ___ ladra muito.', 'cão', ['gato', 'sapo', 'pato'], '🐶'],
    ['O ___ bebe leite.', 'gato', ['sapo', 'pato', 'leão'], '🐱'],
    ['A ___ dá leite.', 'vaca', ['bola', 'mota', 'lua'], '🐄'],
    ['O ___ salta no lago.', 'sapo', ['pão', 'dado', 'bolo'], '🐸'],
    ['O ___ brilha no céu.', 'sol', ['pé', 'dado', 'bolo'], '☀️'],
    ['O ___ é doce.', 'morango', ['sapato', 'dado', 'carro'], '🍓'],
    ['O Rui chuta a ___.', 'bola', ['mesa', 'lua', 'vaca'], '⚽'],
    ['A ___ vive no mar.', 'baleia', ['vaca', 'mota', 'bota'], '🐳'],
    ['A ___ é muito alta.', 'árvore', ['bola', 'mota', 'uva'], '🌳'],
    ['A Ana lê um ___.', 'livro', ['sapo', 'pé', 'dado'], '📖'],
    ['O ___ anda na estrada.', 'carro', ['peixe', 'livro', 'bolo'], '🚗'],
    ['A ___ voa no jardim.', 'borboleta', ['vaca', 'mesa', 'bota'], '🦋'],
    ['O ___ come cenouras.', 'coelho', ['peixe', 'sol', 'livro'], '🐰'],
    ['A ___ tem pétalas.', 'flor', ['mota', 'vaca', 'bota'], '🌷'],
    ['A ___ aparece à noite.', 'lua', ['vaca', 'uva', 'bota'], '🌙'],
    ['O ___ come bananas.', 'macaco', ['peixe', 'pato', 'carro'], '🐒'],
    ['A Lia come uma ___.', 'banana', ['mota', 'bota', 'vaca'], '🍌'],
    ['O ___ voa por cima das nuvens.', 'avião', ['sapo', 'dado', 'carro'], '✈️'],
    ['A ___ põe ovos.', 'galinha', ['vaca', 'mesa', 'bota'], '🐔'],
    ['A ___ tem duas rodas.', 'bicicleta', ['galinha', 'banana', 'vaca'], '🚲'],
    ['O pai faz um ___.', 'bolo', ['sapo', 'sol', 'pé'], '🎂'],
    ['A menina tem um ___ azul.', 'balão', ['peixe', 'pato', 'leão'], '🎈'],
    ['O ___ vive na selva.', 'leão', ['pato', 'livro', 'bolo'], '🦁'],
    ['A ___ molha o chão.', 'chuva', ['mesa', 'vaca', 'bota'], '🌧️'],
    ['O ___ está no prato.', 'pão', ['pé', 'sol', 'dado'], '🍞'],
    ['O ___ nada no lago.', 'pato', ['leão', 'carro', 'livro'], '🦆'],
    ['A Rita calça as ___.', 'botas', ['vacas', 'uvas', 'luas'], '👢'],
    ['O ___ vai para a escola.', 'menino', ['peixe', 'bolo', 'sapo'], '👦'],
    ['A ___ faz mel.', 'abelha', ['vaca', 'bota', 'mota'], '🐝'],
    ['O ___ anda devagar.', 'caracol', ['avião', 'carro', 'foguete'], '🐌'],
    ['A ___ tem um pescoço comprido.', 'girafa', ['vaca', 'pata', 'bota'], '🦒'],
    ['O ___ vai até à Lua.', 'foguete', ['caracol', 'sapato', 'bolo'], '🚀'],
    ['O avô bebe um copo de ___.', 'leite', ['sapo', 'pé', 'bolo'], '🥛'],
    ['A ___ é vermelha e redonda.', 'maçã', ['bota', 'mota', 'vaca'], '🍎']
  ];
  var P1_LIGAR_FRASES = [ // conjuntos de 4 com ligação única
    [['O gato', 'mia.'], ['O cão', 'ladra.'], ['A vaca', 'muge.'], ['O pássaro', 'canta.']],
    [['O peixe', 'nada no rio.'], ['A abelha', 'faz mel.'], ['A galinha', 'põe ovos.'], ['O coelho', 'come cenouras.']],
    [['O sol', 'brilha no céu.'], ['A chuva', 'molha o chão.'], ['O avião', 'voa nas nuvens.'], ['A bola', 'é redonda.']],
    [['O médico', 'trata os doentes.'], ['A professora', 'ensina os alunos.'], ['O padeiro', 'faz o pão.'], ['O bombeiro', 'apaga o fogo.']],
    [['A tesoura', 'corta o papel.'], ['O lápis', 'escreve no caderno.'], ['A borracha', 'apaga o erro.'], ['A mochila', 'leva os livros.']],
    [['O sapo', 'salta no lago.'], ['O leão', 'ruge na selva.'], ['O caracol', 'anda devagar.'], ['A girafa', 'come folhas altas.']],
    [['Eu lavo', 'os dentes.'], ['Eu como', 'a sopa.'], ['Eu bebo', 'água.'], ['Eu leio', 'um livro.']],
    [['A Lua', 'aparece à noite.'], ['A neve', 'é fria.'], ['O fogo', 'é quente.'], ['O açúcar', 'é doce.']]
  ];
  var P1_FRASES_ORD = ['O gato bebe leite.', 'A Ana come a sopa.', 'O sol é amarelo.', 'Eu gosto de bolo.', 'O pato nada no lago.',
    'A bola é azul.', 'O pai lê um livro.', 'A vaca dá leite.', 'O Tó joga à bola.', 'A Laura pinta uma flor.', 'O cão tem fome.'];
  var LETRAS = 'ABCDEFGHIJLMNOPRSTUVZ'.split('');

  var G = {};
  G[1] = {
    port: [
      function (n) { var f = escolher(P1_FRASES); return comp(f[0], f[1], f[2].slice(0, n === 1 ? 2 : 3), f[3], 'Olha para o desenho e completa a frase.'); },
      function (n) { var s = escolher(P1_LIGAR_FRASES); return lig('Liga cada parte da frase com um traço.', s); },
      function (n) { return lig('Liga cada palavra ao seu desenho.', DESENHOS.map(function (d) { return [d[0], d[1]]; }), n === 1 ? 3 : 4); },
      function (n) {
        var d = escolher(DESENHOS.filter(function (x) { return n === 1 ? x[2].split('-').length === 2 : true; }));
        var s = d[2].split('-'); return ord('Junta as sílabas e forma a palavra.', s, '', d[1]);
      },
      function (n) {
        var d = escolher(DESENHOS), l = d[0][0].toUpperCase().replace('Ó', 'O').replace('Á', 'A');
        var errs = tirar(LETRAS.filter(function (x) { return x !== l; }), n === 1 ? 2 : 3);
        return esc('Com que letra começa?', 'Com que letra começa ' + d[0] + '?', l, errs, { imagem: d[1], falarPergunta: 'Com que letra começa a palavra ' + d[0] + '?', grande: true });
      },
      function (n) {
        var ds = tirar(DESENHOS, n === 1 ? 3 : 4);
        return esc('Qual é a palavra?', 'Que palavra é esta?', ds[0][0], ds.slice(1).map(function (d) { return d[0]; }), { imagem: ds[0][1], naoLerOpcoes: true });
      },
      function (n) { if (n === 1) return null; var f = escolher(P1_FRASES_ORD); return ord('Põe as palavras por ordem.', f.split(' '), ' '); },
      function (n) {
        var d = escolher(DESENHOS), k = d[2].split('-').length;
        return esc('Quantas sílabas tem a palavra?', 'Quantas sílabas tem ' + d[0] + '?', k, [1, 2, 3, 4].filter(function (x) { return x !== k; }).slice(0, 3), { imagem: d[1], grande: true, dica: 'Bate palmas: ' + d[2] });
      }
    ],
    mat: [
      function (n) {
        var max = [5, 10, 15][n - 1], k = aleat(1, max), e = escolher(['🍎', '⭐', '🐟', '🌷', '🐞', '🎈', '⚽']);
        return esc('Conta e escolhe o número.', 'Quantos há?', k, errNum(k, 3, 1), { imagem: rep(e, k), imgPequena: true, grande: true });
      },
      function (n) {
        var e = escolher(['🍎', '⭐', '🐟', '🍓', '🐥']), max = n === 1 ? 6 : 10, pares = [], usados = {};
        while (pares.length < 4) { var k = aleat(1, max); if (!usados[k]) { usados[k] = 1; pares.push([String(k), rep(e, k)]); } }
        return lig('Liga cada número à quantidade certa.', pares);
      },
      function (n) {
        var max = [5, 10, 20][n - 1], a = aleat(0, max - 1), b = aleat(1, max - a), e = escolher(['🍎', '🍪', '🐟', '⭐']);
        if (n === 1) return esc('Quanto é?', a + ' + ' + b + ' = ?', a + b, errNum(a + b, 3, 0), { imagem: rep(e, a) + ' ➕ ' + rep(e, b), imgPequena: true, grande: true });
        return tec('Faz a conta.', a + ' + ' + b + ' = ?', a + b);
      },
      function (n) {
        var max = [5, 10, 20][n - 1], a = aleat(2, max), b = aleat(1, a);
        if (n === 1) return esc('Quanto fica?', a + ' − ' + b + ' = ?', a - b, errNum(a - b, 3, 0), { imagem: rep('🎈', a - b) + rep('💥', b), imgPequena: true, grande: true, dica: 'Rebentaram ' + b + ' balões.' });
        return tec('Faz a conta.', a + ' − ' + b + ' = ?', a - b);
      },
      function (n) {
        var max = [10, 20, 50][n - 1], s = {}, v = []; while (v.length < 3) { var k = aleat(0, max); if (!s[k]) { s[k] = 1; v.push(k); } }
        var maior = Math.random() < .5, c = maior ? Math.max.apply(null, v) : Math.min.apply(null, v);
        return esc(maior ? 'Qual é o maior número?' : 'Qual é o menor número?', maior ? 'Toca no MAIOR número.' : 'Toca no MENOR número.', c, v.filter(function (x) { return x !== c; }), { grande: true });
      },
      function (n) {
        var passo = n === 3 ? 2 : 1, ini = aleat(0, n === 1 ? 5 : 12), seq = [0, 1, 2, 3, 4].map(function (i) { return ini + i * passo; }), f = aleat(1, 3);
        var txt = seq.map(function (x, i) { return i === f ? '?' : x; }).join(', ');
        return esc('Que número falta?', txt, seq[f], errNum(seq[f], 3, 0), { grande: true });
      },
      function (n) {
        var nomes = Object.keys(FORMAS), c = escolher(nomes);
        return esc('Qual é a figura?', 'Toca no ' + c + '.', c, nomes.filter(function (x) { return x !== c; }).slice(0, n === 1 ? 2 : 3), { svgOpcoes: FORMAS });
      },
      function (n) {
        var pares = [], s = {}; while (pares.length < 4) { var a = aleat(1, n === 1 ? 4 : 9), b = aleat(1, n === 1 ? 4 : 9); if (!s[a + b]) { s[a + b] = 1; pares.push([a + ' + ' + b, String(a + b)]); } }
        return lig('Liga cada conta ao seu resultado.', pares);
      }
    ],
    meio: [
      function () {
        return cls('Arruma: é ser vivo ou não?', ['🌱 Ser vivo', '📦 Não vivo'], [
          ['🐶', 0], ['🌳', 0], ['🐟', 0], ['🌷', 0], ['🐦', 0], ['👧', 0], ['🐝', 0], ['🍄', 0],
          ['⚽', 1], ['🚗', 1], ['✏️', 1], ['🏠', 1], ['📱', 1], ['🎈', 1], ['⌚', 1], ['📖', 1]]);
      },
      function () {
        return lig('Liga cada sentido à parte do corpo.', [['👀', 'ver'], ['👂', 'ouvir'], ['👃', 'cheirar'], ['👅', 'saborear'], ['✋', 'tocar']]);
      },
      function () {
        var q = escolher([
          ['Em que estação cai mais neve?', 'Inverno', '⛄'], ['Em que estação vamos à praia?', 'Verão', '🏖️'],
          ['Em que estação nascem as flores?', 'Primavera', '🌷'], ['Em que estação caem as folhas?', 'Outono', '🍂']]);
        return esc('Estações do ano', q[0], q[1], ['Inverno', 'Primavera', 'Verão', 'Outono'].filter(function (x) { return x !== q[1]; }), { imagem: q[2] });
      },
      function () {
        return cls('Arruma os alimentos.', ['💪 Saudável', '🍬 Só às vezes'], [
          ['🍎', 0], ['🥕', 0], ['🥦', 0], ['🥛', 0], ['🍌', 0], ['🐟', 0], ['🍐', 0], ['🍅', 0],
          ['🍭', 1], ['🍩', 1], ['🍟', 1], ['🥤', 1], ['🍫', 1], ['🍰', 1], ['🍬', 1]]);
      },
      function (n) {
        var dias = ['segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado', 'domingo'], i = aleat(0, 6);
        var c = dias[(i + 1) % 7];
        return esc('Dias da semana', 'Que dia vem depois de ' + dias[i] + '?', c, tirar(dias.filter(function (d) { return d !== c && d !== dias[i]; }), 3));
      },
      function () {
        return lig('Liga cada pessoa da família.', [['O pai da mãe', 'é o avô.'], ['A mãe do pai', 'é a avó.'], ['O filho dos meus pais', 'é o meu irmão.'], ['A irmã da mãe', 'é a tia.'], ['O irmão do pai', 'é o tio.']]);
      },
      function () {
        var q = escolher([
          ['O boneco do semáforo está vermelho. O que faço?', 'Espero no passeio.', ['Atravesso a correr.', 'Jogo à bola na estrada.'], '🚦'],
          ['Onde devo atravessar a rua?', 'Na passadeira.', ['No meio dos carros.', 'Atrás de um autocarro.'], '🚸'],
          ['Antes de comer devo…', 'lavar as mãos.', ['ver televisão.', 'saltar na cama.'], '🙌'],
          ['No carro, eu vou sempre…', 'com o cinto posto.', ['de pé.', 'à janela.'], '🚗'],
          ['Depois de comer, devo…', 'lavar os dentes.', ['ir dormir sem lavar.', 'comer um doce.'], '😁']]);
        return esc('Regras de segurança e saúde', q[0], q[1], q[2], { imagem: q[3] });
      },
      function () {
        return lig('Liga cada animal à sua casa.', [['🐦', 'ninho'], ['🐝', 'colmeia'], ['🐶', 'casota'], ['🐟', 'aquário'], ['🐴', 'estábulo']]);
      }
    ]
  };

  /* ====================================================================
     2.º ANO
     ==================================================================== */
  var ANTONIMOS = [['alto', 'baixo'], ['grande', 'pequeno'], ['quente', 'frio'], ['cheio', 'vazio'], ['rápido', 'lento'], ['dia', 'noite'],
    ['abrir', 'fechar'], ['triste', 'alegre'], ['novo', 'velho'], ['subir', 'descer'], ['entrar', 'sair'], ['claro', 'escuro'], ['gordo', 'magro'], ['limpo', 'sujo']];
  var PLURAIS = [['flor', 'flores'], ['pão', 'pães'], ['mão', 'mãos'], ['animal', 'animais'], ['papel', 'papéis'], ['cão', 'cães'], ['mar', 'mares'],
    ['luz', 'luzes'], ['balão', 'balões'], ['caracol', 'caracóis'], ['lápis', 'lápis'], ['jardim', 'jardins'], ['anel', 'anéis'], ['limão', 'limões']];
  var FEMININOS = [['menino', 'menina'], ['gato', 'gata'], ['leão', 'leoa'], ['cavalo', 'égua'], ['pai', 'mãe'], ['rei', 'rainha'], ['galo', 'galinha'],
    ['avô', 'avó'], ['boi', 'vaca'], ['príncipe', 'princesa'], ['professor', 'professora'], ['homem', 'mulher']];
  var P2_FRASES = [
    ['A Sara ___ um copo de água.', 'bebe', ['come', 'lê', 'corre'], '🥛'], ['O Tiago ___ uma carta à avó.', 'escreve', ['bebe', 'come', 'dorme'], '✉️'],
    ['Os pássaros ___ nas árvores.', 'cantam', ['nadam', 'ladram', 'mugem'], '🐦'], ['À noite, eu ___ na minha cama.', 'durmo', ['corro', 'nado', 'canto'], '🛏️'],
    ['O João ___ no rio.', 'pesca', ['dorme', 'escreve', 'pinta'], '🎣'], ['A Marta ___ um desenho bonito.', 'pinta', ['bebe', 'come', 'pesca'], '🎨'],
    ['No verão, nós ___ no mar.', 'nadamos', ['dormimos', 'lemos', 'pintamos'], '🏊'], ['A mãe ___ a sopa.', 'prova', ['lê', 'escreve', 'pinta'], '🍲'],
    ['O vento ___ as folhas.', 'leva', ['come', 'lê', 'bebe'], '🍂'], ['A chuva ___ o jardim.', 'rega', ['come', 'lê', 'pinta'], '🌧️'],
    ['O cão ___ atrás da bola.', 'corre', ['lê', 'escreve', 'pinta'], '🐕'], ['Eu ___ os dentes depois de comer.', 'lavo', ['como', 'leio', 'pinto'], '😁']
  ];
  G[2] = {
    port: [
      function (n) { var f = escolher(P2_FRASES); return comp(f[0], f[1], f[2].slice(0, n === 1 ? 2 : 3), n === 3 ? '' : f[3]); },
      function () { return lig('Liga as palavras com sentido contrário.', ANTONIMOS); },
      function () { return lig('Liga o singular ao plural.', PLURAIS); },
      function () { return lig('Liga o masculino ao feminino.', FEMININOS); },
      function (n) {
        var ps = tirar(['abelha', 'bola', 'casa', 'dado', 'escola', 'faca', 'gato', 'janela', 'livro', 'mesa', 'navio', 'ovo', 'pato', 'rato', 'sapo', 'tigre', 'uva', 'vaca', 'zebra'], n === 1 ? 3 : 4);
        ps.sort(function (a, b) { return a.localeCompare(b, 'pt'); });
        return ord('Põe por ordem alfabética.', ps, ' · ');
      },
      function (n) { var f = escolher(P1_FRASES_ORD.concat(['As crianças brincam no recreio.', 'O comboio passa pela ponte.', 'A avó faz uma camisola de lã.'])); return ord('Põe as palavras por ordem.', f.split(' '), ' '); },
      function () {
        var q = escolher([['casa', 'caza', 'kasa'], ['pássaro', 'pásaro', 'passaro'], ['girafa', 'jirafa', 'girrafa'], ['cinco', 'sinco', 'cimco'], ['caixa', 'caicha', 'caxa'],
          ['hospital', 'ospital', 'hospitau'], ['homem', 'ómem', 'homen'], ['carro', 'carrro', 'karro'], ['chave', 'xave', 'chavi'], ['bicicleta', 'bisicleta', 'biciqueta']]);
        return esc('Qual está bem escrita?', 'Toca na palavra bem escrita.', q[0], q.slice(1), { naoLerOpcoes: true });
      }
    ],
    mat: [
      function (n) { var max = [30, 60, 100][n - 1], a = aleat(1, max - 1), b = aleat(1, max - a); return tec('Faz a conta.', a + ' + ' + b + ' = ?', a + b); },
      function (n) { var max = [20, 50, 100][n - 1], a = aleat(5, max), b = aleat(1, a); return tec('Faz a conta.', a + ' − ' + b + ' = ?', a - b); },
      function (n) { var t = escolher(n === 1 ? [2, 10] : n === 2 ? [2, 5, 10] : [2, 3, 4, 5, 10]), b = aleat(1, 10); return tec('Tabuada do ' + t, t + ' × ' + b + ' = ?', t * b); },
      function () { var k = aleat(1, 10), dob = Math.random() < .5; return dob ? tec('O dobro', 'Qual é o dobro de ' + k + '?', 2 * k) : tec('A metade', 'Qual é a metade de ' + (2 * k) + '?', k); },
      function (n) {
        var h = aleat(1, 12), meia = n > 1 && Math.random() < .5;
        var cp = 0x1F550 + (h - 1) + (meia ? 12 : 0), relogio = String.fromCodePoint ? String.fromCodePoint(cp) : '🕐';
        var c = h + (meia ? ' e meia' : ' horas'), errs = [];
        while (errs.length < 3) { var hh = aleat(1, 12), mm = n > 1 && Math.random() < .5; var t = hh + (mm ? ' e meia' : ' horas'); if (t !== c && errs.indexOf(t) < 0) errs.push(t); }
        return esc('Que horas são?', 'Que horas marca o relógio?', c, errs, { imagem: relogio, imagemGrande: true });
      },
      function (n) {
        var passo = escolher([2, 5, 10]), ini = passo * aleat(0, 5), seq = [0, 1, 2, 3, 4].map(function (i) { return ini + i * passo; }), f = aleat(2, 4);
        return esc('Que número falta?', seq.map(function (x, i) { return i === f ? '?' : x; }).join(', '), seq[f], errNum(seq[f], 3, 0, passo === 2 ? 1 : passo / 5 * 2));
      },
      function () {
        var k = aleat(11, 99), d = Math.floor(k / 10), u = k % 10;
        return esc('Dezenas e unidades', d + ' dezenas e ' + u + ' unidades = ?', k, [u * 10 + d, d + u, k + 10, k - 1].filter(function (x) { return x !== k; }), { grande: true });
      },
      function () {
        var moedas = [['1 €', 100], ['2 €', 200], ['50 cêntimos', 50], ['20 cêntimos', 20], ['10 cêntimos', 10], ['5 cêntimos', 5]];
        var a = escolher(moedas), b = escolher(moedas), t = a[1] + b[1];
        var f = function (c) { return c >= 100 ? (c % 100 ? (c / 100).toFixed(2).replace('.', ',') + ' €' : (c / 100) + ' €') : c + ' cêntimos'; };
        var e = errNum(t, 3, 5, 10).map(f);
        return esc('Dinheiro', 'Tenho ' + a[0] + ' e ' + b[0] + '. Quanto tenho?', f(t), e, { imagem: '💰' });
      }
    ],
    meio: [
      function () { return ord('Põe os meses por ordem.', (function () { var m = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'], i = aleat(0, 8); return m.slice(i, i + 4); })(), ' → '); },
      function () { return lig('Liga o animal ao revestimento do corpo.', [['🐔 galinha', 'penas'], ['🐟 peixe', 'escamas'], ['🐻 urso', 'pelos'], ['🐢 tartaruga', 'carapaça'], ['🐦 pássaro', 'penas']]); },
      function () { return lig('Liga cada profissão ao que usa.', [['👨‍🍳 cozinheiro', 'panela'], ['👩‍⚕️ médica', 'estetoscópio'], ['👨‍🚒 bombeiro', 'mangueira'], ['👩‍🏫 professora', 'quadro'], ['👨‍🌾 agricultor', 'trator']].map(function (p) { return [p[0].split(' ')[1], p[1]]; })); },
      function () {
        return cls('Como se deslocam?', ['🐾 Andam', '🕊️ Voam', '🌊 Nadam'], [['🐶', 0], ['🐴', 0], ['🐘', 0], ['🐦', 1], ['🦋', 1], ['🐝', 1], ['🐟', 2], ['🐬', 2], ['🐙', 2]]);
      },
      function () {
        var q = escolher([['Quantos meses tem um ano?', '12', ['10', '7', '24']], ['Quantos dias tem uma semana?', '7', ['5', '10', '12']], ['Que mês vem a seguir a dezembro?', 'janeiro', ['novembro', 'fevereiro', 'março']],
          ['Em que mês é o Natal?', 'dezembro', ['janeiro', 'agosto', 'abril']], ['Quantas estações tem o ano?', '4', ['2', '3', '12']]]);
        return esc('O tempo e o calendário', q[0], q[1], q[2]);
      },
      function () { return cls('De onde vem?', ['🐄 Dos animais', '🌱 Das plantas'], [['🥛 leite', 0], ['🥚 ovo', 0], ['🧀 queijo', 0], ['🍯 mel', 0], ['🍞 pão', 1], ['🍎 maçã', 1], ['🥕 cenoura', 1], ['🍚 arroz', 1]]); },
      function () { return lig('Liga o tempo ao que vestimos.', [['🌧️ chuva', 'guarda-chuva'], ['☀️ muito calor', 'calções'], ['❄️ neve', 'casaco e luvas'], ['🌬️ vento frio', 'gorro']]); }
    ]
  };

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
