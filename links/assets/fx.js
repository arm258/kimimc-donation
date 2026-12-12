// เอฟเฟกต์พื้นหลังหน้าลิงก์: เส้นความเร็ว · ดวงดาว · กาแล็กซี · หิ่งห้อย · ไฟลุก · ซากุระ · หิมะ · หัวใจ · ฟองสบู่
(function () {
  let cv, ctx, W = 0, H = 0, dpr = 1, raf = 0, parts = [], opt = {}, t0 = 0, neb = null, shoot = [];
  const R = (a, b) => a + Math.random() * (b - a);
  const hexRgb = h => { const n = parseInt(String(h || '#ffffff').replace('#', '').padEnd(6, '0').slice(0, 6), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  const DEF = { stars: '#ffffff', galaxy: '#c4a6ff', fireflies: '#e8ff7a', embers: '#ff7a1a', sakura: '#ffb7d0', snow: '#ffffff', hearts: '#ff4d7a', bubbles: '#bfe9ff', speed: '#ffffff' };

  function size() { dpr = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); neb = null; }
  function count() { const base = { stars: 160, galaxy: 260, fireflies: 34, embers: 90, sakura: 34, snow: 110, hearts: 22, bubbles: 26, speed: 110 }[opt.type] || 60; return Math.round(base * (opt.amount || 1) * Math.min(1.6, (W * H) / (420 * 860))); }
  function make(init) {
    const ty = opt.type, p = { x: R(0, W), y: init ? R(0, H) : H + 20, s: R(0.5, 1) };
    if (ty === 'stars') Object.assign(p, { y: R(0, H), r: R(0.4, 1.8), ph: R(0, 6.28), tw: R(0.6, 2.2) });
    if (ty === 'galaxy') { const a = R(0, 6.28), d = Math.pow(Math.random(), 0.6) * Math.max(W, H) * 0.75, arm = Math.floor(R(0, 3)); Object.assign(p, { a: a + arm * 2.09 + d * 0.006, d, r: R(0.3, 1.7), ph: R(0, 6.28), hue: Math.random() }); }
    if (ty === 'fireflies') Object.assign(p, { y: R(0, H), vx: R(-0.3, 0.3), vy: R(-0.3, 0.3), r: R(1.5, 3.2), ph: R(0, 6.28) });
    if (ty === 'embers') Object.assign(p, { y: init ? R(H * 0.3, H) : H + R(0, 40), vy: R(0.6, 2.2), vx: R(-0.4, 0.4), r: R(1, 3.4), life: R(0.5, 1), ph: R(0, 6.28) });
    if (ty === 'sakura') Object.assign(p, { y: init ? R(-H, H) : -20, vy: R(0.4, 1.1), vx: R(0.2, 0.9), r: R(5, 10), rot: R(0, 6.28), vr: R(-0.03, 0.03), ph: R(0, 6.28) });
    if (ty === 'snow') Object.assign(p, { y: init ? R(0, H) : -10, vy: R(0.3, 1.3), r: R(1, 3.6), ph: R(0, 6.28) });
    if (ty === 'hearts') Object.assign(p, { y: init ? R(0, H) : H + 30, vy: R(0.4, 1.1), r: R(6, 14), ph: R(0, 6.28) });
    if (ty === 'bubbles') Object.assign(p, { y: init ? R(0, H) : H + 30, vy: R(0.3, 1), r: R(5, 22), ph: R(0, 6.28) });
    if (ty === 'speed') { const D = Math.hypot(W, H) / 2; Object.assign(p, { a: R(0, 6.28), d: init ? R(D * 0.15, D) : R(D * 0.12, D * 0.35), L: R(D * 0.25, D * 0.8), w: R(1, 5.5), v: R(6, 16), al: R(0.35, 1) }); }
    return p;
  }
  function nebula(c) {
    neb = document.createElement('canvas'); neb.width = W; neb.height = H; const g = neb.getContext('2d');
    const cols = [c, [255, 90, 180], [90, 140, 255]];
    for (let i = 0; i < 7; i++) { const x = R(W * 0.1, W * 0.9), y = R(H * 0.1, H * 0.9), r = R(Math.min(W, H) * 0.3, Math.max(W, H) * 0.6), cc = cols[i % 3];
      const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rgba(cc, 0.22)); gr.addColorStop(1, rgba(cc, 0)); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
  }
  function heart(x, y, r) { ctx.beginPath(); ctx.moveTo(x, y + r * 0.3); ctx.bezierCurveTo(x, y, x - r, y, x - r, y + r * 0.35); ctx.bezierCurveTo(x - r, y + r * 0.8, x, y + r, x, y + r * 1.25); ctx.bezierCurveTo(x, y + r, x + r, y + r * 0.8, x + r, y + r * 0.35); ctx.bezierCurveTo(x + r, y, x, y, x, y + r * 0.3); ctx.fill(); }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const t = (now - t0) / 1000, sp = opt.speed || 1, ty = opt.type, c = hexRgb(opt.color || DEF[ty]), op = opt.opacity ?? 0.9;
    ctx.clearRect(0, 0, W, H); ctx.globalAlpha = op;
    if (ty === 'galaxy') { if (!neb) nebula(c); ctx.save(); ctx.globalAlpha = op * (0.85 + 0.15 * Math.sin(t * 0.3)); ctx.drawImage(neb, 0, 0); ctx.restore(); ctx.globalAlpha = op; }
    if (ty === 'embers') { const g = ctx.createLinearGradient(0, H, 0, H * 0.55); g.addColorStop(0, rgba(c, 0.35 + 0.08 * Math.sin(t * 5))); g.addColorStop(1, rgba(c, 0)); ctx.fillStyle = g; ctx.fillRect(0, H * 0.55, W, H * 0.45); }
    const cx = W / 2, cy = H * 0.42;
    if (ty === 'speed') {
      const sx = W / 2, sy = H / 2, D = Math.hypot(W, H) / 2;
      const g = ctx.createRadialGradient(sx, sy, D * 0.35, sx, sy, D * 1.05); g.addColorStop(0, rgba(c, 0)); g.addColorStop(1, rgba(c, 0.10)); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i]; p.d += p.v * sp * (0.6 + p.d / D); if (p.d > D * 1.15) { parts[i] = make(false); continue; }
        const fade = Math.min(1, (p.d - D * 0.1) / (D * 0.25)), a = p.al * fade * (0.75 + 0.25 * Math.random());
        const ca = Math.cos(p.a), sa = Math.sin(p.a), nx = -sa, ny = ca, d1 = p.d, d2 = p.d + p.L, w2 = p.w * (1 + p.d / D);
        const gr = ctx.createLinearGradient(sx + ca * d1, sy + sa * d1, sx + ca * d2, sy + sa * d2); gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(0.35, rgba(c, a)); gr.addColorStop(1, rgba(c, a * 0.9));
        ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(sx + ca * d1, sy + sa * d1); ctx.lineTo(sx + ca * d2 + nx * w2, sy + sa * d2 + ny * w2); ctx.lineTo(sx + ca * d2 - nx * w2, sy + sa * d2 - ny * w2); ctx.closePath(); ctx.fill();
      }
      ctx.globalAlpha = 1; return;
    }
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      if (ty === 'stars') { const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * p.tw * sp + p.ph)); ctx.fillStyle = rgba(c, a); ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill(); if (p.r > 1.5) { ctx.fillStyle = rgba(c, a * 0.25); ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3, 0, 6.28); ctx.fill(); } }
      else if (ty === 'galaxy') { const a = p.a + t * 0.02 * sp * (300 / (p.d + 80)); const x = cx + Math.cos(a) * p.d, y = cy + Math.sin(a) * p.d * 0.55; const tw = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2 + p.ph)); const col = p.hue < 0.33 ? [255, 255, 255] : p.hue < 0.66 ? c : [255, 170, 220]; ctx.fillStyle = rgba(col, tw); ctx.beginPath(); ctx.arc(x, y, p.r, 0, 6.28); ctx.fill(); }
      else if (ty === 'fireflies') { p.vx += R(-0.04, 0.04); p.vy += R(-0.04, 0.04); p.vx = Math.max(-0.6, Math.min(0.6, p.vx)); p.vy = Math.max(-0.6, Math.min(0.6, p.vy)); p.x += p.vx * sp; p.y += p.vy * sp; if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10; if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
        const a = Math.max(0, Math.sin(t * 1.4 * sp + p.ph)); const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 6); g.addColorStop(0, rgba(c, a)); g.addColorStop(0.25, rgba(c, a * 0.5)); g.addColorStop(1, rgba(c, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 6, 0, 6.28); ctx.fill(); }
      else if (ty === 'embers') { p.y -= p.vy * sp; p.x += (p.vx + Math.sin(t * 2 + p.ph) * 0.4) * sp; p.life -= 0.0025 * sp; if (p.y < -10 || p.life <= 0) { parts[i] = make(false); continue; }
        const a = Math.min(1, p.life * 1.4) * (0.7 + 0.3 * Math.sin(t * 12 + p.ph)); const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3); g.addColorStop(0, `rgba(255,240,200,${a})`); g.addColorStop(0.35, rgba(c, a)); g.addColorStop(1, rgba(c, 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3, 0, 6.28); ctx.fill(); }
      else if (ty === 'sakura') { p.y += p.vy * sp; p.x += (p.vx + Math.sin(t + p.ph) * 0.6) * sp; p.rot += p.vr * sp; if (p.y > H + 20 || p.x > W + 30) { parts[i] = make(false); parts[i].x = R(-W * 0.3, W); continue; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.scale(1, 0.6 + 0.4 * Math.sin(t * 2 + p.ph)); ctx.fillStyle = rgba(c, 0.9); ctx.beginPath(); ctx.moveTo(0, -p.r); ctx.bezierCurveTo(p.r, -p.r * 0.6, p.r * 0.7, p.r * 0.6, 0, p.r); ctx.bezierCurveTo(-p.r * 0.7, p.r * 0.6, -p.r, -p.r * 0.6, 0, -p.r); ctx.fill(); ctx.restore(); }
      else if (ty === 'snow') { p.y += p.vy * sp; p.x += Math.sin(t * 0.8 + p.ph) * 0.4 * sp; if (p.y > H + 10) { parts[i] = make(false); continue; } ctx.fillStyle = rgba(c, 0.85); ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.fill(); }
      else if (ty === 'hearts') { p.y -= p.vy * sp; p.x += Math.sin(t + p.ph) * 0.5 * sp; if (p.y < -30) { parts[i] = make(false); continue; } ctx.fillStyle = rgba(c, 0.25 + 0.5 * Math.min(1, p.y / H)); heart(p.x, p.y, p.r); }
      else if (ty === 'bubbles') { p.y -= p.vy * sp; p.x += Math.sin(t * 0.7 + p.ph) * 0.5 * sp; if (p.y < -30) { parts[i] = make(false); continue; } ctx.strokeStyle = rgba(c, 0.7); ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.28); ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.beginPath(); ctx.arc(p.x - p.r * 0.35, p.y - p.r * 0.35, p.r * 0.18, 0, 6.28); ctx.fill(); }
    }
    // ดาวตก (ดวงดาว / กาแล็กซี)
    if ((ty === 'stars' || ty === 'galaxy') && Math.random() < 0.004 * sp) shoot.push({ x: R(0, W), y: R(0, H * 0.5), vx: R(5, 9), vy: R(2, 4), life: 1 });
    shoot = shoot.filter(s => s.life > 0);
    for (const s of shoot) { s.x += s.vx * sp; s.y += s.vy * sp; s.life -= 0.02 * sp; const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * 10, s.y - s.vy * 10); g.addColorStop(0, `rgba(255,255,255,${s.life})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * 10, s.y - s.vy * 10); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
  window.kdFx = function (o) {
    const key = JSON.stringify(o || {});
    if (window.kdFx._k === key) return; window.kdFx._k = key;
    opt = o || {}; cancelAnimationFrame(raf);
    if (!cv) { cv = document.getElementById('fx'); ctx = cv.getContext('2d'); addEventListener('resize', () => { if (opt.type && opt.type !== 'none') { size(); parts = Array.from({ length: count() }, () => make(true)); } }); }
    cv.style.zIndex = opt.front ? (opt.zFront ?? 7) : (opt.z ?? 1);
    if (!opt.type || opt.type === 'none') { ctx && ctx.clearRect(0, 0, W, H); cv.style.display = 'none'; return; }
    cv.style.display = 'block'; size(); shoot = []; parts = Array.from({ length: count() }, () => make(true)); t0 = performance.now(); raf = requestAnimationFrame(frame);
  };
})();
