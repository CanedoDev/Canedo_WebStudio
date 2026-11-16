# Pesquisa — linkbio Canedo

Data: 14/11/2026. Objetivo: um hub de links expressivo, em uma tela sem scroll, compatível com o portfólio e a identidade Canedo.

## Referências consultadas

| Fonte | Evidência / recorte | Princípio considerado | Adaptação |
|---|---|---|---|
| [Linktree — Awwwards](https://www.awwwards.com/sites/linktree) | Honorable Mention, 24/06/2022. Prêmio da landing institucional, não dos perfis individuais. | Identidade própria, apresentação curta e ação reconhecível. | Poucos destinos reais, hierarquia forte e linguagem Canedo. |
| [Osmo — Awwwards](https://www.awwwards.com/sites/osmo) / [site atual](https://www.osmo.supply/) | SOTD, 08/02/2025. Site atual observado: barra de menu se expande em painel escuro de links, título amplo e previews. | Navegação pode ser a própria composição gráfica. | Transformar o hub em cena principal; sem adicionar um menu que esconda links. Não importar verde/lilás atuais ou laranja da ficha antiga. |
| [Jesper Vos — Awwwards](https://www.awwwards.com/sites/jesper-vos) | Honorable Mention, 30/05/2017; ficha histórica. | Hierarquia editorial e contenção. | Alternativa estudada; não copiar identidade nem atribuir prêmio antigo ao site atual. |
| [Jenny Makarchik — linkbio real](https://linktr.ee/jennymakarchik) | Perfil público, sem prêmio comprovado para esse linkbio. | Apresentação → portfólio → trabalho / contato. | Selecionar quatro destinos essenciais. |
| [Bio Sites](https://biosites.com/) | Plataforma oficial, sem prêmio confirmado nesta pesquisa. | Personalidade por tipografia e composição. | Reforça uma página de marca própria em vez de uma lista neutra. |
| [GSAP Magnetic Button](https://demos.gsap.com/demo/magnetic-button-overwrite-modes/) | Demo oficial; controle de overwrite. | Movimento localizado e retorno ao repouso. | Resposta moderada nos elementos visuais dos links, área de clique estável. |
| [GSAP Cursor-Tracking Image Preview](https://demos.gsap.com/demo/cursor-tracking-image-preview/) | Demo oficial; quickTo. | Preview contextual sem deslocar o fluxo. | Candidato para o portfólio no desktop; alternativa fixa no touch. |
| [GSAP MacOS Dock Effect](https://demos.gsap.com/demo/macos-dock-effect/) | Demo oficial. | Escala por proximidade. | Considerado; não necessário se competir com o CTA e o objeto focal. |
| [GSAP Card Stack](https://demos.gsap.com/demo/card-stack/) | Demo oficial, Flip. | Profundidade numa pilha compacta. | Considerado para previews, sem esconder links. |
| [GSAP SplitText](https://gsap.com/docs/v3/Plugins/SplitText/) | Documentação/demos oficiais. | Revelação com máscara e sequência curta. | Entrada tipográfica coordenada; conteúdo e semântica continuam disponíveis sem animação. |

Não foi encontrada evidência suficiente de um linkbio individual vencedor de Site of the Day. Foram usados o prêmio verificado da landing Linktree, uma referência de navegação premiada e demos oficiais pertinentes ao mecanismo pedido.

## Bibliotecas do Canedo Brain

Consultadas: website-workflow, canedo-design-intent, design-direction, motion-graphics (rota web), web-interactions e receitas Canedo de motion. Componentes candidatos: [Codrops Button Hover Styles](https://tympanus.net/Development/ButtonHoverStyles/) e [fonte oficial](https://github.com/codrops/ButtonHoverStyles). O princípio é separar máscara/preenchimento de conteúdo e manter a área interativa estável; não transplantar um botão pronto.

APIs conferidas nas fontes primárias: [gsap.quickTo](https://gsap.com/docs/v3/GSAP/gsap.quickTo%28%29/) e [gsap.matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/). Não é necessário ScrollTrigger para uma tela sem scroll.

## Autoridade visual

Posts originais consultados: 42 (laptop em perspectiva, foco e vidro rosa), 43 (composição do site, halo e espaço escuro) e 44 (Clash Display e sistema visual). Invariantes: foco dominante, escala tipográfica, fundo escuro, luz localizada, contraste. Variação legítima: a página de links prioriza navegação e dispensa um novo retrato ou uma peça de campanha.

Paleta vigente do Brain: sombras #0F0003, vinho #3E0524, halo #98195C, volume #BE2775, incidência #F7499F, reflexos #A74587 / #81406E, brilho #EACCDA. Clash local e halos reais do site preservam o vínculo com o portfólio. A foto do linkbio antigo não existe no projeto e foi excluída da direção.

## Motion e limite

Entrada curta, foco visual em movimento lento e respostas nos links. Não animar todos os textos continuamente. Conteúdo acessível sem JS, movimento reduzido, controle de pausa e loops suspensos quando a aba está oculta. Mobile deve exibir todos os destinos na mesma tela; decoração perde espaço antes de controles.
