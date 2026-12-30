const { createCanvas, GlobalFonts, Path2D } = require('@napi-rs/canvas');
const path = require('path');
GlobalFonts.registerFromPath(path.join(__dirname, '../fonts/LXGWWenKai-Medium.ttf'), 'WK');
GlobalFonts.registerFromPath(path.join(__dirname, '../fonts/LXGWWenKai-Regular.ttf'), 'WKR');
const W = 1920,
  H = 1080;
function rng(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const TAU = Math.PI * 2;
// ---- textures
function noiseTile(n, seed, amp, base = 128) {
  const c = createCanvas(n, n),
    x = c.getContext('2d'),
    d = x.createImageData(n, n),
    r = rng(seed);
  for (let i = 0; i < n * n; i++) {
    const v = base + (r() - 0.5) * amp;
    d.data[i * 4] = d.data[i * 4 + 1] = d.data[i * 4 + 2] = v;
    d.data[i * 4 + 3] = 255;
  }
  x.putImageData(d, 0, 0);
  return c;
}
const fineGrain = noiseTile(512, 7, 70);
const pulp = (() => {
  // seamless, soft mottling + fibres
  const N = 1024,
    b = createCanvas(N, N),
    y = b.getContext('2d');
  y.fillStyle = '#808080';
  y.fillRect(0, 0, N, N);
  const r = rng(5);
  const wrap = (px, py, R, f) => {
    for (const ox of [-N, 0, N])
      for (const oy of [-N, 0, N]) {
        if (px + ox > -R && px + ox < N + R && py + oy > -R && py + oy < N + R) f(px + ox, py + oy);
      }
  };
  for (let i = 0; i < 520; i++) {
    const px = r() * N,
      py = r() * N,
      R = 30 + r() * 90,
      v = r() < 0.5 ? 255 : 0;
    wrap(px, py, R, (X, Y) => {
      const g = y.createRadialGradient(X, Y, 0, X, Y, R);
      g.addColorStop(0, `rgba(${v},${v},${v},.085)`);
      g.addColorStop(1, `rgba(${v},${v},${v},0)`);
      y.fillStyle = g;
      y.fillRect(X - R, Y - R, 2 * R, 2 * R);
    });
  }
  y.lineWidth = 0.9;
  for (let i = 0; i < 2600; i++) {
    const a = r() * TAU,
      l = 5 + r() * 18,
      px = r() * N,
      py = r() * N,
      k = (r() - 0.5) * 8;
    y.strokeStyle = r() < 0.55 ? 'rgba(255,255,255,.20)' : 'rgba(0,0,0,.13)';
    wrap(px, py, 30, (X, Y) => {
      y.beginPath();
      y.moveTo(X, Y);
      y.quadraticCurveTo(
        X + Math.cos(a) * l * 0.5 + k,
        Y + Math.sin(a) * l * 0.5 - k,
        X + Math.cos(a) * l,
        Y + Math.sin(a) * l,
      );
      y.stroke();
    });
  }
  return b;
})();
class Stage {
  constructor(w = W, h = H) {
    this.w = w;
    this.h = h;
    this.c = createCanvas(w, h);
    this.x = this.c.getContext('2d');
    this.g = createCanvas(w, h);
    this.gx = this.g.getContext('2d');
    this.k = 1;
  }
  reset() {
    for (const k of [this.x, this.gx]) {
      k.setTransform(1, 0, 0, 1, 0, 0);
      k.globalAlpha = 1;
      k.globalCompositeOperation = 'source-over';
      k.filter = 'none';
    }
    this.gx.clearRect(0, 0, this.w, this.h);
    this.k = 1;
  }
  reset2() {
    for (const k of [this.x, this.gx]) k.setTransform(1, 0, 0, 1, 0, 0);
    this.k = 1;
  }
  clip(p, fn, rule = 'nonzero') {
    for (const k of [this.x, this.gx]) {
      k.save();
      k.clip(p, rule);
    }
    fn();
    for (const k of [this.x, this.gx]) k.restore();
  }
  alpha(a, fn) {
    const A = this.x.globalAlpha,
      B = this.gx.globalAlpha;
    this.x.globalAlpha = A * a;
    this.gx.globalAlpha = B * a;
    this._a = (this._a ?? 1) * a;
    fn();
    this._a /= a || 1;
    if (!a) this._a = 1;
    this.x.globalAlpha = A;
    this.gx.globalAlpha = B;
  }
  // run same transform on both
  at(tx, ty, rot, s, fn) {
    for (const k of [this.x, this.gx]) {
      k.save();
      k.translate(tx, ty);
      k.rotate(rot || 0);
      k.scale(s ?? 1, s ?? 1);
    }
    fn();
    for (const k of [this.x, this.gx]) k.restore();
  }
  flip(fn) {
    for (const k of [this.x, this.gx]) {
      k.save();
      k.scale(-1, 1);
    }
    fn();
    for (const k of [this.x, this.gx]) k.restore();
  }
  paper(p, col, o = {}) {
    const x = this.x;
    const { sh = 10, dx = 0, dy = 4, sa = 0.45, rim = 0.38, edge = 0.22, rw = 1.6, rule = 'nonzero', lit = 0 } = o;
    x.save();
    if (sh) {
      x.shadowColor = `rgba(4,6,26,${sa})`;
      x.shadowBlur = sh * this.k;
      x.shadowOffsetX = dx * this.k;
      x.shadowOffsetY = dy * this.k;
    }
    x.fillStyle = col;
    x.fill(p, rule);
    x.restore();
    if (rim || edge) {
      x.save();
      x.clip(p, rule);
      x.lineJoin = 'round';
      x.lineWidth = rw * 2;
      x.save();
      x.translate(0, rw * 0.55);
      x.strokeStyle = `rgba(255,250,235,${rim})`;
      x.lineWidth = rw;
      x.stroke(p);
      x.restore();
      if (edge) {
        x.save();
        x.translate(0, -rw * 0.9);
        x.strokeStyle = `rgba(6,6,30,${edge})`;
        x.lineWidth = rw;
        x.globalCompositeOperation = 'multiply';
        x.stroke(p);
        x.restore();
      }
      x.restore();
    }
    // paper blocks light coming from behind
    const g = this.gx;
    g.save();
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = '#000';
    g.globalAlpha = (1 - lit) * x.globalAlpha;
    g.fill(p, rule);
    g.restore();
  }
  glow(p, col, a = 1, rule = 'nonzero') {
    const x = this.x,
      g = this.gx;
    x.save();
    x.fillStyle = col;
    x.fill(p, rule);
    x.restore();
    g.save();
    g.globalAlpha *= a;
    g.fillStyle = col;
    g.fill(p, rule);
    g.restore();
  }
  halo(cx, cy, r, col, a = 1) {
    const x = this.x;
    x.save();
    x.globalCompositeOperation = 'screen';
    const gr = x.createRadialGradient(cx, cy, 0, cx, cy, r);
    gr.addColorStop(0, `rgba(${col},${a})`);
    gr.addColorStop(0.35, `rgba(${col},${a * 0.38})`);
    gr.addColorStop(1, `rgba(${col},0)`);
    x.fillStyle = gr;
    x.beginPath();
    x.arc(cx, cy, r, 0, TAU);
    x.fill();
    x.restore();
  }
  finish(o = {}) {
    const { bloom = 1, vig = 0.5, vc = '4,5,22' } = o;
    const x = this.x,
      { w, h } = this;
    for (const [b, a] of [
      [5, 0.6],
      [20, 0.62],
      [64, 0.6],
    ]) {
      const s = b > 30 ? 4 : 2;
      const t = createCanvas(w / s, h / s),
        y = t.getContext('2d');
      y.filter = `blur(${b / s}px)`;
      y.drawImage(this.g, 0, 0, w / s, h / s);
      x.save();
      x.globalCompositeOperation = 'screen';
      x.globalAlpha = a * bloom;
      x.drawImage(t, 0, 0, w, h);
      x.restore();
    }
    x.save();
    x.globalCompositeOperation = 'soft-light';
    x.globalAlpha = o.pulp ?? 0.62;
    x.fillStyle = x.createPattern(pulp, 'repeat');
    x.fillRect(0, 0, w, h);
    x.globalAlpha = 0.22;
    x.fillStyle = x.createPattern(fineGrain, 'repeat');
    x.fillRect(0, 0, w, h);
    x.restore();
    if (vig) {
      const g = x.createRadialGradient(w / 2, h * 0.48, h * 0.45, w / 2, h / 2, w * 0.62);
      g.addColorStop(0, `rgba(${vc},0)`);
      g.addColorStop(1, `rgba(${vc},${vig})`);
      x.fillStyle = g;
      x.fillRect(0, 0, w, h);
    }
  }
}
// ---- path helpers
const P = (d) => new Path2D(d);
function rect(x, y, w, h, r = 0) {
  const p = new Path2D();
  if (r) p.roundRect(x, y, w, h, r);
  else p.rect(x, y, w, h);
  return p;
}
function circ(x, y, r) {
  const p = new Path2D();
  p.arc(x, y, r, 0, TAU);
  return p;
}
function ell(x, y, a, b, rot = 0) {
  const p = new Path2D();
  p.ellipse(x, y, a, b, rot, 0, TAU);
  return p;
}
function poly(pts, close = true) {
  const p = new Path2D();
  pts.forEach((q, i) => (i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])));
  if (close) p.closePath();
  return p;
}
function smooth(pts, close = true) {
  const p = new Path2D(),
    n = pts.length;
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (close) {
    let s = m(pts[n - 1], pts[0]);
    p.moveTo(...s);
    for (let i = 0; i < n; i++) {
      const e = m(pts[i], pts[(i + 1) % n]);
      p.quadraticCurveTo(...pts[i], ...e);
    }
    p.closePath();
  } else {
    p.moveTo(...pts[0]);
    for (let i = 1; i < n - 1; i++) {
      const e = i < n - 2 ? m(pts[i], pts[i + 1]) : pts[n - 1];
      p.quadraticCurveTo(...pts[i], ...e);
    }
  }
  return p;
}
// wavy circle; as hole in a full sheet if `sheet`
function blobPts(cx, cy, r, amp, n, seed, sq = 1) {
  const q = rng(seed);
  const o = [];
  const ph = [q() * TAU, q() * TAU, q() * TAU];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    const k =
      r + amp * (Math.sin(a * 3 + ph[0]) * 0.5 + Math.sin(a * 7 + ph[1]) * 0.35 + Math.sin(a * 11 + ph[2]) * 0.25);
    o.push([cx + Math.cos(a) * k, cy + Math.sin(a) * k * sq]);
  }
  return o;
}
// cloud-scalloped hole
function cloudHole(cx, cy, r, n, seed, w = W, h = H, sq = 1) {
  const q = rng(seed),
    p = new Path2D();
  p.rect(-60, -60, w + 120, h + 120);
  let a = q() * TAU,
    pts = [];
  const end = a + TAU;
  while (a < end - 0.03) {
    pts.push([a, r * (1 + (q() - 0.5) * 0.07)]);
    a += (TAU / n) * (0.6 + q() * 0.8);
  }
  const pos = (u) => [cx + Math.cos(u[0]) * u[1], cy + Math.sin(u[0]) * u[1] * sq];
  p.moveTo(...pos(pts[0]));
  for (let i = 0; i < pts.length; i++) {
    const A = pos(pts[i]),
      B = pos(pts[(i + 1) % pts.length]);
    const mx = (A[0] + B[0]) / 2,
      my = (A[1] + B[1]) / 2;
    const d = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const ux = cx - mx,
      uy = cy - my,
      l = Math.hypot(ux, uy);
    const k = d * 0.46;
    p.bezierCurveTo(
      A[0] + (ux / l) * k + (B[0] - A[0]) * 0.06,
      A[1] + (uy / l) * k + (B[1] - A[1]) * 0.06,
      B[0] + (ux / l) * k - (B[0] - A[0]) * 0.06,
      B[1] + (uy / l) * k - (B[1] - A[1]) * 0.06,
      ...B,
    );
  }
  p.closePath();
  return p;
}
function crescent(r, phase) {
  // phase 0..1 lit fraction, lit on right
  const p = new Path2D();
  p.arc(0, 0, r, -Math.PI / 2, Math.PI / 2);
  const k = (1 - 2 * phase) * r;
  p.ellipse(0, 0, Math.abs(k), r, 0, Math.PI / 2, -Math.PI / 2, k > 0);
  p.closePath();
  return p;
}
function star4(x, y, r, k = 0.22) {
  const p = new Path2D();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 - Math.PI / 2,
      q = i % 2 ? r * k : r;
    const u = [x + Math.cos(a) * q, y + Math.sin(a) * q];
    i ? p.lineTo(...u) : p.moveTo(...u);
  }
  p.closePath();
  return p;
}
function star5(x, y, r, rot = 0) {
  const p = new Path2D();
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2 + rot,
      q = i % 2 ? r * 0.48 : r;
    const u = [x + Math.cos(a) * q, y + Math.sin(a) * q];
    i ? p.lineTo(...u) : p.moveTo(...u);
  }
  p.closePath();
  return p;
}
function heart(x, y, s) {
  return P(
    `M${x} ${y + s * 0.9} C${x - s * 1.5} ${y - s * 0.1} ${x - s * 0.8} ${y - s * 1.1} ${x} ${y - s * 0.35} C${x + s * 0.8} ${y - s * 1.1} ${x + s * 1.5} ${y - s * 0.1} ${x} ${y + s * 0.9} Z`,
  );
}
module.exports = {
  createCanvas,
  Path2D,
  W,
  H,
  TAU,
  rng,
  Stage,
  P,
  rect,
  circ,
  ell,
  poly,
  smooth,
  blobPts,
  cloudHole,
  crescent,
  star4,
  star5,
  heart,
};
