const h=React.createElement, names=Object.keys(syllabus), colors=['#91c9f1','#83e2b4','#c5a6f2'], K='jee-focus-v1';
const pageFromHash=()=>{const p=location.hash.slice(1);return ['home','welcome','roadmap','class11','class12','shared','session','rewards','account'].includes(p)?p:'welcome'};
const read=()=>{try{return JSON.parse(localStorage.getItem(window.jeeAccount?.storageKey()||K))||{}}catch{return {}}}, key=(s,i,j)=>`${s}:${i}:${j}`, fmt=m=>`${Math.floor(m/60)?Math.floor(m/60)+'h ':''}${Math.floor(m%60)}m`, dateKey=d=>new Date(d).toDateString();
const compareChapterMarks=(a,b)=>b.estimatedMarks-a.estimatedMarks||a.i-b.i;
const rankedChapters=names.flatMap(s=>syllabus[s].map((c,i)=>({s,c,i,estimatedMarks:chapterMarks(s,i)})))
    .sort(compareChapterMarks);
const el=(tag,props,...children)=>h(tag,props,...children.flat()), btn=(text,fn,cls='')=>el('button',{onClick:fn,className:cls},text), card=(cls,...children)=>el('section',{className:'card '+cls},children), bar=(v,c)=>el('div',{className:'progress',role:'progressbar','aria-valuenow':Math.round(v),'aria-valuemin':0,'aria-valuemax':100},el('i',{style:{width:v+'%','--c':c}}));
function Ring({v,c,text,large}){return el('div',{className:'ring'+(large?' large':''),style:{'--c':c}},el('svg',{viewBox:'0 0 120 120','aria-hidden':true},el('circle',{className:'base',cx:60,cy:60,r:51}),el('circle',{className:'arc',cx:60,cy:60,r:51,strokeDasharray:320.44,strokeDashoffset:320.44*(1-Math.min(100,Math.max(0,v))/100)})),el('div',{className:'center'},text))}
function App(){const useState=hookState,useEffect=hookEffect;const [state,S]=useState(()=>migrateGrowth({done:{},logs:[],goal:120,...read()})),[page,P]=useState(pageFromHash()),[sub,U]=useState('Physics'),[filter,F]=useState('all'),[query,Q]=useState(''),[only,O]=useState(false),[open,B]=useState({}),[duration,D]=useState(45),[focusSelection,FS]=useState({subject:'Physics',chapter:''}),[pq,PQ]=useState(''),[grade,GR]=useState('roadmap'),[now,N]=useState(Date.now()),[toast,T]=useState(''),[accuracy,A]=useState(()=>read().accuracy??80),[attempt,AT]=useState(()=>read().attempt??90),[immersive,I]=useState(false),[appearance,AP]=useState('dark'),[includeDeferred,ID]=useState(true),[noticePermission,NP]=useState(()=>typeof Notification==='undefined'?'unsupported':Notification.permission),[accountRev,AR]=useState(0),[email,EM]=useState(''),[yearPick,YP]=useState(()=>Number(read().examYear)||2027),[yearEditing,YE]=useState(false);
useEffect(()=>{const fn=e=>S(x=>{const next=e.detail;if(!next||!Array.isArray(next.party)||!Array.isArray(next.boxes))return x;return {...x,pokemonPC:pcLayout({...x,pokemonPC:next})}});window.addEventListener('jee-pc-box-update',fn);return()=>window.removeEventListener('jee-pc-box-update',fn)},[]);
useEffect(()=>{const reveal=e=>S(x=>x.pokemonRevealed&&x.pokemonStarter?x:{...x,pokemonRevealed:true,pokemonStarter:e.detail?.starter||null,pokemonEvolutionStage:0});const seen=e=>S(x=>({...x,pokemonSurprises:pendingSurprises(x).filter(id=>id!==Number(e.detail?.id))}));const evolve=e=>S(x=>{if(Number(x.pokemonStarter)!==Number(e.detail?.starter))return x;const line=knownLine(x.pokemonStarter)||e.detail?.line;if(growthStage(x,line)!==e.detail?.expectedStage)return x;return evolvePartner(x,line)});window.addEventListener?.('jee-pokemon-evolve',evolve);window.addEventListener?.('jee-pokemon-surprise-seen',seen);window.addEventListener?.('jee-pokemon-reveal',reveal);return()=>{window.removeEventListener?.('jee-pokemon-evolve',evolve);window.removeEventListener?.('jee-pokemon-reveal',reveal);window.removeEventListener?.('jee-pokemon-surprise-seen',seen)}},[]);
useEffect(()=>{const seed=window.jeeAccount?.info()?.profile?.member_id||window.jeeAccount?.info()?.guestId||'guest';S(x=>grantSurprises(x,seed));},[state.logs,state.pokemonRevealed,state.pokemonStarter,accountRev]);
useEffect(()=>{const f=()=>AR(n=>n+1);window.addEventListener?.('jee-account-status',f);return()=>window.removeEventListener?.('jee-account-status',f)},[]);
useEffect(()=>{try{localStorage.setItem(window.jeeAccount?.storageKey()||K,JSON.stringify(state));window.jeeAccount?.changed(state);window.dispatchEvent?.(new CustomEvent('jee-pokemon-state'))}catch{document.documentElement.dataset.storageUnavailable='true'}},[state]);useEffect(()=>{const fn=()=>{I(false);P(pageFromHash());YE(false);F('all');Q('');O(false);ID(true);window.scrollTo({top:0,left:0,behavior:'instant'})};addEventListener('hashchange',fn);return()=>removeEventListener('hashchange',fn)},[]);useEffect(()=>{if(!state.timer?.running)return;const id=setInterval(()=>N(Date.now()),1000);return()=>clearInterval(id)},[state.timer?.running]);
useEffect(()=>{if(typeof window.dispatchEvent==='function'&&typeof CustomEvent==='function')window.dispatchEvent(new CustomEvent('jee-study-saved'))},[state.logs]);
useEffect(()=>{const update=()=>AR(n=>n+1);window.addEventListener?.('jee-partner-ready',update);return()=>window.removeEventListener?.('jee-partner-ready',update)},[]);
useEffect(()=>{S(x=>x.accuracy===accuracy&&x.attempt===attempt?x:{...x,accuracy,attempt})},[accuracy,attempt]);
useEffect(()=>{document.documentElement.dataset.appearance=appearance;S(x=>x.appearance===appearance&&x.themeVersion===6?x:{...x,appearance,themeVersion:6})},[appearance]);
useEffect(()=>{const sync=()=>N(Date.now());addEventListener('visibilitychange',sync);return()=>removeEventListener('visibilitychange',sync)},[]);
const go=p=>{location.hash=p==='home'?'home':p;P(p);I(false);window.scrollTo({top:0,left:0,behavior:'instant'})}, notify=t=>{T(t);setTimeout(()=>T(x=>x===t?'':x),2200)}, progress=s=>{let d=0,n=0,chap=0;syllabus[s].forEach((c,i)=>{let ts=c[1].split(';'),a=ts.filter((_,j)=>state.done[key(s,i,j)]).length;d+=a;n+=ts.length;if(a===ts.length)chap++});return {d,n,chap,p:Math.round(100*d/n)}}, logs=state.logs||[], minutes=d=>logs.filter(l=>dateKey(l.date)===dateKey(d)).reduce((a,l)=>a+l.seconds/60,0), today=minutes(Date.now()), goal=state.goal||120, week=Array.from({length:7},(_,i)=>{let d=new Date();d.setDate(d.getDate()-6+i);return {d,m:minutes(d)}}), sum=week.reduce((a,b)=>a+b.m,0), total=names.reduce((a,s)=>a+progress(s).chap,0), all=names.reduce((a,s)=>a+syllabus[s].length,0);
const next=rankedChapters.find(({s,c,i})=>c[1].split(';').some((_,j)=>!state.done[key(s,i,j)]));
const jump=(s,i)=>{U(s);if(s==='Chemistry')setRoadChemistry('all');F('all');Q('');O(false);if(i!==undefined)B(x=>({...x,[s+i]:true}));go('roadmap');if(i!==undefined)setTimeout(()=>document.getElementById('ch-'+s+i)?.scrollIntoView({block:'center'}),100)};
useEffect(()=>{
    const title={welcome:'Study space',home:'Today',roadmap:'Study plan',class11:'Class 11',class12:'Class 12',
        shared:'Combined roadmap',session:'Focus timer',rewards:'Rewards',account:'Account'};
    document.title='JEEdex · '+(title[page]||title.home);
},[page]);
const stopwatchKey=()=>(window.jeeAccount?.storageKey()||K)+':stopwatch';
function readStopwatch(){
    try{
        const saved=JSON.parse(localStorage.getItem(stopwatchKey()));
        if(saved&&['running','paused','stopped'].includes(saved.status)&&Number.isFinite(saved.elapsed)&&saved.elapsed>=0
            &&(saved.status!=='running'||Number.isFinite(saved.startedAt)))return saved;
    }catch{}
    return null;
}
const [stopwatch,setStopwatch]=useState(readStopwatch);
const stopwatchActive=stopwatch?.status==='running'||stopwatch?.status==='paused';
const [focusMode,setFocusMode]=useState(()=>stopwatchActive&&!state.timer?'endless':'countdown');
const elapsedAt=time=>!stopwatch?0:stopwatch.elapsed+(stopwatch.status==='running'?Math.max(0,time-stopwatch.startedAt):0);
function storeStopwatch(next,time){
    try{localStorage.setItem(stopwatchKey(),JSON.stringify(next))}
    catch{document.documentElement.dataset.storageUnavailable='true'}
    setStopwatch(next);
    N(time);
}
function toggleStopwatch(){
    const at=Date.now();
    if(stopwatch?.status==='running'){
        storeStopwatch({...stopwatch,status:'paused',elapsed:elapsedAt(at),
            checkInPending:!!chapterTopics(stopwatch.subject,stopwatch.chapter).length},at);
    }else if(stopwatch?.status==='paused'){
        storeStopwatch({...stopwatch,status:'running',startedAt:at,checkInPending:false},at);
    }else openChapterPicker();
}
function startStopwatch(){
    if(!chapter||state.timer||stopwatchActive)return;
    const at=Date.now();
    storeStopwatch({status:'running',elapsed:0,startedAt:at,subject:ss,chapter,
        topic:'Entire chapter',topics:chapterTopics(ss,chapter)},at);
}
function stopStopwatch(){
    if(!stopwatchActive)return;
    const at=Date.now();
    const elapsed=elapsedAt(at);
    const seconds=Math.floor(elapsed/1000);
    if(seconds>0&&chapterTopics(stopwatch.subject,stopwatch.chapter).length){
        S(current=>recordFinishedStudy(current,stopwatch,seconds,at));
    }
    storeStopwatch({...stopwatch,status:'stopped',elapsed,checkInPending:false},at);
}
useEffect(()=>{
    if(stopwatch?.status!=='running')return;
    const id=setInterval(()=>N(Date.now()),250);
    return ()=>clearInterval(id);
},[stopwatch?.status]);

const t=state.timer;useEffect(()=>{document.documentElement.dataset.studying=(!!t?.running||immersive&&page==='session')?'true':'false'},[t?.running,immersive,page]);const rem=t?Math.max(0,Math.min(t.total,t.running?Math.ceil((t.end-now)/1000):t.remaining)):duration*60;
const [setupOpen,setSetupOpen]=useState(false);
const {subject:ss,chapter}=focusSelection;
const focusScrollBehavior=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||
    document.documentElement.dataset.motion==='off'?'instant':'smooth';
function showChapterPicker(){
    const heading=document.getElementById('focus-setup-title');
    heading?.focus({preventScroll:true});
    document.getElementById('focus-setup')?.scrollIntoView({block:'start',behavior:focusScrollBehavior()});
}
function openChapterPicker(){
    if(setupOpen)showChapterPicker();
    else setSetupOpen(true);
}
function focusClock(){
    const control=document.querySelector('.clock-action:is(.start,.pause),.stopwatch-toggle');
    control?.focus({preventScroll:true});
    control?.scrollIntoView({block:'center',behavior:focusScrollBehavior()});
}
function closeChapterPicker(){
    setSetupOpen(false);
    requestAnimationFrame(focusClock);
}
useEffect(()=>{
    if(page==='session'&&setupOpen&&!t){
        const frame=requestAnimationFrame(showChapterPicker);
        return ()=>cancelAnimationFrame(frame);
    }
},[page,setupOpen,!!t]);
const chapterTopics=(subject,title)=>syllabus[subject]?.find(([name])=>name===title)?.[1].split(';')||[];
const chemistryBranches=[
    ['organic','Organic Chemistry','#efb4cb'],
    ['inorganic','Inorganic Chemistry','#9ee2b6'],
    ['physical','Physical Chemistry','#9accef'],
    ['all','Combined Chemistry','#dbfa83'],
];
const chemistryBranchLabel=id=>chemistryBranches.find(([branch])=>branch===id)?.[1]||'Chemistry';
const chemistryChapters={
    organic:new Set(['Biomolecules','General Organic Chemistry','Hydrocarbons','Amines',
        'Aldehydes Ketones and Carboxylic Acids','Alcohols Phenols and Ethers','Haloalkanes and Haloarenes',
        'Purification and Characterisation','Practical Chemistry']),
    inorganic:new Set(['Periodicity','Chemical Bonding','Coordination Compounds','d and f Block',
        'p Block Elements','Practical Chemistry']),
    physical:new Set(['Atomic Structure','Mole Concept','Chemical Kinetics','Solutions','Electrochemistry',
        'Chemical Thermodynamics','Redox Reactions','Chemical and Ionic Equilibrium','Practical Chemistry']),
};
const branchIncludes=(subject,chapter,branch)=>subject!=='Chemistry'||branch==='all'||chemistryChapters[branch]?.has(chapter);

const [focusChemistry,setFocusChemistry]=useState('all');
const [roadChemistry,setRoadChemistry]=useState('all');
const [chemistryPicker,setChemistryPicker]=useState(null);
function selectRoadSubject(subject){
    if(subject==='Chemistry'){setChemistryPicker('roadmap');return;}
    U(subject);Q('');F('all');O(false);
}
function chooseChemistryBranch(branch){
    if(chemistryPicker==='focus'){
        setFocusChemistry(branch);
        if(ss!=='Chemistry'||!branchIncludes('Chemistry',chapter,branch))FS({subject:'Chemistry',chapter:''});
        PQ('');
    }else{
        setRoadChemistry(branch);
        U('Chemistry');Q('');F('all');O(false);
    }
    setChemistryPicker(null);
}
const chemistryDialog=chemistryPicker?el('dialog',{
    className:'studio-topic-dialog studio-chemistry-dialog',
    'aria-labelledby':'chemistry-picker-title',
    ref:dialog=>{if(dialog?.isConnected&&!dialog.open)dialog.showModal()},
    onCancel:event=>{event.preventDefault();setChemistryPicker(null)},
},
    el('div',{className:'focus-setup-header'},
        el('h2',{id:'chemistry-picker-title'},'Choose a Chemistry branch'),
        el('button',{type:'button',className:'focus-setup-close','aria-label':'Close Chemistry picker',
            onClick:()=>setChemistryPicker(null)},'×')),
    el('div',{className:'chemistry-choices'},chemistryBranches.map(([branch,name,tone])=>{
        const inFocus=chemistryPicker==='focus';
        const items=syllabus.Chemistry.map((chapter,i)=>({chapter,i})).filter(({chapter,i})=>
            gradeVisible('Chemistry',i,inFocus?grade:page,inFocus||includeDeferred)&&branchIncludes('Chemistry',chapter[0],branch));
        const complete=items.filter(({chapter,i})=>chapter[1].split(';').every((_,j)=>state.done[key('Chemistry',i,j)])).length;
        return el('button',{type:'button',key:branch,className:'chemistry-branch-card',style:{'--branch-tone':tone},
            'aria-label':name,'aria-pressed':branch===(inFocus?focusChemistry:roadChemistry),
            onClick:()=>chooseChemistryBranch(branch)},
            el('span',{className:'chemistry-branch-name'},name),
            el('strong',null,complete,' / ',items.length),
            el('small',null,'chapters complete'),
            bar(items.length?complete/items.length*100:0,tone));
    }))
):null;

function selectFocusSubject(subject){
    if(subject==='Chemistry'){setChemistryPicker('focus');return;}
    FS(current=>current.subject===subject?current:{subject,chapter:''});
}
const selectFocusChapter=title=>FS({subject:ss,chapter:title});

function recordFinishedStudy(current,session,seconds,date){
    if(seconds<=0)return current;
    const entry={subject:session.subject,chapter:session.chapter||null,topic:session.topic||null,seconds,date};
    if(Array.isArray(session.topics))entry.topics=session.topics;
    if(Array.isArray(session.coveredTopics))entry.coveredTopics=session.coveredTopics;
    if(chapterTopics(entry.subject,entry.chapter).length)entry.reviewPending=true;
    return {...current,logs:[...current.logs,entry]};
}

function finish(){
    const date=Date.now();
    S(current=>{
        const timer=current.timer;
        if(!timer)return current;
        const remaining=timer.running?Math.max(0,Math.min(timer.total,Math.ceil((timer.end-date)/1000))):timer.remaining;
        const seconds=timer.total-remaining;
        const next={...recordFinishedStudy(current,timer,seconds,date)};
        delete next.timer;
        return next;
    });
}

const reviewIndex=logs.findIndex(entry=>entry.reviewPending);
const finalReview=logs[reviewIndex];
const pausedStopwatch=!finalReview&&stopwatch?.status==='paused'&&stopwatch.checkInPending;
const pausedCountdown=!finalReview&&t&&!t.running&&t.checkInPending;
const pausedReview=pausedStopwatch||pausedCountdown;
const review=finalReview||(pausedStopwatch?stopwatch:pausedCountdown?t:null);
const reviewChapterIndex=review?syllabus[review.subject]?.findIndex(([title])=>title===review.chapter):-1;
const reviewOptions=review?chapterTopics(review.subject,review.chapter):[];
const plannedTopics=review?.topic==='Entire chapter'?[]:review?.topics||[review?.topic];
const [pauseDraft,setPauseDraft]=useState(null);
const selectedTopics=pausedReview&&pauseDraft!==null?pauseDraft:review?.coveredTopics;
const reviewTopics=reviewOptions.filter(name=>selectedTopics?.includes(name));

function checkCovered(name,checked){
    const coveredTopics=checked?[...new Set([...reviewTopics,name])]:reviewTopics.filter(topic=>topic!==name);
    if(pausedReview){
        setPauseDraft(coveredTopics);
        return;
    }
    S(current=>{
        const entry=current.logs[reviewIndex];
        if(!entry?.reviewPending||entry.date!==finalReview?.date)return current;
        const entries=current.logs.slice();
        entries[reviewIndex]={...entry,coveredTopics};
        return {...current,logs:entries};
    });
}
function closePauseReview(save){
    const update=save?{checkInPending:false,coveredTopics:reviewTopics}:{checkInPending:false};
    if(pausedStopwatch)storeStopwatch({...stopwatch,...update},Date.now());
    else if(pausedCountdown)S(current=>current.timer?.checkInPending?
        {...current,timer:{...current.timer,...update}}:current);
    setPauseDraft(null);
}
function saveReview(){
    if(!review)return;
    if(pausedReview){
        closePauseReview(true);
        return;
    }
    const coveredTopics=reviewTopics;
    S(current=>{
        const entry=current.logs[reviewIndex];
        if(!entry?.reviewPending||entry.date!==review.date)return current;
        const updated={...entry,coveredTopics};
        delete updated.reviewPending;
        const revisedLogs=current.logs.slice();
        revisedLogs[reviewIndex]=updated;
        const done={...current.done};
        if(reviewChapterIndex>=0){
            reviewOptions.forEach((name,index)=>{
                if(coveredTopics.includes(name))done[key(entry.subject,reviewChapterIndex,index)]=true;
            });
        }
        return {...current,logs:revisedLogs,done};
    });
    notify(coveredTopics.length?'Session saved and roadmap updated.':'Study time saved.');
}

const reviewDialog=review?el('dialog',{
    key:pausedReview?'paused':review.date,className:'studio-topic-dialog studio-session-review',
    'aria-labelledby':'session-review-title',
    ref:dialog=>{if(dialog?.isConnected&&!dialog.open)dialog.showModal()},
    onCancel:event=>{event.preventDefault();if(pausedReview)closePauseReview(false)},
},
    el('h2',{id:'session-review-title'},pausedReview?'What have you covered so far?':'What did you cover?'),
    el('p',{className:'muted'},review.subject+' · '+review.chapter+' · '+fmt((pausedStopwatch?review.elapsed/1000:pausedCountdown?review.total-review.remaining:review.seconds)/60)+' studied'),
    el('p',{className:'review-count',role:'status'},reviewTopics.length+' of '+reviewOptions.length+' topics covered'),
    el('p',null,pausedReview?'Check the topics you’ve finished so far. You can update your list when you finish the session.':'Your time is saved. Confirm the topics you finished to update your roadmap.'),
    el('fieldset',{className:'review-topics'},
        el('legend',null,'Covered topics'),
        reviewOptions.map((name,index)=>{
            const already=!!state.done[key(review.subject,reviewChapterIndex,index)];
            const planned=plannedTopics.includes(name);
            return el('label',{className:'review-topic',key:index},
                el('input',{type:'checkbox',checked:reviewTopics.includes(name),
                    onChange:event=>checkCovered(name,event.target.checked)}),
                el('span',null,name,already||planned?el('small',{className:'review-topic-status'},already?'Already checked':'Planned'):null),
                reviewChapterIndex>=0?el('small',null,topicMarks(review.subject,reviewChapterIndex,index).toFixed(2)+' est. marks'):null);
        })),
    el('div',{className:'actions review-actions'},
        pausedReview?btn('Skip check-in',()=>closePauseReview(false),'review-skip'):null,
        btn(pausedReview?'Done for now':'Save review',()=>saveReview(),'primary'))
):null;

useEffect(()=>{if(t?.running&&rem===0)finish()},[rem,t?.running]);
function toggle(){
    if(!t&&!chapter){
        document.getElementById('focus-setup-title')?.focus();
        return;
    }
    const now=Date.now();
    if(t?.running&&t.end<=now){finish();return;}
    N(now);
    S(current=>{
        const timer=current.timer;
        if(!timer)return {...current,timer:{total:duration*60,remaining:duration*60,subject:ss,chapter,
            topic:'Entire chapter',topics:chapterTopics(ss,chapter),running:true,end:now+duration*60000}};
        if(timer.running)return {...current,timer:{...timer,running:false,checkInPending:!!chapterTopics(timer.subject,timer.chapter).length,
            remaining:Math.max(0,Math.ceil((timer.end-now)/1000))}};
        return {...current,timer:{...timer,running:true,checkInPending:false,end:now+timer.remaining*1000}};
    });
}
 const hindi=word=>el('span',{lang:'hi',className:'studio-hindi'},word);
const hero=(k,title,accent,desc)=>el('div',{className:'hero studio-page-hero'},el('div',{className:'eyebrow'},k),el('h1',null,title,' ',el('span',null,accent)),el('p',{className:'muted'},desc));
const subjects=names.map((s,i)=>{const p=progress(s);return card('span4 subject-card',el('div',{className:'row'},el('div',null,el('div',{className:'label'},s),el('div',{className:'metric'},p.chap,'/',syllabus[s].length),el('div',{className:'muted'},'chapters completed')),h(Ring,{v:p.p,c:colors[i],text:p.p+'%'})),bar(p.p,colors[i]),el('div',{className:'row'},el('small',{className:'muted'},p.d+' of '+p.n+' topics'),btn('Explore →',()=>jump(s))))});
const tools=card('span5 tools',el('h2',null,'Study के resources'),el('p',{className:'muted'},'Google और YouTube, always within reach.'),['Google','YouTube','NTA'].map((x,i)=>el('a',{key:x,href:['https://google.com','https://youtube.com','https://jeemain.nta.nic.in'][i],target:'_blank',rel:'noopener'},x+' ↗')),el('p',{className:'muted',style:{marginTop:22}},'Focus is a distraction-free page, not a device-wide app blocker.'));
const covered=names.reduce((a,s)=>a+coverage(s,state.done),0), estimate=netMarks(covered,accuracy,attempt);
const scoreCard=card('span12 score-card',el('div',{className:'score-kicker'},el('span',{className:'label'},'MARKS POTENTIAL'),el('span',{className:'status-pill'},'Updated with every topic')),el('div',{className:'score-hero'},el('div',null,el('div',{className:'score-number metric','data-score':covered.toFixed(2)},el('span',{key:covered.toFixed(2),className:'number-change'},covered.toFixed(1)),el('small',null,' / 300')),el('p',{className:'muted'},'Estimated marks covered by your completed topics'),el('div',{className:'score-meter'},el('i',{style:{width:(covered/3)+'%'}})),el('small',{className:'muted'},'Every completed subtopic adds to this total.')),el('div',{className:'score-orbit'},h(Ring,{v:covered/3,c:'#83e2b4',text:(covered/3).toFixed(1)+'%'}))),el('div',{className:'score-subjects'},names.map((s,i)=>el('div',{key:s,className:'score-mini',style:{'--subject':colors[i]}},el('div',{className:'label'},s),el('div',{className:'score-mini-number'},coverage(s,state.done).toFixed(1),el('small',null,' / 100')),bar(coverage(s,state.done),colors[i]),el('small',{className:'muted'},progress(s).d+' topics covered')))),el('div',{className:'score-estimate'},el('div',{className:'estimate-result'},el('div',{className:'label'},'Exam score scenario'),el('div',{className:'metric'},el('span',{key:estimate.toFixed(2),className:'number-change'},estimate.toFixed(1)),el('small',null,' / 300')),el('p',{className:'muted'},'Based on your selected accuracy and attempt rate, with negative marking. This is a scenario, not a guaranteed result.')),el('div',{className:'estimate-controls'},el('label',null,el('div',{className:'row'},el('strong',null,'Expected accuracy'),el('strong',null,accuracy+'%')),el('input',{type:'range',min:0,max:100,step:5,value:accuracy,onChange:e=>A(+e.target.value),'aria-label':'Expected accuracy'})),el('label',null,el('div',{className:'row'},el('strong',null,'Attempt rate on covered topics'),el('strong',null,attempt+'%')),el('input',{type:'range',min:0,max:100,step:5,value:attempt,onChange:e=>AT(+e.target.value),'aria-label':'Attempt rate'})))),el('details',{className:'method'},el('summary',null,'How is this calculated?'),el('p',{className:'muted'},'Chapter weights use the published 2024–2026 sample of 58 papers, mapped to this roadmap and normalised to 100 marks per subject. Within each chapter, marks are shared equally among the listed topics because matching subtopic frequencies are not available. Some source chapters are grouped or split. Checking a topic is self-reported coverage, not proof of mastery. Scores vary by shift.'),el('a',{href:'https://rankrizz.com/jee-main/chapter-wise-weightage',target:'_blank',rel:'noopener'},'Source: RankRizz · 58 papers ↗')));
const wallet=tokenBalance(state),st=streaks(logs),awards=achievementList(state),unlocked=awards.filter(a=>a.earned||state.earnedAwards?.includes(a.id));
useEffect(()=>{const known=state.earnedAwards||[];const fresh=awards.filter(a=>a.earned&&!known.includes(a.id));if(!fresh.length)return;S(x=>({...x,earnedAwards:[...new Set([...(x.earnedAwards||[]),...fresh.map(a=>a.id)])]}));if(state.notifications)notify('Achievement unlocked · कमाल! · '+fresh.map(a=>a.name).join(', '));},[state.logs,state.done,state.catFeeds,state.earnedAwards]);
function enableNotices(e){const enabled=e?.detail?.enabled!==false;S(x=>({...x,notifications:enabled}));if(enabled)notify('In-app alerts enabled');}
useEffect(()=>{window.addEventListener?.('jee-enable-notifications',enableNotices);return()=>window.removeEventListener?.('jee-enable-notifications',enableNotices)},[]);
function feed(id){const next=buyReward(state,id);if(next===state){notify('Not enough study tokens yet');return;}S(x=>buyReward(x,id));const item=shopItems.find(x=>x.id===id);if(!item.crystal&&typeof window.dispatchEvent==='function'&&typeof CustomEvent==='function')window.dispatchEvent(new CustomEvent('jee-cat-feed',{detail:{id}}));notify(item.crystal?item.name+' added to your crystal collection!':'Your companion enjoyed '+item.name+'!');}
const rewardSummary=card('span12 reward-summary',el('div',{className:'row'},el('div',null,el('div',{className:'label'},'YOUR LITTLE REWARDS'),el('h2',null,'Good things take a little सब्र.'),el('p',{className:'muted'},'Study at your pace. Spend your earned tokens on your Pokémon.')),el('div',{className:'token-puck'},el('span',null,'✦'),el('strong',null,wallet),el('small',null,'tokens'))),el('div',{className:'reward-stats'},el('div',null,el('strong',null,st.current+' days'),el('small',null,'Current streak')),el('div',null,el('strong',null,spentTokens(state)),el('small',null,'Tokens spent')),el('div',null,el('strong',null,fmt(studySeconds(logs)/60)),el('small',null,'Total study'))),el('div',{className:'poke-xp'},el('div',{className:'row'},el('strong',null,'PARTNER · LV '+pokemonXP(state).level),el('small',null,pokemonXP(state).progress+' / 100 XP')),bar(pokemonXP(state).progress,'#91e8b1'),el('p',{className:'poke-xp-caption muted'},pokemonXP(state).xp+' total XP · 1 XP/min studied + 2 XP/token spent'),state.pokemonRevealed&&knownLine(state.pokemonStarter)?(()=>{const g=growthProgress(state,knownLine(state.pokemonStarter));return g.complete?null:el('div',{className:'growth-mini'},el('div',{className:'row'},el('small',null,'Next evolution'),el('small',null,g.ready?'Ready!':Math.floor(g.percent)+'%')),bar(g.percent,'#c5a6f2'),el('small',{className:'muted'},Math.min(g.days,g.target.days)+' / '+g.target.days+' study days'))})():null,el('div',{className:'poke-xp-actions'},btn(state.pokemonRevealed?'View Pokémon →':lotteryIds(state).some(id=>giftPokemon.has(id))?'View Pokémon gift →':'Reveal your Pokémon →',()=>window.jeePokemon?.open(),'primary'))),btn('Explore rewards →',()=>go('rewards'),'primary'));
const ownedGifts=lotteryIds(state).filter(id=>giftPokemon.has(id));
const giftCard=ownedGifts.length?card('span12 reward-gifts',el('div',null,el('h2',null,'Pokémon gifts'),
    el('p',null,ownedGifts.map(id=>giftPokemon.get(id)).join(', ')+' is in your collection.')),
    btn('View Pokémon gift',()=>window.jeePokemon?.open(),'primary')):null;
const rewardPage=el('div',{className:'reward-page'},hero('YOUR STUDY COMPANION','Study. Earn.','Explore.',el('span',null,'Your ',hindi('मेहनत'),' earns tokens and helps your partner grow.')),el('div',{className:'grid'},giftCard,rewardSummary),el('div',{className:'section'},el('div',{className:'row'},el('h2',null,'The Poké Mart'),el('span',{className:'muted'},'1 token / 5 minutes studied')),el('div',{className:'grid shop-grid'},shopItems.map(item=>card('span4 shop-item',el('div',{className:'food-art',style:{'--food':item.tone}},el('span',{role:'img','aria-label':item.name},item.emoji)),el('div',{className:'label'},item.crystal?'CRYSTAL · '+(state.crystals?.[item.id]||0)+' OWNED':'POKÉ FOOD'),el('h2',null,item.name),el('p',{className:'muted'},item.desc),el('div',{className:'row'},el('strong',{style:{color:item.tone}},'✦ '+item.cost+' tokens'),el('small',{className:'muted'},item.cost*5+' min')),el('button',{className:'primary shop-buy',disabled:wallet<item.cost||!!state.timer?.running,onClick:()=>feed(item.id)},state.timer?.running?'Available after focus':wallet<item.cost?'Keep studying':item.crystal?'Collect crystal':'Buy & feed')))),el('p',{className:'muted'},'Crystals are collectible keepsakes; all items grant study XP through tokens spent. Evolution still follows study levels. No real money or penalties. आराम is always allowed.')));
const profileInfo=window.jeeAccount?.info()||{}, companion=companionFor(profileInfo.profile?.member_id||profileInfo.guestId||'local'), xp=pokemonXP(state).xp, level=pokemonXP(state).level, partner=window.jeePokemon?.get?.(), target=examTarget(state), days=target?Math.max(0,Math.ceil((+target.date-Date.now())/86400000)):null;
const chooseYear=()=>{YP(Number(state.examYear)||2027);YE(true)}; const enterStudy=()=>{if(!examTarget(state)){document.getElementById('welcome-year')?.scrollIntoView({behavior:'smooth',block:'center'});return}go('home');window.dispatchEvent(new Event('jee-intro-complete'))};
const examSettings=el('div',{className:'exam-selects'},el('div',{className:'label'},'JANUARY SESSION'),el('strong',null,state.examYear||'Choose your year'),btn('Change year',chooseYear));
const yearPanel=el('div',{className:'year-panel','aria-label':'Choose your JEE Main year'},el('div',{className:'year-wheel'},el('button',{className:'year-step','aria-label':'Previous year',disabled:yearPick<=2027,onClick:()=>YP(y=>Math.max(2027,y-1))},'⌃'),el('div',{className:'year-track',onTouchStart:e=>{e.currentTarget.dataset.touchY=e.touches[0].clientY},onTouchEnd:e=>{const dy=Number(e.currentTarget.dataset.touchY)-e.changedTouches[0].clientY;if(Math.abs(dy)>22)YP(y=>Math.max(2027,Math.min(2040,y+(dy>0?1:-1))))},onKeyDown:e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();YP(y=>Math.max(2027,Math.min(2040,y+(e.key==='ArrowDown'?1:-1))))}},tabIndex:0,role:'spinbutton','aria-label':'Exam year','aria-valuemin':2027,'aria-valuemax':2040,'aria-valuenow':yearPick},el('div',{className:'year-fade'},yearPick>2027?yearPick-1:'—'),el('div',{className:'year-selected',key:yearPick},yearPick),el('div',{className:'year-fade'},yearPick<2040?yearPick+1:'—')),el('button',{className:'year-step','aria-label':'Next year',disabled:yearPick>=2040,onClick:()=>YP(y=>Math.min(2040,y+1))},'⌄')),el('div',{className:'year-native'},el('label',null,'Exam year',el('select',{'aria-label':'Select exam year',value:yearPick,onChange:e=>YP(+e.target.value)},Array.from({length:14},(_,i)=>el('option',{key:i,value:2027+i},2027+i))))),btn('Confirm January '+yearPick,()=>{S(x=>({...x,examYear:yearPick,examSession:'january'}));YE(false);window.dispatchEvent?.(new CustomEvent('jee-year-confirmed'));if(page!=='account')go('home');if(page==='welcome')window.dispatchEvent(new Event('jee-intro-complete'));},'primary'),yearEditing&&examTarget(state)?btn('Cancel',()=>{YE(false);if(page!=='account')go('home')}):null,el('small',{className:'muted'},'Future dates are estimates.')); 
const countdown=card('span12 exam-card account-exam',el('div',{className:'exam-top'},el('div',{className:'exam-copy'},el('div',{className:'label'},'YOUR EXAM'),el('h2',null,'JEE Main'),target?el('div',{className:'exam-days'},days,el('small',null,' days left')):el('p',{className:'muted'},'Choose your examination year.'),target?el('p',{className:'muted'},(target.official?'Published session start':'Estimated session start')+' · '+target.date.toLocaleDateString('en-IN',{timeZone:'Asia/Kolkata',day:'numeric',month:'long',year:'numeric'})):null),yearEditing?yearPanel:examSettings),el('a',{className:'exam-official',href:'https://jeemain.nta.nic.in/',target:'_blank',rel:'noopener'},'Official NTA dates ↗'));
const handheld=card('span12 handheld-card',el('details',{className:'handheld-secret'},el('summary',null,'✧  A little secret  ·  खोलो'),el('div',{className:'handheld-shell','data-pattern':companion.pattern,style:{'--shell-hue':companion.hue,'--shell-pattern':companion.pattern,'--shell-color':companion.colors[1],'--shell-button':companion.colors[2],'--shell-pad':companion.colors[3]},'data-color':companion.colors[0],'data-finish':companion.finish},el('div',{className:'handheld-brand'},el('strong',null,'POKÉ PAL'),el('span',null,'POCKET EDITION')),el('div',{className:'handheld-screen'},el('div',{className:'handheld-status'},'LV '+level,' ♥ '+(Number(state.catFeeds)||0)),state.pokemonRevealed&&partner?el('div',{className:'handheld-mon'},el('img',{src:partner.sprite,'data-pokemon-sprite':partner.id,alt:partner.name,width:96,height:96}),el('strong',null,partner.name)):el('div',{className:'handheld-mon'},el('span',{className:'poke-ball','aria-hidden':true}),el('strong',null,'Unknown companion')),el('div',{className:'handheld-xp'},'XP '+xp%100+' / 100',bar(xp%100,'#344c36'))),el('div',{className:'handheld-hardware'},el('div',{className:'handheld-dpad','aria-hidden':true},el('i'),el('b')),el('div',{className:'handheld-controls'},btn(state.pokemonRevealed?'Care':'Reveal',()=>{if(state.pokemonRevealed)go('rewards');else window.jeePokemon?.open()},'handheld-button'),btn('Visit',()=>window.jeePokemon?.open(),'handheld-button'),btn('Rest',()=>window.jeePokemon?.rest(),'handheld-button'))),el('div',{className:'handheld-system'},el('div',{className:'handheld-select-start','aria-hidden':true},el('i'),el('i')),el('div',{className:'handheld-speaker','aria-hidden':true},'/////')),null),null));
const sectionHeading=(_section,title,desc,link)=>el('div',{className:'section-heading'},el('div',null,el('h2',null,title),el('p',{className:'muted'},desc)),link||null);
const showStory=()=>document.getElementById('welcome-story')?.scrollIntoView({
    behavior:matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='off'?'instant':'smooth',
    block:'start'
});
const studyQuote=()=>el('p',{className:'studio-quote'},launchQuote[0],hindi(launchQuote[1]),launchQuote[2]);
const studyFeatures=[
    {icon:'focus',name:'Focus timer',copy:'Pick a topic, set a timer, and save your study session.'},
    {icon:'plan',name:'Study roadmap',copy:'Plan Class 11 and 12 across Physics, Chemistry, and Mathematics.'},
    {icon:'partner',name:'Pokémon companion',copy:'Earn XP from real study time and grow your pixel-art partner.'}
];
const studioMotionSteps=[
    ['Plan','Pick the next topic in your roadmap.'],
    ['Focus','Give it a dedicated study session.'],
    ['Grow','Save your session to earn companion XP.']
];
const studioMotionShowcase=el('section',{className:'studio-motion-showcase','aria-labelledby':'study-flow-heading'},
    el('div',{className:'studio-motion-stage'},
        el('div',{className:'studio-motion-copy'},
            el('h2',{id:'study-flow-heading'},'One session at a time.'),
            el('ol',{className:'studio-motion-steps'},studioMotionSteps.map(([name,description])=>
                el('li',{key:name,className:'studio-motion-step'},el('strong',null,name),el('span',null,description)))),
            el('div',{className:'studio-motion-meter','aria-hidden':true},el('div',{className:'studio-motion-meter-fill'}))),
        el('div',{className:'studio-motion-visual','aria-hidden':true},
            el('div',{className:'studio-motion-ring'}),
            el('div',{className:'studio-motion-scene studio-motion-plan'},
                el('span',{className:'studio-motion-label'},'Study plan'),
                el('strong',null,'Physics'),
                el('div',{className:'studio-motion-topic'},el('i'), 'Units and Measurements')),
            el('div',{className:'studio-motion-scene studio-motion-focus'},
                el('span',{className:'studio-motion-label'},'Focus session'),
                el('strong',null,'25:00'),
                el('div',{className:'studio-motion-timer-track'},el('i'))),
            el('div',{className:'studio-motion-scene studio-motion-grow'},
                el('img',{src:'assets/jeedex-mark.png',width:44,height:44,alt:''}),
                el('strong',null,'+25 XP'),
                el('span',{className:'studio-motion-label'},'Session saved')))));
