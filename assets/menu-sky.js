/* Submenu backdrop: footage taken in orbit, from NASA's public video library.
   Company: the Earth seen from the International Space Station.
   Technology: spacecraft and station hardware in orbit.
   A clip is picked at random each time a panel (or, on phones, the menu) opens. */
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var phone = window.matchMedia('(max-width: 760px)').matches;
  var c = navigator.connection, lite = still || !!(c && (c.saveData || /2g/.test(c.effectiveType || '')));
  var earth = ['earth', 'earth2', 'earth3', 'earth4', 'earth5', 'earth6'];
  var tech = ['station', 'array', 'cupola', 'arm', 'cygnus', 'cygnus-earth', 'cygnus-free', 'cygnus-away', 'dragon', 'dragon2', 'iss', 'iss2', 'cubesat', 'stars'];
  function mount(host, list, cls) {
    var cur = -1;
    var v = document.createElement('video');
    v.className = cls;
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
    return { el: v, start: function () {
      if (!('IntersectionObserver' in window)) { pick(); return; }
      new IntersectionObserver(function (e) {          /* nothing is downloaded until the menu is opened */
        if (e[0].isIntersecting) {
          pick();
          if (lite) { v.removeAttribute('src'); return; }   /* data saver or reduced motion: still picture only */
          var p = v.play(); if (p && p.catch) p.catch(function () {});
        } else v.pause();
      }).observe(v);
    } };
  }
  if (phone) {                                        /* phones: one clip below the list */
    var nav = document.querySelector('.nav');
    if (!nav) return;
    var m = mount(nav, ['earth', 'iss', 'cygnus'], 'menu-sky menu-sky-m');   /* a short list keeps mobile data low */
    nav.appendChild(m.el); m.start();
    return;
  }
  var panels = document.querySelectorAll('.nav .dropdown');
  for (var i = 0; i < panels.length; i++) {
    var list = panels[i].id === 'menu-company' ? earth : panels[i].id === 'menu-tech' ? tech : null;
    if (!list) continue;
    var d = mount(panels[i], list, 'menu-sky');
    panels[i].insertBefore(d.el, panels[i].firstChild); d.start();
  }
})();
