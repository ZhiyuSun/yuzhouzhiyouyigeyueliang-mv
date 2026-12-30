// 0:00 – 1:49
const CFG = require('./config');
const K = require('./kit'),
  { planet, space } = require('./planet');
const {
  L,
  C,
  D,
  M,
  T,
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
  phase,
  vehicle,
  cl,
  ss,
  lin,
  lerp,
  out,
  inn,
  back,
  BEAT,
  beat,
  bi,
  pulse,
  mix,
} = K;
const X = {};
module.exports = X;
const wk = (t) => bi(t) * Math.PI; // one step per beat
const blink = (t, s = 0) => {
  const u = (t + s) % 3.7;
  return u < 0.13;
};
// ---------- 前奏：黑 → 云层打开 → 一颗空空的小星球，他一个人
X.intro = (S, t) => {
  const op = ss(0.4, 6.2, t);
  const push = ss(11.2, 18.4, t);
  const Xc = lerp(700, 960, 1 - ss(5, 8, t)),
    Xp = lerp(Xc, 960, push);
  const z = 1 + push * 1.9;
  const Yp = lerp(556, 540 + 262 * z + 90, push);
  space(S, { X: Xp, Y: lerp(556, 560, push), z: 1 + push * 0.5, open: op, t, spin: t * 0.1 });
  S.alpha(ss(0.1, 0.8, t), () => {
    for (let i = 0; i < 8; i++) {
      const b = beat(1 + i);
      if (t > b) {
        const r = rng(40 + i);
        const px = 300 + r() * 1300,
          py = 120 + r() * 620;
        S.alpha((1 - ss(7.6, 9, t) * 0.6) * back(b, b + 0.4, t), () =>
          S.glow(star4(px, py, 14 + 8 * Math.exp(-(t - b) * 3)), '#fff0c4', 1),
        );
      }
    }
  });
  const rise = ss(11.5, 17, t);
  if (t > 9)
    S.alpha(ss(9, 11, t), () =>
      C.moon(S, lerp(1560, 1330, rise), lerp(640, 250, rise), lerp(60, 74, push), phase(t), -0.5, { h: 5, a: 0.55 }),
    );
  const sc = out(2.0, 6.0, t) * z;
  if (sc > 0.02)
    planet(S, {
      X: Xp,
      Y: Yp,
      s: sc,
      rot: lerp(-40, 0, out(2, 8, t)) + Math.sin(t * 0.3) * 1.2 * (1 - push),
      t,
      couple: (on) =>
        on(
          0,
          () => {
            const up = t > 15.2;
            const st = back(15.2, 15.8, t);
            S.k = 0.9;
            M.person(S, {
              w: 'him',
              pose: up ? 'stand' : 'sit',
              look: lerp(-0.3, 0.7, ss(12.5, 13.4, t)),
              lookY: -ss(12.5, 13.4, t),
              eye: blink(t) ? 'sleep' : 'open',
              mouth: t > 13.2 ? 'smile' : t < 12 ? 'o' : 'flat',
              swing: up ? 0 : Math.sin(t * 2),
              hr: up ? [lerp(20, 26, st), lerp(-29, -78, st)] : [20, -22],
              bob: up ? -Math.sin(st * Math.PI) * 6 : 0,
              tilt: up ? 0.08 : Math.sin(t * 1.1) * 0.05,
            });
          },
          0.86,
          up2(t),
        ),
    });
  // whistle notes
  for (let i = 0; i < 9; i++) {
    const b = beat(12 + i * 1.5);
    const u = t - b;
    if (u > 0 && u < 2.6 && t < 13.6) {
      S.alpha(ss(0, 0.3, u) * (1 - ss(1.6, 2.6, u)), () =>
        S.at(
          Xp + 70 + u * 70 + i * 4,
          Yp - 262 * sc - 70 - u * 60 - Math.sin(u * 3) * 10,
          Math.sin(u * 4) * 0.2,
          0.8 + 0.1 * (i % 3),
          () => {
            S.paper(P('M0 0V-34L20 -40V-6'), 'rgba(0,0,0,0)', { sh: 0, rim: 0, edge: 0 });
            S.x.strokeStyle = '#ffe3a4';
            S.x.lineWidth = 4;
            S.x.beginPath();
            S.x.moveTo(6, 0);
            S.x.lineTo(6, -34);
            S.x.lineTo(22, -30);
            S.x.stroke();
            S.glow(ell(0, 1, 8, 6, -0.3), '#ffe3a4', 0.7);
          },
        ),
      );
    }
  }
  const ti = ss(6.0, 7.2, t) * (1 - ss(11.2, 12.2, t));
  if (ti > 0)
    S.alpha(ti, () => {
      const tt = '宇宙只有一个月亮';
      [...tt].forEach((c, i) => {
        const a = back(6.0 + i * 0.14, 6.6 + i * 0.14, t);
        S.at(1140 + (i % 4) * 132, i < 4 ? 430 : 590, 0, Math.max(0.01, a), () =>
          text(S, c, 0, 0, 112, i > 5 ? '#ffdf94' : '#fff6e2', {
            sh: 'rgba(5,6,30,.8)',
            blur: 18,
            glow: i > 5 ? 0.6 : 0.12,
          }),
        );
      });
      S.alpha(ss(7.6, 8.4, t), () => text(S, CFG.subtitle, 1336, 712, 38, '#d9dcf6', { sh: 'rgba(5,6,30,.8)' }));
    });
  const bk = 1 - ss(0.2, 2.4, t);
  if (bk > 0) {
    S.x.fillStyle = `rgba(6,7,24,${bk})`;
    S.x.fillRect(0, 0, 1920, 1080);
  }
};
const up2 = (t) => (t > 15.2 ? 0 : -2);
// ---------- 二月的人民广场
X.meet = (S, t, u) => {
  sky(S, ['#ffd9b0', '#f0a9a0', '#a884c4', '#5a62b0', '#333f86'], 1000, 820, 1250);
  const c = { x: lerp(-60, 40, ss(0, 4.6, u)), z: 1 + 0.06 * ss(0, 4.6, u), px: 960, py: 760 };
  lay(S, c, 0.15, () =>
    C.rings(S, 980, 640, [
      { r: 980, sq: 0.66, n: 20, seed: 91, c: '#5560a8', stars: 12 },
      { r: 1210, sq: 0.7, n: 18, seed: 92, c: '#3d4888', stars: 14 },
    ]),
  );
  const g = curve(960, 900 + 3000, 3000);
  lay(S, c, 0.45, () => {
    const r = rng(6);
    for (let i = 0; i < 22; i++) {
      const h = 150 + r() * 230;
      g.put(
        S,
        60 + i * 92,
        1,
        () =>
          D.tower(S, 0, 78, h, mix('#8a7cc0', '#6f72b8', r()), {
            seed: i + 2,
            frac: 0.34,
            cols: 4,
            rows: Math.round(h / 24),
          }),
        150,
      );
    }
  });
  lay(S, c, 0.75, () => {
    // the mall
    g.put(S, 1330, 1, () => {
      S.paper(rect(-330, -470, 660, 540, 14), '#f2cfa6', { sh: 22 });
      S.paper(rect(-350, -500, 700, 44, 10), '#d9705f', { sh: 12 });
      for (let j = 0; j < 3; j++)
        for (let i = 0; i < 5; i++)
          S.glow(rect(-292 + i * 122, -428 + j * 98, 96, 70, 6), (i + j) % 3 ? '#ffe2a0' : '#ffc778', 0.5);
      S.paper(P('M-120 60V-110Q-120 -170 0 -170Q120 -170 120 -110V60Z'), '#8c5768', { sh: 10 });
      S.glow(P('M-100 60V-104Q-100 -150 0 -150Q100 -150 100 -104V60Z'), '#ffd990', 0.6);
      S.at(226, -250, Math.sin(t * 1.4) * 0.03, 1, () => {
        S.paper(rect(-64, -96, 128, 192, 14), '#c9423f', { sh: 16 });
        text(S, '火锅', 0, 0, 74, '#fff2cf', { vert: 1, glow: 0.5 });
      });
    });
    g.put(S, 430, 1, () => {
      S.paper(rect(-8, -330, 16, 400), '#5d668f', { sh: 8 });
      S.paper(rect(-150, -420, 300, 96, 14), '#e9eef8', { sh: 14 });
      S.paper(rect(-150, -420, 74, 96, 14), '#d9503f', { sh: 0 });
      S.x.strokeStyle = '#fff';
      S.x.lineWidth = 7;
      S.x.beginPath();
      S.x.arc(-113, -372, 20, 0.6, TAU - 0.6);
      S.x.stroke();
      text(S, '人民广场', 38, -370, 46, '#2f3560');
    });
  });
  S.paper(g.path(0), '#5a5f9e', { sh: 18, dy: -6 });
  S.paper(g.path(-44), '#3f4585', { sh: 14, dy: -4 });
  const come = lin(0.5, 2.8, u);
  const hx = 1500 - come * 560;
  const wv = ss(2.3, 2.7, u);
  g.put(
    S,
    720,
    3.5,
    () => {
      M.person(S, {
        w: 'him',
        look: 0.8,
        eye: u > 2.6 ? 'wide' : blink(t) ? 'sleep' : 'open',
        mouth: u > 2.6 ? 'wavy' : 'flat',
        blush: ss(2.4, 3, u),
        hl: [-20, -29],
        hr: u < 1.6 ? [8, -46] : [lerp(8, 20, ss(1.6, 2, u)), lerp(-46, -30, ss(1.6, 2, u))],
        bob: u > 2.6 ? -Math.abs(Math.sin((u - 2.6) * 9)) * 3 * (1 - ss(2.6, 3.4, u)) : 0,
      });
      if (u > 2.5)
        S.at(8, -46, 0, back(2.5, 2.8, u) * (1 + 0.18 * pulse(t)), () => S.glow(heart(0, 0, 5), '#ff6f7f', 0.6));
    },
    30,
  );
  g.put(
    S,
    hx,
    3.5,
    () =>
      M.person(S, {
        w: 'her',
        look: -0.8,
        dir: -1,
        eye: 'smile',
        mouth: 'open',
        walk: come < 1 ? wk(t) * 1.6 : null,
        hr: [22, -26],
        hl: [lerp(-19, -25, wv), lerp(-26, -72 + Math.sin(u * 13) * 3, wv)],
      }),
    30,
  );
  S.paper(g.path(-150), '#262c60', { sh: 20, dy: -8 });
  // date tag
  S.at(200, 150, -0.05 + Math.sin(t) * 0.01, back(0.3, 0.9, u), () => {
    S.paper(rect(-130, -62, 260, 124, 12), '#fff6e6', { sh: 16 });
    S.paper(rect(-130, -62, 260, 36, 10), '#e5786c', { sh: 0 });
    text(S, '2023.2', 0, 20, 56, '#4a3040');
  });
};
// ---------- 俯拍火锅：一口像月亮的锅
X.pot = (S, t, u) => {
  sky(S, ['#a5624e', '#8a4c42', '#6c3a3a', '#4d2a32'], 960, 540, 1100);
  const z = lerp(1.12, 1, out(0, 1.2, u)) + u * 0.012;
  S.at(960, 500, u * 0.03, z, () => {
    S.paper(circ(0, 0, 640), '#c98a5c', { sh: 40 });
    for (let i = 1; i < 6; i++) {
      S.x.strokeStyle = 'rgba(90,40,30,.14)';
      S.x.lineWidth = 3;
      S.x.beginPath();
      S.x.arc(-60, 40, 120 + i * 96, 0, TAU);
      S.x.stroke();
    }
    const dish = (a, d, r, fn) =>
      S.at(
        Math.cos(a + u * 0.05) * d,
        Math.sin(a + u * 0.05) * d * 0.93,
        0,
        back(0.05 + ((a * 7) % 1) * 0.5, 0.5 + ((a * 7) % 1) * 0.5, u),
        () => {
          S.paper(circ(0, 0, r), '#fbf4e8', { sh: 16 });
          S.paper(circ(0, 0, r * 0.8), '#efe3d0', { sh: 0, rim: 0.1 });
          fn(r);
        },
      );
    dish(0.45, 430, 86, (r) => {
      for (let i = 0; i < 7; i++)
        S.at(Math.cos(i * 0.9) * r * 0.42, Math.sin(i * 0.9) * r * 0.42, i * 0.9, 1, () =>
          S.paper(ell(0, 0, r * 0.3, r * 0.17), '#e58a86', { sh: 4 }),
        );
    });
    dish(1.35, 420, 80, (r) => {
      for (let i = 0; i < 6; i++)
        S.at(Math.cos(i) * r * 0.38, Math.sin(i) * r * 0.38, i, 1, () =>
          S.paper(smooth(blobPts(0, 0, r * 0.3, 7, 14, i + 3)), ['#8cc07c', '#6fae6c'][i % 2], { sh: 4 }),
        );
    });
    dish(2.5, 440, 84, (r) => {
      for (let i = 0; i < 6; i++)
        S.paper(circ(Math.cos(i * 1.05) * r * 0.42, Math.sin(i * 1.05) * r * 0.42, r * 0.2), '#f6dba6', { sh: 4 });
    });
    dish(3.55, 430, 78, (r) => {
      for (let i = 0; i < 8; i++)
        S.at((i - 3.5) * r * 0.17, 0, 0.2, 1, () => S.paper(rect(-4, -r * 0.5, 9, r, 4), '#fff0d2', { sh: 3 }));
    });
    dish(4.6, 425, 82, (r) => {
      for (let i = 0; i < 5; i++)
        S.at(Math.cos(i * 1.25) * r * 0.36, Math.sin(i * 1.25) * r * 0.36, i, 1, () => {
          S.paper(circ(0, 0, r * 0.24), '#c97b4a', { sh: 4 });
          S.paper(circ(0, 0, r * 0.1), '#f6dba6', { sh: 0 });
        });
    });
    dish(5.6, 436, 74, (r) => S.paper(smooth(blobPts(0, 0, r * 0.55, 5, 20, 8)), '#8d3b2f', { sh: 4 }));
    // pot = moon
    S.halo(0, 0, 470, '255,220,150', 0.55);
    S.paper(circ(0, 0, 282), '#8f99b8', { sh: 30 });
    S.paper(circ(0, 0, 262), '#5a5470', { sh: 0 });
    S.glow(circ(0, 0, 250), '#ffe7ab', 0.5);
    S.at(0, 0, -0.5, 1, () => {
      S.x.fillStyle = '#e0563e';
      const p = P('M0 -250A250 250 0 0 1 0 250A300 300 0 0 0 0 -250Z');
      S.x.fill(p);
      S.x.strokeStyle = '#8f99b8';
      S.x.lineWidth = 11;
      S.x.beginPath();
      S.x.arc(-250 + 18, 0, 352, -0.79, 0.79);
      S.x.stroke();
    });
    const r = rng(8);
    for (let i = 0; i < 22; i++) {
      const a = r() * TAU + u * (0.2 + r() * 0.2),
        d = 50 + r() * 180,
        R = 9 + r() * 17;
      const px = Math.cos(a) * d,
        py = Math.sin(a) * d;
      S.paper(
        circ(px, py, R * (0.86 + 0.14 * Math.sin(u * 4 + i))),
        i % 4 == 0 ? '#8cc07c' : i % 4 == 1 ? '#fff4d8' : i % 4 == 2 ? '#f5a26a' : 'rgba(255,255,255,.45)',
        { sh: 4, sa: 0.25 },
      );
    }
    // chopsticks
    const ch = (x, y, a, c) =>
      S.at(x, y, a, 1, () => {
        for (const d of [-9, 9]) S.paper(P(`M-4 ${0}L-7 -520H7L4 0Z`), c, { sh: 10, dx: 6 });
      });
    S.at(0, 0, 0, 1, () => {
      const d1 = Math.sin(u * 2.6) * 26;
      S.at(-90, 70 + d1, -2.45, 1, () => {
        for (const q of [-0.03, 0.03])
          S.at(0, 0, q, 1, () => S.paper(P('M-4 0L-8 -760H8L4 0Z'), '#3d4a80', { sh: 12, dy: 14 }));
      });
      S.at(110, -40 - d1, 0.95, 1, () => {
        for (const q of [-0.03, 0.03])
          S.at(0, 0, q, 1, () => S.paper(P('M-4 0L-8 -760H8L4 0Z'), '#e6c088', { sh: 12, dy: 14 }));
      });
    });
    // steam
    for (let i = 0; i < 9; i++) {
      const k = (u * 0.32 + i / 9) % 1;
      puff(
        S,
        Math.sin(i * 2.4 + u) * 150 + k * 50,
        Math.cos(i * 3.1) * 120 - k * 230,
        70 + k * 130,
        0.34 * Math.sin(k * Math.PI),
      );
    }
  });
};
// ---------- 桌边：他慌张，她好奇，笑得像太阳
X.table = (S, t, u) => {
  const sun = ss(6.9, 7.7, u);
  sky(
    S,
    [mix('#f4b183', '#ffd98c', sun), mix('#c9786a', '#f7a96f', sun), '#8f4f5c', '#5a3550', '#3a2745'],
    lerp(960, 1290, sun),
    470,
    1150,
  );
  const c = {
    x: lerp(0, 50, ss(4.4, 5.2, u)),
    y: 0,
    z: 1 + 0.05 * ss(0, 4.4, u) + 0.1 * ss(4.4, 9, u),
    px: lerp(760, 1240, ss(4.2, 5, u)),
    py: 560,
  };
  lay(S, c, 0.5, () => {
    for (let i = 0; i < 7; i++) {
      const x = 120 + i * 280;
      S.x.strokeStyle = 'rgba(255,235,200,.3)';
      S.x.lineWidth = 3;
      S.x.beginPath();
      S.x.moveTo(x, -40);
      S.x.lineTo(x, 120 + (i % 2) * 50);
      S.x.stroke();
      S.at(x, 150 + (i % 2) * 50, Math.sin(t + i) * 0.03, 1, () => {
        S.paper(P('M-56 0Q-50 -52 0 -56Q50 -52 56 0Q0 14 -56 0Z'), '#d9564a', { sh: 12 });
        S.glow(ell(0, 3, 44, 8), '#ffe2a0', 1);
        S.halo(0, 20, 150, '255,200,120', 0.5);
      });
    }
    if (sun > 0) {
      S.at(1310, 470, t * 0.25, sun, () => {
        for (let i = 0; i < 16; i++)
          S.at(0, 0, (i / 16) * TAU, 1 + 0.1 * pulse(t) * (i % 2 ? 1 : -0.3), () =>
            S.paper(
              P(i % 2 ? 'M-34 -250L0 -400L34 -250Z' : 'M-26 -250L0 -340L26 -250Z'),
              i % 2 ? '#ffc85c' : '#ffb04a',
              { sh: 12, sa: 0.3 },
            ),
          );
        S.glow(circ(0, 0, 262), '#ffe08a', 0.35);
      });
    }
  });
  lay(S, c, 1, () => {
    const nerv = u < 4.6 ? 1 : 0.35;
    const talk = lin(2.4, 4.4, u);
    S.at(610, 1010, Math.sin(t * 22) * 0.006 * nerv, 5.2, () =>
      M.person(S, {
        w: 'him',
        look: 0.6,
        eye:
          u > 1.9 && u < 2.3 ? 'tight' : u > 2.3 && u < 4.6 ? 'worry' : u > 7 ? 'smile' : blink(t) ? 'sleep' : 'open',
        mouth: u < 2.4 ? 'flat' : u < 4.4 ? (Math.floor(u * 9) % 2 ? 'wavy' : 'o') : u > 6.5 ? 'smile' : 'wavy',
        blush: 1,
        hl: [-9, -42],
        hr: [9, -42],
      }),
    );
    if (u < 5) {
      const b = 1 + 0.45 * pulse(t, 0.35);
      S.at(716, 742, 0.05, b * back(0.2, 0.7, u) * (1 - ss(4.6, 5, u)), () => {
        S.halo(0, 0, 130, '255,110,120', 0.6);
        S.glow(heart(0, 0, 34), '#ff6577', 0.7);
      });
    }
    if (u < 5)
      for (let i = 0; i < 3; i++) {
        const k = (u * 1.1 + i / 3) % 1;
        S.alpha(1 - k, () => sweat(S, 470 - i * 16 + Math.sin(i) * 10, 520 + k * 90 - i * 26, 1.7));
      }
    const bb = back(2.3, 2.7, u) * (1 - ss(4.4, 4.7, u));
    bubble(S, 820, 360, 300, 150, -1, '#fffaf0', bb);
    if (bb > 0.5) {
      const n = rng(3);
      S.x.strokeStyle = '#8a6a78';
      S.x.lineWidth = 6;
      S.x.lineCap = 'round';
      S.x.beginPath();
      S.x.moveTo(720, 290);
      const N = Math.floor(talk * 60);
      for (let i = 0; i < N; i++) {
        const a = i * 0.55;
        S.x.lineTo(770 + Math.cos(a) * (20 + n() * 42) + i * 1.6, 286 + Math.sin(a) * (16 + n() * 30));
      }
      S.x.stroke();
    }
    S.at(1310, 1016, Math.sin(t * 2.2) * 0.012, 5.2, () =>
      M.person(S, {
        w: 'her',
        look: lerp(-0.5, -0.15, sun),
        eye: sun > 0.4 ? 'smile' : u > 4.6 ? 'open' : 'open',
        mouth: sun > 0.4 ? 'open' : u > 4.6 ? (Math.floor(u * 7) % 2 ? 'o' : 'smile') : 'smile',
        blush: sun,
        tilt: u > 4.6 ? Math.sin(u * 2.4) * 0.07 : 0,
        hl: [-9, -38],
        hr: u > 4.6 && sun < 0.5 ? [8, -56] : [9, -38],
      }),
    );
    const q = [
      [4.7, 1090, 300, 96],
      [5.2, 1530, 250, 120],
      [5.75, 1190, 190, 84],
      [6.2, 1620, 420, 104],
    ];
    q.forEach(([a, x, y, s], i) => {
      const k = back(a, a + 0.35, u) * (1 - ss(7, 7.5, u));
      if (k > 0)
        S.at(x, y + Math.sin(t * 2 + i) * 8, i % 2 ? 0.12 : -0.1, k, () => {
          S.paper(circ(0, 0, s * 0.72), ['#fffaf0', '#ffe3a4', '#f7c1c4', '#cfe3f5'][i], { sh: 14, sa: 0.35 });
          text(S, '?', 0, 4, s, '#6a4058');
        });
    });
  });
  // table front + pot
  lay(S, c, 1.12, () => {
    S.paper(P('M-300 1200V842Q960 800 2300 842V1200Z'), '#a7654b', { sh: 26, dy: -10 });
    S.paper(P('M-300 1200V872Q960 832 2300 872V1200Z'), '#c07c58', { sh: 0 });
    S.at(960, 888, 0, 1, () => {
      S.halo(0, -70, 240, '255,220,160', 0.5);
      S.paper(P('M-190 -92Q-180 40 -110 46H110Q180 40 190 -92Z'), '#8a93b4', { sh: 16 });
      S.glow(ell(0, -92, 190, 30), '#ffdc97', 0.5);
      S.paper(ell(58, -90, 120, 20), '#e2604a', { sh: 0, rim: 0.2 });
      S.paper(rect(-226, -78, 40, 18, 8), '#6d7699', { sh: 4 });
      S.paper(rect(186, -78, 40, 18, 8), '#6d7699', { sh: 4 });
      for (let i = 0; i < 6; i++) {
        const k = (u * 0.4 + i / 6) % 1;
        puff(S, (i - 2.5) * 52 + Math.sin(u * 2 + i) * 18, -110 - k * 250, 46 + k * 80, 0.42 * Math.sin(k * Math.PI));
      }
    });
    for (const [x, c1] of [
      [600, '#fff4df'],
      [1330, '#fff4df'],
    ])
      S.at(x, 924, 0, 1, () => {
        S.paper(P('M-56 -34Q-48 24 0 26Q48 24 56 -34Z'), c1, { sh: 10 });
        S.paper(ell(0, -34, 56, 11), '#c9705a', { sh: 0 });
      });
  });
};
// ---------- 外滩
const Bd = [
  [205, 56, 120],
  [265, 52, 170],
  [330, 60, 150],
  [395, 48, 200],
  [455, 64, 170, 'step'],
  [520, 50, 240],
  [690, 56, 210],
  [745, 46, 265, 'slant'],
  [805, 60, 225],
  [870, 52, 290, 'step'],
  [935, 58, 240],
  [1000, 48, 310, 'spire'],
  [1060, 60, 255],
  [1330, 54, 250],
  [1395, 60, 215],
  [1455, 48, 280, 'slant'],
  [1515, 62, 205],
  [1580, 52, 240, 'step'],
  [1645, 58, 175],
  [1705, 48, 150],
  [1770, 56, 190],
  [1830, 48, 150],
];
const BB = beat(75); // first tower lights
const onAt = (px) => BB + (Math.floor(cl((px - 200) / 1650) * 10) * BEAT) / 2,
  lit = (px, t) => cl((t - onAt(px)) / 0.16),
  pop = (px, t) => {
    const u = t - onAt(px);
    return u > 0 && u < 0.5 ? Math.sin((u / 0.5) * Math.PI) * 0.035 * (1 - u) : 0;
  };
