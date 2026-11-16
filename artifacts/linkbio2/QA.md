# QA final — linkbio2

14/11/2026. Versão independente da linkbio do Antigravity. Revisão de referência/identidade, implementação e crítica visual independente concluídas.

- Primeira rodada:10 viewports de 320×568 a 1920×1080, sem scroll ou erros de runtime/recursos. Detectada visualmente colisão interna no 320, corrigida ampliando o espaço da intro.
- Rodada final após troca dos sociais: 1440×900, 390×844, 320×568, 844×390, 568×320. Todos os controles visíveis e dentro da tela; imagens carregadas; scrollWidth/Height iguais à viewport; nenhuma sobreposição intro/nav; zero erros.
- Abertura finaliza em até 1300 ms de relógio para não reter conteúdo sob carga. Captura final desktop confirma título e links completos.
- Foco de teclado visível. Links reais preservados. Não foi enviado e-mail ou mensagem de WhatsApp.
- Sem JavaScript, sem GSAP e com movimento reduzido: quatro destinos legíveis. Sem JavaScript/reduced: sem loops.
- Pausa dedicada verificada após 500 ms: ambient, drift, orbit-turn, spin, ticker todos paused. Transições finitas estavam no array running da captura imediata anterior; o teste específico distinguiu CSS animations de CSS transitions.
- Crítica independente final: sem nova regressão visual em desktop/320 e dupla social atende ao feedback.

Evidências: final-results.json, final-*.png, scripts de verificação nesta pasta. Não foi feita medição de FPS, nem certificação abrangente de acessibilidade.
