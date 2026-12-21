Você é um ladrão num castelo onde o rei morreu há cem anos e a criatura que esvaziou o lugar ainda ronda: um basilisco cego, gigante e paciente. Contra ela, **um olhar mata e um toque mata**, e a única defesa é se esconder. Contra os grupos que moram no castelo agora há arma, armadura e uma vida curta: todo golpe faz ruído, e o barulho chama a dona da casa. Oito andares separam você da coroa do rei morto, dormindo no fundo do acervo, e a fuga é pelo portão do térreo, trinta metros acima. Um *roguelike* de extração e horror em *ASCII* anos oitenta, na versão 1.0.0, que roda inteiro no navegador.

### Limites que viram forças

As escolhas técnicas seguem a lógica de limites que viram forças. *Rust* compilado direto para *WebAssembly*, zero crates, zero alocação: a *ABI* é crua, as estruturas vivem em endereços fixos e o *glue* de *JavaScript* cria as *views* uma vez, para sempre. Todo o estado, agora com saqueadores, saque, estante e códice, cabe na memória linear do binário, que tem cerca de 105 KB. O som é 100% sintetizado em *WebAudio*, zero *samples*, e cada andar tem trilha ambiente própria. O mundo inteiro emudece quando ela entra em caça. O filtro de monitor de tubo é *CSS* puro. Nada de servidor, nada de rede: o jogo roda inteiro no navegador, num *tick* fixo de 140 ms. Cada limitação era uma decisão de design, e o `ARCHITECTURE.md` registra o porquê de todas.

![A tela de título do Castle of Basilisk 1.0.0, com a versão v1.0.0 no rodapé e o CODICE no menu](/portfolio/content/image/castle-of-basilisk-1-0-0-titulo.png)

*A tela de título do 1.0.0: a fonte DENTE, os olhos vermelhos e a versão no rodapé*

### O medo nunca mata

O primeiro sistema grande de *gameplay* foi o medo. Exposição à criatura sobe rápido e desce devagar, e o topo da barra traz as alucinações: fantasmas, um falso basilisco, uma coroa-fantasma. Todas vivem só no *render*. Não existem no mundo, existem na sua cabeça. E aqui veio a decisão que define o jogo: o 100 é o *COLAPSO*, o teatro máximo com o mundo tremendo e a vinheta fechando, e você joga vivo. Um freio no limiar completa a ideia: perto da loucura o susto rende menos, porque o medo precisa dar tempo de ver o mundo quebrar e de quebrar a linha de visão a tempo.

### O castelo ganhou moradores

A versão 1.0.0 abriu a casa. Quatro grupos moram nos andares, cada um com ofício, arma, armadura e barulho próprio: a Cova (`c`) nos andares 2 e 3, que enterra os seus e caça quem carrega sacola cheia; a Guarda Afogada (`g`) nos canais, com dupla no canal fundo e um guarda no primeiro, sabre de alcance 2 e couraça; os Devotos (`d`) em procissão com sino e oferenda; e os Beira-rio (`r`), que leem a sua sacola e gritam quando fogem. O ladrão tem vida 4 e golpe com `J` ou `Z`: mãos, estilete, pá, foice, sabre e clava têm dano, alcance, recarga e ruído próprios. O estilete pelas costas mata de uma vez; de frente, o que decide é o aço na mão e a armadura no corpo. Todo golpe faz ruído, inclusive errar.

O alvo da caça dela é o dono do som mais alto do andar, seja você ou um saqueador. Por isso a briga entre os grupos é a sua janela: enquanto ela persegue o brigão, o caminho é seu. Os Devotos ajoelham e morrem em silêncio; os Beira-rio fogem gritando e se entregam um a um; os Cova somem na sombra; a Guarda forma e enfrenta. A cena mais silenciosa do jogo ganhou som próprio, um fôlego longo e um tom baixo que resolve, o oposto do susto quando ela te vê.

![A masmorra com o jogador de clava e couraça entre um Cova e um Beira-rio, e o HUD com as réguas e os contadores de moeda](/portfolio/content/image/castle-of-basilisk-saqueadores.png)

*A casa habitada em cena: a Cova e o Beira-rio no corredor da masmorra, com o HUD aberto por arma, armadura e moedas*

### Entrar e sair vivo já vale

O portão `<` do térreo deixou de ser só a saída da vitória. Voltar com qualquer saque na sacola, uma relíquia rara lida na *run* ou uma peça que não seja a sua de origem fecha a *run* em extração parcial: `VOCE SAIU VIVO.` A vitória continua sendo só a coroa, mas entrar e sair vivo virou um desfecho próprio. O saque comum (`¢`) tem um tipo por tema, de 3 a 7 por andar, contador próprio no HUD e teto físico de 16; cada duas relíquias carregadas aumentam em 1 o raio do passo, até +2. Sair carregado é sair barulhento.

