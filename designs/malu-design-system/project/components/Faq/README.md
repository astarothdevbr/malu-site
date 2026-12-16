Item de pergunta frequente em acordeão nativo (`details`).

Use dentro de `.faq-lista` para perguntas reais de pré-agendamento (preço, duração, vacinas, localização). O consumidor fornece a pergunta (`<h3>`) e a resposta curta em `faq-resposta` (até 64ch); use `name="faq"` para que só um item abra por vez.

- Classes: `.faq-item` (divisória `borda`), `summary` (alvo de toque com no mínimo 44px), `h3` (estilo `duvida`, 28px no desktop), `.icone` no círculo de 40px que gira 135° quando aberto, `.faq-resposta` (`corpo`).
- O consumidor marca `open` no primeiro item, se fizer sentido. O conteúdo funciona sem JavaScript; a animação usa `::details-content` com `interpolate-size` e cai para exibição direta onde não houver suporte.
- Não esconda informação essencial só dentro do acordeão; a resposta de preço deve continuar honesta (“depende do porte, a gente responde no WhatsApp”).

Prévia estática: marcação e CSS reais do site (o acordeão funciona nativamente nesta prévia).
