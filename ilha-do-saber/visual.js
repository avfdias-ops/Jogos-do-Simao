/* Ilha do Saber: cenário animado e evolução do jogador (níveis de explorador).
   Ficheiro à parte para não mexer na lógica do jogo. Compatível com iOS 12. */
(function () {
  var E = window.E, M = window.MUNDO;

  /* ---------- Cenário: céu, sol, nuvens, ilhas ao longe, mar com ondas, gaivotas, peixes ---------- */
  var CENA = '<svg class="cena-svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMax slice" aria-hidden="true">' +
    '<defs>' +
    '<linearGradient id="vCeu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fd0ff"/><stop offset=".55" stop-color="#aeeaff"/><stop offset="1" stop-color="#fff4cf"/></linearGradient>' +
    '<linearGradient id="vMar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3cc8e0"/><stop offset="1" stop-color="#1287b3"/></linearGradient>' +
    '<radialGradient id="vSol"><stop offset="0" stop-color="#fff7b0"/><stop offset=".6" stop-color="#ffe15a"/><stop offset="1" stop-color="#ffc93c"/></radialGradient>' +
    '<radialGradient id="vBrilho"><stop offset="0" stop-color="#fff8c4" stop-opacity=".9"/><stop offset="1" stop-color="#fff8c4" stop-opacity="0"/></radialGradient>' +
    '</defs>' +
    '<rect width="1200" height="800" fill="url(#vCeu)"/>' +
    // sol com raios que rodam (SMIL: roda só dentro do SVG)
    '<g transform="translate(1040 120)"><circle r="190" fill="url(#vBrilho)"/>' +
    '<g opacity=".55"><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="60s" repeatCount="indefinite"/>' +
    raios() + '</g><circle r="62" fill="url(#vSol)"/></g>' +
    // nuvens
    nuvem(0, 140, 1, 70) + nuvem(-300, 70, .7, 95) + nuvem(-650, 210, .85, 80) +
    // gaivotas
    '<g fill="none" stroke="#2b4a66" stroke-width="5" stroke-linecap="round">' +
    gaivota(260, 230, 0) + gaivota(330, 200, .6) + gaivota(880, 290, 1.2) + '</g>' +
    // ilhas ao longe
    '<path d="M60 560 Q170 470 300 560 Z" fill="#7fcf8e"/><path d="M80 560 Q170 500 280 560 Z" fill="#9ae0a3"/>' +
    palmeira(170, 505, .8) +
    '<path d="M820 565 Q930 500 1060 565 Z" fill="#7fcf8e"/>' + palmeira(950, 520, .6) +
    // mar
    '<rect y="555" width="1200" height="245" fill="url(#vMar)"/>' +
    onda(560, '#7fe3f2', .8, 7) + onda(600, '#5dd3ea', .7, 9) + onda(650, '#38bfe0', .6, 11) +
    // brilhos no mar
    '<g fill="#fff">' + brilho(300, 610, 0) + brilho(700, 640, 1.3) + brilho(1000, 600, 2.1) + brilho(150, 690, 2.8) + '</g>' +
    // peixe que salta
    '<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 0" dur="7s" repeatCount="indefinite"/>' +
    '<g transform="translate(560 640)"><g><animateTransform attributeName="transform" type="translate" values="0 40; 60 -70; 120 40; 120 40" keyTimes="0;.12;.24;1" dur="7s" repeatCount="indefinite"/>' +
    '<g><animateTransform attributeName="transform" type="rotate" values="-40;0;40;40" keyTimes="0;.12;.24;1" dur="7s" repeatCount="indefinite"/>' +
    '<ellipse rx="22" ry="11" fill="#ff8a3d"/><path d="M18 0 L34 -10 L34 10 Z" fill="#ff8a3d"/><circle cx="-12" cy="-3" r="3" fill="#222"/></g></g></g></g>' +
    // areia em primeiro plano
    '<path d="M0 760 Q300 700 600 740 T1200 720 L1200 800 L0 800 Z" fill="#ffe3a3"/>' +
    '<path d="M0 785 Q400 745 800 775 T1200 765 L1200 800 L0 800 Z" fill="#ffd77a"/>' +
    '<g transform="translate(90 760)"><path d="M0 0 l10 -18 l10 18 z" fill="#ff9ec7"/></g>' +
    '<g transform="translate(1110 748)" font-size="34"><text>🐚</text></g><g transform="translate(40 790)" font-size="30"><text>⭐</text></g>' +
    '</svg>';
  function raios() { var s = ''; for (var i = 0; i < 12; i++) s += '<rect x="-6" y="-175" width="12" height="70" rx="6" fill="#ffe66d" transform="rotate(' + i * 30 + ')"/>'; return s; }
  function nuvem(x0, y, esc, dur) {
    return '<g opacity=".95"><animateTransform attributeName="transform" type="translate" from="' + x0 + ' 0" to="' + (x0 + 1700) + ' 0" dur="' + dur + 's" begin="-' + (dur * .45) + 's" repeatCount="indefinite"/>' +
      '<g transform="translate(-200 ' + y + ') scale(' + esc + ')" fill="#fff"><ellipse cx="0" cy="0" rx="80" ry="30"/><ellipse cx="-40" cy="-18" rx="44" ry="32"/><ellipse cx="30" cy="-30" rx="52" ry="40"/><ellipse cx="70" cy="-6" rx="40" ry="26"/></g></g>';
  }
  function gaivota(x, y, atraso) {
    return '<path d="M' + (x - 22) + ' ' + y + ' q11 -14 22 0 q11 -14 22 0"><animateTransform attributeName="transform" type="translate" values="0 0;0 -12;0 0" dur="3s" begin="' + atraso + 's" repeatCount="indefinite"/></path>';
  }
  function palmeira(x, y, e) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + e + ')"><path d="M0 0 q6 -40 -4 -80" stroke="#8a5a2b" stroke-width="10" fill="none" stroke-linecap="round"/>' +
      '<g fill="#3fae5a" transform="translate(-4 -80)"><path d="M0 0 q-40 -20 -70 10 q35 -8 70 -10z"/><path d="M0 0 q40 -20 70 10 q-35 -8 -70 -10z"/><path d="M0 0 q-20 -40 -55 -40 q30 12 55 40z"/><path d="M0 0 q20 -40 55 -40 q-30 12 -55 40z"/></g></g>';
  }
  function onda(y, cor, op, dur) {
    var d = 'M-200 ' + y; for (var i = 0; i < 18; i++) d += ' q40 -16 80 0 t80 0';
    d += ' L1600 800 L-200 800 Z';
    return '<path d="' + d + '" fill="' + cor + '" opacity="' + op + '"><animateTransform attributeName="transform" type="translate" values="0 0;-160 0" dur="' + dur + 's" repeatCount="indefinite"/></path>';
  }
  function brilho(x, y, atraso) {
    return '<path d="M' + x + ' ' + (y - 10) + ' l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3z"><animate attributeName="opacity" values="0;1;0" dur="2.6s" begin="' + atraso + 's" repeatCount="indefinite"/></path>';
  }
  var fundo = document.getElementById('fundo');
  if (fundo) { fundo.className = 'cena'; fundo.innerHTML = CENA; }

  /* ---------- Título com letras coloridas ---------- */
  var tit = document.querySelector('.titulo');
  if (tit) {
    var cores = ['#ff5fa2', '#ff9f1c', '#ffd23f', '#3bb273', '#36c5c9', '#4d96ff', '#9b5de5'], k = 0;
    var txt = 'Ilha do Saber';
    var h = '<span class="ilha flutua">🏝️</span> ';
    for (var i = 0; i < txt.length; i++) {
      if (txt[i] === ' ') { h += ' '; continue; }
      h += '<span class="letra-tit" style="color:' + cores[k % cores.length] + ';animation-delay:' + (k * .12) + 's">' + txt[i] + '</span>'; k++;
    }
    tit.innerHTML = h; tit.classList.add('arco');
  }

  /* ---------- Evolução: níveis de explorador ---------- */
  var NIVEIS = [
    { n: 'Grumete', ic: '🐣', xp: 0 }, { n: 'Marinheiro', ic: '⛵', xp: 30 }, { n: 'Explorador', ic: '🧭', xp: 80 },
    { n: 'Navegador', ic: '🗺️', xp: 160 }, { n: 'Mergulhador', ic: '🤿', xp: 270 }, { n: 'Capitão', ic: '🏴‍☠️', xp: 420 },
    { n: 'Guardião do Farol', ic: '🗼', xp: 620 }, { n: 'Almirante', ic: '⚓', xp: 880 }, { n: 'Sábio da Ilha', ic: '🦉', xp: 1200 },
    { n: 'Lenda da Ilha', ic: '🌟', xp: 1600 }
  ];
  function nivelDe(xp) { var i = 0; while (i + 1 < NIVEIS.length && xp >= NIVEIS[i + 1].xp) i++; return i; }
  function barra(p) {
    var xp = p.xp || 0, i = nivelDe(xp), N = NIVEIS[i], prox = NIVEIS[i + 1];
    var pct = prox ? Math.round((xp - N.xp) / (prox.xp - N.xp) * 100) : 100;
    return '<div class="evo"><div class="evo-ic">' + N.ic + '</div><div class="evo-meio"><div class="evo-tit">Nível ' + (i + 1) + ' · ' + N.n + '</div>' +
      '<div class="evo-barra"><div class="evo-enche" style="width:' + pct + '%"></div></div>' +
      '<div class="evo-falta">' + (prox ? 'Faltam ' + (prox.xp - xp) + ' pontos de esforço para ' + prox.ic + ' ' + prox.n : 'Chegaste ao nível máximo! Continua a treinar.') + '</div></div></div>';
  }
  // os pontos de esforço (xp) acompanham as conchas ganhas, mas nunca descem (gastar conchas não tira nível)
  function comXp(fn) {
    return function (p) {
      var antes = p.conchas || 0, r = fn.apply(this, arguments), ganho = (p.conchas || 0) - antes;
      if (ganho > 0) p.xp = (p.xp || 0) + ganho;
      return r;
    };
  }
  M.acertou = comXp(M.acertou);
  var fimOrig = comXp(M.fimRonda);
  M.fimRonda = function (p) {
    if (p.xp == null) p.xp = p.conchas || 0;
    var antes = nivelDe(p.xp), html = fimOrig.apply(this, arguments), depois = nivelDe(p.xp);
    if (depois > antes) {
      var N = NIVEIS[depois];
      html = '<div class="evo-sobe">' + N.ic + ' Subiste para o nível ' + (depois + 1) + ': ' + N.n + '! O teu esforço está a dar frutos.</div>' + html;
      setTimeout(function () { E.falar('Subiste para o nível ' + (depois + 1) + ', ' + N.n + '!'); }, 3500);
    }
    return html + barra(p);
  };
  var painelOrig = M.painelMissao;
  M.painelMissao = function (p) { if (p.xp == null) p.xp = p.conchas || 0; return barra(p) + painelOrig.apply(this, arguments); };

  // nível também no cartão de cada jogador
  var lista = document.getElementById('lista-perfis');
  function marcarPerfis() {
    var ps = window.__ilha && window.__ilha.perfis; if (!ps || !lista) return;
    [].forEach.call(lista.children, function (c, i) {
      var p = ps[i]; if (!p || c.querySelector('.evo-mini')) return;
      var n = nivelDe(p.xp || p.conchas || 0);
      var d = document.createElement('span'); d.className = 'evo-mini'; d.textContent = NIVEIS[n].ic + ' ' + NIVEIS[n].n;
      c.appendChild(d);
    });
  }
  if (lista && window.MutationObserver) new MutationObserver(marcarPerfis).observe(lista, { childList: true });
  window.VISUAL = { niveis: NIVEIS, nivelDe: nivelDe, marcarPerfis: marcarPerfis };
})();
