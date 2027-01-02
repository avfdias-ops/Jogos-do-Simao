/* Ilha do Saber: o mundo de cada jogador.
   - A minha ilha: conchas ganhas pelo esforço (cada desafio tentado, cada vez que insiste) servem para construir a ilha.
   - Missão do dia: 3 objetivos curtos e os dias seguidos a treinar.
   - Treinar o que custa: guarda os desafios em que houve erros e volta a dá-los mais tarde.
   - Penáltis do Saber: depois de cada resposta, marca-se um penálti.
   Tudo é guardado no perfil (localStorage ilha_perfis). Código compatível com iOS 12. */
(function () {
  var E = window.E;
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function dataTxt(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function hoje() { return dataTxt(new Date()); }
  function ontem() { var d = new Date(); d.setDate(d.getDate() - 1); return dataTxt(d); }
  function preparar(p) {
    if (p.conchas == null) p.conchas = 0;
    if (!p.ilha) p.ilha = [];
    if (!p.rever) p.rever = [];
    if (!p.dias) p.dias = { ultimo: '', seguidos: 0 };
  }

  /* ---------------- A minha ilha ---------------- */
  // x, y em % da cena; t = tamanho relativo
  var ITENS = [
    { id: 'palmeira', nome: 'Palmeira', ic: '🌴', preco: 5, x: 30, y: 50, t: 1.3 },
    { id: 'flores', nome: 'Flores', ic: '🌺', preco: 5, x: 43, y: 70, t: .8 },
    { id: 'tartaruga', nome: 'Tartaruga', ic: '🐢', preco: 8, x: 61, y: 77, t: .8 },
    { id: 'balao', nome: 'Balão', ic: '🎈', preco: 8, x: 18, y: 18, t: .9 },
    { id: 'guardasol', nome: 'Guarda-sol', ic: '⛱️', preco: 10, x: 72, y: 63, t: 1 },
    { id: 'tenda', nome: 'Tenda', ic: '⛺', preco: 12, x: 21, y: 64, t: 1 },
    { id: 'cao', nome: 'Cão', ic: '🐕', preco: 12, x: 51, y: 73, t: .9 },
    { id: 'barco', nome: 'Barco', ic: '⛵', preco: 15, x: 88, y: 82, t: 1.1 },
    { id: 'casa', nome: 'Casa', ic: '🏠', preco: 20, x: 40, y: 50, t: 1.3 },
    { id: 'baleia', nome: 'Baleia', ic: '🐳', preco: 20, x: 9, y: 84, t: 1.1 },
    { id: 'baliza', nome: 'Campo de futebol', ic: '🥅', preco: 25, x: 64, y: 50, t: 1.2, extra: '⚽' },
    { id: 'unicornio', nome: 'Unicórnio', ic: '🦄', preco: 25, x: 31, y: 72, t: .9 },
    { id: 'arcoiris', nome: 'Arco-íris', ic: '🌈', preco: 30, x: 50, y: 13, t: 1.8 },
    { id: 'golfinho', nome: 'Golfinho', ic: '🐬', preco: 30, x: 80, y: 92, t: .9 },
    { id: 'castelo', nome: 'Castelo', ic: '🏰', preco: 40, x: 53, y: 40, t: 1.5 },
    { id: 'roda', nome: 'Roda gigante', ic: '🎡', preco: 45, x: 76, y: 44, t: 1.4 },
    { id: 'foguetao', nome: 'Foguetão', ic: '🚀', preco: 60, x: 86, y: 20, t: 1.2 },
    { id: 'tesouro', nome: 'Baú do tesouro', ic: '💎', preco: 80, x: 47, y: 62, t: .8 }
  ];
  var SVG_ILHA = '<svg class="ilha-fundo" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">' +
    '<defs><linearGradient id="mCeu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd6ff"/><stop offset="1" stop-color="#d7f5ff"/></linearGradient>' +
    '<linearGradient id="mMar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#36c5e0"/><stop offset="1" stop-color="#127fa8"/></linearGradient></defs>' +
    '<rect width="1000" height="600" fill="url(#mCeu)"/>' +
    '<circle cx="860" cy="90" r="46" fill="#fff3a8"/><circle cx="860" cy="90" r="32" fill="#ffd23f"/>' +
    '<g fill="#fff" opacity=".8"><ellipse cx="200" cy="80" rx="70" ry="20"/><ellipse cx="240" cy="66" rx="40" ry="20"/><ellipse cx="640" cy="120" rx="60" ry="16"/></g>' +
    '<rect y="260" width="1000" height="340" fill="url(#mMar)"/>' +
    '<g stroke="#fff" stroke-width="4" fill="none" opacity=".5"><path d="M40 300 q20 -10 40 0 t40 0"/><path d="M820 330 q20 -10 40 0 t40 0"/><path d="M120 520 q20 -10 40 0 t40 0"/><path d="M700 560 q20 -10 40 0 t40 0"/></g>' +
    '<ellipse cx="500" cy="400" rx="420" ry="150" fill="#2aa7c9" opacity=".5"/>' +
    '<ellipse cx="500" cy="385" rx="390" ry="135" fill="#ffe3a3"/>' +
    '<ellipse cx="500" cy="360" rx="330" ry="105" fill="#7ed957"/>' +
    '<ellipse cx="500" cy="350" rx="300" ry="85" fill="#93e36b"/>' +
    '</svg>';

  function mostrarIlha(p, voltar) {
    preparar(p);
    var s = document.getElementById('ilha-ecra');
    if (!s) { s = el('section', 'ecra desliza'); s.id = 'ilha-ecra'; document.body.appendChild(s); }
    s.innerHTML = '';
    var barra = el('div', 'barra'), bv = el('button', 'btn-redondo', '⬅️');
    bv.addEventListener('click', function () { E.som.pop(); voltar(); });
    barra.appendChild(bv);
    barra.appendChild(el('div', 'quem', '🏝️ A minha ilha'));
    var conta = el('div', 'estrelas', '🐚 ' + p.conchas); barra.appendChild(conta);
    s.appendChild(barra);
    var cena = el('div', 'ilha-cena', SVG_ILHA); s.appendChild(cena);
    ITENS.forEach(function (it) {
      if (p.ilha.indexOf(it.id) < 0) return;
      var d = el('div', 'ilha-item' + (it.id === 'balao' || it.id === 'barco' || it.id === 'golfinho' || it.id === 'baleia' ? ' baloica' : ''), it.ic + (it.extra ? '<span class="extra">' + it.extra + '</span>' : ''));
      d.style.left = it.x + '%'; d.style.top = it.y + '%'; d.style.fontSize = 'calc(' + it.t + ' * max(38px, min(6.5vw, 64px)))';
      d.id = 'item-' + it.id; cena.appendChild(d);
    });
    if (!p.ilha.length) cena.appendChild(el('div', 'ilha-vazia', 'Ganha conchas 🐚 a treinar e constrói aqui a tua ilha!'));
    var dica = el('div', 'ilha-dica', 'Cada desafio que tentas dá 🐚. Quando tentas outra vez depois de um erro, ganhas mais uma!');
    s.appendChild(dica);
    var loja = el('div', 'loja desliza');
    ITENS.forEach(function (it) {
      var tem = p.ilha.indexOf(it.id) >= 0, pode = !tem && p.conchas >= it.preco;
      var b = el('button', 'loja-item' + (tem ? ' tem' : pode ? ' pode' : ''), '<span class="ic">' + it.ic + '</span><b>' + it.nome + '</b><span>' + (tem ? '✓ Já tens' : '🐚 ' + it.preco) + '</span>');
      b.addEventListener('click', function () {
        if (tem) return;
        if (p.conchas < it.preco) { E.som.errado(); E.falar('Faltam ' + (it.preco - p.conchas) + ' conchas. Continua a treinar!'); E.animarEl(b, 'abana'); return; }
        p.conchas -= it.preco; p.ilha.push(it.id); window.ILHA.guardar();
        E.som.fanfarra(); E.confetis(90); E.falar('Construíste: ' + it.nome + '!');
        mostrarIlha(p, voltar);
        var novo = document.getElementById('item-' + it.id); if (novo) E.animarEl(novo, 'nasce');
      });
      loja.appendChild(b);
    });
    s.appendChild(loja);
    E.ecra('ilha-ecra');
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------------- Missão do dia ---------------- */
  var MISSOES = {
    desafios: { txt: 'Responde a 12 desafios', alvo: 12 },
    insistir: { txt: 'Tenta outra vez depois de um erro (3 vezes)', alvo: 3 },
    ronda_port: { txt: 'Faz uma ronda de Português', alvo: 1 },
    ronda_mat: { txt: 'Faz uma ronda de Matemática', alvo: 1 },
    ronda_ditado: { txt: 'Faz um ditado', alvo: 1 },
    ronda_penaltis: { txt: 'Joga os Penáltis do Saber', alvo: 1 },
    ronda_rever: { txt: 'Treina o que custa', alvo: 1 },
    ronda_3: { txt: 'Faz uma ronda de ', alvo: 1 }
  };
  function missaoDe(p, ano) {
    preparar(p);
    if (!p.missao || p.missao.dia !== hoje()) {
      var pool = ['insistir', 'ronda_port', 'ronda_mat', 'ronda_ditado', 'ronda_penaltis', 'ronda_3'];
      if (p.rever.length) pool.push('ronda_rever');
      // escolha estável para o dia
      var semente = 0, h = hoje() + p.id; for (var i = 0; i < h.length; i++) semente = (semente * 31 + h.charCodeAt(i)) % 9973;
      var ids = ['desafios'];
      while (ids.length < 3) { var k = pool[semente % pool.length]; semente = (semente * 7 + 3) % 9973; if (ids.indexOf(k) < 0) ids.push(k); }
      p.missao = { dia: hoje(), ids: ids, prog: {}, feita: false };
    }
    return p.missao;
  }
  function textoMissao(id, ano) {
    if (id === 'ronda_3') { var d = window.ANOS[ano].disc[window.ANOS[ano].disc.length - 1]; return MISSOES.ronda_3.txt + window.DISC[d].nome; }
    return MISSOES[id].txt;
  }
  function evento(p, ano, ev, n) {
    var m = missaoDe(p, ano);
    if (m.ids.indexOf(ev) < 0) return;
    m.prog[ev] = Math.min(MISSOES[ev].alvo, (m.prog[ev] || 0) + (n || 1));
  }
  function missaoCompleta(m) { return m.ids.every(function (id) { return (m.prog[id] || 0) >= MISSOES[id].alvo; }); }
  function painelMissao(p, ano) {
    var m = missaoDe(p, ano);
    var h = '<div class="missao-tit">🎯 Missão de hoje' + (p.dias.seguidos > 1 ? ' <span class="dias">🔥 ' + p.dias.seguidos + ' dias seguidos a treinar</span>' : '') + '</div>';
    m.ids.forEach(function (id) {
      var feito = (m.prog[id] || 0) >= MISSOES[id].alvo, alvo = MISSOES[id].alvo;
      h += '<div class="missao-linha' + (feito ? ' ok' : '') + '">' + (feito ? '✅' : '⬜') + ' ' + esc(textoMissao(id, ano)) + (alvo > 1 && !feito ? ' <small>(' + (m.prog[id] || 0) + '/' + alvo + ')</small>' : '') + '</div>';
    });
    if (m.feita) h += '<div class="missao-linha ok">🎁 Missão cumprida! Ganhaste 10 🐚</div>';
    return h;
  }

  /* ---------------- Treinar o que custa ---------------- */
  function guardarErro(p, ano, disc, t) {
    preparar(p);
    var c = JSON.parse(JSON.stringify(t)); delete c.idx;
    var chave = JSON.stringify([c.tipo, c.pergunta || c.frase || c.texto || c.instr, c.certa || c.resposta || '', (c.pares || c.pecas || c.itens || []).length]);
    p.rever = p.rever.filter(function (r) { return r.k !== chave; });
    p.rever.push({ k: chave, ano: ano, disc: disc, t: c });
    if (p.rever.length > 40) p.rever.shift();
  }
  function tirarRevisao(p, ronda) {
    var r = ronda.lista[ronda.i % ronda.lista.length];
    var t = JSON.parse(JSON.stringify(r.t));
    if (t.opcoes) t.opcoes = E.baralhar(t.opcoes);
    ronda.atualRev = r.k;
    return { t: t, disc: r.disc };
  }
  function revisaoFeita(p, ronda, erros) {
    // acertou à primeira: já está dominado, sai da lista; se ainda custou, vai para o fim
    var k = ronda.atualRev, i = -1;
    p.rever.forEach(function (r, j) { if (r.k === k) i = j; });
    if (i < 0) return;
    var r = p.rever.splice(i, 1)[0];
    if (erros > 0) p.rever.push(r);
    else ronda.dominados = (ronda.dominados || 0) + 1;
  }

  /* ---------------- Penáltis do Saber ---------------- */
  var BALIZA = '<svg viewBox="0 0 600 300" preserveAspectRatio="none" class="pen-baliza" aria-hidden="true">' +
    '<defs><pattern id="rede" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 0 L22 22 M22 0 L0 22" stroke="#fff" stroke-width="1.6" opacity=".55"/></pattern></defs>' +
    '<rect x="40" y="30" width="520" height="250" fill="rgba(255,255,255,.12)"/><rect x="40" y="30" width="520" height="250" fill="url(#rede)"/>' +
    '<path d="M40 282 L40 30 L560 30 L560 282" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round"/>' +
    '</svg>';
  var GUARDA = '<svg viewBox="0 0 120 150" class="pen-guarda-svg" aria-hidden="true">' +
    '<circle cx="60" cy="26" r="20" fill="#f1c27d"/><path d="M42 18 q18 -18 36 0 q-4 -12 -18 -12 q-14 0 -18 12z" fill="#4a2c16"/>' +
    '<circle cx="53" cy="26" r="2.6" fill="#222"/><circle cx="67" cy="26" r="2.6" fill="#222"/><path d="M54 35 q6 4 12 0" stroke="#222" stroke-width="2" fill="none"/>' +
    '<rect x="34" y="46" width="52" height="52" rx="12" fill="#ffd23f"/><text x="60" y="82" font-size="26" text-anchor="middle" font-family="Arial" font-weight="900" fill="#1d3557">1</text>' +
    '<path d="M36 54 L6 30 M84 54 L114 30" stroke="#ffd23f" stroke-width="14" stroke-linecap="round"/>' +
    '<circle cx="6" cy="30" r="10" fill="#2ecc71"/><circle cx="114" cy="30" r="10" fill="#2ecc71"/>' +
    '<rect x="38" y="96" width="44" height="22" fill="#1d3557"/><path d="M46 118 L44 146 M74 118 L76 146" stroke="#1d3557" stroke-width="12" stroke-linecap="round"/>' +
    '</svg>';
  function penalti(ronda, depois) {
    var ov = el('div', 'pen');
    ov.innerHTML = '<div class="pen-tit">⚽ Penálti! Toca onde queres rematar</div>' +
      '<div class="pen-campo"><div class="pen-gol">' + BALIZA + '<div class="pen-guarda">' + GUARDA + '</div>' +
      '<button class="pen-zona z0" aria-label="Esquerda"></button><button class="pen-zona z1" aria-label="Meio"></button><button class="pen-zona z2" aria-label="Direita"></button></div>' +
      '<div class="pen-bola">⚽</div><div class="pen-msg"></div></div>' +
      '<div class="pen-placar">Golos: <b>' + (ronda.golos || 0) + '</b> em ' + (ronda.remates || 0) + '</div>';
    document.body.appendChild(ov);
    E.falar('Penálti! Escolhe onde rematar.');
    var feito = false;
    [].forEach.call(ov.querySelectorAll('.pen-zona'), function (z, zi) {
      z.addEventListener('click', function () {
        if (feito) return; feito = true; E.som.toque();
        // o guarda-redes adivinha às vezes (1 em 3)
        var dz = Math.random() < .34 ? zi : (zi + 1 + Math.floor(Math.random() * 2)) % 3;
        var golo = dz !== zi;
        var bola = ov.querySelector('.pen-bola'), guarda = ov.querySelector('.pen-guarda'), gol = ov.querySelector('.pen-gol');
        var rg = gol.getBoundingClientRect(), rb = bola.getBoundingClientRect();
        var alvoX = rg.left + rg.width * (0.2 + 0.3 * zi), alvoY = rg.top + rg.height * (golo ? .42 : .5);
        var dx = alvoX - (rb.left + rb.width / 2), dy = alvoY - (rb.top + rb.height / 2);
        var tg = 'translate(' + dx + 'px,' + dy + 'px) scale(.55) rotate(540deg)';
        bola.style.webkitTransform = tg; bola.style.transform = tg;
        var gx = (dz - 1) * rg.width * 0.3, gr = (dz - 1) * 35;
        var tgg = 'translateX(' + gx + 'px) rotate(' + gr + 'deg)';
        guarda.style.webkitTransform = tgg; guarda.style.transform = tgg;
        ronda.remates = (ronda.remates || 0) + 1; if (golo) ronda.golos = (ronda.golos || 0) + 1;
        setTimeout(function () {
          var msg = ov.querySelector('.pen-msg');
          if (golo) { msg.textContent = 'GOLO! ⚽'; msg.className = 'pen-msg golo'; E.som.fanfarra(); E.confetis(120); E.falar('Golo!'); }
          else { msg.textContent = 'Defesa! 🧤'; msg.className = 'pen-msg defesa'; E.som.errado(); E.falar('Grande defesa! No próximo vais escolher outro canto?'); }
          ov.querySelector('.pen-placar').innerHTML = 'Golos: <b>' + ronda.golos + '</b> em ' + ronda.remates;
          setTimeout(function () { if (ov.parentNode) ov.parentNode.removeChild(ov); depois(); }, golo ? 1500 : 2100);
        }, 650);
      });
    });
  }

  /* ---------------- Ligações ao jogo ---------------- */
  window.MUNDO = {
    preparar: preparar,
    mostrarIlha: mostrarIlha,
    painelMissao: painelMissao,
    tirarRevisao: tirarRevisao,
    penalti: penalti,
    // chamado em cada desafio resolvido
    acertou: function (p, ano, ronda, a) {
      preparar(p);
      var ganhou = 1 + (a.erros > 0 ? 1 : 0);
      p.conchas += ganhou; ronda.conchas = (ronda.conchas || 0) + ganhou;
      evento(p, ano, 'desafios');
      if (a.erros > 0) evento(p, ano, 'insistir');
      if (ronda.disc === 'rever') revisaoFeita(p, ronda, a.erros);
      else if (a.erros > 0 && a.t.tipo !== 'ditado') guardarErro(p, ano, a.disc, a.t);
      else if (a.erros > 0) guardarErro(p, ano, a.disc, { tipo: 'ditado', instr: a.t.instr, texto: a.t.texto, frase: null, falarPergunta: a.t.falarPergunta });
    },
    // chamado no fim da ronda: devolve o HTML a mostrar
    fimRonda: function (p, ano, ronda) {
      preparar(p);
      p.conchas += 3; ronda.conchas = (ronda.conchas || 0) + 3;
      var d = p.dias, h = hoje();
      if (d.ultimo !== h) { d.seguidos = d.ultimo === ontem() ? d.seguidos + 1 : 1; d.ultimo = h; }
      var m = missaoDe(p, ano), antes = missaoCompleta(m);
      evento(p, ano, 'ronda_' + ronda.disc);
      var ult = window.ANOS[ano].disc[window.ANOS[ano].disc.length - 1];
      if (ronda.disc === ult) evento(p, ano, 'ronda_3');
      var extra = '';
      if (!m.feita && missaoCompleta(m)) { m.feita = true; p.conchas += 10; ronda.conchas += 10; extra = '<div class="fim-missao">🎁 Cumpriste a missão de hoje! +10 🐚</div>'; }
      var html = '<div class="fim-conchas">+' + ronda.conchas + ' 🐚 para a tua ilha <small>(tens ' + p.conchas + ')</small></div>' + extra;
      if (ronda.remates) html = '<div class="fim-golos">⚽ Marcaste ' + ronda.golos + (ronda.golos === 1 ? ' golo' : ' golos') + ' em ' + ronda.remates + ' penáltis!</div>' + html;
      if (ronda.disc === 'rever') html = '<div class="fim-golos">🔁 ' + (ronda.dominados ? (ronda.dominados === 1 ? 'Um desafio que custava já está dominado!' : ronda.dominados + ' desafios que custavam já estão dominados!') : 'Estás a treinar o que custa. É assim que se aprende!') + '</div>' + html;
      return html;
    },
    quantosRever: function (p) { preparar(p); return p.rever.length; }
  };
})();
