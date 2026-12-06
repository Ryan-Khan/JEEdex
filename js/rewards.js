/* Study rewards: derived from saved elapsed time, no purchases or random rewards. */
const shopItems=[
{id:'oran',name:'Oran Berry',cost:3,emoji:'🫐',tone:'#91c9f1',desc:'A small berry for a little care.'},
{id:'sitrus',name:'Sitrus Berry',cost:6,emoji:'🍋',tone:'#e7ce8a',desc:'A bright, refreshing snack.'},
{id:'puff',name:'Poké Puff',cost:10,emoji:'🧁',tone:'#efb6c7',desc:'A sweet treat for your partner.'},
{id:'candy',name:'Exp. Candy',cost:15,emoji:'🍬',tone:'#93ddca',desc:'A sparkling candy with study XP.'},
{id:'fire',name:'Fire Stone',cost:20,emoji:'🔶',tone:'#f4aa83',desc:'A warm evolution-stone collectible.',crystal:true},
{id:'water',name:'Water Stone',cost:20,emoji:'💎',tone:'#91c9f1',desc:'A cool evolution-stone collectible.',crystal:true},
{id:'thunder',name:'Thunder Stone',cost:20,emoji:'⚡',tone:'#e7ce8a',desc:'An electric evolution-stone collectible.',crystal:true},
{id:'moon',name:'Moon Stone',cost:25,emoji:'🌙',tone:'#c5a6f2',desc:'A rare moonlit crystal collectible.',crystal:true}];
const shellColors=[['Classic Grey','#c7c4bd','#862454','#45434b'],['Deep Black','#303136','#9b536b','#18181b'],['Radiant Red','#c93642','#303035','#303035'],['Vibrant Yellow','#eac54b','#333337','#333337'],['Gorgeous Green','#399454','#263a2e','#263a2e'],['Play It Loud White','#e8e5dc','#82264f','#4b494f'],['Play It Loud Blue','#386ba5','#222c43','#222c43'],['Clear / translucent','#8d9299','#504759','#373b40']];
const studySeconds=logs=>logs.reduce((sum,l)=>sum+(Number.isFinite(l.seconds)&&l.seconds>0?l.seconds:0),0);
const tokensEarned=logs=>Math.floor(studySeconds(logs)/300);
const spentTokens=s=>Math.max(0,Math.floor(Number(s.tokenSpent)||0));
const tokenBalance=s=>Math.max(0,tokensEarned(s.logs||[])-spentTokens(s));
function activityDays(logs){const m={};for(const l of logs){if(!Number.isFinite(l.date)||!Number.isFinite(l.seconds)||l.seconds<=0)continue;const k=new Date(l.date).toDateString();m[k]=(m[k]||0)+l.seconds;}return m;}
function streaks(logs,now=Date.now()){const m=activityDays(logs), days=Object.keys(m).filter(k=>m[k]>=1800).map(k=>new Date(k)).sort((a,b)=>a-b);let best=0,run=0,prev=null;for(const d of days){let y=new Date(d);y.setDate(y.getDate()-1);run=prev&&prev.toDateString()===y.toDateString()?run+1:1;best=Math.max(best,run);prev=d;}let cur=0,d=new Date(now);if((m[d.toDateString()]||0)<1800)d.setDate(d.getDate()-1);while((m[d.toDateString()]||0)>=1800){cur++;d.setDate(d.getDate()-1);}return {current:cur,best,days:days.length};}
function achievementList(s,now=Date.now()){const secs=studySeconds(s.logs||[]),st=streaks(s.logs||[],now),topics=Object.values(s.done||{}).filter(v=>v===true).length;return [ ['first','First steps','Save 25 minutes of study',secs,1500,'✦','#83e2b4'],['hour','Power hour','Study for 1 hour in total',secs,3600,'◷','#91c9f1'],['ten','Deep work','Study for 10 hours in total',secs,36000,'◈','#c6a6f4'],['three','In rhythm','Study 30+ minutes on 3 consecutive days',st.best,3,'✿','#efb6a5'],['seven','Steady week','Study 30+ minutes on 7 consecutive days',st.best,7,'✳','#e7ce8a'],['fourteen','Two weeks strong','Study 30+ minutes on 14 consecutive days',st.best,14,'✺','#93ddca'],['topics','Topic explorer','Check off 25 topics',topics,25,'✓','#94c4f0'],['fifty','Roadmap regular','Check off 50 topics',topics,50,'◇','#c6a6f4'],['food','Little feast','Feed your companion once',Number(s.catFeeds)||0,1,'♡','#e7b7c8'] ].map(([id,name,desc,value,target,icon,tone])=>({id,name,desc,value,target,icon,tone,earned:value>=target}));}
function buyReward(s,id){const item=shopItems.find(i=>i.id===id);if(!item||tokenBalance(s)<item.cost)return s;return {...s,tokenSpent:spentTokens(s)+item.cost,catFeeds:Math.max(0,Number(s.catFeeds)||0)+(item.crystal?0:1),lastFood:id,crystals:item.crystal?{...(s.crystals||{}),[id]:Math.max(0,Number(s.crystals?.[id])||0)+1}:s.crystals||{}};}
async function desktopNotice(title,body){if(typeof Notification==='undefined'||Notification.permission!=='granted')return false;try{if(navigator.serviceWorker){const reg=await navigator.serviceWorker.getRegistration();if(reg){await reg.showNotification(title,{body,tag:'jee-focus-'+title});return true;}}new Notification(title,{body});return true;}catch{return false;}}

// Handheld shell is independent of the Pokémon species and fixed to the member ID.
function companionFor(id){const shell=pokemonSeed('shell-v1:'+id)%144;return {shell,hue:shell%24*15,pattern:Math.floor(shell/24),finish:Math.floor(shell/8)%3,colors:shellColors[shell%shellColors.length]}}
const companionXP=s=>Math.floor(studySeconds(s.logs||[])/60)+Math.floor(spentTokens(s)*2);
function examTarget(s){const year=Number(s.examYear);if(!Number.isInteger(year)||year<2027||year>2040)return null;return {date:new Date(`${year}-01-20T00:00:00+05:30`),official:year===2027,year,april:false}}
const launchQuotes=[['Every session brings you ','एक कदम',' closer.'],['Every small ','कोशिश',' takes you closer to your goal.'],['A little ','मेहनत',' today makes tomorrow easier.'],['Keep your ','भरोसा',' in the work you put in.'],['Progress needs ','सब्र',' more than perfection.'],['One chapter at a time builds your ','हौसला','.'],['Make today count with a little more ','लगन','.']];
const launchQuote=launchQuotes[Math.floor(Math.random()*launchQuotes.length)];

