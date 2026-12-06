(() => {
    const day = 86400000;
    const localKey = () => (window.jeeAccount?.storageKey() || 'jee-focus-v1') + ':countdown-notice';
    const get = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
    const set = (key, value) => localStorage.setItem(key, JSON.stringify(value));
    const dateCode = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('');
    const target = () => examTarget(get(window.jeeAccount?.storageKey() || 'jee-focus-v1') || {});
    const daysLeft = (exam, date) => Math.max(0, Math.ceil((+exam.date - +date) / day));
    const headline = count => count === 0 ? 'JEE Main exam day' : count + (count === 1 ? ' day' : ' days') + ' until JEE Main';
    let checking = false;

    async function check(preview = false) {
        if (checking || typeof Notification === 'undefined' || Notification.permission !== 'granted') return false;
        const key = localKey();
        const preference = get(key);
        const now = new Date();
        const exam = target();
        if (!exam || (!preview && (!preference?.enabled || +now >= +exam.date || now.getHours() < 9 || preference.last === dateCode(now)))) return false;
        checking = true;
        try {
            const sent = await desktopNotice(headline(daysLeft(exam, now)), exam.official ? 'Your JEEdex exam countdown.' : 'JEEdex countdown to your estimated January attempt.');
            if (sent && localKey() === key && get(key)?.enabled) set(key, {enabled:true, last:dateCode(now)});
            return sent;
        } finally { checking = false; }
    }

    window.jeeCountdown = Object.freeze({
        enabled: () => !!get(localKey())?.enabled && typeof Notification !== 'undefined' && Notification.permission === 'granted',
        async toggle() {
            const key = localKey();
            if (this.enabled()) {
                set(key, {enabled:false});
                return 'Countdown notifications are off on this device.';
            }
            if (!target()) return 'Set your exam year first.';
            if (typeof Notification === 'undefined' || !window.isSecureContext) return 'System notifications are unavailable here. Try the calendar alerts.';
            if (await Notification.requestPermission() !== 'granted') return 'Allow notifications in your browser or use calendar alerts.';
            if (navigator.serviceWorker && location.protocol !== 'file:') {
                try {
                    await navigator.serviceWorker.register('/countdown-worker.js', {scope:'/'});
                    await navigator.serviceWorker.ready;
                } catch { /* Desktop browsers can show alerts directly. */ }
            }
            if (localKey() !== key) return 'Account changed. Turn reminders on again.';
            set(key, {enabled:true});
            if (await check(true)) return 'Daily countdown enabled on this device.';
            set(key, {enabled:false});
            return 'This browser could not show a system notification. Try calendar alerts.';
        },
        calendar() {
            const exam = target();
            if (!exam) return 'Set your exam year first.';
            const now = new Date();
            const date = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 9);
            if (date <= now) date.setDate(date.getDate() + 1);
            if (date >= exam.date) return 'Your January countdown has ended.';
            const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//JEEdex//Countdown//EN','CALSCALE:GREGORIAN'];
            const stamp = now.toISOString().replace(/[-:]/g,'').split('.')[0] + 'Z';
            for (; date < exam.date; date.setDate(date.getDate() + 1)) {
                const code = dateCode(date);
                lines.push('BEGIN:VEVENT','UID:'+exam.date.getUTCFullYear()+'-'+code+'@jeedex.vercel.app','DTSTAMP:'+stamp,
                    'DTSTART:'+code+'T090000','DURATION:PT5M','TRANSP:TRANSPARENT',
                    'SUMMARY:'+headline(daysLeft(exam,date)),'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S',
                    'DESCRIPTION:'+headline(daysLeft(exam,date)),'END:VALARM','END:VEVENT');
            }
            const url = URL.createObjectURL(new Blob([[...lines,'END:VCALENDAR',''].join('\r\n')], {type:'text/calendar'}));
            const link = document.createElement('a');
            link.href = url;
            link.download = 'JEEdex-countdown.ics';
            link.click();
            setTimeout(() => URL.revokeObjectURL(url), 60000);
            return 'Open the downloaded file in your calendar and allow alerts there.';
        },
    });
    const checkDaily = () => check().catch(() => {});
    window.addEventListener('jee-account-status', checkDaily);
    window.addEventListener('focus', checkDaily);
    document.addEventListener('visibilitychange', checkDaily);
    setInterval(checkDaily, 30000);
    checkDaily();
})();
