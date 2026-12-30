const L = require('./paper');
const { rng, P, rect, circ, ell, poly, smooth, star4, star5, heart, crescent, Path2D, TAU } = L;
const WARM = '#ffd27a',
  WARM2 = '#ffb458';
// window grid. on(i) → 0..1
function windows(S, x, y, w, h, cols, rows, seed, frac = 0.6, col = WARM, ww = 0.55, hh = 0.55) {
  const r = rng(seed);
  const cw = w / cols,
    ch = h / rows;
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const on = r() < frac;
      const p = rect(x + i * cw + (cw * (1 - ww)) / 2, y + j * ch + (ch * (1 - hh)) / 2, cw * ww, ch * hh);
      if (on) S.glow(p, r() < 0.25 ? WARM2 : col, 0.75);
      else {
        S.x.fillStyle = 'rgba(8,10,40,.28)';
        S.x.fill(p);
      }
    }
}
function tower(S, x, w, h, col, o = {}) {
  const {
    cols = Math.max(2, Math.round(w / 9)),
    rows = Math.round(h / 11),
    seed = 1,
    frac = 0.55,
    top = 'flat',
    on = 1,
  } = o;
  let p;
  if (top === 'step')
    p = P(
      `M${x - w / 2} 0V${-h * 0.8}H${x - w * 0.32}V${-h * 0.92}H${x - w * 0.14}V${-h}H${x + w * 0.14}V${-h * 0.92}H${x + w * 0.32}V${-h * 0.8}H${x + w / 2}V0Z`,
    );
  else if (top === 'slant')
    p = poly([
      [x - w / 2, 0],
      [x - w / 2, -h * 0.9],
      [x + w / 2, -h],
      [x + w / 2, 0],
    ]);
  else if (top === 'spire')
    p = P(
      `M${x - w / 2} 0V${-h * 0.78}L${x - w * 0.06} ${-h * 0.9}V${-h}H${x + w * 0.06}V${-h * 0.9}L${x + w / 2} ${-h * 0.78}V0Z`,
    );
  else p = rect(x - w / 2, -h, w, h);
  S.paper(p, col, { sh: 8, dy: 2 });
  windows(
    S,
    x - w / 2 + w * 0.08,
    -h * (top === 'flat' ? 0.95 : 0.76),
    w * 0.84,
    h * (top === 'flat' ? 0.9 : 0.72),
    cols,
    rows,
    seed,
    frac * on,
  );
}
function pearl(S, x, h, col, on = 1) {
  // slender TV tower with spheres
  const u = h / 200;
  S.paper(
    P(
      `M${x - 26 * u} 0L${x - 7 * u} ${-62 * u}H${x + 7 * u}L${x + 26 * u} 0H${x + 17 * u}L${x} ${-40 * u}L${x - 17 * u} 0Z`,
    ),
    col,
    { sh: 8, dy: 2 },
  );
  S.paper(rect(x - 6 * u, -150 * u, 12 * u, 100 * u), col, { sh: 6, dy: 2 });
  S.paper(circ(x, -66 * u, 17 * u), on ? '#d4567e' : '#43508f', { sh: 8, dy: 2 });
  S.paper(circ(x, -128 * u, 11 * u), on ? '#d4567e' : '#43508f', { sh: 8, dy: 2 });
  S.paper(P(`M${x - 3 * u} ${-138 * u}L${x - 1 * u} ${-200 * u}H${x + 1 * u}L${x + 3 * u} ${-138 * u}Z`), col, {
    sh: 4,
  });
  S.paper(circ(x, -160 * u, 4 * u), on ? '#e77a96' : '#43508f', { sh: 4 });
  if (on) {
    for (const [yy, rr] of [
      [-66, 17],
      [-128, 11],
    ]) {
      for (let i = -2; i <= 2; i++)
        S.glow(rect(x + i * rr * 0.33 * u - 1.6 * u, (yy - 1.5) * u, 3.2 * u, 3.2 * u), '#ffe2b0', 0.9);
    }
    for (let i = 0; i < 5; i++) S.glow(rect(x - 1.5 * u, (-76 - i * 9) * u, 3 * u, 4.5 * u), WARM, 0.8);
    S.glow(circ(x, -200 * u, 2 * u), '#ff8a9a', 1);
  }
}
function twist(S, x, h, col, on = 1) {
  const w = h * 0.17;
  const p = P(
    `M${x - w * 0.6} 0C${x - w * 0.62} ${-h * 0.5} ${x - w * 0.42} ${-h * 0.8} ${x - w * 0.3} ${-h * 0.97}L${x + w * 0.18} ${-h}C${x + w * 0.36} ${-h * 0.75} ${x + w * 0.62} ${-h * 0.5} ${x + w * 0.6} 0Z`,
  );
  S.paper(p, col, { sh: 8, dy: 2 });
  S.x.save();
  S.x.clip(p);
  S.gx.save();
  S.gx.clip(p);
  if (on)
    for (let j = 0; j < Math.round(h / 13); j++) {
      const y = -j * 13 - 5;
      const pp = poly([
        [x - w, y],
        [x + w, y - w * 0.28],
        [x + w, y - w * 0.28 - 4],
        [x - w, y - 4],
      ]);
      S.x.fillStyle = 'rgba(255,200,112,.95)';
      S.x.fill(pp);
      S.gx.fillStyle = 'rgba(255,190,110,.6)';
      S.gx.fill(pp);
    }
  S.x.restore();
  S.gx.restore();
}
function opener(S, x, h, col, on = 1, seed = 2) {
  const w = h * 0.2;
  const p = P(
    `M${x - w * 0.5} 0L${x - w * 0.36} ${-h}H${x + w * 0.36}L${x + w * 0.5} 0Z M${x - w * 0.2} ${-h * 0.96}L${x - w * 0.14} ${-h * 0.86}H${x + w * 0.14}L${x + w * 0.2} ${-h * 0.96}Z`,
  );
  S.paper(p, col, { sh: 8, dy: 2, rule: 'evenodd' });
  windows(S, x - w * 0.34, -h * 0.82, w * 0.68, h * 0.78, 4, Math.round(h / 12), seed, 0.6 * on);
}
function pagoda(S, x, h, col, on = 1) {
  const n = 6;
  for (let i = 0; i < n; i++) {
    const k = i / n;
    const w = h * 0.24 * (1 - k * 0.62),
      y = -h * 0.82 * k,
      hh = (h * 0.82) / n;
    S.paper(P(`M${x - w / 2} ${y}V${y - hh}H${x + w / 2}V${y}Z`), col, { sh: 5, dy: 2 });
    if (on)
      for (let c = 0; c < 3; c++)
        S.glow(rect(x - w * 0.36 + c * w * 0.27, y - hh * 0.75, w * 0.15, hh * 0.5), WARM, 0.8);
  }
  S.paper(P(`M${x - h * 0.045} ${-h * 0.82}L${x - 1} ${-h}H${x + 1}L${x + h * 0.045} ${-h * 0.82}Z`), col, { sh: 5 });
}
function clockHall(S, x, h, col, on = 1) {
  const w = h * 0.95;
  S.paper(rect(x - w / 2, -h * 0.45, w, h * 0.45), col, { sh: 8 });
  S.paper(rect(x - w * 0.13, -h * 0.86, w * 0.26, h * 0.86), col, { sh: 8 });
  S.paper(P(`M${x - w * 0.15} ${-h * 0.86}L${x} ${-h * 1.04}L${x + w * 0.15} ${-h * 0.86}Z`), col, { sh: 6 });
  S.glow(circ(x, -h * 0.72, w * 0.075), '#fff0c8', 0.95);
  S.x.strokeStyle = '#4a3a50';
  S.x.lineWidth = h * 0.012;
  S.x.beginPath();
  S.x.moveTo(x, -h * 0.72);
  S.x.lineTo(x, -h * 0.765);
  S.x.moveTo(x, -h * 0.72);
  S.x.lineTo(x + w * 0.035, -h * 0.7);
  S.x.stroke();
  for (let i = 0; i < 7; i++) {
    if (i === 3) continue;
    const cx = x - w * 0.43 + i * w * 0.143;
    S.glow(
      P(`M${cx - w * 0.036} ${-h * 0.06}V${-h * 0.18}a${w * 0.036} ${w * 0.036} 0 0 1 ${w * 0.072} 0V${-h * 0.06}Z`),
      WARM2,
      0.85 * on,
    );
    S.glow(rect(cx - w * 0.03, -h * 0.36, w * 0.06, h * 0.08), WARM, 0.7 * on);
  }
}
function cherry(S, x, h, seed = 1, o = {}) {
  const r = rng(seed);
  const T = o.trunk || '#5b3a4e',
    C = o.cols || ['#d9799c', '#ec9db6', '#f8c3d0', '#ffe0e6'];
  S.paper(
    P(
      `M${x - h * 0.045} 0C${x - h * 0.02} ${-h * 0.2} ${x - h * 0.06} ${-h * 0.34} ${x - h * 0.2} ${-h * 0.5}L${x - h * 0.16} ${-h * 0.53}C${x - h * 0.05} ${-h * 0.42} ${x} ${-h * 0.42} ${x + h * 0.01} ${-h * 0.56}L${x + h * 0.05} ${-h * 0.55}C${x + h * 0.05} ${-h * 0.42} ${x + h * 0.08} ${-h * 0.4} ${x + h * 0.2} ${-h * 0.48}L${x + h * 0.17} ${-h * 0.52}C${x + h * 0.1} ${-h * 0.36} ${x + h * 0.03} ${-h * 0.2} ${x + h * 0.06} 0Z`,
    ),
    T,
    { sh: 6 },
  );
  for (let k = 0; k < 4; k++) {
    const n = [7, 7, 6, 4][k];
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5 * r()) / n) * TAU,
        d = h * (0.27 - 0.05 * k) * Math.sqrt(0.35 + 0.65 * r());
      const rr = h * (0.15 - 0.02 * k) * (0.8 + 0.4 * r());
      const cx = x + Math.cos(a) * d * 1.12,
        cy = -h * (0.66 + 0.035 * k) + Math.sin(a) * d * 0.72;
      S.paper(smooth(L.blobPts(cx, cy, rr, rr * 0.16, 22, seed * 31 + k * 9 + i)), C[k], {
        sh: 7,
        dy: 3,
        sa: 0.28,
        rim: 0.45,
        edge: 0.1,
        rw: 1.2,
      });
    }
  }
}
function pine(S, x, h, col = '#3d6f73', snow = true) {
  for (let i = 0; i < 4; i++) {
    const w = h * (0.44 - 0.09 * i),
      y = -h * (0.1 + 0.2 * i);
    S.paper(P(`M${x - w / 2} ${y}Q${x} ${y + h * 0.05} ${x + w / 2} ${y}L${x} ${y - h * 0.34}Z`), col, { sh: 5 });
    if (snow)
      S.paper(
        P(
          `M${x - w * 0.19} ${y - h * 0.21}Q${x} ${y - h * 0.13} ${x + w * 0.19} ${y - h * 0.21}L${x} ${y - h * 0.34}Z`,
        ),
        '#eef4fb',
        { sh: 0, edge: 0.05 },
      );
  }
  S.paper(rect(x - h * 0.025, -h * 0.12, h * 0.05, h * 0.12), '#50394a', { sh: 0 });
}
function ice(S, x, w, h, col = '#a9d4ee', lit = '#8fe0ff', seed = 1) {
  const p = P(
    `M${x - w / 2} 0V${-h * 0.7}h${w * 0.14}v${-h * 0.06}h${w * 0.14}v${h * 0.06}h${w * 0.07}V${-h * 0.82}L${x} ${-h}L${x + w * 0.15} ${-h * 0.82}V${-h * 0.7}h${w * 0.07}v${-h * 0.06}h${w * 0.14}v${h * 0.06}h${w * 0.14}V0Z`,
  );
  S.paper(p, col, { sh: 9, rim: 0.8 });
  const r = rng(seed);
  const rows = Math.round(h / 12);
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < 4; i++) {
      if (r() < 0.25) continue;
      const c = [lit, '#ffc6ea', '#c5b2ff', '#bff3ff'][Math.floor(r() * 4)];
      S.glow(
        rect(x - w * 0.42 + i * w * 0.22, -h * 0.64 + (j * h * 0.6) / rows, w * 0.15, ((h * 0.6) / rows) * 0.6),
        c,
        0.7,
      );
    }
  S.glow(P(`M${x - w * 0.09} 0V${-h * 0.13}a${w * 0.09} ${w * 0.09} 0 0 1 ${w * 0.18} 0V0Z`), '#fff1c9', 1);
}
function sunflower(S, x, h, o = {}) {
  const { stem = '#5f8d57', lean = 0 } = o;
  const X = x + lean;
  S.paper(
    P(
      `M${x - h * 0.018} 0Q${x} ${-h * 0.4} ${X - h * 0.016} ${-h * 0.78}L${X + h * 0.016} ${-h * 0.78}Q${x + h * 0.03} ${-h * 0.4} ${x + h * 0.018} 0Z`,
    ),
    stem,
    { sh: 4 },
  );
  S.paper(
    P(
      `M${x} ${-h * 0.3}q${h * 0.2} ${-h * 0.18} ${h * 0.25} ${-h * 0.02}q${-h * 0.12} ${h * 0.09} ${-h * 0.25} ${h * 0.02}Z`,
    ),
    '#76a566',
    { sh: 4 },
  );
  S.paper(
    P(
      `M${x} ${-h * 0.2}q${-h * 0.2} ${-h * 0.18} ${-h * 0.25} ${-h * 0.02}q${h * 0.12} ${h * 0.09} ${h * 0.25} ${h * 0.02}Z`,
    ),
    '#6a9a5e',
    { sh: 4 },
  );
  for (let k = 0; k < 2; k++) {
    const p = new Path2D();
    const n = 13;
    for (let i = 0; i < n; i++) {
      const a = ((i + k * 0.5) / n) * TAU,
        R = h * (0.24 - 0.03 * k),
        w = 0.17;
      const c = [X + Math.cos(a) * R, -h * 0.82 + Math.sin(a) * R];
      p.moveTo(X, -h * 0.82);
      p.quadraticCurveTo(X + Math.cos(a - w * 1.5) * R * 0.7, -h * 0.82 + Math.sin(a - w * 1.5) * R * 0.7, ...c);
      p.quadraticCurveTo(
        X + Math.cos(a + w * 1.5) * R * 0.7,
        -h * 0.82 + Math.sin(a + w * 1.5) * R * 0.7,
        X,
        -h * 0.82,
      );
    }
    S.paper(p, k ? '#ffd04f' : '#f0a930', { sh: 4, edge: 0.08 });
  }
  S.paper(circ(X, -h * 0.82, h * 0.1), '#7b4a2f', { sh: 3 });
}
function rose(S, x, h) {
  S.paper(
    P(
      `M${x - h * 0.02} 0Q${x - h * 0.05} ${-h * 0.35} ${x - h * 0.01} ${-h * 0.62}h${h * 0.03}Q${x} ${-h * 0.35} ${x + h * 0.02} 0Z`,
    ),
    '#4f8a5b',
    { sh: 4 },
  );
  S.paper(
    P(
      `M${x} ${-h * 0.24}q${h * 0.2} ${-h * 0.18} ${h * 0.26} ${-h * 0.03}q${-h * 0.12} ${h * 0.1} ${-h * 0.26} ${h * 0.03}Z`,
    ),
    '#68a46a',
    { sh: 4 },
  );
  const y = -h * 0.76,
    s = h * 0.17;
  S.paper(smooth(L.blobPts(x, y, s * 1.1, s * 0.13, 18, 4)), '#b52c4b', { sh: 5 });
  S.paper(
    P(
      `M${x - s} ${y - s * 0.2}C${x - s * 0.9} ${y + s * 1.1} ${x + s * 0.9} ${y + s * 1.1} ${x + s} ${y - s * 0.2}C${x + s * 0.4} ${y + s * 0.3} ${x - s * 0.4} ${y + s * 0.3} ${x - s} ${y - s * 0.2}Z`,
    ),
    '#e0506a',
    { sh: 3 },
  );
  S.paper(
    P(
      `M${x - s * 0.55} ${y - s * 0.45}C${x - s * 0.6} ${y + s * 0.4} ${x + s * 0.6} ${y + s * 0.4} ${x + s * 0.55} ${y - s * 0.45}C${x + s * 0.2} ${y - s * 0.85} ${x - s * 0.2} ${y - s * 0.85} ${x - s * 0.55} ${y - s * 0.45}Z`,
    ),
    '#ee7a8b',
    { sh: 3 },
  );
  S.paper(ell(x, y - s * 0.42, s * 0.26, s * 0.16), '#b52c4b', { sh: 0 });
}
function flower(S, x, h, c = '#fff1d8', m = '#f2b14c') {
  S.paper(rect(x - 0.7, -h, 1.4, h), '#5f8d57', { sh: 0, rim: 0, edge: 0 });
  const p = new Path2D();
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU - 1.57;
    p.addPath(ell(x + Math.cos(a) * h * 0.2, -h + Math.sin(a) * h * 0.2, h * 0.19, h * 0.15, a));
  }
  S.paper(p, c, { sh: 3, edge: 0.05, rw: 0.8 });
  S.paper(circ(x, -h, h * 0.11), m, { sh: 0, rim: 0 });
}
function stage(S, x, w, h) {
  S.paper(
    P(`M${x - w / 2} 0V${-h * 0.5}C${x - w / 2} ${-h * 1.05} ${x + w / 2} ${-h * 1.05} ${x + w / 2} ${-h * 0.5}V0Z`),
    '#4b2f78',
    { sh: 9 },
  );
  const p = P(
    `M${x - w * 0.41} 0V${-h * 0.48}C${x - w * 0.41} ${-h * 0.92} ${x + w * 0.41} ${-h * 0.92} ${x + w * 0.41} ${-h * 0.48}V0Z`,
  );
  S.paper(p, '#2c1c55', { sh: 0 });
  S.x.save();
  S.x.clip(p);
  S.x.globalCompositeOperation = 'screen';
  for (const [a, c] of [
    [-0.34, '255,120,190'],
    [-0.12, '150,140,255'],
    [0.12, '120,210,255'],
    [0.34, '255,190,120'],
  ]) {
    const gx = x + a * w;
    const g = S.x.createLinearGradient(gx, -h * 0.85, gx - a * w * 0.8, 0);
    g.addColorStop(0, `rgba(${c},.95)`);
    g.addColorStop(1, `rgba(${c},.05)`);
    S.x.fillStyle = g;
    S.x.fill(
      poly([
        [gx - 2, -h * 0.85],
        [gx + 2, -h * 0.85],
        [gx - a * w * 1.1 + w * 0.13, 0],
        [gx - a * w * 1.1 - w * 0.13, 0],
      ]),
    );
  }
  S.x.restore();
  S.glow(heart(x, -h * 0.47, h * 0.13), '#ff86a6', 1);
  S.paper(rect(x - w * 0.5, -h * 0.1, w, h * 0.1, 2), '#6a479c', { sh: 5 });
  for (let i = 0; i < 11; i++) S.glow(circ(x - w * 0.45 + i * w * 0.09, -h * 0.05, h * 0.012), WARM, 1);
}
function arch(S, x, w, h) {
  // wedding flower arch
  S.paper(
    P(
      `M${x - w * 0.5} 0V${-h * 0.5}A${w * 0.5} ${h * 0.5} 0 0 1 ${x + w * 0.5} ${-h * 0.5}V0H${x + w * 0.42}V${-h * 0.5}A${w * 0.42} ${h * 0.42} 0 0 0 ${x - w * 0.42} ${-h * 0.5}V0Z`,
    ),
    '#fff6ea',
    { sh: 8 },
  );
  const r = rng(8);
  const cs = ['#f7b8c4', '#ffe3c2', '#fff5ee', '#e98ba0', '#b9d3b0'];
  for (let i = 0; i < 34; i++) {
    const a = Math.PI * (1 + i / 33);
    const jx = (r() - 0.5) * w * 0.08,
      jy = (r() - 0.5) * h * 0.07;
    let cx, cy;
    if (i < 6) {
      cx = x - w * 0.46;
      cy = -h * 0.5 * (i / 6);
    } else if (i > 27) {
      cx = x + w * 0.46;
      cy = -h * 0.5 * ((33 - i) / 6);
    } else {
      const t = Math.PI * (1 + (i - 6) / 21);
      cx = x + Math.cos(t) * w * 0.46;
      cy = -h * 0.5 + Math.sin(t) * h * 0.46;
    }
    S.paper(
      smooth(L.blobPts(cx + jx, cy + jy, w * (0.045 + 0.03 * r()), w * 0.008, 12, i + 60)),
      cs[Math.floor(r() * 5)],
      { sh: 4, edge: 0.06, rw: 1 },
    );
  }
}
function camel(S, x, h, col) {
  S.paper(
    P(
      `M${x - h * 0.52} 0L${x - h * 0.5} ${-h * 0.42}Q${x - h * 0.56} ${-h * 0.62} ${x - h * 0.36} ${-h * 0.66}Q${x - h * 0.26} ${-h * 1.0} ${x - h * 0.13} ${-h * 0.68}Q${x - h * 0.04} ${-h * 0.62} ${x + h * 0.03} ${-h * 0.68}Q${x + h * 0.14} ${-h * 1.0} ${x + h * 0.26} ${-h * 0.64}Q${x + h * 0.42} ${-h * 0.5} ${x + h * 0.5} ${-h * 0.72}L${x + h * 0.54} ${-h * 0.96}Q${x + h * 0.6} ${-h * 1.08} ${x + h * 0.76} ${-h * 0.98}L${x + h * 0.77} ${-h * 0.9}L${x + h * 0.63} ${-h * 0.88}Q${x + h * 0.62} ${-h * 0.5} ${x + h * 0.36} ${-h * 0.38}L${x + h * 0.33} 0H${x + h * 0.26}L${x + h * 0.24} ${-h * 0.34}H${x - h * 0.36}L${x - h * 0.4} 0Z`,
    ),
    col,
    { sh: 4 },
  );
}
// the wedding stage's golden galaxy: nested spiral ribbons
function spiral(S, R, t, o = {}) {
  const n = o.n || 9;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * TAU + t,
      L1 = [],
      R1 = [],
      N = 34;
    for (let k = 0; k <= N; k++) {
      const q = k / N,
        a = a0 + q * (o.turn || 3.5),
        r = R * (0.13 + 0.87 * Math.pow(q, 0.85)),
        w = R * (0.009 + (o.n ? 0.03 : 0.022) * q);
      L1.push([Math.cos(a) * (r + w), Math.sin(a) * (r + w)]);
      R1.push([Math.cos(a) * (r - w), Math.sin(a) * (r - w)]);
    }
    const p = poly([...L1, ...R1.reverse()]);
    S.paper(p, ['#e3b04e', '#c98a34', '#f0c468', '#b87a30'][i % 4], {
      sh: o.sh ?? 12,
      sa: 0.5,
      rim: 0.7,
      rw: o.rw || 1.8,
      lit: 0.4,
    });
    if (o.spark !== false)
      for (let k = 6; k < N; k += 5) {
        const q = k / N,
          a = a0 + q * (o.turn || 3.5),
          r = R * (0.13 + 0.87 * Math.pow(q, 0.85));
        S.glow(
          circ(Math.cos(a) * r, Math.sin(a) * r, R * 0.009 * (1 + 0.6 * Math.sin((o.tt || 0) * 4 + k + i))),
          '#fff3cf',
          1,
        );
      }
  }
}
function weddingHall(S, x, w, h, t = 0) {
  S.paper(
    P(`M${x - w / 2} 0V${-h * 0.42}C${x - w / 2} ${-h * 1.12} ${x + w / 2} ${-h * 1.12} ${x + w / 2} ${-h * 0.42}V0Z`),
    '#7c4c4a',
    { sh: 8 },
  );
  S.glow(
    P(
      `M${x - w * 0.45} 0V${-h * 0.42}C${x - w * 0.45} ${-h * 1.03} ${x + w * 0.45} ${-h * 1.03} ${x + w * 0.45} ${-h * 0.42}V0H${x + w * 0.425}V${-h * 0.42}C${x + w * 0.425} ${-h * 0.99} ${x - w * 0.425} ${-h * 0.99} ${x - w * 0.425} ${-h * 0.42}V0Z`,
    ),
    '#ffe0b4',
    0.8,
  );
  S.paper(
    P(
      `M${x - w * 0.41} 0V${-h * 0.42}C${x - w * 0.41} ${-h * 0.96} ${x + w * 0.41} ${-h * 0.96} ${x + w * 0.41} ${-h * 0.42}V0Z`,
    ),
    '#e9b99a',
    { sh: 0 },
  );
  S.at(x, -h * 0.44, 0, 1, () => spiral(S, h * 0.31, t, { n: 5, sh: 4, rw: 0.8, spark: false }));
}
module.exports = {
  spiral,
  weddingHall,
  WARM,
  WARM2,
  windows,
  tower,
  pearl,
  twist,
  opener,
  pagoda,
  clockHall,
  cherry,
  pine,
  ice,
  sunflower,
  rose,
  flower,
  stage,
  arch,
  camel,
};
