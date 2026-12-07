/* Guest-first accounts. Supabase handles authentication; this module never handles passwords. */
(()=>{'use strict';
const GUEST='jee-focus-v1', ID='jee-focus-guest-id-v1', GOOGLE_INTENT='jeedex-google-signin-v1';
function clearGoogleIntent(){try{localStorage.removeItem(GOOGLE_INTENT)}catch{}}
function announceGoogleSignIn(account){
    const startedAt=Number(get(GOOGLE_INTENT));
    const recent=startedAt>0&&Date.now()-startedAt>=0&&Date.now()-startedAt<15*60000;
    if(!recent)return;
    const providers=account.app_metadata?.providers;
    if(account.app_metadata?.provider!=='google'&&!(Array.isArray(providers)&&providers.includes('google')))return;
    clearGoogleIntent();
    window.dispatchEvent(new Event('jee-google-sign-in'));
}
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const put=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
const uuid=()=>{if(crypto.randomUUID)return crypto.randomUUID();const a=crypto.getRandomValues(new Uint8Array(16));a[6]=(a[6]&15)|64;a[8]=(a[8]&63)|128;const h=Array.from(a,x=>x.toString(16).padStart(2,'0')).join('');return h.replace(/^(........)(....)(....)(....)(............)$/,'$1-$2-$3-$4-$5')};
let guestId=get(ID);if(!guestId){guestId=uuid();put(ID,guestId)}
const cfg=window.JEE_AUTH_CONFIG||{}, configured=location.protocol!=='file:'&&/^https:\/\/[a-z0-9.-]+\/?$/i.test(cfg.url||'')&&typeof cfg.key==='string'&&cfg.key.length>20;
let client=null,user=null,profile=null,loadingId=null,message=configured?'Connecting to account service…':'Offline / guest mode · cloud registration is not configured',pending=false,serial=0, syncTimer=0, syncing=false, conflict=false;
const scope=()=>user?GUEST+':'+user.id:GUEST;
const info=()=>({configured,user,profile,guestId,coat:profile?.cat_coat??window.jeeCatCoat?.get()??null,message,pending,conflict,hasBackup:!!(user&&get(backupKey(user.id)))});
const emit=()=>window.dispatchEvent(new CustomEvent('jee-account-status'));
const status=m=>{message=m;emit()};
const read=k=>{try{return JSON.parse(get(k))||null}catch{return null}};
const activeTimer=()=>!!read(scope())?.timer;
const guard=()=>{if(activeTimer()){status('Save or cancel your current focus session first.');return false}return true};
const remount=()=>{window.jeeRemount?.();emit()};
const dataOnly=s=>({done:s.done||{},logs:s.logs||[],goal:s.goal||120,accuracy:s.accuracy??80,attempt:s.attempt??90,tokenSpent:s.tokenSpent||0,catFeeds:s.catFeeds||0,earnedAwards:s.earnedAwards||[],lastFood:s.lastFood||null,pokemonRevealed:!!s.pokemonRevealed,pokemonStarter:Number(s.pokemonStarter)||null,pokemonPC:s.pokemonPC||null,pokemonCollection:Array.isArray(s.pokemonCollection)?s.pokemonCollection:[],pokemonSurprises:Array.isArray(s.pokemonSurprises)?s.pokemonSurprises:[],crystals:s.crystals||{},notifications:!!s.notifications,reminderOn:!!s.reminderOn,reminderTime:s.reminderTime||'17:00',lastReminder:s.lastReminder||null,examYear:s.examYear||null,examSession:'january',companionRevealed:!!s.companionRevealed,...(Number.isInteger(s.pokemonEvolutionStage)?{pokemonEvolutionStage:Math.max(0,Math.min(8,s.pokemonEvolutionStage))}:{})});
function validate(s){return s&&typeof s.done==='object'&&s.done!==null&&!Array.isArray(s.done)&&Array.isArray(s.logs)&&s.logs.every(l=>l&&['Physics','Chemistry','Mathematics'].includes(l.subject)&&Number.isFinite(l.seconds)&&l.seconds>=0&&Number.isFinite(l.date));}
async function run(fn){if(pending)return;if(!client){status(configured?'Account service is not ready. Reload and try again.':'Cloud registration requires the Supabase setup in the Vercel package. Guest mode is available.');return}pending=true;emit();try{await fn()}catch(e){status(e?.message||'Account request failed. Try again.')}finally{pending=false;emit()}}
const redirect=()=>location.origin+location.pathname+(new URLSearchParams(location.search||'').get('font')==='typewriter'?'?font=typewriter':'');
const metaKey=id=>GUEST+':sync:'+id;
const backupKey=id=>GUEST+':sync-backup:'+id;
function backupProgress(id,remote){
    const local=read(GUEST+':'+id);
    const pair={savedAt:new Date().toISOString(),device:local,cloud:remote?.snapshot||null};
    if(!put(backupKey(id),JSON.stringify(pair)))throw Error('Could not save a recovery copy. Both progress copies were kept.');
}
function downloadProgress(recovery=false){
    const snapshot=recovery&&user?read(backupKey(user.id)):read(scope());
    if(!snapshot){status('No progress to download');return}
    const url=URL.createObjectURL(new Blob([JSON.stringify(snapshot,null,2)],{type:'application/json'}));
    const link=document.createElement('a');
    link.href=url;
    link.download=recovery?'JEEdex-progress-recovery.json':'JEEdex-progress.json';
    link.click();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
}

const stable=x=>Array.isArray(x)?x.map(stable):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,stable(x[k])])):x;const normalized=s=>JSON.stringify(stable(dataOnly(s||{})));
const meta=id=>read(metaKey(id));
const collectionOf=s=>Array.isArray(s?.pokemonCollection)?s.pokemonCollection:[];
const isGift=id=>giftPokemon.has(Number(id));
function withoutGifts(snapshot){
    return normalized({...snapshot,pokemonCollection:collectionOf(snapshot).filter(id=>!isGift(id))});
}
function onlyGiftsChanged(snapshot,baseline){
    if(!baseline)return false;
    try{return withoutGifts(snapshot)===withoutGifts(JSON.parse(baseline))}
    catch{return false}
}
function withCloudGifts(local,remote){
    if(!local)return local;
    const collection=collectionOf(local);
    const owned=new Set(collection.map(Number));
    const incoming=[...new Set(collectionOf(remote).map(Number).filter(id=>isGift(id)&&!owned.has(id)))];
    return incoming.length?{...local,pokemonCollection:[...collection,...incoming]}:local;
}
function stamp(id,b){
    put(metaKey(id),JSON.stringify({version:b?.updated_at||null,baseline:normalized(b?.snapshot),syncedAt:Date.now()}));
}
const syncInterval=6*60*60*1000;
let periodicTimer=0;
const nextPeriodicSync=()=>Math.max(0,syncInterval-(Date.now()-(Number(meta(user?.id)?.syncedAt)||0)));
function armPeriodicSync(){
    clearTimeout(periodicTimer);
    if(user&&navigator.onLine&&!conflict)periodicTimer=setTimeout(wakePeriodicSync,Math.max(60000,nextPeriodicSync()));
}
function wakePeriodicSync(){
    if(!user||!navigator.onLine||conflict)return;
    if(nextPeriodicSync()>0){armPeriodicSync();return;}
    resumeCloudSync();
}
function resumeCloudSync(){
    if(!user||!navigator.onLine||syncing)return;
    sync(false,{allowActive:true}).catch(error=>status('Sync paused · '+error.message)).finally(armPeriodicSync);
}
const fetchCloud=async id=>{const {data,error}=await client.from('jee_progress').select('snapshot,updated_at').eq('user_id',id).maybeSingle();if(error)throw error;if(data&&!validate(data.snapshot))throw Error('Invalid cloud progress');return data;};
function schedule(delay=700){clearTimeout(syncTimer);if(user)syncTimer=setTimeout(()=>sync().catch(e=>status('Sync paused · '+e.message)),delay);}
async function sync(force=false,{allowActive=false,initialCloud}={}){
if(!user||!client||syncing||!navigator.onLine||(!allowActive&&activeTimer()))return;
const id=user.id,k=scope(),seq=serial;syncing=true;
try{
const remote=initialCloud===undefined?await fetchCloud(id):initialCloud;
if(seq!==serial||user?.id!==id||(!allowActive&&activeTimer()))return;const local=read(k), m=meta(id), current=normalized(local), remoteText=normalized(remote?.snapshot);const dirty=m?current!==m.baseline:!!local&&current!==normalized(null);const remoteChanged=m?m.version!==(remote?.updated_at||null):!!remote;
const merged=withCloudGifts(local,remote?.snapshot);
const keepCloudGifts=()=>{
    if(merged===local)return;
    if(!put(k,JSON.stringify(merged)))throw Error('Browser storage unavailable');
    remount();
};
if(!force&&remote&&dirty&&remoteChanged&&current!==remoteText&&!onlyGiftsChanged(remote.snapshot,m?.baseline)){conflict=true;keepCloudGifts();status('Two devices have different progress. Choose which copy to use. JEEdex saves a recovery copy of both before switching.');return;}
if(!force&&remote&&(!dirty||current===remoteText)){
    if(current!==remoteText&&!put(k,JSON.stringify({...local,...JSON.parse(remoteText)})))throw Error('Browser storage unavailable');
    stamp(id,remote);
    conflict=false;
    if(current!==remoteText)remount();
    status('Synced · '+new Date().toLocaleTimeString());
    return;
}
if(!dirty&&!force&&remote===null){stamp(id,null);status('Cloud ready · changes save automatically');return;}
if(!validate(local))return;if(force&&remote)backupProgress(id,remote);keepCloudGifts();const snapshot=dataOnly(merged);const result=remote?await client.from('jee_progress').update({snapshot}).eq('user_id',id).eq('updated_at',remote.updated_at).select('snapshot,updated_at').maybeSingle():await client.from('jee_progress').insert({user_id:id,snapshot}).select('snapshot,updated_at').single();if(seq!==serial||user?.id!==id)return;if(result.error)throw result.error;if(!result.data){conflict=true;status('Cloud changed during sync. Check both copies.');return;}stamp(id,result.data);conflict=false;status('Synced · '+new Date().toLocaleTimeString());if(normalized(read(k))!==normalized(snapshot))schedule();
}finally{syncing=false;armPeriodicSync();}}
async function change(session,restoring=false){const id=session?.user?.id;if(id&&loadingId===id)return;if(id&&user?.id===id&&profile){schedule();return}const seq=++serial;loadingId=id||null;clearTimeout(syncTimer);clearTimeout(periodicTimer);if(!id){if(user){user=null;profile=null;conflict=false;location.hash='welcome';remount()}status('Guest mode');return}if(user?.id===id&&profile){schedule();return;}

try{const {data:verified,error:ve}=await client.auth.getUser();if(ve)throw ve;if(!verified.user||verified.user.id!==id)throw Error('Account could not be verified');const {data:rawProfile,error:pe}=await client.rpc('jee_my_profile');if(pe)throw pe;const p=Array.isArray(rawProfile)?rawProfile[0]:rawProfile;if(!p||p.user_id!==id||!Number.isInteger(p.cat_coat))throw Error('Account profile is unavailable');const k=GUEST+':'+id;const b=await fetchCloud(id);if(seq!==serial)return;
if(!get(k)){if(b&&!put(k,normalized(b.snapshot)))throw Error('Browser storage unavailable');stamp(id,b);}else if(!meta(id)&&!b)stamp(id,null);
user=verified.user;profile=p;conflict=false;const saved=read(k);
if(!restoring||!/^#(?:home|welcome|roadmap|class11|class12|shared|session|rewards|account)$/.test(location.hash))
    location.hash=saved?.examYear?'home':'welcome';
message='Signed in';
remount();
try{await sync(false,{allowActive:restoring,initialCloud:b})}
catch(error){if(seq===serial)status('Sync paused · '+error.message)}
if(seq===serial&&user?.id===id)announceGoogleSignIn(verified.user);
}catch(e){if(seq===serial)status(e?.message||'Could not load account');}finally{if(seq===serial)loadingId=null;}}
async function init(){if(!configured){emit();return 'guest'}try{if(!window.supabase){await new Promise((resolve,reject)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/dist/umd/supabase.min.js';s.async=true;s.onload=resolve;s.onerror=()=>reject(Error('Could not load authentication library. Guest mode still works.'));document.head.append(s);});}client=window.supabase.createClient(cfg.url,cfg.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});client.auth.onAuthStateChange((event,session)=>{if(['SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(event))setTimeout(()=>change(session),0)});const {data,error}=await client.auth.getSession();if(error)throw error;await change(data.session,true);return data.session?.user?'signed-in':'guest';}catch(e){status(e?.message||'Could not connect to account service');return 'unknown'}}
window.jeeAccount=Object.freeze({storageKey:scope,info,downloadProgress,saveProfile:async(username,dob)=>{if(!user||!client)throw Error('Sign in first.');const id=user.id;const {data,error}=await client.rpc('jee_update_profile',{p_username:username,p_dob:dob||null});if(error)throw Error(error.code==='23505'?'That username is taken, even with different capitalization.':error.message);if(user?.id!==id)throw Error('Account changed. Please reopen the form.');const next=Array.isArray(data)?data[0]:data;if(!next||next.user_id!==id)throw Error('Profile could not be saved.');profile=next;emit();return next;},copyID:async()=>{try{await navigator.clipboard.writeText(profile?.member_id||guestId);status('ID copied')}catch{status('Select and copy the ID manually')}},google:()=>{if(!guard())return;return run(async()=>{put(GOOGLE_INTENT,String(Date.now()));
        try {
            const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:redirect()}});
            if(error)throw error;
        }catch(error){clearGoogleIntent();throw error;}status('Opening Google sign-in…')})},email:(email,create=true)=>{if(!guard())return;if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){status('Enter a valid email address');return}return run(async()=>{const {error}=await client.auth.signInWithOtp({email,options:{emailRedirectTo:redirect(),shouldCreateUser:create}});if(error)throw error;status('Check your email for a secure sign-in link.')})},signOut:()=>{if(!guard())return;return run(async()=>{await sync();if(conflict&&!confirm('Unsynced conflicting progress remains on this device. Sign out anyway?'))return;const {error}=await client.auth.signOut({scope:'local'});if(error)throw error;await change(null)})},changed:()=>{if(user&&!conflict)schedule()},save:()=>{if(user&&!activeTimer())return sync().catch(e=>status('Sync paused · '+e.message))},overwrite:()=>{if(!guard()||!user||!confirm('Replace the cloud copy with progress on this device?'))return;return sync(true).catch(e=>status(e.message))},restore:()=>{if(!guard()||!user)return;return run(async()=>{const id=user.id;const b=await fetchCloud(id);if(!b){status('No cloud copy yet');return}if(!confirm('Replace local progress with the cloud copy from '+new Date(b.updated_at).toLocaleString()+'?'))return;if(user?.id!==id)return;backupProgress(id,b);if(!put(scope(),normalized(b.snapshot)))throw Error('Browser storage unavailable');stamp(id,b);conflict=false;message='Cloud copy restored';remount()})},importGuest:()=>{if(!guard()||!user)return;const s=read(GUEST);if(!validate(s)){status('No guest progress to import');return}if(confirm('Replace this account’s local progress with guest progress? Guest data will remain unchanged.')){if(!put(scope(),JSON.stringify({...dataOnly(s),pokemonRevealed:!!read(scope())?.pokemonRevealed,pokemonStarter:read(scope())?.pokemonStarter||null,pokemonPC:read(scope())?.pokemonPC||null,pokemonCollection:read(scope())?.pokemonCollection||[],pokemonSurprises:read(scope())?.pokemonSurprises||[]}))){status('Browser storage unavailable');return}message='Guest progress imported · syncing';remount();schedule()}}});
window.addEventListener('DOMContentLoaded',async()=>{const state=await init();window.dispatchEvent(new CustomEvent('jee-auth-ready',{detail:state}))},{once:true});window.addEventListener('online',resumeCloudSync);
window.addEventListener('focus',wakePeriodicSync);
window.addEventListener('pageshow',event=>{if(event.persisted)resumeCloudSync()});
let wasHidden=document.hidden;
document.addEventListener('visibilitychange',()=>{
    if(wasHidden&&!document.hidden)resumeCloudSync();
    wasHidden=document.hidden;
});
})();

