// Carregado no <head>, sem defer: cobre a página nova desde o primeiro paint
// quando a navegação veio da cortina. transicao.js assume a cobertura depois.
(() => {
  try {
    const stamp = Number(sessionStorage.getItem('canedoweb:curtain'));
    sessionStorage.removeItem('canedoweb:curtain');
    if (!stamp || Date.now() - stamp > 10000) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const root = document.documentElement;
    const style = document.createElement('style');
    style.textContent = 'html.curtain-arrive::after{content:"Canedo Web";position:fixed;inset:0;z-index:2147483646;display:grid;place-items:center;'
      + 'background:radial-gradient(ellipse at 50% 0%,rgba(247,73,159,.24),rgba(62,5,36,.14) 42%,transparent 72%),radial-gradient(ellipse at 50% 100%,rgba(190,39,117,.2),transparent 64%),#07090e;'
      + "color:#f4f5fa;font:clamp(1.35rem,3vw,2.25rem)/1 'clash',sans-serif;letter-spacing:.04em}";
    document.head.appendChild(style);
    root.classList.add('curtain-arrive');
    // Se algum script externo travar, a página não fica presa atrás da cobertura.
    window.setTimeout(() => root.classList.remove('curtain-arrive'), 4000);
  } catch (_) {}
})();
