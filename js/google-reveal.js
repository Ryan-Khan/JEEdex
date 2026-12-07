(() => {
    let pendingAccount = null;
    let frame = 0;

    function maybeShow(){
        frame = 0;
        if (!pendingAccount) return;
        const account = window.jeeAccount;
        if (account?.info().user?.id !== pendingAccount){
            pendingAccount = null;
            return;
        }
        let saved;
        try { saved=JSON.parse(localStorage.getItem(account.storageKey())); }
        catch { return; }
        if (saved?.pokemonRevealed){
            pendingAccount = null;
            return;
        }
        if (document.hidden||!location.hash||location.hash==='#welcome'||!saved?.examYear||saved?.timer
            ||document.querySelector('dialog[open],.year-overlay')||document.documentElement.dataset.studying==='true') return;
        if (!window.jeePokemon?.open) return;
        pendingAccount = null;
        window.jeePokemon.open();
    }

    function queue(){
        if (pendingAccount&&!frame) frame=requestAnimationFrame(maybeShow);
    }

    window.addEventListener('jee-google-sign-in',()=>{
        pendingAccount=window.jeeAccount?.info().user?.id||null;
        queue();
    });
    for (const event of ['hashchange','jee-intro-complete','jee-account-status','jee-pokemon-state','jee-study-saved']){
        window.addEventListener(event,queue);
    }
    document.addEventListener('close',queue,true);
    document.addEventListener('visibilitychange',queue);
})();
