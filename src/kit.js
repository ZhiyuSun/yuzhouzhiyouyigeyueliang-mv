// shared pieces for the scenes
const L = require('./paper'),
  C = require('./common'),
  D = require('./props'),
  M = require('./people'),
  T = require('./plush'),
  U = require('./util');
const { P, rect, circ, ell, poly, smooth, blobPts, Path2D, TAU, star4, star5, heart, crescent, rng, cloudHole } = L;
const { cl, ss, lin, lerp, out, inn, back, BEAT, beat, bi, pulse, near, mix } = U;
const deg = Math.PI / 180;
const cam = (S, x, y, z, fn, rot = 0) => S.at(960, 540, rot, z, () => S.at(-x, -y, 0, 1, fn));
const lay = (S, c, d, fn) => {
  const z = 1 + ((c.z || 1) - 1) * (c.zf ? 1 : 0.35 + 0.65 * d);
  S.at(c.px ?? 960, c.py ?? 620, 0, z, () =>
    S.at(-(c.px ?? 960) - (c.x || 0) * d, -(c.py ?? 620) - (c.y || 0) * d, 0, 1, fn),
  );
};
function curve(gx, gy, R) {
  return {
    path: (dy = 0) => circ(gx, gy, R + dy),
    put: (S, px, s, fn, dy = 0, rot = 0) => {
      const a = (px - gx) / R;
      S.at(gx + Math.sin(a) * (R - dy), gy - Math.cos(a) * (R - dy), a + rot, s, fn);
    },
  };
}
function wave(cx, y, amp, len, ph, bow = 26, x0 = -240, x1 = 2160) {
  const p = new Path2D();
  p.moveTo(x0, y + 80);
  for (let x = x0; x <= x1; x += 10) p.lineTo(x, y + Math.pow((x - cx) / 980, 2) * bow + Math.sin(x / len + ph) * amp);
  p.lineTo(x1, 1400);
  p.lineTo(x0, 1400);
  p.closePath();
  return p;
}
function ridge(y, amp, seed, step = 90, x0 = -300, x1 = 2300, sharp = 0) {
  const r = rng(seed);
  const pts = [
    [x0, 1500],
    [x0, y],
  ];
  for (let x = x0; x <= x1; x += step)
    pts.push([
      x + (r() - 0.5) * step * 0.4,
      y - (sharp ? (Math.round((x - x0) / step) % 2 ? 1 : 0.1) * amp * (0.6 + 0.6 * r()) : r() * amp),
    ]);
  pts.push([x1, y], [x1, 1500]);
  return sharp ? poly(pts) : smooth(pts);
}
function bokeh(S, seed, n, box, cols, a = 0.5, t = 0) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = box[0] + r() * box[2],
      y = box[1] + r() * box[3],
      R = 14 + r() * 46,
      c = cols[Math.floor(r() * cols.length)];
    S.x.save();
    S.x.globalAlpha *= a * (0.5 + 0.5 * r()) * (0.8 + 0.2 * Math.sin(t * 1.7 + i));
    S.x.fillStyle = c;
    S.x.beginPath();
    S.x.arc(x, y, R, 0, TAU);
    S.x.fill();
    S.x.strokeStyle = 'rgba(255,255,255,.35)';
    S.x.lineWidth = 1.5;
    S.x.stroke();
    S.x.restore();
  }
}
function stars(S, seed, n, t, o = {}) {
  const { x = 0, y = 0, w = 1920, h = 700, s = 1 } = o;
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const px = x + r() * w,
      py = y + r() * h,
      k = r(),
      f = r();
    const tw = 0.62 + 0.38 * Math.sin(t * (1.2 + f * 2.4) + i * 1.9);
    S.alpha(tw, () =>
      S.glow(
        k < 0.16 ? star4(px, py, (5 + f * 9) * s) : circ(px, py, (0.8 + f * 1.8) * s),
        k < 0.6 ? '#fff3cf' : '#cfe0ff',
        0.95,
      ),
    );
  }
}
function bubble(S, x, y, w, h, side = -1, col = '#fffaf0', k = 1) {
  if (k <= 0) return;
  S.at(x, y, 0, k, () =>
    S.paper(
      P(
        `M${-w / 2 + 16} ${-h}H${w / 2 - 16}Q${w / 2} ${-h} ${w / 2} ${-h + 16}V-16Q${w / 2} 0 ${w / 2 - 16} 0H${side * w * 0.14 + 12}L${side * w * 0.34} 22L${side * w * 0.14 - 14} 0H${-w / 2 + 16}Q${-w / 2} 0 ${-w / 2} -16V${-h + 16}Q${-w / 2} ${-h} ${-w / 2 + 16} ${-h}Z`,
      ),
      col,
      { sh: 12, sa: 0.35 },
    ),
  );
}
function text(S, s, x, y, size, col = '#4a3040', o = {}) {
  const c = S.x;
  c.save();
  c.font = `${size}px ${o.font || 'WK'}`;
  c.textAlign = o.align || 'center';
  c.textBaseline = 'middle';
  if (o.sh) {
    c.shadowColor = o.sh;
    c.shadowBlur = o.blur || 10;
  }
  c.fillStyle = col;
  if (o.vert) {
    let y0 = y - (([...s].length - 1) * size * 1.12) / 2;
    for (const ch of s) {
      c.fillText(ch, x, y0);
      y0 += size * 1.12;
    }
  } else c.fillText(s, x, y);
  c.restore();
  if (o.glow) {
    const g = S.gx;
    g.save();
    g.font = `${size}px ${o.font || 'WK'}`;
    g.textAlign = o.align || 'center';
    g.textBaseline = 'middle';
    g.globalAlpha *= o.glow;
    g.fillStyle = col;
    if (!o.vert) g.fillText(s, x, y);
    g.restore();
  }
}
function puff(S, x, y, r, a = 0.4, c = '255,248,234') {
  const X = S.x;
  const g = X.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(${c},${a})`);
  g.addColorStop(0.45, `rgba(${c},${a * 0.55})`);
  g.addColorStop(1, `rgba(${c},0)`);
  X.fillStyle = g;
  X.beginPath();
  X.arc(x, y, r, 0, TAU);
  X.fill();
}
function sweat(S, x, y, s = 1) {
  S.at(x, y, 0, s, () => S.paper(P('M0 -14Q10 2 0 9Q-10 2 0 -14Z'), '#8fd0ee', { sh: 3, rw: 1 }));
}
function lampPost(S, h = 200, a = 0.5) {
  S.paper(P(`M-5 0L-3 ${-h}H3L5 0Z`), '#3a417f', { sh: 5 });
  S.paper(
    P(
      `M-34 ${-h + 12}Q-34 ${-h - 4} 0 ${-h - 4}Q34 ${-h - 4} 34 ${-h + 12}L30 ${-h + 12}Q28 ${-h + 3} 0 ${-h + 3}Q-28 ${-h + 3} -30 ${-h + 12}Z`,
    ),
    '#3a417f',
    { sh: 3 },
  );
  for (const s of [-32, 32]) {
    S.glow(circ(s, -h + 23, 11), '#ffe3a4', 1);
    S.halo(s, -h + 23, 120, '255,205,130', a);
  }
}
// him left, her right, holding hands; g = distance between them in rig units
function pair(S, t, o = {}) {
  const g = o.g || 46,
    s = o.s || 2.75,
    h = o.handY || -33;
  const wk = o.walk,
    am = o.amp ?? 1;
  const br = Math.sin(t * 2.1) * 0.35;
  const bobH = wk != null ? Math.abs(Math.sin(wk)) * 2 * am : br,
    bobW = wk != null ? Math.abs(Math.sin(wk + 0.35)) * 2 * am : -br;
  const a = Object.assign(
      { w: 'him', look: 0.6, hr: o.hold === false ? null : [g / 2 + 0.5, h], walk: wk, amp: am, bob: bobH, dir: o.dir },
      o.him || {},
    ),
    b = Object.assign(
      {
        w: 'her',
        look: -0.55,
        hl: o.hold === false ? null : [-g / 2 - 0.5, h],
        walk: wk == null ? null : wk + 0.35,
        amp: am,
        bob: bobW,
        dir: o.dir,
      },
      o.her || {},
    );
  S.at((-g / 2) * s, o.y1 || 0, 0, s, () => M.person(S, a));
  S.at((g / 2) * s, o.y2 || 0, 0, s, () => M.person(S, b));
}
function petals(S, seed, n, t, o = {}) {
  const { x = 0, y = -60, w = 1920, h = 1140, vx = -40, vy = 70, s = 1, cols = ['#ffd0dc', '#f3a5bd', '#ffe6ec'] } = o;
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const k = 0.6 + r() * 0.9;
    let px = r() * w + vx * k * t + Math.sin(t * (1 + r()) + i) * 24,
      py = r() * h + vy * k * t;
    px = (((px % w) + w) % w) + x;
    py = (((py % h) + h) % h) + y;
    S.at(px, py, t * (r() - 0.5) * 4 + i, s * k, () =>
      S.paper(P('M0 -9Q9 -3 0 10Q-9 -3 0 -9Z'), cols[i % cols.length], { sh: 4, sa: 0.28, rw: 1 }),
    );
  }
}
function confetti(S, seed, n, t, t0, o = {}) {
  const u = t - t0;
  if (u < 0) return;
  const r = rng(seed);
  const cols = o.cols || ['#ffd15c', '#ef7f8c', '#7fb3e8', '#8ccab8', '#fff3d8'];
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + (r() - 0.5) * (o.spread || 1.9),
      v = (o.v || 900) * (0.45 + r() * 0.75);
    const x = (o.x ?? 960) + Math.cos(a) * v * u * 0.8 + Math.sin(u * 3 + i) * 16,
      y = (o.y ?? 900) + Math.sin(a) * v * u * (1 - 0.0) + 420 * u * u * 0.9;
    const rr = r();
    if (y > 1150 && u > 1) continue;
    S.at(x, y, u * (rr - 0.5) * 9 + i, 1, () =>
      S.paper(rr < 0.4 ? rect(-7, -4, 14, 8, 1) : rr < 0.7 ? circ(0, 0, 5.5) : star5(0, 0, 8), cols[i % cols.length], {
        sh: 4,
        sa: 0.25,
        rw: 1,
      }),
    );
  }
}
function firework(S, x, y, R, u, col, seed = 1, n = 16) {
  if (u <= 0 || u > 1.5) return;
  const k = 1 - Math.pow(1 - cl(u / 0.75), 3),
    a = 1 - ss(0.65, 1.5, u);
  S.alpha(a, () => {
    for (let i = 0; i < n; i++) {
      const an = (i / n) * TAU + seed,
        l = R * k;
      const x1 = x + Math.cos(an) * l * 0.52,
        y1 = y + Math.sin(an) * l * 0.52 + u * u * 22,
        x2 = x + Math.cos(an) * l,
        y2 = y + Math.sin(an) * l + u * u * 34;
      S.glow(
        M.limb(
          [
            [x1, y1],
            [(x1 + x2) / 2, (y1 + y2) / 2],
            [x2, y2],
          ],
          1.2,
          3.4,
        ),
        col,
        1,
      );
      S.glow(circ(x + Math.cos(an + 0.2) * l * 0.7, y + Math.sin(an + 0.2) * l * 0.7 + u * u * 26, 2.4), '#fff3cf', 1);
    }
  });
  S.halo(x, y, R * 1.2, '255,220,170', 0.35 * a);
}
function sky(S, stops, cx = 960, cy = 700, r = 1200) {
  C.bg(S, cx, cy, stops, r);
}
function clouds(S, y, seed, n, col, t, v = 10, s = 1, o = {}) {
  const r = rng(seed);
  for (let i = 0; i < n; i++) {
    const k = 0.6 + r() * 0.8;
    let x = r() * 2500 + v * t * k;
    x = (((x % 2500) + 2500) % 2500) - 290;
    S.at(x, y + (r() - 0.5) * (o.dy || 120), 0, s * k, () =>
      S.paper(P('M-110 22Q-132 -14 -84 -24Q-74 -66 -28 -52Q6 -90 48 -54Q98 -60 98 -20Q134 -6 112 22Z'), col, {
        sh: o.sh ?? 16,
        sa: o.sa ?? 0.3,
        rim: 0.4,
      }),
    );
  }
}
function plushSet(S, x, y, s, o = {}) {
  S.at(x - s * 52, y, o.r1 || 0, s, () => T.dog(S));
  S.at(x + s * 52, y, o.r2 || 0, s, () => T.panda(S));
}
// moon phase through the film
const phase = (t) => {
  const K = [
    [0, 0.05],
    [18, 0.07],
    [54, 0.13],
    [109, 0.27],
    [129, 0.42],
    [165, 0.6],
    [184, 0.8],
    [201, 0.88],
    [238, 0.93],
    [304, 0.965],
    [308.2, 1],
    [400, 1],
  ];
  for (let i = 1; i < K.length; i++)
    if (t < K[i][0]) {
      const [a, b] = K[i - 1],
        [c, d] = K[i];
      return b + ((d - b) * (t - a)) / (c - a);
    }
  return 1;
};
function vehicle(S, t, kind, o = {}) {
  const bob = Math.sin(t * 1.7) * 7,
    rot = Math.sin(t * 1.2) * 0.03 + (o.rot || 0);
  const s = o.s || 1;
  S.at(o.x ?? 960, (o.y ?? 560) + bob, rot, s, () => {
    const two = (y, g = 44, hx = {}, wx = {}) => {
      S.at(-g * 1.1, y, 0, 2.2, () =>
        M.person(S, Object.assign({ w: 'him', pose: 'sit', look: 0.5, eye: 'smile', hr: [20, -40 + 13] }, hx)),
      );
      S.at(g * 1.1, y, 0, 2.2, () =>
        M.person(
          S,
          Object.assign(
            {
              w: 'her',
              pose: 'sit',
              look: 0.3,
              eye: 'smile',
              mouth: 'open',
              hl: [-20, -40 + 13],
              hr: [22, -70 + Math.sin(t * 5) * 3],
            },
            wx,
          ),
        ),
      );
    };
    if (kind === 'plane') {
      S.paper(P('M-330 -40L300 -14L-150 40Z'), '#c9d3ee', { sh: 22, sa: 0.4 });
      two(30);
      S.paper(P('M-330 -40L300 -14L-60 22Z'), '#f4f6ff', { sh: 12, sa: 0.3 });
      S.paper(P('M-150 40L-60 22L300 -14L-96 92Z'), '#dfe6f8', { sh: 10, sa: 0.3 });
    } else if (kind === 'boat') {
      S.halo(0, 20, 420, '255,226,150', 0.5);
      two(12);
      S.at(0, -70, Math.PI / 2, 1, () => {
        const p = P('M0 -230A230 230 0 0 1 0 230A262 262 0 0 0 0 -230Z');
      });
      const p = P('M-236 -66C-190 110 190 110 236 -66C170 26 -170 26 -236 -66Z');
      S.glow(p, '#ffe9ae', 0.5);
      S.x.fillStyle = 'rgba(224,164,80,.25)';
      S.clip(p, () => {
        for (const [a, b, c] of [
          [-120, 24, 17],
          [-30, 46, 24],
          [80, 34, 15],
          [150, 10, 12],
        ])
          (S.x.beginPath(), S.x.arc(a, b, c, 0, TAU), S.x.fill());
      });
      S.x.strokeStyle = 'rgba(255,255,255,.5)';
      S.x.lineWidth = 2;
      S.x.stroke(p);
      S.paper(P('M206 -64V-250H212V-64Z'), '#8a5a48', { sh: 5 });
      S.paper(P('M214 -246Q296 -190 214 -108Z'), '#f4a9a0', { sh: 9 });
      S.paper(star5(209, -258, 13), '#ffd873', { sh: 5 });
    } else if (kind === 'balloon') {
      C.moon(S, 0, -250, 190, phase(t), -0.3, { h: 2.6, a: 0.55, dark: 'rgba(190,180,220,.55)' });
      S.x.strokeStyle = 'rgba(255,240,210,.8)';
      S.x.lineWidth = 2.5;
      for (const a of [-1, -0.4, 0.4, 1]) {
        S.x.beginPath();
        S.x.moveTo(Math.sin(a * 1.0) * 182, -250 + Math.cos(a * 1.0) * 184 - (Math.abs(a) > 0.9 ? 18 : 0));
        S.x.lineTo(a * 96, 48);
        S.x.stroke();
      }
      two(96, 42);
      S.paper(P('M-110 44H110L92 128Q0 142 -92 128Z'), '#c98a5c', { sh: 16 });
      S.clip(P('M-110 44H110L92 128Q0 142 -92 128Z'), () => {
        S.x.strokeStyle = 'rgba(100,50,30,.35)';
        S.x.lineWidth = 3;
        for (let i = -6; i <= 6; i++) {
          S.x.beginPath();
          S.x.moveTo(i * 20 - 10, 44);
          S.x.lineTo(i * 17 + 10, 140);
          S.x.moveTo(i * 20 + 10, 44);
          S.x.lineTo(i * 17 - 10, 140);
          S.x.stroke();
        }
      });
      S.paper(rect(-116, 36, 232, 16, 8), '#dba271', { sh: 6 });
    }
  });
}
module.exports = Object.assign(
  {
    L,
    C,
    D,
    M,
    T,
    U,
    P,
    rect,
    circ,
    ell,
    poly,
    smooth,
    blobPts,
    Path2D,
    TAU,
    star4,
    star5,
    heart,
    crescent,
    rng,
    cloudHole,
    deg,
    cam,
    lay,
    curve,
    wave,
    ridge,
    bokeh,
    stars,
    bubble,
    text,
    puff,
    sweat,
    lampPost,
    pair,
    petals,
    confetti,
    firework,
    sky,
    clouds,
    plushSet,
    phase,
    vehicle,
  },
  U,
);
