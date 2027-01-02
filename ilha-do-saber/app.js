/* Ilha do Saber: perfis, rondas adaptativas e os 6 tipos de tarefa */
(function () {
  var E = window.E, $ = function (id) { return document.getElementById(id); };
  var TAREFAS_POR_RONDA = 8;
  var FORCAR = (location.search.match(/tipo=(\w+)/) || [])[1]; // só para testes
  var CROMOS = ['🦄', '🐬', '🦁', '🐼', '🦊', '🐙', '🦋', '🐢', '🦒', '🐧', '🐨', '🦉', '🐳', '🦓', '🐞', '🦜', '🌈', '🚀', '🏰', '⚽',
    '🎸', '🌋', '🗿', '🎡', '🍩', '🍉', '🌻', '🍄', '⛵', '🏆', '👑', '💎', '🛸', '🐉', '🦕', '🎠', '🌍', '🎨', '🧩', '🪐'];
  CROMOS = CROMOS.filter(function (c) { return c !== '🪐' && c !== '🧩'; }).concat(['⭐', '🎁']);
  var CORES = ['#ff8cc6', '#4d96ff', '#ffa94d', '#3bb273', '#9b5de5', '#ff6b6b'];
  var AVATARES = ['🦄', '⚽', '🐱', '🐶', '🦊', '🐼', '🦁', '🐸', '🚀', '🎨', '🦖', '🌸'];

  /* ---------- Perfis ---------- */
  var perfis = E.ler('perfis', null);
  if (!perfis) {
    perfis = [
      { id: 'laura', nome: 'Laura', av: '🦄', idade: 6, ano: 1, cor: '#ff8cc6' },
      { id: 'simao', nome: 'Simão', av: '⚽', idade: 10, ano: 4, cor: '#4d96ff' }
    ];
  }
  perfis.forEach(function (p) { if (!p.niveis) p.niveis = {}; if (!p.estrelas) p.estrelas = 0; if (!p.cromos) p.cromos = []; });
  function guardarPerfis() { E.guardar('perfis', perfis); }
  window.ILHA = { guardar: guardarPerfis };
  perfis.forEach(function (p) { window.MUNDO.preparar(p); });
  guardarPerfis();
  var perfil = null;
  var anoInfo = function () { return window.ANOS[perfil.ano]; };
  var nivelDe = function (disc) { return (perfil.niveis[perfil.ano + '_' + disc] || 1); };

  function mostrarPerfis() {
    var l = $('lista-perfis'); l.innerHTML = '';
    perfis.forEach(function (p) {
      var b = document.createElement('button'); b.className = 'cartao'; b.style.background = 'linear-gradient(160deg,' + p.cor + ',' + escurecer(p.cor) + ')';
      b.innerHTML = '<div class="av flutua">' + p.av + '</div><b>' + esc(p.nome) + '</b><span>' + p.idade + ' anos · ' + window.ANOS[p.ano].nome + '</span><span>⭐ ' + p.estrelas + ' · 🏆 ' + p.cromos.length + '</span>';
      b.addEventListener('click', function () { E.desbloquearAudio(); E.som.pop(); perfil = p; mostrarDisciplinas(); });
      l.appendChild(b);
    });
    E.ecra('perfis');
  }
  function escurecer(hex) {
    var n = parseInt(hex.slice(1), 16), r = (n >> 16) * .7 | 0, g = ((n >> 8) & 255) * .7 | 0, b = (n & 255) * .7 | 0;
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Disciplinas ---------- */
  function mostrarDisciplinas() {
    $('quem').innerHTML = perfil.av + ' ' + esc(perfil.nome) + ' · ' + anoInfo().nome;
    $('tot-estrelas').textContent = '⭐ ' + perfil.estrelas;
    $('ola').textContent = 'Olá, ' + perfil.nome + '! O que vamos aprender?';
    var l = $('lista-disc'); l.innerHTML = '';
    anoInfo().disc.forEach(function (d) {
      var D = window.DISC[d], n = nivelDe(d);
      l.appendChild(cartaoDisc(D.ic, D.nome, D.cor, '★'.repeat(n) + '☆'.repeat(3 - n), function () { comecarRonda(d); }));
    });
    l.appendChild(cartaoDisc('🎲', 'Um pouco de tudo', '#9b5de5', '', function () { comecarRonda('mistura'); }));
    l.appendChild(cartaoDisc('⚽', 'Penáltis do Saber', '#2b9348', 'Responde e remata!', function () { comecarRonda('penaltis'); }));
    var nRev = window.MUNDO.quantosRever(perfil);
    if (nRev) l.appendChild(cartaoDisc('🔁', 'Treinar o que custa', '#e76f51', nRev + (nRev === 1 ? ' desafio' : ' desafios'), function () { comecarRonda('rever'); }));
    l.appendChild(cartaoDisc('🏝️', 'A minha ilha', '#0096c7', '🐚 ' + perfil.conchas, function () { window.MUNDO.mostrarIlha(perfil, mostrarDisciplinas); }));
    l.appendChild(cartaoDisc('🏆', 'Caderneta', '#ffb703', perfil.cromos.length + '/' + CROMOS.length, mostrarCaderneta));
    $('missao').innerHTML = window.MUNDO.painelMissao(perfil, perfil.ano);
    guardarPerfis();
    E.ecra('disciplinas');
    if (anoInfo().ler) E.falar('Olá, ' + perfil.nome + '! O que vamos aprender?');
  }
  function cartaoDisc(ic, nome, cor, nivel, fn) {
    var b = document.createElement('button'); b.className = 'disc'; b.style.background = 'linear-gradient(160deg,' + cor + ',' + escurecer(cor) + ')';
    b.innerHTML = '<div class="ic">' + ic + '</div><b>' + nome + '</b>' + (nivel ? '<div class="nivel">' + nivel + '</div>' : '');
    b.addEventListener('click', function () { E.som.pop(); fn(); });
    return b;
  }

  /* ---------- Ronda ---------- */
  var ronda = null;
  function comecarRonda(disc) {
    ronda = { disc: disc, i: 0, estrelas: 0, certasAPrimeira: 0, porDisc: {}, ultimos: [], insistiu: 0, ditados: [], total: TAREFAS_POR_RONDA, golos: 0, remates: 0 };
    if (disc === 'rever') {
      ronda.lista = perfil.rever.slice(-TAREFAS_POR_RONDA).reverse();
      ronda.total = ronda.lista.length;
      if (!ronda.total) return mostrarDisciplinas();
    }
    E.ecra('jogo'); desenharCaminho(); proximaTarefa();
  }
  function desenharCaminho() {
    var c = $('caminho'); c.innerHTML = '';
    for (var i = 0; i < ronda.total; i++) {
      var p = document.createElement('div'); p.className = 'passo' + (i < ronda.i ? ' feito' : i === ronda.i ? ' agora' : '');
      if (i === ronda.i) p.textContent = perfil.av;
      c.appendChild(p);
    }
  }
  function proximaTarefa() {
    if (ronda.i >= ronda.total) return fimRonda();
    desenharCaminho();
    var disc, t;
    if (ronda.disc === 'rever') { var rv = window.MUNDO.tirarRevisao(perfil, ronda); t = rv.t; disc = rv.disc; }
    else {
      // nos penáltis não entra o ditado (o teclado ocupa o ecrã e quebra o ritmo do jogo)
      disc = ronda.disc === 'mistura' || ronda.disc === 'penaltis' ? E.escolher(anoInfo().disc.filter(function (d) { return ronda.disc !== 'penaltis' || d !== 'ditado'; })) : ronda.disc;
      var evitar = ronda.ultimos.filter(function (u) { return u.d === disc; }).map(function (u) { return u.i; });
      t = window.gerarTarefa(perfil.ano, disc, nivelDe(disc), evitar);
      for (var g = 0; FORCAR && t.tipo !== FORCAR && g < 200; g++) t = window.gerarTarefa(perfil.ano, disc, nivelDe(disc));
    }
    ronda.ultimos.push({ d: disc, i: t.idx }); if (ronda.ultimos.length > 3) ronda.ultimos.shift();
    ronda.atual = { t: t, disc: disc, erros: 0 };
    $('instr').textContent = t.instr;
    var palco = $('palco'); palco.innerHTML = ''; palco.setAttribute('data-i', ronda.i);
    RENDER[t.tipo](t, palco);
    if (anoInfo().ler || perfil.lerSempre || t.tipo === 'ditado') setTimeout(ouvir, 350);
  }
  function textoParaOuvir() {
    var t = ronda.atual.t, s = t.instr;
    if (t.falarPergunta) s = t.falarPergunta;
    else if (t.pergunta && t.pergunta !== t.instr) s += ' ' + t.pergunta.replace(/\?$/, '').replace(/ = $/, '').replace(/×/g, 'vezes').replace(/−/g, 'menos').replace(/ : /g, ' a dividir por ') + (/\?$/.test(t.pergunta) ? '?' : '');
    if (t.frase) s += ' ' + t.frase.replace('___', '…');
    return s;
  }
  function ouvir() { if (ronda && ronda.atual) E.falar(textoParaOuvir(), null, ronda.atual.t.tipo === 'ditado' ? .72 : null); }
  $('ouvir').addEventListener('click', function () { var v = E.vozLigada; E.vozLigada = true; ouvir(); E.vozLigada = v; });

  function errou() {
    ronda.atual.erros++; E.animar();
    return ronda.atual.erros;
  }
  function acertou(textoFalar) {
    var a = ronda.atual, est = a.erros === 0 ? 3 : a.erros === 1 ? 2 : 1;
    if (a.erros === 0) ronda.certasAPrimeira++; else ronda.insistiu++;
    var pd = ronda.porDisc[a.disc] || (ronda.porDisc[a.disc] = { ok: 0, tot: 0 });
    pd.tot++; if (a.erros === 0) pd.ok++;
    ronda.estrelas += est; ronda.i++;
    window.MUNDO.acertou(perfil, perfil.ano, ronda, a); guardarPerfis();
    var depois = ronda.disc === 'penaltis' ? function () { window.MUNDO.penalti(ronda, proximaTarefa); } : proximaTarefa;
    var seguir = function () { E.elogiar(function () { depois(); }, !textoFalar, a.erros); };
    if (textoFalar) { E.falar(textoFalar); setTimeout(seguir, 900); } else setTimeout(seguir, 250);
  }
  function fimRonda() {
    var max = ronda.total * 3, pct = ronda.estrelas / max;
    var n = pct >= .8 ? 3 : pct >= .5 ? 2 : 1;
    perfil.estrelas += ronda.estrelas;
    // adaptar o nível de cada disciplina jogada
    var mudou = '';
    if (ronda.disc !== 'rever') Object.keys(ronda.porDisc).forEach(function (d) {
      var pd = ronda.porDisc[d], k = perfil.ano + '_' + d, atual = perfil.niveis[k] || 1, taxa = pd.ok / pd.tot;
      if (pd.tot >= 3 && taxa >= .8 && atual < 3) { perfil.niveis[k] = atual + 1; mudou = 'Subiste de nível! 🚀'; }
      else if (pd.tot >= 3 && taxa < .4 && atual > 1) { perfil.niveis[k] = atual - 1; }
    });
    // cromo novo em cada ronda terminada: o prémio é por chegar ao fim, não pelo resultado
    var cromo = null;
    var faltam = CROMOS.filter(function (c) { return perfil.cromos.indexOf(c) < 0; });
    if (faltam.length) { cromo = E.escolher(faltam); perfil.cromos.push(cromo); }
    $('fim-mundo').innerHTML = window.MUNDO.fimRonda(perfil, perfil.ano, ronda);
    guardarPerfis();
    // feedback segundo a mentalidade de crescimento (Carol Dweck): esforço, estratégia e persistência
    var titulo, texto;
    if (ronda.insistiu >= 3) { titulo = 'Que persistência! 💪'; texto = 'Em ' + ronda.insistiu + ' desafios tentaste outra vez até conseguir. É assim que o cérebro cresce!'; }
    else if (ronda.insistiu > 0) { titulo = 'Não desististe! 💪'; texto = (ronda.insistiu === 1 ? 'Houve um desafio difícil e tu continuaste a tentar.' : 'Houve ' + ronda.insistiu + ' desafios difíceis e tu continuaste a tentar.') + ' Os erros ajudam a aprender.'; }
    else { titulo = 'Trabalhaste com atenção! 🌱'; texto = 'Pensaste com calma em cada desafio.'; }
    if (mudou) texto += ' Como treinaste muito, os próximos desafios vão ser um bocadinho mais difíceis. 🚀';
    else if (n === 3) texto += ' Queres experimentar um desafio maior? Continua a treinar!';
    $('fim-titulo').textContent = titulo;
    $('fim-estrelas').textContent = '⭐ ' + ronda.estrelas;
    $('fim-texto').textContent = texto;
    $('fim-ditado').innerHTML = ronda.ditados.length ? '<div style="width:100%;text-align:center;font-weight:800;color:#13506a">O teu ditado:</div>' + ronda.ditados.map(function (d) {
      return d.tentativas[0] === d.texto || (d.tentativas.length === 1 && d.ok) ? '<span>✅ <b>' + esc(d.texto) + '</b></span>'
        : '<span class="trein">✏️ <b>' + esc(d.texto) + '</b> (escreveste <s>' + esc(d.tentativas[0] || '…') + '</s>)</span>';
    }).join('') : '';
    document.querySelector('#fim .fim-caixa').classList.toggle('tem-ditado', ronda.ditados.length > 0);
    $('fim').classList.add('desliza'); // pode ser preciso deslizar se a lista for grande
    $('cromo-novo').innerHTML = cromo ? 'Cromo novo para a caderneta!<span class="grande flutua">' + cromo + '</span>' : '';
    E.ecra('fim'); E.som.fanfarra(); E.confetis(160);
    E.falar(titulo.replace(/[^A-Za-zÀ-ÿ!,. ]/g, '') + ' ' + texto.replace(/[^A-Za-zÀ-ÿ0-9!,. ]/g, '') + (cromo ? ' Ganhaste um cromo novo!' : ''));
  }
  $('de-novo').addEventListener('click', function () { comecarRonda(ronda.disc); });
  $('outra-disc').addEventListener('click', mostrarDisciplinas);
  $('sair-jogo').addEventListener('click', function () { E.calar(); mostrarDisciplinas(); });
  $('voltar-perfis').addEventListener('click', mostrarPerfis);

  /* ---------- Caderneta ---------- */
  function mostrarCaderneta() {
    var l = $('lista-cromos'); l.innerHTML = '';
    CROMOS.forEach(function (c, i) {
      var tem = perfil.cromos.indexOf(c) >= 0, d = document.createElement('div');
      d.className = 'cromo' + (tem ? '' : ' falta'); d.innerHTML = (tem ? c : '?') + '<span>' + (i + 1) + '</span>';
      l.appendChild(d);
    });
    $('cad-conta').textContent = perfil.cromos.length + '/' + CROMOS.length;
    E.ecra('caderneta');
  }
  $('voltar-cad').addEventListener('click', mostrarDisciplinas);

  /* =====================================================================
     TIPOS DE TAREFA
     ===================================================================== */
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function eEmoji(s) { return !/[A-Za-zÀ-ÿ0-9]/.test(s); }
  function mostrarImagem(t, palco) {
    if (!t.imagem) return;
    var cls = 'imagem' + (t.imgPequena ? ' pequena' : '');
    palco.appendChild(el('div', cls, t.imagem));
  }
  function classeTam(p) { return p.length < 22 ? ' grande' : p.length > 70 ? ' longa' : ''; }
  var RENDER = {};

  /* 1. Escolha múltipla */
  RENDER.escolha = function (t, palco) {
    mostrarImagem(t, palco);
    if (t.pergunta && t.pergunta !== t.instr) palco.appendChild(el('div', 'pergunta' + (t.grande && t.pergunta.length < 22 ? ' grande' : classeTam(t.pergunta)), esc(t.pergunta)));
    if (t.dica) { var d = el('button', 'dica', '💡 Ajuda'); d.addEventListener('click', function () { d.textContent = '💡 ' + t.dica; E.falar(t.dica); }); palco.appendChild(d); }
    var ops = el('div', 'opcoes'); palco.appendChild(ops);
    var feito = false;
    t.opcoes.forEach(function (o) {
      var b = el('button', 'opcao' + (t.grande ? ' grande' : ''), t.svgOpcoes ? t.svgOpcoes[o] : esc(o));
      b.addEventListener('click', function () {
        if (feito || b.classList.contains('errado')) return;
        if (o === t.certa) { feito = true; b.classList.add('certo'); E.animarEl(b, 'pop'); acertou(); }
        else {
          b.classList.add('errado'); E.animarEl(b, 'abana');
          if (errou() >= 2 && t.opcoes.length > 2) { // ajuda: mostra a certa a piscar
            [].forEach.call(ops.children, function (x) { if (x.textContent === t.certa || (t.svgOpcoes && x.innerHTML === t.svgOpcoes[t.certa])) E.animarEl(x, 'pop'); });
          }
        }
      });
      ops.appendChild(b);
    });
  };

  /* 2. Completar a frase (com desenho) */
  RENDER.completar = function (t, palco) {
    mostrarImagem(t, palco);
    var partes = t.frase.split('___');
    var f = el('div', 'frase', esc(partes[0]) + '<span class="lacuna">&nbsp;?&nbsp;</span>' + esc(partes[1] || ''));
    palco.appendChild(f);
    var lac = f.querySelector('.lacuna'), ops = el('div', 'opcoes'), feito = false;
    palco.appendChild(ops);
    t.opcoes.forEach(function (o) {
      var b = el('button', 'opcao', esc(o));
      b.addEventListener('click', function () {
        if (feito || b.classList.contains('errado')) return;
        if (o === t.certa) {
          feito = true; lac.textContent = o; lac.classList.add('cheia'); E.animarEl(lac, 'pop'); b.classList.add('certo');
          acertou(t.frase.replace('___', o));
        } else { b.classList.add('errado'); E.animarEl(b, 'abana'); lac.textContent = o; E.animarEl(lac, 'abana'); setTimeout(function () { if (!feito) lac.innerHTML = '&nbsp;?&nbsp;'; }, 700); errou(); }
      });
      ops.appendChild(b);
    });
  };

  /* 3. Ligar com traços (4 à esquerda, 4 à direita) */
  var COR_LINHAS = ['#ff5fa2', '#4d96ff', '#ffa94d', '#3bb273', '#9b5de5'];
  RENDER.ligar = function (t, palco) {
    var area = el('div', 'ligar'), ce = el('div', 'coluna esq'), cd = el('div', 'coluna dir');
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'linhas');
    area.appendChild(ce); area.appendChild(svg); area.appendChild(cd); palco.appendChild(area);
    var esq = t.pares.map(function (p, i) { return { txt: p[0], par: i }; });
    var dir, g = 0;
    do { dir = E.baralhar(t.pares.map(function (p, i) { return { txt: p[1], par: i }; })); }
    while (g++ < 20 && dir.filter(function (d, i) { return d.par === i; }).length > 1);
    function criar(lista, col, lado) {
      lista.forEach(function (it) {
        var e = el('div', 'peca' + (eEmoji(it.txt) ? ' emoji' + (it.txt.length > 10 ? ' muitos' : '') : ''), esc(it.txt) + '<div class="ponto"></div>');
        e.dataset.par = it.par; e.dataset.lado = lado; it.el = e; col.appendChild(e);
      });
    }
    criar(esq, ce, 'e'); criar(dir, cd, 'd');
    var feitos = [], linhaViva = null, origem = null, sel = null, moveu = false, ini = null;

    function pontoDe(pe) {
      var r = pe.getBoundingClientRect(), a = area.getBoundingClientRect();
      return { x: (pe.dataset.lado === 'e' ? r.right : r.left) - a.left, y: r.top + r.height / 2 - a.top };
    }
    function linha(p1, p2, cor, larg) {
      var l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      l.setAttribute('x1', p1.x); l.setAttribute('y1', p1.y); l.setAttribute('x2', p2.x); l.setAttribute('y2', p2.y);
      l.setAttribute('stroke', cor); l.setAttribute('stroke-width', larg || 9); l.setAttribute('stroke-linecap', 'round');
      svg.appendChild(l); return l;
    }
    function redesenhar() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      feitos.forEach(function (f, i) { linha(pontoDe(f[0]), pontoDe(f[1]), COR_LINHAS[i % COR_LINHAS.length]); });
    }
    window.addEventListener('resize', redesenhar);
    function pecaEm(x, y) {
      var e = document.elementFromPoint(x, y);
      while (e && e !== document.body) { if (e.classList && e.classList.contains('peca')) return e; e = e.parentNode; }
      return null;
    }
    function lerPeca(p) { var tx = p.textContent; if ((anoInfo().ler) && !eEmoji(tx)) E.falar(tx); }
    function tentar(a, b) {
      if (!a || !b || a === b || a.dataset.lado === b.dataset.lado || b.classList.contains('feita')) return false;
      var e = a.dataset.lado === 'e' ? a : b, d = a.dataset.lado === 'e' ? b : a;
      if (e.dataset.par === d.dataset.par) {
        e.classList.add('feita'); d.classList.add('feita'); feitos.push([e, d]); redesenhar(); E.som.certo();
        E.animarEl(e, 'pop'); E.animarEl(d, 'pop');
        if (feitos.length === t.pares.length) setTimeout(function () { acertou(); }, 300);
      } else {
        var l = linha(pontoDe(a), pontoDe(b), '#ff6b6b', 7); e.classList.add('mal'); d.classList.add('mal');
        E.animarEl(e, 'abana'); E.animarEl(d, 'abana'); errou();
        setTimeout(function () { if (l.parentNode) svg.removeChild(l); e.classList.remove('mal'); d.classList.remove('mal'); }, 650);
      }
      return true;
    }
    function limparSel() { if (sel) sel.classList.remove('sel'); sel = null; }
    area.addEventListener('pointerdown', function (ev) {
      var p = pecaEm(ev.clientX, ev.clientY); if (!p || p.classList.contains('feita')) return;
      if (ev.preventDefault) ev.preventDefault();
      // modo "toca e toca": se já havia uma selecionada do outro lado, tenta ligar
      if (sel && sel !== p && sel.dataset.lado !== p.dataset.lado) { var s = sel; limparSel(); tentar(s, p); return; }
      limparSel(); origem = p; moveu = false; ini = { x: ev.clientX, y: ev.clientY };
      p.classList.add('sel'); E.som.toque(); lerPeca(p);
      linhaViva = linha(pontoDe(p), pontoDe(p), '#36c5c9', 8); linhaViva.setAttribute('stroke-dasharray', '2 14');
    });
    function mover(ev) {
      if (!origem || !linhaViva) return;
      var a = area.getBoundingClientRect();
      if (Math.abs(ev.clientX - ini.x) + Math.abs(ev.clientY - ini.y) > 12) moveu = true;
      linhaViva.setAttribute('x2', ev.clientX - a.left); linhaViva.setAttribute('y2', ev.clientY - a.top);
    }
    function largar(ev) {
      if (!origem) return;
      if (linhaViva && linhaViva.parentNode) svg.removeChild(linhaViva); linhaViva = null;
      var o = origem; origem = null;
      if (!moveu) { sel = o; o.classList.add('sel'); return; } // ficou selecionada; agora toca na outra
      o.classList.remove('sel');
      var alvo = pecaEm(ev.clientX, ev.clientY);
      if (alvo && alvo !== o) tentar(o, alvo);
    }
    document.addEventListener('pointermove', mover);
    document.addEventListener('pointerup', largar);
    document.addEventListener('pointercancel', largar);
    // limpar ouvintes quando a tarefa muda
    limpezas.push(function () { document.removeEventListener('pointermove', mover); document.removeEventListener('pointerup', largar); document.removeEventListener('pointercancel', largar); window.removeEventListener('resize', redesenhar); });
  };
  var limpezas = [];
  var proximaOriginal = proximaTarefa;
  proximaTarefa = function () { limpezas.forEach(function (f) { f(); }); limpezas = []; proximaOriginal(); };

  /* 4. Ordenar (sílabas, palavras, sequências) */
  RENDER.ordenar = function (t, palco) {
    mostrarImagem(t, palco);
    var juntas = t.juntar === '';
    var casas = el('div', 'casas' + (juntas ? ' juntas' : '')), fichas = el('div', 'opcoes');
    palco.appendChild(casas); palco.appendChild(fichas);
    var k = 0, slots = t.pecas.map(function () { var c = el('div', 'casa', '&nbsp;'); casas.appendChild(c); return c; });
    var ordem = E.baralhar(t.pecas.map(function (p, i) { return i; }));
    if (ordem.join() === t.pecas.map(function (p, i) { return i; }).join() && t.pecas.length > 1) ordem.reverse();
    ordem.forEach(function (i) {
      var p = t.pecas[i], b = el('button', 'ficha', esc(p));
      b.addEventListener('click', function () {
        if (k >= t.pecas.length) return;
        if (p === t.pecas[k]) {
          slots[k].textContent = p; slots[k].classList.add('cheia'); E.animarEl(slots[k], 'pop'); b.classList.add('usada'); k++; E.som.pop();
          if (anoInfo().ler) E.falar(p);
          if (k === t.pecas.length) setTimeout(function () { acertou(t.pecas.join(juntas ? '' : ' ')); }, 300);
        } else { E.animarEl(b, 'abana'); errou(); }
      });
      fichas.appendChild(b);
    });
  };

  /* 5. Classificar (arrumar nos cestos) */
  RENDER.classificar = function (t, palco) {
    var i = 0, item = el('div', 'item-cls'), restam = el('div', 'restam'), cestos = el('div', 'cestos');
    palco.appendChild(item); palco.appendChild(restam); palco.appendChild(cestos);
    var cores = ['#4d96ff', '#ff6b9a', '#3bb273', '#ffa94d', '#9b5de5'], dentro = [];
    t.grupos.forEach(function (g, gi) {
      var c = el('button', 'cesto', esc(g) + '<div class="dentro"></div>'); c.style.background = cores[gi % cores.length];
      dentro.push(c.querySelector('.dentro'));
      c.addEventListener('click', function () {
        if (i >= t.itens.length) return;
        var it = t.itens[i];
        if (it[1] === gi) {
          E.som.pop(); item.classList.add('voa'); dentro[gi].innerHTML += (dentro[gi].innerHTML ? ' · ' : '') + esc(it[0]); E.animarEl(c, 'pop');
          i++; setTimeout(mostrar, 330);
        } else { E.animarEl(item, 'abana'); E.animarEl(c, 'abana'); errou(); }
      });
      cestos.appendChild(c);
    });
    function mostrar() {
      if (i >= t.itens.length) { item.style.visibility = 'hidden'; restam.textContent = ''; return acertou(); }
      item.classList.remove('voa'); item.textContent = t.itens[i][0];
      restam.textContent = 'Faltam ' + (t.itens.length - i);
      if (anoInfo().ler && !eEmoji(t.itens[i][0])) E.falar(t.itens[i][0].replace(/^[^A-Za-zÀ-ÿ0-9]+/, ''));
    }
    mostrar();
  };

  /* 6. Teclado numérico */
  RENDER.teclado = function (t, palco) {
    var caixa = el('div', 'tec-caixa'), esqC = el('div', 'tec-esq'); caixa.appendChild(esqC); palco.appendChild(caixa);
    mostrarImagem(t, esqC);
    if (t.pergunta) esqC.appendChild(el('div', 'pergunta' + classeTam(t.pergunta), esc(t.pergunta)));
    var visor = el('div', 'visor', ''), valor = '', teclas = el('div', 'teclas'), feito = false, aviso = el('div', 'mostra-resp', '');
    esqC.appendChild(visor); esqC.appendChild(aviso); caixa.appendChild(teclas);
    var temVirg = t.resposta.indexOf(',') >= 0 || perfil.ano >= 4, lista = ['1', '2', '3', '4', '5', '6', '7', '8', '9', temVirg ? ',' : (t.negativos ? '−' : '⌫'), '0', '✓'];
    if (temVirg || t.negativos) { lista = ['1', '2', '3', '4', '5', '6', '7', '8', '9', t.negativos ? '−' : ',', '0', '⌫', '✓']; }
    function atualizar() { visor.textContent = valor || ' '; }
    lista.forEach(function (k) {
      var b = el('button', 'tecla' + (k === '✓' ? ' ok' : k === '⌫' ? ' apaga' : ''), k);
      if (lista.length === 13 && k === '✓') b.style.width = '96%';
      b.addEventListener('click', function () {
        if (feito) return; E.som.toque();
        if (k === '⌫') valor = valor.slice(0, -1);
        else if (k === '✓') return verificar();
        else if (k === '−') valor = valor.charAt(0) === '-' ? valor.slice(1) : '-' + valor;
        else if (k === ',') { if (valor.indexOf(',') < 0) valor = (valor || '0') + ','; }
        else if (valor.replace('-', '').length < 7) valor = (valor === '0' ? '' : valor) + k;
        atualizar();
      });
      teclas.appendChild(b);
    });
    function nrm(s) { var v = parseFloat(String(s).replace(',', '.')); return isNaN(v) ? null : Math.round(v * 10000) / 10000; }
    function verificar() {
      if (!valor) return;
      if (nrm(valor) === nrm(t.resposta)) { feito = true; visor.style.borderColor = '#5ad06a'; visor.style.color = '#2f9e44'; E.animarEl(visor, 'pop'); acertou(); }
      else {
        E.animarEl(visor, 'abana'); var n = errou(); valor = ''; setTimeout(atualizar, 450);
        if (n >= 3) { feito = true; aviso.textContent = 'A resposta é ' + t.resposta; E.falar('A resposta é ' + t.resposta); setTimeout(function () { ronda.atual.erros = 3; acertou(); }, 2200); }
      }
    }
    atualizar();
  };

  /* 7. Ditado: ouvir e escrever sem ajuda (teclado próprio: sem correção nem sugestões do iPad) */
  function normalizar(s) { return String(s).toLowerCase().replace(/[.,!?;:«»"]/g, '').replace(/\s+/g, ' ').trim(); }
  function compararLetras(escrito, certo) {
    // maior subsequência comum: marca as letras certas e as que estão a mais ou em falta
    var a = escrito.split(''), b = certo.split(''), i, j, T = [];
    for (i = 0; i <= a.length; i++) { T.push([]); for (j = 0; j <= b.length; j++) T[i].push(0); }
    for (i = a.length - 1; i >= 0; i--) for (j = b.length - 1; j >= 0; j--)
      T[i][j] = a[i].toLowerCase() === b[j].toLowerCase() ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
    var ops = []; i = 0; j = 0;
    while (i < a.length || j < b.length) {
      if (i < a.length && j < b.length && a[i].toLowerCase() === b[j].toLowerCase()) { ops.push(['ok', a[i]]); i++; j++; }
      else if (j < b.length && (i >= a.length || T[i][j + 1] >= T[i + 1][j])) { ops.push(['falta', '']); j++; }
      else { ops.push(['mal', a[i]]); i++; }
    }
    // uma letra em falta ao lado de uma a mais é uma letra trocada: mostra só a letra errada
    for (i = 0; i + 1 < ops.length; i++) {
      var x = ops[i][0], y = ops[i + 1][0];
      if ((x === 'falta' && y === 'mal') || (x === 'mal' && y === 'falta')) { ops.splice(i, 2, ['mal', x === 'mal' ? ops[i][1] : ops[i + 1][1]]); }
    }
    var out = ops.map(function (o) {
      if (o[0] === 'ok') return '<span class="l ok">' + esc(o[1]) + '</span>';
      if (o[0] === 'falta') return '<span class="l falta">&nbsp;</span>';
      return '<span class="l mal">' + (o[1] === ' ' ? '&nbsp;' : esc(o[1])) + '</span>';
    }).join('');
    return out;
  }
  RENDER.ditado = function (t, palco) {
    var frase = t.texto.indexOf(' ') > 0, alvo = t.texto.replace(/[.!?]$/, '');
    var reg = { texto: alvo, tentativas: [], ok: false }; ronda.ditados.push(reg);
    var bo = el('div', 'dit-ouvir'), b1 = el('button', 'grande', '🔊 Ouvir'), b2 = el('button', '', '🐢 Mais devagar');
    b1.addEventListener('click', function () { E.falar(t.texto, null, .72); });
    b2.addEventListener('click', function () { E.falar(frase ? t.texto.replace(/ /g, '… ') : t.texto, null, .45); });
    bo.appendChild(b1); bo.appendChild(b2); palco.appendChild(bo);
    var cad = el('div', 'caderno'), corr = el('div', 'dit-corr', ''), valor = '', mai = false, feito = false;
    palco.appendChild(cad); palco.appendChild(corr);
    function mostrar() { cad.innerHTML = esc(valor).replace(/ /g, '&nbsp;') + '<span class="cursor"></span>'; }
    var filas = [['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'], ['l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u'], ['v', 'x', 'z', 'ç', 'k', 'w', 'y', '.', '-'],
      ['á', 'à', 'â', 'ã', 'é', 'ê', 'í', 'ó', 'ô', 'õ', 'ú'], ['⇧', 'espaço', '⌫', '✓']];
    var tec = el('div', 'letras'), botMai = null, letrasEls = [];
    filas.forEach(function (fila, fi) {
      var f = el('div', 'fila');
      fila.forEach(function (k) {
        var cls = 'letra' + (fi === 3 ? ' acento' : '') + (k === 'espaço' ? ' larga' : k === '✓' ? ' ok' : k === '⌫' ? ' apaga' : k === '⇧' ? ' mai' : '');
        var b = el('button', cls, k === '⇧' ? '⇧ A' : k === 'espaço' ? '␣' : k);
        if (k === '⇧') botMai = b; else if (k.length === 1 && k !== '⌫' && k !== '✓') letrasEls.push(b);
        b.addEventListener('click', function () {
          if (feito) return; E.som.toque();
          if (k === '✓') return verificar();
          if (k === '⌫') valor = valor.slice(0, -1);
          else if (k === '⇧') { mai = !mai; atualizarMai(); return; }
          else if (k === 'espaço') { if (valor && valor.slice(-1) !== ' ') valor += ' '; }
          else if (valor.length < 60) { valor += mai ? k.toUpperCase() : k; if (mai) { mai = false; atualizarMai(); } }
          corr.innerHTML = ''; mostrar();
        });
        f.appendChild(b);
      });
      tec.appendChild(f);
    });
    function atualizarMai() { botMai.classList.toggle('on', mai); letrasEls.forEach(function (b) { b.textContent = mai ? b.textContent.toUpperCase() : b.textContent.toLowerCase(); }); }
    palco.appendChild(tec); mostrar();
    function verificar() {
      if (!valor.trim()) { E.falar(t.texto, null, .72); return; }
      var escrito = valor.trim(); reg.tentativas.push(escrito);
      if (normalizar(escrito) === normalizar(alvo)) {
        feito = true; reg.ok = true; cad.classList.add('certo'); E.animarEl(cad, 'pop');
        corr.innerHTML = '<span class="certa">' + esc(t.texto) + '</span>';
        acertou();
        return;
      }
      var n = errou(); E.animarEl(cad, 'abana');
      // mostra o que acertou (verde) e o que falta ou está a mais (vermelho), e a forma certa
      corr.innerHTML = 'Escreveste: ' + compararLetras(escrito, alvo) + '<br>Escreve-se: <span class="certa">' + esc(alvo) + '</span>';
      if (n >= 3) { feito = true; setTimeout(function () { ronda.atual.erros = 3; acertou(); }, 3200); return; }
      // depois de ver a forma certa, esconde-a e deixa tentar outra vez de memória
      feito = true;
      setTimeout(function () { feito = false; valor = ''; mostrar(); corr.innerHTML = 'Agora tenta outra vez, de memória! 💪'; E.falar('Agora tenta outra vez.'); }, 3600);
    }
  };

  /* =====================================================================
     PAIS: perfis, idade/ano, voz
     ===================================================================== */
  var pressao = null, bp = $('btn-pais');
  function iniPressao(e) { if (e && e.preventDefault) e.preventDefault(); bp.classList.add('carrega'); pressao = setTimeout(function () { bp.classList.remove('carrega'); E.som.certo(); mostrarPais(); }, 1500); }
  function fimPressao() { bp.classList.remove('carrega'); clearTimeout(pressao); }
  bp.addEventListener('pointerdown', iniPressao); bp.addEventListener('pointerup', fimPressao); bp.addEventListener('pointerleave', fimPressao); bp.addEventListener('pointercancel', fimPressao);
  $('voltar-pais').addEventListener('click', function () { guardarPerfis(); mostrarPerfis(); });

  function mostrarPais() {
    var pn = $('painel-pais'); pn.innerHTML = '';
    perfis.forEach(function (p, pi) {
      var f = el('div', 'ficha-perfil');
      f.innerHTML =
        '<div class="linha"><span>Nome</span><input value="' + esc(p.nome) + '" maxlength="14"></div>' +
        '<div class="linha av-lista"></div>' +
        '<div class="linha"><span>Idade</span><button class="mini" data-a="idade-">−</button><span class="valor v-idade">' + p.idade + ' anos</span><button class="mini" data-a="idade+">+</button></div>' +
        '<div class="linha"><span>Ano</span><button class="mini" data-a="ano-">−</button><span class="valor v-ano">' + window.ANOS[p.ano].nome + '</span><button class="mini" data-a="ano+">+</button></div>' +
        '<div class="linha"><button class="mini' + (p.lerSempre ? ' on' : '') + '" data-a="ler">🔊 Ler sempre as perguntas</button>' +
        '<button class="mini" data-a="niveis">↺ Recomeçar níveis</button>' + (perfis.length > 1 ? '<button class="mini perigo" data-a="apagar">🗑️ Apagar</button>' : '') + '</div>';
      var avl = f.querySelector('.av-lista');
      AVATARES.forEach(function (a) { var b = el('button', 'av-op' + (a === p.av ? ' on' : ''), a); b.addEventListener('click', function () { p.av = a; guardarPerfis(); mostrarPais(); }); avl.appendChild(b); });
      f.querySelector('input').addEventListener('input', function (e) { p.nome = e.target.value.trim() || p.nome; guardarPerfis(); });
      [].forEach.call(f.querySelectorAll('[data-a]'), function (b) {
        b.addEventListener('click', function () {
          var a = b.dataset.a, maxAno = Object.keys(window.ANOS).length;
          // ao mudar a idade, o ano acompanha (ex.: para o ano que vem, +1 na idade = +1 no ano)
          if (a === 'idade+' && p.idade < 14) { p.idade++; p.ano = Math.min(maxAno, p.ano + 1); }
          if (a === 'idade-' && p.idade > 4) { p.idade--; p.ano = Math.max(1, p.ano - 1); }
          if (a === 'ano+' && p.ano < maxAno) p.ano++;
          if (a === 'ano-' && p.ano > 1) p.ano--;
          if (a === 'ler') p.lerSempre = !p.lerSempre;
          if (a === 'niveis') p.niveis = {};
          if (a === 'apagar') { if (b.dataset.conf) { perfis.splice(pi, 1); } else { b.dataset.conf = 1; b.textContent = 'Toca outra vez para apagar'; return; } }
          guardarPerfis(); mostrarPais();
        });
      });
      pn.appendChild(f);
    });
    var novo = el('button', 'btn-grande azul', '➕ Novo jogador'); novo.style.margin = '10px auto'; novo.style.display = 'block';
    novo.addEventListener('click', function () { perfis.push({ id: 'p' + Date.now(), nome: 'Jogador', av: E.escolher(AVATARES), idade: 6, ano: 1, cor: CORES[perfis.length % CORES.length], niveis: {}, estrelas: 0, cromos: [] }); guardarPerfis(); mostrarPais(); });
    pn.appendChild(novo);
    var vz = el('div', 'ficha-perfil', '<div class="linha"><button class="mini' + (E.vozLigada ? ' on' : '') + '" id="t-voz">🗣️ Voz</button><button class="mini' + (E.somLigado ? ' on' : '') + '" id="t-som">🔔 Sons</button></div>' +
      '<div class="nota">Cada jogador tem os seus níveis (★☆☆) por ano e disciplina: sobem sozinhos quando acerta quase tudo à primeira e descem se estiver difícil. ' +
      'No próximo ano basta carregar em + na idade: o ano escolar sobe também. Conteúdos do 1.º ao 6.º ano, inspirados nas Aprendizagens Essenciais. ' +
      'Os elogios valorizam o esforço, a estratégia e a persistência, nunca o talento (mentalidade de crescimento, de Carol Dweck).</div>');
    pn.appendChild(vz);
    $('t-voz').addEventListener('click', function () { E.vozLigada = !E.vozLigada; localStorage.setItem('ilha_voz', E.vozLigada ? '1' : '0'); mostrarPais(); });
    $('t-som').addEventListener('click', function () { E.somLigado = !E.somLigado; localStorage.setItem('ilha_som', E.somLigado ? '1' : '0'); mostrarPais(); });
    E.ecra('pais');
  }

  if (!String.prototype.repeat) String.prototype.repeat = function (n) { var s = ''; for (var i = 0; i < n; i++) s += this; return s; };
  window.__ilha = { ronda: function () { return ronda; }, perfis: perfis };
  // Atalho para testar: ?perfil=laura&disc=port
  var q = location.search;
  mostrarPerfis();
  var mp = q.match(/perfil=(\w+)/);
  if (mp) { perfil = perfis.filter(function (p) { return p.id === mp[1]; })[0] || perfis[0]; mostrarDisciplinas(); var md = q.match(/disc=(\w+)/); if (md) comecarRonda(md[1]); }
})();
