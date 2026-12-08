/* Startseite – Variante 2: Hero-Browser wechselt zwischen den echten Projekten */
(function () {
    var root = document.querySelector('[data-showcase]');
    if (!root) return;
    var imgs = root.querySelectorAll('.sr-hero-browser__screen img');
    var url = root.querySelector('[data-showcase-url]');
    var caption = root.querySelector('[data-showcase-caption]');
    var dots = root.querySelectorAll('.sr-hero-dots button');
    var i = 0, timer = null;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function show(n) {
        i = (n + imgs.length) % imgs.length;
        imgs.forEach(function (img, k) { img.classList.toggle('is-active', k === i); });
        dots.forEach(function (d, k) { d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
        url.textContent = imgs[i].getAttribute('data-host');
        caption.innerHTML = '<span>Live: <strong>' + imgs[i].getAttribute('data-name') + '</strong> · ' + imgs[i].getAttribute('data-ort') + '</span>';
    }
    function start() { if (!reduced) { clearInterval(timer); timer = setInterval(function () { show(i + 1); }, 4500); } }

    dots.forEach(function (d, k) { d.addEventListener('click', function () { show(k); start(); }); });
    root.addEventListener('mouseenter', function () { clearInterval(timer); });
    root.addEventListener('mouseleave', start);
    document.addEventListener('visibilitychange', function () { if (document.hidden) clearInterval(timer); else start(); });
    show(0);
    start();
})();
