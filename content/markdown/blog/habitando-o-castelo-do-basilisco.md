No [post anterior](/portfolio/#/blog/construindo-o-castle-of-basilisk-o-processo-ate-agora) eu fechei com um PS prometendo um segundo *devlog* quando o castelo fechasse. Ele fechou. Hoje o pacote 1.0.0 do [Castle of Basilisk](https://github.com/VictorHugoBatista/castle-of-basilisk) entrou na `master` pelo [PR #79](https://github.com/VictorHugoBatista/castle-of-basilisk/pull/79): 145 *commits* e 35 *pull requests* internos acumulados na *branch* `feature/extracao-saqueadores-vida`, 62 arquivos e 14.310 linhas adicionadas contra 911 removidas. Foram nove fases e mais alguns ajustes de fechamento, e o castelo que antes era só um ladrão fugindo de um basilisco agora é uma casa habitada. Aperte os cintos para mais uma viagem pelo ciberespaço, porque dessa vez o castelo tem gente morando lá dentro.

![A tela de título do Castle of Basilisk 1.0.0, com a versão v1.0.0 no rodapé e o CODICE no menu](/portfolio/content/image/castle-of-basilisk-1-0-0-titulo.png)

*Tela de título: a versão 1.0.0 no rodapé e o CODICE no menu*

### O castelo ganhou gente

O jogo sempre foi sobre se esconder: um olhar mata, um toque mata. Nada disso mudou para ela. O que a versão 1.0.0 acrescenta são regras para o resto do castelo, e cada grupo novo tem ofício e barulho próprio.

São quatro grupos. A Cova (`c`) vive nos andares 2 e 3, enterra os seus e ignora quem está de mãos vazias, mas vira caçadora quando vê sacola cheia. A Guarda Afogada (`g`) patrulha os canais dos andares 4 e 5, com a dupla no fundo e um guarda no primeiro, sabre de alcance 2 e couraça, e trata todo forasteiro como ladrão. Os Devotos (`d`) peregrinam em procissão dos andares 6 ao 8 com sino e oferenda; não caçam nem saqueiam. Os Beira-rio (`r`) circulam do térreo ao fundo e leem a sua sacola: de mãos vazias são colegas de fortuna; carregado, viram caçadores.

Contra eles o ladrão ganhou vida 4 e um golpe com tecla (`J` ou `Z`). Mãos, estilete, pá, foice, sabre e clava têm dano, alcance, recarga e ruído próprios. O detalhe que segura o jogo é que esse HP vale só contra humanos: o olhar e o toque dela continuam matando com a vida cheia. Todo golpe faz ruído, inclusive errar. O estilete pelas costas mata de uma vez e faz barulho de passo, o que transforma a briga numa escolha bem específica: dá para vencer uma luta, mas o barulho dela já chama a dona da casa. De frente, o que decide é o aço na mão e a armadura no corpo. A túnica dos Devotos é o único disfarce, e quebra para sempre na *run* se você tocar na fé.

![A masmorra com o jogador de clava e couraça entre um Cova e um Beira-rio, e o HUD com as réguas e os contadores de moeda](/portfolio/content/image/castle-of-basilisk-saqueadores.png)

*A casa habitada em cena: a Cova e o Beira-rio no corredor da masmorra, com a placa do HUD aberta por arma, armadura e moedas*

### Entrar e sair vivo já vale

O portão `<` do térreo deixou de ser só a saída da vitória. Se você chegar nele com qualquer saque na sacola, uma rara lida na *run* ou uma peça de arma ou armadura que não seja o próprio do ladrão, o jogo encerra em extração parcial: `VOCE SAIU VIVO.` A vitória continua sendo só a coroa, mas agora entrar e voltar com vida é um desfecho próprio.

O saque comum é um `¢` por tema: moeda velha no térreo, insígnia de cela na masmorra, cunha de chumbo nos canais e botão de osso na Bocarra. Nascem de 3 a 7 por andar, mais conforme a profundidade. A sacola tem contador separado para cada tipo, teto físico de 16 e rótulos nas réguas do HUD; cada duas relíquias carregadas aumentam em 1 o raio do seu passo, até +2. Sair carregado é sair barulhento. O pegar só falha no teto, e aí o `¢` fica no chão esperando você decidir o que deixar para trás.

O que você extrai vai para a **estante**. Na descida seguinte, a tela de *loadout* deixa escolher arma, pele e carga; a estante guarda cada relíquia com o andar de origem, e a carga emprestada é limitada a 4. Morrer queima tudo o que estava em cima: sacola, arma e armadura, inclusive o que saiu da estante. Extrair com vida devolve tudo ao lugar. O jogo não tem moeda, de propósito: o valor do saque é a memória. O que você extraiu vira estante e códice; o que você leva na próxima descida é decisão sua.

![A tela da estante com arma, pele e carga selecionadas, a linha de lore de cada peça e o saque por andar de origem](/portfolio/content/image/castle-of-basilisk-estante.png)

*A ESTANTE: a clava dos Beira-rio e a couraça afogada escolhidas, quatro relíquias de carga e o saque guardado por andar de origem*

Teve até um bug de dono no meio do caminho. O poço único de 4 relíquias travava o pegar depois da primeira; virou contador por tipo e teto de 16. A derivação dos quadros do HUD também saiu do JS e foi para o Rust (`pfb_hud_boxes`): regra de jogo não se re-deriva no *glue*, e ao JS fica a persistência no `localStorage`.

### O alvo é o som mais alto do andar

A regra que mais mudou o jogo foi a da caça. Ela não caça só você. O alvo é o dono do som mais alto do andar, seja quem for. Passo vira farejada; briga, grito e baque viram caça apontada para quem fez o barulho. Ela só troca de alvo se o novo ruído for claramente maior, com histerese de +3, e desiste depois de um tempo sem som novo.

Isso muda tudo quando os grupos brigam entre si, porque a briga deles é a sua janela. A Guarda forma e encara; a Cova some na sombra e espera; os Beira-rio fogem gritando, e o grito é o som mais alto do castelo, então eles se entregam um a um. Os Devotos ajoelham e morrem calados. Quando ela alcança a procissão inteira, o rastro de corpos `¶` com sinos mudos diz o que eles acreditavam sem uma linha de diálogo. A cena mais silenciosa do jogo ganhou som próprio: um fôlego longo e um tom baixo que resolve, o oposto do susto quando ela te vê.

A casa inteira virou informação sonora. O sino dos Devotos só toca quando a fé é tocada, e a procissão responde; a Cova anda calada; a Guarda tem a passada de couraça; os Beira-rio têm o grito. Os eventos de áudio novos cobrem o golpe, a armadura cedendo, o baque do corpo, o exame da rara, a página virada e o ping do ferro. O som continua sendo a linguagem do jogo, e agora tem mais gente falando nele.

### A fuga precisa ter volta

A Bocarra nasceu como árvore de túneis de um tile com câmaras-beco. Contra uma criatura que te caça pelo som, beco sem saída é sentença. O fechamento da linha refez a geração: túneis de 2 tiles, toda folha ganha uma segunda boca e um ou dois atalhos de desvio. Em 120 mapas, o número mínimo de passagens entre entrada e saída subiu de 1 para 2 a 4, os pontos de estrangulamento caíram de 79 para 3 e o chão andável foi de 816 para 1.100 tiles. Agora dá para dar a volta nela, sumir, voltar. A fuga ganhou volta.

### A história também virou saque

A relíquia rara `*` nasce de uma a duas vezes por *run*, em andares sorteados pela semente. Pisar nela abre um exame de três a quatro páginas na linha da voz, uma de cada vez, sem pausar o relógio: o mundo continua andando enquanto você lê, e ler no fundo da Bocarra é o gênero puro. A rara não ocupa espaço na sacola. Ela paga em memória: o texto entra no **códice**, que vive no `localStorage` do navegador e sobrevive à morte e à *run* perdida. Uma rara lida na *run* já basta para abrir o portão do térreo.

O códice tem 23 textos possíveis e já nasce com dois que o ladrão sabe de nascença: o estilete e as roupas. No CODICE, `+` marca o que é próprio dele, `*` marca a peça que está na estante agora, e a história sem marca é só história: a clava que você leu numa *run* morta continua no códice, mas não vira arma selecionável. A primeira pega de uma arma ou armadura dropada abre duas páginas de texto próprio; depois disso, o glifo da peça equipada fica na placa do HUD. O nome em jogo é o glifo, o texto é do códice.

![A tela do CODICE com duas colunas de textos, o texto selecionado na parte de baixo e os marcadores de próprio e de estante](/portfolio/content/image/castle-of-basilisk-codice.png)

*O CODICE: a lista do que foi lido, o texto da moeda velha selecionado e os marcadores de próprio e de peça na estante*

E tem os objetos da queda: cinco `?`, de um a dois por *run*, nos andares 1 ao 5. São a taça do brinde, a lista do servo, a folha do tratado, a coroa de festa e o prego de quilha. Não entram na sacola e não pagam a saída. A lista do servo é o objeto que o servo deixou cair, com os lugares do banquete, o rei que mudou os lugares e a saída marcada quando a água parou; a última página é a lenda de que a coroa ainda está no castelo. A mesma lenda que põe o ladrão na pedra.

O pacote leva ainda o material de *worldbuilding* que sustenta isso. O `QUEDA.md` conta a queda do reino em duas vozes, a do homem que a corte chamava de rei e a do servo que organizou o banquete e saiu com vida; é dessa segunda voz que nasce a lenda da coroa. O `alem-mar/` guarda a proposta de origem do reino, e A QUEDA ganhou versão imprimível em HTML e PDF de nove páginas. Nada disso aparece inteiro no jogo, e é assim que deve ser: o canon existe para a tela poder mentir melhor. As lacunas continuam abertas de propósito.

### O custo de acertar

O processo foi o mesmo de sempre, só que maior. Cada uma das nove fases entrou com cenário novo no `smoke`, e as mudanças de balanceamento levaram o número da bancada no *commit*. O `smoke` ganhou 3.695 linhas e a bancada do medo passou a rodar cinco cenários: normal, extrator, caçado, briga e exame. Nasceram também as bancadas de vitória por *loadout*, da rampa por fase e do duelo.

Os números finais são honestos. O bot que tenta a coroa continua com 0 vitórias em 40 jogos; morre 32 vezes (19 pelo olhar, 6 pelo toque, 7 pelo aço) e trava em 8. O extrator que só quer sair vivo extrai em 17 de 40, com 14 mortes. Na bancada da briga, em que o bot só assiste os grupos se pegando, ela escolhe o brigão em 22 de 40 jogos, chega em 18, e o pico mediano de medo de quem assiste é 94. O jogo cobra até de quem só está olhando.

A rampa progressiva também virou bancada: 160 sementes medem a travessia de ida por tema e a volta com a coroa. A ida do bot cai de 74% no castelo a 65% na masmorra, 47% nos canais e 44% na Bocarra; a volta da Bocarra, o trecho mais mortal, fica em 36%. O ajuste para chegar nesses números foi concreto: olhar 3 no castelo, 4 ou 5 Cova por andar na masmorra, a Guarda dividida nos canais (dupla só no fundo) e nenhum atalho no andar da coroa.

A parte que mais gosto é que as revisões pegaram o que nenhuma fase tinha planejado. Os sons da casa nasceram no Rust e não existiam no JS; o *loadout* que saía da estante não queimava na morte; o congelamento da coroa atravessava o andar; a estante vazia nascia colada. Cada correção virou *commit* próprio, com o número do problema e a prova no `smoke`. No meio do caminho a skill `humanizer-pt-br` virou regra da casa e passou pelo texto dos itens, pela abertura e pela queda. Este post também passou por ela antes de chegar aqui.

Tudo isso continua sem crates e sem alocação: item é tile, grupo é array fixo, sacola e estante são contadores e máscaras no estado, e a ABI cresceu no mesmo commit da doc. A versão 1.0.0 aparece no rodapé do título, e o pacote nasceu com skills de *bump* e de *tag* de release que só o dono roda. A cerca continua de pé: agente abre o PR, humano revisa e faz o *merge*.

### O que o castelo aprendeu com gente dentro

No post anterior a lição foi que o jogo perde o propósito se a sensação não foi decidida por alguém. A versão 1.0.0 leva isso para dentro do castelo. Cada grupo mora ali por um motivo, cada arma custa em barulho, cada história lida custa em tempo, cada saque só vale se você conseguir sair vivo. O medo continua sem matar; a morte continua sendo trabalho dela. A novidade é que agora tem outros humanos fazendo barulho no mesmo andar, e o jogo virou uma pergunta sobre o que você aceita carregar e o que aceita deixar para trás.

O castelo já estava cheio desde o começo; agora tem gente para provar. Jogo bom é como sistema bom: cada escolha precisa de uma consequência que alguém decidiu, lembre-se disso!

No mais, fiquem com os links:

 - [Castle of Basilisk — jogue no navegador](https://victorhugobatista.github.io/castle-of-basilisk/)
 - [Repositório do jogo](https://github.com/VictorHugoBatista/castle-of-basilisk)
 - [PR #79 — versão 1.0.0 na master](https://github.com/VictorHugoBatista/castle-of-basilisk/pull/79)
 - [Post anterior — Construindo o Castle of Basilisk: o processo até agora](/portfolio/#/blog/construindo-o-castle-of-basilisk-o-processo-ate-agora)
 - [PRD do jogo grande — as nove fases](https://github.com/VictorHugoBatista/castle-of-basilisk/blob/master/prd-extracao-saqueadores-vida.md)
 - [SAQUEADORES.md — o canon dos grupos](https://github.com/VictorHugoBatista/castle-of-basilisk/blob/master/worldbuilding/SAQUEADORES.md)

Obrigado e até mais o/

--------

PS: O plano ainda guarda dois caminhos da história dentro do jogo, o salão do banquete e a visão da coroa. Quem sabe não rende um próximo *devlog* hein??

PS2: Se você entrar no castelo, procure a procissão dos Devotos e fique quieto. O sino só toca quando a fé é tocada o/
