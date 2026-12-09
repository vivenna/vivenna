/* Projekte-Seite: Filter nach Fachrichtung und Durchlauf der Website-Vorschauen */
(function () {
    var chips = document.querySelectorAll('.pf-chip');
    var cases = document.querySelectorAll('.pf-case');

    chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
            var f = chip.getAttribute('data-filter');
            chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
            var shown = 0;
            cases.forEach(function (el) {
                var show = f === 'alle' || el.getAttribute('data-fach') === f;
                el.hidden = !show;
                el.classList.toggle('pf-case--flip', show && shown % 2 === 1);
                if (show) { shown++; el.classList.add('in'); }
            });
        });
    });

    var browsers = document.querySelectorAll('.pf-browser');
    var hasMouse = window.matchMedia('(hover: hover)');

    function toggle(b) { b.classList.toggle('is-scrolling'); }

    /* Sofort zurück an den Seitenanfang, damit die Vorschau beim Wiederkommen neu startet */
    function reset(b) {
        if (!b.classList.contains('is-scrolling')) return;
        b.classList.add('no-anim');
        b.classList.remove('is-scrolling');
        void b.offsetHeight;
        requestAnimationFrame(function () { b.classList.remove('no-anim'); });
    }

    browsers.forEach(function (b) {
        b.addEventListener('click', function () {
            /* Mit Maus übernimmt das Darüberfahren den Durchlauf */
            if (!hasMouse.matches) toggle(b);
        });
        b.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(b); }
        });
    });

    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.intersectionRatio < 0.3) reset(entry.target);
            });
        }, { threshold: [0, 0.3] });
        browsers.forEach(function (b) { io.observe(b); });
    }
})();
