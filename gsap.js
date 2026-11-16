
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

window.addEventListener('load', () => {
  ScrollTrigger.refresh(true);
  setTimeout(() => window.scrollTo(0, 0), 50);
});

// Menu Mobile/Hamburguer
document.addEventListener('DOMContentLoaded', () => {
  const hamburguer = document.querySelector('.hamburguer');
  const logo = document.querySelector('.logo a')
  const navMenu = document.getElementById('navMenu');
  let menuOpen = false;
  let a = document.getElementById('a-menu')

  // Toggle menu (abrir/fechar)
  if (hamburguer) {
    hamburguer.addEventListener('click', (e) => {
      e.stopPropagation();
      menuOpen = !menuOpen;
      hamburguer.classList.toggle('active');
      if (window.innerWidth <= 768) logo.style.color = menuOpen ? 'black' : 'white';

      if (menuOpen) {
        gsap.to(navMenu, {
          right: 0,
          duration: 0.5,
          opacity: 1,
          backdropFilter: "blur(10px)",
          ease: "power1.out"
        });
      } else {
        gsap.to(navMenu, {
          right: '-100%',
          duration: 0.5,
          backdropFilter: "blur(50px)",
          ease: "power1.in"
        });
        document.body.style.overflow = 'auto';
      }
    });
  }

  // Fechar menu ao clicar fora dele
  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !hamburguer.contains(e.target) && menuOpen) {
      menuOpen = false;
      hamburguer.classList.remove('active');

      gsap.to(navMenu, {
        right: '-100%',
        duration: 0.4,
        ease: "power2.in"
      });
      document.body.style.overflow = 'auto';
    }
  });
});


