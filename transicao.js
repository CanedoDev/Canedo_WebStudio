(() => {
  const STORAGE_KEY = 'canedoweb:curtain';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  function initCursor() {
    if (reduceMotion || !finePointer) return;
    if (typeof window.kursor !== 'function') return;
    if (document.querySelector('.kursor')) return;
    new window.kursor({
      type: 1,
      color: 'rgb(170, 170, 170)',
      removeDefaultCursor: true,
    });
  }

  function initFallbackButtons() {
    if (typeof window.gsap !== 'undefined' || reduceMotion) return;
    document.querySelectorAll('.btn').forEach((btn) => {
      let ink = btn.querySelector('.btn-ink');
      if (!ink) {
        ink = document.createElement('span');
        ink.className = 'btn-ink';
        ink.setAttribute('aria-hidden', 'true');
        btn.prepend(ink);
      }
      ink.style.transition = 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)';

      btn.addEventListener('pointerenter', (e) => {
        const r = btn.getBoundingClientRect();
        const x = e.clientX - r.left;
        const y = e.clientY - r.top;
        const maxDist = Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
        const scale = Math.max(1.2, maxDist / 74);
        ink.style.transition = 'none';
        ink.style.transform = `translate3d(${x}px, ${y}px, 0) scale(0)`;
        void ink.offsetWidth;
        ink.style.transition = 'transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)';
        ink.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
      });

      btn.addEventListener('pointerleave', (e) => {
        const r = btn.getBoundingClientRect();
        const x = Math.max(0, Math.min(r.width, e.clientX - r.left));
        const y = Math.max(0, Math.min(r.height, e.clientY - r.top));
        ink.style.transition = 'transform 0.26s ease-out';
        ink.style.transform = `translate3d(${x}px, ${y}px, 0) scale(0)`;
      });
    });
  }

  function ensureCurtain() {
    let stage = document.querySelector('.page-curtain-stage');
    if (stage) return stage.querySelector('.page-curtain');

    stage = document.createElement('div');
    stage.className = 'page-curtain-stage';
    stage.setAttribute('aria-hidden', 'true');

    stage.innerHTML = `
      <div class="page-curtain">
        <svg class="page-curtain__wave page-curtain__wave--top" viewBox="0 0 1440 160" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="cwWaveGlowTop" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#98195C" stop-opacity="0.35" />
              <stop offset="28%" stop-color="#F7499F" stop-opacity="0.95" />
              <stop offset="50%" stop-color="#FFD8EC" stop-opacity="1" />
              <stop offset="72%" stop-color="#F7499F" stop-opacity="0.95" />
              <stop offset="100%" stop-color="#98195C" stop-opacity="0.35" />
            </linearGradient>
          </defs>
          <path class="page-curtain__fill" d="M0,160 L0,96 C260,12 520,148 720,92 C940,30 1190,12 1440,86 L1440,160 Z" />
          <path class="page-curtain__rim" d="M0,96 C260,12 520,148 720,92 C940,30 1190,12 1440,86" stroke="url(#cwWaveGlowTop)" />
        </svg>
        <div class="page-curtain__body">
          <span class="page-curtain__label">Canedo Web</span>
        </div>
        <svg class="page-curtain__wave page-curtain__wave--bottom" viewBox="0 0 1440 160" preserveAspectRatio="none" focusable="false">
          <defs>
            <linearGradient id="cwWaveGlowBottom" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#98195C" stop-opacity="0.35" />
              <stop offset="28%" stop-color="#F7499F" stop-opacity="0.95" />
              <stop offset="50%" stop-color="#FFD8EC" stop-opacity="1" />
              <stop offset="72%" stop-color="#F7499F" stop-opacity="0.95" />
              <stop offset="100%" stop-color="#98195C" stop-opacity="0.35" />
            </linearGradient>
          </defs>
          <path class="page-curtain__fill" d="M0,0 L1440,0 L1440,64 C1180,148 920,12 720,68 C500,130 250,148 0,74 Z" />
          <path class="page-curtain__rim" d="M0,74 C250,148 500,130 720,68 C920,12 1180,148 1440,64" stroke="url(#cwWaveGlowBottom)" />
        </svg>
      </div>
    `;

    document.documentElement.appendChild(stage);
    return stage.querySelector('.page-curtain');
  }

  function resetCurtain(curtain) {
    if (!curtain) return;
    curtain.classList.remove('is-entering', 'is-covered', 'is-leaving');
  }

  function init() {
    initCursor();
    initFallbackButtons();

    if (reduceMotion) {
      try { sessionStorage.removeItem(STORAGE_KEY); } catch (_) {}
      return;
    }

    const curtain = ensureCurtain();
    let navigating = false;

    function reveal() {
      curtain.classList.remove('is-entering', 'is-covered');
      curtain.classList.add('is-leaving');
      const finish = () => {
        if (curtain.classList.contains('is-leaving')) resetCurtain(curtain);
      };
      curtain.addEventListener('transitionend', (te) => {
        if (te.target === curtain && te.propertyName === 'transform') finish();
      });
      window.setTimeout(finish, 660);
    }

    // Só revela depois que a página está montada (e rolada até a âncora, se houver).
    function revealWhenReady() {
      let done = false;
      const go = () => {
        if (done) return;
        done = true;
        requestAnimationFrame(() => requestAnimationFrame(reveal));
      };
      if (location.hash) {
        if (document.readyState === 'complete') go();
        else window.addEventListener('load', () => window.setTimeout(go, 60), { once: true });
        window.setTimeout(go, 2500);
      } else {
        (document.fonts ? document.fonts.ready : Promise.resolve()).then(go);
        window.setTimeout(go, 400);
      }
    }

    const root = document.documentElement;
    if (root.classList.contains('curtain-arrive')) {
      curtain.classList.add('is-covered');
      void curtain.offsetHeight;
      root.classList.remove('curtain-arrive');
      revealWhenReady();
    }

    window.addEventListener('pageshow', (event) => {
      navigating = false;
      if (!event.persisted) return;
      // Voltar pelo histórico: a página restaurada ainda está coberta, então revela.
      if (curtain.classList.contains('is-entering')) reveal();
      else resetCurtain(curtain);
    });

    document.addEventListener('click', (event) => {
      if (navigating || event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest('a[href]');
      if (!link) return;
      if (link.hasAttribute('download')) return;
      const targetAttr = (link.getAttribute('target') || '').toLowerCase();
      if (targetAttr && targetAttr !== '_self') return;

      const rawHref = link.getAttribute('href') || '';
      if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;

      let targetUrl;
      try {
        targetUrl = new URL(link.href, location.href);
      } catch (_) {
        return;
      }

      if (targetUrl.origin !== location.origin) return;
      if (targetUrl.pathname === location.pathname && targetUrl.search === location.search) return;

      // Só anima entre páginas que sabem receber a cortina.
      if (!/(\/|\/index\.html|\/projetos\.html|\/paginas\/[^/]+\.html)$/.test(targetUrl.pathname)) return;

      event.preventDefault();
      navigating = true;

      try { sessionStorage.setItem(STORAGE_KEY, String(Date.now())); } catch (_) {}

      resetCurtain(curtain);
      void curtain.offsetHeight;
      curtain.classList.add('is-entering');

      let done = false;
      const go = () => {
        if (done) return;
        done = true;
        location.assign(targetUrl.href);
      };

      curtain.addEventListener('transitionend', (te) => {
        if (te.target === curtain && te.propertyName === 'transform') go();
      });
      window.setTimeout(go, 540);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
