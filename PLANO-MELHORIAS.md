# Plano de melhorias — Malu Banho e Tosa

Origem: crítica `impeccable` de 2026-12-08 (23/40, 47 achados).
Direção aprovada: **refinar mantendo o mundo visual lilás** (paleta, fotos, layout), escopo **todos os 47 achados**.
Regra de ouro: **nenhum dado inventado**. O que depende de informação da dona entra com marcador explícito `<!-- CONFIRMAR -->` e texto honesto ("consulte o horário no WhatsApp"), nunca um horário ou preço fictício.

---

## Status da execução

| Fase | Status | Observação |
|---|---|---|
| 1 — Fundação compartilhada | ✅ feito | Header, rodapé, CTA, ordem de menu e classes unificados nas duas páginas |
| 2 — Acessibilidade e contraste | ✅ feito | Toque 44px, foco visível, reduced-motion, contraste, skip link |
| 3 — Estrutura de conversão | ✅ feito | Faixa de fatos, prova no hero, FAQ, formulário, `tel:`, menu mobile, barra fixa |
| 4 — Hero, identidade e polimento | ⚠️ parcial | Hero editorial e tipografia feitos; foto real depende da dona |
| Reavaliação `critique` | ✅ feito | 23/40 → **28/40** (banda Good), detector renderizado **0 achados** |

Backup do estado anterior: `C:\DEV ASTAROTH\_backup-malu-2026-12-08\`.

---

## Situação do repositório

- Não há Git: **não existe histórico nem rollback**. Antes da Fase 1 eu copio `index.html`, `contato.html`, `style.css` e `Imagens/` para `_backup-<data>/` fora do site publicado.
- Nada é editado antes da aprovação deste plano.
- Verificação a cada fase: `impeccable shot` em 1440×900, 768×1024 e 390×844 + `impeccable detect --json` nos HTML e nos URLs servidos localmente.

---

## Fase 1 — Fundação compartilhada (10 achados)

Um header, um rodapé, um CTA, uma ordem de menu. Hoje as duas páginas parecem de donos diferentes.

| ID | O que muda |
|---|---|
| F1 | Header único: `M` em círculo + `<strong>Malu</strong>` + `BANHO E TOSA` em 11px, igual nas duas páginas |
| F2 | Ordem única de menu: Início · Serviços · Nossa essência · Contato (= ordem do documento) |
| F3 | `aria-current="page"` na página atual; CTA do menu sempre aponta para o WhatsApp |
| F28 | `.contato h1` na escala do hero (`clamp(38px,5vw,56px)`) e `.contato h2` desce para 28–32px |
| F29 | Rodapé idêntico nas duas páginas (nome, tagline, contato, ©) |
| F30 | `.rodape a` em `#E8D8F4` sublinhado — mata o `#0000EE` sobre `#542477` (1,18:1) |
| F31 | Uma classe `.etiqueta` substitui `.hero-etiqueta` / `.servicos-etiqueta` / `.sobre-etiqueta` |
| F33 | CTA padronizado: mesmo rótulo, mesmo glifo ↗, mesmo destino nas duas páginas |
| F15 | Remover os `<span class="servico-numero">` escondidos do HTML |
| F35 | Remover `<script src="script.js">` (arquivo não existe → 404 a cada carga) |

**Critério de aceite:** as duas páginas compartilham mark-up de header/rodapé palavra por palavra, salvo o `aria-current`.

---

## Fase 2 — Acessibilidade e contraste (8 achados)

Correções baratas, alto impacto, nenhuma decisão de conteúdo.

| ID | O que muda |
|---|---|
| F4 | Links do menu com `min-height: 44px`, padding `10px 12px`, gap 8px no breakpoint de 600px |
| F7 | "Pular para o conteúdo" como primeiro elemento focável nas duas páginas |
| F24 | `alt=""` nas fotos de depoimento (o nome já está no texto) |
| F37 | `:focus-visible` global com contorno 3:1 nos dois fundos; remove o contorno só onde o card virar link |
| F38 | `@media (prefers-reduced-motion: reduce)` desliga `scroll-behavior` e os `translateY` |
| F43 | Texto dos cards/intros: `#766D7B` → `#5E5563` sobre `#F1E8F7` (verificar ≥4,5:1 no detector) |
| F44 | "BANHO E TOSA" de 10px → 11px (`F44`); tracking 3px → 2px |
| F46 | Subtítulo do badge do hero: `#817687` → `#6B6170` (verificar ≥4,5:1) |

**Critério de aceite:** `detect --json` sem `low-contrast`, `undersized-ui-text` e `tiny-text` nos dois alvos renderizados.

---

## Fase 3 — Estrutura de conversão (15 achados)

O coração do trabalho: o site para de esconder o que a Renata precisa saber.

