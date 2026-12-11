Este próprio site: portfólio e blog em um, escrito em React com Create React App e publicado no GitHub Pages. É também uma carta de amor a telas de tubo. O conteúdo inteiro vive dentro de um monitor desenhado em CSS, com filtro CRT e fontes de pixels (Bitcount, Bitcount Single e Doto). O tema retrô é a ideia do site, não decoração.

### Blog em markdown

Cada post é um arquivo markdown em `public/content/markdown/blog/`, buscado em tempo de execução e renderizado com react-markdown, com diagramas mermaid no meio do texto quando precisa. A listagem é um array JavaScript em `src/content/blog.js`, com os posts mais recentes primeiro. Escrever aqui é escrever markdown e commitar: sem CMS, sem banco, só o histórico do git como registro.

![A listagem do blog](/portfolio/content/image/site-e-blog-blog.png)

*A listagem do blog, com os posts mais recentes primeiro*

### Projetos como conteúdo

A seção de projetos segue o mesmo princípio: metadado no array `src/content/projects.js`, corpo em markdown em `public/content/markdown/projects/`, e os mesmos componentes de conteúdo serializado compartilhados entre blog e projetos, para listagem, detalhes e página de leitura. Um conteúdo só, duas seções.

![A grade da seção de projetos](/portfolio/content/image/site-e-blog-projects.png)

*A grade da seção de projetos, dois por linha*

### Links úteis

 - [Repositório do site](https://github.com/VictorHugoBatista/portfolio)
 - [Processo de inspiração e desenvolvimento do meu site — o post](/portfolio/#/blog/processo-de-inspiracao-e-desenvolvimento-do-meu-site)

Obrigado e até mais o/
