Um simulador didático de um computador von Neumann de 8 bits — a **MOS-6502** — com barramentos, memória primária e secundária, CPU microprogramada e assembler próprio. Tudo observável num dashboard no navegador, do hex dump ao sinal de cada barramento. O projeto nasceu da vontade de entender computadores por dentro, inspirado na série [*Como Computadores Funcionam?*](https://www.youtube.com/watch?v=8G80nuEyDN4) do Fabio Akita.

![O boot pelo disco em execução: registradores, memória, barramentos e o terminal com o Ola, MOS-6502!](/portfolio/content/image/low-level-cpu-simulator-boot.png)

*O boot pelo disco em execução: o loader veio do setor 0, o programa do setor 1, e o terminal cumprimenta a máquina*

![O mesmo boot em tema claro](/portfolio/content/image/low-level-cpu-simulator-light.png)

*A mesma execução no tema claro, para quem prefere o fósforo de papel*

### O computador inteiro no navegador

O dashboard traz os painéis do computador inteiro: controles de reset, passo de 1 clock, passo de 1 instrução, run/pause com velocidade ajustável e boot do disco; registradores em hexa e binário; hex dump da memória com regiões coloridas e a célula do último acesso acesa; monitor de barramentos com histórico; terminal de saída; e o listing do programa com o PC apontando a linha corrente — clique numa linha para marcar um breakpoint.

### Assembler próprio, com CLI e no navegador

O assembler monta tanto pela CLI (gerando `.bin` e `.lst`) quanto no próprio navegador: o painel de fonte deixa escrever o programa e montar na hora, com download do `.asm`. A aba de referência traz o de-para completo de opcodes em hexa, gerado da tabela congelada, o mapa de memória, os modos de endereçamento e a explicação de cada exemplo. E a memória secundária é disco de verdade: disco em setores com controlador em `$F000`, terminal em `$E800`, e boot pelo setor 0 — o loader do disco carrega e dispara o programa.

### Núcleo isomórfico

O núcleo do simulador é isomórfico: não usa API de Node, então o mesmo código roda no terminal e no navegador. A CLI empacota discos (`.disk`), roda programas com *trace* de cada transferência de barramento e boota do setor 0; o dashboard, construído com *SolidJS* e *Vite*, mostra o mesmo computador acontecendo diante dos seus olhos.

### Links úteis

 - [Low-level CPU simulator — abra o dashboard](https://victorhugobatista.github.io/low-level-cpu-simulator/)
 - [Emulando uma CPU 8 bits e estudando baixo nível — o post do blog](/portfolio/#/blog/emulando-uma-cpu-8-bits-e-estudando-baixo-nivel)
 - [Repositório](https://github.com/VictorHugoBatista/low-level-cpu-simulator)
 - [PLAN.md — o plano de marcos do projeto](https://github.com/VictorHugoBatista/low-level-cpu-simulator/blob/main/PLAN.md)
 - [docs/ISA.md — a tabela de opcodes congelada](https://github.com/VictorHugoBatista/low-level-cpu-simulator/blob/main/docs/ISA.md)

Obrigado e até mais o/
