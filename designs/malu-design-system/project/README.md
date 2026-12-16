O sistema visual da Malu Banho e Tosa: lilás e roxo da marca, títulos em Fraunces com texto em Instrument Sans, superfícies arredondadas e um momento autoral de rolagem — o spitz que passeia pela trilha dos serviços.

## Conteúdo

- Fale como quem atende de verdade: use “a gente” e os nomes **Renata e Luiz**. **Nunca** escreva “Fale com a Malu”: Malu é o nome da filha que virou nome do pet e da marca; a marca é **Malu Banho e Tosa**, e quem responde somos nós.
- Convide com ações concretas: “Agendar pelo WhatsApp”, “Pedir horário”, “Falar sobre tosa bebê”, “Consultar datas”, “Fale com a gente”, “Pedir indicação”.
- Tom acolhedor e direto, em frases curtas. Evite exclamações em série, superlativos e emojis decorativos. Exemplos reais: “Cuidado especial. Amor em cada detalhe.”, “Banho e tosa em Uberlândia, com hora marcada.”, “Mande o porte e o serviço desejado no WhatsApp que a gente responde com o valor antes de você agendar.”
- Fale do pet como parte da família (“seu melhor amigo”, “seu pet”); não invente preço, horário ou política — o valor e o horário são combinados pelo WhatsApp.
- Títulos de seção em duas linhas, com a segunda linha em itálico (`secao em`, `servico`): “Nossos serviços / para o seu melhor amigo.”

## Cores

O fundo claro é `fundo` com `tinta` e `corpo`; o fundo escuro do palco e do rodapé é `palco` com `creme`, `creme-suave` e `acento-claro`. O roxo `roxo` é a cor de ação; `roxo-2` aparece em hover, em parte dos títulos e em foco.

- Use `roxo` em botões preenchidos e ícones; `roxo-2` em títulos com `em` e no preenchimento de hover. Nunca pinte cartões inteiros de roxo.
- Texto: `tinta` para títulos, `corpo` para parágrafos, `apoio` para legendas e textos de apoio sobre `fundo`, `branco`, `lilas` ou `lilas-claro`.
- Sobre `palco`, use `creme` para texto forte, `creme-suave` para secundário, `acento-claro` para destaque (itálico dos títulos e texto do botão fantasma) e `estrela` para as estrelas.
- Superfícies: `lilas` para faixas e hover, `lilas-claro` para cartões de avaliação, `branco` para o cartão do formulário. `borda` contorna campos, cartões e divisórias.
- `erro` marca obrigatório e mensagens de erro. `branco` sobre `roxo` é o par dos botões preenchidos.
- Contraste: todos os pares de texto acima passam 4,5:1 (ex.: `corpo` em `fundo` 8,9:1; `apoio` em `lilas` 4,9:1; `creme` em `palco` 16:1).

## Tipografia

- **Display** (`--font-display`): Fraunces variável, óptica 144 nos títulos; itálico para a segunda linha dos títulos, para a faixa e para a marca do rodapé. Use os estilos `hero` (104px), `secao` (84px), `faixa` (104px itálico), `servico` (56px), `nota` (112px), `depoimento` (27px), `duvida` (28px), `rota` (46px itálico), `fato` (30px), `agendar-titulo` (30px) e `rodape-marca` (320px itálico).
- **Texto e interface** (`--font-texto`): Instrument Sans; use `corpo` (17px/1,6) em parágrafos, `resumo` (19px) em resumos, `botao` (16px/1,2, 600) e `botao-pequeno` (15px/1,2, 600) em botões, `legenda` (14px), `micro` (13px), `interface` (15px), `rotulo` (11px caixa alta com `letter-spacing` 0,14em) e `entrada` (16px) em campos.
- Títulos: peso 480, `letter-spacing` -0,025em, entrelinha 0,98; `em` em itálico peso 400 e cor `roxo-2`. No palco escuro, `em` usa `acento-claro`.
- Os tamanhos fluidos do site (ex.: `clamp(44px, 6.6vw, 104px)`) estão registrados pelo valor máximo de desktop; no CSS original a medida encolhe em telas menores.
- Não use outra fonte para display; não sublinhe títulos.

## Espaçamento, forma e profundidade

- Escala de espaçamento: `espaco-1` (4px) a `espaco-16` (64px) para lacunas, paddings e respiros entre blocos; o layout fluido usa `margem` e `largura`.
- Raios: `raio` (20px) em cartões, linhas de serviço e superfícies internas; `raio-grande` (32px) em blocos de seção (avaliações, palco, rodapé) e cartões de destaque. Botões são pílulas (`border-radius: 999px`).
- Sombras: `sombra` em cartões em repouso; `sombra-alta` no hover e no destaque. O hover de serviço e de botão usa um preenchimento que sobe por `clip-path` — não troque por simples mudança de cor.
- Seções respiram com `clamp(88px, 12vw, 168px)` no topo/rodapé (classe `secao`); faixas de seção têm `lilas` e cantos arredondados (`raio-grande`).
- Bordas: 1px em `borda`. Não use sombra pesada em faixas nem gradientes decorativos.

## Movimento

