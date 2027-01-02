/* Ilha do Saber: desenhos originais (SVG) que substituem os emojis grandes dos exercícios.
   Também desenha relógios de ponteiros a sério. Compatível com iOS 12 (sem ?. nem ??). */
(function () {
  var C = '#33264a';
  function S(dentro, extra) {
    return '<svg class="desenho' + (extra ? ' ' + extra : '') + '" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">' +
      '<ellipse cx="60" cy="110" rx="34" ry="6" fill="rgba(0,0,0,.13)"/>' +
      '<g stroke="' + C + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">' + dentro + '</g></svg>';
  }
  function olhos(x1, x2, y, r) {
    r = r || 4;
    return '<circle cx="' + x1 + '" cy="' + y + '" r="' + r + '" fill="' + C + '" stroke="none"/><circle cx="' + x2 + '" cy="' + y + '" r="' + r + '" fill="' + C + '" stroke="none"/>' +
      '<circle cx="' + (x1 + 1.3) + '" cy="' + (y - 1.5) + '" r="' + (r / 2.6) + '" fill="#fff" stroke="none"/><circle cx="' + (x2 + 1.3) + '" cy="' + (y - 1.5) + '" r="' + (r / 2.6) + '" fill="#fff" stroke="none"/>';
  }
  function sorriso(x, y, w) { w = w || 8; return '<path d="M' + (x - w) + ' ' + y + ' Q' + x + ' ' + (y + w * .9) + ' ' + (x + w) + ' ' + y + '" fill="none"/>'; }
  function bochechas(x1, x2, y) { return '<ellipse cx="' + x1 + '" cy="' + y + '" rx="5" ry="3" fill="#ff8fab" stroke="none" opacity=".7"/><ellipse cx="' + x2 + '" cy="' + y + '" rx="5" ry="3" fill="#ff8fab" stroke="none" opacity=".7"/>'; }
  function brilho(x, y, rx, ry) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#fff" stroke="none" opacity=".55" transform="rotate(-30 ' + x + ' ' + y + ')"/>'; }

  var D = {};
  D.gota = S('<path d="M60 12 C60 12 28 52 28 74 A32 32 0 0 0 92 74 C92 52 60 12 60 12Z" fill="#4dabf7"/>' + brilho(45, 62, 6, 12) + olhos(50, 70, 76) + sorriso(60, 86, 7) + bochechas(43, 77, 84));
  D.sol = S('<g fill="#ffa94d" stroke="#f08c00" stroke-width="2"><animateTransform attributeName="transform" type="rotate" from="0 60 58" to="360 60 58" dur="14s" repeatCount="indefinite"/>' +
    [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return '<path d="M52 24 Q60 0 68 24Z" transform="rotate(' + a + ' 60 58)"/>'; }).join('') + '</g>' +
    '<circle cx="60" cy="58" r="30" fill="#ffd43b"/>' + brilho(48, 46, 7, 4) + olhos(50, 70, 56) + sorriso(60, 66, 9) + bochechas(42, 78, 66));
  D.bola = S('<circle cx="60" cy="58" r="40" fill="#fff"/><path d="M60 40 L77 52 L71 72 L49 72 L43 52Z" fill="' + C + '"/>' +
    '<path d="M60 40 L60 19 M77 52 L96 45 M71 72 L83 89 M49 72 L37 89 M43 52 L24 45" fill="none"/>' +
    '<path d="M50 19.5 L60 19 L70 19.5 L68 24 L52 24Z M96 45 L99 57 L93 62 L91 50Z M24 45 L21 57 L27 62 L29 50Z" fill="' + C + '" stroke-width="2"/>' + brilho(40, 38, 8, 5));
  D.saco = S('<path d="M44 34 Q60 44 76 34 L72 26 Q60 32 48 26Z" fill="#c98b2b"/><path d="M46 38 Q20 60 26 86 Q32 104 60 104 Q88 104 94 86 Q100 60 74 38Z" fill="#f2c14e"/>' +
    '<path d="M44 37 Q60 45 76 37" fill="none" stroke="#a2541b" stroke-width="5"/><text x="60" y="88" text-anchor="middle" font-size="36" font-weight="900" font-family="Arial" fill="#a2541b" stroke="none">€</text>' + brilho(40, 62, 6, 12));
  D.maca = S('<path d="M60 36 Q40 22 26 40 Q14 62 30 88 Q44 108 60 98 Q76 108 90 88 Q106 62 94 40 Q80 22 60 36Z" fill="#ff5d5d"/>' +
    '<path d="M60 38 Q58 24 64 14" fill="none" stroke="#7a4b23" stroke-width="5"/><path d="M64 24 Q80 10 92 18 Q80 32 64 24Z" fill="#69db7c"/>' + brilho(40, 52, 6, 12));
  D.baliza = S('<path d="M14 98 L14 34 L106 34 L106 98" fill="none" stroke-width="7" stroke="#f8f9fa"/><path d="M14 98 L14 34 L106 34 L106 98" fill="none" stroke-width="2"/>' +
    '<g stroke="#adb5bd" stroke-width="1.6">' + [26, 38, 50, 62, 74, 86, 98].map(function (x) { return '<path d="M' + x + ' 38 L' + x + ' 98"/>'; }).join('') +
    [48, 60, 72, 84].map(function (y) { return '<path d="M18 ' + y + ' L102 ' + y + '"/>'; }).join('') + '</g>' +
    '<circle cx="60" cy="88" r="10" fill="#fff"/><path d="M60 82 L65 86 L63 92 L57 92 L55 86Z" fill="' + C + '" stroke-width="1.5"/>');
  D.semaforo = S('<rect x="58" y="86" width="6" height="20" fill="#495057" stroke-width="2"/><rect x="38" y="8" width="44" height="82" rx="14" fill="#343a40"/>' +
    '<circle cx="60" cy="25" r="10" fill="#ff6b6b"/><circle cx="60" cy="49" r="10" fill="#ffd43b" opacity=".5"/><circle cx="60" cy="73" r="10" fill="#51cf66" opacity=".5"/>' +
    '<circle cx="57" cy="22" r="3" fill="#fff" stroke="none"/>');
  D.lua = S('<path d="M70 14 A42 42 0 1 0 104 72 A34 34 0 1 1 70 14Z" fill="#ffe066"/>' +
    '<path d="M44 58 Q48 62 52 58 M30 62 Q34 66 38 62" fill="none"/>' + sorriso(44, 74, 6) +
    '<path d="M96 22 L98 28 L104 30 L98 32 L96 38 L94 32 L88 30 L94 28Z" fill="#fff3bf" stroke-width="2"/>');
  D.carro = S('<path d="M16 82 L16 66 Q18 58 30 56 L40 40 Q44 34 54 34 L76 34 Q84 34 88 42 L96 56 Q106 58 106 68 L106 82Z" fill="#ff6b6b"/>' +
    '<path d="M44 54 L50 42 L62 42 L62 54Z M68 54 L68 42 L80 42 L86 54Z" fill="#a5d8ff"/>' +
    '<circle cx="36" cy="84" r="12" fill="#495057"/><circle cx="36" cy="84" r="4" fill="#dee2e6"/><circle cx="86" cy="84" r="12" fill="#495057"/><circle cx="86" cy="84" r="4" fill="#dee2e6"/>' +
    '<circle cx="100" cy="66" r="3" fill="#ffd43b" stroke-width="2"/>');
  D.bolacha = S('<circle cx="60" cy="60" r="40" fill="#e0a458"/><circle cx="60" cy="60" r="33" fill="#eab676" stroke="none"/>' +
    [[45, 45], [72, 42], [60, 62], [40, 72], [78, 70], [58, 84]].map(function (p) { return '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="5" ry="4" fill="#6b3e26" stroke="none"/>'; }).join(''));
  D.leite = S('<path d="M34 20 L86 20 L80 104 L40 104Z" fill="#e7f5ff"/><path d="M36.5 44 L83.5 44 L80 104 L40 104Z" fill="#fff"/>' +
    '<path d="M36.5 44 Q48 50 60 44 Q72 38 83.5 44" fill="none"/>' + olhos(50, 70, 70, 3.5) + sorriso(60, 80, 6));
  D.tulipa = S('<path d="M60 64 L60 106" fill="none" stroke="#2f9e44" stroke-width="6"/><path d="M60 100 Q36 92 34 70 Q52 74 60 94Z M60 96 Q84 88 88 66 Q68 70 60 90Z" fill="#69db7c"/>' +
    '<path d="M38 22 L50 34 L60 16 L70 34 L82 22 L82 50 Q82 68 60 68 Q38 68 38 50Z" fill="#f783ac"/>' + brilho(48, 46, 4, 8));
  D.gato = S('<path d="M28 50 L30 16 L52 36Z M92 50 L90 16 L68 36Z" fill="#ffa94d"/><path d="M34 28 L35 40 L44 36Z M86 28 L85 40 L76 36Z" fill="#ffc9c9" stroke="none"/>' +
    '<ellipse cx="60" cy="64" rx="38" ry="34" fill="#ffa94d"/><path d="M50 34 L54 46 M60 32 L60 44 M70 34 L66 46" fill="none" stroke="#e8590c"/>' +
    olhos(46, 74, 60, 5) + '<path d="M56 72 L64 72 L60 77Z" fill="#ff8fab" stroke-width="2"/>' + sorriso(55, 78, 5) + sorriso(65, 78, 5) +
    '<path d="M24 70 L42 72 M24 80 L42 78 M96 70 L78 72 M96 80 L78 78" fill="none" stroke-width="2"/>');
  D.peixe = S('<path d="M88 60 L110 42 L106 60 L110 78Z" fill="#ff922b"/><ellipse cx="56" cy="60" rx="40" ry="28" fill="#ffa94d"/>' +
    '<path d="M50 34 Q62 22 74 36Z M52 86 Q62 96 70 84Z" fill="#ff922b"/><path d="M58 40 Q66 60 58 80 M70 42 Q78 60 70 78" fill="none" stroke="#e8590c" stroke-width="2.5"/>' +
    '<circle cx="34" cy="54" r="7" fill="#fff"/><circle cx="33" cy="54" r="3.5" fill="' + C + '" stroke="none"/>' + sorriso(28, 68, 5) +
    '<circle cx="100" cy="24" r="4" fill="#d0ebff" stroke-width="2"/><circle cx="108" cy="12" r="2.5" fill="#d0ebff" stroke-width="2"/>');
  D.boneco = S('<circle cx="60" cy="80" r="26" fill="#fff"/><circle cx="60" cy="42" r="19" fill="#fff"/><rect x="44" y="12" width="32" height="18" rx="3" fill="#495057"/><rect x="38" y="28" width="44" height="6" rx="3" fill="#495057"/>' +
    olhos(53, 67, 40, 3) + '<path d="M60 46 L76 49 L60 51Z" fill="#ff922b" stroke-width="2"/><path d="M42 58 Q60 66 78 58 L80 66 Q60 74 40 66Z" fill="#ff6b6b"/>' +
    '<circle cx="60" cy="76" r="3" fill="' + C + '" stroke="none"/><circle cx="60" cy="88" r="3" fill="' + C + '" stroke="none"/><path d="M36 74 L18 62 M84 74 L102 62" fill="none" stroke="#7a4b23" stroke-width="4"/>');
  D.vaca = S('<path d="M30 34 Q18 26 16 14 M90 34 Q102 26 104 14" fill="none" stroke="#e9ecef" stroke-width="7"/><path d="M30 34 Q18 26 16 14 M90 34 Q102 26 104 14" fill="none" stroke-width="1.5"/>' +
    '<ellipse cx="22" cy="46" rx="12" ry="7" fill="#fff"/><ellipse cx="98" cy="46" rx="12" ry="7" fill="#fff"/><ellipse cx="60" cy="54" rx="34" ry="34" fill="#fff"/>' +
    '<path d="M36 34 Q44 26 52 34 Q50 46 38 44Z M76 50 Q90 44 92 58 Q82 64 76 58Z" fill="' + C + '" stroke="none"/>' +
    olhos(48, 72, 54, 4) + '<ellipse cx="60" cy="80" rx="24" ry="15" fill="#ffc9de"/><ellipse cx="52" cy="80" rx="3" ry="4" fill="' + C + '" stroke="none"/><ellipse cx="68" cy="80" rx="3" ry="4" fill="' + C + '" stroke="none"/>');
  D.bolo = S('<rect x="22" y="62" width="76" height="40" rx="6" fill="#f783ac"/><path d="M22 72 Q31 80 41 72 Q50 80 60 72 Q69 80 79 72 Q88 80 98 72 L98 66 Q98 60 92 60 L28 60 Q22 60 22 66Z" fill="#fff"/>' +
    [40, 60, 80].map(function (x) { return '<rect x="' + (x - 4) + '" y="36" width="8" height="24" rx="2" fill="#74c0fc"/><path d="M' + x + ' 20 Q' + (x + 7) + ' 28 ' + x + ' 34 Q' + (x - 7) + ' 28 ' + x + ' 20Z" fill="#ffd43b" stroke-width="2"/>'; }).join('') +
    '<circle cx="36" cy="88" r="3" fill="#fff" stroke="none"/><circle cx="60" cy="92" r="3" fill="#fff" stroke="none"/><circle cx="84" cy="88" r="3" fill="#fff" stroke="none"/>');
  D.coelho = S('<path d="M44 52 Q30 10 42 8 Q54 8 54 48Z M76 52 Q90 10 78 8 Q66 8 66 48Z" fill="#fff"/><path d="M44 44 Q38 18 43 16 Q48 16 49 42Z M76 44 Q82 18 77 16 Q72 16 71 42Z" fill="#ffc9de" stroke="none"/>' +
    '<ellipse cx="60" cy="72" rx="34" ry="30" fill="#fff"/>' + olhos(48, 72, 68, 4.5) + '<path d="M56 78 L64 78 L60 83Z" fill="#ff8fab" stroke-width="2"/>' + sorriso(55, 84, 5) + sorriso(65, 84, 5) + bochechas(40, 80, 80));
  D.balao = S('<path d="M60 86 Q56 96 62 104 Q66 110 60 116" fill="none" stroke-width="2.5"/><ellipse cx="60" cy="48" rx="30" ry="36" fill="#ff6b6b"/><path d="M55 86 L65 86 L60 80Z" fill="#ff6b6b"/>' + brilho(48, 34, 6, 12));
  D.sapo = S('<ellipse cx="60" cy="72" rx="42" ry="30" fill="#69db7c"/><circle cx="38" cy="44" r="15" fill="#69db7c"/><circle cx="82" cy="44" r="15" fill="#69db7c"/>' +
    '<circle cx="38" cy="44" r="9" fill="#fff"/><circle cx="82" cy="44" r="9" fill="#fff"/><circle cx="39" cy="45" r="4.5" fill="' + C + '" stroke="none"/><circle cx="83" cy="45" r="4.5" fill="' + C + '" stroke="none"/>' +
    '<path d="M34 76 Q60 96 86 76" fill="none"/>' + bochechas(30, 90, 74));
  D.cao = S('<path d="M30 30 Q12 34 16 66 Q20 78 32 70 Z M90 30 Q108 34 104 66 Q100 78 88 70Z" fill="#a0673b"/><ellipse cx="60" cy="60" rx="32" ry="34" fill="#d9a066"/>' +
    '<ellipse cx="72" cy="46" rx="10" ry="8" fill="#fff3e0" stroke="none"/>' + olhos(48, 72, 54, 4.5) + '<ellipse cx="60" cy="74" rx="16" ry="12" fill="#fff3e0"/><ellipse cx="60" cy="68" rx="6" ry="4.5" fill="' + C + '" stroke="none"/>' +
    sorriso(60, 78, 6) + '<path d="M58 84 Q60 94 66 86" fill="#ff8fab" stroke-width="2"/>');
  D.galinha = S('<path d="M50 26 Q52 14 60 20 Q64 10 72 20 Q80 16 78 30Z" fill="#ff6b6b"/><ellipse cx="60" cy="68" rx="36" ry="36" fill="#fff"/>' +
    '<path d="M84 70 Q102 60 100 84 Q90 92 82 84Z" fill="#f1f3f5"/>' + olhos(50, 70, 56, 4) + '<path d="M54 64 L66 64 L60 74Z" fill="#ffa94d" stroke-width="2.5"/><path d="M58 74 Q56 84 62 82" fill="#ff6b6b" stroke-width="2"/>' +
    '<path d="M50 104 L50 112 M70 104 L70 112" fill="none" stroke="#ffa94d" stroke-width="4"/>');
  D.casa = S('<rect x="26" y="54" width="68" height="50" fill="#ffe8cc"/><path d="M16 58 L60 18 L104 58Z" fill="#ff6b6b"/><rect x="76" y="24" width="12" height="22" fill="#c92a2a"/>' +
    '<rect x="52" y="74" width="18" height="30" rx="3" fill="#a0673b"/><circle cx="65" cy="90" r="2" fill="#ffd43b" stroke="none"/><rect x="32" y="66" width="14" height="14" fill="#a5d8ff"/><rect x="76" y="66" width="14" height="14" fill="#a5d8ff"/>');
  D.foguetao = S('<path d="M50 84 Q60 112 70 84Z" fill="#ffa94d" stroke-width="2.5"><animate attributeName="d" values="M50 84 Q60 112 70 84Z;M50 84 Q60 102 70 84Z;M50 84 Q60 112 70 84Z" dur=".5s" repeatCount="indefinite"/></path>' +
    '<path d="M44 70 L28 90 L46 86Z M76 70 L92 90 L74 86Z" fill="#ff6b6b"/><path d="M60 8 Q86 32 76 86 L44 86 Q34 32 60 8Z" fill="#f1f3f5"/><path d="M60 8 Q72 18 77 30 L43 30 Q48 18 60 8Z" fill="#ff6b6b"/>' +
    '<circle cx="60" cy="50" r="10" fill="#74c0fc"/>' + brilho(57, 47, 3, 5));
  D.chuva = S('<path d="M30 60 Q14 60 16 46 Q18 34 32 36 Q36 18 56 20 Q72 14 82 30 Q102 28 104 46 Q104 60 88 60Z" fill="#dee2e6"/>' +
    [[34, 72], [56, 80], [78, 72], [46, 96], [68, 98]].map(function (p) { return '<path d="M' + p[0] + ' ' + p[1] + ' q-5 9 0 12 q5 -3 0 -12Z" fill="#4dabf7" stroke-width="2"/>'; }).join(''));
  D.abelha = S('<ellipse cx="44" cy="36" rx="16" ry="22" fill="#e7f5ff" opacity=".9" transform="rotate(-25 44 36)"/><ellipse cx="76" cy="36" rx="16" ry="22" fill="#e7f5ff" opacity=".9" transform="rotate(25 76 36)"/>' +
    '<ellipse cx="60" cy="68" rx="38" ry="30" fill="#ffd43b"/><path d="M48 40 Q40 68 48 96 L58 98 Q50 68 58 38Z M74 42 Q82 68 74 94 L84 90 Q90 68 84 46Z" fill="' + C + '" stroke="none"/>' +
    '<circle cx="30" cy="64" r="3.5" fill="' + C + '" stroke="none"/>' + sorriso(30, 74, 4) + '<path d="M98 68 L108 68" fill="none"/>');
  D.estrela = S('<path d="M60 10 L74 42 L108 44 L82 66 L90 100 L60 82 L30 100 L38 66 L12 44 L46 42Z" fill="#ffd43b"/>' + olhos(52, 68, 56, 3.5) + sorriso(60, 64, 6) + bochechas(46, 74, 64));
  D.pato = S('<ellipse cx="62" cy="80" rx="40" ry="24" fill="#ffe066"/><path d="M90 66 Q104 58 104 76 Q98 82 90 78Z" fill="#ffe066"/><circle cx="46" cy="44" r="22" fill="#ffe066"/>' +
    '<path d="M24 46 Q10 48 12 54 Q20 58 30 54Z" fill="#ffa94d" stroke-width="2.5"/><circle cx="44" cy="40" r="4" fill="' + C + '" stroke="none"/><circle cx="45" cy="38.5" r="1.5" fill="#fff" stroke="none"/>' +
    '<path d="M50 80 Q64 92 80 78" fill="none" stroke="#f59f00"/>');
  D.tartaruga = S('<ellipse cx="22" cy="72" rx="13" ry="11" fill="#8ce99a"/><circle cx="18" cy="70" r="2.5" fill="' + C + '" stroke="none"/>' +
    '<path d="M36 92 L32 104 M56 94 L54 106 M76 94 L78 106 M94 90 L100 100" fill="none" stroke="#8ce99a" stroke-width="9"/>' +
    '<path d="M30 90 Q30 42 64 42 Q98 42 100 90Z" fill="#40c057"/><path d="M52 52 L76 52 L84 70 L72 88 L56 88 L44 70Z" fill="none" stroke="#2b8a3e" stroke-width="3"/>');
  D.caracol = S('<path d="M14 96 Q14 80 30 80 L80 80 Q92 80 96 96Z" fill="#ffc078"/><path d="M28 82 Q22 64 30 58" fill="none"/><circle cx="30" cy="56" r="3" fill="' + C + '" stroke="none"/>' +
    '<circle cx="70" cy="62" r="30" fill="#f783ac"/><path d="M70 62 m-4 0 a4 4 0 1 1 8 0 a10 10 0 1 1 -18 0 a16 16 0 1 1 30 0 a22 22 0 1 1 -40 2" fill="none" stroke="#c2255c" stroke-width="3"/>');

  /* Relógio de ponteiros (h 1-12, m 0-59) */
  function relogio(h, m) {
    var ah = ((h % 12) + m / 60) * 30, am = m * 6, n = '';
    for (var i = 1; i <= 12; i++) {
      var a = i * 30 * Math.PI / 180, x = 60 + Math.sin(a) * 30, y = 58 - Math.cos(a) * 30 + 4;
      n += '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="800" font-family="Arial" fill="' + C + '" stroke="none">' + i + '</text>';
    }
    return S('<circle cx="60" cy="58" r="46" fill="#ffd43b"/><circle cx="60" cy="58" r="40" fill="#fff"/>' + n +
      '<path d="M60 58 L60 36" stroke="#e03131" stroke-width="6" transform="rotate(' + ah + ' 60 58)"/>' +
      '<path d="M60 58 L60 29" stroke="#1c7ed6" stroke-width="4" transform="rotate(' + am + ' 60 58)"/>' +
      '<circle cx="60" cy="58" r="4.5" fill="' + C + '" stroke="none"/>', 'relogio');
  }

  var MAPA = {
    '💧': 'gota', '☀️': 'sol', '☀': 'sol', '⚽': 'bola', '💰': 'saco', '🍎': 'maca', '🥅': 'baliza', '🚦': 'semaforo', '🌙': 'lua', '🚗': 'carro',
    '🍪': 'bolacha', '🥛': 'leite', '🌷': 'tulipa', '🐱': 'gato', '🐈': 'gato', '🐟': 'peixe', '⛄': 'boneco', '☃️': 'boneco', '🐄': 'vaca', '🐮': 'vaca', '🎂': 'bolo',
    '🐰': 'coelho', '🐇': 'coelho', '🎈': 'balao', '🐸': 'sapo', '🐕': 'cao', '🐶': 'cao', '🐔': 'galinha', '🏠': 'casa', '🚀': 'foguetao', '🌧️': 'chuva',
    '🐝': 'abelha', '⭐': 'estrela', '🦆': 'pato', '🐢': 'tartaruga', '🐌': 'caracol'
  };
  // Relógios dos emojis 🕐…🕛 (horas certas) e 🕜…🕧 (meias horas)
  for (var i = 0; i < 12; i++) {
    MAPA[String.fromCodePoint ? String.fromCodePoint(0x1F550 + i) : ''] = 'rel_' + (i + 1) + '_0';
    MAPA[String.fromCodePoint ? String.fromCodePoint(0x1F55C + i) : ''] = 'rel_' + (i + 1) + '_30';
  }
  delete MAPA[''];

  function desenhoDe(emo) {
    var k = MAPA[emo] || MAPA[emo + '\uFE0F'] || MAPA[emo.replace(/\uFE0F/g, '')];
    if (!k) return null;
    if (k.indexOf('rel_') === 0) { var p = k.split('_'); return relogio(+p[1], +p[2]); }
    return D[k];
  }

  /* Troca automática: quando um exercício mostra só um emoji grande que tenha desenho, aparece o desenho */
  function trocar(raiz) {
    var lista = raiz.querySelectorAll ? raiz.querySelectorAll('.imagem') : [];
    for (var i = 0; i < lista.length; i++) {
      var e = lista[i];
      if (e.getAttribute('data-des')) continue;
      e.setAttribute('data-des', '1');
      if (e.children.length) continue;
      var s = desenhoDe((e.textContent || '').trim());
      if (s) { e.innerHTML = s; e.className += ' com-desenho'; }
    }
  }
  function ligar() {
    var palco = document.getElementById('palco');
    if (!palco || !window.MutationObserver) return;
    new MutationObserver(function () { trocar(palco); }).observe(palco, { childList: true, subtree: true });
    trocar(palco);
  }
  if (document.getElementById('palco')) ligar(); else document.addEventListener('DOMContentLoaded', ligar);

  window.DESENHOS = { d: D, relogio: relogio, de: desenhoDe, S: S };
})();
