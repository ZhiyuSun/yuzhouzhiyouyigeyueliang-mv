const K = require('./kit');
const {
  C,
  D,
  M,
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
  rng,
  deg,
  back,
  cl,
  ss,
  lerp,
  mix,
} = K;
const R = 262;
let DK = null;
const PALS = {
  teal: [
    ['#b9f0cf', '#74cdb4', '#3f9aa4', '#2f6a90', '#27437c'],
    ['#2f6c8c', '#295678', '#213f66', '#172b52'],
    '200,255,220',
  ],
  amber: [
    ['#ffe09a', '#f5b066', '#d9804f', '#a55a5c', '#643f6c'],
    ['#8a4f5c', '#6b3f5c', '#4a3056', '#2c2248'],
    '255,220,150',
  ],
  ice: [
    ['#f2f8ff', '#c3d9f7', '#8fb0e6', '#5f7fca', '#3f57a4'],
    ['#5a78c0', '#4560a8', '#33498c', '#22336c'],
    '235,245,255',
  ],
  indigo: [
    ['#8f8ae0', '#5f66c4', '#3b479f', '#26327c', '#1a2360'],
    ['#303c8a', '#232d6e', '#181f52', '#10143a'],
    '190,170,255',
  ],
  rose: [
    ['#f0a6bf', '#b57fc4', '#7462bb', '#46489c', '#2a3278'],
    ['#4b4a9e', '#363a86', '#242a66', '#161a48'],
    '255,190,210',
  ],
  dusk: [
    ['#ffc48e', '#e08f93', '#9a6bb0', '#574d9c', '#2f3277'],
    ['#5b4a94', '#40397d', '#292861', '#191a47'],
    '255,205,150',
  ],
  gold: [
    ['#ffe6b0', '#fbc08c', '#d98aa0', '#8a62ae', '#463f90'],
    ['#6a4f9c', '#4a3f86', '#30306c', '#1d1f50'],
    '255,226,170',
  ],
};
function space(S, o = {}) {
  const X = o.X ?? 700,
    Y = o.Y ?? 556,
    z = o.z ?? 1,
    t = o.t || 0;
  const a = PALS[o.pal || 'indigo'],
    b = PALS[o.pal2 || o.pal || 'indigo'],
    k = o.mix || 0;
  const m = (p, q) => mix(p, q, k);
  C.bg(
    S,
    X + 60,
    Y - 40,
    a[0].map((c, i) => m(c, b[0][i])),
    1200,
  );
  S.halo(X, Y, 640 * z, (k > 0.5 ? b : a)[2], 0.42 + 0.12 * (o.warm || 0));
  const op = o.open ?? 1;
  const rr = [
    [560, 20, 41, 36],
    [760, 19, 52, 70],
    [980, 17, 63, 80],
    [1190, 15, 74, 60],
  ];
  rr.forEach(([r, n, seed, st], i) => {
    const q = lerp(0.02, 1, cl(op * 1.9 - (3 - i) * 0.3));
    S.at(X + 90, Y, 0, 1, () =>
      S.at(0, 0, (o.spin || 0) * (i % 2 ? -1 : 1) * (0.02 + 0.006 * i) + Math.sin(t * 0.25 + i) * 0.006, 1, () => {
        const p = new Path2D();
        p.addPath(rect(-2600, -2600, 5200, 5200));
        const w = hole(r * q * (1 + (z - 1) * (0.25 + 0.16 * i)), n, seed);
        p.addPath(w);
        S.paper(p, m(a[1][i], b[1][i]), { sh: 46, dy: 10, sa: 0.62, rule: 'evenodd', rim: 0.16, edge: 0.3, rw: 2.2 });
        const g = rng(seed + 9);
        S.clip(
          p,
          () => {
            for (let j = 0; j < st; j++) {
              const x = (g() - 0.5) * 2400,
                y = (g() - 0.5) * 1700,
                k2 = g(),
                f = g();
              S.alpha(0.6 + 0.4 * Math.sin(t * (1 + f * 2) + j), () =>
                S.glow(
                  k2 < 0.2 ? star4(x, y, 5 + f * 8) : circ(x, y, 0.8 + f * 1.7),
                  k2 < 0.6 ? '#fff3cf' : '#cfe0ff',
                  0.9,
                ),
              );
            }
          },
          'evenodd',
        );
      }),
    );
  });
}
function hole(r, n, seed) {
  const q = rng(seed),
    p = new Path2D();
  let a = q() * TAU,
    pts = [];
  const end = a + TAU;
  while (a < end - 0.03) {
    pts.push([a, r * (1 + (q() - 0.5) * 0.07)]);
    a += (TAU / n) * (0.6 + q() * 0.8);
  }
  const pos = (u) => [Math.cos(u[0]) * u[1], Math.sin(u[0]) * u[1]];
  p.moveTo(...pos(pts[0]));
  for (let i = 0; i < pts.length; i++) {
    const A = pos(pts[i]),
      B = pos(pts[(i + 1) % pts.length]);
    const mx = (A[0] + B[0]) / 2,
      my = (A[1] + B[1]) / 2,
      d = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const l = Math.hypot(mx, my) || 1,
      ux = -mx / l,
      uy = -my / l,
      k = d * 0.46;
    p.bezierCurveTo(
      A[0] + ux * k + (B[0] - A[0]) * 0.06,
      A[1] + uy * k + (B[1] - A[1]) * 0.06,
      B[0] + ux * k - (B[0] - A[0]) * 0.06,
      B[1] + uy * k - (B[1] - A[1]) * 0.06,
      ...B,
    );
  }
  p.closePath();
  return p;
}
// o: X,Y,s,rot(deg) grow{} dark{from,to,a} inside(0..1) couple(fn(on)) hollow
function planet(S, o = {}) {
  const g = Object.assign(
    { city: 0, sakura: 0, sea: 0, rose: 0, ice: 0, stage: 0, wed: 0, dune: 0, home: 0 },
    o.grow || {},
  );
  S.at(o.X ?? 700, o.Y ?? 556, (o.rot || 0) * deg, o.s || 1, () => {
    const X = 0,
      Y = 0;
    const on = (a, fn, s = 1, dr = 0) => {
      if (s <= 0.01) return;
      S.at(X + Math.sin(a * deg) * (R + dr), Y - Math.cos(a * deg) * (R + dr), a * deg, s, fn);
    };
    S.halo(X, Y, R * 1.75, '255,214,160', 0.3 + 0.2 * (o.warm || 0));
    const pop = (k, i = 0, n = 1) => back(i / (n + 2.2), (i + 2.2) / (n + 2.2), g[k]);
    const bk = (a0, a1, hf, col, G) => {
      if (G <= 0.02) return;
      const c = (a0 + a1) / 2,
        w = ((a1 - a0) / 2) * cl(G);
      const p = new Path2D();
      for (let i = 0; i <= 50; i++) {
        const a = (c - w + (2 * w * i) / 50) * deg,
          k = R + hf(i / 50) * cl(G);
        const q = [X + Math.sin(a) * k, Y - Math.cos(a) * k];
        i ? p.lineTo(...q) : p.moveTo(...q);
      }
      p.lineTo(X, Y);
      p.closePath();
      S.paper(p, col, { sh: 10, sa: 0.35 });
    };
    bk(272, 336, (u) => 26 + Math.sin(u * 6.3) * 20 + Math.sin(u * 13) * 6, '#c98a68', g.dune);
    bk(64, 108, (u) => 18 + Math.sin(u * 9) * 12, '#b98cc8', g.sakura);
    bk(146, 192, (u) => 28 + Math.abs(Math.sin(u * 14)) * 34, '#9fc3ea', g.ice);
    const r = rng(77);
    for (let i = 0; i < 13; i++) {
      const h = 38 + r() * 52;
      on(20 + i * 3.7, () => S.paper(rect(-7, -h, 14, 110), '#6f74c8', { sh: 4, sa: 0.25 }), cl(g.city * 1.3));
    }
    // bare paper moonlet
    S.paper(smooth(blobPts(X, Y, R + 2, 5, 60, 31)), '#6a6fae', { sh: 40, sa: 0.6 });
    S.paper(smooth(blobPts(X, Y, R - 26, 7, 60, 33)), '#565b9b', { sh: 14, sa: 0.4 });
    S.paper(smooth(blobPts(X, Y, R - 58, 7, 50, 34)), '#454a88', { sh: 14, sa: 0.4 });
    for (const [a, d, q] of [
      [20, -14, 11],
      [75, -20, 8],
      [130, -12, 13],
      [190, -22, 9],
      [240, -14, 12],
      [300, -18, 8],
      [340, -16, 10],
    ])
      on(a, () => {
        S.x.fillStyle = 'rgba(20,22,70,.22)';
        S.x.beginPath();
        S.x.ellipse(0, -d, q, q * 0.5, 0, 0, TAU);
        S.x.fill();
      });
    if (g.city > 0) {
      [
        [20, 15, 62],
        [25, 17, 88, 'step'],
        [35.5, 15, 96],
        [40, 17, 80, 'spire'],
        [57, 17, 84, 'slant'],
        [61.5, 15, 60],
      ].forEach(([a, w, h, t], i) =>
        on(
          a,
          () =>
            D.tower(S, 0, w, h, ['#4650a0', '#525cb0', '#3f4994'][i % 3], {
              top: t || 'flat',
              seed: i + 3,
              cols: 2,
              rows: Math.round(h / 9),
              frac: 0.8,
            }),
          pop('city', i, 8),
        ),
      );
      on(30, () => D.pearl(S, 0, 156, '#7f86dd', 1), pop('city', 3, 8));
      on(46, () => D.twist(S, 0, 150, '#4d57ab', 1), pop('city', 5, 8));
      on(51.5, () => D.opener(S, 0, 126, '#444e9f', 1), pop('city', 6, 8));
    }
    on(72, () => D.cherry(S, 0, 92, 3), pop('sakura', 0, 3));
    on(98, () => D.cherry(S, 0, 78, 9), pop('sakura', 2, 3));
    on(85, () => D.cherry(S, 0, 112, 5), pop('sakura', 1, 3));
    on(152, () => D.pine(S, 0, 52), pop('ice', 0, 4));
    on(184, () => D.ice(S, 0, 34, 74, '#9ccbec', '#8fe0ff', 4), pop('ice', 3, 4));
    on(160, () => D.ice(S, 0, 40, 96, '#a9d4f2', '#8fe0ff', 2), pop('ice', 1, 4));
    on(172, () => D.ice(S, 0, 50, 124, '#bfe2f8', '#9be6ff', 7), pop('ice', 2, 4));
    on(191, () => D.pine(S, 0, 44), pop('ice', 4, 4));
    on(212, () => D.stage(S, 0, 128, 96), pop('stage'));
    on(251, () => D.weddingHall(S, 0, 104, 104, (o.t || 0) * 0.3), pop('wed'));
    on(236, () => D.sunflower(S, 0, 46), pop('rose', 0, 3));
    on(266, () => D.sunflower(S, 0, 50), pop('rose', 1, 3));
    on(270, () => D.sunflower(S, 0, 38), pop('rose', 2, 3));
    on(292, () => D.camel(S, 0, 30, '#7a4a3a'), pop('dune', 0, 3));
    on(300, () => D.camel(S, 0, 34, '#7a4a3a'), pop('dune', 1, 3));
    on(313, () => D.pagoda(S, 0, 70, '#a4483c', 1), pop('dune', 2, 3));
    if (g.sea > 0) {
      S.alpha(cl(g.sea), () =>
        S.halo(X + Math.sin(118 * deg) * (R + 34), Y - Math.cos(118 * deg) * (R + 34), 110, '255,150,90', 0.7),
      );
      on(
        118,
        () => {
          const p = new Path2D();
          p.arc(0, -8, 30, 0, TAU);
          S.glow(p, '#ff9d5c', 0.9);
        },
        pop('sea', 0, 2),
      );
      on(
        136,
        () => {
          S.paper(P('M-44 14C-40 -16 -26 -22 -18 -20C-10 -44 10 -46 18 -24C30 -26 40 -8 46 14Z'), '#4d8f86', { sh: 6 });
          S.paper(P('M-5 -36L-3.5 -66H3.5L5 -36Z'), '#fdf3e6', { sh: 4 });
          S.glow(rect(-4, -74, 8, 8, 2), '#ffe39a', 1);
          S.paper(P('M-6 -74L0 -82L6 -74Z'), '#d8564f', { sh: 2 });
        },
        pop('sea', 1, 2),
      );
    }
    const G4 = ['#3f7f6a', '#5a9a78', '#7bb78a', '#a5d09a'];
    on(-24, () => D.cherry(S, 0, 64, 12, { trunk: '#4c4a4a', cols: G4 }), pop('home', 0, 3));
    on(-36, () => D.cherry(S, 0, 50, 15, { trunk: '#4c4a4a', cols: G4 }), pop('home', 1, 3));
    on(
      -11,
      () => {
        S.paper(rect(-34, -52, 68, 56), '#fbe3bf', { sh: 8 });
        S.paper(P('M-44 -50L0 -84L44 -50Z'), '#d5674f', { sh: 7 });
        S.paper(rect(17, -82, 9, 20), '#b9543f', { sh: 3 });
        S.glow(rect(-26, -42, 30, 26, 2), '#ffd98c', 1);
        S.x.strokeStyle = '#c98f55';
        S.x.lineWidth = 2;
        S.x.beginPath();
        S.x.moveTo(-11, -42);
        S.x.lineTo(-11, -16);
        S.x.moveTo(-26, -29);
        S.x.lineTo(4, -29);
        S.x.stroke();
        S.paper(rect(11, -30, 15, 32, 2), '#8c5a48', { sh: 2 });
        S.glow(circ(0, -62, 5), '#ffe6a8', 1);
      },
      pop('home', 2, 3),
    );
    const patch = (a0, a1, col, seed, q = {}, G = 1) => {
      if (G <= 0.02) return;
      const c = (a0 + a1) / 2,
        w = ((a1 - a0) / 2) * Math.min(1, G);
      a0 = c - w;
      a1 = c + w;
      const pts = [];
      const n = Math.max(6, Math.round((a1 - a0) / 2.2));
      for (let i = 0; i <= n; i++) {
        const a = (a0 + ((a1 - a0) * i) / n) * deg;
        const k = R + (q.out ?? 5) + Math.sin(i * (q.f || 0.9) + seed) * (q.amp ?? 2.4);
        pts.push([X + Math.sin(a) * k, Y - Math.cos(a) * k]);
      }
      const dep = (q.dep || 74) * (0.4 + 0.6 * G);
      for (let i = n; i >= 0; i--) {
        const a = (a0 + ((a1 - a0) * i) / n) * deg;
        const e = Math.sin((Math.PI * i) / n);
        const k = R - dep * (0.35 + 0.65 * e) + Math.sin(i * 0.8 + seed * 2) * 8;
        pts.push([X + Math.sin(a) * k, Y - Math.cos(a) * k]);
      }
      S.paper(smooth(pts), col, { sh: 14, sa: 0.5, rw: 1.8 });
    };
    patch(14, 68, '#39438f', 2, { dep: 92 }, g.city);
    patch(270, 330, '#d99b62', 7, { dep: 96, amp: 4, f: 0.35 }, g.dune);
    patch(188, 234, '#5b3f8e', 5, { dep: 84 }, g.stage);
    patch(230, 274, '#f1c9bb', 6, { dep: 80 }, Math.max(g.wed, g.rose * 0.8));
    patch(144, 196, '#e3f0fb', 4, { dep: 92, amp: 4, f: 0.6 }, g.ice);
    patch(62, 110, '#e9a8bd', 3, { dep: 86 }, g.sakura);
    for (let k = 0; k < 3; k++)
      patch(
        104 + k * 1.5,
        148 - k * 1.5,
        ['#4f9fc4', '#3f86b8', '#2f6ca6'][k],
        3 + k,
        { dep: 96 - k * 8, out: 6 - k * 13, amp: 4, f: 1.5 },
        g.sea,
      );
    patch(270, 322, '#e9b377', 17, { dep: 78, out: -16, amp: 5, f: 0.3 }, g.dune);
    patch(-42, 20, '#7fb083', 1, { dep: 86 }, g.home || 0);
    patch(-36, 14, '#96c291', 11, { dep: 66, out: -12, amp: 3 }, g.home || 0);
    if (g.dune > 0.6)
      on(301, () => S.at(0, 26, 0.1, 1, () => S.glow(P('M-24 -6Q0 16 26 -7Q0 3 -24 -6Z'), '#9fe6f0', 0.8)));
    // the hollow
    S.paper(smooth(blobPts(X, Y, R * 0.68, 12, 44, 9)), '#2c2a6a', { sh: 18, sa: 0.55 });
    S.paper(smooth(blobPts(X, Y, R * 0.54, 9, 40, 19)), '#1f2158', { sh: 18, sa: 0.6 });
    S.paper(smooth(blobPts(X, Y, R * 0.41, 7, 36, 29)), '#141542', { sh: 18, sa: 0.65 });
    const q = rng(4);
    for (let i = 0; i < 46; i++) {
      const a = q() * TAU,
        d = R * (0.4 + 0.24 * q());
      S.alpha(0.6 + 0.4 * Math.sin((o.t || 0) * 2 + i), () =>
        S.glow(
          q() < 0.2
            ? star4(X + Math.cos(a) * d, Y + Math.sin(a) * d, 5)
            : circ(X + Math.cos(a) * d, Y + Math.sin(a) * d, 1 + q() * 1.3),
          '#fff0c8',
          0.9,
        ),
      );
    }
    const rim = () =>
      S.paper(
        (() => {
          const p = new Path2D();
          p.arc(X, Y, 96, 0, TAU);
          p.moveTo(X + 66, Y);
          p.arc(X, Y, 66, 0, TAU, true);
          p.closePath();
          return p;
        })(),
        mix('#1c1d52', '#c9a56a', (o.inside || 0) * 0.35),
        { sh: 16, sa: 0.7, rule: 'evenodd', rim: 0.4 },
      );
    S.paper(circ(X, Y, 70), '#0d0e30', { sh: 0, rim: 0, edge: 0 });
    if (o.heartGlow) {
      const hg = S.x.createRadialGradient(X, Y, 0, X, Y, 66);
      hg.addColorStop(0, `rgba(255,206,120,${cl(0.62 * o.heartGlow)})`);
      hg.addColorStop(0.6, `rgba(240,150,90,${cl(0.26 * o.heartGlow)})`);
      hg.addColorStop(1, `rgba(150,80,120,${cl(0.1 * o.heartGlow)})`);
      S.x.fillStyle = hg;
      S.x.fill(circ(X, Y, 66));
      S.halo(X, Y, 120, '255,220,150', 0.4 * o.heartGlow);
    }
    rim();
    if (o.dark && o.dark.a > 0 && o.dark.to > o.dark.from + 4) {
      const { from, to, a } = o.dark;
      const Q = R + 230,
        sp = to - from,
        e = Math.min(16, sp * 0.3);
      if (!DK) DK = K.L.createCanvas(2 * Q, 2 * Q);
      const y = DK.getContext('2d');
      y.globalCompositeOperation = 'source-over';
      y.clearRect(0, 0, 2 * Q, 2 * Q);
      const g2 = y.createConicGradient(from * deg - Math.PI / 2, Q, Q);
      const col = (k) => `rgba(26,29,86,${k})`;
      g2.addColorStop(0, col(0));
      g2.addColorStop(e / 360, col(a));
      g2.addColorStop((sp - e) / 360, col(a));
      g2.addColorStop(sp / 360, col(0));
      if (sp < 359) g2.addColorStop(1, col(0));
      y.fillStyle = g2;
      y.fillRect(0, 0, 2 * Q, 2 * Q);
      y.globalCompositeOperation = 'destination-in';
      const r2 = y.createRadialGradient(Q, Q, 60, Q, Q, Q);
      r2.addColorStop(0, 'rgba(0,0,0,.4)');
      r2.addColorStop(0.25, 'rgba(0,0,0,1)');
      r2.addColorStop(0.66, 'rgba(0,0,0,1)');
      r2.addColorStop(1, 'rgba(0,0,0,0)');
      y.fillStyle = r2;
      y.fillRect(0, 0, 2 * Q, 2 * Q);
      S.x.save();
      S.x.globalAlpha = 0.55;
      S.x.drawImage(DK, -Q, -Q);
      S.x.globalAlpha = 1;
      S.x.globalCompositeOperation = 'multiply';
      S.x.drawImage(DK, -Q, -Q);
      S.x.restore();
      S.gx.save();
      S.gx.globalCompositeOperation = 'destination-out';
      S.gx.drawImage(DK, -Q, -Q);
      S.gx.restore();
    }
    if (o.couple) o.couple(on);
    if (o.inside)
      S.alpha(1, () =>
        C.moon(S, X, Y, 66, 1, -(o.rot || 0) * deg, { h: 3 + 2.6 * o.inside, a: 0.55 + 0.45 * o.inside }),
      );
  });
}
module.exports = { planet, space, R, hole, PALS };
