(function () {
    AOS.init({
        duration: 600,
        once: true,
        offset: 50,
        easing: 'ease-out-quad',
    });

    const startDate = new Date(2027, 0, 1, 0, 0, 0);
    const clockEl = document.getElementById('clock');
    const slots = {};

    function buildSlots(host, count) {
        host.textContent = '';
        const arr = [];
        for (let i = 0; i < count; i++) {
            const digit = document.createElement('span');
            digit.className = 'digit';
            const roll = document.createElement('span');
            roll.className = 'digit-roll';
            for (let n = 0; n <= 9; n++) {
                const s = document.createElement('span');
                s.textContent = n;
                roll.appendChild(s);
            }
            digit.appendChild(roll);
            host.appendChild(digit);
            arr.push(roll);
        }
        return arr;
    }

    function setNumber(name, value) {
        const host = clockEl.querySelector('[data-slot="' + name + '"]');
        if (!host) return;
        let str = String(value);
        while (str.length < 2) str = '0' + str;
        if (!slots[name] || slots[name].length !== str.length) {
            slots[name] = buildSlots(host, str.length);
        }
        for (let i = 0; i < str.length; i++) {
            slots[name][i].style.setProperty('--d', Number(str[i]));
        }
    }

    function updateElapsed() {
        const now = new Date();
        let diff = now - startDate;
        if (diff < 0) diff = 0;
        setNumber('days', Math.floor(diff / 86400000));
        setNumber('hours', Math.floor(diff / 3600000) % 24);
        setNumber('mins', Math.floor(diff / 60000) % 60);
        setNumber('secs', Math.floor(diff / 1000) % 60);
    }

    if (clockEl) {
        updateElapsed();
        setInterval(updateElapsed, 1000);
    }

    function splitChars(el) {
        const text = el.textContent;
        const frag = document.createDocumentFragment();
        let idx = 0;
        for (let i = 0; i < text.length; i++) {
            const ch = text[i];
            const span = document.createElement('span');
            span.className = 'char' + (ch === ' ' ? ' char--space' : '');
            span.style.setProperty('--i', idx++);
            span.textContent = ch === ' ' ? '\u00A0' : ch;
            frag.appendChild(span);
        }
        el.textContent = '';
        el.appendChild(frag);
    }

    const heroTitle = document.getElementById('heroTitle');
    if (heroTitle) {
        heroTitle.querySelectorAll('.hero-title-line').forEach(splitChars);
        setTimeout(function () {
            heroTitle.classList.add('in');
        }, 150);
    }
})();
