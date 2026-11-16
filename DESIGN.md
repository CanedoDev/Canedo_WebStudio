# DESIGN.md — Canedo Web Studio (Portfólio & LinkBio Interativo)

## 1. Autoridade Visual e Escopo
- **Marca:** Canedo Web Studio (Enzo Canedo)
- **Direção:** Editorial escuro de impacto com materialidade vítrea, iluminação espacial rosa/malva e motion cinemático/interativo em GSAP (`dark luxury` + `spatial glass bento`).
- **Superfícies cobertas:** `index.html` (portfólio principal) e `linkbio.html` / `linkbio.css` / `linkbio.js` (hub interativo single-screen `100dvh` sem rolagem).
- **Posicionamento verbal vigente (2026-11-13):**
  - *"Unindo design, performance e estratégia, transformo o seu site em um ativo de crescimento."*
  - *"Experiências digitais que convertem, escalam e posicionam."*
  - Assinatura autoral: `made by human`.

---

## 2. Regra Obrigatória: Três+ Posts Originais da Canedo Consultados
Conforme `context/canedo/visual.md`, quatro peças originais distintas do acervo da Canedo foram inspecionadas antes de fixar a direção do LinkBio:

| Peça original consultada | Invariantes observados | Variação legítima | Aplicação no LinkBio |
|---|---|---|---|
| `context/canedo/assets/drive-posts/post eu.jpg` | Retrato de Enzo em fundo escuro `#0F0003` / `#3E0524`, rim-light pink intenso `#F7499F` à direita e reflexo malva `#A74587` à esquerda, fragmento de cristal refrativo no topo, título em gradiente contínuo rosa → claro | Retrato humano como protagonista central em vez de objeto 3D | Recorte limpo salvo em `assets/img/canedo-portrait.jpg` para o Card 01 (Identidade), preservando a iluminação magenta original e o cristal superior |
| `context/canedo/assets/drive-posts/carrossel projeto port/Instagram post - 42.jpg` | Mockup do próprio `index.html` com o arco luminoso `disco.webp`, botões pílula com borda `#AD0485` e vidro escuro, cercado por fragmentos de vidro em perspectiva | Peça de apresentação de projeto com tela real em destaque | Conecta a estética do Hero de `index.html` com o Card 02 (`meu site`), que exibe os cases reais do portfólio num palco interativo |
| `context/canedo/assets/drive-posts/carrossel ia/Frame 30.jpg` | Indexação editorial no topo (`01 02 03 04...`) com item ativo sublinhado em pink `#F7499F`, contraste entre luz incidente pink `#F7499F` e reflexo lateral malva `#A74587` / `#81406E`, vinheta escura periférica | Numeração de lâminas e microdetalhes editoriais em Clash Display | Numeração `01`–`05` nos cards do Bento e seletor interativo `01 02 03 04` com barra de progresso no showcase de projetos |
| `context/canedo/assets/drive-posts/carrossel projeto fotografo/Instagram post - 64.jpg` | Metadados de canto (`Desenvolvimento / Design` e `Canedo.`), botão pílula vítreo vinho/magenta com círculo de ícone `↗` a `-45deg`, dados reais (`canedodeveloper@gmail.com`, `canedoweb.vercel.app`) | Peça focada em conversão direta para o link da bio | Geometria dos botões `.linkbio-action`, HUD superior/inferior e substituição de todos os placeholders pelos canais reais da Canedo |

---

## 3. Mapa de Referências de Awwwards, GSAP & Canedo-Brain
Registro curto (`fonte → componente/mecanismo → função → adaptação`):

1. **Portfólio Canedo (`index.html` + `style.css` + `gsap.js`)** → Arco duplo pulsante (`disco2.webp` + `disco.webp`), linhas de circuito (`background1.webp`), tipografia `Clash Display` + `Zalando Sans Expanded`, seção `Método Flow` (`01`–`04` com `.fill` vertical) → Continuidade imediata entre site e LinkBio → Adaptado para tela única `100dvh` com seletor interativo de cases `01`–`04` e abertura coordenada em GSAP.
2. **Canedo Motion Recipes (`knowledge/motion/canedo-motion-recipes.md` + `G:/Meu Drive/references/motion/gsap-motion-recipes.md`)** → `gsap.quickTo` para magnetismo, cursor contextual com label verbal, parallax de camadas por ponteiro (`data-mouse-depth`) e reveals com máscara/blur → Microfísica responsiva sem recriar tweens por evento → Aplicado nos botões `.linkbio-action`, nos 5 cards do Bento e no cursor contextual único.
3. **Craft & Playful Motion Recipes (`G:/Meu Drive/references/motion/craft-playful-motion-recipes.md`)** → `Fluid Ink CTA & Bouncing Arrow Loop` → Feedback tátil de preenchimento líquido e seta diagonal viva → Adaptado aos botões pílula `.linkbio-action` com expansão de tinta pink/branca recortada pelo container e loop de seta diagonal.
4. **Studio Sizzle Kinetic GSAP (`G:/Meu Drive/references/motion/showcase-kinetic-gsap.html`)** → Orbes atmosféricas em loop `sine.inOut`, cantoneiras de enquadramento editorial e botão `↻ Replay` → Atmosfera viva em viewport travado (`overflow: hidden`) → Adaptado ao background de vidro/luz da Canedo e ao controle de replay da intro no rodapé.
5. **Raycast & Linear (`knowledge/design/references/awesome-design-md/design-md/raycast/DESIGN.md` & `linear.app/DESIGN.md`)** → Escada tonal escura sem sombras pesadas borradas, bordas especulares de `1px`–`1.5px`, pílula de ação de alto contraste e `keycaps` físicas (`1`–`5`, `C`, `R`) → Densidade elegante de hub interativo em tela única → Adaptado à paleta vinho/magenta/malva da Canedo com atalhos reais de teclado.
6. **Bento Hubs Interativos (Pesquisa Awwwards SOTD / Codrops)** → Spotlight radial duplo (`--mouse-x`, `--mouse-y`) iluminando superfície e borda por proximidade + micro-tilt 3D (`perspective: 1000px`) em wrapper estável + leque 3D de mini-cards no hover → Transformar um LinkBio estático em um micro-site de estúdio premiado sem exigir rolagem.