const welcome=el('div',{className:'welcome-page'},
    el('section',{className:'studio-hero','aria-labelledby':'welcome-heading'},
        el('div',{className:'studio-hero-light','aria-hidden':true}),
        el('div',{className:'studio-hero-copy'},
            el('h1',{id:'welcome-heading'},'Make today',el('br'),el('span',null,'count.')),
            el('p',null,'Your JEE study plan, focus timer, ',hindi('और'),' Pokémon companion in one place.'),
            studyQuote(),
            el('div',{className:'studio-actions'},
                btn(examTarget(state)?'Enter study space':'Set my study goal',enterStudy,'primary studio-primary'),
                btn('Explore JEEdex',showStory,'studio-secondary')),
            (window.jeeAccount?.info().user||window.jeeIntro?.finished())?
                el('a',{href:'#account',className:'studio-account'},'Your account'):null)),
    el('div',{id:'welcome-story',className:'studio-story'},
        el('div',{className:'studio-feature-grid'},studyFeatures.map(feature=>
            el('article',{key:feature.icon,className:'studio-feature'},
                el('div',{className:'studio-feature-icon '+feature.icon,'aria-hidden':true},el('i')),
                el('h2',null,feature.name),
                el('p',null,feature.copy)))),
        studioMotionShowcase,
        el('section',{id:'welcome-year',className:'studio-year','aria-labelledby':'welcome-target-heading'},
            el('div',null,el('span',{className:'studio-kicker'},'EXAM TARGET'),
                el('h2',{id:'welcome-target-heading'},'When do you sit JEE Main?'),
                el('p',null,'Choose your exam year to set your January countdown.')),
            examTarget(state)&&!yearEditing?
                el('div',{className:'year-confirmed'},el('strong',null,state.examYear),el('p',null,'January attempt'),
                    btn('Enter study space',enterStudy,'primary'),btn('Change year',chooseYear)):yearPanel)));
