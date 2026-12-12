/* Submenu backdrop: stars, the Milky Way, the Sun and the limb of the Earth, drawn on a canvas and moving slowly. */
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }

  function build(panel, seed) {
    var cv = document.createElement('canvas');
    cv.className = 'menu-sky';
    cv.setAttribute('aria-hidden', 'true');
    panel.insertBefore(cv, panel.firstChild);
    var ctx = cv.getContext('2d'), W = 0, H = 0, dpr = 1, sky = null, S = 0, earth = null, R = 0, raf = 0, t0 = 0;

    function makeSky() {
      var r = rng(seed), i, x, y, a, g;
      S = Math.ceil(Math.sqrt(W * W + H * H)) + 60;
      sky = document.createElement('canvas');
      sky.width = sky.height = Math.round(S * dpr);
      g = sky.getContext('2d'); g.scale(dpr, dpr);
      g.save(); g.translate(S / 2, S / 2); g.rotate(-0.62);
      for (i = 0; i < 34; i++) {            /* faint glow of the galactic band */
        x = (r() - 0.5) * S * 1.15; y = (r() - 0.5) * S * 0.11; a = S * (0.05 + r() * 0.1);
        var h = g.createRadialGradient(x, y, 0, x, y, a);
        h.addColorStop(0, 'rgba(168,182,214,' + (0.035 + r() * 0.035) + ')'); h.addColorStop(1, 'rgba(168,182,214,0)');
        g.fillStyle = h; g.fillRect(x - a, y - a, a * 2, a * 2);
      }
      for (i = 0; i < 9; i++) {             /* dust lanes */
        x = (r() - 0.5) * S * 0.9; y = (r() - 0.5) * S * 0.05; a = S * (0.03 + r() * 0.05);
        var d = g.createRadialGradient(x, y, 0, x, y, a);
        d.addColorStop(0, 'rgba(4,6,10,.34)'); d.addColorStop(1, 'rgba(4,6,10,0)');
        g.fillStyle = d; g.beginPath(); g.ellipse(x, y, a * 2.2, a * 0.6, 0, 0, 6.2832); g.fill();
      }
      for (i = 0; i < 1500; i++) {          /* stars of the band */
        x = (r() - 0.5) * S * 1.2; y = ((r() + r() + r()) / 3 - 0.5) * S * 0.36;
        g.fillStyle = 'rgba(226,232,246,' + (0.12 + r() * 0.5) + ')';
        a = 0.25 + r() * 0.55; g.fillRect(x, y, a, a);
      }
      g.restore();
      for (i = 0; i < 300; i++) {           /* field stars */
        x = r() * S; y = r() * S; a = 0.35 + Math.pow(r(), 3) * 1.25;
        var c = r();
        g.fillStyle = (c < 0.12 ? 'rgba(255,222,190,' : c < 0.26 ? 'rgba(190,212,255,' : 'rgba(240,243,250,') + (0.28 + r() * 0.62) + ')';
        g.beginPath(); g.arc(x, y, a * 0.55, 0, 6.2832); g.fill();
      }
    }

    function makeEarth() {
      var r = rng(seed + 77), i, g, D;
      R = W * 1.3; D = Math.round(R * 2);
      earth = document.createElement('canvas'); earth.width = earth.height = D;
      g = earth.getContext('2d');
      g.beginPath(); g.arc(R, R, R, 0, 6.2832); g.clip();
      g.fillStyle = '#0b2a4d'; g.fillRect(0, 0, D, D);
      for (i = 0; i < 70; i++) {            /* land and shallow water near the rim */
        var ang = r() * 6.2832, rad = R * (0.9 + r() * 0.1), x = R + Math.cos(ang) * rad, y = R + Math.sin(ang) * rad, s = R * (0.02 + r() * 0.05);
        var l = g.createRadialGradient(x, y, 0, x, y, s), land = r() < 0.4;
        l.addColorStop(0, land ? 'rgba(88,84,62,.55)' : 'rgba(24,74,118,.5)'); l.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = l; g.beginPath(); g.ellipse(x, y, s * 1.8, s * 0.7, ang + 1.57, 0, 6.2832); g.fill();
      }
      for (i = 0; i < 1500; i++) {          /* cloud streaks */
        ang = r() * 6.2832; rad = R * (0.86 + r() * 0.14); x = R + Math.cos(ang) * rad; y = R + Math.sin(ang) * rad; s = R * (0.002 + r() * 0.006);
        l = g.createRadialGradient(x, y, 0, x, y, s);
        l.addColorStop(0, 'rgba(244,247,252,' + (0.1 + r() * 0.26) + ')'); l.addColorStop(1, 'rgba(244,247,252,0)');
        g.fillStyle = l; g.beginPath(); g.ellipse(x, y, s * (3 + r() * 7), s * 0.8, ang + 1.57 + (r() - 0.5) * 0.35, 0, 6.2832); g.fill();
      }
    }

    function size() {
      var w = panel.clientWidth, h = panel.clientHeight;
      if (!w || !h || getComputedStyle(cv).display === 'none') return false;
      if (w !== W || h !== H) {
        W = w; H = h; dpr = Math.min(window.devicePixelRatio || 1, 2);
        cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
        makeSky(); makeEarth();
      }
      return true;
    }

    function draw(t) {
      var s = t / 1000, cx = W * 0.5, cy = H + R - H * 0.2, g;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#04060a'; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.translate(W * 0.5, H * 0.4); ctx.rotate(s * 0.0065); ctx.drawImage(sky, -S / 2, -S / 2, S, S); ctx.restore();

      var sx = W * 0.84 + Math.sin(s * 0.05) * W * 0.02, sy = H * 0.13 + Math.cos(s * 0.04) * H * 0.008;   /* the Sun */
      g = ctx.createRadialGradient(sx, sy, 0, sx, sy, W * 0.3);
      g.addColorStop(0, 'rgba(255,244,222,.5)'); g.addColorStop(0.08, 'rgba(255,232,196,.2)'); g.addColorStop(0.4, 'rgba(255,220,180,.045)'); g.addColorStop(1, 'rgba(255,220,180,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#fffaf0'; ctx.beginPath(); ctx.arc(sx, sy, 2.1, 0, 6.2832); ctx.fill();

      ctx.save(); ctx.shadowColor = 'rgba(96,170,255,.75)'; ctx.shadowBlur = 20;                        /* air glow above the limb */
      ctx.fillStyle = '#07182c'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.clip();                              /* the Earth, turning slowly */
      ctx.translate(cx, cy); ctx.rotate(-s * 0.0032); ctx.drawImage(earth, -R, -R, R * 2, R * 2); ctx.rotate(s * 0.0032); ctx.translate(-cx, -cy);
      g = ctx.createLinearGradient(0, 0, W, 0);                                                            /* night on the left, day toward the Sun */
      g.addColorStop(0, 'rgba(2,5,10,.86)'); g.addColorStop(0.45, 'rgba(2,5,10,.5)'); g.addColorStop(1, 'rgba(2,5,10,.08)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      g = ctx.createLinearGradient(0, H - H * 0.2, 0, H); g.addColorStop(0, 'rgba(2,5,10,0)'); g.addColorStop(1, 'rgba(2,5,10,.55)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
      g = ctx.createLinearGradient(0, 0, W, 0); g.addColorStop(0, 'rgba(120,180,255,.18)'); g.addColorStop(1, 'rgba(206,230,255,.85)');
      ctx.strokeStyle = g; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.stroke();
    }

    function frame(now) {
      if (!size()) { raf = 0; return; }
      if (!t0) t0 = now - seed * 37;
      draw(now - t0);
      raf = still ? 0 : requestAnimationFrame(frame);
    }
    function wake() { if (!raf) frame(performance.now()); }   /* draw at once, then keep moving */
    if ('ResizeObserver' in window) new ResizeObserver(wake).observe(panel);
    var group = panel.closest('.nav-group') || panel;
    ['mouseenter', 'focusin', 'click'].forEach(function (e) { group.addEventListener(e, wake); });
    wake();
  }

  var panels = document.querySelectorAll('.nav .dropdown');
  for (var i = 0; i < panels.length; i++) build(panels[i], 4242 + i * 9001);
})();
