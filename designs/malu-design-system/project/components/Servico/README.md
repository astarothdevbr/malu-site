Linha de serviço com nome em display, descrição e um CTA circular — a lista de serviços da página inicial.

Use uma linha por serviço (`.servico` dentro de `ul.servicos-lista`). O consumidor fornece: nome do serviço, uma frase de benefício (máx. ~36ch), rótulo do CTA e o link do WhatsApp com a mensagem específica do serviço.

- Classes: `.servicos-lista` (borda superior), `.servico` (borda inferior), `.servico-link` (a linha inteira é um link), `.servico-nome` (estilo `servico`, 56px no desktop), `.servico-texto` (`corpo`, `apoio`, 36ch), `.servico-cta` (rótulo `roxo` + `.icone` em círculo de 44px).
- Hover: um fundo `lilas` sobe pela linha (`clip-path`), o nome desliza 12px para a direita e o ícone gira 45° com fundo `roxo`. Preserve o estado de foco visível (`:focus-visible`).
- Não use mais de uma linha por serviço; não use cartões de imagem aqui. Abaixo da lista, `servicos-ajuda` oferece a saída “Pedir indicação”.

Prévia estática: marcação e CSS reais do site.