const reminderSettings=el('section',{className:'card section studio-reminders','aria-labelledby':'countdown-reminders'},
    el('h2',{id:'countdown-reminders'},'Countdown reminders'),
    el('p',{className:'muted'},'Get a system notification each day after 9 AM while JEEdex is running. Import the calendar alerts for reminders when the site is closed.'),
    el('div',{className:'actions'},
        btn(window.jeeCountdown?.enabled()?'Turn off system notifications':'Turn on system notifications',
            ()=>window.jeeCountdown.toggle().then(notify).catch(()=>notify('Could not change notification settings.'))),
        btn('Download calendar alerts',()=>notify(window.jeeCountdown.calendar()))));
const phoneToday=el('section',{className:'phone-today','aria-label':'Today’s study'},
    el('div',{className:'phone-today-title'},el('h1',null,'Today'),el('time',null,new Date().toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'}))),
    el('div',{className:'phone-today-progress'},
        el('p',null,el('strong',null,fmt(today)), ' studied · ',today>=goal?'Daily goal reached':fmt(goal)+' daily goal'),
        el('progress',{'aria-label':'Daily study goal',max:goal,value:Math.min(today,goal)})),
    studyQuote(),
    el('div',{className:'phone-today-actions'},
        btn(t?'Open timer':'Start studying',()=>go('session'),'primary'),
        el('a',{href:'#roadmap'},'Study plan')));
const dashboard=el('div',{className:'dashboard-page'},phoneToday,el('div',{className:'dashboard-intro'},el('div',null,el('div',{className:'eyebrow'},'YOUR STUDY SPACE'),el('h1',null,'Make today ',el('span',null,'count.')),el('p',{className:'studio-dashboard-goal'},fmt(today)+' studied today · '+fmt(goal)+' daily goal'),studyQuote()),btn(t?'Open timer':'Start studying',()=>go('session'),'primary')),sectionHeading('01 / TODAY','Your daily rhythm',el('span',null,'A little progress ',hindi('हर दिन'),'.')),el('div',{className:'grid section'},card('span7 daily-goal-card',el('div',{className:'row'},el('div',null,el('div',{className:'label'},'Today’s study'),el('div',{className:'metric'},fmt(today)),el('p',{className:'muted'},fmt(Math.max(0,goal-today))+' left to your daily goal')),h(Ring,{v:today/goal*100,c:'#83e2b4',text:Math.min(100,Math.round(today/goal*100))+'%'})),bar(Math.min(100,today/goal*100),'#83e2b4'),el('div',{className:'row daily-goal-setting'},el('span',{className:'phone-goal-label'},'Daily goal'),el('select',{value:goal,onChange:e=>S(x=>({...x,goal:+e.target.value})), 'aria-label':'Daily goal'},[30,60,120,180,240,360,480].map(m=>el('option',{value:m,key:m},fmt(m)+' goal'))),btn('Start studying',()=>go('session'),'primary'))),card('span5',el('div',{className:'label'},'Last seven days'),el('div',{className:'metric'},fmt(sum)),el('div',{className:'chart'},week.map(({d,m})=>el('div',{className:'day',key:dateKey(d),title:fmt(m)},el('span',null,Math.round(m)),el('i',{style:{height:Math.max(3,m/Math.max(goal,...week.map(x=>x.m))*95)+'px'}}),el('span',null,d.toLocaleDateString(undefined,{weekday:'short'}))))),el('small',{className:'muted'},week.filter(x=>x.m>0).length+' active days · minutes per day'))),sectionHeading('02 / NEXT STEP','Pick up where you left off','Start with your highest-priority unfinished chapter.'),el('div',{className:'section grid'},card('span7',el('div',{className:'label'},'Up next · estimated marks'),el('h2',{style:{marginTop:10}},next?next.c[0]:'All chapters complete'),el('p',{className:'muted'},next?next.s+' · '+next.estimatedMarks.toFixed(1)+' estimated marks · '+next.c[1].split(';').length+' topics':'Take time to revise.'),el('div',{className:'actions',style:{marginTop:20}},next?btn('Continue chapter',()=>jump(next.s,next.i),'primary'):null,btn('Full roadmap',()=>go('roadmap')))),card('span5',el('div',{className:'label'},'Roadmap completion'),el('div',{className:'metric'},total,' / ',all),bar(total/all*100,'#83e2b4'),el('p',{className:'muted'},'Chapters with every listed topic checked.'))),sectionHeading('03 / YOUR PROGRESS','See how far you’ve come.','Every topic counts.',el('a',{href:'#roadmap'},'Full roadmap →')),el('div',{className:'grid'},subjects),el('div',{className:'grid dashboard-score'},scoreCard),sectionHeading('04 / YOUR COMPANION','A little reward for your work.','Study tokens and XP, at your pace.'),el('div',{className:'grid'},rewardSummary),el('div',{className:'section'},el('h2',null,'Recent activity'),card('span12',logs.length?logs.slice(-7).reverse().map((l,i)=>el('div',{className:'row history-row',key:i},el('div',null,el('strong',null,l.subject),l.chapter?el('p',{className:'muted'},l.chapter+(Array.isArray(l.coveredTopics)?(l.coveredTopics.length?' · Covered '+l.coveredTopics.join(', '):''):(l.topic?' · '+l.topic:''))):null),el('span',{className:'muted'},fmt(l.seconds/60)+' · '+new Date(l.date).toLocaleDateString()))):el('p',{className:'muted'},'Your completed study sessions will appear here.'))));
const isRoad=['roadmap','class11','class12','shared'].includes(page), scope=page==='class11'?'Class 11':page==='class12'?'Class 12':page==='shared'?'Combined':'All chapters';
const scoped=(s,branch='all')=>syllabus[s].map((c,i)=>({c,i})).filter(({c,i})=>gradeVisible(s,i,isRoad?page:'roadmap',includeDeferred)&&branchIncludes(s,c[0],branch));
const scopedCards=names.map((s,i)=>{const items=scoped(s),count=items.length,marks=items.reduce((a,{i})=>a+chapterMarks(s,i),0),done=items.reduce((a,{i})=>a+chapterCovered(s,i,state.done),0),complete=items.filter(({c,i})=>c[1].split(';').every((_,j)=>state.done[key(s,i,j)])).length;return card('span4 subject-card',el('div',{className:'row'},el('div',null,el('div',{className:'label'},s),el('div',{className:'metric'},complete,'/',count),el('div',{className:'muted'},'chapters completed')),h(Ring,{v:marks?done/marks*100:0,c:colors[i],text:Math.round(marks?done/marks*100:0)+'%'})),bar(marks?done/marks*100:0,colors[i]),el('div',{className:'row'},el('small',{className:'muted'},done.toFixed(1)+' / '+marks.toFixed(1)+' marks'),btn('Explore →',()=>selectRoadSubject(s))))});
const deferredCount=Object.values(xiNeeds).reduce((a,x)=>a+Object.keys(x).length,0), class12Count=names.reduce((a,s)=>a+gradeMap[s].filter(g=>g===12).length,0);
const priorityLabels=['','High priority','Medium priority','Lower priority'];
const priorityDesc=['','Highest estimated marks in this view','Mid-range estimated marks in this view','Lower estimated marks in this view'];
const priorityColors=['','#83e2b4','#e7ce8a','#a5acbd'];
const selectedItems=scoped(sub,roadChemistry)
    .map(item=>({...item,estimatedMarks:chapterMarks(sub,item.i)}))
    .sort(compareChapterMarks)
    .map((item,index,items)=>{
        // Keep equal estimates in the same priority group.
        const firstEqualIndex=items.findIndex(other=>other.estimatedMarks===item.estimatedMarks);
        const priority=1+Math.floor(3*firstEqualIndex/items.length);
        return {...item,rank:index+1,priority};
    });
const visibleItems=selectedItems.filter(({c,i,priority})=>{const n=c[1].split(';').filter((_,j)=>state.done[key(sub,i,j)]).length;return (filter==='all'||+filter===priority)&&(!only||n!==c[1].split(';').length)&&(!query.trim()||c.join(' ').toLowerCase().includes(query.trim().toLowerCase()))});
const [showRankedTopics,setShowRankedTopics]=useState(false);
function changeRoadTopic(i,j,checked){
    S(current=>({...current,done:{...current.done,[key(sub,i,j)]:checked}}));
    notify((checked?'+':'−')+topicMarks(sub,i,j).toFixed(2)+' estimated marks · '+syllabus[sub][i][1].split(';')[j]);
}
const topicQuery=query.trim().toLowerCase();
const rankedTopics=showRankedTopics?visibleItems.flatMap(({c,i})=>c[1].split(';').map((name,j)=>({
    chapter:c[0],name,i,j,marks:topicMarks(sub,i,j),
}))).filter(({chapter,name,i,j})=>
    (!only||!state.done[key(sub,i,j)])&&(!topicQuery||(chapter+' '+name).toLowerCase().includes(topicQuery))
).sort((a,b)=>b.marks-a.marks||a.i-b.i||a.j-b.j):[];
const rankedTopicsView=rankedTopics.length?el('section',{className:'card ranked-topic-list','aria-label':'Topics by estimated marks'},
    el('p',{className:'muted ranked-topic-note'},'Each chapter’s estimated marks are split evenly across its subtopics.'),
    rankedTopics.map(({chapter,name,i,j,marks})=>{
        const id=key(sub,i,j);
        const checked=!!state.done[id];
        return el('label',{key:id,className:'topic ranked-topic'+(checked?' checked':''),'data-topic-marks':marks},
            el('input',{type:'checkbox',checked,onChange:event=>changeRoadTopic(i,j,event.target.checked)}),
            el('span',{className:'topic-name'},name,el('small',null,chapter)),
            el('span',{className:'topic-value'},marks.toFixed(2)+' est. marks'));
    })
):el('div',{className:'card no-results'},el('h3',null,'No matching topics'),
    btn('Clear filters',()=>{F('all');Q('');O(false);ID(true)}));

const scopeStats=(s,branch='all')=>{const items=scoped(s,branch);let count=0,done=0,chap=0,marks=0,earned=0;items.forEach(({c,i})=>{const ts=c[1].split(';'),n=ts.filter((_,j)=>state.done[key(s,i,j)]).length;count+=ts.length;done+=n;chap+=n===ts.length?1:0;marks+=chapterMarks(s,i);earned+=chapterCovered(s,i,state.done)});return {count,done,chap,marks,earned,chapters:items.length}};
const activeScope=scopeStats(sub,roadChemistry), subjectTone=colors[names.indexOf(sub)];
function studyFrom(subject,title){
    if(stopwatchActive){go('session');return}
    if(state.timer){go('session');return}
    FS({subject,chapter:title});
    if(subject==='Chemistry')setFocusChemistry('all');
    PQ('');
    GR('roadmap');
    go('session');
    setSetupOpen(true);
}function chapterRow({c,i,rank,estimatedMarks}){const ts=c[1].split(';'),n=ts.filter((_,j)=>state.done[key(sub,i,j)]).length,id=sub+i,expanded=open[id]??!!query.trim(),complete=n===ts.length;return el('article',{className:'chapter '+(expanded?'open ':'')+(complete?'complete':''),id:'ch-'+id,key:id,'data-estimated-marks':estimatedMarks,style:{'--subject':subjectTone}},el('button',{className:'chapter-head',onClick:()=>B(x=>({...x,[id]:!expanded})),'aria-expanded':expanded,'aria-controls':'topics-'+id},el('span',{className:'rank'},complete?'✓':String(rank).padStart(2,'0')),el('div',{className:'chapter-title'},el('h3',null,c[0]),el('span',{className:'chapter-meta'},complete?'Completed':n?'In progress':'Not started',' · ',ts.length,' topics'),page==='class12'&&xiNeeds[sub]?.[i]?el('small',{className:'dependency'},'Class 11 foundation: '+xiNeeds[sub][i]):null),el('div',{className:'chapter-metrics'},el('div',{className:'chapter-score'},chapterCovered(sub,i,state.done).toFixed(1),el('span',null,' / ',estimatedMarks.toFixed(1),' estimated marks')),bar(n/ts.length*100,subjectTone),el('small',{className:'muted'},n,' of ',ts.length,' complete')),el('span',{className:'chev','aria-hidden':true},'⌄')),el('div',{className:'chapter-body',id:'topics-'+id,'aria-hidden':!expanded},el('div',null,el('div',{className:'topics'},el('div',{className:'topics-heading'},el('strong',null,'Topic checklist'),el('span',null,'Estimated marks per topic')),ts.map((topic,j)=>el('label',{className:'topic '+(state.done[key(sub,i,j)]?'checked':''),key:j},el('input',{type:'checkbox',checked:!!state.done[key(sub,i,j)],tabIndex:expanded?0:-1,onChange:e=>changeRoadTopic(i,j,e.target.checked)}),el('span',{className:'topic-name'},topic),el('span',{className:'topic-value'},(state.done[key(sub,i,j)]?'✓ ':'+')+topicMarks(sub,i,j).toFixed(2)))),el('button',{className:'study-chapter',type:'button',tabIndex:expanded?0:-1,onClick:()=>studyFrom(sub,c[0])},'अभी पढ़ना है? · Study chapter →')))))}
const picker=!t&&!stopwatchActive&&setupOpen?el('section',{
        id:'focus-setup',className:'focus-pick studio-focus-setup','aria-labelledby':'focus-setup-title',
        onKeyDown:event=>{if(event.key==='Escape'){event.preventDefault();closeChapterPicker()}},
    },
    el('div',{className:'focus-setup-header'},
        el('h2',{id:'focus-setup-title',tabIndex:-1},'Choose your subject and chapter'),
        el('button',{type:'button',className:'focus-setup-close','aria-label':'Close chapter picker',onClick:closeChapterPicker},'×')),
el('div',{className:'tabs'},names.map(n=>el('button',{key:n,type:'button',className:ss===n?'selected':'','aria-pressed':ss===n,'aria-haspopup':n==='Chemistry'?'dialog':undefined,onClick:()=>selectFocusSubject(n)},n))),el('div',{className:'tabs'},[['class11','Class 11'],['class12','Class 12'],['roadmap','Combined']].map(([g,n])=>el('button',{
        key:g,type:'button',className:grade===g?'selected':'','aria-pressed':grade===g,
        onClick:()=>{
            GR(g);
            const index=syllabus[ss].findIndex(([title])=>title===chapter);
            if(index>=0&&!gradeVisible(ss,index,g,true))FS({subject:ss,chapter:''});
        },
    },n))),ss==='Chemistry'&&focusChemistry!=='all'?el('p',{className:'focus-chemistry-label muted'},chemistryBranchLabel(focusChemistry)):null,el('input',{type:'search',placeholder:'Find a chapter or topic…',name:'focus-search',autoComplete:'off','aria-label':'Find a chapter or topic',value:pq,onChange:e=>PQ(e.target.value)}),el('div',{className:'focus-pick-list'},syllabus[ss].map((c,i)=>({c,i})).filter(({c,i})=>gradeVisible(ss,i,grade,true)&&branchIncludes(ss,c[0],focusChemistry)&&c.join(' ').toLowerCase().includes(pq.trim().toLowerCase()))
    .sort((a,b)=>chapterMarks(ss,b.i)-chapterMarks(ss,a.i)||a.i-b.i).map(({c,i},rank)=>el('article',{key:i,className:'chapter '+(chapter===c[0]?'open':'')},el('button',{type:'button',className:'chapter-head','aria-pressed':chapter===c[0],onClick:()=>selectFocusChapter(c[0])},el('span',{className:'rank'},String(rank+1).padStart(2,'0')),el('h3',null,c[0]),el('span',{className:'focus-mark'},chapterMarks(ss,i).toFixed(1)+' est. marks'),el('span',{'aria-hidden':true},chapter===c[0]?'✓':''))))),
    el('div',{className:'focus-setup-actions'},el('p',{className:'focus-topic-count',role:'status'},chapter||'Choose a chapter'),
    el('button',{type:'button',className:'primary',disabled:!chapter,
        onClick:()=>{setSetupOpen(false);if(focusMode==='endless')startStopwatch();else toggle();requestAnimationFrame(focusClock)}},'Start timer'))) : null;const roadmap=el('div',{className:'roadmap-page'},hero('STUDY PLAN / '+scope,scope==='All chapters'?'Your roadmap.':scope+'.','At your pace.',page==='class12'?'All Class 12 chapter groups are included. Filter by prerequisites when you need to.':page==='class11'?'Start with high-return foundations; then move into dependent and longer chapters.':el('span',null,'Choose a chapter, ',hindi('फिर'),' make ',hindi('प्रगति'),' one topic at a time.')),el('nav',{className:'grade-tabs','aria-label':'Grade filter'},[['class11','Class 11'],['class12','Class 12'],['shared','Combined']].map(([p,label])=>{
        const active=page===p||(p==='shared'&&page==='roadmap');
        return el('a',{key:p,href:'#'+p,className:active?'active':'','aria-current':active?'page':undefined},label);
    })),page==='class12'?el('section',{className:'grade-note card'},el('div',{className:'row'},el('div',null,el('strong',null,includeDeferred?'All '+class12Count+' Class 12 chapter groups':'Independent study · '+(class12Count-deferredCount)+' groups'),el('p',{className:'muted'},includeDeferred?deferredCount+' groups need Class 11 revision. Mixed-grade groups are under Combined.':deferredCount+' groups hidden. Basic algebra and same-grade prerequisites still apply.')),btn(includeDeferred?'Independent only':'Show all Class 12',()=>{ID(!includeDeferred);F('all');Q('');O(false)}))):page==='shared'?el('p',{className:'muted grade-note'},'Includes Class 11, Class 12, and chapters that cover both grades.'):null,
 el('div',{className:'road-overview'},el('div',{className:'road-score'},el('div',null,el('div',{className:'label'},'Total marks coverage'),el('strong',{'data-score':covered.toFixed(2)},el('span',{key:covered.toFixed(2),className:'number-change'},covered.toFixed(1)),' / 300')),el('div',{className:'road-score-right'},el('span',null,'Exam score scenario: '+estimate.toFixed(1)+' / 300'),bar(covered/3,'#83e2b4'))),el('div',{className:'road-subject-tabs tabs',role:'group','aria-label':'Subject'},names.map((s,i)=>{const x=scopeStats(s);return el('button',{key:s,className:s===sub?'selected':'','aria-pressed':s===sub,style:{'--subject':colors[i]},'aria-haspopup':s==='Chemistry'?'dialog':undefined,onClick:()=>selectRoadSubject(s)},el('span',{className:'subject-tab-name'},el('i',null),s),el('strong',null,x.chap,' / ',x.chapters),el('small',null,'chapters complete'),bar(x.count?x.done/x.count*100:0,colors[i]))}))),
 el('div',{className:'road-layout'},el('aside',{className:'road-sidebar'},el('div',{className:'sidebar-heading'},'Priorities by estimated marks'),el('div',{className:'priority-menu'},['all','1','2','3'].map((v,i)=>el('button',{key:v,'aria-pressed':filter===v,className:filter===v?'current':'',onClick:()=>F(v)},el('span',null,i?priorityLabels[i]:'All priorities'),el('small',null,i?selectedItems.filter(x=>x.priority===i).length:selectedItems.length)))),el('div',{className:'sidebar-summary'},el('div',{className:'label'},scope+' · '+sub),el('strong',null,activeScope.done,' / ',activeScope.count),el('small',null,'topics completed'),bar(activeScope.count?activeScope.done/activeScope.count*100:0,subjectTone),el('p',{className:'muted'},activeScope.earned.toFixed(1)+' of '+activeScope.marks.toFixed(1)+' estimated marks covered'))),el('div',{className:'road-content'},el('div',{className:'road-content-heading'},el('div',null,el('div',{className:'label'},scope),el('h2',null,sub==='Chemistry'&&roadChemistry!=='all'?chemistryBranchLabel(roadChemistry):sub)),el('span',{className:'muted result-count','aria-live':'polite'},showRankedTopics?rankedTopics.length+' topics':visibleItems.length+' chapters')),el('div',{className:'filters'},el('input',{type:'search',placeholder:'Find a chapter or topic…',name:'roadmap-search',autoComplete:'off',value:query,onChange:e=>Q(e.target.value),'aria-label':'Search'}),el('select',{value:filter,onChange:e=>F(e.target.value),'aria-label':'Priority'},['all','1','2','3'].map((v,i)=>el('option',{value:v,key:v},i?priorityLabels[i]:'All priorities'))),el('button',{onClick:()=>O(!only),className:only?'primary':'','aria-pressed':only},only?'Unfinished ✓':'Unfinished'),el('button',{type:'button','aria-pressed':showRankedTopics,
        className:showRankedTopics?'primary':'',onClick:()=>setShowRankedTopics(!showRankedTopics)},'Topics by marks')),
        showRankedTopics?rankedTopicsView:visibleItems.length? [1,2,3].map(p=>{const items=visibleItems.filter(x=>x.priority===p);if(!items.length)return null;const completed=items.filter(({c,i})=>c[1].split(';').every((_,j)=>state.done[key(sub,i,j)])).length;return el('section',{className:'priority-group',key:p,style:{'--priority':priorityColors[p]}},el('div',{className:'priority-heading'},el('div',null,el('h3',null,el('i',null),priorityLabels[p]),el('p',{className:'muted'},priorityDesc[p])),el('small',null,completed,' / ',items.length,' complete')),el('div',{className:'chapter-list'},items.map(chapterRow)))}):el('div',{className:'card no-results'},el('h3',null,'No matching chapters'),el('p',{className:'muted'},'Try another search or reset your filters.'),btn('Clear filters',()=>{F('all');Q('');O(false);ID(true)})))));
const timerTotal=t?.total||duration*60, timerPct=rem/timerTotal, clockText=(rem>=3600?String(Math.floor(rem/3600))+':':'')+String(Math.floor(rem/60)%60).padStart(2,'0')+':'+String(rem%60).padStart(2,'0'), endAt=t?.running?new Date(t.end):new Date(Date.now()+rem*1000), timerStatus=t?t.running?'Studying · '+t.subject:'Paused · '+t.subject:'Ready to study';
const dial=el('div',{className:'clock-dial '+(t?.running?'running':'')},el('svg',{viewBox:'0 0 300 300','aria-hidden':true},el('circle',{className:'dial-base',cx:150,cy:150,r:136}),Array.from({length:60},(_,i)=>el('line',{key:i,x1:150,y1:i%5===0?25:29,x2:150,y2:35,transform:'rotate('+i*6+' 150 150)',className:i%5===0?'tick major':'tick'})),el('circle',{className:'dial-arc',cx:150,cy:150,r:136,strokeDasharray:854.513,strokeDashoffset:854.513*(1-timerPct),transform:'rotate(-90 150 150)'})),el('div',{className:'clock-face'},el('div',{className:'clock-status'},el('i',{className:t?.running?'live-dot':'idle-dot'}),timerStatus),el('div',{className:'clock-time '+(rem>=3600?'hours':'')},clockText),el('div',{className:'clock-end'},t&&!t.running?'Timer paused':(t?'Ends at ':'Finishes at ')+endAt.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})),el('div',{className:'clock-caption'},t?fmt((timerTotal-rem)/60)+' studied':'FOCUS TIMER')));
const stopwatchSeconds=Math.floor(elapsedAt(now)/1000);
const stopwatchHours=Math.floor(stopwatchSeconds/3600);
const stopwatchMinutes=Math.floor(stopwatchSeconds/60)%60;
const stopwatchClock=(stopwatchHours?stopwatchHours+':':'')+
    String(stopwatchMinutes).padStart(2,'0')+':'+String(stopwatchSeconds%60).padStart(2,'0');
