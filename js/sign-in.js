/* Accessible native modal. Authentication remains in account.js. */
(()=>{'use strict';let opener=null,locked=false,request=null;
const dialog=document.createElement('dialog');dialog.className='auth-dialog';dialog.setAttribute('aria-labelledby','auth-title');dialog.setAttribute('aria-describedby','auth-description');
dialog.innerHTML=`<div class="auth-panel"><button type="button" class="auth-close" aria-label="Close account dialog">×</button><div class="auth-emblem" aria-hidden="true"><img src="assets/jeedex-mark.png" width="32" height="32" alt=""></div><div class="auth-eyebrow">JEEdex</div><h2 id="auth-title"></h2><p id="auth-description"></p><div class="auth-form-area"><button type="button" class="auth-google"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 48 48"><path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.7-.4-4H24v7.6h11a9.5 9.5 0 0 1-4.1 6.2v5.1h6.6c3.9-3.6 6.1-8.8 6.1-14.9Z"/><path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.6l-6.6-5.1c-1.8 1.2-4.2 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.3A20 20 0 0 0 24 44Z"/><path fill="#FBBC05" d="M12.6 27.9a12 12 0 0 1 0-7.8v-5.3H5.8a20 20 0 0 0 0 18.4l6.8-5.3Z"/><path fill="#EA4335" d="M24 11.7c3 0 5.7 1 7.8 3.1l5.9-5.9A19.1 19.1 0 0 0 24 4 20 20 0 0 0 5.8 14.8l6.8 5.3A12 12 0 0 1 24 11.7Z"/></svg><span>Continue with Google</span></button><div class="auth-divider"><span>or</span></div><form class="auth-form"><label for="auth-email">Email address</label><input id="auth-email" type="email" name="email" autocomplete="email" inputmode="email" placeholder="you@example.com…" spellcheck="false" required><button type="submit" class="auth-submit primary">Continue with email</button></form><p class="auth-help">We’ll send you a secure sign-in link. No password needed.</p></div><div class="auth-success" hidden><div class="auth-mail" aria-hidden="true">✉</div><h3>Check your inbox</h3><p class="auth-email-sent"></p><button type="button" class="auth-change">Use another email</button></div><p class="auth-status" role="status" aria-live="polite" hidden></p><div class="auth-footer"><button type="button" class="auth-guest">Continue as guest</button></div></div>`;
document.body.append(dialog);const q=s=>dialog.querySelector(s), email=q('#auth-email'), status=q('.auth-status'), form=q('.auth-form');
function reset(){request=null;q('.auth-form-area').hidden=false;q('.auth-success').hidden=true;q('#auth-title').textContent='Your JEEdex account';q('#auth-description').textContent='Sign in or create an account to keep your progress across devices.';status.hidden=true;update(false)}
function update(showMessage=true){if(!dialog.open)return;const info=window.jeeAccount.info();if(info.user){dialog.close();return}const busy=!!info.pending||locked;q('.auth-panel').setAttribute('aria-busy',String(busy));const unavailable=!info.configured;q('.auth-google').disabled=busy||unavailable;q('.auth-submit').disabled=busy||unavailable;email.disabled=busy||unavailable;q('.auth-submit').textContent=busy?'Please wait…':'Continue with email';if(unavailable){status.hidden=false;status.textContent='This preview uses guest mode. Continue as a guest to try the site.';return}if(showMessage&&info.message){status.hidden=false;status.textContent=info.message;if(request==='email'&&info.message.startsWith('Check your email')){q('.auth-form-area').hidden=true;q('.auth-success').hidden=false;q('.auth-email-sent').textContent='A secure link was sent to '+email.value+'. Open it to continue.';status.hidden=true;q('.auth-change').focus()}}}
async function submit(which){if(locked)return;locked=true;request=which;update(false);try{if(which==='google')await window.jeeAccount.google();else await window.jeeAccount.email(email.value.trim(),true)}finally{locked=false;update()}}
form.addEventListener('submit',e=>{e.preventDefault();if(form.reportValidity())submit('email')});q('.auth-google').addEventListener('click',()=>submit('google'));q('.auth-close').addEventListener('click',()=>dialog.close());q('.auth-guest').addEventListener('click',()=>dialog.close());q('.auth-change').addEventListener('click',()=>{reset();email.focus()});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('close',()=>{document.documentElement.classList.remove('auth-open');opener?.focus();});window.addEventListener('jee-account-status',()=>update());
const introPromptKey='jee-intro-account-prompt-v1';
let introComplete=false, prompted=false, sessionState='checking';
const finished=()=>{
    if(prompted)return true;
    try{return localStorage.getItem(introPromptKey)==='1'}catch{return false}
};
window.jeeIntro={finished};
function maybeOfferSignup(){
    if(!introComplete||sessionState!=='guest'||finished()||location.hash!=='#home')return;
    if(window.jeeAccount.info().user||document.querySelector('dialog[open],.year-overlay'))return;
    window.jeeAuthDialog.open();
    if(dialog.open){
        prompted=true;
        try{localStorage.setItem(introPromptKey,'1')}catch{}
    }
}
const queueSignup=()=>requestAnimationFrame(maybeOfferSignup);
window.addEventListener('jee-intro-complete',()=>{
    introComplete=true;
    queueSignup();
});
window.addEventListener('jee-auth-ready',event=>{
    sessionState=event.detail;
    queueSignup();
});
window.addEventListener('hashchange',queueSignup);
window.addEventListener('jee-account-status',queueSignup);
document.addEventListener('close',queueSignup,true);
window.jeeAuthDialog={open(){if(dialog.open||window.jeeAccount.info().user)return;opener=document.activeElement;email.value='';dialog.showModal();document.documentElement.classList.add('auth-open');reset();q('.auth-google').disabled?q('.auth-close').focus():q('.auth-google').focus()}};
})();

