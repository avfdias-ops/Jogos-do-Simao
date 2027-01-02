/* Ilha do Saber: Ditado. O jogo diz uma palavra ou frase e a criança escreve-a sozinha
   num teclado próprio (sem correção automática nem sugestões do iPad).
   Por ano: nível 1 = palavras simples, 2 = palavras mais difíceis ou frases curtas, 3 = frases.
   Para juntar palavras basta acrescentar às listas abaixo. */
(function () {
  var G = window.GERADORES, E = window.E;
  var D = {
    1: [
      ['gato', 'pato', 'sapo', 'bola', 'casa', 'lua', 'uva', 'mala', 'mesa', 'dado', 'rato', 'vaca', 'sopa', 'mota', 'foca', 'faca', 'lata', 'dedo', 'pipa', 'fada', 'nabo', 'ovo', 'pena', 'rede', 'tudo', 'lobo', 'bebe', 'mapa', 'tapete', 'boneca'],
      ['cavalo', 'sapato', 'janela', 'menino', 'banana', 'galinha', 'coelho', 'chave', 'maçã', 'cão', 'pão', 'mãe', 'pai', 'leite', 'peixe', 'livro', 'flor', 'sol', 'mar', 'bebé', 'avó', 'café', 'escola', 'Laura', 'palhaço', 'chapéu', 'lápis', 'irmão', 'abelha', 'ninho'],
      ['O gato bebe leite.', 'A bola é azul.', 'O pato nada.', 'Eu vi a lua.', 'A vaca come erva.', 'O pai lê um livro.', 'A Laura tem uma boneca.', 'O sapo salta.',
        'Eu gosto de sopa.', 'A mãe faz um bolo.', 'O cão come pão.', 'A avó dá um beijo.', 'O sol é amarelo.', 'A fada tem uma varinha.', 'O menino vai à escola.', 'Eu tenho um lápis.']
    ],
    2: [
      ['cavalo', 'galinha', 'coelho', 'chave', 'maçã', 'chuva', 'girafa', 'cereja', 'telefone', 'árvore', 'estrela', 'borboleta', 'guitarra', 'quarto', 'carro', 'passarinho', 'queijo', 'chocolate', 'folha', 'janela', 'joelho', 'açúcar', 'cozinha', 'laranja'],
      ['O gato bebe leite.', 'A bola é azul.', 'Eu vi a lua.', 'A vaca come erva.', 'O pai lê um livro.', 'A mãe faz um bolo.', 'O cão come pão.', 'A avó dá um beijo.', 'O sol é amarelo.', 'O menino vai à escola.', 'A chuva cai no telhado.', 'O coelho come cenouras.'],
      ['O comboio passa pela ponte.', 'As crianças brincam no recreio.', 'A girafa tem o pescoço comprido.', 'Hoje está muito frio.', 'O Simão marcou um golo.', 'A borboleta pousou na flor.',
        'O passarinho canta na árvore.', 'A Laura pinta um arco-íris.', 'Eu gosto de comer cerejas.', 'O queijo está na mesa.', 'A estrela brilha no céu.', 'O carro é vermelho e azul.']
    ],
    3: [
      ['hospital', 'homem', 'cinco', 'caixa', 'guerra', 'assim', 'massa', 'exame', 'sorriso', 'girassol', 'xadrez', 'hora', 'ninguém', 'também', 'gelado', 'jogo', 'guarda-chuva', 'próximo', 'sábado', 'açúcar'],
      ['O Henrique ganhou o jogo.', 'A caixa tem cinco lápis.', 'Ninguém viu o gelado.', 'O girassol segue o sol.', 'Ao sábado vou à praia.', 'O homem abriu o guarda-chuva.', 'Também gosto de xadrez.', 'A hora do lanche chegou.'],
      ['No outono, as folhas caem das árvores.', 'O avô contou uma história engraçada.', 'Amanhã vamos visitar o jardim zoológico.', 'A professora escreveu no quadro.', 'O rio corre até ao mar.', 'Os meus amigos chegaram cedo.']
    ],
    4: [
      ['excelente', 'exercício', 'açúcar', 'pássaro', 'próximo', 'chávena', 'hábito', 'herói', 'ninguém', 'também', 'tecnologia', 'baixinho', 'enxame', 'sessenta', 'cansaço', 'oceano', 'Portugal', 'guitarra', 'agradável', 'paciência'],
      ['O herói salvou a cidade.', 'Fiz o exercício sozinho.', 'O enxame de abelhas voou.', 'A chávena tem chá quente.', 'Portugal fica na Europa.', 'O pássaro voou para o ninho.', 'Ninguém faltou à aula.', 'Tens muita paciência.'],
      ['Durante as férias, visitámos o castelo de Guimarães.', 'O oceano Atlântico banha a costa portuguesa.', 'A minha equipa ganhou o torneio de futebol.', 'Depois do jantar, lemos um livro de aventuras.', 'As andorinhas voltam na primavera.', 'O Simão treinou com muita vontade.']
    ],
    5: [
      ['exceção', 'ação', 'ótimo', 'atual', 'acessível', 'extraordinário', 'consciência', 'hesitar', 'excursão', 'possível', 'necessário', 'Atlântico', 'democracia', 'fotossíntese', 'hipótese', 'magnífico', 'experiência', 'rapidez', 'compreensão', 'heróis'],
      ['A excursão foi extraordinária.', 'É necessário estudar todos os dias.', 'A fotossíntese acontece nas folhas.', 'Não hesites em pedir ajuda.', 'Tive uma ótima experiência.', 'Os heróis também têm medo.'],
      ['D. Afonso Henriques foi o primeiro rei de Portugal.', 'A água, ao ferver, passa ao estado gasoso.', 'Os Descobrimentos levaram os portugueses a novos continentes.', 'Na conclusão do trabalho, resumimos as ideias principais.', 'Apesar da chuva, o jogo continuou até ao fim.']
    ]
  };
  D[6] = D[5];
  var recentes = [];
  function escolherTexto(lista) {
    var opcoes = lista.filter(function (x) { return recentes.indexOf(x) < 0; });
    var t = E.escolher(opcoes.length ? opcoes : lista);
    recentes.push(t); if (recentes.length > 12) recentes.shift();
    return t;
  }
  function ditado(ano) {
    return function (n) {
      var lista = D[ano] && D[ano][(n || 1) - 1]; if (!lista) return null;
      var texto = escolherTexto(lista), frase = texto.indexOf(' ') > 0;
      return {
        tipo: 'ditado', instr: frase ? 'Ouve a frase e escreve-a.' : 'Ouve a palavra e escreve-a.',
        texto: texto, frase: null, falarPergunta: (frase ? 'Escreve a frase: ' : 'Escreve a palavra: ') + texto
      };
    };
  }
  window.DISC.ditado = { nome: 'Ditado', ic: '✏️', cor: '#e8590c' };
  Object.keys(window.ANOS).forEach(function (a) {
    if (!G[a]) return;
    G[a].ditado = [ditado(a)];
    var disc = window.ANOS[a].disc, i = disc.indexOf('port');
    if (disc.indexOf('ditado') < 0) disc.splice(i + 1, 0, 'ditado');
    if (a <= 2) G[a].port.push(ditado(a)); // também aparece de vez em quando no Português
  });
  window.DITADO = D;
})();
