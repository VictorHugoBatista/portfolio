---
name: novo-post
description: Escreve e publica um novo post no blog do portfólio, no formato e voz dos posts já existentes, com revisão pela skill humanizer-pt-br antes de registrar. Use SEMPRE que o usuário pedir para escrever, criar, rascunhar, revisar ou publicar um post/artigo/texto para o blog do portfólio, ou mencionar "novo post", "post do blog", "artigo para o blog" nesse contexto — mesmo que não cite o formato, o site ou arquivos específicos.
---

# Novo post do blog

Fluxo completo para criar um post no formato do blog (site React + conteúdo markdown em `public/content/markdown/blog/`, listagem em `src/content/blog.js`).

## 1. Levantamento (antes de escrever)

- Entenda o tema e colete os fatos com o usuário e nas fontes que ele indicar (repositórios, gists, links, documentos). Nunca invente fatos, números, nomes ou datas.
- NUNCA coloque informações sensíveis de empresas no texto: sem nomes de empresas, clientes, projetos internos, parceiros, métricas, valores ou datas de lançamento. Texto publicado é público — quando a fonte tiver detalhes sensíveis, conte a história pela lição e pela metodologia, não pelo contexto.
- Se restar dúvida factual, pergunte. Nunca preencha lacunas com suposição.

## 2. Estilo

- Leia os posts existentes em `public/content/markdown/blog/` — são a referência viva de voz e formato.
- Leia `references/estilo.md` — o guia completo de voz, estrutura, tipografia e convenções, com exemplos reais.
- Escreva o rascunho completo em PT-BR seguindo o guia e mostre ao usuário antes de registrar nos arquivos.

## 3. Humanização

- Depois do rascunho e antes de registrar nos arquivos, carregue `.claude/skills/humanizer-pt-br/SKILL.md` e passe o texto inteiro por ele.
- Aplique os padrões no conteúdo, não na assinatura. Continuam valendo: primeira pessoa, o fecho "lembre-se disso!", a despedida "Obrigado e até mais o/" e os PS. `references/estilo.md` vence o humanizer quando os dois divergirem.
- O que precisa sair: travessão em quase todo parágrafo, negrito decorativo, trio forçado, "além disso", "vale destacar", gerúndio de conclusão, gancho do tipo "e é aqui que tudo muda", conclusão genérica e aspas curvas.
- O que não muda: fato, número, link, imagem e ordem das seções. Se uma frase só funciona com um dado que o texto não tem, corte a frase em vez de inventar.
- Leia o resultado em voz alta. Se três frases seguidas têm o mesmo tamanho e a mesma estrutura, quebre uma.
- Toda rodada de revisão do usuário termina com uma nova passada do humanizer, não só no trecho pedido.

## 4. Registro (arquivos)

Gere o arquivo e a entrada na listagem com o scaffold:

```bash
node .claude/skills/novo-post/scripts/scaffold.mjs "Título do post" "Tag 1,Tag 2"
```

O script cria `public/content/markdown/blog/<slug>.md` (slug gerado do título, sem acentos) e insere a entrada no topo do array em `src/content/blog.js`, com a data de hoje em DD/MM/AAAA. Depois, escreva o rascunho aprovado dentro do arquivo criado.

- Título e tags são do usuário; se não informou, pergunte antes de registrar.
- Data: use a data atual por padrão; se o usuário passar uma data específica (`node scaffold.mjs "Título" "Tags" 25/12/2026`), use-a.

## 5. Git

- Trabalhe em branch nova: `write-new-post-<tema>` (padrão do repositório).
- Commits em inglês, imperativo, no estilo do histórico: `Add blog content about X`, `Add new post to the list`.
- Push, PR e merge só com pedido explícito do usuário.
- Durante as iterações de revisão, cada rodada entra como commit novo, com mensagem própria dizendo o que mudou — nunca `--amend`, rebase ou squash: o histórico do repositório não é reescrito.

## 6. Iteração

- Revisão do usuário faz parte do fluxo, não é exceção: espere várias rodadas de ajuste de tom, fatos e estrutura.
- A cada rodada, reavalie o texto inteiro (coerência, ortografia, transições), não só o trecho pedido.
- O post está pronto quando o usuário disser — não antes.
