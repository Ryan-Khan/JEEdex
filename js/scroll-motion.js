/* Scroll progress is decorative. The named steps remain readable without motion. */
(() => {
    'use strict';

    const app = document.querySelector('#root');
    if (!app || !window.requestAnimationFrame || !window.matchMedia) return;

    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const revealItems = [
        '.studio-feature',
        '.studio-year',
        '.dashboard-page .section-heading',
        '.dashboard-page .card',
        '.roadmap-page .priority-group',
        '.roadmap-page .ranked-topic-list',
        '.focus-page .card',
        '.reward-page .card',
        '.account-page .card'
    ].join(',');
    const scanTargets = '.studio-hero,.studio-motion-showcase,.studio-credit,' + revealItems;
    let arrivals = new Map();
    let currentPage = null;
    let scrollFloor = 0;
    let hasScrolled = false;
    let hero = null;
    let showcase = null;
    let stage = null;
    let steps = [];
    let stageHeight = 0;
    let stageTop = 0;
    let stickyStage = false;
    let frame = 0;
    let refreshNeeded = true;
    let heroPass = null;
    let showcasePass = null;
    let activeStep = null;
    let timerText = null;
    let xpText = null;
    let credit = null;
    let creditPass = null;

    const enabled = () => !reduceMotion.matches && root.dataset.motion !== 'off';
    const clamp = progress => Math.min(1, Math.max(0, progress));

    function schedule(refresh = false) {
        refreshNeeded = refreshNeeded || refresh;
        if (!frame && !document.hidden) frame = window.requestAnimationFrame(update);
    }

    const sizeChanges = typeof ResizeObserver === 'function' ?
        new ResizeObserver(() => schedule(true)) : null;

    function measureStage() {
        if (!showcase || !stage) return;
        const header = app.querySelector('.app-shell > header');
        const nav = header?.querySelector('.navlinks');
        stageTop = (header?.offsetHeight || 0) + 16;
        stageHeight = stage.offsetHeight;
        const navSpace = nav && getComputedStyle(nav).position === 'fixed' ? nav.offsetHeight : 0;
        const visibleHeight = window.visualViewport?.height || window.innerHeight;
        stickyStage = stageHeight > 0 && stageHeight + stageTop + navSpace + 16 <= visibleHeight;
        showcase.style.setProperty('--studio-motion-top', stageTop + 'px');
        showcase.style.setProperty('--studio-motion-stage-size', stageHeight + 'px');
        showcase.toggleAttribute('data-motion-sticky', stickyStage);
    }

    function refresh() {
        const page = app.querySelector('#app-main');
        if (currentPage !== page) {
            currentPage = page;
            scrollFloor = window.scrollY;
            hasScrolled = false;
            arrivals = new Map();
        }
        const nextCredit = app.querySelector('.studio-credit');
        if (credit !== nextCredit) {
            credit = nextCredit;
            creditPass = null;
        }
        const nextHero = app.querySelector('.studio-hero');
        const nextShowcase = app.querySelector('.studio-motion-showcase');
        const nextStage = nextShowcase?.querySelector('.studio-motion-stage') || null;
        if (hero !== nextHero) {
            hero = nextHero;
            heroPass = null;
        }
        if (showcase !== nextShowcase || stage !== nextStage) {
            sizeChanges?.disconnect();
            showcase = nextShowcase;
            stage = nextStage;
            showcasePass = null;
            activeStep = null;
            steps = showcase ? [...showcase.querySelectorAll('.studio-motion-step')] : [];
            timerText = showcase?.querySelector('.studio-motion-focus strong');
            xpText = showcase?.querySelector('.studio-motion-grow strong');
            if (stage) sizeChanges?.observe(stage);
            showcase?.querySelectorAll('.studio-motion-scene').forEach((scene, index) => {
                scene.dataset.motionScene = String(index);
            });
        }

        for (const item of arrivals.keys()) if(!item.isConnected)arrivals.delete(item);
        for (const item of app.querySelectorAll(revealItems)) {
            if (!arrivals.has(item)) {
                const alreadyVisible = item.getBoundingClientRect().top < window.innerHeight-12;
                arrivals.set(item,alreadyVisible?1:null);
            }
        }
        measureStage();
    }

    function update() {
        frame = 0;
        if (!enabled()) return;
        if (refreshNeeded) {
            refreshNeeded = false;
            refresh();
        }

        scrollFloor=Math.min(scrollFloor,window.scrollY);
        hasScrolled=hasScrolled||window.scrollY-scrollFloor>=28;
        if(!hasScrolled)return;
        const viewport = window.innerHeight;
        const arrivalsChanged=[];
        for(const [item,previous] of arrivals){
            if(previous===1)continue;
            const top=item.getBoundingClientRect().top-(previous===null?0:22*(1-previous));
            if(top>=viewport-12&&previous===null)continue;
            const progress=clamp((viewport-12-top)/Math.min(160,viewport*.24));
            if(progress!==previous)arrivalsChanged.push([item,progress]);
        }
        const heroRect = hero?.getBoundingClientRect();
        const showcaseRect = showcase?.getBoundingClientRect();
        const creditRect = credit?.getBoundingClientRect();
        for(const [item,progress] of arrivalsChanged){
            arrivals.set(item,progress);
            item.classList.add('studio-arrived');
            item.style.setProperty('--studio-arrival',progress.toFixed(4));
        }
        if (creditRect?.height) {
            const scroll = document.scrollingElement;
            const remaining = scroll.scrollHeight - scroll.scrollTop - scroll.clientHeight;
            const revealDistance = Math.max(1,(credit.parentElement?.offsetHeight||creditRect.height)*.9);
            const progress = clamp(1 - remaining / revealDistance).toFixed(4);
            if (progress !== creditPass) {
                creditPass = progress;
                credit.style.setProperty('--credit-progress',progress);
            }
        }
        if (heroRect?.height) {
            const progress = clamp((window.scrollY-scrollFloor-28) / (heroRect.height * 0.78)).toFixed(4);
            if (progress !== heroPass) {
                heroPass = progress;
                hero.style.setProperty('--studio-hero-pass', progress);
            }
        }
        if (!showcaseRect?.height) return;
        const anchor = stickyStage ? stageTop : viewport * 0.53;
        const distance = stickyStage ?
            showcaseRect.height - stageHeight : Math.min(showcaseRect.height * 0.7, viewport * 0.76);
        const progress = clamp((anchor - showcaseRect.top) / Math.max(1, distance));
        const serialized = progress.toFixed(4);
        if (serialized !== showcasePass) {
            showcasePass = serialized;
            showcase.style.setProperty('--studio-scroll-progress', serialized);
            const focus = clamp(progress * 3 - 1);
            const grow = clamp(progress * 3 - 2);
            showcase.style.setProperty('--studio-focus-progress', focus.toFixed(3));
            showcase.style.setProperty('--studio-grow-progress', grow.toFixed(3));
            const remaining = 1500 - Math.round(24 * focus);
            if (timerText) timerText.textContent = Math.floor(remaining / 60) + ':' + String(remaining % 60).padStart(2, '0');
            if (xpText) xpText.textContent = '+' + Math.round(25 * grow) + ' XP';
        }
        const nextStep = Math.min(2, Math.floor(progress * 3));
        if (nextStep !== activeStep) {
            activeStep = nextStep;
            showcase.dataset.motionStep = String(nextStep);
            steps.forEach((step, index) => {
                if (index === nextStep) step.dataset.motionActive = 'true';
                else delete step.dataset.motionActive;
                if (index < nextStep) step.dataset.motionPast = 'true';
                else delete step.dataset.motionPast;
            });
        }
    }

    function updatePreference() {
        const showMotion = enabled();
        root.toggleAttribute('data-studio-scroll-motion', showMotion);
        if (showMotion) {
            schedule(true);
            return;
        }
        if (frame) window.cancelAnimationFrame(frame);
        frame = 0;
        for(const item of arrivals.keys()){
            item.classList.remove('studio-arrived');
            item.style.removeProperty('--studio-arrival');
        }
        arrivals.clear();
        hasScrolled=false;
        scrollFloor=window.scrollY;
        sizeChanges?.disconnect();
        showcase?.removeAttribute('data-motion-sticky');
        showcase?.removeAttribute('data-motion-step');
        showcase?.style.removeProperty('--studio-scroll-progress');
        showcase?.style.removeProperty('--studio-focus-progress');
        showcase?.style.removeProperty('--studio-grow-progress');
        credit?.style.removeProperty('--credit-progress');
        creditPass = null;
        if (timerText) timerText.textContent = '25:00';
        if (xpText) xpText.textContent = '+25 XP';
        steps.forEach(step => {
            delete step.dataset.motionActive;
            delete step.dataset.motionPast;
        });
        stage = null;
    }

    if (typeof MutationObserver === 'function') {
        new MutationObserver(records => {
            // React remounts route pages and can add groups after a chapter filter.
            for (const record of records) {
                if ([...record.addedNodes, ...record.removedNodes].some(node =>
                    node.nodeType === 1 && (node.matches(scanTargets) || node.querySelector(scanTargets)))) {
                    schedule(true);
                    break;
                }
            }
        }).observe(app, { childList: true, subtree: true });
        new MutationObserver(updatePreference).observe(root, { attributes: true, attributeFilter: ['data-motion'] });
    }

    window.addEventListener('scroll', () => schedule(), { passive: true });
    window.addEventListener('resize', () => schedule(true), { passive: true });
    window.visualViewport?.addEventListener('resize', () => schedule(true), { passive: true });
    window.addEventListener('hashchange', () => schedule(true));
    window.addEventListener('pageshow', () => schedule(true));
    document.addEventListener('visibilitychange', () => schedule(true));
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', updatePreference);
    else reduceMotion.addListener?.(updatePreference);

    updatePreference();
})();
