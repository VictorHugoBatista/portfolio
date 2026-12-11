Toda planilha de horas tem um trabalho que não aparece nela: lembrar o que você fez. O relatório é a parte fácil. O difícil é reconstituir a semana de cabeça, na sexta, quando o que sobrou da terça é uma vaga lembrança de "resolvi alguma coisa no cadastro". Foi para não fazer mais isso que construí o [relatorio-de-atividades](https://github.com/VictorHugoBatista/relatorio-de-atividades), um comando que varre o histórico do projeto e entrega uma frase por dia do que aconteceu. Aperte os cintos para mais uma viagem pelo ciberespaço!

### O custo que não entra na conta

Timesheet é obrigação de quem trabalha por contrato, e o pior pedaço dela não é o número de horas. É a arqueologia. Quem preenche no fim do dia ainda tem o contexto quente; quem preenche no fim da semana está adivinhando. E adivinhação tem um efeito colateral previsível: o relatório fica genérico. "Ajustes no fluxo de cadastro" não diz nada para quem lê, nem para mim quando preciso lembrar do que aquele mês rendeu.

A ideia do projeto é simples: o registro já existe. Todo commit, todo *pull request*, toda sessão de trabalho com o Claude Code deixam rastro em disco. Em vez de reconstruir de memória, eu peço para o agente buscar. O que eu economizo não é o tempo de digitar a planilha, é a energia mental de lembrar de tudo. E essa energia é o que eu quero gastar decidindo o que importa no dia, não escavando o que já aconteceu.

### A primeira versão tinha um cliente dentro

Não vou fingir que nasceu genérico. A primeira versão existia para resolver a planilha de um contrato específico e carregava esse contrato em cada detalhe: o nome dele nos caminhos, os exemplos de frase na voz daquele relatório, as pastas de sessão escritas na mão. Funcionava bem, porque era feita sob medida.

O problema era exatamente esse. Para usar em outro lugar, alguém teria que copiar tudo e editar as partes certas, sem saber quais eram.

Essa é a armadilha clássica da automação pessoal. A solução funciona, então você para de olhar para ela. Só que ela não é uma ferramenta: é um trecho do seu *setup* que só existe naquele contexto.

### A decisão de tirar o cliente do código

A virada foi separar duas coisas que estavam misturadas: o que é do mecanismo e o que é de quem usa. O código passou a saber coletar e montar a frase; a configuração passou a saber o tom, os exemplos, o modelo e os padrões de pasta. O que sobrou no repositório é genérico de propósito: nenhum nome de cliente, de pessoa ou de projeto, exemplos de frase que pertencem a cada configuração e saídas reais fora do versionamento, porque commit de cliente não vai para repositório público.

A divisão também aparece dentro do código. O `cli.py` é a única parte que conhece o `claude -p`, os argumentos e a ordem das etapas. O `coletor.py` não sabe de modelo nem de configuração: recebe datas, autor e padrões, e devolve markdown. O `config.py` não chama nada externo, só lê o TOML e monta o texto de instrução. Três arquivos, cada um com uma responsabilidade, e a fronteira é justamente o que permite trocar o modelo ou o cliente sem tocar no resto.

O próximo cliente entra como configuração, não como *fork*.

### De onde vêm os fatos

O comando lê três fontes, todas filtradas pelo dia local da máquina.

Do git, entram os commits do autor, sem repetir o mesmo assunto em *branches* diferentes. Mas commit sozinho conta meia história: revisar código, fazer *merge*, puxar o trabalho de outra pessoa não gera commit seu. Por isso o `reflog` também entra, com *checkouts*, *merges* e *pulls*.

Do GitHub, via `gh`, entram *PRs* abertos e mergeados, *issues*, comentários, *reviews*, fechamentos e *pushes* no repositório do projeto. Das sessões do Claude Code, em `~/.claude/projects`, entram os pedidos do usuário, sem *sidechain*, sem mensagem de meta e sem comando interno.

Aqui tem uma armadilha que custou caro para descobrir: a data de modificação do arquivo de sessão mente. Retomar uma sessão antiga muda o `mtime` dela, e o trabalho de hoje aparece como se fosse de duas semanas atrás. O filtro de verdade é o *timestamp* de cada mensagem; o `mtime` só serve para pular arquivos que nem vale abrir. E as *worktrees* fora da pasta do repositório contam do mesmo jeito, porque sessão feita em *branch* separada é trabalho do mesmo dia.

### O texto é a parte fácil

Por padrão, a coleta vai para o `claude -p` e sai como uma linha por dia, no formato `**DD/MM:** frase`. Com `--bruto`, só a coleta é impressa e quem escreve é quem chamou. Esse segundo modo é o que faz a *skill* funcionar: dentro de uma sessão, em vez de abrir um subprocesso sem contexto, o agente coleta bruto e escreve com o que já sabe da conversa. É o caso do pedido "o que eu fiz ontem?", feito ali mesmo, no meio do trabalho.

O limite de trinta palavras por linha é checado em código, não confiado ao modelo. Linhas que começam com `**` e passam do teto viram um pedido de encurtamento, repetido até duas vezes. Se o modelo insistir, o texto sai assim mesmo e um aviso vai para o `stderr`. O código pede, não corta. É a diferença entre um relatório que alguém escreveu e um texto mutilado no meio de uma palavra.

### Tirar o cheiro de IA

Frase curta não garante frase com cara de gente. O modelo entrega "Realização de ajustes robustos na busca de produtos, visando garantir uma experiência mais fluida ao cliente" com o tamanho certo e nenhuma alma. O padrão é reconhecível: vocabulário de chatbot, verbo virando substantivo pomposo, gerúndio em cascata, regra dos três, travessão no meio. Numa planilha de horas, isso chama atenção do jeito errado.

O achado foi a skill [humanizer-pt-br](https://github.com/mackswendhell/humanizer-pt-br), que junta os padrões documentados de texto gerado por IA e ensina a reescrever cada um deles. Adaptei para o comando: o guia vem copiado no pacote, com a licença MIT e o commit de origem anotados. Depois da primeira resposta, as linhas passam por uma revisão com ele, antes da checagem de palavras, que continua valendo para o texto final. `--sem-humanizar` desliga a etapa, e `--guia-humanizer` imprime o guia para quando quem escreve é a sessão, no modo bruto.

A revisão não pode virar reescrita criativa. O guia fala de personalidade, opinião e primeira pessoa, e nada disso cabe numa linha de planilha, então as regras do comando vencem o guia: mantém formato, data e ordem, não acrescenta fato nem opinião, e a frase continua com substantivo ("Ajuste de…", "Correção de…"), nunca com verbo em primeira pessoa. O exemplo que o próprio comando traz:

```
antes:  **09/12:** Realização de ajustes robustos na busca de produtos, visando garantir uma experiência mais fluida ao cliente
depois: **09/12:** Ajuste na busca de produtos para o cliente achar o item pelo nome
```

### Cada um escreve do jeito que o cliente lê

A configuração fica fora do repositório, em `~/.config/relatorio-de-atividades/config.toml`, e todo campo é opcional porque o padrão já mora no código. Ali vão o modelo, as instruções de escrita, os exemplos de tom, o aviso de dia útil vazio, o limite de palavras e os padrões extras de pasta de sessão.

Os exemplos não são enfeite. É com eles que o modelo aprende o tamanho e a voz da frase que a pessoa espera entregar. E é por isso que eles pertencem à configuração pessoal: o mesmo mecanismo serve para uma planilha formal e para um registro mais solto, sem que o repositório saiba de qual dos dois se trata.

### O que ele não faz

O GitHub guarda cerca de noventa dias e trezentos eventos na API de eventos. Para período mais antigo, valem commits e sessões. O formato dos arquivos `.jsonl` do Claude Code é interno e pode mudar sem aviso. Erro de subprocesso é engolido e vira texto vazio, então um `git` ou um `gh` que falhou aparece como "sem atividade", que é o pior tipo de silêncio. O limite de palavras depende de o modelo obedecer, e a revisão pelo humanizer é mais uma chamada ao modelo: custa tempo, e quando ela falha o texto original segue sem aviso.

Os dezesseis testes cobrem a coleta, a renderização e a revisão, com repositório git temporário e pastas de sessão falsas. O caminho do `gh` e o do `claude -p` ficam fora, porque pedem credencial e rede. Não vou mentir que foi só glória: o silêncio do erro foi um dos que mais me pegaram, e a lição foi a mesma de sempre. **O que não falha em voz alta não protege ninguém.**

### O que sobrou

O ganho que eu queria não era automação pela automação. É que pedir passou a custar menos que lembrar. Quando o relatório sai do histórico e não da minha cabeça, sobra atenção para o que a planilha não mostra: decidir o que vale a pena no dia, o que ficou pendente e o que nem deveria ter entrado na semana.

A decisão de deixar o projeto agnóstico foi o que transformou um script em ferramenta. Solução amarrada a um cliente resolve um problema uma vez. Separar o que é mecanismo do que é o jeito daquele contrato é o que permite resolver o próximo sem começar do zero, e sem levar junto o nome que não devia sair do lugar.

O humanizer entrou pelo mesmo princípio, um pouco ao contrário: em vez de escrever do zero o que tira o cheiro de IA, peguei o guia que alguém já tinha escrito e documentado, dei o crédito e ajustei o que não valia para uma linha de planilha. Nem toda peça do quebra-cabeça precisa ser autoral. Só precisa ser encaixada com critério.

No fim, a ferramenta não lembra por mim. Ela só tira o imposto de reconstruir o passado, para que a memória sirva para o que ainda está por decidir, lembre-se disso!

No mais, fiquem com os links:

 - [Repositório do relatorio-de-atividades](https://github.com/VictorHugoBatista/relatorio-de-atividades)
 - [humanizer-pt-br — o guia que tira os traços de texto de IA](https://github.com/mackswendhell/humanizer-pt-br)
 - [Claude Code — a CLI que entra na coleta](https://docs.claude.com/en/docs/claude-code/overview)
 - [GitHub CLI — o `gh` por trás dos PRs, issues e reviews](https://cli.github.com)

Obrigado e até mais o/

--------

PS: o limite de noventa dias da API do GitHub tem um efeito colateral bom. Ele obriga a rodar a coleta com frequência, e relatório feito toda semana nunca vira arqueologia.