X.bund = (S, t) => {
  const T0 = 36.4,
    T1 = 50.5;
  const glow = ss(BB, 45.8, t);
  const c = {
    x: lerp(-330, 40, ss(T0 - 1, T1, t)),
    z: 1 + 0.05 * ss(T0, 45.4, t) + 0.42 * ss(45.9, 50.4, t),
    px: 800,
    py: 790,
  };
  sky(S, ['#ffb98d', '#d9789a', '#7b5fb4', '#3a4a9c', '#23306f'], 1010, 760, 1050);
  S.halo(1010 - c.x * 0.1, 720, 760, '255,170,130', lerp(0.38, 0.62, glow));
  lay(S, c, 0.1, () => C.moon(S, 560, 215, 66, phase(t) + 0.04, -0.5, { h: 6, a: 0.55 }));
  [
    [900, 0.62, 22, 3, '#33408c', 50, 0.16],
    [1090, 0.66, 20, 14, '#212b68', 60, 0.24],
    [1290, 0.7, 17, 25, '#141a45', 30, 0.34],
  ].forEach(([r, sq, n, seed, co, st, d]) =>
    lay(S, c, d, () => C.rings(S, 1010, 560, [{ r, sq, n, seed, c: co, stars: st }])),
  );
  const g = curve(1000, 735 + 2600, 2600);
  lay(S, c, 0.42, () => {
    const r = rng(12);
    for (let i = 0; i < 44; i++) {
      const px = 20 + i * 48 + r() * 20;
      const h = 70 + r() * 120;
      g.put(S, px, 1, () => S.paper(rect(-26, -h, 52, h + 30), '#6a62ae', { sh: 5, sa: 0.25, rim: 0.25 }));
    }
  });
  lay(S, c, 0.5, () => {
    const st = (px, fn) =>
      g.put(S, px, 1, () => {
        for (const k of [S.x, S.gx]) k.scale(1 - pop(px, t) * 0.5, 1 + pop(px, t));
        fn(lit(px, t));
      });
    Bd.forEach(([px, w, h, top], i) =>
      st(px, (l) =>
        D.tower(S, 0, w, h, mix('#2a3170', ['#3f4898', '#48509f', '#3a428a'][i % 3], l), {
          top: top || 'flat',
          seed: i + 2,
          frac: 0.62 * l,
          on: 1,
        }),
      ),
    );
    st(600, (l) => D.pearl(S, 0, 430, mix('#333b80', '#5b62b4', l), l > 0.5));
    st(1130, (l) => D.twist(S, 0, 470, mix('#2d3476', '#4a539f', l), l > 0.5));
    st(1218, (l) => D.opener(S, 0, 390, mix('#2a3170', '#3b438c', l), l));
    st(1284, (l) => D.pagoda(S, 0, 335, mix('#2d3474', '#4a4f98', l), l > 0.5));
    const r = rng(7);
    for (let i = 0; i < 36; i++)
      g.put(S, 60 + i * 56, 1, () =>
        S.paper(smooth(blobPts(0, 4, 26 + r() * 14, 5, 14, i + 5)), '#2a3470', { sh: 5, sa: 0.3 }),
      );
  });
  const refl = (x, w, y0, n, col, a, sd) => {
    if (a <= 0.01) return;
    const r = rng(sd);
    for (let i = 0; i < n; i++) {
      const y = y0 + i * 11,
        ww = w * (1 - (0.5 * i) / n) * (0.55 + 0.5 * r() + 0.25 * Math.sin(t * 2.6 + i * 1.7 + sd));
      S.alpha(a * 1.6, () => S.glow(rect(x - ww / 2 + Math.sin(t * 1.7 + i) * 4, y, ww, 3.2, 1.6), col, 1 - i / n));
    }
  };
  lay(S, c, 0.55, () => {
    S.paper(wave(1000, 738, 3, 42, t * 0.8), '#35418e', { sh: 10, dy: -3 });
    refl(600, 60, 752, 9, '#ff9cb4', 0.5 * lit(600, t), 1);
    refl(1130, 54, 752, 9, '#ffd27a', 0.5 * lit(1130, t), 2);
    refl(1218, 36, 755, 7, '#ffd27a', 0.45 * lit(1218, t), 3);
    refl(870, 60, 755, 6, '#ffcf83', 0.35 * lit(870, t), 4);
    refl(420, 70, 757, 6, '#ffcf83', 0.35 * lit(420, t), 5);
    refl(1580, 70, 762, 5, '#ffcf83', 0.35 * lit(1580, t), 6);
  });
  lay(S, c, 0.62, () => {
    S.paper(wave(1000, 782, 4, 50, 1.5 - t * 0.9), '#2c3780', { sh: 10, dy: -3 });
    refl(604, 44, 794, 5, '#ff9cb4', 0.4 * lit(600, t), 7);
    refl(1134, 40, 794, 5, '#ffd27a', 0.4 * lit(1130, t), 8);
  });
  lay(S, c, 0.7, () => {
    S.at(1640 - (t - 38) * 26, 818 + Math.sin(t * 1.9) * 3, Math.sin(t * 1.4) * 0.014, 1, () => {
      S.paper(P('M-80 -20H78L60 8H-64Z'), '#59345e', { sh: 7 });
      S.paper(rect(-54, -42, 100, 23, 3), '#f0dcc8', { sh: 4 });
      S.paper(rect(-36, -58, 60, 17, 3), '#e3c5b4', { sh: 4 });
      for (let i = 0; i < 7; i++) S.glow(rect(-48 + i * 13.4, -36, 8, 10, 2), D.WARM, 0.9);
      for (let i = 0; i < 4; i++) S.glow(rect(-30 + i * 13.4, -53, 8, 8, 2), D.WARM, 0.9);
    });
    S.paper(wave(1000, 822, 5, 58, 3 + t), '#232d6e', { sh: 10, dy: -3 });
  });
  const q = curve(760, 886 + 2300, 2300);
  lay(S, c, 1, () => {
    S.paper(q.path(), '#1c2150', { sh: 22, dy: -6 });
    for (let i = 0; i < 44; i++)
      q.put(S, -620 + i * 70, 1, () => S.paper(rect(-4, -52, 8, 56, 3), '#39407f', { sh: 3 }));
    const p = new Path2D();
    p.arc(760, 3186, 2350, -Math.PI / 2 - 0.7, -Math.PI / 2 + 0.7);
    p.arc(760, 3186, 2342, -Math.PI / 2 + 0.7, -Math.PI / 2 - 0.7, true);
    p.closePath();
    S.paper(p, '#4a529a', { sh: 4 });
    for (const px of [-420, 130, 1210, 1760]) q.put(S, px, 1, () => lampPost(S));
    S.paper(q.path(-36), '#151a42', { sh: 12, dy: -4 });
    const stop = beat(72);
    const w = 1 - ss(stop - 0.4, stop + 0.1, t);
    const s0 = lerp(-820, 0, 1 - Math.pow(1 - lin(35.4, stop, t), 1.15));
    const nr = ss(46.4, 48, t);
    const pt = ss(42.3, 42.8, t) * (1 - ss(46.6, 47.4, t));
    const bl = (a) => Math.abs(t - a) < 0.07;
    q.put(
      S,
      766 + s0,
      1,
      () =>
        pair(S, t, {
          s: 2.85,
          g: 46 - nr * 4,
          walk: w > 0.02 ? wk(t) : null,
          amp: w,
          him: {
            look: t < 45.6 ? lerp(0.8, 0.35, ss(41.2, 41.8, t)) : lerp(0.35, 0.98, ss(45.6, 46.3, t)),
            eye: bl(42.2) || bl(46.9) ? 'sleep' : t > 48.8 ? 'smile' : t > 43 && t < 45 ? 'wide' : 'open',
            mouth: t > 43 && t < 45.5 ? 'open' : 'smile',
            blush: nr,
          },
          her: {
            look: lerp(0.55, -0.45, ss(47.6, 48.3, t)),
            eye: t < 42.5 && !bl(39.6) ? 'open' : 'smile',
            mouth: t > 42.6 && t < 46.5 ? 'open' : 'smile',
            hr: [lerp(19, 25, pt), lerp(-28, -70 + Math.sin(t * 9) * 2, pt)],
            tilt: -ss(48.7, 49.6, t) * 0.09,
          },
        }),
      14,
    );
  });
  lay(S, c, 1.18, () => S.paper(q.path(-124), '#0c1030', { sh: 16, dy: -6 }));
};
// ---------- 他的镜片里：先是一城灯火，然后只剩她
X.lens = (S, t, u, d) => {
  const sw = ss(1.5, 2.6, u);
  sky(S, ['#e58f9c', '#8f68b8', '#4a4a9c', '#262f70'], 1250, 640, 1250);
  const c = { x: u * 8, z: 1 + u * 0.018 };
  lay(S, c, 0.4, () => bokeh(S, 5, 34, [-60, 120, 2050, 640], ['#ffd27a', '#ff9cb4', '#8fb0ff', '#ffe9b8'], 0.42, t));
  const city = (gx, gy, w, h) => {
    S.x.fillStyle = '#1b2158';
    S.x.fillRect(gx - w, gy - h, 2 * w, 2 * h);
    for (let i = 0; i < 9; i++) {
      const bw = w * 0.2,
        bx = gx - w + i * w * 0.23,
        bh = h * (0.7 + (0.7 * ((i * 37) % 10)) / 10);
      S.x.fillStyle = '#38428f';
      S.x.fillRect(bx, gy + h - bh, bw, bh);
      for (let j = 0; j < 4; j++)
        for (let k = 0; k < 2; k++)
          if ((i + j * 3 + k) % 3)
            S.glow(
              rect(bx + bw * (0.2 + 0.4 * k), gy + h - bh + h * 0.12 + j * h * 0.2, bw * 0.22, h * 0.09),
              '#ffd27a',
              0.5,
            );
    }
  };
  const refl = (gx, gy, w, h, s) => {
    S.alpha(0.62 * (1 - sw) * ss(0.1, 0.6, u), () => city(gx, gy, w, h));
    if (sw > 0)
      S.alpha(sw * lerp(0.95, 0.72, ss(3, 3.8, u)), () => {
        S.x.fillStyle = `rgba(30,34,92,${lerp(0.5, 0.06, ss(2.8, 3.6, u))})`;
        S.x.fillRect(gx - w, gy - h, 2 * w, 2 * h);
        S.at(gx, gy + h * 0.1, -0.4, sw, () => {
          S.halo(0, 0, h * 2.2, '255,230,160', 0.6);
          S.glow(crescent(h * 0.62, phase(t) + 0.12), '#ffe9ae', 1);
        });
      });
  };
  lay(S, c, 1, () =>
    M.bust(S, 800, 520, 17.5, {
      w: 'him',
      look: 0.5,
      eye: u > 3.2 ? 'smile' : blink(t, 1.3) ? 'sleep' : 'open',
      mouth: 'smile',
      blush: 0.3 + sw,
      tilt: ss(1.4, 2.8, u) * 0.05,
      lens: u < 3.25 || 1 ? refl : null,
    }),
  );
  lay(S, c, 1.3, () => {
    S.k = 6;
    S.at(1720, 1540, -0.05, 11.5, () => M.person(S, { w: 'her', look: -0.6, back: 1, tilt: -0.06 }));
    S.k = 1;
  });
};
// ---------- 日历：每个周末
X.cal = (S, t, u) => {
  sky(S, ['#ffe3b8', '#fbc79c', '#ea9f95', '#b27fa8'], 960, 500, 1200);
  const c = { x: u * 14, z: 1 + u * 0.015 };
  lay(S, c, 0.3, () => clouds(S, 240, 3, 5, '#ffe9cf', t, 8, 1.5, { sa: 0.14 }));
  lay(S, c, 1, () =>
    S.at(960, 520, -0.02 + Math.sin(t * 0.8) * 0.006, 1, () => {
      S.paper(rect(-470, -360, 940, 720, 26), '#e9d2b4', { sh: 30, sa: 0.4 });
      S.paper(rect(-456, -374, 940, 720, 26), '#fffaf0', { sh: 14, sa: 0.3 });
      S.paper(rect(-456, -374, 940, 128, 26), '#e5786c', { sh: 4 });
      const mi = Math.min(2, Math.floor(u / 1.42));
      text(S, ['二月', '三月', '四月'][mi], 14, -308, 72, '#fff6e2');
      for (let i = -3; i <= 3; i++) {
        S.paper(rect(14 + i * 128 - 8, -404, 16, 64, 8), '#8f6a72', { sh: 6 });
      }
      '一二三四五六日'.split('').forEach((w, i) => text(S, w, -370 + i * 128, -212, 36, i > 4 ? '#d9503f' : '#8f7a80'));
      for (let j = 0; j < 5; j++)
        for (let i = 0; i < 7; i++) {
          const x = -370 + i * 128,
            y = -140 + j * 98;
          text(S, String(((j * 7 + i + 1 - mi * 2 + 30) % 31) + 1), x, y, 34, i > 4 ? '#d9503f' : '#a39298');
          if (i > 4) {
            const n = j * 2 + (i - 5);
            const a = beat(98) + (n + 0) * BEAT * 0.5 - 0.1;
            const k = back(a, a + 0.28, t);
            if (k > 0)
              S.at(x, y, n % 2 ? 0.1 : -0.12, k, () => {
                S.paper(circ(0, 0, 44), ['#ffd873', '#f7b3bb', '#a9d6ec', '#b9dcae', '#f6c08c'][n % 5], {
                  sh: 8,
                  sa: 0.3,
                });
                const ic = n % 5;
                if (ic === 0) S.paper(star5(0, 1, 24), '#fff6e2', { sh: 3 });
                else if (ic === 1) S.paper(heart(0, 0, 19), '#e5566c', { sh: 3 });
                else if (ic === 2) {
                  S.paper(P('M-20 14V-14L20 -22V8'), '#4a6fb8', { sh: 2 });
                  S.paper(ell(-24, 16, 10, 8), '#4a6fb8', { sh: 2 });
                  S.paper(ell(16, 9, 10, 8), '#4a6fb8', { sh: 2 });
                } else if (ic === 3)
                  (D.flower(S, 0, 1, '#fff', '#f2b14c'),
                    S.paper(smooth(blobPts(0, 0, 20, 5, 10, 4)), '#5f9f68', { sh: 3 }));
                else S.paper(P('M-22 8H20Q26 -10 6 -12L-2 -22H-8L-6 -10H-22Z'), '#a35a48', { sh: 3 });
              });
          }
        }
      const fl = (u % 1.42) / 1.42;
      if (u < 2.84 && fl > 0.82) {
        const f = (fl - 0.82) / 0.18;
        S.paper(P(`M-456 -240H484V${346 - f * 560}Q14 ${420 - f * 520} -456 ${346 - f * 560}Z`), '#fffdf6', { sh: 20 });
      }
    }),
  );
  lay(S, c, 1.2, () => {
    S.at(330, 1010, 0, 4.3, () =>
      M.person(S, {
        w: 'him',
        look: 0.8,
        lookY: -0.8,
        eye: blink(t) ? 'sleep' : 'open',
        mouth: 'open',
        hr: [25, -70 + pulse(t) * 5],
        bob: -pulse(t) * 3,
      }),
    );
    S.at(1600, 1010, 0, 4.3, () =>
      M.person(S, {
        w: 'her',
        look: -0.8,
        lookY: -0.6,
        eye: 'smile',
        mouth: 'open',
        hl: [-23, -68 + pulse(t) * 5],
        bob: -pulse(t) * 2.4,
      }),
    );
  });
};
// ---------- 博物馆 / 音乐会 / 公园
X.tri = (S, t, u, d) => {
  const Tm = [59.18, 60.52, 61.32];
  sky(S, ['#6a5a9c', '#4c4585', '#352f68', '#221f4c'], 960, 540, 1200);
  const v = (k, x, w, col, fn) => {
    const a = out(Tm[k] - 0.12, Tm[k] + 0.42, t);
    if (a <= 0) return;
    const H = lerp(0, 430, a),
      p = new Path2D();
    p.moveTo(x - w / 2, 960);
    p.lineTo(x - w / 2, 960 - H * 1.2);
    p.arc(x, 960 - H * 1.2, w / 2, Math.PI, 0);
    p.lineTo(x + w / 2, 960);
    p.closePath();
    const e = new Path2D();
    const W = w + 44;
    e.moveTo(x - W / 2, 986);
    e.lineTo(x - W / 2, 960 - H * 1.2);
    e.arc(x, 960 - H * 1.2, W / 2, Math.PI, 0);
    e.lineTo(x + W / 2, 986);
    e.closePath();
    S.paper(e, '#8d74b8', { sh: 28 });
    S.clip(p, () => {
      S.x.fillStyle = col[0];
      S.x.fillRect(x - w, 0, 2 * w, 1000);
      S.halo(x, 520, 430, col[1], 0.8);
      S.at(x, 960, 0, 1, fn);
    });
    S.x.save();
    S.x.clip(p);
    S.x.shadowColor = 'rgba(10,8,40,.7)';
    S.x.shadowBlur = 30;
    S.x.strokeStyle = '#5e4b8c';
    S.x.lineWidth = 10;
    S.x.stroke(p);
    S.x.restore();
  };
  S.at(960, 560, 0, 1 + u * 0.012, () =>
    S.at(-960, -560, 0, 1, () => {
      v(0, 350, 480, ['#caa27c', '255,226,170'], () => {
        S.paper(rect(-300, -150, 600, 200), '#a87a5c', { sh: 10 });
        S.at(30, -150, 0, 1, () => {
          // long-neck skeleton
          const b = '#fff4e0';
          S.x.strokeStyle = 'rgba(60,30,30,.35)';
          S.paper(
            M.limb(
              [
                [-130, -90],
                [-40, -190],
                [70, -120],
              ],
              9,
              9,
            ),
            b,
            { sh: 8 },
          );
          S.paper(
            M.limb(
              [
                [-126, -92],
                [-190, -240],
                [-90, -392],
              ],
              9,
              6,
            ),
            b,
            { sh: 8 },
          );
          S.paper(P('M-104 -410Q-60 -430 -30 -398L-34 -380L-100 -378Z'), b, { sh: 8 });
          S.x.fillStyle = '#6a4a4a';
          S.x.beginPath();
          S.x.arc(-74, -398, 5, 0, TAU);
          S.x.fill();
          S.paper(
            M.limb(
              [
                [66, -122],
                [150, -90],
                [200, -150],
              ],
              8,
              2,
            ),
            b,
            { sh: 6 },
          );
          for (let i = 0; i < 6; i++)
            S.paper(
              M.limb(
                [
                  [-100 + i * 28, -116 - Math.sin(i * 0.6) * 20],
                  [-116 + i * 28, -70],
                  [-96 + i * 28, -48],
                ],
                4,
                3,
              ),
              b,
              { sh: 4 },
            );
          for (const x of [-116, -84, 40, 70])
            S.paper(
              M.limb(
                [
                  [x, -80],
                  [x + (x < 0 ? -10 : 12), -40],
                  [x, 0],
                ],
                7,
                6,
              ),
              b,
              { sh: 5 },
            );
        });
        S.at(-60, -16, 0, 1, () => pair(S, t, { s: 1.75, g: 44, him: { back: 1 }, her: { back: 1 } }));
      });
      v(1, 960, 520, ['#4a2338', '255,170,130'], () => {
        for (const s of [-1, 1])
          for (let i = 0; i < 4; i++)
            S.paper(
              P(`M${s * (270 - i * 30)} -900Q${s * (230 - i * 36)} -480 ${s * (290 - i * 20)} 20H${s * 320}V-900Z`),
              ['#a43446', '#b8404f', '#8f2c40', '#a43446'][i],
              { sh: 14 },
            );
        S.paper(rect(-300, -140, 600, 200), '#6d3a34', { sh: 12 });
        S.at(20, -140, 0, 1, () => {
          S.paper(P('M-150 -84C-150 -150 -60 -168 0 -140C40 -122 96 -130 96 -92V-78H-150Z'), '#241c30', { sh: 14 });
          S.paper(P('M-150 -84L60 -260L96 -92Z'), '#2f2540', { sh: 12 });
          S.paper(rect(-150, -84, 246, 22), '#1b1526', { sh: 5 });
          for (let i = 0; i < 12; i++) S.paper(rect(98 - 14 - i * 0, -80, 0, 0), '#fff', { sh: 0 });
          S.paper(rect(70, -86, 44, 10), '#fffaf0', { sh: 3 });
          for (const x of [-128, 40, 82]) S.paper(rect(x, -62, 10, 62), '#1b1526', { sh: 4 });
          S.at(168, 4, 0, 1.7, () =>
            M.person(S, {
              w: 'him',
              fit: 'suit',
              noglass: 1,
              hair: '#6a4a3a',
              look: -0.8,
              eye: 'sleep',
              pose: 'sit',
              hl: [-22, -42 + Math.sin(t * 9) * 3],
              hr: [-16, -40 + Math.cos(t * 9) * 3],
            }),
          );
        });
        for (let i = 0; i < 7; i++) {
          const k = (t * 0.5 + i / 7) % 1;
          S.alpha(Math.sin(k * Math.PI), () =>
            S.at(-40 + Math.sin(i * 2 + t) * 120 + k * 40, -330 - k * 330, Math.sin(t * 3 + i) * 0.3, 1.2, () => {
              S.glow(ell(-6, 0, 9, 7, -0.3), '#ffe3a4', 0.8);
              S.x.strokeStyle = '#ffe3a4';
              S.x.lineWidth = 4;
              S.x.beginPath();
              S.x.moveTo(2, 0);
              S.x.lineTo(2, -34);
              S.x.quadraticCurveTo(18, -30, 16, -14);
              S.x.stroke();
            }),
          );
        }
        S.at(-30, 24, 0, 1, () => pair(S, t, { s: 1.75, g: 44, him: { back: 1 }, her: { back: 1, tilt: -0.1 } }));
      });
      v(2, 1570, 480, ['#a5dced', '255,250,210'], () => {
        S.glow(circ(110, -560, 46), '#fff3c0', 0.6);
        S.paper(ridge(-230, 60, 4, 90, -400, 400), '#8cc6a0', { sh: 10, sa: 0.25 });
        S.paper(ridge(-150, 46, 9, 80, -400, 400), '#6fb283', { sh: 10, sa: 0.25 });
        S.at(-150, -130, 0, 1, () =>
          D.cherry(S, 0, 310, 7, { trunk: '#6a4a4a', cols: ['#5fa377', '#7cbb84', '#97ce93', '#bfe3ae'] }),
        );
        S.paper(ridge(-70, 20, 12, 70, -400, 400), '#8fca8c', { sh: 12, sa: 0.3 });
        for (let i = 0; i < 15; i++) {
          const a = Tm[2] + 0.35 + i * 0.07;
          const k = back(a, a + 0.4, t);
          S.at(-230 + i * 34, -30 - ((i * 37) % 5) * 9, Math.sin(t * 2 + i) * 0.06, Math.max(0.01, k) * 1.5, () =>
            D.flower(S, 0, 26 + (i % 3) * 8, ['#fff1d8', '#f7b3bb', '#ffd873', '#d8c2f0'][i % 4], '#f2a14c'),
          );
        }
        S.at(54, -20, 0, 1, () =>
          pair(S, t, { s: 1.9, g: 44, him: { eye: 'smile' }, her: { eye: 'smile', mouth: 'open' } }),
        );
      });
    }),
  );
};
// ---------- 直男：多喝热水
X.warm = (S, t, u) => {
  sky(S, ['#ffe9c8', '#f9cfa8', '#e8a898', '#b9809c'], 960, 470, 1200);
  const c = { x: 0, z: 1 + 0.05 * ss(2.4, 4.6, u), px: 1200, py: 600 };
  lay(S, c, 0.4, () => {
    S.paper(rect(-200, 700, 2400, 500), '#d99e78', { sh: 12, dy: -4 });
    for (let i = 0; i < 3; i++)
      S.at(260 + i * 690, 330, 0, 1, () => {
        S.paper(rect(-120, -90, 240, 180, 10), '#fffaf0', { sh: 12, sa: 0.3 });
        S.paper(rect(-100, -70, 200, 140, 4), ['#a9d6ec', '#f7c1c4', '#cfe3bd'][i], { sh: 0 });
        S.clip(rect(-100, -70, 200, 140, 4), () =>
          S.paper(ridge(20, 40, i + 3, 60, -160, 160), ['#7fb3d8', '#e58c98', '#8cc07c'][i], { sh: 4 }),
        );
      });
  });
  lay(S, c, 1, () => {
    const give = back(2.1, 2.6, u),
      turn = ss(3.6, 4.0, u);
    S.at(620, 1000, 0, 5.0, () =>
      M.person(S, {
        w: 'him',
        look: u < 2 ? -0.1 : 0.8,
        lookY: u < 2 ? 0.9 : 0,
        eye: u < 2 ? (blink(t) ? 'sleep' : 'worry') : u > 4 ? 'smile' : 'open',
        mouth: u < 2 ? 'flat' : u > 3.8 ? 'smile' : 'open',
        brow: u < 2 ? -0.5 : 0,
        blush: 0.5 + turn * 0.5,
        hl: u < 2.05 ? [-11, -41] : [-20, -29],
        hr: u < 2.05 ? [11, -41] : [lerp(11, 27, give), lerp(-41, -46, give)],
      }),
    );
    if (u < 2.15)
      S.at(620, 810 + Math.sin(t * 3) * 3, -0.03, back(0.1, 0.5, u) * (1 - ss(1.95, 2.15, u)), () => {
        S.paper(P('M0 -88Q-70 -118 -150 -96V74Q-70 52 0 82Z'), '#5c86d8', { sh: 14 });
        S.paper(P('M0 -88Q70 -118 150 -96V74Q70 52 0 82Z'), '#6a93e2', { sh: 14 });
        text(S, '如何照顾', 76, -34, 30, '#fff6e2');
        text(S, '女孩子', 76, 8, 38, '#ffe39a');
      });
    else
      S.at(620 + give * 150, 770, 0, give, () => {
        S.halo(0, -30, 150, '255,240,210', 0.5);
        S.paper(P('M-46 -56H46V34Q46 54 26 54H-26Q-46 54 -46 34Z'), '#fffaf0', { sh: 14 });
        S.x.strokeStyle = '#fffaf0';
        S.x.lineWidth = 13;
        S.x.beginPath();
        S.x.arc(-50, -6, 23, 1.6, 4.7);
        S.x.stroke();
        S.paper(ell(0, -56, 46, 9), '#cfe3f5', { sh: 0 });
        S.paper(heart(0, 2, 15), '#e5786c', { sh: 2 });
        for (let i = 0; i < 3; i++) {
          const k = (u * 0.6 + i / 3) % 1;
          S.alpha(Math.sin(k * Math.PI) * 0.7, () => {
            S.x.strokeStyle = '#fff';
            S.x.lineWidth = 6;
            S.x.lineCap = 'round';
            S.x.beginPath();
            const y = -76 - k * 70,
              x = (i - 1) * 22;
            S.x.moveTo(x, y);
            S.x.quadraticCurveTo(x + 12, y - 16, x, y - 32);
            S.x.quadraticCurveTo(x - 12, y - 48, x, y - 62);
            S.x.stroke();
          });
        }
      });
    const say = back(2.4, 2.75, u);
    bubble(S, 800, 470, 330, 140, -1, '#fffaf0', say);
    if (say > 0.4) S.at(800, 398, 0, say, () => text(S, '多喝热水', 0, 0, 62, '#d9503f'));
    S.at(1270, 1004, turn * Math.sin(t * 10) * 0.01, 5.0, () =>
      M.person(S, {
        w: 'her',
        look: lerp(-0.5, -0.6, turn),
        eye: u < 1.0 ? 'half' : u < 3.6 ? (u > 2.7 ? 'half' : blink(t) ? 'sleep' : 'open') : 'smile',
        mouth: u < 2.7 ? 'sad' : u < 3.6 ? 'flat' : 'open',
        blush: 0.4 + turn * 0.6,
        hl: u < 3.6 ? [-8, -38] : [-6, -52],
        hr: u < 3.6 ? [8, -38] : [19, -27],
      }),
    );
    if (u < 2.3)
      S.at(1460, 520, 0.1, back(0.2, 0.6, u) * (1 - ss(2.1, 2.3, u)), () => {
        S.paper(smooth(blobPts(0, 0, 52, 9, 16, 5)), '#cfd6ee', { sh: 10, sa: 0.3 });
        text(S, '…', 0, -8, 60, '#5a5f8e');
      });
    if (u > 2.8 && u < 3.7)
      S.alpha(back(2.8, 3, u) * (1 - ss(3.5, 3.7, u)), () => {
        for (let i = 0; i < 3; i++)
          S.at(1440 + i * 38, 600 - i * 8, 0, 1, () => S.paper(circ(0, 0, 9), '#8f7a90', { sh: 3 }));
      });
    if (u > 3.8)
      for (let i = 0; i < 6; i++) {
        const k = lin(3.8 + i * 0.12, 5.2 + i * 0.12, u);
        if (k > 0 && k < 1)
          S.alpha(1 - k, () =>
            S.at(1270 + (i - 2.5) * 62, 560 - k * 230, ((i % 2) - 0.5) * 0.5, 0.9 + 0.3 * (i % 3), () =>
              S.glow(heart(0, 0, 18), '#f0687c', 0.4),
            ),
          );
      }
  });
};
// ---------- 走进心里
X.heart = (S, t, u, d) => {
  sky(S, ['#ffe3b0', '#f7a08c', '#c55c80', '#6b3a78', '#2f2358'], 960, 560, 1050);
  const zz = 1 + Math.pow(u / d, 2.6) * 3.6;
  S.at(960, 560, 0, zz, () =>
    S.at(-960, -560, 0, 1, () => {
      S.halo(960, 560, 420, '255,235,190', 0.9);
      const cols = ['#e8788c', '#cf5a7c', '#a8457a', '#7a3a78', '#4d2f6c'];
      for (let i = 0; i < 5; i++) {
        const s = 230 + i * 190;
        const p = new Path2D();
        p.rect(-1500, -1500, 4900, 4200);
        p.addPath(hp(960, 540 + i * 8, s * (1 + 0.012 * pulse(t) * (5 - i))));
        S.paper(p, cols[i], { sh: 40, sa: 0.55, rule: 'evenodd', rim: 0.4, rw: 3 });
      }
      // path of lamps, one step per beat
      const steps = [0, 1, 2, 3, 4, 5, 6, 7];
      const n = (t - 68.54) / BEAT;
      for (const i of steps) {
        const x = 560 + i * 56,
          y = 880 - i * 33,
          s = 1.1 - i * 0.075;
        const on = cl((n - i + 0.4) * 4);
        S.at(x, y, 0, s, () => {
          S.paper(ell(0, 0, 64, 17), mix('#5e3a6c', '#ffcf8c', on), { sh: 9 });
        });
        S.at(x - 10, y - 38 * s, 0, s, () => {
          S.paper(rect(-4, -46, 8, 46), '#6b456f', { sh: 4 });
          if (on > 0) S.halo(0, -58, 80, '255,214,140', 0.7 * on);
          const p = P('M-15 -46L-19 -76H19L15 -46Z');
          on > 0.3 ? S.glow(p, '#ffe09a', on) : S.paper(p, '#8a5f80', { sh: 4 });
        });
      }
      const i = cl(n, 0, 7.2);
      const x = 560 + i * 56,
        y = 880 - i * 33,
        s = (1.1 - i * 0.075) * 2.15;
      S.at(x, y - Math.abs(Math.sin(n * Math.PI)) * 8 * (n < 7.2 ? 1 : 0), 0, s, () =>
        M.person(S, {
          w: 'her',
          look: 0.7,
          dir: 1,
          eye: n > 6.6 ? 'smile' : 'open',
          mouth: n > 6.6 ? 'open' : 'smile',
          walk: n < 7.2 ? n * Math.PI : null,
        }),
      );
    }),
  );
  if (u > d - 0.55) {
    S.x.fillStyle = `rgba(255,240,205,${ss(d - 0.55, d, u)})`;
    S.x.fillRect(0, 0, 1920, 1080);
  }
};
function hp(x, y, s) {
  return P(
    `M${x} ${y + s * 0.92}C${x - s * 1.6} ${y - s * 0.05} ${x - s * 0.85} ${y - s * 1.15} ${x} ${y - s * 0.42}C${x + s * 0.85} ${y - s * 1.15} ${x + s * 1.6} ${y - s * 0.05} ${x} ${y + s * 0.92}Z`,
  );
}
X.hp = hp;
// ---------- 副歌大全景（四次复用，星球越来越满）
const G0 = { city: 1 };
X.pl1 = (S, t, u, d) => {
  const g = { city: 1, home: 0, sakura: 0 };
  const ang = -2.2 + u * 0.115;
  const mx = 700 + Math.cos(ang + 1.75) * 735,
    my = 556 + Math.sin(ang + 1.75) * 330 * 0.9 - 60;
  space(S, { pal: 'indigo', t, X: 700, z: lerp(1.35, 1, out(0, 1.6, u)) });
  S.x.save();
  S.x.strokeStyle = 'rgba(255,236,190,.34)';
  S.x.lineWidth = 2;
  S.x.setLineDash([2, 11]);
  S.x.lineCap = 'round';
  S.x.beginPath();
  S.x.ellipse(700, 496, 735, 297, 0, 0, TAU);
  S.x.stroke();
  S.x.restore();
  const mo = () => C.moon(S, mx, my, lerp(74, 82, pulse(t) * 0.15), phase(t), -0.5, { h: 4.6, a: 0.6 });
  const front = Math.sin(ang + 1.75) > 0;
  if (!front) mo();
  planet(S, {
    X: 700,
    Y: 556,
    s: lerp(1.5, 1, out(0, 1.6, u)),
    rot: -26 + u * 2.4,
    t,
    grow: g,
    heartGlow: ss(4.4, 6, u) * (0.8 + 0.2 * Math.sin(t * 3)),
    couple: (on) => {
      on(12, () =>
        S.at(0, 0, 0, 0.95, () =>
          pair(S, t, {
            s: 1,
            g: 46,
            him: { look: 0.6, lookY: -0.6, eye: 'open' },
            her: { hr: [23, -68], eye: 'smile' },
          }),
        ),
      );
    },
  });
  if (front) mo();
  drizzle(S, t, u, 4.3, d, mx, my, 700, 556);
};
// moonlight drifting into the hollow
function drizzle(S, t, u, u0, u1, mx, my, X0, Y0) {
  if (u < u0) return;
  for (let i = 0; i < 26; i++) {
    const k = ((u - u0) * 0.42 + i / 26) % 1;
    const age = u - u0 - 0;
    if (k > age * 0.42 + 0.001 && age < 2.4) continue;
    const e = k * k * (3 - 2 * k);
    const cx = (mx + X0) / 2 + Math.sin(i) * 40,
      cy = Math.min(my, Y0) - 170 + ((i * 37) % 60);
    const q = 1 - e;
    const x = q * q * mx + 2 * q * e * cx + e * e * X0,
      y = q * q * my + 2 * q * e * cy + e * e * Y0;
    S.alpha(Math.sin(k * Math.PI) * (1 - ss(u1 - 0.8, u1, u)), () =>
      S.glow(
        i % 3 ? circ(x + Math.sin(t * 3 + i) * 7, y + Math.cos(t * 2 + i) * 7, 2.2 + (i % 4)) : star4(x, y, 13),
        '#ffe6a6',
        1,
      ),
    );
  }
}
X.drizzle = drizzle;
// ---------- 副歌1：悬崖边，牵手，跳上纸飞机
X.jump1 = (S, t, u, d) => {
  sky(S, ['#ffcf9c', '#e696a8', '#8f73c4', '#4a56a8', '#2a3478'], 1300, 760, 1250);
  const J = t - beat(155);
  const fly = ss(0, 1.6, J + 0.0);
  const c = { x: lerp(-40, 120, ss(0, 6, u)) + fly * 200, y: -fly * 30, z: 1 + (0.04 * u) / 8, px: 960, py: 640 };
  lay(S, c, 0.12, () => {
    stars(S, 3, 40, t, { h: 420 });
    C.moon(S, 1500, 210, 64, phase(t), -0.5, { h: 5, a: 0.55 });
  });
  lay(S, c, 0.25, () => clouds(S, 560, 7, 6, '#a988c8', t, 6, 1.2));
  lay(S, c, 0.4, () => clouds(S, 760, 8, 7, '#c9a0c8', t, 10, 1.4));
  lay(S, c, 0.6, () => clouds(S, 940, 9, 8, '#eab7bd', t, 16, 1.6));
  lay(S, c, 1, () => {
    S.paper(P('M-400 1300V742Q120 722 640 752Q742 760 752 800Q700 850 716 930Q650 1010 690 1300Z'), '#4d5aa6', {
      sh: 26,
    });
    S.paper(P('M-400 770Q120 736 640 762Q742 766 752 800Q640 812 520 800Q200 806 -400 830Z'), '#7fb083', { sh: 8 });
    for (let i = 0; i < 9; i++)
      S.at(-40 + i * 74, 770 - ((i * 13) % 4) * 3, Math.sin(t * 2 + i) * 0.08, 1.5, () =>
        D.flower(S, 0, 18 + (i % 3) * 6, ['#fff1d8', '#f7b3bb', '#ffd873'][i % 3]),
      );
    const hold = t > 85.9;
    const run = lin(beat(152), beat(155), t);
    const px = lerp(430, 690, run);
    if (J < 0) {
      const tr = hold ? 0 : Math.sin(t * 34) * 0.9;
      if (!hold) {
        S.at(330 + tr, 768, 0, 3.4, () =>
          M.person(S, { w: 'him', look: 0.8, lookY: 0.8, eye: 'worry', mouth: 'wavy', hl: [-8, -46], hr: [8, -46] }),
        );
        for (let i = 0; i < 2; i++) {
          const k = (u * 1.4 + i / 2) % 1;
          S.alpha(1 - k, () => sweat(S, 268 - i * 18, 480 + k * 70, 1.3));
        }
        const inv = ss(2.2, 2.8, u);
        S.at(560, 772, 0, 3.4, () =>
          M.person(S, {
            w: 'her',
            look: lerp(0.7, -0.8, ss(1.6, 2, u)),
            eye: u < 1.6 ? 'star' : 'smile',
            mouth: 'open',
            hr: u < 1.6 ? [24, -74] : [19, -27],
            hl: [lerp(-18, -30, inv), lerp(-27, -40, inv)],
          }),
        );
      } else
        S.at(px, 770 - (run > 0 ? Math.abs(Math.sin(bi(t) * Math.PI * 2)) * 10 : 0), 0, 1, () =>
          pair(S, t, {
            s: 3.4,
            g: 46,
            walk: run > 0 ? bi(t) * Math.PI * 2 : null,
            dir: 1,
            him: { look: 0.7, eye: run > 0 ? 'tight' : 'wide', mouth: run > 0 ? 'big' : 'smile' },
            her: { look: run > 0 ? 0.7 : -0.5, eye: 'smile', mouth: 'open' },
          }),
        );
    }
  });
  if (J >= 0) {
    const k = cl(J / 1.12);
    const x = lerp(690, 1192, k),
      y = lerp(770, 838, k) - Math.sin(k * Math.PI) * 300;
    if (k < 1)
      S.at(x, y, 0.1 * Math.sin(k * Math.PI), 1, () =>
        pair(S, t, {
          s: lerp(3.3, 2.35, ss(0.35, 1, k)),
          g: 50,
          handY: -50,
          him: { look: 0.7, eye: 'tight', mouth: 'big', hl: [-24, -76] },
          her: { look: 0.5, eye: 'smile', mouth: 'open', hr: [23, -72] },
          walk: 1.2,
        }),
      );
  }
  const pa = ss(-0.9, 1.1, J);
  if (J > -0.9)
    vehicleP(
      S,
      t,
      lerp(300, 1190, pa) + (J > 1.1 ? (J - 1.1) * 70 : 0),
      lerp(1180, 850, Math.sin((Math.min(1, pa) * Math.PI) / 2)) - (J > 1.1 ? (J - 1.1) * 150 : 0),
      J >= 1.12,
      1.02,
    );
};
function vehicleP(S, t, x, y, ppl, s) {
  if (ppl) vehicle(S, t, 'plane', { x, y, s, rot: -0.1 });
  else
    S.at(x, y, -0.12, s, () => {
      S.paper(P('M-330 -40L300 -14L-150 40Z'), '#c9d3ee', { sh: 22, sa: 0.4 });
      S.paper(P('M-330 -40L300 -14L-60 22Z'), '#f4f6ff', { sh: 12, sa: 0.3 });
      S.paper(P('M-150 40L-60 22L300 -14L-96 92Z'), '#dfe6f8', { sh: 10, sa: 0.3 });
    });
}
// ---------- 从外滩的霓虹 到大漠的星光（三次复用，不同交通工具与天色）
const TP = {
  1: {
    a: ['#f59ab0', '#a872c4', '#5a58b4', '#2f3a86', '#1d2560'],
    b: ['#e8b98a', '#8f7ab0', '#3f4a94', '#232c68', '#141a48'],
    cl: '#6a6ab8',
  },
  2: {
    a: ['#ffb58a', '#e37f98', '#9a62ac', '#4a4690', '#2a2f70'],
    b: ['#ffd49a', '#d98f7c', '#80589a', '#3c3a80', '#1f2358'],
    cl: '#a56a9c',
  },
  3: {
    a: ['#ffd9a0', '#f5a48c', '#b9709c', '#6a529c', '#39397c'],
    b: ['#ffe6b4', '#efb07c', '#b9788c', '#62508e', '#2f2f6c'],
    cl: '#c98a94',
  },
};
X.travel = (S, t, u, d, o) => {
  const p = TP[o.v],
    k = ss(d * 0.38, d * 0.72, u);
  const pos = lerp(0, 3900, ss(-0.6, d + 0.6, u));
  sky(
    S,
    p.a.map((c, i) => mix(c, p.b[i], k)),
    1000,
    820,
    1250,
  );
  S.alpha(0.25 + 0.75 * k, () => stars(S, 17, 130, t, { h: 760, s: 1 + 0.25 * k }));
  if (o.kind !== 'balloon' && o.kind !== 'boat') C.moon(S, 1530 - u * 14, 200, 70, phase(t), -0.5, { h: 5, a: 0.5 });
  const at = (x, dp, base, fn, s = 1) => {
    const X = x - pos * dp;
    if (X < -700 || X > 2620) return;
    S.at(X, base, 0, s, fn);
  };
  // far
  for (let i = 0; i < 30; i++) {
    const h = 120 + ((i * 53) % 140);
    at(-100 + i * 66, 0.35, 840, () =>
      S.paper(rect(-30, -h, 60, h + 90), mix('#7a6ab8', p.a[3], 0.35), { sh: 6, sa: 0.25 }),
    );
  }
  at(2050, 0.35, 880, () =>
    S.paper(P('M-620 60L-420 -210L-330 -130L-160 -360L10 -150L120 -250L330 -40L560 60Z'), '#8a94d0', { sh: 12 }),
  );
  at(2050, 0.35, 880, () => {
    S.paper(P('M-160 -360L-222 -276L-190 -262L-160 -284L-128 -256L-98 -284Z'), '#f3f6ff', { sh: 3 });
    S.paper(P('M-420 -210L-456 -160L-424 -166L-398 -150L-376 -170Z'), '#f3f6ff', { sh: 3 });
  });
  at(2900, 0.42, 900, () =>
    S.paper(P('M-900 90Q-560 -190 -250 -60Q60 -300 420 -90Q760 -230 1200 90Z'), '#c98a68', { sh: 14 }),
  );
  // mid: Bund
  const lights = [
    [80, 70, 250],
    [170, 60, 320, 'step'],
    [380, 66, 290],
    [460, 58, 380, 'slant'],
    [560, 72, 300],
    [650, 60, 420, 'spire'],
    [900, 70, 340],
    [990, 62, 280, 'step'],
    [1080, 74, 230],
  ];
  lights.forEach(([x, w, h, top], i) =>
    at(x, 0.62, 900, () => {
      const on = pulse(t + i * 0.07, 0.5);
      D.tower(S, 0, w, h, ['#4650a4', '#525cb4', '#3d4796'][i % 3], {
        top: top || 'flat',
        seed: i + 20,
        frac: 0.5 + 0.25 * on,
      });
    }),
  );
  at(275, 0.62, 900, () => D.pearl(S, 0, 520, '#6a72c8', 1));
  at(745, 0.62, 900, () => D.twist(S, 0, 560, '#4f59ae', 1));
  at(828, 0.62, 900, () => D.opener(S, 0, 470, '#444e9f', 1));
  at(1280, 0.62, 910, () => D.cherry(S, 0, 240, 11));
  at(1430, 0.62, 915, () => D.cherry(S, 0, 200, 12));
  at(1360, 0.62, 915, () => D.cherry(S, 0, 270, 13));
  at(1700, 0.62, 930, () => {
    S.paper(P('M-220 60C-190 -70 -90 -80 -40 -70C10 -150 90 -140 130 -70C190 -60 230 -10 250 60Z'), '#5a9a94', {
      sh: 14,
    });
    S.paper(P('M30 -130L38 -270H62L70 -130Z'), '#fdf3e6', { sh: 8 });
    S.glow(rect(36, -300, 28, 30, 4), '#ffe39a', 1);
    S.halo(50, -286, 150, '255,225,150', 0.6);
    S.paper(P('M30 -300L50 -328L70 -300Z'), '#d8564f', { sh: 4 });
  });
  // dunes
  at(2700, 0.62, 930, () => {
    S.paper(P('M-620 90Q-260 -190 40 -70Q330 -260 760 -40Q980 -120 1300 90Z'), '#d9a068', { sh: 18 });
    S.paper(P('M-260 90Q60 -110 330 -20Q640 -160 1300 90Z'), '#e9b67c', { sh: 12 });
    for (let i = 0; i < 5; i++)
      S.at(-60 + i * 108, -64 - Math.sin(i * 0.9) * 16, 0.03, 1, () => D.camel(S, 0, 62, '#8a5644'));
    S.at(700, -60, 0, 1, () => D.pagoda(S, 0, 210, '#a4483c', 1));
  });
  lay(S, {}, 1, () => clouds(S, 985, 31 + o.v, 9, mix(p.cl, '#d9a88c', k), -pos * 1.1, 0, 1.5, { sh: 20 }));
  // the vehicle enters / flies
  const X0 = lerp(o.from ?? 620, o.to ?? 1010, ss(0, d, u));
  vehicle(S, t, o.kind, {
    x: X0,
    y: (o.y ?? 560) + Math.sin(u * 1.1) * 24 - u * 4,
    s: o.s || 1.05,
    rot: Math.sin(u * 0.9) * 0.03,
  });
  for (let i = 0; i < 5; i++) {
    const q = (u * 0.4 + i / 5) % 1;
    S.alpha((1 - q) * 0.8, () =>
      S.glow(
        star4(
          X0 - (o.kind === 'plane' ? 360 : 300) - q * 420,
          (o.y ?? 560) + 60 + Math.sin(i * 2 + u * 2) * 40,
          15 * (1 - q) + 4,
        ),
        '#ffe3a4',
        0.8,
      ),
    );
  }
  lay(S, {}, 1, () =>
    clouds(S, 1120, 41 + o.v, 8, mix(mix(p.cl, '#ffffff', 0.18), '#e8bf9c', k), -pos * 1.6, 0, 2, { sh: 26 }),
  );
};
// ---------- 月亮秋千
X.moon1 = (S, t, u, d) => {
  sky(S, ['#8f84d8', '#5f5fc0', '#3c4498', '#262f74', '#181f54'], 960, 440, 1200);
  const c = { y: lerp(60, -10, ss(0, 6, u)), z: 1 + (0.05 * u) / d };
  lay(S, c, 0.15, () => {
    stars(S, 71, 130, t, { h: 900 });
  });
  C.rings(S, 960, 500, [
    { r: 900, sq: 0.72, n: 18, seed: 61, c: '#2b3680', stars: 24 },
    { r: 1140, sq: 0.74, n: 16, seed: 62, c: '#1a2158', stars: 20 },
  ]);
  lay(S, c, 0.9, () => clouds(S, 1010, 51, 8, '#4d57a8', t, 8, 1.7));
  const down = ss(0.4, 4.4, u);
  const sw = Math.sin(u * 1.45) * 0.075;
  const mx = 1060,
    my = lerp(330, 560, down);
  lay(S, c, 1, () => {
    S.at(mx, -900, sw * 0.55, 1, () => {
      const Y = my + 900;
      S.x.strokeStyle = 'rgba(255,240,205,.75)';
      S.x.lineWidth = 2.4;
      for (const [x, y] of [
        [-261, -147],
        [261, -93],
      ]) {
        S.x.beginPath();
        S.x.moveTo(x * 0.35, 0);
        S.x.lineTo(x, Y + y);
        S.x.stroke();
      }
      S.at(0, Y, 0, 1, () => {
        S.halo(0, 20, 460, '255,226,150', 0.55);
        const hc = ss(5.0, 5.6, u);
        const p = P(
          'M-262 -150C-250 96 -100 172 0 172C150 172 262 60 262 -96C214 40 110 92 10 88C-110 84 -210 0 -262 -150Z',
        );
        S.glow(p, '#ffe9ae', 0.55);
        S.clip(p, () => {
          S.x.fillStyle = 'rgba(220,160,80,.28)';
          for (const [a, b, q] of [
            [-150, 60, 22],
            [-40, 132, 26],
            [90, 122, 18],
            [190, 40, 16],
          ]) {
            S.x.beginPath();
            S.x.arc(a, b, q, 0, TAU);
            S.x.fill();
          }
        });
        S.x.strokeStyle = 'rgba(255,255,255,.55)';
        S.x.lineWidth = 2;
        S.x.stroke(p);
        S.at(14, 146, 0, 3.5, () =>
          M.person(S, {
            w: 'her',
            pose: 'sit',
            look: -0.6,
            lookY: 0.7,
            eye: u > 5.2 ? 'smile' : 'open',
            mouth: u > 5 ? 'open' : 'smile',
            swing: Math.sin(u * 2.9),
            hl: [lerp(-13, -36, hc), lerp(-34, -14, hc)],
            hr: [19, -52],
          }),
        );
      });
    });
    // him on a stack of books, reaching
    const hop = ss(4.2, 5.1, u);
    S.at(600, 1010, 0, 1, () => {
      ['#5c86d8', '#e5786c', '#8ccab8', '#f2cf77', '#8d74b8'].forEach((q, i) =>
        S.at(i % 2 ? 12 : -8, -i * 42, 0, 1, () => {
          S.paper(rect(-150 + i * 10, -42, 300 - i * 20, 42, 6), q, { sh: 10 });
          S.paper(rect(-150 + i * 10 + (i % 2 ? 200 - i * 20 : 0), -36, 84, 30, 3), '#fff6e6', { sh: 0, rim: 0 });
        }),
      );
    });
    S.at(610, 800 - Math.sin(hop * Math.PI) * 16, 0, 3.5, () =>
      M.person(S, {
        w: 'him',
        look: 0.8,
        lookY: -0.9,
        eye: u > 5.2 ? 'smile' : blink(t) ? 'sleep' : 'open',
        mouth: u > 4.6 ? 'open' : 'smile',
        hl: [-21, -32],
        hr: [lerp(22, 38, hop), lerp(-50, -66, hop)],
        lean: hop * 0.1,
        blush: hop,
        bob: -Math.max(0, Math.sin(u * 5)) * 3 * (u < 4.2 ? 1 : 0),
      }),
    );
    if (u > 5.2)
      S.at(772, 560, 0, back(5.2, 5.6, u) * (1 + 0.12 * pulse(t)), () => {
        S.halo(0, 0, 130, '255,150,150', 0.5);
        S.glow(heart(0, 0, 26), '#ff7486', 0.6);
      });
  });
};
