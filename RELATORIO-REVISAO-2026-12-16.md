# Revisão geral — Malu Banho e Tosa (2026-12-16)

Escopo: design e motion (sem mudar cores), SEO/GEO/AEO, código e segurança.
Skills usadas: `impeccable` (crítica, craft floor, animate, detector) e `seo-geo-aeo` (checklist local, site ainda sem domínio).

## Notas antes → depois

| Frente | Antes | Depois |
|---|---|---|
| Design | 28/40 (crítica de 08/12) | refeito; detector sem achado bloqueante |
| SEO | 6/10 | 8/10 (falta só o domínio real) |
| GEO (buscadores de IA) | 4/10 | 9/10 |
| AEO (respostas diretas) | 5/10 | 8/10 |
| Segurança | 5/10 | 8/10 |

## Design e movimento

- Paleta idêntica (mesmos hex). Mudou tipografia: Fraunces variável (com itálico real) no display e Instrument Sans no texto, ambas self-hosted.
- Rolagem suave com Lenis (local, 22 KB, MIT). Desliga sozinha com "reduzir movimento".
- Momento autoral mantido e refinado: o spitz corre a trilha; o painel troca o serviço com corte + desfoque; barras de progresso contínuas; paradas acendem.
- Títulos sobem por linhas mascaradas; blocos revelam com leve desfoque; foto da essência abre num corte e tem paralaxe.
- Faixa de serviços em itálico que acelera com a velocidade da rolagem.
- Serviços viraram lista editorial (sem grade de cards iguais), com preenchimento lilás no hover.
- FAQ abre com altura animada (`::details-content`), um item por vez.
- Cabeçalho some ao descer e volta ao subir; barra fixa no celular aparece após o topo.
- Ícones SVG próprios no lugar de ★ e ↗ em texto. Seleção, cursor de texto e scrollbar temáticos.
- `prefers-reduced-motion`: sem deslocamento, só opacidade curta.

## SEO / GEO / AEO

- JSON-LD em `@graph`: `PetGroomer` com geo, mapa, área atendida, dois contatos (Renata e Luiz), avaliações, catálogo de serviços e ação de agendar; `WebSite`; `FAQPage` com 5 perguntas; `ContactPage` + `BreadcrumbList` na página de contato.
- Novos: `robots.txt` (libera GPTBot, ClaudeBot, PerplexityBot, Google-Extended etc.), `sitemap.xml`, `llms.txt` (fatos para IA), `site.webmanifest`, `404.html`, imagem social 1200×630, ícone Apple.
- Canonical, og:url e og:image absolutos, meta robots, geo.position, títulos e descrições mais específicos.
- FAQ ganhou "Onde fica a Malu Banho e Tosa?" (resposta direta com endereço).

## Bugs corrigidos

- WhatsApp da Renata levava para `5534992696753`, número que não existe no material dela. Corrigido para `5534991776753`, conforme o flyer `IMG-20260804-WA0009.jpg`.
- Formulário sempre dizia "o navegador bloqueou": `window.open` com `noopener` retorna `null`. Agora abre e corta o `opener` à mão.
- Avatares de depoimento carregavam fotos de 146 KB e 78 KB para exibir 52 px. Agora 6 KB e 3 KB.
- `scroll.js` e a fonte antiga substituídos.

## Segurança

- CSP por meta em todas as páginas: só recursos do próprio site, sem script inline, `object-src 'none'`, `base-uri 'self'`.
- Script inline do formulário e da marca `js` movidos para arquivos.
- `referrer` estrito; todos os links externos com `noopener noreferrer`.
- Formulário: remove quebras e caracteres de controle, limita tamanho, aceita só serviço e período da lista.
- Sem backend, sem cookies, sem dados guardados: superfície de ataque mínima.

## Pendências (precisam de você)

1. Domínio: trocar `SEU-DOMINIO` em `index.html`, `contato.html`, `sitemap.xml`, `robots.txt` e `llms.txt`.
2. No servidor, mandar como cabeçalho: `X-Content-Type-Options: nosniff`, `frame-ancestors 'none'` (CSP), `Strict-Transport-Security`. Meta tag não cobre esses.
3. Horário, preço base e política do hotelzinho (seguem com `CONFIRMAR`).
4. Foto real do casal ou do espaço para a seção "Nossa essência".
5. Arquivos sem uso que vão junto se publicar a pasta inteira: `IMG-20260804-WA0009.jpg`, `Imagens/spitzcapa.jpg`, `Imagens/uunnamed.jpg`, `Imagens/iconemalubanhoetosa.jpg`, `PLANO-MELHORIAS.md`, este relatório.