O que você extrai vai para a **estante**. Na descida seguinte, a tela de *loadout* escolhe arma, pele e carga, e a estante guarda cada relíquia com o andar de origem. Morrer queima tudo o que estava em cima: sacola, arma e armadura, inclusive o que saiu da estante. Extrair com vida devolve tudo ao lugar. O jogo não tem moeda, de propósito: o valor do saque é a memória, e o que você leva na próxima descida é decisão sua.

![A tela da estante com arma, pele e carga selecionadas, a linha de lore de cada peça e o saque por andar de origem](/portfolio/content/image/castle-of-basilisk-estante.png)

*A ESTANTE: a clava dos Beira-rio e a couraça afogada escolhidas, quatro relíquias de carga e o saque guardado por andar de origem*

### A história também vira saque

A relíquia rara (`*`) nasce de uma a duas vezes por *run*, em andares sorteados pela semente, e abre um exame de três a quatro páginas na linha da voz sem pausar o relógio: o mundo continua andando enquanto você lê. Ela não ocupa a sacola e paga em **códice**, que guarda o texto lido no `localStorage` do navegador e sobrevive à morte e à *run* perdida. São 23 textos possíveis, começando pelo estilete e pelas roupas que o ladrão já conhece; a tela marca o que é próprio (`+`), o que está na estante (`*`) e o que é só história.

Cinco objetos da queda (`?`), de um a dois por *run*, também entram no códice. Um deles é a lista do servo, cuja última página é a lenda de que a coroa ainda está no castelo. O material de *worldbuilding* acompanha o jogo no repositório: `QUEDA.md` conta a queda do reino em duas vozes, `alem-mar/` guarda a proposta de origem do reino, e `LORE.md`, `SAQUEADORES.md` e `ITENS.md` fecham o canon. Nada disso aparece inteiro no jogo, e é assim que deve ser.

![A tela do CODICE com duas colunas de textos, o texto selecionado na parte de baixo e os marcadores de próprio e de estante](/portfolio/content/image/castle-of-basilisk-codice.png)

*O CODICE: a lista do que foi lido, o texto da moeda velha selecionado e os marcadores de próprio e de peça na estante*

### Oito andares, oito temperamentos

A geração procedural é por temperamento, e cada tema tem a própria fase de construção. O térreo nasce palácio: grandes salões colunados e cômodos pendurados na parede de um salão. As masmorras vestem ala de celas, três galerias empilhadas com destinos sorteados porta a porta: trancada, aberta, meia ou lacrada. O esgoto é a rede imperial: rios verticais de teto a fundo, desabamentos e uma caverna seca garantida cortando o leito. E a Bocarra, no fundo de tudo, é a casa da casa: câmaras irregulares ligadas por túneis de dois tiles e atalhos de desvio (menos no andar da coroa), para a fuga ter volta, com o acervo de ossos e corpos crescendo em gradiente rumo à coroa. Regenerar um andar é determinístico: o mesmo seed reproduz o mesmo mapa. Cada mudança de geração passa pela bancada do bot que joga sozinho, com o número no *commit*.

### Até o processo tem commits

O jogo é laboratório de processos: *branch* tipada por domínio, *gate* de testes antes de cada *commit*, *pull request* com o quê/porquê/como testar/números, *review* automático rodando sobre o diff, e a regra que resume o ano: **o merge é sempre decisão do dono**. A versão 1.0.0 fechou nove fases de implementação em 145 *commits* e 35 *pull requests* internos, com testes headless (`smoke`) e bancadas de medo, vitória, rampa e duelo. O `LORE.md` guarda o canon que a tela nunca conta, com lacunas abertas de propósito. As mensagens de *commit* contam o que mudou e por quê; o histórico do repositório virou um *devlog* por si só. O castelo saiu de *proof of concept* a oito andares; agora ganhou extração, quatro grupos, estante, códice e versão 1.0.0, tudo em público.

A história completa do processo está nos devlogs:

 - [Habitando o 'castelo do basilisco' — a versão 1.0.0](/portfolio/#/blog/habitando-o-castelo-do-basilisco)
 - [Construindo o Castle of Basilisk: o processo até agora](/portfolio/#/blog/construindo-o-castle-of-basilisk-o-processo-ate-agora)

### Links úteis

 - [Castle of Basilisk — jogue no navegador](https://victorhugobatista.github.io/castle-of-basilisk/)
 - [Repositório do jogo](https://github.com/VictorHugoBatista/castle-of-basilisk)
 - [ARCHITECTURE.md — o porquê de cada decisão](https://github.com/VictorHugoBatista/castle-of-basilisk/blob/master/ARCHITECTURE.md)
 - [ITENS.md — o catálogo do saque](https://github.com/VictorHugoBatista/castle-of-basilisk/blob/master/ITENS.md)

Obrigado e até mais o/