const stopwatchStatus={running:'Studying',paused:'Paused',stopped:'Total study time'}[stopwatch?.status]||'Ready to study';
const focusModePicker=el('div',{className:'tabs focus-mode-tabs',role:'group','aria-label':'Timer mode'},
    el('button',{type:'button','aria-pressed':focusMode==='countdown',disabled:stopwatchActive,
        className:focusMode==='countdown'?'selected':'',onClick:()=>setFocusMode('countdown')},'Countdown'),
    el('button',{type:'button','aria-pressed':focusMode==='endless',disabled:!!t,
        className:focusMode==='endless'?'selected':'',onClick:()=>setFocusMode('endless')},'Endless'));
const stopwatchCard=card('span7 timer clock-card stopwatch-card',focusModePicker,
    el('div',{className:'stopwatch-face'},
        el('p',{className:'clock-status',role:'status'},stopwatchStatus),
        el('div',{className:'clock-time stopwatch-time','aria-label':'Elapsed study time'},stopwatchClock),
        stopwatch?.chapter?el('p',{className:'muted'},stopwatch.subject+' · '+stopwatch.chapter):null),
    el('div',{className:'clock-controls stopwatch-controls'},
        btn(stopwatch?.status==='running'?'Pause':stopwatch?.status==='paused'?'Resume':stopwatch?'Start again':'Start',toggleStopwatch,'primary stopwatch-toggle'),
        el('button',{type:'button',className:'stopwatch-stop',disabled:!stopwatchActive,onClick:stopStopwatch},'Stop')),
    picker);

