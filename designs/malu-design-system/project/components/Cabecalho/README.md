Cabeçalho fixo com logotipo, navegação principal e o CTA “Agendar”.

Use no topo de todas as páginas. No celular a navegação vira um menu sanfona (`.menu-mobile`, `<details>`).

- Estrutura: `header.header` > `.header-in` > `.logo` (símbolo `.logo-marca` “M” + `.logo-texto` com “Malu” e “Banho e Tosa”), `nav.nav` e `.botao.botao--claro.botao--pequeno`.
- O estado rolado adiciona `.is-solido` (fundo `palco` translúcido com blur); `.is-escondido` recolhe o cabeçalho ao rolar para baixo. O consumidor controla esses estados por script.
- O consumidor fornece: itens de navegação, link do CTA (WhatsApp com mensagem pronta) e estado atual (`aria-current="page"` no item da página).
- Cores: tudo em `creme` sobre o `palco`; o subtítulo do logotipo usa `creme-suave` e `rotulo` (11px, caixa alta, 0,14em). Não use o cabeçalho sobre fundos claros sem adaptar a cor dos itens.

Prévia estática: marcação e CSS reais do site; o menu não abre nesta prévia (é nativo no site).
