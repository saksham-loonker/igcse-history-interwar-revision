/* Visual effects: background particle field, hero globe, custom cursor, heading scramble,
   scroll reveal, scroll HUD, header state and clock. Purely decorative — every effect is guarded,
   respects prefers-reduced-motion, and the app works without any of it. */

const FX = (() => {
  const root = document.documentElement;
  const has = name => typeof window[name] === 'function';
  const reduced = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const fine = () => !!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
  const raf = fn => (has('requestAnimationFrame') ? requestAnimationFrame(fn) : 0);
  let colors = {};
  const readColors = () => {
    const s = getComputedStyle(root);
    const v = n => s.getPropertyValue(n).trim();
    colors = { ink: v('--ink') || '#e9e9ea', dim: v('--dim') || '#8f8f94', faint: v('--faint') || '#55555b', date: v('--date') || '#e9cd84', military: v('--military') || '#ff8c86', dark: root.dataset.theme !== 'light' };
  };
  const alpha = (hex, a) => {
    const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex || '');
    return m ? `rgba(${parseInt(m[1], 16)},${parseInt(m[2], 16)},${parseInt(m[3], 16)},${a})` : `rgba(233,233,234,${a})`;
  };
  const mouse = { x: -1e4, y: -1e4, nx: 0, ny: 0 };

  /* ---------- background field ---------- */
  function field() {
    const c = document.querySelector('#bg');
    if (!c?.getContext) return;
    const ctx = c.getContext('2d');
    let w = 0, h = 0, pts = [];
    const size = () => {
      const r = devicePixelRatio || 1;
      w = window.innerWidth; h = window.innerHeight;
      c.width = w * r; c.height = h * r; ctx.setTransform(r, 0, 0, r, 0, 0);
      const n = Math.round(Math.min(90, w * h / 16000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .12, r: Math.random() * 1.1 + .3 }));
    };
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      const par = window.scrollY * .04;
      for (const p of pts) {
        p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h;
        const y = (p.y - par % h + h) % h;
        ctx.fillStyle = alpha(colors.ink, colors.dark ? .32 : .22);
        ctx.fillRect(p.x, y, p.r, p.r);
        const dx = p.x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 160) {
          ctx.strokeStyle = alpha(colors.ink, (1 - d / 160) * .18);
          ctx.beginPath(); ctx.moveTo(p.x, y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      if (!reduced() && !document.hidden) raf(frame); else setTimeout(() => raf(frame), 500);
    };
    size();
    addEventListener('resize', size);
    raf(frame);
  }

  /* ---------- hero globe: orthographic wireframe with event markers ---------- */
  // [name, lat, lon, year, label dx, label dy] — offsets keep the crowded European labels apart
  const places = [
    ['Versailles', 48.8, 2.1, 1919, -96, -6], ['Geneva', 46.2, 6.1, 1920, -76, 14], ['Ruhr', 51.45, 7.0, 1923, 10, -8], ['Vilna', 54.7, 25.3, 1920, 10, -8],
    ['Åland', 60.2, 20.0, 1921, 10, -8], ['Corfu', 39.6, 19.9, 1923, -58, 16], ['Petrich', 41.4, 23.2, 1925, 10, 4], ['Mukden', 41.8, 123.4, 1931, 10, -8],
    ['Addis Ababa', 9.0, 38.7, 1935, 10, -8], ['Washington', 38.9, -77.0, 1919, 10, -8]
  ];
  const arcs = [['Versailles', 'Washington'], ['Geneva', 'Mukden'], ['Geneva', 'Addis Ababa'], ['Geneva', 'Corfu'], ['Versailles', 'Ruhr']];
  let globeToken = 0;
  function globe(canvas) {
    if (!canvas?.getContext) return;
    const token = ++globeToken;
    const ctx = canvas.getContext('2d');
    const rad = Math.PI / 180;
    let spin = -10, tiltX = 0, tiltY = 0, w = 0, h = 0, last = 0;
    const size = () => {
      const r = devicePixelRatio || 1, b = canvas.getBoundingClientRect();
      w = b.width; h = b.height;
      if (!w || !h) return;
      canvas.width = w * r; canvas.height = h * r; ctx.setTransform(r, 0, 0, r, 0, 0);
    };
    const project = (lat, lon, R, cx, cy, lift = 1) => {
      const lam = (lon + spin) * rad, phi = lat * rad, tilt = (22 + tiltY) * rad;
      const x = Math.cos(phi) * Math.sin(lam);
      const y0 = Math.sin(phi), z0 = Math.cos(phi) * Math.cos(lam);
      const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
      const z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
      return [cx + x * R * lift + tiltX, cy - y * R * lift, z];
    };
    const byName = Object.fromEntries(places.map(p => [p[0], p]));
    const draw = t => {
      if (token !== globeToken || !canvas.isConnected) return;
      const dt = Math.min(64, t - (last || t)); last = t;
      if (!reduced()) spin -= dt * .006;
      tiltX += ((mouse.nx * 18) - tiltX) * .05; tiltY += ((mouse.ny * 8) - tiltY) * .05;
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w * .44, h * .42), cx = w * .55, cy = h * .47;
      // halo
      const g = ctx.createRadialGradient(cx, cy, R * .6, cx, cy, R * 1.35);
      g.addColorStop(0, alpha(colors.ink, 0)); g.addColorStop(.75, alpha(colors.ink, colors.dark ? .045 : .03)); g.addColorStop(1, alpha(colors.ink, 0));
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx + tiltX, cy, R * 1.35, 0, 7); ctx.fill();
      ctx.strokeStyle = alpha(colors.ink, .22); ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx + tiltX, cy, R, 0, 7); ctx.stroke();
      // graticule (front faces solid, back faces ghosted)
      const line = (fn, steps) => {
        for (const front of [false, true]) {
          ctx.strokeStyle = alpha(colors.ink, front ? (colors.dark ? .16 : .2) : .045);
          ctx.beginPath();
          let pen = false;
          for (let i = 0; i <= steps; i++) {
            const [x, y, z] = fn(i / steps);
            if ((z >= 0) === front) { pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true; } else pen = false;
          }
          ctx.stroke();
        }
      };
      for (let lon = -180; lon < 180; lon += 20) line(s => project(-88 + s * 176, lon, R, cx, cy), 60);
      for (let lat = -60; lat <= 75; lat += 15) line(s => project(lat, -180 + s * 360, R, cx, cy), 120);
      // orbit ring
      ctx.strokeStyle = alpha(colors.ink, .08); ctx.setLineDash([2, 6]);
      ctx.beginPath(); ctx.ellipse(cx + tiltX, cy, R * 1.22, R * .3, -.25, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      // arcs between linked places
      for (const [a, b] of arcs) {
        const v = (lat, lon) => [Math.cos(lat * rad) * Math.cos(lon * rad), Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad)];
        const A = v(byName[a][1], byName[a][2]), B = v(byName[b][1], byName[b][2]);
        const om = Math.acos(Math.min(1, A[0] * B[0] + A[1] * B[1] + A[2] * B[2])) || 1e-6;
        ctx.strokeStyle = alpha(colors.date, .6); ctx.beginPath();
        let pen = false;
        for (let i = 0; i <= 48; i++) {
          const s = i / 48, k1 = Math.sin((1 - s) * om) / Math.sin(om), k2 = Math.sin(s * om) / Math.sin(om);
          const P = A.map((x, j) => x * k1 + B[j] * k2);
          const lat = Math.asin(P[2]) / rad, lon = Math.atan2(P[1], P[0]) / rad;
          const [x, y, z] = project(lat, lon, R, cx, cy, 1 + Math.sin(Math.PI * s) * Math.min(.22, om * .12));
          if (z > 0) { pen ? ctx.lineTo(x, y) : ctx.moveTo(x, y); pen = true; } else pen = false;
        }
        ctx.stroke();
      }
      // markers
      ctx.font = '300 10px "JetBrains Mono", monospace';
      for (const [name, lat, lon, year, dx, dy] of places) {
        const [x, y, z] = project(lat, lon, R, cx, cy);
        if (z < 0) continue;
        const pulse = 3 + Math.sin(t / 400 + lon) * 1.5;
        const hot = year >= 1931;
        ctx.fillStyle = hot ? colors.military : colors.ink;
        ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
        ctx.strokeStyle = alpha(hot ? colors.military : colors.ink, .5 * z);
        ctx.strokeRect(x - pulse - 2, y - pulse - 2, (pulse + 2) * 2, (pulse + 2) * 2);
        if (z > .35 && w > 420) {
          ctx.fillStyle = alpha(colors.ink, .75 * z);
          ctx.fillText(`${name.toUpperCase()} · ${year}`, x + dx, y + dy);
        }
      }
      raf(draw);
    };
    size();
    addEventListener('resize', size);
    raf(draw);
  }

  /* ---------- cursor ---------- */
  function cursor() {
    if (!fine() || reduced()) return;
    const el = document.querySelector('.cursor');
    if (!el?.querySelector) return;
    const dot = el.querySelector('.cursor-dot'), ring = el.querySelector('.cursor-ring');
    root.classList.add('has-cursor');
    let rx = 0, ry = 0;
    const loop = () => {
      rx += (mouse.x - rx) * .18; ry += (mouse.y - ry) * .18;
      dot.style.transform = `translate(${mouse.x}px,${mouse.y}px)`;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      raf(loop);
    };
    raf(loop);
    addEventListener('pointerover', e => el.classList.toggle('is-hover', !!e.target.closest?.('a,button,summary,select,input,textarea,label,.map-node')));
    addEventListener('pointerdown', () => el.classList.add('is-down'));
    addEventListener('pointerup', () => el.classList.remove('is-down'));
  }

  /* ---------- heading scramble ---------- */
  const glyphs = '▚▞▖▗▘▝◇◆ΔΞ≡#/\\_-+01';
  function scramble(el) {
    const final = el.textContent;
    if (!final || reduced()) return;
    el.setAttribute('aria-label', final);
    const start = performance.now(), dur = Math.min(900, 280 + final.length * 22);
    const step = now => {
      if (!el.isConnected) return;
      const p = Math.min(1, (now - start) / dur);
      el.textContent = [...final].map((ch, i) => (ch === ' ' || i / final.length < p * 1.15 - .15) ? ch : glyphs[(Math.random() * glyphs.length) | 0]).join('');
      if (p < 1) raf(step); else { el.textContent = final; el.removeAttribute('aria-label'); }
    };
    raf(step);
  }

  /* ---------- scroll reveal ---------- */
  let io = null;
  function reveal(scope) {
    if (reduced() || !has('IntersectionObserver')) return;
    io ||= new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    scope.querySelectorAll(':scope > .section > :is(.panel, details, .note), :scope > .panel, .tiles > *, .grid > *, .views > *, .intel > *, .event-list > details, .ladder > article').forEach((el, i) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add('reveal');
      el.style.transitionDelay = `${(i % 4) * 60}ms`;
      io.observe(el);
    });
  }

  /* ---------- HUD, header, clock ---------- */
  function chrome() {
    const head = document.querySelector('.site-head');
    const pct = document.querySelector('#scroll-pct');
    const onScroll = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const f = Math.min(1, Math.max(0, window.scrollY / max));
      root.style.setProperty('--scroll', f.toFixed(4));
      if (pct) pct.textContent = String(Math.round(f * 100)).padStart(3, '0');
      head?.classList?.toggle('is-scrolled', window.scrollY > 8);
    };
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('pointermove', e => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      mouse.nx = e.clientX / window.innerWidth - .5; mouse.ny = e.clientY / window.innerHeight - .5;
    }, { passive: true });
    const clock = document.querySelector('#clock');
    const tick = () => { if (clock) clock.textContent = new Date().toLocaleTimeString('en-GB', { hour12: false }); };
    tick(); setInterval(tick, 1000);
    onScroll();
    return onScroll;
  }

  let onScroll = () => {};
  function init() {
    readColors();
    if (has('MutationObserver')) new MutationObserver(readColors).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    onScroll = chrome();
    field();
    cursor();
  }

  /** Called by the router after every render. */
  function afterRender(pageId) {
    const hud = document.querySelector('#hud-page');
    const page = App.pages.find(p => p.id === pageId);
    if (hud && page) hud.textContent = `${pageNumber(pageId)} / ${(page.label || pageId).toUpperCase()}`;
    main.querySelectorAll?.('[data-scramble]').forEach(scramble);
    reveal(main);
    onScroll();
  }

  return { init, afterRender, globe };
})();
