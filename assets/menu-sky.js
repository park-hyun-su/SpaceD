/* Submenu backdrop: time-lapse footage taken by International Space Station crews (NASA Crew Earth Observations).
   menu-company: stars and the Milky Way over the Atlantic, 24 June 2012.
   menu-tech: the Milky Way, storms and sunrise over Africa, 29 December 2011. */
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clips = { 'menu-company': 'atlantic', 'menu-tech': 'africa' };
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
