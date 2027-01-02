/* Ilha do Saber: mais exercícios ao nível da Laura (1.º ano) e do Simão (4.º ano).
   Juntam-se aos geradores existentes (window.GERADORES). Compatível com iOS 12. */
(function () {
  var E = window.E, G = window.GERADORES;
  if (!G) return;
  var baralhar = E.baralhar, escolher = E.escolher;
  function aleat(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function tirar(a, k) { return baralhar(a).slice(0, k); }
  function esc(instr, pergunta, certa, erradas, extra) {
    var vistos = {}; vistos[String(certa)] = 1;
    var errs = erradas.map(String).filter(function (x) { if (vistos[x]) return false; vistos[x] = 1; return true; });
    var t = { tipo: 'escolha', instr: instr, pergunta: pergunta, certa: String(certa), opcoes: baralhar([String(certa)].concat(errs)) };
    for (var k in extra || {}) t[k] = extra[k];
    return t;
  }
  function comp(frase, certa, erradas, imagem, instr) { return { tipo: 'completar', instr: instr || 'Completa a frase.', frase: frase, imagem: imagem || '', certa: certa, opcoes: baralhar([certa].concat(erradas)) }; }
  function lig(instr, pares, n) {
    n = n || 4; var s = [], ve = {}, vd = {};
    baralhar(pares).forEach(function (p) { if (s.length < n && !ve[p[0]] && !vd[p[1]]) { s.push(p); ve[p[0]] = 1; vd[p[1]] = 1; } });
    return { tipo: 'ligar', instr: instr, pares: s };
  }
  function ord(instr, pecas, juntar, imagem) { return { tipo: 'ordenar', instr: instr, pecas: pecas, juntar: juntar == null ? ' ' : juntar, imagem: imagem || '' }; }
  function cls(instr, grupos, itens, n) {
    n = n || 6; var porG = grupos.map(function (_, g) { return baralhar(itens.filter(function (i) { return i[1] === g; })); });
    var sel = [], g = 0, guarda = 0;
    while (sel.length < n && guarda++ < 100) { var l = porG[g % grupos.length]; if (l.length) sel.push(l.pop()); g++; }
    return { tipo: 'classificar', instr: instr, grupos: grupos, itens: baralhar(sel) };
  }
  function tec(instr, pergunta, resposta, extra) { var t = { tipo: 'teclado', instr: instr, pergunta: pergunta, resposta: String(resposta) }; for (var k in extra || {}) t[k] = extra[k]; return t; }
  function errNum(c, n, min) { var s = {}, out = [], g = 0; s[c] = 1; while (out.length < n && g++ < 200) { var v = c + aleat(1, 3) * (Math.random() < .5 ? -1 : 1); if (v >= (min || 0) && !s[v]) { s[v] = 1; out.push(v); } } return out; }
  function rep(e, n) { var s = ''; for (var i = 0; i < n; i++) s += e; return s; }
  function junta(ano, disc, lista) { if (G[ano] && G[ano][disc]) G[ano][disc] = G[ano][disc].concat(lista); }

  /* ==================== LAURA: 1.º ano ==================== */
  var RIMAS = [['gato', 'pato'], ['bola', 'cola'], ['mão', 'pão'], ['flor', 'cor'], ['sapo', 'trapo'], ['mesa', 'princesa'], ['janela', 'panela'], ['coelho', 'espelho'], ['sol', 'caracol'], ['leão', 'avião'], ['faca', 'vaca'], ['rato', 'prato']];
  var ANIMAIS_CASA = [['🐟 peixe', 1], ['🐬 golfinho', 1], ['🐙 polvo', 1], ['🦀 caranguejo', 1], ['🐄 vaca', 0], ['🐑 ovelha', 0], ['🐇 coelho', 0], ['🐴 cavalo', 0], ['🦊 raposa', 0], ['🐳 baleia', 1]];
  var ESTACOES = [['☀️ Verão', 'praia e calor'], ['🍂 Outono', 'folhas a cair'], ['❄️ Inverno', 'frio e chuva'], ['🌸 Primavera', 'flores a nascer']];
  var DIAS = ['segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado', 'domingo'];
  var FRUTOS = ['🍎', '🍌', '🍓', '🍐', '🍊', '🍇'];

  junta(1, 'port', [
    function (n) { var r = escolher(RIMAS), outras = tirar(RIMAS.filter(function (x) { return x !== r; }), n === 1 ? 2 : 3).map(function (x) { return x[1]; }); return esc('Qual é a palavra que rima?', 'Rima com «' + r[0] + '»', r[1], outras, { falarPergunta: 'Qual é a palavra que rima com ' + r[0] + '?' }); },
    function (n) { return lig('Liga as palavras que rimam.', RIMAS, n === 1 ? 3 : 4); },
    function (n) {
      var pal = escolher(['gato', 'bola', 'casa', 'lua', 'pato', 'mesa', 'uva', 'sapo', 'dedo', 'vaca', 'faca', 'mala']);
      var voc = pal.split('').filter(function (c) { return 'aeiou'.indexOf(c) >= 0; }).length;
      return esc('Quantas vogais tem a palavra?', pal.toUpperCase(), voc, [voc + 1, voc - 1 || 3, voc + 2], { grande: true, falarPergunta: 'Quantas vogais tem a palavra ' + pal + '?' });
    },
    function (n) {
      var f = escolher([['A Lia', 'tem', 'um', 'gato.'], ['O pai', 'lê', 'o', 'jornal.'], ['A mãe', 'faz', 'um', 'bolo.'], ['O Tó', 'come', 'a', 'sopa.'], ['A Laura', 'gosta', 'de', 'pintar.']]);
      return ord('Põe as palavras pela ordem certa e forma a frase.', n === 1 ? [f[0], f[1] + ' ' + f[2], f[3]] : f, ' ');
    }
  ]);
  junta(1, 'mat', [
    function (n) { var max = n === 1 ? 6 : n === 2 ? 10 : 15, k = aleat(2, max), fr = escolher(FRUTOS); return esc('Conta os frutos.', 'Quantos são?', k, errNum(k, 3, 1), { imagem: rep(fr, k), imgPequena: k > 8 }); },
    function (n) { var max = n === 1 ? 5 : 9, a = aleat(1, max), b = aleat(1, max), fr = escolher(FRUTOS); return tec('Junta e conta.', rep(fr, a) + ' + ' + rep(fr, b), a + b, { falarPergunta: 'Quantos são ' + a + ' mais ' + b + '?' }); },
    function (n) { var max = n === 1 ? 10 : n === 2 ? 20 : 50, a = aleat(1, max), b = aleat(1, max); if (a === b) b = a + 1; return esc('Qual é o número maior?', a + ' ou ' + b + '?', Math.max(a, b), [Math.min(a, b)], { grande: true }); },
    function (n) { var ini = aleat(1, n === 1 ? 5 : 15), passo = n === 3 ? 2 : 1; var s = []; for (var i = 0; i < 4; i++) s.push(String(ini + i * passo)); return ord('Ordena os números do mais pequeno para o maior.', s, '  '); },
    function (n) { var d = aleat(1, n === 1 ? 2 : 4), u = aleat(0, 9); return tec('Quantas são?', d + (d === 1 ? ' dezena' : ' dezenas') + ' e ' + u + (u === 1 ? ' unidade' : ' unidades'), d * 10 + u); }
  ]);
  junta(1, 'meio', [
    function (n) { return cls('Onde vive cada animal?', ['🌳 Na terra', '🌊 No mar'], ANIMAIS_CASA, n === 1 ? 4 : 6); },
    function (n) { return lig('Liga cada estação do ano ao que acontece.', ESTACOES, n === 1 ? 3 : 4); },
    function (n) { var i = aleat(0, 5); return esc('Os dias da semana.', 'Que dia vem depois de ' + DIAS[i] + '?', DIAS[i + 1], tirar(DIAS.filter(function (d, j) { return j !== i + 1 && j !== i; }), 2)); },
    function (n) { var i = aleat(0, n === 1 ? 4 : 3), k = n === 1 ? 3 : 4; return ord('Põe os dias da semana pela ordem.', DIAS.slice(i, i + k), ' '); },
    function (n) { var p = escolher([['🦷', 'Para lavar os dentes uso a…', 'escova', ['colher', 'toalha']], ['🧼', 'Antes de comer, lavo as…', 'mãos', ['orelhas', 'meias']], ['🚦', 'Atravesso a rua quando o boneco está…', 'verde', ['vermelho', 'amarelo']], ['🌙', 'À noite, para crescer bem, eu…', 'durmo', ['corro', 'grito']]]); return comp(p[1] + ' ___', p[2], p[3], p[0], 'Completa a frase.'); }
  ]);

  /* ==================== SIMÃO: 4.º ano (com futebol) ==================== */
  var CLASSES = [['bola', 0], ['estádio', 0], ['treinador', 0], ['equipa', 0], ['rápido', 1], ['enorme', 1], ['feliz', 1], ['verde', 1], ['correr', 2], ['rematar', 2], ['defender', 2], ['marcar', 2]];
  var SINONIMOS = [['contente', 'feliz'], ['rápido', 'veloz'], ['começar', 'iniciar'], ['bonito', 'belo'], ['falar', 'dizer'], ['oferecer', 'dar'], ['acabar', 'terminar'], ['casa', 'lar']];
  var ANTONIMOS = [['ganhar', 'perder'], ['alto', 'baixo'], ['entrar', 'sair'], ['rápido', 'lento'], ['abrir', 'fechar'], ['cheio', 'vazio'], ['ataque', 'defesa'], ['primeiro', 'último']];
  var TEMPOS = [['Ontem o Simão ___ dois golos.', 'marcou', ['marca', 'marcará']], ['Amanhã a equipa ___ contra o Porto.', 'jogará', ['jogou', 'joga']], ['Agora o guarda-redes ___ a bola.', 'defende', ['defendeu', 'defenderá']], ['No sábado passado nós ___ o jogo.', 'ganhámos', ['ganhamos', 'ganharemos']], ['Para a semana eu ___ as chuteiras novas.', 'estrearei', ['estreei', 'estreio']]];
  var PLANETAS = ['Mercúrio', 'Vénus', 'Terra', 'Marte', 'Júpiter', 'Saturno', 'Urano', 'Neptuno'];
  var RIOS = [['Tejo', 'Lisboa'], ['Douro', 'Porto'], ['Mondego', 'Coimbra'], ['Guadiana', 'Mértola'], ['Sado', 'Setúbal'], ['Lima', 'Viana do Castelo']];
  var HISTORIA = [['1143', 'Portugal torna-se um reino'], ['1498', 'Vasco da Gama chega à Índia'], ['1640', 'Restauração da Independência'], ['1910', 'Implantação da República'], ['1974', '25 de Abril: volta a liberdade'], ['1986', 'Portugal entra na CEE (hoje UE)']];
  var ORGAOS = [['coração', 'bombeia o sangue'], ['pulmões', 'respiração'], ['estômago', 'digestão'], ['cérebro', 'comanda o corpo'], ['rins', 'limpam o sangue'], ['ossos', 'sustentam o corpo']];

  junta(4, 'port', [
    function (n) { return cls('Arruma as palavras: nome, adjetivo ou verbo?', ['Nome', 'Adjetivo', 'Verbo'], CLASSES, n === 1 ? 6 : 9); },
    function (n) { return lig('Liga as palavras com o mesmo significado (sinónimos).', SINONIMOS, 4); },
    function (n) { return lig('Liga as palavras com significado contrário (antónimos).', ANTONIMOS, 4); },
    function (n) { var t = escolher(TEMPOS); return comp(t[0], t[1], t[2], '⚽', 'Escolhe o verbo no tempo certo.'); },
    function (n) { var p = escolher([['estádio', ['estadio', 'éstadio']], ['árbitro', ['arbitro', 'arbítro']], ['médio', ['medio', 'mèdio']], ['pênalti', null], ['golo', ['gôlo', 'gólo']], ['bancada', ['báncada', 'bancáda']], ['público', ['publico', 'publíco']], ['equipa', ['équipa', 'equípa']]].filter(function (x) { return x[1]; })); return esc('Qual está bem escrita?', 'Escolhe a palavra com a acentuação certa.', p[0], p[1]); }
  ]);
  junta(4, 'mat', [
    function (n) { var a = aleat(n === 1 ? 2 : 3, n === 3 ? 9 : 6), j = aleat(5, 12); return tec('Problema de futebol ⚽', 'A equipa marcou ' + a + ' golos em cada jogo. Jogou ' + j + ' jogos. Quantos golos marcou ao todo?', a * j); },
    function (n) { var lug = aleat(n === 1 ? 2 : 10, n === 1 ? 9 : 40) * 100, ocup = aleat(1, lug / 100 - 1) * 100; return tec('Problema do estádio 🏟️', 'O estádio tem ' + lug + ' lugares. Já entraram ' + ocup + ' adeptos. Quantos lugares estão livres?', lug - ocup); },
    function (n) { var b = escolher([5, 6, 8, 10, 12]), k = aleat(2, n === 1 ? 5 : 12); return tec('Bilhetes 🎟️', 'Cada bilhete custa ' + b + ' €. Quanto custam ' + k + ' bilhetes?', b * k); },
    function (n) { var tot = escolher([12, 16, 20, 24, 30, 36, 40]), d = escolher([2, 3, 4]); if (tot % d) d = 2; var f = escolher([1, 1, 2]); if (f >= d) f = 1; return tec('Frações ⚽', 'Uma equipa tem ' + tot + ' bolas. ' + (f === 1 ? '1/' + d : f + '/' + d) + ' são novas. Quantas bolas novas há?', tot / d * f); },
    function (n) { var x = aleat(2, n === 3 ? 999 : 99), m = escolher(n === 1 ? [10] : [10, 100, 1000]); return tec('Multiplicar por ' + m, x + ' × ' + m + ' = ', x * m); },
    function (n) { var c = aleat(20, n === 1 ? 50 : 105), l = aleat(10, 68); if (l >= c) l = c - 5; return tec('Perímetro do campo ⚽', 'Um campo retangular mede ' + c + ' m de comprimento e ' + l + ' m de largura. Qual é o perímetro?', 2 * (c + l), { imagem: '🥅' }); },
    function (n) { var h = aleat(14, 20), m = escolher([0, 15, 30, 45]), dur = escolher([90, 105, 120]); var tf = h * 60 + m + dur; var r = Math.floor(tf / 60) + 'h' + (tf % 60 < 10 ? '0' : '') + (tf % 60); var errs = [Math.floor(tf / 60) + 1 + 'h' + (tf % 60 < 10 ? '0' : '') + (tf % 60), Math.floor(tf / 60) + 'h' + ((tf + 15) % 60 < 10 ? '0' : '') + ((tf + 15) % 60), h + 1 + 'h' + (m < 10 ? '0' : '') + m]; return esc('Horas ⏰', 'O jogo começa às ' + h + 'h' + (m < 10 ? '0' : '') + m + ' e dura ' + dur + ' minutos (com intervalo). A que horas acaba?', r, errs); }
  ]);
  junta(4, 'meio', [
    function (n) { var i = aleat(0, 8 - (n === 1 ? 3 : 4)), k = n === 1 ? 3 : 4; return ord('Ordena os planetas a partir do Sol.', PLANETAS.slice(i, i + k), ' ', '☀️'); },
    function (n) { return lig('Liga cada rio a uma cidade por onde passa.', RIOS, 4); },
    function (n) { return lig('Liga cada data ao acontecimento da História de Portugal.', HISTORIA, n === 1 ? 3 : 4); },
    function (n) { return lig('Liga cada órgão à sua função.', ORGAOS, 4); },
    function (n) { var p = escolher([['Qual é o maior planeta do Sistema Solar?', 'Júpiter', ['Terra', 'Marte', 'Saturno']], ['Qual é o rio mais comprido de Portugal?', 'Tejo', ['Douro', 'Mondego', 'Sado']], ['Qual é a capital de Portugal?', 'Lisboa', ['Porto', 'Coimbra', 'Braga']], ['Quem foi o primeiro rei de Portugal?', 'D. Afonso Henriques', ['D. Dinis', 'D. Manuel I', 'D. João I']], ['Quantos arquipélagos tem Portugal?', '2', ['1', '3', '4']], ['Qual é a serra mais alta de Portugal continental?', 'Serra da Estrela', ['Serra do Gerês', 'Serra de Sintra', 'Serra do Marão']]]); return esc('Estudo do Meio', p[0], p[1], p[2]); }
  ]);
})();
