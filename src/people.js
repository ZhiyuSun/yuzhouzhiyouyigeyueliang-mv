const L = require('./paper');
const { P, rect, circ, ell, smooth, star5, crescent, Path2D, TAU, poly, heart, blobPts } = L;
const SK = '#f8d5b8',
  SK2 = '#eebd9d',
  HH = '#2b2636',
  HW = '#2a2230';
function limb(pts, w0, w1) {
  // tapered tube along a quadratic a-b-c
  const [a, b, c] = pts,
    L1 = [],
    R1 = [];
  const n = 9;
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      u = 1 - t;
    const x = u * u * a[0] + 2 * u * t * b[0] + t * t * c[0],
      y = u * u * a[1] + 2 * u * t * b[1] + t * t * c[1];
    let dx = 2 * u * (b[0] - a[0]) + 2 * t * (c[0] - b[0]),
      dy = 2 * u * (b[1] - a[1]) + 2 * t * (c[1] - b[1]);
    const l = Math.hypot(dx, dy) || 1;
    dx /= l;
    dy /= l;
    const w = w0 + (w1 - w0) * t;
    L1.push([x - dy * w, y + dx * w]);
    R1.push([x + dy * w, y - dx * w]);
  }
  const ta = Math.atan2(b[1] - a[1], b[0] - a[0]),
    tc = Math.atan2(c[1] - b[1], c[0] - b[0]);
  const p = new Path2D();
  p.moveTo(...R1[0]);
  R1.slice(1).forEach((q) => p.lineTo(...q));
  p.arc(c[0], c[1], w1, tc - Math.PI / 2, tc + Math.PI / 2);
  L1.reverse().forEach((q) => p.lineTo(...q));
  p.arc(a[0], a[1], w0, ta + Math.PI / 2, ta + Math.PI * 1.5);
  p.closePath();
  return p;
}
function elbow(a, c, len, side) {
  const dx = c[0] - a[0],
    dy = c[1] - a[1],
    d = Math.hypot(dx, dy) || 1;
  const h = d < len * 2 ? Math.sqrt(len * len - (d * d) / 4) : 0;
  return [(a[0] + c[0]) / 2 - (dy / d) * h * side * 1.6, (a[1] + c[1]) / 2 + (dx / d) * h * side * 1.6];
}
// ---------------- outfits
const FIT = {
  him: {
    jacket: { sl: '#444a70', body: '#3b4064', pants: '#4d5273', shoe: '#f1ece1', kind: 'jacket' },
    coat: {
      sl: '#3f66b8',
      body: '#375aa6',
      pants: '#333a5e',
      shoe: '#7a5a48',
      kind: 'coat',
      scarf: '#f2c14e',
      hat: '#e8694f',
    },
    suit: { sl: '#34375a', body: '#2d3050', pants: '#2d3050', shoe: '#1e1c2c', kind: 'suit' },
    beach: { sl: '#8ec6e6', body: '#7db9de', pants: '#e9d6b4', shoe: '#c98d5c', kind: 'tee', short: 1 },
    pj: { sl: '#8aa9e0', body: '#7b9bd8', pants: '#7b9bd8', shoe: '#e7e2f2', kind: 'pj', dot: 'star' },
    tee: { sl: '#f4efe6', body: '#f4efe6', pants: '#55597c', shoe: '#e7e2d6', kind: 'tee' },
    apron: { sl: '#6f8fd4', body: '#6486ce', pants: '#55597c', shoe: '#e7e2d6', kind: 'apron' },
  },
  her: {
    hoodie: { sl: '#ecdcc0', body: '#e4d0ae', pants: '#6d86b3', shoe: '#f6f1e8', kind: 'hoodie' },
    coat: {
      sl: '#ee8f92',
      body: '#e57d83',
      pants: '#5a4a66',
      shoe: '#8c5f4c',
      kind: 'coat',
      scarf: '#fff0d2',
      hat: '#fff0d2',
    },
    gown: { sl: '#fffdf8', body: '#fffaf2', pants: '#fff', shoe: '#fff', kind: 'gown', dress: 1 },
    beach: { sl: SK, body: '#f7c95f', pants: SK, shoe: '#d99566', kind: 'sundress', dress: 1, short: 1 },
    pj: { sl: '#ffe1a0', body: '#fbd587', pants: '#fbd587', shoe: '#f7b9b4', kind: 'pj', dot: 'moon' },
    dress: { sl: '#fff6e4', body: '#f6c65b', pants: SK, shoe: '#c8514f', kind: 'dress', dress: 1 },
  },
};
function eyes(S, cx, cy, r, o, her) {
  const x = S.x,
    f = (o.look || 0) * r * 0.2,
    fy = (o.lookY || 0) * r * 0.12;
  const e = o.eye || 'open';
  x.save();
  x.lineCap = 'round';
  x.lineJoin = 'round';
  x.fillStyle = `rgba(240,116,104,${0.34 + 0.3 * (o.blush || 0)})`;
  for (const s of [-1, 1]) {
    x.beginPath();
    x.ellipse(cx + f * 0.9 + s * r * 0.56, cy + r * 0.43, r * 0.17, r * 0.105, 0, 0, TAU);
    x.fill();
  }
  const ink = '#2c1e2a';
  for (const s of [-1, 1]) {
    const ex = cx + f + s * r * 0.36,
      ey = cy + r * 0.1 + fy * 0.5;
    x.fillStyle = ink;
    x.strokeStyle = ink;
    x.lineWidth = r * 0.07;
    if (e === 'open' || e === 'wide' || e === 'worry') {
      const k = e === 'wide' ? 1.35 : 1;
      x.beginPath();
      x.ellipse(ex + (o.look || 0) * r * 0.03, ey + fy * 0.3, r * 0.078 * k, r * 0.115 * k, 0, 0, TAU);
      x.fill();
      x.fillStyle = 'rgba(255,255,255,.95)';
      x.beginPath();
      x.arc(ex + r * 0.03 + (o.look || 0) * r * 0.03, ey - r * 0.045 + fy * 0.3, r * 0.032 * k, 0, TAU);
      x.fill();
      if (her) {
        x.lineWidth = r * 0.035;
        x.beginPath();
        x.moveTo(ex + s * r * 0.07, ey - r * 0.07);
        x.lineTo(ex + s * r * 0.13, ey - r * 0.11);
        x.stroke();
      }
    } else if (e === 'smile') {
      x.beginPath();
      x.arc(ex, ey + r * 0.06, r * 0.125, Math.PI * 1.1, Math.PI * 1.9);
      x.stroke();
    } else if (e === 'sleep') {
      x.beginPath();
      x.arc(ex, ey - r * 0.04, r * 0.12, Math.PI * 0.12, Math.PI * 0.88);
      x.stroke();
    } else if (e === 'tight') {
      x.beginPath();
      x.moveTo(ex - s * r * 0.1, ey - r * 0.07);
      x.lineTo(ex + s * r * 0.06, ey + r * 0.01);
      x.lineTo(ex - s * r * 0.1, ey + r * 0.09);
      x.stroke();
    } else if (e === 'half') {
      x.beginPath();
      x.moveTo(ex - r * 0.13, ey);
      x.lineTo(ex + r * 0.13, ey);
      x.stroke();
      x.beginPath();
      x.arc(ex, ey + r * 0.01, r * 0.075, 0, Math.PI);
      x.fill();
    } else if (e === 'star') {
      S.glow(star5(ex, ey, r * 0.17), '#ffcf4d', 0.8);
    } else if (e === 'heart') {
      S.glow(heart(ex, ey, r * 0.13), '#f0526c', 0.6);
    }
    // brows
    x.strokeStyle = 'rgba(44,30,42,.85)';
    x.lineWidth = r * (her ? 0.035 : 0.055);
    const bw = r * 0.13,
      by = ey - r * (e === 'wide' ? 0.42 : 0.36);
    const tl = (o.brow || 0) + (e === 'worry' ? -0.6 : 0);
    x.beginPath();
    x.moveTo(ex - s * bw, by + tl * r * 0.1);
    x.quadraticCurveTo(ex, by - r * 0.03, ex + s * bw, by - tl * r * 0.1);
    x.stroke();
  }
  // nose + mouth
  x.strokeStyle = 'rgba(205,120,95,.7)';
  x.lineWidth = r * 0.04;
  x.beginPath();
  x.arc(cx + f * 1.25, cy + r * 0.28, r * 0.045, 0.2, Math.PI - 0.2);
  x.stroke();
  const mx = cx + f * 1.15,
    my = cy + r * 0.5,
    m = o.mouth || 'smile';
  x.strokeStyle = '#8c3b3b';
  x.fillStyle = '#a9444a';
  x.lineWidth = r * 0.055;
  x.beginPath();
  if (m === 'smile') {
    x.arc(mx, my - r * 0.09, r * 0.16, Math.PI * 0.2, Math.PI * 0.8);
    x.stroke();
  } else if (m === 'open') {
    x.moveTo(mx - r * 0.17, my - r * 0.05);
    x.quadraticCurveTo(mx, my - r * 0.01, mx + r * 0.17, my - r * 0.05);
    x.quadraticCurveTo(mx + r * 0.13, my + r * 0.19, mx, my + r * 0.19);
    x.quadraticCurveTo(mx - r * 0.13, my + r * 0.19, mx - r * 0.17, my - r * 0.05);
    x.fill();
    x.fillStyle = '#f08d8d';
    x.beginPath();
    x.ellipse(mx, my + r * 0.14, r * 0.08, r * 0.04, 0, 0, TAU);
    x.fill();
  } else if (m === 'o') {
    x.ellipse(mx, my + r * 0.03, r * 0.07, r * 0.09, 0, 0, TAU);
    x.fill();
  } else if (m === 'flat') {
    x.moveTo(mx - r * 0.1, my);
    x.lineTo(mx + r * 0.1, my);
    x.stroke();
  } else if (m === 'wavy') {
    x.moveTo(mx - r * 0.17, my + r * 0.02);
    x.quadraticCurveTo(mx - r * 0.09, my - r * 0.08, mx, my + r * 0.01);
    x.quadraticCurveTo(mx + r * 0.09, my + r * 0.1, mx + r * 0.17, my);
    x.stroke();
  } else if (m === 'sad') {
    x.arc(mx, my + r * 0.12, r * 0.12, Math.PI * 1.2, Math.PI * 1.8);
    x.stroke();
  } else if (m === 'big') {
    x.ellipse(mx, my + r * 0.06, r * 0.17, r * 0.2, 0, 0, TAU);
    x.fill();
    x.fillStyle = '#f08d8d';
    x.beginPath();
    x.ellipse(mx, my + r * 0.17, r * 0.1, r * 0.06, 0, 0, TAU);
    x.fill();
  }
  x.restore();
}
function glasses(S, cx, cy, r, o, her) {
  const x = S.x,
    f = (o.look || 0) * r * 0.2;
  const gy = cy + r * 0.12;
  x.save();
  x.lineJoin = 'round';
  x.lineCap = 'round';
  for (const s of [-1, 1]) {
    const gx = cx + f + s * r * 0.37;
    const w = r * (her ? 0.31 : 0.32),
      h = r * (her ? 0.265 : 0.215);
    const p = new Path2D();
    if (her) {
      const k = 0.42;
      p.moveTo(gx - w * k, gy - h);
      p.lineTo(gx + w * k, gy - h);
      p.quadraticCurveTo(gx + w, gy - h, gx + w, gy - h * 0.2);
      p.quadraticCurveTo(gx + w * 0.95, gy + h, gx + w * 0.25, gy + h);
      p.lineTo(gx - w * 0.25, gy + h);
      p.quadraticCurveTo(gx - w * 0.95, gy + h, gx - w, gy - h * 0.2);
      p.quadraticCurveTo(gx - w, gy - h, gx - w * k, gy - h);
      p.closePath();
    } else p.roundRect(gx - w, gy - h, 2 * w, 2 * h, r * 0.09);
    x.fillStyle = 'rgba(235,245,255,.13)';
    x.fill(p);
    if (o.lens) {
      S.clip(p, () => o.lens(gx, gy, w, h, s));
    }
    x.save();
    x.clip(p);
    x.fillStyle = 'rgba(255,255,255,.30)';
    x.beginPath();
    x.moveTo(gx + w * 0.35, gy - h);
    x.lineTo(gx + w * 0.7, gy - h);
    x.lineTo(gx + w * 0.15, gy + h);
    x.lineTo(gx - w * 0.2, gy + h);
    x.fill();
    x.restore();
    if (her) {
      x.strokeStyle = 'rgba(120,134,165,.75)';
      x.lineWidth = r * 0.085;
      x.stroke(p);
      x.strokeStyle = '#e9eef7';
      x.lineWidth = r * 0.055;
      x.stroke(p);
    } else {
      x.strokeStyle = '#4a4756';
      x.lineWidth = r * 0.04;
      x.stroke(p);
      x.strokeStyle = '#17141f';
      x.lineWidth = r * 0.1;
      x.beginPath();
      x.moveTo(gx - w, gy - h * 0.45);
      x.quadraticCurveTo(gx - w, gy - h, gx - w * 0.7, gy - h);
      x.lineTo(gx + w * 0.7, gy - h);
      x.quadraticCurveTo(gx + w, gy - h, gx + w, gy - h * 0.45);
      x.stroke();
    }
    x.strokeStyle = her ? '#d8dfec' : '#17141f';
    x.lineWidth = r * (her ? 0.05 : 0.06);
    x.beginPath();
    x.moveTo(gx + s * w, gy - h * 0.55);
    x.lineTo(cx + s * r * 0.96, gy - h * 0.35);
    x.stroke();
  }
  x.strokeStyle = her ? '#d8dfec' : '#17141f';
  x.lineWidth = r * 0.055;
  x.beginPath();
  x.moveTo(cx + f - r * 0.06, gy - r * 0.06);
  x.quadraticCurveTo(cx + f, gy - r * 0.11, cx + f + r * 0.06, gy - r * 0.06);
  x.stroke();
  x.restore();
}
function hat(S, cy, r, col) {
  S.paper(P(`M${-r - 1.5} ${cy - 5}C${-r - 3} ${cy - 29} ${r + 3} ${cy - 29} ${r + 1.5} ${cy - 5}Z`), col, {
    sh: 4,
    rw: 0.9,
  });
  S.paper(rect(-r - 3, cy - 9.5, 2 * r + 6, 7, 3), '#fffaf0', { sh: 3, rw: 0.8 });
  S.paper(circ(0, cy - 24, 5), '#fffaf0', { sh: 3, rw: 0.8 });
}
function strawhat(S, cy, r) {
  S.paper(ell(0, cy - 11, r * 1.75, 6.5), '#efcf8f', { sh: 5, rw: 0.9 });
  S.paper(
    P(
      `M${-r * 0.86} ${cy - 12}C${-r * 0.8} ${cy - 30} ${r * 0.8} ${cy - 30} ${r * 0.86} ${cy - 12}Q0 ${cy - 6} ${-r * 0.86} ${cy - 12}Z`,
    ),
    '#f6dda6',
    { sh: 3, rw: 0.8 },
  );
  S.paper(
    P(
      `M${-r * 0.87} ${cy - 14.5}Q0 ${cy - 8} ${r * 0.87} ${cy - 14.5}L${r * 0.86} ${cy - 11}Q0 ${cy - 5} ${-r * 0.86} ${cy - 11}Z`,
    ),
    '#e5786c',
    { sh: 0, rw: 0.5 },
  );
}
// hair colours can age: o.age 0..1
function headHim(S, o) {
  const cy = -78,
    rx = 16.4,
    ry = 17.6,
    r = 17;
  const hc = o.hair || HH,
    l = (o.look || 0) * 2;
  if (o.back) {
    for (const s of [-1, 1]) S.paper(circ(s * rx * 0.98, cy + 3, 3.3), SK2, { sh: 2, rw: 0.6 });
    S.paper(
      P(
        `M${-rx - 0.6} ${cy + 3}C${-rx - 3} ${cy - 22} ${rx + 3} ${cy - 22} ${rx + 0.6} ${cy + 3}C${rx} ${cy + 15} ${rx * 0.6} ${cy + 17} 0 ${cy + 17}C${-rx * 0.6} ${cy + 17} ${-rx} ${cy + 15} ${-rx - 0.6} ${cy + 3}Z`,
      ),
      hc,
      { sh: 4, rim: 0.25, rw: 1 },
    );
    S.paper(
      P(
        `M-13 ${cy - 9}L-10 ${cy - 18}L-7 ${cy - 16}L-3 ${cy - 20}L0 ${cy - 17}L4 ${cy - 20.5}L7 ${cy - 16}L11 ${cy - 17}L13 ${cy - 9}Q0 ${cy - 4} -13 ${cy - 9}Z`,
      ),
      hc,
      { sh: 0, rim: 0.2, rw: 0.7 },
    );
    return;
  }
  for (const s of [-1, 1]) S.paper(ell(s * rx * 0.99 + l * 0.7, cy + 4, 3, 4), SK2, { sh: 2, rw: 0.6 });
  S.paper(
    P(
      `M${-rx} ${cy - 3}C${-rx} ${cy - 22} ${rx} ${cy - 22} ${rx} ${cy - 3}C${rx} ${cy + 9} ${rx * 0.62} ${cy + ry} 0 ${cy + ry}C${-rx * 0.62} ${cy + ry} ${-rx} ${cy + 9} ${-rx} ${cy - 3}Z`,
    ),
    o.skin || SK,
    { sh: 4, rw: 1 },
  );
  eyes(S, 0, cy, r, o, false);
  if (!o.noglass) glasses(S, 0, cy, r, o, false);
  S.paper(
    P(
      `M${-rx - 1} ${cy + 1}C${-rx - 2.6} ${cy - 7} ${-rx - 1.5} ${cy - 14} ${-rx + 2.5} ${cy - 18}L${-rx + 3} ${cy - 21}L${-rx + 7} ${cy - 20.5}L${-6 + l * 0.4} ${cy - 24.5}L${-2 + l * 0.4} ${cy - 22}L${3 + l * 0.4} ${cy - 25.5}L${6 + l * 0.4} ${cy - 22}L${11} ${cy - 22.5}L${12} ${cy - 19}C${rx + 1.6} ${cy - 14} ${rx + 2.4} ${cy - 6} ${rx + 1} ${cy + 1}L${rx - 1.4} ${cy - 1}L${rx - 2.2} ${cy - 7.5}L${9.5 + l} ${cy - 9.5}L${7 + l} ${cy - 7.6}L${4 + l} ${cy - 10}L${1 + l} ${cy - 8.2}L${-3 + l} ${cy - 10}L${-6 + l} ${cy - 7.8}L${-9.5 + l} ${cy - 9.6}L${-rx + 2.4} ${cy - 7}L${-rx + 1.4} ${cy - 1}Z`,
    ),
    hc,
    { sh: 3, rim: 0.26, rw: 0.8 },
  );
  if (o.hat) hat(S, cy, r, o.hat);
  if (o.party) party(S, cy, '#5c86d8');
}
function headHer(S, o) {
  const cy = -73,
    rx = 15.8,
    ry = 17,
    r = 16.6;
  const hc = o.hair || HW,
    l = (o.look || 0) * 1.6;
  if (o.back) {
    S.paper(
      P(
        `M${-rx - 2.6} ${cy + 2}C${-rx - 5} ${cy - 24} ${rx + 5} ${cy - 24} ${rx + 2.6} ${cy + 2}C${rx + 4.5} ${cy + 12} ${rx + 2} ${cy + 20} ${rx + 4} ${cy + 26}Q0 ${cy + 31} ${-rx - 4} ${cy + 26}C${-rx - 2} ${cy + 20} ${-rx - 4.5} ${cy + 12} ${-rx - 2.6} ${cy + 2}Z`,
      ),
      hc,
      { sh: 4, rim: 0.25, rw: 1 },
    );
    for (const k of [-8, 0, 8]) {
      S.x.strokeStyle = 'rgba(255,255,255,.07)';
      S.x.lineWidth = 0.8;
      S.x.beginPath();
      S.x.moveTo(k * 0.3, cy - 15);
      S.x.quadraticCurveTo(k * 1.3, cy, k * 1.2, cy + 24);
      S.x.stroke();
    }
    clip(S, rx, cy);
    if (o.veil) veil(S, cy, rx);
    return;
  }
  if (o.updo) {
    S.paper(circ(0, cy - 19, 8.4), hc, { sh: 3, rim: 0.26, rw: 0.8 });
    for (const s of [-1, 1]) S.paper(ell(s * rx * 0.99 + l * 0.6, cy + 4, 2.6, 3.6), SK2, { sh: 1, rw: 0.5 });
  } else S.paper(ell(-rx * 0.99 + l * 0.6, cy + 4, 2.6, 3.6), SK2, { sh: 1, rw: 0.5 });
  S.paper(
    P(
      `M${-rx} ${cy - 3}C${-rx} ${cy - 21} ${rx} ${cy - 21} ${rx} ${cy - 3}C${rx} ${cy + 9} ${rx * 0.55} ${cy + ry} 0 ${cy + ry}C${-rx * 0.55} ${cy + ry} ${-rx} ${cy + 9} ${-rx} ${cy - 3}Z`,
    ),
    o.skin || SK,
    { sh: 3, rw: 1 },
  );
  eyes(S, 0, cy, r, o, true);
  if (!o.noglass) glasses(S, 0, cy, r, o, true);
  // centre part, two curtains
  const c = l * 0.8;
  if (o.updo) {
    for (const s of [-1, 1])
      S.paper(
        P(
          `M${c + s * -0.6} ${cy - 18.8}C${s * 9} ${cy - 21} ${s * (rx + 2.6)} ${cy - 13} ${s * (rx + 1)} ${cy + 3}C${s * (rx - 1)} ${cy + 1} ${s * (rx - 1.6)} ${cy - 3} ${s * (rx - 3)} ${cy - 6}C${s * rx * 0.5} ${cy - 10} ${s * 3 + c} ${cy - 12} ${c + s * -0.6} ${cy - 16}Z`,
        ),
        hc,
        { sh: 2, rim: 0.26, rw: 0.8 },
      );
    for (const s of [-1, 1]) {
      S.paper(circ(s * rx + l * 0.6, cy + 10.6, 1.5), '#fff6e2', { sh: 1, rw: 0.4 });
    }
    S.glow(P(`M-9 ${cy - 17.5}Q0 ${cy - 23} 9 ${cy - 17.5}Q0 ${cy - 20} -9 ${cy - 17.5}Z`), '#ffe9b8', 0.6);
    for (let i = -2; i <= 2; i++) S.glow(circ(i * 3.6, cy - 20.6 + Math.abs(i) * 0.9, 1.1), '#fff6dc', 0.7);
    return;
  }
  S.paper(
    P(
      `M${c + 0.6} ${cy - 19.4}C${-9} ${cy - 21.5} ${-rx - 4.4} ${cy - 13} ${-rx - 2.8} ${cy + 3}C${-rx - 4} ${cy + 12} ${-rx - 2.4} ${cy + 18} ${-rx - 4.6} ${cy + 24}C${-rx - 1} ${cy + 25} ${-rx + 2.8} ${cy + 21} ${-rx + 2.4} ${cy + 13}C${-rx + 0.6} ${cy + 6} ${-rx + 0.4} ${cy + 1} ${-rx + 2.2} ${cy - 4}C${-rx * 0.55} ${cy - 8.5} ${-3 + c} ${cy - 11} ${c + 0.6} ${cy - 16.4}Z`,
    ),
    hc,
    { sh: 3, rim: 0.24, rw: 0.8 },
  );
  S.paper(
    P(
      `M${c - 0.6} ${cy - 19.4}C${9} ${cy - 21.5} ${rx + 4.4} ${cy - 13} ${rx + 2.8} ${cy + 3}C${rx + 4} ${cy + 12} ${rx + 2.4} ${cy + 18} ${rx + 4.6} ${cy + 24}C${rx + 1} ${cy + 25} ${rx - 2.8} ${cy + 21} ${rx - 2.4} ${cy + 13}C${rx - 0.6} ${cy + 6} ${rx - 0.4} ${cy + 1} ${rx - 2.2} ${cy - 4}C${rx * 0.55} ${cy - 8.5} ${3 + c} ${cy - 11} ${c - 0.6} ${cy - 16.4}Z`,
    ),
    hc,
    { sh: 3, rim: 0.24, rw: 0.8 },
  );
  if (!o.hat && !o.straw) clip(S, rx, cy);
  if (o.hat) hat(S, cy, r, o.hat);
  if (o.straw) strawhat(S, cy, r);
  if (o.veil) veil(S, cy, rx);
  if (o.party) party(S, cy, '#ef7f8c');
}
function clip(S, rx, cy) {
  S.at(rx * 0.74, cy - 10.5, -0.35, 1, () => S.glow(crescent(3.9, 0.32), '#ffdf8e', 0.8));
}
function veil(S, cy, rx) {
  for (let i = 0; i < 7; i++)
    S.paper(circ(-12 + i * 4, cy - 17 + Math.abs(i - 3) * 0.9, 2.5), ['#fffaf2', '#f6c0c8', '#fff1d8'][i % 3], {
      sh: 2,
      rw: 0.5,
    });
}
function party(S, cy, c) {
  S.at(2, cy - 17, 0.1, 1, () => {
    S.paper(P('M-8 0L0 -20L8 0Q0 3 -8 0Z'), c, { sh: 3, rw: 0.7 });
    for (const [a, b] of [
      [-3, -4],
      [2, -9],
      [3.5, -2.5],
    ])
      S.paper(circ(a, b, 1.4), '#ffe08a', { sh: 0, rw: 0.3 });
    S.paper(circ(0, -20, 2.6), '#ffe08a', { sh: 2, rw: 0.5 });
  });
}
function person(S, o = {}) {
  const him = o.w !== 'her';
  const F0 = FIT[him ? 'him' : 'her'];
  const F = F0[o.fit || (him ? 'jacket' : 'hoodie')];
  const dir = o.dir || ((o.look || 0) < 0 ? -1 : 1);
  const sw = him ? 12.8 : 10.6,
    sy = him ? -55 : -50,
    hy = him ? -31 : -28,
    aw = him ? 4.5 : 4.0,
    al = him ? 13.5 : 12;
  const hatc = o.hat === false ? null : o.hat || F.hat;
  const pose = o.pose || 'stand';
  const drop = pose === 'sit' ? 13 : pose === 'kneel' ? 12 : 0;
  const ph = o.walk;
  const amp = o.amp ?? 1;
  S.at(0, 0, 0, him ? 1 : 1, () => {
    // legs
    const shoe = (x, y, d, r = 0) =>
      S.at(x, y, r, 1, () =>
        S.paper(P(`M${-3.6 * d} -4.2Q${-4.4 * d} 0 ${-3.8 * d} 0H${7.2 * d}Q${7.6 * d} -3.6 ${3 * d} -4.4Z`), F.shoe, {
          sh: 2,
          rw: 0.7,
        }),
      );
    const legs = () => {
      if (pose === 'sit') {
        for (const s of [-1, 1]) {
          S.paper(
            limb(
              [
                [s * 5, hy + drop + 1],
                [s * 7.4, hy + drop + 4],
                [s * (7.6 + (o.swing || 0) * s * 2), -4],
              ],
              5.2,
              4.1,
            ),
            F.pants,
            { sh: 4, rw: 0.8 },
          );
          shoe(s * 7.6 + (o.swing || 0) * 2 - 1.5 * s, 0, s);
        }
      } else if (pose === 'kneel') {
        S.paper(
          limb(
            [
              [-2 * dir, hy + drop],
              [-3 * dir, -3],
              [-15 * dir, -3.6],
            ],
            5,
            4,
          ),
          F.pants,
          { sh: 3, rw: 0.8 },
        );
        shoe(-17 * dir, 0, dir);
        S.paper(
          limb(
            [
              [3 * dir, hy + drop],
              [13 * dir, -19],
              [11 * dir, -4],
            ],
            5.2,
            4.1,
          ),
          F.pants,
          { sh: 4, rw: 0.8 },
        );
        shoe(11 * dir, 0, dir);
      } else
        for (const s of [-1, 1]) {
          const a = ph == null ? 0 : Math.sin(ph + (s > 0 ? 0 : Math.PI)) * amp,
            c = ph == null ? 0 : Math.max(0, Math.cos(ph + (s > 0 ? 0 : Math.PI))) * amp;
          const fx = s * (5.4 - (ph == null ? 0 : 2.4 * amp)) + a * 10.5 * dir,
            fy = -4 - c * 4.5;
          S.paper(
            limb(
              [
                [s * 4.9, hy - 1],
                [(s * 4.9 + fx) / 2 + dir * c * 5, (hy + fy) / 2 - 1],
                [fx, fy],
              ],
              him ? 5.3 : 4.7,
              F.short && !him ? 3 : him ? 4.2 : 3.7,
            ),
            F.pants,
            { sh: 4, rw: 0.8 },
          );
          if (F.short && him)
            S.paper(
              limb(
                [
                  [(s * 4.9 + fx) / 2, (hy + fy) / 2 + 1],
                  [(s * 4.9 + fx) / 2 + dir * c * 2, (hy + fy) / 2 + 5],
                  [fx, fy],
                ],
                3.4,
                3,
              ),
              SK,
              { sh: 0, rw: 0.7 },
            );
          shoe(fx, -c * 4.5, ph == null && !o.dir ? s : dir, -c * 0.35 * dir);
        }
    };
    if (!(F.kind === 'gown')) legs();
    S.at(0, drop + (o.bob || 0), o.lean || 0, 1, () => {
      if (!him && F.kind !== 'gown' && !o.back) {
        const cy = -73,
          rx = 15.8;
        S.at(0, o.hdy || 0, 0, 1, () =>
          S.paper(
            P(
              `M${-rx - 2.8} ${cy + 2}C${-rx - 5} ${cy - 22} ${rx + 5} ${cy - 22} ${rx + 2.8} ${cy + 2}C${rx + 4} ${cy + 12} ${rx + 2} ${cy + 18} ${rx + 4.4} ${cy + 25}Q0 ${cy + 31} ${-rx - 4.4} ${cy + 25}C${-rx - 2} ${cy + 18} ${-rx - 4} ${cy + 12} ${-rx - 2.8} ${cy + 2}Z`,
            ),
            mixh(o.hair || HW),
            { sh: 4, rim: 0.18, rw: 1 },
          ),
        );
      }
      if (F.kind === 'gown') {
        S.paper(
          P(`M-9 -92C-30 -80 -30 -40 -46 -1Q-10 5 22 0C24 -40 22 -80 9 -92Q0 -97 -9 -92Z`),
          'rgba(255,255,255,.42)',
          { sh: 3, rw: 0.8, rim: 0.55 },
        );
      }
      if (F.kind === 'hoodie')
        S.paper(P(`M-13 -56Q0 -66 13 -56Q15 -48 9 -47Q0 -51 -9 -47Q-15 -48 -13 -56Z`), '#d6bf99', { sh: 3, rw: 0.8 });
      // arms
      const arm = (s, T, front) => {
        const a = [s * sw, sy + 3];
        let c = T;
        const d = Math.hypot(c[0] - a[0], c[1] - a[1]),
          mx = al * 2.25;
        if (d > mx) c = [a[0] + ((c[0] - a[0]) * mx) / d, a[1] + ((c[1] - a[1]) * mx) / d];
        const e = elbow(a, c, al, s * (T[1] < a[1] - 6 ? -1 : 1) * (o.flip ? 0.5 : 1));
        const p = limb([a, e, c], aw, aw * 0.84);
        const dx = c[0] - e[0],
          dy = c[1] - e[1],
          l = Math.hypot(dx, dy) || 1;
        S.paper(circ(c[0] + (dx / l) * 2.6, c[1] + (dy / l) * 2.6, him ? 3.9 : 3.5), SK, { sh: 3, rw: 0.6 });
        if (F.short) {
          S.paper(p, SK, { sh: 3, rw: 0.7 });
          if (him || F.kind !== 'sundress')
            S.paper(
              limb(
                [a, [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2], [a[0] + (e[0] - a[0]) * 0.62, a[1] + (e[1] - a[1]) * 0.62]],
                aw * 1.15,
                aw * 1.2,
              ),
              F.sl,
              { sh: 2, rw: 0.7 },
            );
        } else S.paper(p, F.sl, { sh: 4, rw: 0.8, rim: 0.45 });
      };
      const hl = o.hl || [-(him ? 20 : 18), him ? -29 : -27],
        hr = o.hr || [him ? 20 : 18, him ? -29 : -27];
      const isF = (T) => Math.abs(T[0]) < him * 1.5 + 11.5 && T[1] > -60;
      if (!isF(hl)) arm(-1, hl);
      if (!isF(hr)) arm(1, hr);
      torso(S, him, F, o, sy, hy);
      if (isF(hl)) arm(-1, hl, 1);
      if (isF(hr)) arm(1, hr, 1);
      if (F.scarf && !o.back) {
        S.paper(
          P(him ? 'M-12 -64Q0 -56 12 -64L13 -57Q0 -49 -13 -57Z' : 'M-11 -60Q0 -52 11 -60L12 -53Q0 -46 -12 -53Z'),
          F.scarf,
          { sh: 4, rw: 0.8 },
        );
        S.at(him ? 6 : -6, him ? -56 : -52, 0.12 * (him ? 1 : -1) + Math.sin(ph || 0) * 0.1, 1, () =>
          S.paper(P('M-3.6 0H3.6L4.4 19H-4.4Z'), F.scarf, { sh: 3, rw: 0.7 }),
        );
      }
      if (o.pre) o.pre();
      S.at(0, o.hdy || 0, 0, 1, () =>
        S.at(0, him ? -62 : -58, o.tilt || 0, 1, () =>
          S.at(0, him ? 62 : 58, 0, 1, () =>
            (him ? headHim : headHer)(S, Object.assign({}, o, { hat: hatc, straw: o.straw, updo: F.kind === 'gown' })),
          ),
        ),
      );
      if (o.post) o.post();
    });
  });
}
const mixh = (c) => c;
function torso(S, him, F, o, sy, hy) {
  const b = o.back;
  if (him) {
    const base = P(`M-13.4 -59Q0 -65 13.4 -59L15 ${hy}Q0 ${hy + 3.4} -15 ${hy}Z`);
    S.paper(base, F.body, { sh: 5, rw: 1, rim: 0.42 });
    if (b) {
      return;
    }
    if (F.kind === 'jacket') {
      S.paper(P('M-5.6 -61.6Q0 -58 5.6 -61.6L3.4 -44Q0 -38 -3.4 -44Z'), '#fbf7ef', { sh: 0, rw: 0.5 });
      S.paper(P('M-10.5 -62Q-8 -66 -5 -63L-2.6 -46L-1 -29H-3L-9 -52Z'), '#474d76', { sh: 2, rw: 0.6 });
      S.paper(P('M10.5 -62Q8 -66 5 -63L2.6 -46L1 -29H3L9 -52Z'), '#474d76', { sh: 2, rw: 0.6 });
      S.x.fillStyle = 'rgba(20,18,40,.45)';
      for (const y of [-42, -36]) S.x.fillRect(4.2, y, 1.4, 1.4);
      S.x.strokeStyle = 'rgba(20,18,40,.4)';
      S.x.lineWidth = 0.6;
      S.x.strokeRect(6.4, -48, 6, 6.4);
      S.paper(star5(9.4, -52, 2.4), '#ffd873', { sh: 0, rw: 0.4 });
    } else if (F.kind === 'coat') {
      S.x.strokeStyle = 'rgba(20,20,60,.3)';
      S.x.lineWidth = 0.8;
      for (const y of [-52, -45, -38]) {
        S.x.beginPath();
        S.x.moveTo(-14, y);
        S.x.quadraticCurveTo(0, y + 3, 14, y);
        S.x.stroke();
      }
      S.x.beginPath();
      S.x.moveTo(0, -60);
      S.x.lineTo(0, -29);
      S.x.stroke();
    } else if (F.kind === 'suit') {
      S.paper(P('M-6 -61Q0 -58 6 -61L0 -40Z'), '#fffaf2', { sh: 0, rw: 0.5 });
      S.paper(P('M-10 -61L-5.6 -62L0 -39L-3 -37L-9 -50L-6.6 -52Z'), '#3f4470', { sh: 2, rw: 0.6 });
      S.paper(P('M10 -61L5.6 -62L0 -39L3 -37L9 -50L6.6 -52Z'), '#3f4470', { sh: 2, rw: 0.6 });
      S.paper(P('M-5 -60.6L0 -58L5 -60.6V-55L0 -57.4L-5 -55Z'), '#17141f', { sh: 2, rw: 0.5, rim: 0.5 });
      S.paper(circ(8.4, -49, 2.4), '#f6c0c8', { sh: 1, rw: 0.4 });
      S.paper(circ(8.4, -49, 1), '#e5786c', { sh: 0, rw: 0.2 });
    } else if (F.kind === 'tee' || F.kind === 'apron') {
      S.paper(P('M-6 -61.5Q0 -55 6 -61.5Q0 -59 -6 -61.5Z'), SK2, { sh: 0, rw: 0.4 });
      if (F.kind === 'apron') {
        S.paper(
          P(`M-7 -54H7L8 -46Q13.6 -44 13.6 -38L14.6 ${hy + 5}Q0 ${hy + 8} -14.6 ${hy + 5}L-13.6 -38Q-13.6 -44 -8 -46Z`),
          '#f3a65c',
          { sh: 3, rw: 0.7 },
        );
        S.paper(P(`M-6 -40H6V-34Q6 -31 3 -31H-3Q-6 -31 -6 -34Z`), '#f9c78c', { sh: 1, rw: 0.5 });
        S.x.strokeStyle = '#f3a65c';
        S.x.lineWidth = 1.4;
        S.x.beginPath();
        S.x.moveTo(-6.5, -54);
        S.x.lineTo(-6, -61);
        S.x.moveTo(6.5, -54);
        S.x.lineTo(6, -61);
        S.x.stroke();
        S.paper(crescent(2.2, 0.35), '#fff0c4', { sh: 0, rw: 0.3 });
      } else S.paper(star5(0, -47, 3.2), '#ffd873', { sh: 0, rw: 0.4 });
    } else if (F.kind === 'pj') pj(S, F, -61, hy);
  } else {
    if (F.kind === 'gown') {
      S.paper(P('M-10 -55Q0 -51 10 -55L9.4 -41L31 -1Q0 7 -31 -1L-9.4 -41Z'), F.body, { sh: 6, rw: 1 });
      for (const [a, c] of [
        [-14, -6],
        [0, 0],
        [14, 6],
      ]) {
        S.x.strokeStyle = 'rgba(200,170,160,.35)';
        S.x.lineWidth = 0.7;
        S.x.beginPath();
        S.x.moveTo(c * 0.7, -40);
        S.x.quadraticCurveTo(a * 0.8, -20, a * 1.3, 0);
        S.x.stroke();
      }
      S.paper(P('M-9.6 -42Q0 -38.5 9.6 -42L9.9 -39.5Q0 -36 -9.9 -39.5Z'), '#f6d9d0', { sh: 0, rw: 0.4 });
      if (!b)
        S.paper(P('M-10 -55Q-4 -58 -2 -53Q0 -55.5 2 -53Q4 -58 10 -55Q0 -50 -10 -55Z'), '#fff', { sh: 1, rw: 0.4 });
      return;
    }
    if (F.kind === 'dress' || F.kind === 'sundress') {
      S.paper(P('M-10 -54Q0 -58 10 -54L11 -40L18 -15Q0 -10 -18 -15L-11 -40Z'), F.body, { sh: 5, rw: 1 });
      S.paper(P('M-11 -40.5Q0 -37 11 -40.5L11.5 -38Q0 -34 -11.5 -38Z'), '#e9a93f', { sh: 0, rw: 0.5 });
      if (F.kind === 'sundress' && !b)
        for (const s of [-1, 1])
          S.paper(P(`M${s * 6} -56L${s * 8.5} -56L${s * 7.5} -50H${s * 5}Z`), '#fff4d8', { sh: 0, rw: 0.4 });
      return;
    }
    const base = P(`M-11.2 -54.5Q0 -60 11.2 -54.5L12.8 ${hy}Q0 ${hy + 3} -12.8 ${hy}Z`);
    S.paper(base, F.body, { sh: 5, rw: 1 });
    if (b) {
      if (F.kind === 'hoodie')
        S.paper(P('M-10 -57Q0 -52 10 -57Q9 -42 0 -40Q-9 -42 -10 -57Z'), '#d6bf99', { sh: 2, rw: 0.7 });
      return;
    }
    if (F.kind === 'hoodie') {
      S.paper(P('M-6 -57Q0 -52 6 -57L2.4 -51.5Q0 -50 -2.4 -51.5Z'), '#fdfaf3', { sh: 0, rw: 0.4 });
      S.x.strokeStyle = '#a58f6c';
      S.x.lineWidth = 0.9;
      S.x.beginPath();
      S.x.moveTo(0, -51);
      S.x.lineTo(0, hy + 1);
      S.x.stroke();
      S.x.strokeStyle = '#fbf5e8';
      S.x.lineWidth = 1;
      S.x.beginPath();
      S.x.moveTo(-3.6, -52);
      S.x.lineTo(-4, -43);
      S.x.moveTo(3.6, -52);
      S.x.lineTo(4, -43);
      S.x.stroke();
      S.x.strokeStyle = 'rgba(150,120,80,.55)';
      S.x.lineWidth = 0.8;
      S.x.beginPath();
      S.x.moveTo(-9.5, -32);
      S.x.lineTo(-6.5, -39);
      S.x.moveTo(9.5, -32);
      S.x.lineTo(6.5, -39);
      S.x.stroke();
    } else if (F.kind === 'coat') {
      S.x.strokeStyle = 'rgba(90,20,40,.3)';
      S.x.lineWidth = 0.8;
      for (const y of [-48, -41, -34]) {
        S.x.beginPath();
        S.x.moveTo(-12, y);
        S.x.quadraticCurveTo(0, y + 3, 12, y);
        S.x.stroke();
      }
    } else if (F.kind === 'pj') pj(S, F, -57, hy);
  }
}
function pj(S, F, ty, hy) {
  S.paper(P(`M-5 ${ty}L0 ${ty + 8}L5 ${ty}Q0 ${ty + 3} -5 ${ty}Z`), '#fffaf0', { sh: 0, rw: 0.4 });
  for (const [a, c] of [
    [-7, -46],
    [6, -42],
    [-5, -36],
    [8, -51],
    [7.4, -33],
  ])
    F.dot === 'star'
      ? S.paper(star5(a, c, 1.9), '#fff3c4', { sh: 0, rw: 0.2 })
      : S.at(a, c, -0.4, 1, () => S.paper(crescent(1.8, 0.35), '#fffaf0', { sh: 0, rw: 0.2 }));
}
// a close-up bust: draws the person big; cx,cy = head centre on screen
function bust(S, cx, cy, s, o) {
  const k = S.k;
  S.k = k * Math.max(1, s / 2.6);
  const him = o.w !== 'her';
  S.at(cx, cy + (him ? 78 : 73) * s, 0, s, () => person(S, o));
  S.k = k;
}
module.exports = { person, bust, SK, SK2, HH, HW, limb, FIT, headHer, headHim, eyes, glasses };