| ID | O que muda |
|---|---|
| F10 | H1 com fato: "Banho e tosa em Uberlândia, com hora marcada." + segunda linha "Cuidado especial. Amor em cada detalhe." |
| F25 | Faixa de fatos acima do CTA final: endereço, telefone, "hora marcada", Instagram. Horário e preço entram com `<!-- CONFIRMAR -->` |
| F20 | Prova social sobe para logo abaixo do hero: nota + 1 depoimento enxuto (Analu), repetida ao lado do CTA final |
| F22 | Nota com 5 estrelas desenhadas em SVG, sem emoji; contagem de avaliações pendente de confirmação |
| F21 | Link para o perfil real no Google Maps, não para resultados de busca |
| F26 | Bloco de contato nos dois rodapés (telefone `tel:`, endereço, Maps) |
| F41 | `tel:` no número exibido + formulário curto (nome, pet, serviço, dia) que monta a mensagem do WhatsApp |
| F11 | CTA do hero com mensagem pré-preenchida, como já fazem os cards de serviço |
| F12 | "Agendar horário" → "Agendar pelo WhatsApp", com prefill pedindo dia/período |
| F14 | Quatro rótulos viram dois: "Agendar [serviço]" e "Falar sobre [serviço]" |
| F13 | Card inteiro clicável (stretched-link) para o WhatsApp do serviço |
| F6 | Header fixo no mobile com o CTA de agendamento sempre visível |
| F17 | Hotelzinho ganha bloco maior com foto do espaço e 3 fatos (porte, vacinas, o que trazer) — conteúdo pendente |
| F27 | "Página de contato" sai do fechamento, ou a página ganha função própria (formulário + mapa) |
| F34 | FAQ de 4 itens (preço, duração, vacinas, porte) + "respondemos em até X" — conteúdo pendente |

**Critério de aceite:** a partir do hero, um visitante novo responde "quanto custa, quando abre, onde fica, como agendo" sem sair da home.

---

## Fase 4 — Hero, identidade e polimento (14 achados)

Aqui o refino estético, mantendo o lilás e as fotos que existem.

| ID | O que muda |
|---|---|
| F8 | O banner `spitzcapa.jpg` tem texto embutido e não serve recortado em arco. Hero passa a ser editorial: tipografia grande + fatos + CTA, e o banner vai inteiro (sem recorte) para um frame na seção "essência", onde o texto embutido não duplica a etiqueta. Foto real substitui o frame quando a dona enviar |
| F9 | Badge "Carinho de verdade" vira dado concreto: "Renata e Luiz · Jardim Botânico" |
| F18 | Painel de essência deixa de ser arco vazio: recebe o nome do casal e o texto que os clientes já usam ("o casal"), ou foto real quando houver |
| F39 | Segunda linha do título ganha fonte de display (serif quente, ex. Fraunces, self-hosted ou com fallback Georgia) e tracking cai de -2px para ~-0,02em |
| F45 | Etiqueta em caixa alta só em 2 seções, não em todas |
| F19 | Logo em 300–450px ou SVG — depende do arquivo original |
| F40 | `analu.jpg` e `paçoca.jpg` são WebP com extensão `.jpg`: reexportar com formato e nome ASCII corretos |
| F42 | Confirmar se as fotos dos dois depoimentos estão trocadas e corrigir |
| F23 | Depoimento em grid: citação + autor no mesmo bloco, sem coluna de 20px |
| F16 | Sexto card "Não sabe qual? Fale com a gente" fecha a grade 3×2 |
| F32 | Link do card em `margin-top: auto` (flex), sem `min-height: 66px` mágico |
| F47 | Medida do texto dos cards ajustada para não deixar "confortável." órfão |
| F5 | `scroll-padding-top` passa a valer com o header fixo da F6 |
| F17 | (ver Fase 3) bloco do hotelzinho |

**Critério de aceite:** nenhuma seção parece template; o arco, o lilás e as fotos continuam sendo a identidade.

---

## Ordem de execução sugerida

1. Fase 1 → 2 (mecânicas, seguras, já melhoram o detector)
2. Fase 3 (conversão, depende de conteúdo)
3. Fase 4 (estética, depende de arquivos)
4. Reexecutar `critique` para medir a nota (meta: 23/40 → 30+/40) e fechar com `polish`

---

## Preciso de você (bloqueia só os itens marcados)

1. **Horário de funcionamento** (F25, F34)
2. **Faixa de preço** por serviço, ou "a partir de" (F25, F34)
3. **Duração média** do banho e da tosa (F34)
4. **Política do hotelzinho**: porte aceito, vacinas, o que trazer (F17)
5. **Prazo de resposta** no WhatsApp (F34)
6. **Nº de avaliações** no Google (F22)
7. **Quem mostrar**: "Renata e Luiz"? Exibir também o (34) 99177-6753 ou só o 99269-6754? (F9, F18, F26)
8. **Fotos reais**: o cão sem banner, o interior da loja, o casal (F8, F18, F17)
9. **Logo em alta** (PNG grande ou SVG) (F19)
10. **Fotos dos depoimentos estão trocadas?** (F42)

Sem esses dados, executo tudo o mais e deixo cada ponto com marcador `<!-- CONFIRMAR -->`, sem inventar fato.

---

## Comandos recomendados (um por frente)

1. `/impeccable layout` — prova social e faixa de fatos (F20, F25)
2. `/impeccable clarify` — H1, rótulos de CTA, FAQ e tom de voz (F10, F12, F14, F34)
3. `/impeccable adapt` — menu e CTA no mobile, header fixo (F4, F6)
4. `/impeccable harden` — card clicável, `tel:`, formulário, canais alternativos (F13, F41, F26)
5. `/impeccable bolder` — hero editorial e tipografia (F8, F39)
6. `/impeccable polish` — fechamento antes de publicar

Você pode me pedir para rodar um por um, todos de uma vez, ou na ordem que preferir.
