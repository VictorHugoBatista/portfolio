Um simulador didático de um computador von Neumann de 8 bits — a **MOS-6502** — com barramentos, memória primária e secundária, CPU microprogramada, assembler próprio e uma plataforma de exercícios com save/load do progresso. Tudo observável num dashboard no navegador, do hex dump ao sinal de cada barramento. O projeto nasceu da vontade de entender computadores por dentro, inspirado na série [*Como Computadores Funcionam?*](https://www.youtube.com/watch?v=8G80nuEyDN4) do Fabio Akita e no [Exapunks](https://store.steampowered.com/app/554600/EXAPUNKS/), da Zachtronics.

![O boot pelo disco em execução: registradores, memória, barramentos e o terminal com o Ola, MOS-6502!](/portfolio/content/image/low-level-cpu-simulator-boot.png)

*O boot pelo disco em execução: o loader veio do setor 0, o programa do setor 1, e o terminal cumprimenta a máquina*

![O mesmo boot em tema claro](/portfolio/content/image/low-level-cpu-simulator-light.png)

*A mesma execução no tema claro, para quem prefere o fósforo de papel*

### O computador inteiro no navegador

O dashboard traz os painéis do computador inteiro: controles de reset, passo de 1 clock, passo de 1 instrução, run/pause com velocidade ajustável e boot do disco; registradores em hexa e binário; hex dump da memória com regiões coloridas e a célula do último acesso acesa; monitor de barramentos com histórico; terminal de saída; e o listing do programa com o PC apontando a linha corrente — clique numa linha para marcar um breakpoint.

### Assembler próprio, com CLI e no navegador

O assembler monta tanto pela CLI (gerando `.bin` e `.lst`) quanto no próprio navegador: o painel de fonte deixa escrever o programa e montar na hora, com download do `.asm`. A aba de referência traz o de-para completo de opcodes em hexa, gerado da tabela congelada, o mapa de memória, os modos de endereçamento e a explicação de cada exemplo. E a memória secundária é disco de verdade: disco em setores com controlador em `$F000`, terminal em `$E800`, e boot pelo setor 0 — o loader do disco carrega e dispara o programa.

### Plataforma de exercícios

A aba de exercícios é uma plataforma de fixação com quatro trilhas — *Hello World*, *De C para assembly*, *Estruturas de dados* e *Segurança da informação* — somando 25 níveis, do primeiro `LDA`/`ADD`/`STA` até BFS em grafo e um setor de disco que só entra no sistema depois de verificado. Cada nível traz base teórica, enunciado, dicas em três degraus e casos de teste que rodam o programa numa máquina fresca, com valores diferentes nos endereços de entrada; o próximo nível só abre depois que o anterior passa, e cada rodada registra a melhor marca em ciclos. Na trilha *De C para assembly*, cada nível mostra a mesma lógica escrita nas duas linguagens, do `x = x + 1` à função completa com `JSR`/`RTS`. O progresso — níveis concluídos, rascunhos dos programas, dicas reveladas e melhores rodadas — fica salvo no navegador, e a aba de opções salva e carrega esse estado num arquivo `.json`: um *save game* para continuar de onde parou, em outra máquina e em outro navegador. E o rodapé traz a rádio de fundo: estações vaporwave/*retrowave* ao vivo — Underground 80s e Vaporwaves (SomaFM), mais a Nightride FM — tocando fora da máquina simulada: é só ambiente, como a chuva do CRT.

### Núcleo isomórfico

O núcleo do simulador é isomórfico: não usa API de Node, então o mesmo código roda no terminal e no navegador. A CLI empacota discos (`.disk`), roda programas com *trace* de cada transferência de barramento e boota do setor 0; o dashboard, construído com *SolidJS* e *Vite*, mostra o mesmo computador acontecendo diante dos seus olhos.

### Links úteis

 - [Low-level CPU simulator — abra o dashboard](https://victorhugobatista.github.io/low-level-cpu-simulator/)
 - [Emulando uma CPU 8 bits e estudando baixo nível — o post do blog](/portfolio/#/blog/emulando-uma-cpu-8-bits-e-estudando-baixo-nivel)
 - [Repositório](https://github.com/VictorHugoBatista/low-level-cpu-simulator)
 - [PLAN.md — o plano de marcos do projeto](https://github.com/VictorHugoBatista/low-level-cpu-simulator/blob/main/PLAN.md)
 - [docs/ISA.md — a tabela de opcodes congelada](https://github.com/VictorHugoBatista/low-level-cpu-simulator/blob/main/docs/ISA.md)

Obrigado e até mais o/
