/* Startseite: Hero-Browser wechselt zwischen den echten Projekten.
   Den Takt gibt der Füllbalken vor: Ist seine CSS-Animation durch, folgt das nächste Projekt.
   Sobald jemand selbst ein Projekt wählt, bleibt der Wechsel dauerhaft aus. */
(function () {
    var root = document.querySelector('[data-showcase]');
    if (!root) return;
    var imgs = root.querySelectorAll('.sr-hero-browser__screen img');
    var url = root.querySelector('[data-showcase-url]');
    var name = root.querySelector('[data-showcase-name]');
    var ort = root.querySelector('[data-showcase-ort]');
    var dots = root.querySelectorAll('.sr-hero-dots button');
    var i = 0;

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) root.classList.add('is-autoplay');

    function show(n) {
        i = (n + imgs.length) % imgs.length;
        imgs.forEach(function (img, k) { img.classList.toggle('is-active', k === i); });
        dots.forEach(function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
        url.textContent = imgs[i].getAttribute('data-host');
        name.textContent = imgs[i].getAttribute('data-name');
        ort.textContent = imgs[i].getAttribute('data-ort');
        /* Balken von vorn beginnen lassen, auch beim erneuten Klick auf denselben */
        var fill = dots[i].querySelector('i');
        fill.style.animation = 'none';
        void fill.offsetWidth;
        fill.style.animation = '';
    }

    root.addEventListener('animationend', function (e) {
        if (e.animationName === 'srFill' && root.classList.contains('is-autoplay')) show(i + 1);
    });
    dots.forEach(function (d, k) {
        d.addEventListener('click', function () {
            /* Eigene Auswahl: Wechsel stoppt, der gewählte Balken bleibt ganz gefüllt */
            root.classList.remove('is-autoplay');
            show(k);
        });
    });

    show(0);
})();
