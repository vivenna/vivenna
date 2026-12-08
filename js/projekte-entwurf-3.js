/* Projekte – Entwurf 3: Live-Showroom
   Die Website wird in Desktopbreite (1366 px) gerendert und auf die Buehne
   herunterskaliert; in der Handy-Ansicht laeuft sie in echter Handybreite. */
(function () {
    var stage = document.querySelector('.e3-stage');
    var viewport = document.getElementById('e3-viewport');
    var frame = document.getElementById('e3-frame');
    if (!stage || !viewport || !frame) return;

    var loader = document.getElementById('e3-loader');
    var load = document.getElementById('e3-load');
    var urlEl = document.getElementById('e3-url');
    var tabEl = document.getElementById('e3-tabtitle');
    var favEl = document.getElementById('e3-fav');
    var openEl = document.getElementById('e3-open');
    var picks = Array.prototype.slice.call(document.querySelectorAll('.e3-pick'));
    var devBtns = document.querySelectorAll('.e3-device button');
    var room = document.querySelector('.e3-room');

    var DESK_W = 1366, PHONE_BAR = 44;
    var device = window.innerWidth < 700 ? 'phone' : 'desktop';
    var loadTimer = null;

    function fit() {
        var w = viewport.clientWidth, h = viewport.clientHeight;
        if (device === 'phone') {
            /* Handy: ungeskaliert in echter Breite – skalierte iframes malen manche
               Effekte (z. B. Parallax-Ebenen) in Chrome nicht */
            frame.style.width = w + 'px';
            frame.style.height = (h - PHONE_BAR) + 'px';
            frame.style.transform = 'none';
            return;
        }
        var s = w / DESK_W;
        frame.style.width = DESK_W + 'px';
        frame.style.height = Math.ceil(h / s) + 'px';
        frame.style.transform = 'scale(' + s.toFixed(4) + ')';
    }

    function startLoading() {
        loader.classList.remove('is-done');
        load.style.opacity = '1';
        load.style.width = '12%';
        clearTimeout(loadTimer);
        loadTimer = setTimeout(function () { load.style.width = '68%'; }, 250);
    }
    frame.addEventListener('load', function () {
        clearTimeout(loadTimer);
        load.style.width = '100%';
        setTimeout(function () { load.style.opacity = '0'; loader.classList.add('is-done'); }, 300);
    });

    function select(pick, focus) {
        picks.forEach(function (p) {
            var on = p === pick;
            p.setAttribute('aria-selected', on ? 'true' : 'false');
            p.tabIndex = on ? 0 : -1;
            var panel = document.getElementById(p.getAttribute('aria-controls'));
            if (panel) panel.hidden = !on;
        });
        if (focus) pick.focus();
        var color = pick.getAttribute('data-color');
        room.style.setProperty('--pick-color', color);
        urlEl.textContent = pick.getAttribute('data-host');
        tabEl.textContent = pick.getAttribute('data-tab');
        favEl.style.background = color;
        openEl.href = pick.getAttribute('data-url');
        frame.title = 'Live-Website: ' + pick.getAttribute('data-tab');
        if (frame.getAttribute('src') !== pick.getAttribute('data-url')) {
            startLoading();
            frame.src = pick.getAttribute('data-url');
        }
    }

    picks.forEach(function (p, i) {
        p.addEventListener('click', function () { select(p); });
        p.addEventListener('keydown', function (e) {
            var dir = (e.key === 'ArrowDown' || e.key === 'ArrowRight') ? 1 : (e.key === 'ArrowUp' || e.key === 'ArrowLeft') ? -1 : 0;
            if (!dir) return;
            e.preventDefault();
            select(picks[(i + dir + picks.length) % picks.length], true);
        });
    });

    function setDevice(d) {
        var changed = d !== device;
        device = d;
        stage.setAttribute('data-device', d);
        devBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-device') === d ? 'true' : 'false'); });
        fit();
        /* Manche Praxis-Websites erkennen das Geraet nur beim Laden – also neu laden */
        if (changed && frame.getAttribute('src')) {
            startLoading();
            frame.src = frame.getAttribute('src');
        }
    }
    devBtns.forEach(function (b) { b.addEventListener('click', function () { setDevice(b.getAttribute('data-device')); }); });

    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(viewport);
    window.addEventListener('resize', fit);

    setDevice(device);
    select(picks[0]);
})();
