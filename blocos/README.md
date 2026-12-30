# Planeta Bloco

Mundo 3D de blocos, original, para jogar por toque no tablet. Site estático, sem build; o three.js r128 vem incluído (`three.min.js`).

- `nucleo.js`: gravação (localStorage `planeta_bloco_v1`), som, gráficos, física, câmara, comandos
- `boneco.js`: boneco e catálogo do guarda-roupa (`B.CAT`: uma linha = um artigo novo)
- `mundos.js`: praça, Torre das Nuvens (`B.NIVEIS`: um nível é uma lista de secções), Arena dos Golos, Chão Fugidio
- `mundos2.js`: Fábrica de Bolas (`B.LOJA`: uma linha = uma peça à venda) e Ilha dos Sustos (`SUS`)
- `online.js`: jogar com um amigo (PeerJS, `peerjs.min.js` incluído): sala privada com código, sem chat; mensagens recebidas são sempre validadas. Teste local: `?peer=host:porta`
- `construir.js`: A Minha Ilha (`BL`: blocos novos só no fim da lista, para não estragar ilhas gravadas)
- `jogo.js`: ciclo principal, menus, medalhas

Abrir um mundo diretamente: `?mundo=torre&n=1`, `?mundo=arena`, `?mundo=chao`, `?mundo=ilha`.
Regra do feedback: elogiar esforço, estratégia e persistência, nunca resultado ou talento.
