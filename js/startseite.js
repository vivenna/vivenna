/* Startseite: Hero-Browser wechselt zwischen den echten Projekten.
   Den Takt gibt der Füllbalken vor: Ist seine CSS-Animation durch, folgt das nächste Projekt. */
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
        if (e.animationName === 'srFill') show(i + 1);
    });
    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); }); });

    /* Nur mit der Maus anhalten: Beim Antippen bliebe die Pause sonst hängen */
    root.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') root.classList.add('is-paused'); });
    root.addEventListener('pointerleave', function () { root.classList.remove('is-paused'); });

    show(0);
})();
