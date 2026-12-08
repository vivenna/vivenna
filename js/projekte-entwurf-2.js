/* Projekte – Entwurf 2: Filter nach Fachrichtung und Antippen zum Durchscrollen */
(function () {
    var chips = document.querySelectorAll('.e2-chip');
    var cases = document.querySelectorAll('.e2-case');

    chips.forEach(function (chip) {
        chip.addEventListener('click', function () {
            var f = chip.getAttribute('data-filter');
            chips.forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
            var shown = 0;
            cases.forEach(function (el) {
                var show = f === 'alle' || el.getAttribute('data-fach') === f;
                el.hidden = !show;
                el.classList.toggle('e2-case--flip', show && shown % 2 === 1);
                if (show) { shown++; el.classList.add('in'); }
            });
        });
    });

    /* Touch-Geraete kennen kein Hover: Antippen startet bzw. stoppt den Durchlauf */
    document.querySelectorAll('.e2-browser').forEach(function (b) {
        b.addEventListener('click', function () { b.classList.toggle('is-scrolling'); });
        b.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.classList.toggle('is-scrolling'); }
        });
    });
})();
