if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
  window.ScrollTrigger?.refresh();
  const hash = window.location.hash.slice(1);
  if (hash) {
    requestAnimationFrame(() => {
      window.ScrollTrigger?.refresh();
      const anchor = document.getElementById(hash);
      if (anchor) anchor.scrollIntoView({ behavior: 'instant' });
    });
  }
});

// Menu Mobile/Hamburguer + Header Scroll Surface
document.addEventListener('DOMContentLoaded', () => {
  function updateHeaderSurface() {
    document.body.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  updateHeaderSurface();
  window.addEventListener('scroll', updateHeaderSurface, { passive: true });
  window.addEventListener('pageshow', () => {
    updateHeaderSurface();
    window.ScrollTrigger?.refresh();
  });

  const hamburguer = document.querySelector('.hamburguer');
  const logo = document.querySelector('.logo a');
  const navMenu = document.getElementById('navMenu');
  let menuOpen = false;

  if (hamburguer && navMenu) {
    hamburguer.addEventListener('click', (e) => {
      e.stopPropagation();
      menuOpen = !menuOpen;
      hamburguer.classList.toggle('active');
      if (window.innerWidth <= 768 && logo) logo.style.color = menuOpen ? 'black' : 'white';

      if (menuOpen) {
        gsap.to(navMenu, {
          right: 0,
          duration: 0.5,
          opacity: 1,
          backdropFilter: 'blur(10px)',
          ease: 'power1.out'
        });
      } else {
        gsap.to(navMenu, {
          right: '-100%',
          duration: 0.5,
          backdropFilter: 'blur(50px)',
          ease: 'power1.in'
        });
        document.body.style.overflow = 'auto';
      }
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !hamburguer.contains(e.target) && menuOpen) {
        menuOpen = false;
        hamburguer.classList.remove('active');
        if (window.innerWidth <= 768 && logo) logo.style.color = 'white';

        gsap.to(navMenu, {
          right: '-100%',
          duration: 0.4,
          ease: 'power2.in'
        });
        document.body.style.overflow = 'auto';
      }
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  if (typeof window.gsap === 'undefined') return;
  document.documentElement.style.scrollBehavior = 'auto';
  gsap.registerPlugin(ScrollTrigger, SplitText);

  ScrollTrigger.config({ ignoreMobileResize: true });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  // Magnetismo + Preenchimento Líquido Direcional 100% GPU (Zero Layout Thrashing)
  gsap.utils.toArray('.btn, .mensagem-btn').forEach((btn) => {
    let ink = btn.querySelector('.btn-ink');
    if (!ink) {
      ink = document.createElement('span');
      ink.className = 'btn-ink';
      ink.setAttribute('aria-hidden', 'true');
      btn.prepend(ink);
    }
    const icon = btn.querySelector('img, svg');

    let cachedRect = null;
    let xTo = null;
    let yTo = null;

    function measureBaseRect() {
      const r = btn.getBoundingClientRect();
      const currX = Number(gsap.getProperty(btn, 'x')) || 0;
      const currY = Number(gsap.getProperty(btn, 'y')) || 0;
      cachedRect = {
        left: r.left - currX,
        top: r.top - currY,
        width: r.width || 1,
        height: r.height || 1,
      };
    }

    btn.addEventListener('pointerenter', (e) => {
      measureBaseRect();

      if (!reduceMotion && !isCoarsePointer && !xTo) {
        xTo = gsap.quickTo(btn, 'x', { duration: 0.18, ease: 'power3.out' });
        yTo = gsap.quickTo(btn, 'y', { duration: 0.18, ease: 'power3.out' });
      }

      if (!reduceMotion && cachedRect) {
        const localX = e.clientX - cachedRect.left;
        const localY = e.clientY - cachedRect.top;
        const maxDist = Math.hypot(
          Math.max(localX, cachedRect.width - localX),
          Math.max(localY, cachedRect.height - localY)
        );
        const coverScale = Math.max(1.2, maxDist / 74);

        gsap.killTweensOf(ink);
        gsap.fromTo(
          ink,
          { x: localX, y: localY, scale: 0 },
          {
            x: localX,
            y: localY,
            scale: coverScale,
            duration: 0.34,
            ease: 'power3.out',
            overwrite: true,
            force3D: true,
          }
        );

        if (icon) {
          gsap.fromTo(
            icon,
            { x: -2.5, y: 2.5 },
            { x: 0, y: 0, duration: 0.28, ease: 'power3.out', overwrite: true, force3D: true }
          );
        }
      }
    });

    btn.addEventListener(
      'pointermove',
      (e) => {
        if (!xTo || !yTo || !cachedRect) return;
        const nx = (e.clientX - cachedRect.left - cachedRect.width * 0.5) / (cachedRect.width * 0.5);
        const ny = (e.clientY - cachedRect.top - cachedRect.height * 0.5) / (cachedRect.height * 0.5);
        xTo(gsap.utils.clamp(-7, 7, nx * 7));
        yTo(gsap.utils.clamp(-4.5, 4.5, ny * 4.5));
      },
      { passive: true }
    );

    btn.addEventListener('pointerleave', (e) => {
      if (!reduceMotion && cachedRect) {
        const localX = gsap.utils.clamp(0, cachedRect.width, e.clientX - cachedRect.left);
        const localY = gsap.utils.clamp(0, cachedRect.height, e.clientY - cachedRect.top);
        gsap.to(ink, {
          x: localX,
          y: localY,
          scale: 0,
          duration: 0.26,
          ease: 'power2.out',
          overwrite: true,
          force3D: true,
        });
      }
      if (xTo && yTo) {
        xTo(0);
        yTo(0);
      }
      cachedRect = null;
    });
  });

  if (!reduceMotion && !isCoarsePointer) {
    gsap.utils.toArray('[data-magnetic]:not(.btn):not(.mensagem-btn)').forEach((el) => {
      let cachedRect = null;
      let xTo = null;
      let yTo = null;

      el.addEventListener('pointerenter', () => {
        const r = el.getBoundingClientRect();
        const currX = Number(gsap.getProperty(el, 'x')) || 0;
        const currY = Number(gsap.getProperty(el, 'y')) || 0;
        cachedRect = {
          left: r.left - currX,
          top: r.top - currY,
          width: r.width || 1,
          height: r.height || 1,
        };
        if (!xTo) {
          xTo = gsap.quickTo(el, 'x', { duration: 0.18, ease: 'power3.out' });
          yTo = gsap.quickTo(el, 'y', { duration: 0.18, ease: 'power3.out' });
        }
      });

      el.addEventListener(
        'pointermove',
        (e) => {
          if (!xTo || !yTo || !cachedRect) return;
          const nx = (e.clientX - cachedRect.left - cachedRect.width * 0.5) / (cachedRect.width * 0.5);
          const ny = (e.clientY - cachedRect.top - cachedRect.height * 0.5) / (cachedRect.height * 0.5);
          xTo(gsap.utils.clamp(-6, 6, nx * 6));
          yTo(gsap.utils.clamp(-4, 4, ny * 4));
        },
        { passive: true }
      );

      el.addEventListener('pointerleave', () => {
        if (xTo && yTo) {
          xTo(0);
          yTo(0);
        }
        cachedRect = null;
      });
    });
  }

  // Hero entrance runs immediately without waiting on webfont network latency
  if (!reduceMotion) {
    const isDesktopNow = window.matchMedia('(min-width: 769px)').matches;
    const heroTl = gsap.timeline();
    heroTl
      .to('.hero-fundo', { opacity: 1, duration: 0.6 })
      .to('.header', { opacity: 1, duration: 0.6, ease: 'power3.out' }, isDesktopNow ? '-=0.3' : '>');

    if (isDesktopNow && document.querySelector('.split-logo')) {
      const splitLogo = SplitText.create('.split-logo', { type: 'chars' });
      heroTl.from(
        splitLogo.chars,
        { opacity: 0, y: -20, duration: 0.5, stagger: 0.03, ease: 'power2.out' },
        '<'
      );
    }

    if (document.querySelector('.txt-hero .img-logo')) {
      heroTl.from('.txt-hero .img-logo', { y: 0, opacity: 0, duration: 0.7, ease: 'power3.inOut' }, '<');
    }

    heroTl
      .to('.heroH1', { y: 0, scale: 1, opacity: 1, duration: 0.7, ease: 'power3.inOut' }, isDesktopNow ? '>' : '>')
      .to('.heroP, .hero-btn', { opacity: 1, y: 0, duration: 0.5, ease: 'power3.inOut', stagger: 0.08 }, '-=0.3');
  }

  // Observe ONLY sections ABOVE .div-pai so pin/unpin never causes a refresh loop
  let refreshRaf = 0;
  function scheduleSafeRefresh() {
    cancelAnimationFrame(refreshRaf);
    refreshRaf = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }

  if (typeof ResizeObserver === 'function') {
    const upstreamObserver = new ResizeObserver(scheduleSafeRefresh);
    document.querySelectorAll('header.hero, #sobre, #projetos').forEach((el) => upstreamObserver.observe(el));
  }

  document.querySelectorAll('#projetos img').forEach((img) => {
    if (!img.complete) {
      img.addEventListener('load', scheduleSafeRefresh, { once: true });
      img.addEventListener('error', scheduleSafeRefresh, { once: true });
    }
  });

  const fontsReady = document.fonts?.ready
    ? Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 600))])
    : Promise.resolve();

  fontsReady.then(() => {
    document.fonts?.ready?.then(scheduleSafeRefresh);

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktop: '(min-width: 769px)',
        mobile: '(max-width: 768px)',
        reduced: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { desktop, reduced } = context.conditions;
        const list = document.querySelector('.list');
        const fill = document.querySelector('.fill');
        const listItems = list ? gsap.utils.toArray('li', list) : [];
        const slides = gsap.utils.toArray('.slide');
        const divPai = document.querySelector('.div-pai');
        const contato = document.querySelector('.contato');

        if (reduced) {
          slides.forEach((s) => gsap.set(s, { autoAlpha: 1, position: 'static', transform: 'none' }));
          if (contato) gsap.set(contato, { autoAlpha: 1, position: 'relative', clearProps: 'transform' });
          if (divPai) gsap.set(divPai, { height: 'auto', overflow: 'visible' });
          const servicos = document.querySelector('.servicos');
          if (servicos) gsap.set(servicos, { height: 'auto' });
          return;
        }

        const splits = [];

        // 1. SECTION SOBRE (strict DOM order #1)
        if (document.querySelector('.split-txt')) {
          const splitSobre = SplitText.create('.split-txt', { type: 'words, chars' });
          splits.push(splitSobre);

          gsap
            .timeline({
              scrollTrigger: {
                trigger: '.sobre',
                start: '0% 90%',
                end: desktop ? '95% 60%' : '80% 60%',
                toggleActions: 'restart reverse restart reverse',
                scrub: desktop ? 1 : 0.3,
              },
            })
            .from(desktop ? splitSobre.chars : splitSobre.words, {
              opacity: 0.3,
              duration: desktop ? 2 : 1.2,
              stagger: desktop ? 0.06 : 1,
              ease: 'power2.out',
            });
        }

        // 2. SECTION PROJETOS — Heading + Portfolio Cards Reveal (strict DOM order #2)
        const projetosH2 = document.querySelector('#projetos .split-h2');
        if (desktop && projetosH2) {
          const splitProjH2 = SplitText.create(projetosH2, { type: 'chars' });
          splits.push(splitProjH2);
          gsap.from(splitProjH2.chars, {
            scrollTrigger: {
              trigger: projetosH2,
              start: 'top 85%',
              toggleActions: 'play none play reverse',
            },
            opacity: 0,
            y: -50,
            stagger: 0.04,
            duration: 0.7,
            ease: 'power2.out',
          });
        }

        const portfolioCards = gsap.utils.toArray('#projetos .projeto-card');
        const portfolioCta = document.querySelector('#projetos .projetos-cta-wrap');
        if (!desktop && document.querySelector('#projetos .projetos-titulo')) {
          gsap.from('#projetos .projetos-titulo', {
            x: -44,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#projetos .projetos-titulo',
              start: 'top 88%',
              toggleActions: 'play none none reverse',
            },
          });
        }

        if (portfolioCards.length) {
          const yOffset = desktop ? 64 : 44;
          const startScale = desktop ? 0.93 : 0.95;
          gsap.set(portfolioCards, { opacity: 0, y: yOffset, scale: startScale });
          ScrollTrigger.batch(portfolioCards, {
            start: 'top 88%',
            onEnter: (batch) =>
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.72,
                stagger: 0.075,
                ease: 'power3.out',
                overwrite: true,
              }),
            onLeaveBack: (batch) =>
              gsap.to(batch, {
                opacity: 0,
                y: yOffset,
                scale: startScale,
                duration: 0.38,
                overwrite: true,
              }),
          });
        }

        if (portfolioCta) {
          gsap.from(portfolioCta, {
            y: 32,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: portfolioCta,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
            },
          });
        }

        // 3. SECTION SERVICOS ENTRANCE — finishes BEFORE .div-pai pins at top top (strict DOM order #3)
        if (divPai) {
          const servicosH2 = divPai.querySelector('.h2-servicos.split-h2');
          if (desktop && servicosH2) {
            const splitServH2 = SplitText.create(servicosH2, { type: 'chars' });
            splits.push(splitServH2);
            gsap.from(splitServH2.chars, {
              scrollTrigger: {
                trigger: divPai,
                start: 'top 82%',
                toggleActions: 'play none play reverse',
              },
              opacity: 0,
              y: -50,
              stagger: 0.04,
              duration: 0.7,
              ease: 'power2.out',
            });
          }

          const servEntrance = gsap.timeline({
            scrollTrigger: {
              trigger: divPai,
              start: 'top 85%',
              end: 'top 18%',
              scrub: desktop ? 0.85 : 0.3,
            },
          });

          if (!desktop) {
            servEntrance.from('.servicos-titulo', { x: -90, opacity: 0, duration: 0.45 });
          }

          servEntrance.from('.list-child, .right', {
            y: desktop ? 180 : 100,
            opacity: 0,
            duration: desktop ? 1 : 0.7,
            scale: desktop ? 0.72 : 0.92,
            stagger: desktop ? 0.2 : 0.14,
          });

          // 4. PIN SECTION — METODO FLOW + CONTATO (strict DOM order #4)
          if (fill && listItems.length) {
            gsap.set(fill, {
              scaleY: 1 / listItems.length,
              transformOrigin: 'top left',
            });
          }

          if (contato) {
            gsap.set(contato, { visibility: 'hidden' });
          }

          const fade = desktop ? 0.4 : 0.3;
          const tl2 = gsap.timeline({
            scrollTrigger: {
              trigger: divPai,
              start: 'top top',
              end: '+=' + listItems.length * (desktop ? 80 : 60) + '%',
              pin: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              scrub: desktop ? 1.6 : 0.25,
            },
          });

          listItems.forEach((item, i) => {
            const previousItem = listItems[i - 1];
            if (previousItem) {
              tl2
                .set(item, { color: '#c20c97', opacity: 1 }, 0.5 * i)
                .to(slides[i], { autoAlpha: 1, duration: fade }, '<')
                .set(previousItem, { color: '#eee', opacity: 1 }, '<')
                .to(slides[i - 1], { autoAlpha: 0, duration: fade }, '<');
            } else {
              gsap.set(item, { color: '#c20c97' });
              if (slides[i]) gsap.set(slides[i], { autoAlpha: 1 });
            }
          });

          if (fill) {
            tl2.to(
              fill,
              {
                scaleY: 1,
                transformOrigin: 'top left',
                ease: 'none',
                duration: tl2.duration(),
              },
              0
            );
          }

          tl2.to({}, { duration: 0.3 });

          if (contato) {
            tl2
              .set(contato, { visibility: 'visible' })
              .fromTo(
                contato,
                {
                  rotateX: 90,
                  scaleX: 0.5,
                  opacity: desktop ? 0.9 : 0.8,
                  transformOrigin: 'center center',
                  transformPerspective: 3000,
                },
                {
                  rotateX: 0,
                  scale: 1,
                  opacity: 1,
                  duration: desktop ? 1 : 0.7,
                }
              );
          }

          listItems.forEach((item, i) => {
            item.onclick = () => {
              const st = tl2.scrollTrigger;
              if (!st) return;
              const targetTime = i === 0 ? 0 : 0.5 * i + fade;
              const progress = gsap.utils.clamp(0, 1, targetTime / tl2.duration());
              const y = Math.ceil(st.start + progress * (st.end - st.start));
              window.scrollTo({ top: y, behavior: 'smooth' });
            };
          });
        }

        ScrollTrigger.sort();
        ScrollTrigger.refresh();

        return () => {
          splits.forEach((sp) => sp.revert());
          listItems.forEach((item) => {
            item.onclick = null;
          });
        };
      }
    );
  });
});
