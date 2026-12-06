
/* Mobile home-screen installation. The native Android dialog requires a tap. */
(()=>{
    const ua=navigator.userAgent;
    const apple=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
    const android=/Android/i.test(ua);
    if((!apple&&!android)||!window.isSecureContext||!/^https?:$/.test(location.protocol))return;

    const root=document.documentElement;
    const standalone=matchMedia('(display-mode: standalone)');
    const preference='jeedex-install-prompt-v1';
    let installed=false, deferredPrompt=null, active=false, installing=false;
    const panel=document.createElement('aside');
    panel.className='mobile-install';
    panel.hidden=true;
    panel.setAttribute('aria-labelledby','mobile-install-title');
    panel.innerHTML=`<img class="mobile-install-icon" src="assets/icon-192.png" width="38" height="38" alt="">
        <div class="mobile-install-copy"><h2 id="mobile-install-title">Add JEEdex to your Home Screen</h2>
        <p class="mobile-install-help"></p><button type="button" class="mobile-install-action primary" hidden>Install JEEdex</button></div>
        <button type="button" class="mobile-install-close" aria-label="Dismiss installation prompt">×</button>`;
    document.body.append(panel);
    const help=panel.querySelector('.mobile-install-help');
    const action=panel.querySelector('.mobile-install-action');
    const close=panel.querySelector('.mobile-install-close');
    const isInstalled=()=>installed||standalone.matches||navigator.standalone===true;
    const remember=()=>{
        try{localStorage.setItem(preference,'dismissed')}catch{}
    };
    function render(){
        root.toggleAttribute('data-mobile-install',!isInstalled());
        panel.hidden=!active||isInstalled()||installing;
        action.hidden=!(android&&deferredPrompt);
        help.textContent=apple
            ? 'In Safari, tap Share, then Add to Home Screen. Turn on Open as Web App if shown, then tap Add.'
            : deferredPrompt
                ? 'Open JEEdex directly from your Home Screen.'
                : 'In Chrome, open the ⋮ menu, then tap Install app or Add to Home screen.';
    }
    function dismiss(){
        active=false;
        remember();
        render();
    }
    close.addEventListener('click',dismiss);
    action.addEventListener('click',async()=>{
        const prompt=deferredPrompt;
        if(!prompt||installing||isInstalled())return;
        deferredPrompt=null;
        installing=true;
        try{
            await prompt.prompt();
            const {outcome}=await prompt.userChoice;
            if(outcome==='accepted')installed=true;
            dismiss();
        }catch{
            // The browser may revoke an install event. Show the menu instructions.
            active=true;
        }finally{
            installing=false;
            render();
        }
    });
    if(android)window.addEventListener('beforeinstallprompt',event=>{
        event.preventDefault();
        deferredPrompt=event;
        render();
    });
    window.addEventListener('appinstalled',()=>{
        installed=true;
        deferredPrompt=null;
        dismiss();
    });
    if(standalone.addEventListener)standalone.addEventListener('change',render);
    else standalone.addListener(render);
    window.jeeMobileInstall={open(){
        if(isInstalled())return;
        active=true;
        render();
        close.focus({preventScroll:true});
    }};
    try{active=!localStorage.getItem(preference)}catch{active=true}
    render();
})();

