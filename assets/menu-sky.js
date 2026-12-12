/* Submenu backdrop: footage taken in orbit, from NASA's public video library.
   menu-company: the Earth below the International Space Station.
   menu-tech: one of several clips, picked at random each time the panel opens:
   station modules with a docked spacecraft, a station solar array, a Cygnus cargo spacecraft on the robotic arm,
   CubeSats leaving the station's deployer. */
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clips = { 'menu-company': ['earth'], 'menu-tech': ['station', 'array', 'cygnus', 'cubesat'] };
  var panels = document.querySelectorAll('.nav .dropdown');
  for (var i = 0; i < panels.length; i++) (function (panel) {
    var list = clips[panel.id], cur = -1;
    if (!list) return;
    var v = document.createElement('video');
    v.className = 'menu-sky';
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.tabIndex = -1;
    v.preload = 'none';
    function pick() {
      var n = Math.floor(Math.random() * list.length);
      if (n === cur && list.length > 1) n = (n + 1) % list.length;   /* never the same clip twice in a row */
      if (n === cur) return;
      cur = n;
      v.poster = '/assets/media/menu-sky-' + list[n] + '.jpg';
      v.src = '/assets/media/menu-sky-' + list[n] + '.mp4';
    }
    pick();
    panel.insertBefore(v, panel.firstChild);
    if (!('IntersectionObserver' in window)) return;
    var shown = false;
    new IntersectionObserver(function (e) {          /* play only while the panel is shown */
      if (e[0].isIntersecting) {
        if (shown) pick();
        shown = true;
        if (!still) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      } else v.pause();
    }).observe(v);
  })(panels[i]);
})();