const session=el('div',{className:'focus-page'},hero(hindi('फ़ोकस सेशन'),'Study with',el('span',null,hindi('फ़ोकस'),'.'),el('span',null,'Choose what to study and give it your full ',hindi('ध्यान'),'.')),el('div',{className:'grid focus-grid'},focusMode==='endless'?stopwatchCard:card('span7 timer clock-card',focusModePicker,el('div',{className:'row clock-top'},el('div',null,el('span',{className:'label'},'FOCUS / CLOCK'),el('h2',null,hindi('टाइमर')),el('h1',{className:'phone-focus-title'},hindi('फ़ोकस'))),btn(immersive?'Exit zen':'Zen mode',()=>I(!immersive),'zen-button')),dial,el('div',{className:'focus-session-summary'},
        el('p',{className:'focus-session-chapter'},t?(t.subject+' · '+(t.chapter||'Focus session')):(chapter?ss+' · '+chapter:'Choose a subject and chapter below')),
        t?el('p',{className:'muted'},(t.coveredTopics?.length||0)+(t.coveredTopics?.length===1?' topic':' topics')+' covered so far'):null,
        t&&!t.running&&chapterTopics(t.subject,t.chapter).length?btn('Review topics',()=>S(current=>current.timer?{...current,timer:{...current.timer,checkInPending:true}}:current)):null),el('div',{className:'clock-controls'},el('button',{disabled:!t,onClick:()=>{if(confirm('Discard this session?')){N(Date.now());S(x=>{let y={...x};delete y.timer;return y})}},className:'clock-action cancel'},'Cancel'),el('button',{onClick:t?toggle:openChapterPicker,'aria-expanded':t?undefined:setupOpen,'aria-controls':!t&&setupOpen?'focus-setup':undefined,className:'clock-action '+(t?.running?'pause':'start')},t?.running?'Pause':t?'Resume':'Start focus')),el('button',{disabled:!t,onClick:finish,className:'save-session'},'Save & finish'),el('div',{className:'timer-setup '+(t?'locked':'')},el('div',{className:'label'},'SESSION LENGTH'),el('div',{className:'preset-row'},[15,25,45,60,90].map(m=>el('button',{key:m,disabled:!!t,onClick:()=>{D(m);N(Date.now())},className:duration===m?'chosen':'','aria-pressed':duration===m},m+'m'))),el('div',{className:'row timer-options'},el('label',null,'Custom minutes',el('input',{type:'number',min:1,max:180,step:1,value:duration,disabled:!!t,onChange:e=>{if(e.target.value!=='')D(Math.max(1,Math.min(180,Math.round(+e.target.value))));N(Date.now())}})),)),picker,el('p',{className:'timer-note'},'Your countdown continues when you switch pages or return to the app.')),el('div',{className:'span5 focus-side'},card('today-focus',el('div',{className:'label'},'YOUR DAY'),el('div',{className:'row'},el('div',null,el('div',{className:'metric'},fmt(today)),el('p',{className:'muted'},'of '+fmt(goal)+' daily goal')),h(Ring,{v:today/goal*100,c:'#83e2b4',text:Math.min(100,Math.round(today/goal*100))+'%'})),bar(Math.min(100,today/goal*100),'#83e2b4'),el('p',{className:'muted'},logs.filter(l=>dateKey(l.date)===dateKey(Date.now())).length+' sessions today')),tools,card('focus-note',el('span',{className:'pixel-paw','aria-hidden':true},'✦'),el('h2',null,el('span',null,'Small steps build ',hindi('हौसला'),'.')),el('p',{className:'muted'},'Take a break, ',hindi('फिर'),' come back at your own pace.')))));
