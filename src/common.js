const L = require('./paper');
const { createCanvas, Path2D, W, H, TAU, rng, P, rect, circ, ell, poly, smooth, blobPts, cloudHole, crescent, star4 } =
  L;
function bg(S, cx, cy, stops, r = 1300) {
  const g = S.x.createRadialGradient(cx, cy, 0, cx, cy, r);
  stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
  S.x.fillStyle = g;
  S.x.fillRect(0, 0, S.w, S.h);
}
function rings(S, cx, cy, list) {
  for (const o of list) {
    const p = cloudHole(cx, cy, o.r, o.n || 16, o.seed, S.w, S.h, o.sq || 1);
    S.paper(p, o.c, {
      sh: o.sh || 46,
      dy: o.dy ?? 10,
      sa: o.sa || 0.62,
      rule: 'evenodd',
      rim: o.rim ?? 0.16,
      edge: 0.3,
      rw: 2.2,
    });
    if (o.stars) {
      const r = rng(o.seed + 9);
      S.x.save();
      S.x.clip(p, 'evenodd');
      S.gx.save();
      S.gx.clip(p, 'evenodd');
      for (let i = 0; i < o.stars; i++) {
        const x = r() * S.w,
          y = r() * S.h * (o.starH || 1),
          k = r();
        S.glow(k < 0.2 ? star4(x, y, 5 + r() * 8) : circ(x, y, 0.8 + r() * 1.7), k < 0.6 ? '#fff3cf' : '#cfe0ff', 0.9);
      }
      S.x.restore();
      S.gx.restore();
    }
  }
}
// moon: lit fraction ph, tilt
function moon(S, x, y, r, ph, tilt = -0.45, o = {}) {
  S.halo(x, y, r * (o.h || 5), '255,226,160', o.a || 0.55);
  S.at(x, y, tilt, 1, () => {
    S.x.fillStyle = o.dark || 'rgba(150,160,218,.36)';
    S.x.fill(circ(0, 0, r));
    const p = ph >= 0.995 ? circ(0, 0, r) : crescent(r, ph);
    const g = S.x.createRadialGradient(-r * 0.2, -r * 0.3, r * 0.1, 0, 0, r * 1.1);
    g.addColorStop(0, '#fffbe9');
    g.addColorStop(0.7, '#ffeab2');
    g.addColorStop(1, '#ffd98a');
    S.x.fillStyle = g;
    S.x.fill(p);
    S.gx.save();
    S.gx.globalAlpha = o.g ?? 0.5;
    S.gx.fillStyle = '#ffdc9a';
    S.gx.fill(p);
    S.gx.restore();
    S.x.save();
    S.x.clip(p);
    S.x.fillStyle = 'rgba(214,150,70,.30)';
    for (const [a, b, c] of [
      [-0.3, -0.25, 0.2],
      [0.25, 0.1, 0.28],
      [-0.15, 0.45, 0.15],
      [0.42, -0.42, 0.13],
      [-0.55, 0.15, 0.11],
      [0.1, -0.6, 0.09],
    ]) {
      S.x.beginPath();
      S.x.arc(a * r, b * r, c * r, 0, TAU);
      S.x.fill();
    }
    S.x.restore();
  });
}
function lyric(S, txt, o = {}) {
  const { x = 960, y = 1022, size = 47, n = 99, font = 'WK', dark = 0 } = o;
  const c = S.x;
  c.save();
  c.font = `${size}px ${font}`;
  c.textBaseline = 'alphabetic';
  const ls = size * 0.14;
  const chars = [...txt];
  const ws = chars.map((k) => (k === ' ' ? size * 0.62 : c.measureText(k).width + ls));
  const tot = ws.reduce((a, b) => a + b, 0) - ls;
  let px = x - tot / 2;
  if (!dark) {
    const g = c.createLinearGradient(0, y - 86, 0, y + 58);
    g.addColorStop(0, 'rgba(5,6,26,0)');
    g.addColorStop(0.55, 'rgba(5,6,26,.34)');
    g.addColorStop(1, 'rgba(5,6,26,.42)');
    c.fillStyle = g;
    c.fillRect(0, y - 86, 1920, 160);
  } else {
    const g = c.createLinearGradient(0, y - 86, 0, y + 58);
    g.addColorStop(0, 'rgba(255,243,222,0)');
    g.addColorStop(0.5, 'rgba(255,243,222,.55)');
    g.addColorStop(1, 'rgba(255,243,222,.62)');
    c.fillStyle = g;
    c.fillRect(0, y - 86, 1920, 160);
  }
  let i = 0;
  for (let j = 0; j < chars.length; j++) {
    if (chars[j] !== ' ') {
      const k = Math.max(0, Math.min(1, n - i));
      if (dark) {
        c.shadowColor = 'rgba(255,244,220,.95)';
        c.shadowBlur = 12;
        c.fillStyle = k >= 1 ? '#8c2f3a' : 'rgba(96,66,60,.72)';
        c.fillText(chars[j], px, y);
      } else {
        c.shadowColor = 'rgba(3,4,20,.85)';
        c.shadowBlur = 9;
        c.shadowOffsetY = 2;
        c.fillStyle = k >= 1 ? '#ffe5a6' : 'rgba(238,238,252,.80)';
        if (o.strong) {
          c.save();
          c.lineJoin = 'round';
          c.lineWidth = 9;
          c.strokeStyle = 'rgba(22,12,40,.62)';
          c.strokeText(chars[j], px, y);
          c.restore();
        }
      }
      c.fillText(chars[j], px, y);
      i++;
    }
    px += ws[j];
  }
  c.restore();
}
function lyricV(S, cols, o = {}) {
  const { x = 1700, y = 200, size = 54, gap = 104, n = 99, step = 1.15 } = o;
  const c = S.x;
  c.save();
  c.font = `${size}px WK`;
  c.textAlign = 'center';
  let i = 0;
  cols.forEach((t, k) => {
    let yy = y + (k % 2 ? size * step : 0);
    for (const ch of t) {
      const on = i < n;
      c.shadowColor = 'rgba(3,4,20,.9)';
      c.shadowBlur = 16;
      c.fillStyle = on ? '#ffe5a6' : 'rgba(236,236,250,.55)';
      c.fillText(ch, x - k * gap, yy);
      if (on) {
        c.fillText(ch, x - k * gap, yy);
      }
      yy += size * 1.18;
      i++;
    }
  });
  c.restore();
}
function hangStar(S, x, y, r, col = '#ffe3a0') {
  S.x.strokeStyle = 'rgba(230,225,255,.35)';
  S.x.lineWidth = 1.2;
  S.x.beginPath();
  S.x.moveTo(x, -5);
  S.x.lineTo(x, y - r);
  S.x.stroke();
  S.paper(L.star5(x, y, r), col, { sh: 10, dy: 4 });
}
function save(S, f) {
  require('fs').writeFileSync(f, S.c.toBuffer('image/jpeg', 93));
}
module.exports = { bg, rings, moon, lyric, lyricV, hangStar, save };
