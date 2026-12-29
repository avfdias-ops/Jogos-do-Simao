/* Ilha do Saber: o Pipo, papagaio da ilha (desenho original).
   Acompanha os desafios, festeja o esforço, anima depois dos erros (mentalidade de crescimento)
   e, quando lhe tocam, conta uma curiosidade. Compatível com iOS 12. */
(function () {
  var E = window.E;
  if (!E) return;
  var C = '#33264a';
  var SVG = '<svg viewBox="0 0 100 120" xmlns="http://www.w3.org/2000/svg"><g stroke="' + C + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' +
    '<path class="p-cauda" d="M44 92 L34 118 L46 112 L50 118 L56 92Z" fill="#1c7ed6"/>' +
    '<path d="M40 108 L36 114 M44 108 L44 115 M58 108 L58 115 M62 108 L66 114" fill="none" stroke="#f59f00" stroke-width="3.5"/>' +
    '<ellipse cx="50" cy="78" rx="26" ry="31" fill="#2fb344"/>' +
    '<ellipse cx="50" cy="86" rx="15" ry="19" fill="#ffe066"/>' +
    '<path class="p-asa-e" d="M26 70 Q8 84 16 104 Q28 100 34 84Z" fill="#1c7ed6"/>' +
    '<path class="p-asa-d" d="M74 70 Q92 84 84 104 Q72 100 66 84Z" fill="#1c7ed6"/>' +
    '<path d="M38 14 Q36 2 46 6 Q50 -2 56 8 Q66 4 62 16Z" fill="#ff6b6b"/>' +
    '<circle cx="50" cy="34" r="24" fill="#2fb344"/>' +
    '<ellipse cx="41" cy="31" rx="9" ry="10" fill="#fff"/><ellipse cx="59" cy="31" rx="9" ry="10" fill="#fff"/>' +
    '<g class="p-olhos"><circle cx="42" cy="32" r="4.5" fill="' + C + '" stroke="none"/><circle cx="58" cy="32" r="4.5" fill="' + C + '" stroke="none"/>' +
    '<circle cx="43.5" cy="30.5" r="1.6" fill="#fff" stroke="none"/><circle cx="59.5" cy="30.5" r="1.6" fill="#fff" stroke="none"/></g>' +
    '<path d="M43 42 Q50 36 57 42 Q58 54 50 58 Q46 52 43 42Z" fill="#ffa94d"/><path d="M45 46 Q50 49 55 46" fill="none" stroke-width="2"/>' +
    '<ellipse cx="33" cy="44" rx="4.5" ry="3" fill="#ff8fab" stroke="none" opacity=".8"/><ellipse cx="67" cy="44" rx="4.5" ry="3" fill="#ff8fab" stroke="none" opacity=".8"/>' +
    '</g></svg>';

  var CURIOSIDADES = [
    'Sabias que o polvo tem três corações?',
    'Sabias que as abelhas dançam para dizer às outras onde há flores?',
    'Sabias que a Lua não tem luz própria? Ela reflete a luz do Sol.',
    'Sabias que o Sol é uma estrela?',
    'Sabias que a baleia-azul é o maior animal que alguma vez existiu?',
    'Sabias que a girafa tem sete ossos no pescoço, tantos como tu?',
    'Sabias que os golfinhos dormem com metade do cérebro de cada vez?',
    'Sabias que o cérebro fica mais forte quando treinamos coisas difíceis?',
    'Sabias que os morcegos são mamíferos que voam?',
    'Sabias que as plantas fazem o seu alimento com a luz do Sol?',
    'Sabias que Júpiter é o maior planeta do Sistema Solar?',
    'Sabias que Marte é conhecido como o planeta vermelho?',
    'Sabias que um bebé tem cerca de trezentos ossos e um adulto tem duzentos e seis?',
    'Sabias que a Terra demora cerca de trezentos e sessenta e cinco dias a dar a volta ao Sol?',
    'Sabias que no espaço não se ouve nada, porque não há ar para levar o som?',
    'Sabias que os camaleões mudam de cor?',
    'Sabias que os pinguins não voam, mas nadam muito bem?',
    'Sabias que a Serra da Estrela tem o ponto mais alto de Portugal continental?',
    'Sabias que o ponto mais alto de Portugal é a montanha do Pico, nos Açores?',
    'Sabias que as formigas conseguem carregar coisas muito mais pesadas do que elas?',
    'Sabias que um jogo de futebol tem duas partes de quarenta e cinco minutos?',
    'Sabias que os papagaios como eu conseguem imitar a voz das pessoas?',
    'Sabias que as estrelas-do-mar não têm cérebro?',
    'Sabias que o rio Tejo é o rio mais comprido da Península Ibérica?',
    'Sabias que o coração bate mais de cem mil vezes por dia?',
    'Sabias que a água cobre a maior parte da superfície da Terra?',
    'Sabias que os errinhos ajudam o cérebro a aprender? Cada tentativa conta!'
  ];
  var FESTA = ['Bem pensado!', 'Bom esforço!', 'Bem treinado!', 'Foste com calma!', 'Força!'];
  var ANIMO = ['Ainda não… tenta outra vez!', 'Pensa com calma, tu consegues!', 'Os erros ajudam a aprender!'];
  function escolher(a) { return a[Math.floor(Math.random() * a.length)]; }

  var caixa, balao, tempo, ecraAtual = '';
  function criar() {
    caixa = document.createElement('div'); caixa.id = 'pipo'; caixa.setAttribute('aria-label', 'Pipo, o papagaio');
    caixa.innerHTML = '<div class="pipo-balao"></div><div class="pipo-corpo">' + SVG + '</div>';
    balao = caixa.firstChild;
    document.body.appendChild(caixa);
    caixa.querySelector('.pipo-corpo').addEventListener('click', function () {
      var c = escolher(CURIOSIDADES); dizer(c, 5200); pose('salta'); if (E.falar) E.falar(c);
    });
  }
  function pose(p) {
    if (!caixa) return;
    caixa.classList.remove('salta', 'pensa', 'danca');
    void caixa.offsetWidth;
    caixa.classList.add(p);
  }
  function dizer(txt, ms) {
    if (!caixa) return;
    balao.textContent = txt; balao.classList.add('ver');
    clearTimeout(tempo); tempo = setTimeout(function () { balao.classList.remove('ver'); }, ms || 2200);
  }

  function nomeJogador() {
    var q = document.getElementById('quem'); var t = q ? q.textContent : '';
    t = t.replace(/[^A-Za-zÀ-ÿ ]/g, ' ').trim().split(/\s+/);
    return t[0] || '';
  }

  /* Ligações ao jogo */
  var ecraOrig = E.ecra;
  E.ecra = function (id) {
    ecraOrig(id); ecraAtual = id;
    document.body.setAttribute('data-ecra', id);
    if (!caixa) return;
    if (id === 'disciplinas') { var n = nomeJogador(); dizer((n ? 'Olá, ' + n + '! ' : 'Olá! ') + 'Toca em mim e conto-te uma curiosidade!', 3200); pose('salta'); }
    else if (id === 'fim') { pose('danca'); dizer('Que treino! O teu esforço fez a diferença!', 3500); }
    else if (id === 'jogo') { balao.classList.remove('ver'); }
  };
  var elogiarOrig = E.elogiar;
  E.elogiar = function (depois, falar, erros) {
    pose('salta'); if (ecraAtual === 'jogo') dizer(escolher(FESTA), 1300);
    return elogiarOrig.apply(E, arguments);
  };
  var animarOrig = E.animar;
  E.animar = function () {
    pose('pensa'); if (ecraAtual === 'jogo') dizer(escolher(ANIMO), 1800);
    return animarOrig.apply(E, arguments);
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', criar); else criar();
  window.PIPO = { dizer: dizer, pose: pose, svg: SVG };
})();
