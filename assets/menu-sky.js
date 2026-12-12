/* Submenu backdrop: footage taken from the International Space Station (NASA, 4K Earth Views, 2021).
   menu-company: the Earth below the station. menu-tech: a station solar array over the Earth. */
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clips = { 'menu-company': 'earth', 'menu-tech': 'array' };
  var panels = document.querySelectorAll('.nav .dropdown');
  for (var i = 0; i < panels.length; i++) (function (panel) {
    var name = clips[panel.id];
    if (!name) return;
    var v = document.createElement('video');
    v.className = 'menu-sky';
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.tabIndex = -1;
    v.preload = 'none';
    v.poster = '/assets/media/menu-sky-' + name + '.jpg';
    v.src = '/assets/media/menu-sky-' + name + '.mp4';
    panel.insertBefore(v, panel.firstChild);
    if (still || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (e) {          /* play only while the panel is shown */
      if (e[0].isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      else v.pause();
    }).observe(v);
  })(panels[i]);
})();
