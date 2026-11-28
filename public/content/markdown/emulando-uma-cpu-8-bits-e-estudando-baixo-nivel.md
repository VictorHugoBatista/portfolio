O [post anterior](/portfolio/#/blog/construindo-o-castle-of-basilisk-o-processo-ate-agora) deixou o Castle of Basilisk no meio da obra, e antes dele a conversa por aqui era toda de agentes de *IA*. Mas nos bastidores deste ano coube outra aula: eu estava estudando C quando percebi que ainda havia uma grande lacuna de baixo nível a cobrir antes de voltar a uma linguagem como essa. Voltei à base, acompanhando a série [*Como Computadores Funcionam?*](https://www.youtube.com/watch?v=8G80nuEyDN4) do Fabio Akita, que ergue a computação do zero — do transistor ao *assembly*. Por trás da vontade também havia um jogo: [Exapunks](https://store.steampowered.com/app/554600/EXAPUNKS/), da Zachtronics, uma das minhas grandes inspirações — joguei grande parte anos atrás, e programar as *EXAs* dele em *assembly* é o tipo de diversão que a gente não esquece. E como teoria sem exercício evapora, meu caderno de exercícios virou projeto: construí um simulador de um computador von Neumann de 8 bits, **a MOS-6502** — barramentos, memória, disco, *assembler* próprio e cada byte visível no navegador. Aviso desde já: este post não ensina a teoria, que eu ainda estou aprendendo; ele conta a trajetória da construção. Aperte os cintos para mais uma viagem pelo ciberespaço — dessa vez, de barramento em barramento!

### Conhecendo o MOS-6502

O Akita constrói a aula de baixo para cima: transistor, porta lógica, *flip-flop*, registrador, ULA, barramentos, memória e o ciclo de busca e execução — só lá no fim entra o *assembly*. E é no episódio 81 que a estrela aparece: a MOS-6502, a CPU de 8 bits que ele usa para dar corpo à teoria. O chip é lenda pura: saiu da MOS Technology em 1975 custando uma fração do preço dos concorrentes, e foi esse desconto que espalhou a peça pelo mundo — o *Apple II*, o *Commodore 64* e o *NES* da Nintendo rodavam nele ou em variações dele. Oito bits de dados, dezesseis de endereço: 64 KiB de espaço linear, o mundo inteiro que a máquina enxerga.

### A máquina e o ciclo que nunca para

Como uma CPU vira computador? Na máquina de von Neumann, programa e dado moram na mesma memória, e a CPU vive um *loop* sem fim: busca a instrução no endereço apontado pelo `PC`, decodifica o *opcode*, executa, repete. Quem costura as pontas são os barramentos — o de endereços diz *onde*, o de dados carrega *o quê* e o de controle dita o ritmo com sinais como `READ`, `WRITE` e `CLK`. No simulador essa fotografia é literal: cada instrução é uma lista de micro-operações executada uma por *clock* — numa `LDA $2000` são sete passos, do *fetch* do *opcode* até a carga do byte em `A` — e a ULA nem fala com a memória: quem põe e tira operandos dos barramentos é o sequenciador. Até os periféricos entram na mesma foto: terminal em `$E800` e controlador de disco em `$F000` são memória mapeada, onde escrever um byte imprime um caractere ou pede um setor.

### O dever de casa, marco a marco

O `PLAN.md` divide a construção em marcos, e cada marco só fecha com teste passando — nada de "funciona na minha máquina". O M1 foi o núcleo cru: barramentos, RAM e uma CPU de oito instruções, sem interface nenhuma. A primeira prova de vida foi humilde e inesquecível: somar 2+3 em binário escrito à mão e conferir o resultado varrendo o *dump* de memória byte a byte. O M2 veio da consequência óbvia — ninguém aguenta binário na mão por muito tempo: um *assembler* próprio, com *lexer*, *parser*, duas passadas (a primeira mede, a segunda resolve *labels*) e a saída em `.bin` e `.lst`, aquele *listing* de endereço, bytes e fonte do jeito que se depurava *assembly* de verdade. A tabela de opcodes virou contrato congelado no `docs/ISA.md`, para o *assembler* e a CPU nunca divergirem.

O M3 colocou a máquina no navegador: registradores em hexa e binário, *hex dump* com as regiões do mapa de memória coloridas, monitor de barramentos com histórico — a versão clicável do quadro que o Akita desenha no vídeo —, terminal de saída e o *listing* do programa com o `PC` apontando a linha corrente (clique numa linha, marcou um *breakpoint*). Meu modo favorito é o Passo: um *clock* por batida, com a barra de espaço fazendo o papel do relógio da máquina. No modo *Run* o painel muda milhares de vezes por segundo, e foi por isso que a interface é *SolidJS*: a reatividade *fine-grained* atualiza só o signal que mudou, sem pagar *diff* de DOM inteiro a cada piscada. E o núcleo por baixo é isomórfico — nenhuma API de *Node* — então o mesmo computador roda no navegador e no CLI, com `--trace` logando cada transferência de barramento. Ele já está no ar: [abra o dashboard e dê um passo](https://victorhugobatista.github.io/low-level-cpu-simulator/).

O M4 deu memória secundária de verdade: disco em setores de 256 bytes empacotados num `.disk`, acessados por um controlador de quatro registradores em `$F000`. E o *boot* segue o ritual das máquinas reais: ligar o computador não "roda o arquivo" — a CPU lê o vetor de reset em `$FFFC` e desvia. Quem prepara esse vetor é um *bootloader* em *assembly*, gravado no setor 0, que copia o programa do setor 1 para a RAM, escreve o vetor e dispara. Quando essa corrente inteira rodou pela primeira vez, o terminal imprimiu o "Ola, MOS-6502!" em 111 ciclos — um *hello world* que atravessou dois setores de disco, um *bootloader* e algumas centenas de micro-operações para aparecer na tela.

![O boot pelo disco em execução: registradores, memória, barramentos e o terminal com o Ola, MOS-6502!](/portfolio/content/image/low-level-cpu-simulator-boot.png)

*O boot pelo disco em execução: o loader veio do setor 0, o programa do setor 1, e o terminal cumprimenta a máquina*

![O mesmo boot em tema claro](/portfolio/content/image/low-level-cpu-simulator-light.png)

*A mesma execução no tema claro, para quem prefere o fósforo de papel*

O M5 completou a ISA: registradores `X` e `Y`, *stack* na página `0x0100`, funções com `JSR`/`RTS`, modos indexados e as flags de *carry*, *overflow* e sinal. A prova de fechamento foi o `fib.asm`: fib(9) = 34, com função recursiva e *loop* de ponteiro na página zero. O M6 — *trace* mais rico e a documentação de fechamento — segue como próximo marco no plano.

### O dever de casa virou plataforma

Estudar com exercício pede exercício de verdade, e o simulador ganhou uma aba de exercícios que virou o meu dia a dia na máquina. São quatro trilhas — *Hello World*, *De C para assembly*, *Estruturas de dados* e *Segurança da informação* — somando vinte e cinco níveis, do primeiro `LDA`/`ADD`/`STA` até BFS em grafo e um setor de disco que só entra no sistema depois de verificado. Cada nível traz base teórica, enunciado, dicas em três degraus e casos de teste que rodam o programa numa máquina fresca, com valores diferentes nos endereços de entrada; o próximo nível só abre depois que o anterior passa, e cada rodada guarda a marca de melhor desempenho em ciclos.

O meu caderno de exercícios já tem tinta: na trilha *Hello World*, os quatro primeiros níveis estão concluídos — a soma, o par ou ímpar, o maior de dois e a multiplicação por somas repetidas —, com o placar de melhor rodada em ciclos: 48 na soma, 98 na paridade, 65 no maior de dois e 382 na multiplicação, o primeiro *loop* de verdade da trilha. Cada número é a soma das melhores rodadas de cada caso de teste, e é placar de primeira passagem: ainda não sentei para otimizar as soluções. As duas dicas anotadas no maior de dois, registro: abri para testar a funcionalidade, não porque travei — nenhuma dica usada de verdade até aqui. A multiplicação, essa, pediu desvio próprio para fator zero, o caso que resolve em 17 ciclos sem entrar no *loop*. O próximo na fila é a função dobra, com *stack* e `JSR`.

E o *loop* deste post se fecha aí: a trilha que mais tem a ver com a lacuna que me trouxe para cá é a que traduz o C — cada nível mostra a mesma lógica escrita nas duas linguagens, do `x = x + 1` até a função completa com `JSR`/`RTS`. Sigo fazendo e expandindo: a plataforma cresce junto com o estudo, e o rodapé do *dashboard* embute a trilha sonora — rádio vaporwave ao vivo, com a Vaporwaves da SomaFM no dial, tocando fora da máquina simulada: é só ambiente, como a chuva do CRT.

![A aba de exercícios: a trilha Hello World com os níveis travados em sequência, o nível 1 aberto com base teórica, o problema e a verificação por casos de teste](/portfolio/content/image/low-level-cpu-simulator-exercicios.png)

*A aba de exercícios: trilha Hello World com os níveis em sequência, o nível 1 aberto e a verificação que roda os casos numa máquina fresca*

![A trilha De C para assembly: o nível 1 mostra a mesma lógica nas duas linguagens, com o x = x + 1 do C comentado ao lado do enunciado](/portfolio/content/image/low-level-cpu-simulator-exercicios-c.png)

*Na trilha De C para assembly, o nível mostra a mesma lógica nas duas linguagens: o "x = x + 1" do C vira LDA, ADD e STA na máquina*

### O que a máquina ensinou de volta

Construir foi o exercício em si. O vídeo explica o ciclo de busca e execução; o simulador me obrigou a morar nele: cada instrução virou uma lista de micro-operações que declara por qual barramento cada byte passa, e cada componente aprendeu a conhecer só os barramentos — a ULA não sabe que a RAM existe, e o disco não sabe que a CPU existe. A restrição que impede o código de virar um monólito disfarçado de simulador é a mesma lição da arquitetura: no computador, ninguém trabalha sozinho. No fim, teoria se aprende assistindo, mas só assenta quando você constrói a máquina que a exercita — e pode ver cada byte trafegando a cada *clock*, lembre-se disso!

No mais, fiquem com os links:

 - [Low-level CPU simulator — abra o dashboard](https://victorhugobatista.github.io/low-level-cpu-simulator/)
 - [Repositório](https://github.com/VictorHugoBatista/low-level-cpu-simulator)
 - [PLAN.md — o plano de marcos do projeto](https://github.com/VictorHugoBatista/low-level-cpu-simulator/blob/main/PLAN.md)
 - [docs/ISA.md — a tabela de opcodes congelada](https://github.com/VictorHugoBatista/low-level-cpu-simulator/blob/main/docs/ISA.md)
 - [Akitando #80 — o vídeo que começou tudo](https://www.youtube.com/watch?v=8G80nuEyDN4)

Obrigado e até mais o/

--------

PS: A ISA do simulador é própria de propósito — umas 30 instruções em vez dos 151 opcodes do 6502 real —, mas a estrutura de barramentos e micro-operações é a mesma. Quem sabe não rende um capítulo 2 com o chip completo hein??