document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger, SplitText);

  ScrollTrigger.config({ ignoreMobileResize: true });

  const mm = gsap.matchMedia();

  let split = SplitText.create(".split-txt", { type: "words, chars" });
  let splitLogo = SplitText.create(".split-logo", { type: "chars" });
  const list = document.querySelector(".list");
  const fill = document.querySelector(".fill");
  const listItems = gsap.utils.toArray("li", list);
  const slides = gsap.utils.toArray(".slide");

  function splitH2ScrollAnimation() {
    gsap.utils.toArray(".split-h2").forEach((h2) => {
      if (h2.closest(".contato")) return;
      const split = SplitText.create(h2, { type: "chars" });

      gsap.from(split.chars, {
        scrollTrigger: {
          trigger: h2,
          start: "top 85%",
          toggleActions: "play none play reverse"
        },
        opacity: 0,
        y: -50,
        stagger: 0.04,
        duration: 0.7,
        ease: "power2.out"
      });
    });
  }

  // Magnetismo + Preenchimento Líquido Direcional 100% GPU (Zero Layout Thrashing)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

  gsap.utils.toArray(".btn, .mensagem-btn").forEach((btn) => {
    let ink = btn.querySelector(".btn-ink");
    if (!ink) {
      ink = document.createElement("span");
      ink.className = "btn-ink";
      ink.setAttribute("aria-hidden", "true");
      btn.prepend(ink);
    }
    const icon = btn.querySelector("img, svg");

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
            ease: "power3.out",
            overwrite: true,
            force3D: true,
          }
        );

        if (icon) {
          gsap.fromTo(
            icon,
            { x: -2.5, y: 2.5 },
            { x: 0, y: 0, duration: 0.28, ease: "power3.out", overwrite: true, force3D: true }
          );
        }
      }
    });

    btn.addEventListener(
      "pointermove",
      (e) => {
        if (!xTo || !yTo || !cachedRect) return;
        const nx = (e.clientX - cachedRect.left - cachedRect.width * 0.5) / (cachedRect.width * 0.5);
        const ny = (e.clientY - cachedRect.top - cachedRect.height * 0.5) / (cachedRect.height * 0.5);
        xTo(gsap.utils.clamp(-7, 7, nx * 7));
        yTo(gsap.utils.clamp(-4.5, 4.5, ny * 4.5));
      },
      { passive: true }
    );

    btn.addEventListener("pointerleave", (e) => {
      if (!reduceMotion && cachedRect) {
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
    gsap.utils.toArray("[data-magnetic]:not(.btn):not(.mensagem-btn)").forEach((el) => {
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

  mm.add("(min-width: 769px)", () => {

    splitH2ScrollAnimation()

    const tl = gsap.timeline();

    tl.to(".hero-fundo", { opacity: 1, duration: 0.6 })
      .to(".header", { opacity: 1, duration: 0.6, ease: "power3.out" }, "-=0.3")
      .from(splitLogo.chars, {
        opacity: 0,
        y: -20,
        duration: 0.5,
        stagger: 0.03,
        ease: "power2.out"
      }, "<")
      .from(".img-logo", { y: 0, opacity: 0, duration: 0.7, ease: "power3.inOut" }, "<")
      .to(".heroH1", { y: 0, scale: 1, opacity: 1, duration: 0.7, ease: "power3.inOut" })
      .to(".heroP, .hero-btn", { opacity: 1, y: 0, duration: 0.5, ease: "power3.inOut", stagger: 0.08 }, "-=0.3")




    // SECTION SOBRE

    gsap.timeline({
      scrollTrigger: {
        trigger: ".sobre",
        start: "0% 90%",
        end: "95% 60%",
        toggleActions: "restart reverse restart reverse",
        scrub: 1,
        markers: false,
      }
    })
      .from(split.chars, {
        opacity: 0.3,
        duration: 2,
        stagger: 0.06,
        ease: "power2.out"
      });

    // SECTION PORTFOLIO
    gsap.timeline({
      scrollTrigger: {
        trigger: ".projetos",
        start: "10% 85%",
        end: "60% 40%",
        toggleActions: "restart reverse restart reverse",
        scrub: 1,
        markers: false,
      }
    })
      .from(".projeto-card", { y: 300, opacity: 0, scale: 0.5, stagger: 0.1 }, "<");

    //SECTION SERVICOS
    gsap.timeline({
      scrollTrigger: {
        trigger: ".servicos",
        start: "10% 85%",
        end: "60% 70%",
        toggleActions: "play none play reverse",
        scrub: 1,
        markers: false,
      }
    })
      .from(".list-child, .right", { y: 300, opacity: 0, duration: 1, scale: 0.5, stagger: 0.3 });


    // PIN SECTION - METODO FLOW


    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: ".div-pai",
        start: "top top",
        end: "+=" + listItems.length * 80 + "%",
        pin: true,
        scrub: 2
      }
    });

    // First element visible, set the marker
    fill &&
      gsap.set(fill, {
        scaleY: 1 / listItems.length,
        transformOrigin: "top left"
      });


    listItems.forEach((item, i) => {
      const previousItem = listItems[i - 1];
      if (previousItem) {
        tl2.set(item, { color: "#c20c97", opacity: 1 }, 0.5 * i)
          .to(
            slides[i],
            {
              autoAlpha: 1,
              duration: 0.4,
            },
            "<"
          )
          .set(previousItem, { color: "#eee", opacity: 1 }, "<")
          .to(
            slides[i - 1],
            {
              autoAlpha: 0,
              duration: 0.4,
            },
            "<"
          );
      } else {
        gsap.set(item, { color: "#c20c97" });
        gsap.set(slides[i], { autoAlpha: 1 });
      }
    });

    tl2.to(
      fill,
      {
        scaleY: 1,
        transformOrigin: "top left",
        ease: "none",
        duration: tl2.duration()
      },
      0
    ).to({}, { duration: 0.3 });

    //SECTION CONTATO
    tl2.fromTo(
      ".contato",
      {
        rotateX: 90,
        scaleX: 0.5,
        opacity: 0.9,
        transformOrigin: "center center",
        transformPerspective: 3000
      },
      {
        rotateX: 0,
        scale: 1,
        opacity: 1,
        duration: 1
      }
    );

    listItems.forEach((item, i) => {
      item.onclick = () => {
        const st = tl2.scrollTrigger;
        if (!st) return;
        const targetTime = i === 0 ? 0 : 0.5 * i + 0.08;
        const progress = gsap.utils.clamp(0, 1, targetTime / tl2.duration());
        const y = st.start + progress * (st.end - st.start);
        window.scrollTo({ top: y, behavior: "smooth" });
      };
    });
  });

  mm.add("(max-width: 768px)", () => {

    // HERO (simples e rápido)
    const tl = gsap.timeline();
    tl.to(".hero-fundo", { opacity: 1, duration: 0.6 })
      .to(".header", { opacity: 1, duration: 0.6, ease: "power3.out" }, ">")
      .from(".img-logo", { y: 0, opacity: 0, duration: 0.7, ease: "power3.inOut" }, "<")
      .to(".heroH1", { y: 0, scale: 1, opacity: 1, duration: 0.7, ease: "power3.inOut" }, ">")
      .to(".heroP, .hero-btn", { opacity: 1, y: 0, duration: 0.5, ease: "power3.inOut", stagger: 0.08 }, "-=0.3");

    // SECTION SOBRE

    gsap.timeline({
      scrollTrigger: {
        trigger: ".sobre",
        start: "0% 90%",
        end: "80% 60%",
        toggleActions: "restart reverse restart reverse",
        scrub: 0.3,
        markers: false,
      }
    })
      .from(split.words, {
        opacity: 0.3,
        duration: 1.2,
        stagger: 1,
        ease: "power2.out"
      });

    // SECTION PORTFOLIO
    gsap.timeline({
      scrollTrigger: {
        trigger: ".projetos",
        start: "10% 85%",
        end: "60% 40%",
        toggleActions: "restart reverse restart reverse",
        scrub: 0.3,
        markers: false,
      }
    })
      .from(".projetos-titulo", { x: -50, opacity: 0 })
      .from(".projeto-card", { y: 120, opacity: 0, scale: 0.9, duration: 0.6, stagger: 0.06 }, "<");

    //SECTION SERVICOS
    gsap.timeline({
      scrollTrigger: {
        trigger: ".servicos",
        start: "10% 85%",
        end: "80% 70%",
        toggleActions: "restart reverse restart reverse",
        scrub: 0.3,
        markers: false,
      }
    })
      .from(".servicos-titulo", { x: -100, opacity: 0 })
      .from(".list-child, .right", { y: 120, opacity: 0, duration: 0.7, scale: 0.9, stagger: 0.15 });


    // PIN SECTION - METODO FLOW


    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: ".div-pai",
        start: "top top",
        end: "+=" + listItems.length * 60 + "%",
        pin: true,
        scrub: 0.2
      }
    });

    // First element visible, set the marker
    fill &&
      gsap.set(fill, {
        scaleY: 1 / listItems.length,
        transformOrigin: "top left"
      });


    listItems.forEach((item, i) => {
      const previousItem = listItems[i - 1];
      if (previousItem) {
        tl2.set(item, { color: "#c20c97" }, 0.5 * i)
          .to(
            slides[i],
            {
              autoAlpha: 1,
              duration: 0.3,
            },
            "<"
          )
          .set(previousItem, { color: "#eee" }, "<")
          .to(
            slides[i - 1],
            {
              autoAlpha: 0,
              duration: 0.3,
            },
            "<"
          );
      } else {
        gsap.set(item, { color: "#c20c97" });
        gsap.set(slides[i], { autoAlpha: 1 });
      }
    });

    tl2.to(
      fill,
      {
        scaleY: 1,
        transformOrigin: "top left",
        ease: "none",
        duration: tl2.duration()
      },
      0
    ).to({}, { duration: 0.3 });

    //SECTION CONTATO
    tl2.fromTo(
      ".contato",
      {
        rotateX: 90,
        scaleX: 0.5,
        opacity: 0.8,
        transformOrigin: "center center",
        transformPerspective: 3000
      },
      {
        rotateX: 0,
        scale: 1,
        opacity: 1,
        duration: 0.7
      }
    );

    listItems.forEach((item, i) => {
      item.onclick = () => {
        const st = tl2.scrollTrigger;
        if (!st) return;
        const targetTime = i === 0 ? 0 : 0.5 * i + 0.08;
        const progress = gsap.utils.clamp(0, 1, targetTime / tl2.duration());
        const y = st.start + progress * (st.end - st.start);
        window.scrollTo({ top: y, behavior: "smooth" });
      };
    });
  });
});


