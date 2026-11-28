O **Light SDD Workflow** é um estudo aberto, leve e agnóstico — de linguagem, de framework e de ferramenta — para construir software com assistência de LLM sem perder o controle: humanos ficam com as decisões críticas de lógica de negócio e arquitetura, agentes aceleram a execução. Menos cerimônia que os frameworks pesados (SAFe, Disciplined Agile), sem abrir mão de *quality gates* rigorosos. É a metodologia que condensa o meu ano de agentes de IA — literalmente o primeiro projeto, transposto para texto.

![A capa do Light SDD Workflow](/portfolio/content/image/light-sdd-workflow.png)

*A capa do estudo, do README do repositório*

### Duas fases: spec em cima, execução embaixo

A fase de SPEC (upstream) parte das suas especificações e termina com épicos e stories prontos para rodar: escreve-se o `SPEC.md` (regras de negócio, arquitetura, *quality gates*), gera-se dele o `PRD.md` e, por fim, o `PRD.json` — o formato de execução, que precisa refletir o PRD sem deixar nada cair no caminho. A fase de desenvolvimento (downstream) executa as stories com um orquestrador de loop autônomo — o `ralph-tui` no texto original — seguindo o princípio do ralph loop: rodar pequeno, testar na hora, consertar com o contexto fresco e só então seguir, com *quality gates* automatizados e review humano entre uma story e outra.

### Duas estratégias para dois contextos

O estudo propõe dois padrões de execução e critérios para escolher entre eles. O **AllIn** escreve a especificação de todos os épicos antes de desenvolver — para projetos novos (greenfield), com requisitos claros e estabilidade de time: o risco administrado é a corretude arquitetural. O **AgileSDD** escreve a spec de um épico por vez, desenvolve, entrega e aprende com o código antes do próximo — para sistemas existentes (brownfield), onde os requisitos escondidos só aparecem na execução. E combinações híbridas são bem-vindas: AllIn para a fundação arquitetural, AgileSDD para o resto.

### Agnóstico de propósito

O cenário de IA muda mais rápido que qualquer ferramenta. O texto cita o `ralph-tui` como orquestrador recomendado, mas qualquer agente comparável serve; os LLMs das fases de spec, review e PRD podem ser trocados a qualquer momento — a metodologia fica quando o modelo muda. Escrito em abril de 2026, entre um projeto e outro, ele é o registro do que funcionou de verdade antes de virar texto.

### Links úteis

 - [Repositório do estudo](https://github.com/VictorHugoBatista/light-sdd-workflow)
 - [Como comecei a construir agentes de IA — a origem da metodologia](/portfolio/#/blog/como-comecei-a-construir-agentes-de-ia)
 - [Anatomia de um agente de IA — a evolução do processo](/portfolio/#/blog/anatomia-de-um-agente-de-ia)

Obrigado e até mais o/
