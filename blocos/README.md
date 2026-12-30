# Planeta Bloco

Mundo 3D de blocos, original, para jogar por toque no tablet. Site estático, sem build; o three.js r128 vem incluído (`three.min.js`).

- `nucleo.js`: gravação (localStorage `planeta_bloco_v1`), som, gráficos, física, câmara, comandos
- `boneco.js`: boneco e catálogo do guarda-roupa (`B.CAT`: uma linha = um artigo novo)
- `mundos.js`: praça, Torre das Nuvens (`B.NIVEIS`: um nível é uma lista de secções), Arena dos Golos, Chão Fugidio
- `mundos2.js`: Fábrica de Bolas (`B.LOJA`: uma linha = uma peça à venda) e Ilha dos Sustos (`SUS`)
- `online.js`: jogar com colegas (PeerJS, `peerjs.min.js` incluído): sala privada com código, até 6, sem chat; quem abre a sala reencaminha as mensagens e tudo o que chega é validado. Teste local: `?peer=host:porta`
  - Administrador: `ADM` tem a chave pública e a chave privada cifrada com o código do administrador (o código nunca vai para o repositório). A sala assina um desafio e os colegas só aceitam prémios (`pod`) se a assinatura for válida. Cargos em `CARGO`, motivos em `MOT`.
- `construir.js`: A Minha Ilha (`BL`: blocos novos só no fim da lista, para não estragar ilhas gravadas)
- `jogo.js`: ciclo principal, menus, medalhas

Abrir um mundo diretamente: `?mundo=torre&n=1`, `?mundo=arena`, `?mundo=chao`, `?mundo=ilha`.
Regra do feedback: elogiar esforço, estratégia e persistência, nunca resultado ou talento.

Crescer sem fim: na fábrica, `INF` (motor, andar, terreno, ilha) depois da taça; a ilha dos sustos sobe de nível com `B.nivelIlha()`.