- O momento do scroll é o palco (classe `palco`): o cão percorre a trilha de serviços conforme a página rola, com um único laço de `requestAnimationFrame`; o cão balança e pula (`translate`/`rotate` no SVG). Respeite `prefers-reduced-motion`: sem balanço e sem suavização, mas a página continua rolável.
- Entradas suaves das seções: `data-linhas` (linhas mascaradas sobem), `data-revela` (bloco sobe e desfoca) e `data-entra`; curva `--ease-saida` = `cubic-bezier(0.16, 1, 0.3, 1)`. Transições de UI: 0,25–0,6s.
- Use o botão com hover de preenchimento e ícone que desliza (`.botao`); não empilhe animações em um mesmo elemento.

## Componentes

- **Botao**: pílula de ação. Variantes `--claro` (fundo `creme`, texto `palco`), `--fantasma` (contorno claro sobre `palco`), `--pequeno` (44px de altura). Sempre com texto de ação + ícone (seta ou WhatsApp). Forneça o destino (WhatsApp) e o rótulo.
- **Cabecalho**: fixo no topo, fundo translúcido `palco` com blur quando `.is-solido`; logo à esquerda (símbolo circular “M” em Fraunces + “Malu” + “Banho e Tosa”), navegação à direita e CTA em pílula. No celular a navegação vira o menu sanfona.
- **Servico**: linha de lista com borda inferior (`servicos-lista`), nome em estilo `servico`, texto de apoio e CTA com ícone circular; a linha inteira é um link e ganha fundo `lilas` no hover. Use uma linha por serviço.
- **Avaliacao**: cartão com aspas em estilo `depoimento`, avatar circular de 52px, nome e origem em `legenda`; fundo `lilas-claro`, raio `raio-grande`, sombra `sombra`. Forneça a citação, nome, origem e avatar.
- **Faq**: lista de `<details class="faq-item">` com títulos em estilo `duvida` e ícone “+” que gira 135° quando aberto; divisórias em `borda`; respostas com até 64ch. Um item por pergunta; não use para conteúdo que não seja pergunta.
- **Formulario**: cartão branco (`agendar`) em duas colunas, campos com rótulo em `micro`/`negrito` e altura mínima de 50px; o botão ocupa a linha inteira e envia a mensagem montada para o WhatsApp. Obrigatórios marcados com `erro`. Valide no cliente e preserve o envio alternativo (`link-direto`).
- **Rodape**: bloco `palco` com a marca gigante em Fraunces itálico, grade de três colunas (nome/frase, contato, navegação) e texto de copyright em `micro`. Use `creme` nos links e `creme-suave` no restante.

## Iconografia

- Use o sprite inline de [assets/Icones/icones.svg](assets/Icones/icones.svg): `i-seta` (seta diagonal ↗), `i-estrela`, `i-mais` e `i-whats`. São ícones de 24×24 com traço 2 (WhatsApp 1,8) e `currentColor`: o ícone herda a cor do texto (por isso o `--claro`/`--fantasma` funcionam). Use via `<svg class="icone"><use href="#i-seta"/></svg>` no mesmo documento. Não use emojis como ícone.

## Logotipo e imagens

- O logotipo é composto: símbolo circular com “M” em Fraunces itálico (CSS `.logo-marca`, 42px, contorno `creme` a 40%), “Malu” em Fraunces e “Banho e Tosa” em Instrument Sans caixa alta, `creme`. O arquivo vetorial disponível é o favicon (símbolo “M” em círculo roxo) em [assets/Marca/simbolo-m.svg](assets/Marca/simbolo-m.svg).
- Fotos reais dos pets dos clientes: [assets/Fotos/spitz-feliz.jpg](assets/Fotos/spitz-feliz.jpg) (spitz da marca, com coroa desenhada, fundo roxo e forma rosa), [assets/Fotos/analu-avatar.webp](assets/Fotos/analu-avatar.webp) e [assets/Fotos/pacoca-avatar.webp](assets/Fotos/pacoca-avatar.webp). Não troque por stock; mantenha o enquadramento e as cores originais. O recorte com transparência do spitz usado no palco está em `Imagens/spitz-feliz.webp` do site.

## Layout

- Largura máxima de conteúdo `largura` (1240px) com margem lateral `margem` (`clamp(20px, 5vw, 64px)`); cabeçalho com `altura-header` (76px no desktop; 64px abaixo de 820px).
- Grade da dobra (`.palco-pin`): duas colunas no desktop (texto + painel de passo) e uma no celular; o palco fixa por 380svh no desktop e 280svh no celular.
- Breakpoints do CSS: 1100px, 820px e 600px; no celular há uma barra fixa inferior com WhatsApp e “Pedir horário”. Seções são centralizadas em `largura`.

## Not synced

- Tokens de movimento (`--ease-saida`, `--ease-suave`) e tamanhos fluidos com `clamp()` não entram em `tokens.json` (o formato só aceita valores simples); os estilos de tipo usam o valor máximo de desktop e o CSS de componentes mantém os easings como variáveis locais.
- Os componentes são **prévias estáticas** escritas com o CSS real do site (`style.css` → `components/bundle.css`, sem tokens nem `@font-face`): o site é HTML/CSS estático, sem biblioteca de componentes JS, então não há `bundle.js` nem `index.d.ts`.
- As fotos e o logotipo foram copiados do repositório; o sprite de ícones foi extraído do `<svg class="sprite">` do `index.html`.
- Fonte: `astarothdevbr/malu-site` em `main@823d03f`; o sistema foi montado a partir de `style.css`, `index.html`, `fonts/`, `favicon.svg` e `Imagens/`.
