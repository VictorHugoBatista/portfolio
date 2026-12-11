O **Relatório de atividades** responde uma pergunta chata de toda sexta-feira: o que eu fiz nesta semana? Ele lê o histórico de um repositório, junta o que aconteceu em cada dia e devolve uma frase por dia, no formato de planilha de horas. É um utilitário de linha de comando em Python, sem dependência externa além do `git`. O `gh` e o `claude` são opcionais e só entram quando estão instalados.

```bash
relatorio-de-atividades --bruto --dia ontem
relatorio-de-atividades --esta-semana
relatorio-de-atividades --bruto --desde 2026-11-30 --ate 2026-12-06
```

### De onde vêm os dados

São três fontes, todas filtradas pelo dia local da máquina. O git entra com `git log --all --no-merges` e com o reflog, que pega checkouts, merges e pulls; o mesmo assunto repetido em branches diferentes aparece uma vez só. O GitHub entra pelo `gh`, com PRs abertos e mergeados, issues, comentários, reviews e os eventos do usuário. As sessões do Claude Code entram lendo os arquivos `.jsonl` em `~/.claude/projects`, sem sidechains, sem mensagens de sistema e sem comandos internos. Worktrees fora da pasta do repositório também são encontradas, porque é comum trabalhar nelas.

O resultado da coleta é um bloco de Markdown por dia, com commits, ações no GitHub, pedidos ao Claude e movimentos do git local. Dia sem nada aparece como "sem atividade registrada". Esse é o modo `--bruto`: ele só coleta, e quem escreve é quem chamou o comando.

### A frase final

Sem `--bruto`, a coleta vai para o `claude -p` junto com as instruções e os exemplos de tom da configuração pessoal. O modelo devolve `**DD/MM:** frase` para cada dia com atividade, falando do resultado para o produto ou para o cliente, não de número de issue ou nome de branch.

Depois vem a revisão pelo [humanizer-pt-br](https://github.com/mackswendhell/humanizer-pt-br), que tira os traços de texto gerado por IA. O guia inteiro vai no segundo pedido, com regras que vencem ele: mesmo formato, mesmas datas, nenhum fato novo, nenhuma personalidade inventada. Por fim, o código confere o limite de 30 palavras por linha e pede ao modelo que encurte o que passou, até duas vezes. Se a linha insistir em ficar longa, o texto sai assim mesmo e um aviso vai para o stderr. O limite é por tentativa, não garantido.

São duas chamadas ao modelo no mínimo, e a revisão custa uma delas porque carrega o guia inteiro no prompt, uns 25 KB. `--sem-humanizar` ou `humanizar = false` pulam essa etapa.

### Configuração e privacidade

O arquivo de configuração fica fora do repositório, em `~/.config/relatorio-de-atividades/config.toml`, e guarda o modelo, as instruções completas, os exemplos de frase, o aviso de dia útil vazio e os padrões de pasta de sessão. Os exemplos e o tom pertencem a cada pessoa; o código não traz nome de cliente nem de colega. Saídas reais da coleta também não entram no repositório, só o código e os testes.

Os testes criam um repositório git temporário e pastas de sessão falsas, e não chamam `gh` nem `claude`. São 16 casos cobrindo a coleta e a renderização por dia.

### O que não funciona

A API de eventos do GitHub guarda cerca de 90 dias e 300 eventos, então período mais antigo depende de commits e sessões. O formato dos `.jsonl` é interno do Claude Code e pode mudar sem aviso; o coletor usa só `type`, `timestamp`, `isSidechain`, `isMeta` e `message.content`. Subprocesso que falha volta vazio, o que transforma um `git` quebrado em "sem atividade" em vez de erro. E o limite de palavras depende de o modelo obedecer, porque não existe corte forçado no código.

### Links úteis

 - [Repositório do projeto](https://github.com/VictorHugoBatista/relatorio-de-atividades)
 - [Guia humanizer-pt-br](https://github.com/mackswendhell/humanizer-pt-br)

Obrigado e até mais o/
