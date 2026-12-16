Botão de ação em pílula — o único estilo de botão do site.

Use para toda ação de contato ou navegação: `Agendar pelo WhatsApp`, `Pedir indicação`, `Conheça os serviços`. O rótulo começa com verbo e diz o que acontece.

- Classes: `.botao` (fundo `roxo`, texto `creme`), `.botao--claro` (fundo `creme`, texto `palco` — use sobre o palco escuro), `.botao--fantasma` (contorno claro sobre `palco`), `.botao--pequeno` (44px de altura, para o cabeçalho).
- O consumidor fornece o rótulo (`<span>`) e um ícone opcional (`<svg class="icone"><use href="#i-seta"/></svg>` ou `#i-whats`). O destino é um link `https://wa.me/...` com a mensagem pré-preenchida ou uma âncora da página.
- Hover: preenchimento sobe por `clip-path` (não troque por troca seca de cor) e a seta desliza; active reduz para 0,97. Respeite `prefers-reduced-motion`.
- Acessibilidade: é `<a>` quando navega, `<button type="button">` ou `type="submit"` quando age; nunca use um `<div>` clicável. Não remova o foco visível.

Prévia estática: marcação e CSS reais do site (não há biblioteca de componentes JS).
