# Icones

`icones.svg` — sprite extraído do `<svg class="sprite">` do `index.html` do site. São quatro símbolos de 24×24, de traço (`currentColor`), com traço 2 (o do WhatsApp, 1,8) e pontas arredondadas:

- `i-seta` — seta diagonal ↗ para ações e links;
- `i-estrela` — estrela preenchida de avaliação;
- `i-mais` — sinal de + do acordeão (gira 135° quando abre);
- `i-whats` — balão/telefone do WhatsApp.

Como são `symbol` com `currentColor`, precisam ser inlinados no mesmo documento (`<svg class="icone"><use href="#i-seta"></use></svg>`) para herdar a cor do texto; não funciona via `<img>`. Por isso esta é uma folha de referência (tinta: a cor do texto onde for inline). Não use emojis como ícone.