const ac=window.jeeAccount, info=ac?.info()||{}, signed=!!info.user, accountPage=el('div',{className:'account-page'},hero('YOUR PROFILE','Your study','record.',el('span',null,'Your account, study stats, ',hindi('और'),' preferences.')),el('div',{className:'grid'},card('span12 account-identity',el('div',{className:'row'},el('div',null,el('div',{className:'label'},signed?'REGISTERED ACCOUNT':'GUEST PROFILE'),el('h2',null,signed?(info.profile?.username||info.user.user_metadata?.full_name||info.user.email||'Student'):'Your study space'),el('p',{className:'muted'},signed?(info.user.email||'Signed in'):'Study without an account or register to sync across devices.')),el('div',{className:'account-avatar','aria-hidden':true},'✦')),el('details',{className:'member-details'},el('summary',null,'Account details'),el('div',{className:'account-id'},el('span',{className:'label'},'Member ID'),el('code',null,info.profile?.member_id||info.guestId||'Local only'),btn('Copy ID',()=>ac?.copyID(),'quiet'))),btn(window.jeeMobileInstall?.android?'Install JEEdex':'Add to Home Screen',()=>window.jeeMobileInstall?.open(),'quiet mobile-install-entry'),null,btn(state.pokemonRevealed?'View partner':'Reveal partner',()=>window.jeePokemon?.open()),el('p',{className:'account-status',role:'status'},info.message||'Local mode'),signed?el('div',{className:'actions'},btn('Edit profile',()=>window.jeeProfileDialog?.open()),btn('Sign out',()=>ac.signOut()),btn('Sync now',()=>ac.save()),info.hasBackup?btn('Download sync recovery',()=>ac.downloadProgress(true)):null,info.conflict?btn('Use cloud copy',()=>ac.restore()):null,info.conflict?btn('Keep this device’s copy',()=>ac.overwrite(),'primary'):null):el('div',{className:'account-login account-entry'},el('div',{className:'account-entry-copy'},el('strong',null,'Make this space yours.'),el('p',{className:'muted'},'Keep your study history, achievements and companion together.')),el('div',{className:'actions'},btn('Sign in or create account',()=>window.jeeAuthDialog.open(),'primary')),el('small',{className:'muted'},'No password needed. Guest mode is always available.')),null),card('span4 account-stat',el('div',{className:'label'},'Lifetime study'),el('div',{className:'metric'},fmt(studySeconds(logs)/60)),el('p',{className:'muted'},logs.length+' saved sessions')),card('span4 account-stat',el('div',{className:'label'},'Current streak'),el('div',{className:'metric'},st.current,' days'),el('p',{className:'muted'},'Best · '+st.best+' days')),card('span4 account-stat',el('div',{className:'label'},'Tokens available'),el('div',{className:'metric'},wallet),el('p',{className:'muted'},tokensEarned(logs)+' earned · '+spentTokens(state)+' spent')),card('span6 account-stat',el('div',{className:'label'},'Marks coverage'),el('div',{className:'metric'},covered.toFixed(1),' / 300'),bar(covered/3,'#83e2b4'),el('p',{className:'muted'},'Estimated net marks · '+estimate.toFixed(1))),card('span6 account-stat',el('div',{className:'label'},'Roadmap progress'),el('div',{className:'metric'},total,' / ',all),bar(total/all*100,'#91c9f1'),el('p',{className:'muted'},names.reduce((a,s)=>a+progress(s).d,0)+' topics completed')),card('span12 accomplishments-card',el('details',{className:'accomplishments'},el('summary',null,el('div',{className:'accomplishments-icon','aria-hidden':true},'✦'),el('div',{className:'accomplishments-title'},el('h2',null,'Accomplishments'),el('p',{className:'muted'},unlocked.length+' of '+awards.length+' unlocked · शाबाश!')),el('span',{className:'accomplishments-chevron','aria-hidden':true},'⌄')),el('div',{className:'accomplishments-content'},el('p',{className:'muted'},'A streak counts days with at least 30 minutes of saved study. Earned badges stay with you.'),el('div',{className:'accomplishments-list'},awards.map(a=>{const got=unlocked.some(x=>x.id===a.id);return el('div',{key:a.id,className:'accomplishment-row '+(got?'earned':'locked')},el('div',{className:'award-icon',style:{'--award':a.tone}},a.icon),el('div',{className:'accomplishment-info'},el('h3',null,a.name),el('p',{className:'muted'},a.desc),bar(got?100:Math.min(100,a.value/a.target*100),a.tone)),el('span',{className:'award-status'},got?'Unlocked':Math.min(100,Math.floor(a.value/a.target*100))+'%'))})))))) ,el('div',{className:'grid section'},subjects),el('div',{className:'grid section'},countdown),el('div',{className:'grid section'},handheld),reminderSettings,el('div',{className:'account-preferences card section'},btn('Appearance preferences',()=>window.jeePreferences?.open()),btn('Download progress',()=>ac?.downloadProgress())));
return el('div',{className:'app-shell page-'+page+' '+(immersive&&page==='session'?'zen':'')},el('a',{href:'#app-main',className:'studio-skip',onClick:e=>{
        e.preventDefault();document.getElementById('app-main')?.focus();
    }},'Skip to content'),el('header',null,el('nav',null,el('a',{href:'#welcome',className:'brand','aria-label':'JEEdex home'},el('img',{className:'studio-brand-icon',src:'assets/jeedex-mark.png',width:30,height:30,alt:''}),el('span',{translate:'no'},'JEE',el('b',null,'dex'))),el('div',{className:'navlinks',role:'navigation','aria-label':'Study destinations'},[
    ['home','Overview','Today','today'],['roadmap','Roadmap','Plan','plan'],
    ['class11','Class 11'],['class12','Class 12'],['session','Focus','Focus','focus'],
    ['rewards','Rewards','Rewards','rewards'],['account','Account','Account','account']
].map(([p,desktop,phone,icon])=>{
    const active=page===p, planActive=p==='roadmap'&&isRoad&&!active;
    return el('a',{key:p,href:'#'+p,
        className:[active?'active':'',planActive?'phone-plan-active':'',!phone?'phone-secondary':''].join(' '),
        'aria-current':active?'page':undefined,
        'aria-label':p==='session'&&t?.running?'Focus, timer running':undefined},
        phone?el('span',{className:'phone-tab-icon '+icon,'aria-hidden':true},
            p==='session'&&t?.running?el('i',{className:'phone-timer-dot'}):null):null,
        el('span',{className:'phone-desktop-label'},desktop),
        phone?el('span',{className:'phone-tab-label'},phone):null);
})),null)),el('main',{key:page,id:'app-main',tabIndex:-1},isRoad?roadmap:page==='session'?session:page==='rewards'?rewardPage:page==='account'?accountPage:page==='welcome'?welcome:dashboard,el('footer',{className:'studio-footer'},
        page==='welcome'?null:el('p',{className:'studio-marks-note'},'Chapter priorities and marks are estimates.'),
        el('div',{className:'studio-credit-track'},el('div',{className:'studio-credit'},
            el('p',{className:'studio-credit-reader'},'Made by @tiggerthetiger. ry@n <3'),
            el('img',{className:'studio-credit-mark',src:'assets/jeedex-mark.png',alt:'',width:34,height:34}),
            el('div',{className:'studio-credit-stage','aria-hidden':true},
                el('span',{className:'studio-credit-name'},el('small',null,'Made by'),el('strong',null,'@tiggerthetiger')),
                el('span',{className:'studio-credit-signature'},'ry@n ',el('span',null,'<3'))),
            el('button',{type:'button',className:'studio-credit-top','aria-label':'Back to top',onClick:()=>{
                document.getElementById('app-main')?.focus({preventScroll:true});
                window.scrollTo({top:0,behavior:focusScrollBehavior()});
            }},el('span',null,'Back to top'),el('span',{'aria-hidden':true},'↑')))))),chemistryDialog,reviewDialog,toast?el('div',{className:'toast',role:'status'},toast):null)}
