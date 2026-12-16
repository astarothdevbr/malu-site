Formulário “Pedir horário” que monta a mensagem do WhatsApp.

Use na seção de contato, ao lado dos fatos de contato. O consumidor fornece: os campos (nome, pet, serviço, dia, período, observação), o número de destino e a lógica que compõe a mensagem e abre o WhatsApp; mantenha o link alternativo “Chame direto no WhatsApp”.

- Classes: `.agendar` (cartão branco, duas colunas, `raio-grande`, `sombra`), `.agendar-titulo` (estilo `agendar-titulo`), `.campo` (rótulo + controle), `.botao` em largura total, `.agendar-erro` (mensagem de erro, `erro`), `.agendar-aviso`.
- Campos obrigatórios usam `.obrigatorio` (`erro`) e `aria-required`; valide no envio e mova o foco para o primeiro campo inválido. Estados de foco: borda `roxo-2` com anel suave; inválido: `erro`.
- Controles têm pelo menos 50px de altura e 16px de fonte (evita zoom no iOS). Placeholders são exemplos, não rótulos: mantenha os `<label>` visíveis.
- Sem JavaScript, mostre o link direto do WhatsApp em `<noscript>`.

Prévia estática: marcação e CSS reais do site; o envio não acontece nesta prévia.
