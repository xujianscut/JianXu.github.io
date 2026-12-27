/* The hills on the home page.
   Each ridge is a Gaussian process draw: random Fourier features give the prior sample, and
   pinned points condition it by Matheron's rule,
       f_post(x) = f(x) + k(x,X) (K + s2 I)^-1 (y - f(X)).
   Far ridges use a Matern-3/2 kernel (rugged), near ones an RBF kernel (smooth). */
(() => {
  const hero = document.getElementById('hero'), cv = document.getElementById('range'), g = cv.getContext('2d');
  const note = hero.querySelector('.note');
  const still = matchMedia('(prefers-reduced-motion: reduce)'), night = matchMedia('(prefers-color-scheme: dark)');
  const M = 56, S2 = 1e-3, root = document.documentElement;
  // base height and amplitude as fractions of the hero's height; l is the length scale in the same unit
  const ridges = [[.585, .066, .30, 1], [.645, .058, .24, 1], [.71, .048, .17, 0], [.775, .042, .20, 0], [.84, .030, .26, 0], [.90, .013, .40, 0]]
    .map(([base, amp, l, rough]) => ({ base, amp, l, rough, pins: [] }));

  let seed = 20;
  const U = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  const N = () => Math.sqrt(-2 * Math.log(U() + 1e-12)) * Math.cos(2 * Math.PI * U());
  for (const r of ridges) r.w = Array.from({ length: M }, () => {
    // Matern-3/2 has a Student-t spectral density with 3 degrees of freedom
    const chi = r.rough ? Math.sqrt((N() ** 2 + N() ** 2 + N() ** 2) / 3) : 1;
    return { om: N() / chi / r.l, ph: 2 * Math.PI * U(), a: N(), b: N() };
  });
  const k = (r, d) => { d = Math.abs(d) / r.l; if (!r.rough) return Math.exp(-d * d / 2); d *= Math.sqrt(3); return (1 + d) * Math.exp(-d); };

  let W, H, asp, xs, colours, t = 0, last = 0, seen = true, raf = 0;

  const prior = (r, x) => { let s = 0; for (const c of r.c) s += c.v * Math.cos(c.om * x + c.ph); return s; };
  // Rotating the weights keeps every frame an exact draw from the same prior
  const weights = r => { const c = Math.cos(t), s = Math.sin(t), q = Math.sqrt(2 / M); r.c = r.w.map(w => ({ om: w.om, ph: w.ph, v: q * (w.a * c + w.b * s) })); };

  function inverse(A) {
    const n = A.length, B = A.map((row, i) => [...row, ...row.map((_, j) => +(i === j))]);
    for (let i = 0; i < n; i++) {
      const p = B[i][i]; for (let j = 0; j < 2 * n; j++) B[i][j] /= p;
      for (let m = 0; m < n; m++) if (m !== i) { const f = B[m][i]; for (let j = 0; j < 2 * n; j++) B[m][j] -= f * B[i][j]; }
    }
    return B.map(row => row.slice(n));
  }
  function solve(r) {
    weights(r);
    const P = r.pins; r.K = inverse(P.map((p, i) => P.map((q, j) => k(r, (p.x - q.x) * asp) + (i === j ? S2 : 0))));
    const d = P.map(p => p.y - prior(r, p.x * asp)), m = P.map(p => p.y);
    r.al = r.K.map(row => row.reduce((s, v, j) => s + v * d[j], 0));
    r.mu = r.K.map(row => row.reduce((s, v, j) => s + v * m[j], 0));
  }
  const cross = (r, x) => r.pins.map(p => k(r, (x - p.x) * asp));
  const value = (r, x) => cross(r, x).reduce((s, v, i) => s + v * r.al[i], prior(r, x * asp));
  const toY = (r, f) => (r.base - r.amp * f) * H, toF = (r, y) => (r.base - y / H) / r.amp;

  // State vector on the Bloch sphere, precessing about the vertical axis
  const state = document.getElementById('state'), tip = document.getElementById('tip');
  function spin() {
    const th = .95, ph = 1.1 + t * 3, x = 46 * Math.sin(th) * Math.sin(ph), y = -46 * Math.cos(th) * .954 + 46 * Math.sin(th) * Math.cos(ph) * .3;
    state.setAttribute('d', `M0 0L${x.toFixed(2)} ${y.toFixed(2)}`); tip.setAttribute('cx', x.toFixed(2)); tip.setAttribute('cy', y.toFixed(2));
  }

  function draw() {
    spin();
    g.clearRect(0, 0, W, H);
    ridges.forEach((r, i) => {
      solve(r);
      const line = new Path2D(), hill = new Path2D(); hill.moveTo(0, H);
      xs.forEach((x, j) => { const y = toY(r, value(r, x)); j ? line.lineTo(x * W, y) : line.moveTo(0, y); hill.lineTo(x * W, y); });
      hill.lineTo(W, H); hill.closePath();
      if (r.pins.length) { // two-sigma posterior band, tight at the pinned points
        const up = [], dn = [];
        for (const x of xs) {
          const c = cross(r, x), m = c.reduce((s, v, a) => s + v * r.mu[a], 0);
          let v = 1; c.forEach((p, a) => c.forEach((q, b) => v -= p * q * r.K[a][b]));
          const sd = 2 * Math.sqrt(Math.max(v, 0)); up.push([x * W, toY(r, m + sd)]); dn.unshift([x * W, toY(r, m - sd)]);
        }
        g.beginPath(); up.concat(dn).forEach(p => g.lineTo(...p)); g.closePath(); g.fillStyle = 'rgba(255,255,255,.2)'; g.fill();
      }
      g.fillStyle = colours[i]; g.fill(hill);
      g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1.2; g.stroke(line);
      for (const p of r.pins) {
        g.beginPath(); g.arc(p.x * W, toY(r, p.y), 6.5, 0, 7); g.fillStyle = '#f0a02c'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke();
      }
    });
  }
  function frame(now) {
    raf = 0;
    const dt = Math.min(now - last, 50) / 1000; last = now;
    let moving = false;
    for (const r of ridges) for (const p of r.pins) { const d = p.to - p.y; if (Math.abs(d) > .004) { p.y += d * (still.matches ? 1 : 1 - Math.exp(-7 * dt)); moving = true; } else p.y = p.to; }
    if (!still.matches) t += dt * .11;
    draw();
    if (seen && (!still.matches || moving)) wake();
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };

  function pin(px, py) {
    for (const r of ridges) { // a click on a point removes it
      const i = r.pins.findIndex(p => Math.hypot(p.x * W - px, toY(r, p.y) - py) < 16);
      if (i >= 0) { r.pins.splice(i, 1); return wake(); }
    }
    const x = px / W, y = Math.min(Math.max(py, H * .4), H * .95), at = ridges.map(r => toY(r, value(r, x)));
    // nearest ridge whose new point would not be hidden behind the ones in front of it
    let best = ridges.length - 1;
    at.forEach((v, i) => { if (at.slice(i + 1).every(f => f > y + 4) && Math.abs(v - y) < Math.abs(at[best] - y)) best = i; });
    const r = ridges[best];
    r.pins = r.pins.filter(p => Math.abs(p.x - x) * W > 26).slice(-5);
    solve(r);
    r.pins.push({ x, y: value(r, x), to: toF(r, y) });
    wake();
  }

  function theme() { const s = getComputedStyle(root); colours = ridges.map((_, i) => s.getPropertyValue('--r' + i).trim()); wake(); }
  function flip() {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : night.matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* storage blocked: lasts for this page only */ }
    theme();
  }
  function size() {
    W = hero.clientWidth; H = hero.clientHeight; asp = W / H;
    const d = Math.min(devicePixelRatio || 1, 2); cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    // keep the front ridge above the caption
    ridges[5].base = Math.min(.90, 1 - (note.offsetHeight + 42) / H); ridges[4].base = Math.min(.84, ridges[5].base - .055);
    const n = Math.min(260, Math.round(W / 5)); xs = Array.from({ length: n + 1 }, (_, i) => i / n); wake();
  }

  const sun = document.getElementById('sun');
  const onSun = e => { const b = sun.getBoundingClientRect(), x = e.clientX, y = e.clientY, c = cv.getBoundingClientRect();
    return Math.hypot(x - b.left - b.width / 2, y - b.top - b.height / 2) < b.width / 2 && ridges.every(r => toY(r, value(r, (x - c.left) / W)) > y - c.top); };
  cv.addEventListener('click', e => { if (onSun(e)) return flip(); const b = cv.getBoundingClientRect(); pin(e.clientX - b.left, e.clientY - b.top); });
  cv.addEventListener('pointermove', e => { cv.style.cursor = onSun(e) ? 'pointer' : ''; });
  sun.addEventListener('click', flip);
  document.getElementById('add').addEventListener('click', () => pin(W * (.08 + .84 * Math.random()), H * (.5 + .32 * Math.random())));
  document.getElementById('clear').addEventListener('click', () => { for (const r of ridges) r.pins = []; wake(); });
  night.addEventListener('change', theme);
  still.addEventListener('change', wake);

  ridges[2].pins = [{ x: .3, y: .7, to: .7 }, { x: .56, y: 1.5, to: 1.5 }];
  theme(); size();
  const ro = new ResizeObserver(size); ro.observe(hero);
  const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }); io.observe(hero);
})();
