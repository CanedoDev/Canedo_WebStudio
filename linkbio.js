/**
 * CANEDO WEB STUDIO — LINKBIO & HUB INTERATIVO (GSAP 3.13)
 * Arquitetura Single-Screen (100dvh Sem Scroll) + Microfísica + Narrativa
 */

document.addEventListener("DOMContentLoaded", () => {
  const hasGSAP = typeof window.gsap !== "undefined";
  if (!hasGSAP) return;

  if (typeof window.SplitText !== "undefined") {
    gsap.registerPlugin(SplitText);
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

  /* ========================================================================
     1. RELÓGIO AO VIVO (PETRÓPOLIS / BRT UTC-3)
     ======================================================================== */
  const clockEl = document.getElementById("liveClock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(now);
      clockEl.textContent = `${formatted} BRT`;
      clockEl.setAttribute("datetime", formatted);
    } catch (_) {
      const now = new Date();
      clockEl.textContent = `${now.toTimeString().slice(0, 8)} BRT`;
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  /* ========================================================================
     2. TOAST DE FEEDBACK REUTILIZÁVEL
     ======================================================================== */
  const toastEl = document.getElementById("canedoToast");
  const toastMsgEl = document.getElementById("canedoToastMsg");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl || !toastMsgEl) return;
    toastMsgEl.textContent = message;
    toastEl.setAttribute("aria-hidden", "false");
    toastEl.classList.add("show");

    if (toastTimer) clearTimeout(toastTimer);
    gsap.killTweensOf(toastEl);

    gsap.fromTo(
      toastEl,
      { autoAlpha: 0, y: 20, scale: 0.94 },
      { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: "power3.out" }
    );

    toastTimer = setTimeout(() => {
      gsap.to(toastEl, {
        autoAlpha: 0,
        y: 16,
        scale: 0.96,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          toastEl.setAttribute("aria-hidden", "true");
          toastEl.classList.remove("show");
        },
      });
    }, 2400);
  }

  /* ========================================================================
     3. TIMELINE DE ABERTURA CINEMÁTICA & REPLAY
     ======================================================================== */
  const circuitPaths = document.querySelectorAll(".circuit-path");
  circuitPaths.forEach((path) => {
    try {
      const length = path.getTotalLength();
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: reduceMotion ? 0 : length });
    } catch (_) {}
  });

  let entranceTl = null;

  function playEntranceTimeline(isReplay = false) {
    if (reduceMotion) {
      gsap.set(".linkbio-hud, .bento-cell, .linkbio-footer, .portrait-stage, .linkbio-action", {
        autoAlpha: 1,
        clearProps: "transform,filter",
      });
      return;
    }

    if (entranceTl) {
      entranceTl.kill();
    }

    const cells = gsap.utils.toArray(".bento-cell");
    const actions = gsap.utils.toArray(".linkbio-action");
    const indices = gsap.utils.toArray(".card-index");

    entranceTl = gsap.timeline({
      defaults: { ease: "power4.out" },
    });

    // Reset estados para entrada limpa (100% GPU compositor: y, scale, autoAlpha — sem blur dinâmico)
    gsap.set(".linkbio-hud", { y: -18, autoAlpha: 0 });
    gsap.set(cells, { y: 24, scale: 0.96, autoAlpha: 0 });
    gsap.set(".portrait-stage", { scale: 0.88, autoAlpha: 0 });
    gsap.set(actions, { autoAlpha: 0 });
    gsap.set(".linkbio-footer", { y: 12, autoAlpha: 0 });

    circuitPaths.forEach((path) => {
      try {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      } catch (_) {}
    });

    entranceTl
      .fromTo(
        ".linkbio-disco-base, .linkbio-disco-pulse",
        { scale: 1.04, autoAlpha: 0 },
        { scale: 1, autoAlpha: 0.88, duration: 0.8, ease: "power3.out" },
        0
      )
      .to(
        circuitPaths,
        { strokeDashoffset: 0, duration: 1.1, stagger: 0.1, ease: "power3.inOut" },
        0.05
      )
      .to(
        ".linkbio-hud",
        { y: 0, autoAlpha: 1, duration: 0.6 },
        0.1
      )
      .to(
        cells,
        {
          y: 0,
          scale: 1,
          autoAlpha: 1,
          duration: 0.72,
          stagger: 0.055,
          clearProps: "scale,y",
        },
        0.16
      )
      .to(
        ".portrait-stage",
        { scale: 1, autoAlpha: 1, duration: 0.65, ease: "back.out(1.35)" },
        0.28
      )
      .fromTo(
        indices,
        { y: -8, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.04 },
        0.34
      )
      .to(
        actions,
        { autoAlpha: 1, duration: 0.45, stagger: 0.04 },
        0.38
      )
      .to(
        ".linkbio-footer",
        { y: 0, autoAlpha: 1, duration: 0.5 },
        0.48
      );

    if (isReplay) {
      showToast("✦ Coreografia de abertura reproduzida");
    }
  }

  playEntranceTimeline(false);

  const replayBtn = document.getElementById("replayMotionBtn");
  if (replayBtn) {
    replayBtn.addEventListener("click", () => playEntranceTimeline(true));
  }

  /* ========================================================================
     4. ORBES AMBIENTAIS & PARALLAX DE CAMADAS POR PONTEIRO
     ======================================================================== */
  if (!reduceMotion) {
    gsap.to("#blobPink", { xPercent: -14, yPercent: 16, duration: 9, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to("#blobWine", { xPercent: 16, yPercent: -12, duration: 11, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to("#blobMauve", { xPercent: 12, yPercent: 18, duration: 8.5, repeat: -1, yoyo: true, ease: "sine.inOut" });

    if (!isCoarsePointer) {
      const parallaxLayers = gsap.utils.toArray("[data-mouse-depth]").map((layer) => ({
        depth: Number(layer.dataset.mouseDepth || 0.02),
        xTo: gsap.quickTo(layer, "x", { duration: 0.9, ease: "power3.out" }),
        yTo: gsap.quickTo(layer, "y", { duration: 0.9, ease: "power3.out" }),
      }));

      window.addEventListener(
        "pointermove",
        (e) => {
          const cx = e.clientX - window.innerWidth / 2;
          const cy = e.clientY - window.innerHeight / 2;
          parallaxLayers.forEach(({ depth, xTo, yTo }) => {
            xTo(cx * depth);
            yTo(cy * depth);
          });
        },
        { passive: true }
      );
    }
  }

  /* ========================================================================
     5. SPOTLIGHT POR CARD SOB HOVER (CACHED RECT + RAF, ZERO LAYOUT THRASHING)
     ======================================================================== */
  const allCells = gsap.utils.toArray(".bento-cell");

  if (!isCoarsePointer) {
    allCells.forEach((cell) => {
      const card = cell.querySelector(".linkbio-card");
      if (!card) return;

      let cardRect = null;
      let rafId = 0;
      let latestX = 0;
      let latestY = 0;

      function applySpotlight() {
        rafId = 0;
        if (!cardRect) return;
        card.style.setProperty("--spot-x", `${(latestX - cardRect.left) | 0}px`);
        card.style.setProperty("--spot-y", `${(latestY - cardRect.top) | 0}px`);
      }

      cell.addEventListener("pointerenter", (e) => {
        cardRect = card.getBoundingClientRect();
        latestX = e.clientX;
        latestY = e.clientY;
        applySpotlight();
      });

      cell.addEventListener(
        "pointermove",
        (e) => {
          if (!cardRect) return;
          latestX = e.clientX;
          latestY = e.clientY;
          if (!rafId) {
            rafId = requestAnimationFrame(applySpotlight);
          }
        },
        { passive: true }
      );

      cell.addEventListener("pointerleave", () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        cardRect = null;
      });
    });
  }

  /* ========================================================================
     6. MAGNETISMO 120FPS + TINTA LÍQUIDA GPU (.linkbio-action & [data-magnetic])
     ======================================================================== */
  gsap.utils.toArray(".linkbio-action").forEach((btn) => {
    const ink = btn.querySelector(".action-ink");
    const iconSvg = btn.querySelector(".linkbio-action-icon svg");

    let cachedRect = null;
    let xTo = null;
    let yTo = null;

    function measureBaseRect() {
      const r = btn.getBoundingClientRect();
      const currX = Number(gsap.getProperty(btn, "x")) || 0;
      const currY = Number(gsap.getProperty(btn, "y")) || 0;
      cachedRect = {
        left: r.left - currX,
        top: r.top - currY,
        width: r.width || 1,
        height: r.height || 1,
      };
    }

    btn.addEventListener("pointerenter", (e) => {
      measureBaseRect();

      if (!reduceMotion && !isCoarsePointer && !xTo) {
        xTo = gsap.quickTo(btn, "x", { duration: 0.18, ease: "power3.out" });
        yTo = gsap.quickTo(btn, "y", { duration: 0.18, ease: "power3.out" });
      }

      if (ink && !reduceMotion && cachedRect) {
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
            ease: "power3.out",
            overwrite: true,
            force3D: true,
          }
        );
      }

      if (iconSvg && !reduceMotion) {
        gsap.fromTo(
          iconSvg,
          { x: -2.5, y: 2.5 },
          { x: 0, y: 0, duration: 0.28, ease: "power3.out", overwrite: true, force3D: true }
        );
      }
    });

    btn.addEventListener(
      "pointermove",
      (e) => {
        if (!xTo || !yTo || !cachedRect) return;
        const nx = (e.clientX - cachedRect.left - cachedRect.width * 0.5) / (cachedRect.width * 0.5);
        const ny = (e.clientY - cachedRect.top - cachedRect.height * 0.5) / (cachedRect.height * 0.5);
        xTo(gsap.utils.clamp(-7, 7, nx * 7));
        yTo(gsap.utils.clamp(-4, 4, ny * 4));
      },
      { passive: true }
    );

    btn.addEventListener("pointerleave", (e) => {
      if (ink && !reduceMotion && cachedRect) {
        const localX = gsap.utils.clamp(0, cachedRect.width, e.clientX - cachedRect.left);
        const localY = gsap.utils.clamp(0, cachedRect.height, e.clientY - cachedRect.top);
        gsap.to(ink, {
          x: localX,
          y: localY,
          scale: 0,
          duration: 0.26,
          ease: "power2.out",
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
    gsap.utils.toArray("[data-magnetic]:not(.linkbio-action)").forEach((el) => {
      let cachedRect = null;
      let xTo = null;
      let yTo = null;

      el.addEventListener("pointerenter", () => {
        const r = el.getBoundingClientRect();
        const currX = Number(gsap.getProperty(el, "x")) || 0;
        const currY = Number(gsap.getProperty(el, "y")) || 0;
        cachedRect = {
          left: r.left - currX,
          top: r.top - currY,
          width: r.width || 1,
          height: r.height || 1,
        };
        if (!xTo) {
          xTo = gsap.quickTo(el, "x", { duration: 0.18, ease: "power3.out" });
          yTo = gsap.quickTo(el, "y", { duration: 0.18, ease: "power3.out" });
        }
      });

      el.addEventListener(
        "pointermove",
        (e) => {
          if (!xTo || !yTo || !cachedRect) return;
          const nx = (e.clientX - cachedRect.left - cachedRect.width * 0.5) / (cachedRect.width * 0.5);
          const ny = (e.clientY - cachedRect.top - cachedRect.height * 0.5) / (cachedRect.height * 0.5);
          xTo(gsap.utils.clamp(-6, 6, nx * 6));
          yTo(gsap.utils.clamp(-4, 4, ny * 4));
        },
        { passive: true }
      );

      el.addEventListener("pointerleave", () => {
        if (xTo && yTo) {
          xTo(0);
          yTo(0);
        }
        cachedRect = null;
      });
    });
  }

  /* ========================================================================
     7. FLIP 3D DO RETRATO (CANEDO PORTRAIT ↔ BASTIDORES)
     ======================================================================== */
  const portraitStage = document.getElementById("portraitStage");
  const portraitCoin = document.getElementById("portraitCoin");
  const flipPortraitBtn = document.getElementById("flipPortraitBtn");
  let portraitFlipped = false;

  function togglePortraitFlip(e) {
    if (e) e.stopPropagation();
    if (!portraitCoin) return;
    portraitFlipped = !portraitFlipped;
    portraitCoin.classList.toggle("is-flipped", portraitFlipped);
    if (portraitStage) {
      portraitStage.setAttribute("aria-pressed", String(portraitFlipped));
    }

    gsap.to(portraitCoin, {
      rotationY: portraitFlipped ? 180 : 0,
      duration: reduceMotion ? 0.01 : 0.82,
      ease: "back.out(1.35)",
      overwrite: "auto",
    });

    showToast(
      portraitFlipped
        ? "Retrato 02 · Bastidores Enzo Canedo"
        : "Retrato 01 · Direção Canedo Web Studio"
    );
  }

  if (portraitStage) {
    portraitStage.addEventListener("click", togglePortraitFlip);
    portraitStage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        togglePortraitFlip(e);
      }
    });
  }
  if (flipPortraitBtn) {
    flipPortraitBtn.addEventListener("click", togglePortraitFlip);
  }

  /* ========================================================================
     8. MARQUEE CINÉTICO CONTÍNUO (CARD 01)
     ======================================================================== */
  const marqueeTrack = document.getElementById("marqueeTrack");
  if (marqueeTrack && !reduceMotion) {
    const marqueeTween = gsap.to(marqueeTrack, {
      xPercent: -50,
      duration: 18,
      ease: "none",
      repeat: -1,
    });

    const identityCell = document.querySelector(".bento-cell--identity");
    if (identityCell) {
      identityCell.addEventListener("pointerenter", () => gsap.to(marqueeTween, { timeScale: 1.8, duration: 0.4 }));
      identityCell.addEventListener("pointerleave", () => gsap.to(marqueeTween, { timeScale: 1, duration: 0.4 }));
    }
  }

  /* ========================================================================
     9. SHOWCASE INTERATIVO DE CASES (MÉTODO FLOW 01–04)
     ======================================================================== */
  const showcaseTabs = gsap.utils.toArray(".showcase-tab");
  const showcaseSlides = gsap.utils.toArray(".showcase-slide");
  const showcaseFill = document.getElementById("showcaseFill");
  const siteShowcase = document.getElementById("siteShowcase");
  const showcaseViewport = document.getElementById("showcaseViewport");
  const activeTagEl = document.getElementById("showcaseActiveTag");
  const activeTitleEl = document.getElementById("showcaseActiveTitle");
  const activeLinkEl = document.getElementById("showcaseActiveLink");
  let activeCaseIndex = 0;
  let caseTimer = null;

  function updateBrowserHeader(slide) {
    if (!slide) return;
    const tag = slide.dataset.tag || "";
    const title = slide.dataset.title || "";
    const url = slide.dataset.url || "https://canedoweb.vercel.app";

    if (activeTagEl) activeTagEl.textContent = tag;
    if (activeTitleEl) activeTitleEl.textContent = title;
    if (activeLinkEl) activeLinkEl.setAttribute("href", url);

    if (!reduceMotion && activeTitleEl) {
      gsap.fromTo(
        [activeTagEl, activeTitleEl].filter(Boolean),
        { y: 6, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.28, stagger: 0.03, ease: "power2.out", overwrite: "auto" }
      );
    }
  }

  function setActiveCase(nextIndex, isUserAction = false) {
    const total = showcaseSlides.length;
    if (!total) return;
    const targetIndex = ((nextIndex % total) + total) % total;

    if (isUserAction) {
      startCaseAutoCycle();
    }

    const prevSlide = showcaseSlides[activeCaseIndex];
    const nextSlide = showcaseSlides[targetIndex];

    showcaseTabs.forEach((tab, idx) => {
      const isActive = idx === targetIndex;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    if (showcaseFill) {
      gsap.to(showcaseFill, {
        scaleY: (targetIndex + 1) / total,
        duration: reduceMotion ? 0.01 : 0.42,
        ease: "power3.out",
        overwrite: "auto",
      });
    }

    if (targetIndex === activeCaseIndex) {
      if (isUserAction && !reduceMotion && nextSlide) {
        const img = nextSlide.querySelector("img");
        if (img) {
          gsap.fromTo(img, { scale: 1.05 }, { scale: 1, duration: 0.35, ease: "power2.out", overwrite: "auto" });
        }
      }
      return;
    }

    activeCaseIndex = targetIndex;
    updateBrowserHeader(nextSlide);

    // Limpa qualquer animação anterior em todos os slides para evitar sobreposição
    gsap.killTweensOf(showcaseSlides);
    showcaseSlides.forEach((s) => {
      const sImg = s.querySelector("img");
      if (sImg) gsap.killTweensOf(sImg);
      if (s !== prevSlide && s !== nextSlide) {
        s.classList.remove("active");
        gsap.set(s, { autoAlpha: 0, zIndex: 0, clipPath: "inset(0 0 0% 0)" });
      }
    });

    if (reduceMotion) {
      if (prevSlide) {
        prevSlide.classList.remove("active");
        gsap.set(prevSlide, { autoAlpha: 0, zIndex: 0 });
      }
      nextSlide.classList.add("active");
      gsap.set(nextSlide, { autoAlpha: 1, zIndex: 2, clipPath: "none" });
      return;
    }

    const nextImg = nextSlide.querySelector("img");

    if (prevSlide) {
      gsap.set(prevSlide, { zIndex: 1, autoAlpha: 1, clipPath: "inset(0 0 0% 0)" });
    }
    nextSlide.classList.add("active");
    gsap.set(nextSlide, { zIndex: 2, autoAlpha: 1 });

    gsap.fromTo(
      nextSlide,
      { clipPath: "inset(0 0 100% 0)" },
      {
        clipPath: "inset(0 0 0% 0)",
        duration: 0.55,
        ease: "power4.out",
        overwrite: "auto",
        onComplete: () => {
          showcaseSlides.forEach((s, i) => {
            if (i !== activeCaseIndex) {
              s.classList.remove("active");
              gsap.set(s, { autoAlpha: 0, zIndex: 0 });
            }
          });
        },
      }
    );

    if (nextImg) {
      gsap.fromTo(
        nextImg,
        { scale: 1.1 },
        { scale: 1, duration: 0.68, ease: "power3.out", overwrite: "auto" }
      );
    }
  }

  function startCaseAutoCycle() {
    stopCaseAutoCycle();
    if (reduceMotion) return;
    caseTimer = setInterval(() => {
      setActiveCase(activeCaseIndex + 1, false);
    }, 4200);
  }

  function stopCaseAutoCycle() {
    if (caseTimer) {
      clearInterval(caseTimer);
      caseTimer = null;
    }
  }

  showcaseTabs.forEach((tab) => {
    const idx = Number(tab.dataset.caseIndex || 0);
    tab.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      setActiveCase(idx, true);
    });
  });

  if (showcaseViewport) {
    showcaseViewport.addEventListener("click", () => setActiveCase(activeCaseIndex + 1, true));
    showcaseViewport.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setActiveCase(activeCaseIndex + 1, true);
      }
    });
  }

  if (siteShowcase) {
    siteShowcase.addEventListener("pointerenter", stopCaseAutoCycle);
    siteShowcase.addEventListener("pointerleave", startCaseAutoCycle);
  }

  startCaseAutoCycle();

  /* ========================================================================
     10. SELETOR DE ASSUNTO DO WHATSAPP (.wa-chip)
     ======================================================================== */
  const waChips = gsap.utils.toArray(".wa-chip");
  const whatsappAction = document.getElementById("whatsappAction");
  const whatsappActionLabel = document.getElementById("whatsappActionLabel");

  waChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      waChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");

      const topic = chip.dataset.waTopic || "Projeto";
      const msg = chip.dataset.waMsg || "Olá Enzo, gostaria de conversar sobre um projeto.";
      const url = `https://wa.me/5524988100625?text=${encodeURIComponent(msg)}`;

      if (whatsappAction) {
        whatsappAction.setAttribute("href", url);
      }

      if (whatsappActionLabel) {
        if (!reduceMotion) {
          gsap.fromTo(
            whatsappActionLabel,
            { y: 10, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.3,
              ease: "power3.out",
              onStart: () => {
                whatsappActionLabel.textContent = `Iniciar conversa · ${topic}`;
              },
            }
          );
        } else {
          whatsappActionLabel.textContent = `Iniciar conversa · ${topic}`;
        }
      }
    });
  });

  /* ========================================================================
     11. COPIAR E-MAIL COM 1 CLIQUE & ATALHO [C]
     ======================================================================== */
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyEmailText = document.getElementById("copyEmailText");

  async function copyEmailToClipboard() {
    const email = (copyEmailBtn && copyEmailBtn.dataset.email) || "canedodeveloper@gmail.com";
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const temp = document.createElement("textarea");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
    } catch (_) {}

    if (copyEmailBtn && copyEmailText) {
      copyEmailBtn.classList.add("copied");
      copyEmailText.textContent = "✓ Copiado";
      setTimeout(() => {
        copyEmailBtn.classList.remove("copied");
        copyEmailText.textContent = "Copiar";
      }, 2200);
    }

    showToast(`✓ E-mail copiado: ${email}`);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", copyEmailToClipboard);
  }

  /* ========================================================================
     12. ATALHOS DE TECLADO (1–5, C, F, R)
     ======================================================================== */
  window.addEventListener("keydown", (e) => {
    if (e.target && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    const key = e.key.toLowerCase();
    if (key === "c") {
      e.preventDefault();
      copyEmailToClipboard();
    } else if (key === "f") {
      e.preventDefault();
      togglePortraitFlip();
    } else if (key === "r") {
      e.preventDefault();
      playEntranceTimeline(true);
    } else if (["1", "2", "3", "4", "5"].includes(key)) {
      const idx = Number(key);
      const cell = document.querySelector(`.bento-cell[data-cell-index="${idx}"]`);
      if (!cell) return;
      const card = cell.querySelector(".linkbio-card");
      const primaryLink = cell.querySelector("a.linkbio-action") || cell.querySelector("button");
      if (card && !reduceMotion) {
        gsap.fromTo(card, { scale: 0.97 }, { scale: 1, duration: 0.35, ease: "back.out(2)" });
      }
      if (primaryLink) {
        primaryLink.focus();
      }
    }
  });

  /* ========================================================================
     13. CURSOR CONTEXTUAL ÚNICO (WEB-INTERACTIONS / PHYSICS.MD)
     ======================================================================== */
  const cursor = document.getElementById("canedoCursor");
  const cursorLabel = document.getElementById("canedoCursorLabel");

  if (cursor && !reduceMotion && !isCoarsePointer) {
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.14, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.14, ease: "power3.out" });
    let cursorVisible = false;

    window.addEventListener(
      "pointermove",
      (e) => {
        if (!cursorVisible) {
          cursorVisible = true;
          gsap.to(cursor, { autoAlpha: 1, duration: 0.25 });
        }
        xTo(e.clientX);
        yTo(e.clientY);
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      cursorVisible = false;
      gsap.to(cursor, { autoAlpha: 0, duration: 0.25 });
    });

    gsap.utils.toArray("[data-cursor-label]").forEach((target) => {
      target.addEventListener("pointerenter", () => {
        const text = target.dataset.cursorLabel || "";
        if (cursorLabel) cursorLabel.textContent = text;
        cursor.classList.toggle("has-label", Boolean(text));
      });

      target.addEventListener("pointerleave", () => {
        cursor.classList.remove("has-label");
        if (cursorLabel) cursorLabel.textContent = "";
      });
    });
  }
});

