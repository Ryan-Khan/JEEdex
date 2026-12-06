/* Static portraits are independent of the optional online animation sheets. */
(() => {
    'use strict';

    const rawRoot = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/';
    const cdnRoot = 'https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/';
    const unavailable = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAVUlEQVR42mNgGAWjAA10Lwz4T0tMlAMkleVpgkcdMHwccPtXM1Y8/B2Ay0JiHTL0HUCqw4a/AwYsFwy4A0i1ePg5YLQuGE0Do2lg+DtgQJvlo2DEAQAN3enWaga4fwAAAABJRU5ErkJggg==';
    const portraits = window.JEE_POKEMON_PORTRAITS || {};

    function sources(value) {
        const id = Number(value);
        if (!Number.isSafeInteger(id) || id === 0) return [unavailable];

        const embedded = portraits[id];
        const local = embedded ? ['data:image/png;base64,' + embedded] : [];
        const path = (id < 0 ? 'shiny/' : '') + Math.abs(id) + '.png';
        const remote = navigator.onLine === false ? [] : [
            rawRoot + path,
            cdnRoot + path
        ];
        return [...local, ...remote, unavailable];
    }

    function url(id) {
        return sources(id)[0];
    }

    function setPortrait(img, id) {
        img.dataset.pokemonSprite = String(id);
        img.src = url(id);
    }

    // Error capture covers both React and the companion panel’s native image nodes.
    document.addEventListener('error', event => {
        const image = event.target;
        if (!(image instanceof HTMLImageElement) || !('pokemonSprite' in image.dataset)) return;
        const current = image.getAttribute('src');
        if (current === unavailable) return;
        const candidates = sources(image.dataset.pokemonSprite);
        const next = candidates.indexOf(current) + 1;
        image.src = next > 0 && candidates[next] ? candidates[next] : unavailable;
    }, true);

    window.addEventListener('online', () => {
        document.querySelectorAll('img[data-pokemon-sprite]').forEach(image => {
            if (image.getAttribute('src') === unavailable) setPortrait(image, image.dataset.pokemonSprite);
        });
    });

    window.jeePokemonMedia = Object.freeze({url, setPortrait});
})();
