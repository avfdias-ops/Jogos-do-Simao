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

  window.CT = { G: G, ANTONIMOS: ANTONIMOS, P1_FRASES_ORD: P1_FRASES_ORD, esc: esc, comp: comp, lig: lig, ord: ord, cls: cls, tec: tec, errNum: errNum, rep: rep, tirar: tirar, num: num, dec: dec, baralhar: baralhar, aleat: aleat, escolher: escolher };
})();
