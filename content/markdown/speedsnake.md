O snake game que desenvolvi dez anos atrás — e que me ajudou a garantir a indicação para o meu primeiro trabalho de programação integral — de volta ao ar, refeito do zero. O objetivo do visual é simples: passar a sensação de jogar Snake num Nokia tijolão em meados de 2005, mas com as cores, as formas arredondadas e a esperança de futuro melhor que o futurismo dos anos 2000 proporcionava — olá, Frutiger Aero.

![Versão de 2015 do jogo](/portfolio/content/image/old-speed-snake-game.jpg)

*Imagem: a versão de 2015, em HTML, jQuery e CSS*

### Cara e coração

A versão de 2015 renderizava com divs do DOM mesmo, adicionadas direto na árvore com a posição atualizada a cada iteração do loop (que não era separado do FPS). Não sei como as máquinas da época rodavam aquilo :v A nova versão troca as divs por *canvas* com o [Konva](https://github.com/konvajs/konva) (implementação de canvas em HTML5 com pacote próprio para React), mantém o estado do jogo no [Zustand](https://github.com/pmndrs/zustand) e separa as responsabilidades: o estado principal `gameArea` une tudo que vai para a tela, e `snake` e `food` ficam separados para facilitar os cálculos dos passos — e para deixar a porta aberta a novos tipos de entidade.

![Versão nova do jogo](/portfolio/content/image/new-speed-snake-game.jpg)

*Imagem: a versão nova, com as cores e o otimismo anos 2000*

### Loop separado do FPS, jogo pronto para mobile

Agora o FPS é separado das iterações do jogo: o acumulador de tempo segura cada iteração até o momento certo, num padrão parecido com o timer exibido antes de jogar (inspirado nos jogos do Megaman). E 2015 era outro mundo, mas o presente é portátil: mais de 92 milhões de brasileiros acessam a internet apenas pelo celular, então a nova versão nasceu responsiva, com o mobile como cidadão de primeira classe.

A história completa do processo está no post:

 - [Desenvolvi um jogo e aqui está o processo](/portfolio/#/blog/desenvolvi-um-jogo-e-aqui-esta-o-processo)

### Links úteis

 - [SpeedSnake — jogue no GitHub Pages](https://victorhugobatista.github.io/SpeedSnake/)
 - [Repositório](https://github.com/VictorHugoBatista/SpeedSnake)

Obrigado e até mais o/