// React 16 class lifecycle adapter for this component's local state/effects.
let active=null;
function hookState(initial){const a=active,i=a.cursor++;if(!(i in a.values))a.values[i]=typeof initial==='function'?initial():initial;return [a.values[i],v=>{const next=typeof v==='function'?v(a.values[i]):v;if(!Object.is(next,a.values[i])){a.values[i]=next;a.forceUpdate()}}]}
function hookEffect(fn,deps){const a=active,i=a.cursor++,old=a.effects[i];if(!old||deps.some((v,j)=>!Object.is(v,old.deps[j]))){a.pending.push(()=>{if(old&&typeof old.cleanup==='function')old.cleanup();a.effects[i]={deps,cleanup:fn()}})}}
class Root extends React.Component{constructor(p){super(p);this.values=[];this.effects=[];this.pending=[]}render(){this.cursor=0;this.pending=[];active=this;try{return App()}finally{active=null}}flush(){const p=this.pending;this.pending=[];p.forEach(f=>f())}componentDidMount(){this.flush()}componentDidUpdate(){this.flush()}componentWillUnmount(){this.effects.forEach(e=>{if(e&&typeof e.cleanup==='function')e.cleanup()})}}
window.jeeRemount=()=>{const root=document.getElementById('root');ReactDOM.unmountComponentAtNode(root);ReactDOM.render(h(Root),root)};
try { ReactDOM.render(h(Root),document.getElementById('root')); } catch (error) { console.error(error); window.showStartupError(error.message); }
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});

