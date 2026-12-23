const projectSwitch = document.querySelector('.projetos-seletor');
const projectOptions = [...projectSwitch.querySelectorAll('button')].map(button => ({
    button,
    panel: document.getElementById(button.getAttribute('aria-controls')),
}));

function refreshProjectLayout() {
    if (!window.ScrollTrigger) return;

    const rootStyle = document.documentElement.style;
    const scrollBehavior = rootStyle.scrollBehavior;
    // ScrollTrigger measures the pinned section by moving the scroll position.
    rootStyle.scrollBehavior = 'auto';
    try {
        window.ScrollTrigger.refresh();
    } finally {
        rootStyle.scrollBehavior = scrollBehavior;
    }
}

function selectPortfolio(option) {
    for (const { button, panel } of projectOptions) {
        const active = button === option.button;
        button.setAttribute('aria-pressed', String(active));
        panel.hidden = !active;
    }
    document.dispatchEvent(new Event('portfolio:change'));
    refreshProjectLayout();
}

function projectFromHash() {
    const target = document.getElementById(location.hash.slice(1));
    return projectOptions.find(({ panel }) => target && panel.contains(target));
}

for (const option of projectOptions) {
    option.button.addEventListener('click', () => {
        const current = projectFromHash();
        if (current && current !== option) history.replaceState(null, '', '#projetos');
        selectPortfolio(option);
    });
}

selectPortfolio(projectFromHash() ?? projectOptions[0]);
projectSwitch.hidden = false;
window.addEventListener('hashchange', () => {
    const option = projectFromHash();
    if (!option) return;
    selectPortfolio(option);
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
});