---

## 4. Tokens Semânticos e Paleta Espacial Vigente (`palette-2026-11-06.md` + `style.css`)

| Token CSS | Valor | Papel Espacial |
|---|---|---|
| `--bg-abyss` | `#07090E` | Base escura do site (`index.html`) |
| `--bg-occlusion` | `#0F0003` | Sombras periféricas e oclusão de vinheta |
| `--bg-wine` | `#3E0524` | Profundidade interna do vidro e transições escuras |
| `--halo-magenta` | `#98195C` | Luz difusa localizada atrás dos focos |
| `--pink-mid` | `#BE2775` | Volume rosa nos médios e início do gradiente de título |
| `--pink-incidence` | `#F7499F` | Incidência luminosa principal (bordas ativas, detalhes, foco) |
| `--mauve-reflect` | `#A74587` | Reflexo lateral esquerdo distinto da incidência pink |
| `--mauve-soft` | `#81406E` | Borda/transição fria de repouso à esquerda/base |
| `--blush-spec` | `#EACCDA` | Brilho especular, fim do gradiente de título e textos claros |
| `--ink-primary` | `#F9F9F9` | Títulos e elementos de máxima leitura |
| `--ink-secondary` | `rgba(234, 204, 218, 0.82)` | Subtítulos e descrições com harmonia tonal |
| `--ink-muted` | `rgba(234, 204, 218, 0.56)` | Metadados, índices e legendas |

---

## 5. Tipografia e Hierarquia
- **Display / Títulos (`clash` / `ClashDisplay-Medium`, `ClashDisplay-Regular`, `ClashDisplay-Light`):**
  - Carregada localmente de `assets/fonts/clash-display-font-1768824553-0/`.
  - Título principal (`Canedo`): `clamp(2.2rem, 3.8vw, 3.8rem)`, `line-height: 0.92`, preenchimento em gradiente contínuo `linear-gradient(90deg, #BE2775 0%, #F7499F 42%, #EACCDA 100%)`.
  - Títulos de módulos (`meu site`, `whatsapp`, `instagram`, `e-mail`): `clamp(1.35rem, 2vw, 2rem)`, `line-height: 1`.
  - Numeradores editoriais (`01` a `05`): `ClashDisplay-Light`, `0.85rem`–`1rem`, com traço ativo em `#F7499F`.
- **Corpo, UI e Botões (`Zalando Sans Expanded`, fallback `system-ui`):**
  - Textos de apoio: `clamp(0.78rem, 0.92vw, 0.95rem)`, `line-height: 1.42`.
  - Labels de botão (`.linkbio-action-label`): `clamp(0.75rem, 0.9vw, 0.88rem)`, `font-weight: 700`, `letter-spacing: 0.02em`.
  - Kickers e HUD: `0.68rem`–`0.74rem`, `text-transform: uppercase`, `letter-spacing: 0.16em`.

---

## 6. Regras de Composição Single-Screen (Zero Scroll) e Estados
- **Trava de Viewport:** `width: 100vw; height: 100dvh; height: 100svh; overflow: hidden;` tanto em desktop quanto em mobile (`<= 820px`), usando `grid-template-rows` proporcionais com `minmax(0, 1fr)` para nunca gerar barra de rolagem vertical ou horizontal.
- **Separar hit-area de transformação:** Cada célula `.bento-cell` permanece estática como área de evento; `.linkbio-card` aplica o tilt 3D e `.linkbio-action` aplica magnetismo limitado (`clamp(-10, 10)`), evitando jitter nas bordas.
- **Acessibilidade e Movimento Reduzido:**
  - `prefers-reduced-motion: reduce` desativa loops contínuos, tilt 3D, cursor customizado e reveals longos, entregando todos os cards imediatamente visíveis e operáveis.
  - Foco visível (`:focus-visible`) com anel `#F7499F` e suporte a atalhos de teclado (`1`–`5`, `C`, `R`).

