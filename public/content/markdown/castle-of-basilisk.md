Você é um ladrão num castelo onde o rei morreu há cem anos e a criatura que esvaziou o lugar ainda ronda: um basilisco cego, gigante e paciente. Sem itens, sem vida, sem cura: **um olhar mata e um toque mata** — a única defesa é se esconder. Oito andares separam você da coroa do rei morto, dormindo no fundo do acervo, e a fuga é pelo portão do térreo, trinta metros acima. Um *roguelike* de horror em *ASCII* anos oitenta, que roda inteiro no navegador.

### Limites que viram forças

As escolhas técnicas seguem a lógica de limites que viram forças. *Rust* compilado direto para *WebAssembly*, zero crates, zero alocação: a *ABI* é crua, as estruturas vivem em endereços fixos e o *glue* de *JavaScript* cria as *views* uma vez, para sempre. Todo o estado cabe na memória linear do binário, que tem menos de 60 KB. O som é 100% sintetizado em *WebAudio*, zero *samples* — cada andar tem trilha ambiente própria, e o mundo inteiro emudece quando ela entra em caça. O filtro de monitor de tubo é *CSS* puro. Nada de servidor, nada de rede: o jogo roda inteiro no navegador, num *tick* fixo de 140 ms. Cada limitação era uma decisão de design — e o `ARCHITECTURE.md` registra o porquê de todas.

![A tela de título do Castle of Basilisk: a logo em fonte DENTE com os olhos vermelhos](/portfolio/content/image/castle-of-basilisk-titulo.png)

*A tela de título: a fonte DENTE, com a fileira de cima pendendo da gengiva e a de baixo erguendo do chão*

### O medo nunca mata

O primeiro sistema grande de *gameplay* foi o medo. Exposição à criatura sobe rápido e desce devagar, e o topo da barra traz as alucinações: fantasmas, um falso basilisco, uma coroa-fantasma — todas vivem só no *render*, elas não existem no mundo, existem na sua cabeça. E aqui veio a decisão que define o jogo: o 100 é o *COLAPSO*, o teatro máximo com o mundo tremendo e a vinheta fechando, e você joga vivo. De quebra, um freio no limiar: perto da loucura o susto rende menos, porque o medo precisa dar tempo de ver o mundo quebrar e de quebrar a linha de visão a tempo.

### Oito andares, oito temperamentos

A geração procedural é por temperamento, e cada tema tem a própria fase de construção. O térreo nasce palácio: grandes salões colunados e cômodos pendurados na parede de um salão. As masmorras vestem ala de celas, três galerias empilhadas com destes sorteados porta a porta: trancada, aberta, meia ou lacrada. O esgoto é a rede imperial: rios verticais de teto a fundo, desabamentos e uma caverna seca garantida cortando o leito. E a Bocarra, no fundo de tudo, é a casa da casa: câmaras irregulares e o acervo de ossos e corpos crescendo em gradiente rumo à coroa. Regenerar um andar é determinístico — o mesmo seed reproduz o mesmo mapa — e cada mudança de geração passa pela bancada do bot que joga sozinho, com o número no *commit*.

![O térreo do jogo em ASCII: cômodos, pilares e o jogador em um salão, com o HUD e a dica na barra inferior](/portfolio/content/image/castle-of-basilisk-terreo.png)

*O térreo, RUINAS DO CASTELO: cômodos pendurados nos salões, pilares e a dica de sempre na barra*

### Até o processo tem commits

O jogo é laboratório de processos: *branch* tipada por domínio, *gate* de testes antes de cada *commit*, *pull request* com o quê/porquê/como testar/números, *review* automático rodando sobre o diff — e a regra que resume o ano: **o merge é sempre decisão do dono**. O `LORE.md` guarda o canon que a tela nunca conta, com lacunas abertas de propósito, e as mensagens de *commit* contam o que mudou e por quê: o histórico do repositório virou um *devlog* por si só. Em cerca de duas semanas, o castelo foi de *proof of concept* a oito andares com trilha sintetizada, sistema de medo e canon escondido — mais de 130 *commits* e 25 *pull requests*, tudo em público.

A história completa do processo está no devlog:

 - [Construindo o Castle of Basilisk: o processo até agora](/portfolio/#/blog/construindo-o-castle-of-basilisk-o-processo-ate-agora)

### Links úteis

 - [Castle of Basilisk — jogue no navegador](https://victorhugobatista.github.io/castle-of-basilisk/)
 - [Repositório do jogo](https://github.com/VictorHugoBatista/castle-of-basilisk)
 - [ARCHITECTURE.md — o porquê de cada decisão](https://github.com/VictorHugoBatista/castle-of-basilisk/blob/master/ARCHITECTURE.md)

Obrigado e até mais o/
