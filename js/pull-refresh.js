(() => {
    if (!('ontouchstart' in window || navigator.maxTouchPoints > 0)) return;

    const root = document.documentElement;
    const indicator = document.createElement('div');
    indicator.className = 'pull-refresh';
    indicator.hidden = true;
    indicator.setAttribute('role','status');
    document.body.append(indicator);
    root.dataset.pullRefresh = '';

    const threshold = 76;
    let gesture = null;
    let refreshing = false;
    let hideTimer = 0;

    const atTop = () => (document.scrollingElement?.scrollTop || 0) <= 1;
    function startsInControl(target){
        if (!(target instanceof Element)) return false;
        if (target.closest('input,textarea,select,[contenteditable],dialog,.pc-storage')) return true;
        for (let parent=target; parent&&parent!==document.body; parent=parent.parentElement){
            if (parent.scrollHeight>parent.clientHeight+2&&/auto|scroll/.test(getComputedStyle(parent).overflowY)) return true;
        }
        return false;
    }
    function reset(){
        gesture = null;
        indicator.hidden = true;
    }
    window.addEventListener('touchstart',event=>{
        clearTimeout(hideTimer);
        if (refreshing) return;
        reset();
        if (event.touches.length!==1||!atTop()||document.querySelector('dialog[open]')||startsInControl(event.target)) return;
        const touch = event.touches[0];
        gesture = {id:touch.identifier,x:touch.clientX,y:touch.clientY,distance:0};
    },{passive:true});

    window.addEventListener('touchmove',event=>{
        if (!gesture) return;
        const touch = event.touches[0];
        if (event.touches.length!==1||!touch||touch.identifier!==gesture.id||!atTop()){reset();return;}
        const vertical=touch.clientY-gesture.y;
        const horizontal=Math.abs(touch.clientX-gesture.x);
        if (vertical < -6 || horizontal > Math.max(14,vertical)){reset();return;}
        gesture.distance=vertical;
        if (vertical < 16){indicator.hidden=true;return;}
        indicator.hidden=false;
        indicator.textContent=vertical>=threshold?'Release to refresh':'Pull down to refresh';
    },{passive:true});

    window.addEventListener('touchend',()=>{
        const commit=gesture?.distance>=threshold&&atTop();
        reset();
        if (!commit) return;
        indicator.hidden=false;
        if (!navigator.onLine){
            indicator.textContent='You’re offline';
            hideTimer=setTimeout(reset,1800);
            return;
        }
        refreshing=true;
        indicator.textContent='Refreshing…';
        requestAnimationFrame(()=>location.reload());
    },{passive:true});
    window.addEventListener('touchcancel',reset,{passive:true});
})();
