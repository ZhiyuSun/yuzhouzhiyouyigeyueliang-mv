// 1:49 – 3:58
const CFG = require('./config');
const K = require('./kit'),
  { planet, space } = require('./planet'),
  A = require('./scenes1');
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
const blink = (t, s = 0) => (t + s) % 3.7 < 0.13;
// ---------- 樱花
X.petal = (S, t, u) => {
  sky(S, ['#ffeef0', '#f9cfd8', '#e6a9c6', '#b08ac8', '#7f77bd'], 1050, 640, 1250);
  const c = { x: u * 26, z: 1 + u * 0.02, py: 800 };
  lay(S, c, 0.2, () => C.moon(S, 1500, 180, 54, phase(t), -0.5, { h: 4, a: 0.35, dark: 'rgba(255,255,255,.2)' }));
  lay(S, c, 0.35, () => {
    for (let i = 0; i < 7; i++)
      S.at(60 + i * 320, 800, 0, 1, () =>
        D.cherry(S, 0, 420, 20 + i, { trunk: '#a47a98', cols: ['#e3b3cb', '#efc6d6', '#f7d8e2', '#fdeaf0'] }),
      );
  });
  const g = curve(960, 880 + 3400, 3400);
  lay(S, c, 0.6, () => {
    S.paper(g.path(40), '#c9a0c8', { sh: 14, dy: -4 });
    for (let i = 0; i < 4; i++) g.put(S, 40 + i * 620, 1, () => D.cherry(S, 0, 620, 40 + i));
  });
  S.paper(g.path(-20), '#a98cc4', { sh: 16, dy: -6 });
  for (let i = 0; i < 46; i++) {
    const r = rng(i);
    g.put(S, r() * 2000, 1, () => S.paper(ell(0, 0, 9, 4), '#ffd6e0', { sh: 2, rw: 0.8 }), 30 + r() * 110);
  }
  const cat = ss(0.9, 1.5, u);
  lay(S, c, 1, () => {
    g.put(
      S,
      790,
      3.7,
      () => M.person(S, { w: 'him', look: 0.75, eye: blink(t) ? 'sleep' : 'open', mouth: 'smile', blush: 0.4 }),
      46,
    );
    g.put(
      S,
      1090,
      3.7,
      () =>
        M.person(S, {
          w: 'her',
          look: lerp(-0.2, 0.2, cat),
          lookY: lerp(-0.9, 0.6, ss(1.7, 2.1, u)),
          eye: 'open',
          mouth: u < 1.7 ? 'open' : 'flat',
          hr: [lerp(19, 24, cat), lerp(-27, -50, cat)],
          hl: [-19, -27],
        }),
      46,
    );
  });
  const p = lin(0.2, 1.6, u);
  S.at(lerp(1290, 1196, p) + Math.sin(u * 4) * 18 * (1 - p), lerp(420, 690, p), lerp(-2, 0.3, p), 2.6, () =>
    S.paper(P('M0 -9Q9 -3 0 10Q-9 -3 0 -9Z'), '#f3a5bd', { sh: 5 }),
  );
  petals(S, 7, 60, t, { s: 1.6, vx: -50, vy: 90 });
  S.paper(g.path(-150), '#8a74b4', { sh: 20, dy: -8 });
};
// ---------- 花瓣沙漏
X.glass = (S, t, u, d) => {
  sky(S, ['#e6b8d4', '#a582c0', '#5f54a0', '#2f2f72'], 960, 520, 1150);
  const k = lin(0, d, u);
  lay(S, {}, 1, () => stars(S, 9, 40, t, {}));
  S.at(960, 500, 0, 1 + 0.1 * ss(0, d, u) + 0.02 * pulse(t), () => {
    S.halo(0, 0, 560, '255,200,220', 0.4);
    const w = P(
      'M-190 -330C-190 -120 -26 -70 -18 0C-26 70 -190 120 -190 330H190C190 120 26 70 18 0C26 -70 190 -120 190 -330Z',
    );
    S.x.fillStyle = 'rgba(255,255,255,.14)';
    S.x.fill(w);
    S.clip(w, () => {
      const top = lerp(-230, -70, k);
      const r = rng(4);
      S.paper(P(`M-240 ${top}Q0 ${top + 60 * k} 240 ${top}V0H-240Z`), '#f3a5bd', { sh: 8 });
      for (let i = 0; i < 70; i++) {
        const x = (r() - 0.5) * 380,
          y = lerp(top, 0, r());
        S.at(x * (1 - ((y - top) / (1 - top)) * 0.85), y, i, 1.3, () =>
          S.paper(P('M0 -9Q9 -3 0 10Q-9 -3 0 -9Z'), ['#ffd0dc', '#f8b8ca', '#ffe6ec'][i % 3], {
            sh: 3,
            sa: 0.25,
            rw: 0.8,
          }),
        );
      }
      const h = lerp(300, 130, k);
      S.paper(P(`M-240 340V${h + 90}Q0 ${h - 70} 240 ${h + 90}V340Z`), '#f3a5bd', { sh: 8 });
      for (let i = 0; i < 80; i++) {
        const x = (r() - 0.5) * 380;
        const y0 = h + 20 + Math.pow(Math.abs(x) / 190, 2) * 80;
        const y = lerp(y0, 330, r());
        S.at(x, y, i, 1.3, () =>
          S.paper(P('M0 -9Q9 -3 0 10Q-9 -3 0 -9Z'), ['#ffd0dc', '#f8b8ca', '#ffe6ec'][i % 3], {
            sh: 3,
            sa: 0.25,
            rw: 0.8,
          }),
        );
      }
      for (let i = 0; i < 9; i++) {
        const q = (u * 2.2 + i / 9) % 1;
        S.at(Math.sin(i * 3) * 7, -10 + q * (h + 10), i + u * 5, 1.3, () =>
          S.paper(P('M0 -9Q9 -3 0 10Q-9 -3 0 -9Z'), '#ffd0dc', { sh: 2 }),
        );
      }
    });
    S.x.strokeStyle = 'rgba(255,255,255,.75)';
    S.x.lineWidth = 5;
    S.x.stroke(w);
    S.x.strokeStyle = 'rgba(255,255,255,.4)';
    S.x.lineWidth = 12;
    S.x.lineCap = 'round';
    S.x.beginPath();
    S.x.moveTo(-150, -280);
    S.x.quadraticCurveTo(-148, -170, -88, -104);
    S.x.stroke();
    for (const y of [-362, 330]) S.paper(rect(-236, y, 472, 34, 10), '#a86b52', { sh: 14 });
    for (const x of [-214, 196]) S.paper(rect(x, -332, 18, 664, 8), '#c08a64', { sh: 10 });
  });
  const near = ss(0.2, 1.2, u);
  S.at(330, 1070, Math.sin(t * 20) * 0.004, 5.4, () =>
    M.person(S, {
      w: 'him',
      look: 0.8,
      lookY: -0.1,
      eye: u > 0.7 ? 'wide' : 'worry',
      mouth: u > 0.7 ? 'o' : 'wavy',
      hr: [9, -52],
      hl: [-9, -46],
    }),
  );
};
// ---------- 攒够勇气
X.brave = (S, t, u, d) => {
  sky(S, ['#ffe3c8', '#f7b7b4', '#cf8fc0', '#8272bc'], 1200, 620, 1200);
  const c = { x: u * 20, z: 1.04 + u * 0.02, py: 820 };
  const g = curve(960, 890 + 3400, 3400);
  lay(S, c, 0.35, () => {
    for (let i = 0; i < 6; i++)
      S.at(120 + i * 360, 810, 0, 1, () =>
        D.cherry(S, 0, 440, 60 + i, { trunk: '#a47a98', cols: ['#e3b3cb', '#efc6d6', '#f7d8e2', '#fdeaf0'] }),
      );
  });
  S.paper(g.path(0), '#b193c9', { sh: 16, dy: -6 });
  for (let i = 0; i < 60; i++) {
    const r = rng(i + 3);
    g.put(S, r() * 2000, 1, () => S.paper(ell(0, 0, 10, 4), '#ffd6e0', { sh: 2, rw: 0.8 }), 20 + r() * 110);
  }
  const n = Math.floor(cl((t - beat(201)) / BEAT + 1, 0, 4));
  const st = beat(201);
  let q = 0;
  for (let i = 0; i < 4; i++) q += out(st + i * BEAT, st + i * BEAT + 0.34, t);
  const mv = t > st && t < st + 3.4 * BEAT;
  g.put(
    S,
    470 + q * 92,
    3.9,
    () => {
      M.person(S, {
        w: 'him',
        look: 0.7,
        eye: q < 2 ? 'tight' : 'open',
        mouth: q < 2 ? 'wavy' : 'flat',
        brow: 0.9,
        blush: 1,
        walk: mv ? ((t - st) / BEAT) * Math.PI : null,
        amp: 0.8,
        dir: 1,
        hl: [-15, -40],
        hr: [-12, -38],
        pre: () => {},
        bob: 0,
      });
    },
    40,
  );
  // bouquet behind his back
  g.put(
    S,
    470 + q * 92,
    3.9,
    () =>
      S.at(-22, -26, -0.5 + Math.sin(t * 6) * 0.04, 0.42, () => {
        for (const [a, h] of [
          [-14, 56],
          [12, 62],
          [0, 74],
        ])
          D.sunflower(S, a, h);
        S.paper(P('M-24 -20L24 -20L8 16H-8Z'), '#fff1d8', { sh: 4 });
      }),
    40,
  );
  g.put(
    S,
    1270,
    3.9,
    () =>
      M.person(S, {
        w: 'her',
        look: -0.7,
        eye: blink(t) ? 'sleep' : 'open',
        mouth: u > 1.4 ? 'o' : 'smile',
        tilt: -0.06,
        hl: [-18, -27],
        hr: [18, -27],
      }),
    40,
  );
  petals(S, 17, 40, t, { s: 1.5, vx: -60, vy: 70 });
  S.paper(g.path(-150), '#8a74b4', { sh: 20, dy: -8 });
};
// ---------- 向日葵里住着小王子（原创的小人偶：戴纸皇冠的他）
X.sunf = (S, t, u, d) => {
  sky(S, ['#fff0c4', '#ffd58a', '#f5a86a', '#c9727a'], 960, 500, 1150);
  const z = lerp(0.62, 1, back(0, 0.55, u, 1.1)) * (1 + u * 0.03);
  S.at(960, 520, Math.sin(t * 1.3) * 0.012, z, () => {
    for (const [k, n, R, c] of [
      [0, 18, 520, '#e99a2c'],
      [0.5, 18, 470, '#f7b63c'],
      [0.25, 16, 410, '#ffcf52'],
    ])
      for (let i = 0; i < n; i++)
        S.at(0, 0, ((i + k) / n) * TAU + Math.sin(t + i) * 0.012, 1, () =>
          S.paper(P(`M-58 -200Q-84 -${R * 0.76} 0 -${R}Q84 -${R * 0.76} 58 -200Z`), c, { sh: 16, sa: 0.3 }),
        );
    S.paper(circ(0, 0, 262), '#7b4a2f', { sh: 24 });
    S.paper(circ(0, 0, 238), '#5b3426', { sh: 0, rim: 0.15 });
    const r = rng(5);
    for (let i = 0; i < 150; i++) {
      const a = i * 2.39996,
        q = 250 * Math.sqrt((i + 60) / 212);
      S.paper(circ(Math.cos(a) * q, Math.sin(a) * q, 6.5), i % 3 ? '#8d5a38' : '#a36d42', { sh: 2, sa: 0.3, rw: 0.7 });
    }
    const o = back(0.3, 0.8, u);
    S.paper(circ(0, 6, 206 * o), '#3a4a96', { sh: 0, rim: 0 });
    S.clip(circ(0, 6, Math.max(1, 206 * o)), () => {
      S.halo(0, 40, 240, '255,226,150', 0.6);
      stars(S, 6, 26, t, { x: -190, y: -180, w: 380, h: 260 });
      S.paper(circ(0, 354, 230), '#8a90d0', { sh: 14 });
      S.at(0, 128, 0, 2.95 * Math.max(0.01, o), () => {
        S.at(-26, 2, 0.12, 1, () => D.rose(S, 0, 30));
        M.person(S, {
          w: 'him',
          noglass: 0,
          look: 0.2,
          eye: 'smile',
          mouth: 'smile',
          blush: 0.8,
          fit: 'pj',
          hr: [23, -66 + Math.sin(t * 7) * 3],
          hl: [-19, -28],
          post: () => {
            S.glow(P('M-11 -97L-12 -110L-6 -103L0 -113L6 -103L12 -110L11 -97Q0 -93 -11 -97Z'), '#ffd55e', 0.4);
          },
        });
        S.at(23, -70, 0.2 + Math.sin(t * 7) * 0.1, 1, () => {
          S.x.strokeStyle = '#fff1d0';
          S.x.lineWidth = 1.6;
          S.x.beginPath();
          S.x.moveTo(0, 0);
          S.x.lineTo(3, -20);
          S.x.stroke();
          S.glow(star5(3, -23, 5), '#ffe08a', 0.9);
        });
      });
    });
    S.x.strokeStyle = '#ffd873';
    S.x.lineWidth = 5;
    S.x.beginPath();
    S.x.arc(0, 6, 206 * o, 0, TAU);
    S.x.stroke();
  });
};
// ---------- 我的星球上那朵玫瑰
X.rose = (S, t, u, d) => {
  space(S, { pal: 'rose', t, X: 870, Y: 560 });
  C.moon(S, 1540, 230, 72, phase(t), -0.5, { h: 5, a: 0.6 });
  S.at(960, 1010, 0, 1 + u * 0.02, () => {
    S.paper(smooth(blobPts(0, 360, 560, 12, 60, 3)), '#7f86cf', { sh: 34 });
    S.paper(smooth(blobPts(0, 380, 510, 12, 60, 5)), '#6a70ba', { sh: 14 });
    for (const [a, y, q] of [
      [-220, -130, 40],
      [180, -96, 30],
      [320, -10, 34],
    ]) {
      S.x.fillStyle = 'rgba(20,22,80,.22)';
      S.x.beginPath();
      S.x.ellipse(a, y, q, q * 0.4, 0, 0, TAU);
      S.x.fill();
    }
    const gr = back(0.1, 0.9, u, 1.2);
    S.at(0, -186, Math.sin(t * 1.6) * 0.02, Math.max(0.01, gr), () => {
      S.halo(0, -260, 330, '255,170,180', 0.65);
      D.rose(S, 0, 430);
    });
    const kn = u > 0.7;
    S.at(-290, -138, 0.0, 3.6, () =>
      M.person(S, {
        w: 'him',
        look: 0.8,
        lookY: -0.1,
        eye: 'smile',
        mouth: 'smile',
        blush: 0.8,
        hr: [26, -44],
        hl: [-20, -29],
      }),
    );
  });
  const r = rng(2);
  for (let i = 0; i < 20; i++) {
    const k = (u * 0.3 + r()) % 1;
    S.alpha(Math.sin(k * Math.PI), () =>
      S.glow(star4(960 + (r() - 0.5) * 560, 820 - k * 560, 7 + r() * 9), '#ffe6b0', 0.9),
    );
  }
};
// ---------- 你没说好 只是笑眯眯
X.smile = (S, t, u, d) => {
  sky(S, ['#ffe2d0', '#f8b8bd', '#d98fbe', '#9277c0'], 960, 520, 1150);
  lay(S, {}, 1, () => bokeh(S, 8, 26, [0, 60, 1920, 860], ['#ffd0dc', '#fff1d8', '#f3a5bd'], 0.4, t));
  const sm = ss(0.75, 1.15, u);
  S.at(960, 560, 0, 1 + u * 0.03, () =>
    S.at(-960, -560, 0, 1, () =>
      M.bust(S, 960, 470, 16, {
        w: 'her',
        look: -0.12,
        lookY: 0.2,
        eye: u < 0.28 ? 'open' : u < 0.4 ? 'sleep' : u < 0.8 ? 'open' : 'smile',
        mouth: 'smile',
        blush: 0.4 + sm * 0.6,
        tilt: sm * 0.055 + Math.sin(t * 1.5) * 0.012,
        hl: [-7, -42],
        hr: [7, -42],
        post: () => {
          S.at(0, -22, 0, 0.6, () => {
            for (const [a, h] of [
              [-22, 42],
              [20, 46],
              [0, 56],
            ])
              D.sunflower(S, a, h);
            S.paper(P('M-26 -14L26 -14L10 26H-10Z'), '#fff1d8', { sh: 4 });
          });
        },
      }),
    ),
  );
  petals(S, 27, 26, t, { s: 2.1, vx: -40, vy: 100 });
};
// ---------- 嵊泗：追夕阳
X.sea = (S, t, u, d) => {
  const stop = ss(2.5, 3.1, u),
    down = ss(0, d, u);
  const sy = lerp(470, 700, down);
  sky(
    S,
    [
      mix('#ffe2a0', '#ffcf96', down),
      mix('#ffab6e', '#f2908a', down),
      mix('#ec7c7c', '#b56a9c', down),
      mix('#a86a9c', '#5d4f96', down),
      mix('#6a5a9c', '#34346f', down),
    ],
    1240,
    sy,
    1250,
  );
  const c = { x: lerp(-160, 240, ss(-0.4, 3.2, u)), z: 1 + 0.12 * ss(2.8, 5.6, u), px: 1000, py: 760 };
  lay(S, c, 0.08, () => {
    S.halo(1240, sy, 560, '255,190,120', 0.8);
    S.glow(circ(1240, sy, 150), '#ffd68a', 0.85);
    S.alpha(ss(3, 4.6, u), () => {
      stars(S, 31, 46, t, { h: 360 });
      C.moon(S, 420, 230, 62, phase(t), -0.5, { h: 5, a: 0.6 });
    });
  });
  lay(S, c, 0.14, () => clouds(S, 330, 61, 7, mix('#ffc9a0', '#c98aa8', down), t, 9, 1.3));
  lay(S, c, 0.22, () => {
    S.paper(
      P('M-300 800C-160 620 0 600 160 640C300 560 420 640 520 730C600 760 660 790 700 800Z'),
      mix('#8f6f9c', '#5a5390', down),
      { sh: 14 },
    );
    S.at(180, 640, 0, 1.2, () => {
      S.paper(P('M-13 0L-8 -110H8L13 0Z'), '#fdf3e6', { sh: 8 });
      S.glow(rect(-9, -132, 18, 20, 3), '#ffe39a', 1);
      S.halo(0, -122, 130, '255,225,150', 0.6);
      S.paper(P('M-13 -132L0 -152L13 -132Z'), '#d8564f', { sh: 3 });
    });
  });
  const W = (dp, y, a, l, ph, co) =>
    lay(S, c, dp, () => S.paper(wave(1000, y, a, l, ph, 10, -600, 2700), co, { sh: 12, dy: -3 }));
  W(0.3, 742, 4, 60, t * 0.7, mix('#d9788c', '#7a5a9c', down));
  W(0.38, 782, 5, 70, 1 - t * 0.8, mix('#b56592', '#5d4f98', down));
  lay(S, c, 0.3, () => {
    const r = rng(3);
    for (let i = 0; i < 15; i++) {
      const y = 752 + i * 9,
        ww = (230 - i * 8) * (0.5 + 0.6 * r() + 0.2 * Math.sin(t * 3 + i));
      S.alpha(0.75 * (1 - i / 16), () =>
        S.glow(rect(1240 - ww / 2 + Math.sin(t * 2 + i) * 8, y, ww, 4, 2), '#ffd68a', 0.8),
      );
    }
  });
  W(0.48, 824, 6, 80, 2 + t, mix('#8f5a94', '#48468c', down));
  W(0.6, 862, 8, 95, t * 1.1, mix('#f2c7b0', '#a894c0', down));
  const q = curve(1000, 900 + 3600, 3600);
  lay(S, c, 1, () => {
    S.paper(q.path(0), mix('#eec193', '#c99aa0', down), { sh: 14, dy: -4 });
    for (const [x, s2] of [
      [-140, 1],
      [240, 0.8],
      [1500, 1],
      [2050, 0.9],
    ])
      q.put(S, x, s2, () => S.paper(star5(0, 0, 20, 0.4), '#f2917a', { sh: 5 }), 60);
    const run = 1 - stop;
    const px = lerp(-300, 880, 1 - Math.pow(1 - lin(-0.3, 3.0, u), 1.5));
    for (let i = 0; i < 18; i++) {
      const fx = -200 + i * 62;
      if (fx < px - 70)
        q.put(
          S,
          fx,
          1,
          () => {
            S.x.fillStyle = 'rgba(120,60,70,.28)';
            S.x.beginPath();
            S.x.ellipse(0, (i % 2) * 14, 13, 5, 0.2, 0, TAU);
            S.x.fill();
          },
          46,
        );
    }
    const nod = u > 4.2 && u < 5.4 ? Math.abs(Math.sin((u - 4.2) * 5.3)) : 0;
    const turn = ss(3.4, 3.8, u);
    q.put(
      S,
      px,
      1,
      () =>
        pair(S, t, {
          s: 3.7,
          g: 47,
          walk: run > 0.03 ? bi(t) * Math.PI * 2 : null,
          amp: run * 1.15,
          dir: 1,
          him: {
            fit: 'beach',
            look: lerp(0.8, 0.85, turn),
            eye: u > 4.6 ? 'wide' : run > 0.3 ? 'smile' : 'open',
            mouth: u > 4.6 ? 'big' : 'open',
            blush: ss(4, 5, u),
            hl: run > 0.3 ? [-25, -46] : [-20, -29],
          },
          her: {
            fit: 'beach',
            straw: 1,
            look: lerp(0.8, -0.75, turn),
            eye: 'smile',
            mouth: 'open',
            blush: ss(3.6, 4.4, u),
            lookY: nod * 0.5,
            hdy: nod * 2.4,
            hr: run > 0.3 ? [25, -62] : [19, -27],
          },
        }),
      40,
    );
    if (u > 4.7)
      q.put(
        S,
        px,
        back(4.7, 5.1, u) * (1 + 0.1 * pulse(t)),
        () => {
          S.halo(0, -470, 190, '255,140,150', 0.6);
          S.glow(heart(0, -470, 46), '#ff7486', 0.6);
        },
        0,
      );
  });
  if (u < 2.6)
    for (let i = 0; i < 5; i++) {
      const k = (u * 1.2 + i / 5) % 1;
      S.alpha((1 - k) * 0.6, () => puff(S, 760 - i * 20 - k * 180, 900 - k * 30, 30 + k * 40, 0.4, '255,230,205'));
    }
  S.paper(q.path(-150), mix('#c9906e', '#7f5f86', down), { sh: 20, dy: -8 });
};
// ---------- 副歌2 全景
const moonOrbit = (a, X0 = 700, Y0 = 496) => [X0 + Math.cos(a) * 735, Y0 + Math.sin(a) * 297];
X.pl2 = (S, t, u, d) => {
  const a = -0.45 + u * 0.05;
  const [mx, my] = moonOrbit(a);
  space(S, { pal: 'rose', pal2: 'indigo', mix: ss(3, 9, u), t, X: 700, z: lerp(1.35, 1, out(0, 1.6, u)) });
  orbit(S);
  C.moon(S, mx, my, 92, phase(t), -0.5, { h: 4.6, a: 0.62 });
  planet(S, {
    X: 700,
    Y: 556,
    s: lerp(1.5, 1, out(0, 1.6, u)),
    rot: -62 + u * 2.6,
    t,
    grow: { city: 1, sakura: lin(0.2, 1.6, u), sea: lin(0.9, 2.4, u), rose: lin(1.7, 2.9, u) },
    heartGlow: ss(4.6, 6.5, u) * (0.95 + 0.2 * Math.sin(t * 3)),
    couple: (on) =>
      on(
        74 - 10,
        () =>
          S.at(0, 0, 0, 0.95, () =>
            pair(S, t, {
              s: 1,
              g: 46,
              him: { look: 0.6, lookY: -0.4, eye: blink(t) ? 'sleep' : 'smile' },
              her: { hr: [23, -68], eye: 'smile', mouth: 'open' },
            }),
          ),
        1,
        2,
      ),
  });
  A.drizzle(S, t, u, 4.3, d, mx, my, 700, 556);
};
function orbit(S) {
  S.x.save();
  S.x.strokeStyle = 'rgba(255,236,190,.34)';
  S.x.lineWidth = 2;
  S.x.setLineDash([2, 11]);
  S.x.lineCap = 'round';
  S.x.beginPath();
  S.x.ellipse(700, 496, 735, 297, 0, 0, TAU);
  S.x.stroke();
  S.x.restore();
}
X.orbit = orbit;
X.moonOrbit = moonOrbit;
// ---------- 副歌2：第一次出海，他抱着桅杆，她张开双臂
X.boat2 = (S, t, u, d) => {
  const lift = ss(6.0, 8.4, u),
    hold = ss(3.9, 4.5, u);
  sky(S, ['#fff0c0', '#ffc18a', '#ee8f94', '#a86fae', '#5a539c'], 1300, 700, 1250);
  const roll = Math.sin(t * 2.0) * (0.13 * (1 - hold * 0.7)),
    hv = Math.sin(t * 2.0 + 1) * 34 * (1 - hold * 0.6);
  lay(S, {}, 0.1, () => {
    S.halo(1360, 640, 460, '255,220,140', 0.7);
    S.glow(circ(1360, 640, 110), '#ffe3a4', 0.7);
  });
  clouds(S, 300, 71, 6, '#ffd0b0', t, 12, 1.4);
  S.alpha(lift, () => stars(S, 72, 50, t, { h: 500 }));
  const W = (y, a, l, ph, co, off = 0) =>
    S.paper(wave(960, y + lift * 240 + off, a, l, ph, 0, -300, 2300), co, { sh: 16, dy: -4 });
  W(730, 16, 120, t * 1.0, '#d07f98');
  W(790, 22, 140, 1 - t * 1.2, '#a9689c');
  S.at(900, 800 + hv - lift * 230, roll, 1, () => {
    const p = P('M-330 -70C-270 90 -190 110 0 110C190 110 270 90 340 -90C240 -40 -230 -30 -330 -70Z');
    S.paper(rect(-20, -430, 16, 400), '#8a5a48', { sh: 8 });
    S.paper(P('M6 -420Q190 -300 10 -170Z'), '#fff3df', { sh: 14 });
    S.paper(P('M-32 -400Q-150 -290 -34 -190Z'), '#f7c0a8', { sh: 12 });
    S.paper(P('M-12 -436V-476L46 -456Z'), '#e5786c', { sh: 5 });
    S.at(-86, 14, 0, 3.5, () =>
      M.person(S, {
        w: 'him',
        fit: 'beach',
        look: hold > 0.5 ? 0.8 : 0.1,
        eye: hold > 0.5 ? (lift > 0.3 ? 'smile' : 'open') : 'tight',
        mouth: hold > 0.5 ? 'open' : 'wavy',
        hr: hold > 0.5 ? [33, -37] : [19, -60],
        hl: hold > 0.5 ? [-20, -29] : [13, -44],
        lean: hold > 0.5 ? 0 : 0.06,
      }),
    );
    if (hold < 0.5)
      for (let i = 0; i < 3; i++) {
        const k = (u * 1.3 + i / 3) % 1;
        S.alpha(1 - k, () => sweat(S, -168 - i * 16, -300 + k * 80, 1.4));
      }
    S.at(130, 14, 0, 3.5, () =>
      M.person(S, {
        w: 'her',
        fit: 'beach',
        straw: 1,
        look: hold > 0.5 ? -0.7 : 0.6,
        eye: 'smile',
        mouth: 'open',
        hl: hold > 0.02 ? [lerp(-26, -29, hold), lerp(-62, -37, hold)] : [-26, -62],
        hr: [26, -64 + Math.sin(t * 4) * 3],
      }),
    );
    if (lift > 0.05) {
      S.alpha(lift, () => {
        S.halo(0, 20, 430, '255,226,150', 0.6);
        S.glow(p, '#ffe9ae', 0.5);
      });
    }
    S.alpha(1 - lift * 0.999, () => {
      S.paper(p, '#c9705a', { sh: 20 });
      S.clip(p, () => {
        S.paper(P('M-360 -20C-200 40 220 40 380 -40V10C220 80 -200 80 -360 30Z'), '#fff3df', { sh: 4 });
      });
    });
  });
  if (lift < 0.9) {
    for (let i = 0; i < 3; i++) {
      const k = (u * 0.7 + i / 3) % 1;
      const x = 1250 + i * 190,
        y = 780 - Math.sin(k * Math.PI) * 190 + lift * 240;
      if (k < 0.95)
        S.at(x + k * 120, y, -0.9 + k * 1.9, 1.3, () => {
          S.paper(P('M-34 0Q-8 -20 22 0Q-8 20 -34 0Z'), ['#8fc4e6', '#ffd873', '#f7b3bb'][i], { sh: 6 });
          S.paper(P('M20 0L40 -13V13Z'), ['#8fc4e6', '#ffd873', '#f7b3bb'][i], { sh: 3 });
          S.x.fillStyle = '#2c1e2a';
          S.x.beginPath();
          S.x.arc(-20, -3, 2.6, 0, TAU);
          S.x.fill();
        });
    }
  }
  W(866, 26, 150, 2 + t * 1.3, '#7f5a9c', Math.sin(t * 2) * 6);
  W(948, 28, 170, t * 1.5, '#5a4e94');
};
// ---------- 星海上，他钓起一颗星送给她
X.moon2 = (S, t, u, d) => {
  sky(S, ['#8a8fe0', '#565fbc', '#343f94', '#212a6c', '#141a4a'], 960, 600, 1200);
  const c = { y: lerp(30, -6, ss(0, 5, u)), z: 1 + (0.07 * u) / d, px: 960, py: 600 };
  lay(S, c, 0.1, () => stars(S, 81, 170, t, { h: 760 }));
  C.rings(S, 960, 560, [
    { r: 1000, sq: 0.62, n: 19, seed: 83, c: '#28327a', stars: 30 },
    { r: 1230, sq: 0.66, n: 17, seed: 84, c: '#181f52', stars: 30 },
  ]);
  lay(S, c, 0.5, () => {
    S.paper(wave(960, 790, 4, 80, t * 0.5, 0), '#3b479f', { sh: 12, dy: -4 });
  });
  const cat = beat(284.5);
  const v = t - cat;
  const Bx = 930,
    By = 690 + Math.sin(t * 1.3) * 7;
  lay(S, c, 0.8, () => {
    S.at(Bx, By, Math.sin(t * 1.1) * 0.018, 1, () => {
      S.halo(0, 60, 560, '255,226,150', 0.55);
      const g = ss(0.7, 1.3, v);
      S.at(-120, 56, 0, 3.5, () =>
        M.person(S, {
          w: 'him',
          pose: 'sit',
          look: v < 0 ? -0.7 : 0.8,
          lookY: v < 0 ? 0.5 : 0,
          eye: v > 0.5 ? 'smile' : blink(t) ? 'sleep' : 'open',
          mouth: v > 0 ? 'open' : 'smile',
          hl: v < 0.7 ? [-22, -34] : [-20, -22],
          hr: v < 0.7 ? [-14, -32] : [lerp(-14, 30, g), lerp(-32, -40, g)],
        }),
      );
      S.at(104, 56, 0, 3.5, () =>
        M.person(S, {
          w: 'her',
          pose: 'sit',
          look: -0.6,
          eye: v > 1.4 ? 'heart' : v > 0 ? 'star' : blink(t, 1) ? 'sleep' : 'open',
          mouth: v > 0 ? 'open' : 'smile',
          blush: ss(1, 2, v),
          hl: v > 0.9 ? [-13, -42] : [-9, -22],
          hr: v > 0.9 ? [4, -42] : [9, -22],
        }),
      );
      const p = P(
        'M-400 -120C-330 150 -160 210 0 210C160 210 330 150 400 -120C290 60 130 96 0 96C-130 96 -290 60 -400 -120Z',
      );
      S.glow(p, '#ffe9ae', 0.5);
      S.clip(p, () => {
        S.x.fillStyle = 'rgba(220,160,80,.26)';
        for (const [a, b, q] of [
          [-200, 120, 24],
          [-60, 166, 30],
          [120, 150, 20],
          [260, 60, 18],
        ]) {
          S.x.beginPath();
          S.x.arc(a, b, q, 0, TAU);
          S.x.fill();
        }
      });
      // rod
      if (v < 0.9) {
        const bend = v > -0.5 ? Math.sin(t * 16) * 6 : 0;
        S.alpha(1 - ss(0.6, 0.9, v), () => {
          S.x.strokeStyle = '#e0a86c';
          S.x.lineWidth = 6;
          S.x.lineCap = 'round';
          S.x.beginPath();
          S.x.moveTo(-190, -10);
          S.x.quadraticCurveTo(-330, -190, -470, -190 + bend);
          S.x.stroke();
          S.x.strokeStyle = 'rgba(255,255,255,.6)';
          S.x.lineWidth = 2;
          const ly = lerp(200, -90, ss(-0.2, 0.7, v));
          S.x.beginPath();
          S.x.moveTo(-470, -190 + bend);
          S.x.lineTo(-470, ly);
          S.x.stroke();
          if (v > -0.2)
            S.at(-470, ly + 36, Math.sin(t * 7) * 0.3, 1, () => {
              S.halo(0, 0, 130, '255,230,150', 0.8);
              S.glow(star5(0, 0, 34), '#ffe08a', 1);
            });
          else S.paper(circ(-470, ly, 9), '#e5786c', { sh: 4 });
        });
      } else {
        const x = lerp(-20, 86, ss(0.9, 1.5, v)),
          y = lerp(-90, -34, ss(0.9, 1.5, v)) - Math.sin(ss(0.9, 1.5, v) * Math.PI) * 60;
        S.at(x, y, Math.sin(t * 3) * 0.12, lerp(1, 0.86, ss(0.9, 1.5, v)) + 0.08 * pulse(t), () => {
          S.halo(0, 0, 110, '255,230,150', 0.6);
          S.glow(star5(0, 0, 34), '#ffe08a', 0.55);
        });
      }
    });
  });
  lay(S, c, 1, () => {
    S.paper(wave(960, 876, 6, 90, 1 - t * 0.7, 0), '#2c3785', { sh: 14, dy: -4 });
    const r = rng(4);
    for (let i = 0; i < 12; i++) {
      const ww = (420 - i * 24) * (0.4 + 0.5 * r() + 0.16 * Math.sin(t * 2 + i));
      S.alpha(0.6 * (1 - i / 13), () =>
        S.glow(rect(Bx - ww / 2 + Math.sin(t * 1.5 + i) * 12, 892 + i * 15, ww, 4, 2), '#ffe3a4', 0.7),
      );
    }
    S.paper(wave(960, 968, 7, 110, 2 + t * 0.8, 0), '#1f286a', { sh: 16, dy: -6 });
  });
};
// ---------- 哈尔滨 新年钟声
X.harbin = (S, t, u, d) => {
  sky(S, ['#a9c8ff', '#6f8ae0', '#4756b4', '#2b3580', '#191f56'], 960, 760, 1200);
  const hit = beat(296),
    v = t - hit;
  const c = { x: u * 16, z: 1 + 0.03 * pulse(t) * (v > 0 ? 1 : 0) + u * 0.015, py: 700 };
  lay(S, c, 0.1, () => {
    stars(S, 91, 60, t, { h: 400 });
  });
  [
    [260, 300, 260, '#ffd27a'],
    [620, 170, 300, '#ff9cb4'],
    [1330, 190, 320, '#9be6ff'],
    [1690, 320, 260, '#c5b2ff'],
    [980, 120, 250, '#ffe6a8'],
  ].forEach(([x, y, R, co], i) => firework(S, x, y, R, t - (hit + i * BEAT * 0.5), co, i, 18));
  const g = curve(960, 880 + 3000, 3000);
  lay(S, c, 0.5, () => {
    g.put(S, 250, 2.2, () => D.ice(S, 0, 90, 190, '#8fbde8', '#8fe0ff', 3));
    g.put(S, 1690, 2.2, () => D.ice(S, 0, 90, 200, '#8fbde8', '#8fe0ff', 5));
    g.put(S, 520, 2, () => D.ice(S, 0, 86, 260, '#a5cdf0', '#9be6ff', 4));
    g.put(S, 1420, 2, () => D.ice(S, 0, 86, 270, '#a5cdf0', '#9be6ff', 7));
  });
  lay(S, c, 0.75, () =>
    g.put(S, 960, 1, () => {
      S.paper(
        P('M-190 60V-520L-150 -520V-600H-60L0 -700L60 -600H150V-520H190V60H100V-430Q0 -520 -100 -430V60Z'),
        '#c3e2f8',
        { sh: 24, rim: 0.8 },
      );
      for (let j = 0; j < 8; j++)
        for (const x of [-160, -128, 120, 152])
          S.glow(rect(x - 10, -480 + j * 62, 20, 38, 4), ['#8fe0ff', '#ffc6ea', '#c5b2ff'][j % 3], 0.7);
      S.at(0, -440, Math.sin(((t - hit) * Math.PI) / BEAT / 2) * 0.34 * (u > 0.2 ? 1 : 0.4), 1, () => {
        S.paper(rect(-7, -26, 14, 40), '#8a5a48', { sh: 4 });
        S.halo(0, 90, 210, '255,220,130', 0.55);
        S.paper(P('M-20 6C-70 20 -66 110 -96 146H96C66 110 70 20 20 6Z'), '#f0b445', { sh: 16, rim: 0.7 });
        S.paper(rect(-102, 140, 204, 22, 10), '#d99a30', { sh: 6 });
        S.paper(circ(0, 172, 17), '#c98a2c', { sh: 5 });
      });
      for (let i = 0; i < 4; i++) {
        const k = lin(hit + i * BEAT, hit + i * BEAT + 1.1, t);
        if (k > 0 && k < 1)
          S.alpha((1 - k) * 0.7, () => {
            S.x.strokeStyle = '#ffe9b0';
            S.x.lineWidth = 7 * (1 - k) + 1;
            S.x.beginPath();
            S.x.arc(0, -330, 100 + k * 420, 0, TAU);
            S.x.stroke();
          });
      }
    }),
  );
  S.paper(g.path(0), '#e6f0fb', { sh: 20, dy: -6 });
  S.paper(g.path(-56), '#cfdff4', { sh: 12, dy: -4 });
  for (const x of [90, 1830]) g.put(S, x, 3.4, () => D.pine(S, 0, 90), 20);
  g.put(
    S,
    960,
    1,
    () =>
      pair(S, t, {
        s: 3.6,
        g: 46,
        him: { fit: 'coat', look: 0.3, lookY: -0.8, eye: 'open', mouth: 'open', hl: [-24, -74] },
        her: { fit: 'coat', look: -0.2, lookY: -0.8, eye: v > 0.4 ? 'star' : 'open', mouth: 'big', hr: [23, -70] },
      }),
    40,
  );
  const r = rng(6);
  for (let i = 0; i < 70; i++) {
    const k = 0.5 + r();
    const x = ((r() * 2000 + Math.sin(t + i) * 20 - u * 30 * k + 2000) % 2000) - 40,
      y = ((r() * 1200 + u * 120 * k) % 1200) - 40;
    S.paper(circ(x, y, 3 + k * 4), '#ffffff', { sh: 2, sa: 0.2 });
  }
  S.paper(g.path(-150), '#a9c2e8', { sh: 16, dy: -6 });
};
// ---------- 内场比心
X.show = (S, t, u, d) => {
  sky(S, ['#d98cff', '#8a4fd0', '#4b2c98', '#291a62', '#140e3a'], 960, 330, 1150);
  const hs = ss(0.85, 1.7, u);
  S.x.save();
  S.x.globalCompositeOperation = 'screen';
  for (let i = 0; i < 9; i++) {
    const x = 160 + i * 200,
      a = Math.sin(t * 2.2 + i * 1.3) * 0.32;
    const co = ['255,120,190', '150,140,255', '120,210,255', '255,190,120'][i % 4];
    const g = S.x.createLinearGradient(x, -20, x + Math.sin(a) * 900, 900);
    g.addColorStop(0, `rgba(${co},${0.55 + 0.3 * pulse(t)})`);
    g.addColorStop(1, `rgba(${co},0)`);
    S.x.fillStyle = g;
    S.x.beginPath();
    S.x.moveTo(x - 12, -20);
    S.x.lineTo(x + 12, -20);
    S.x.lineTo(x + Math.sin(a) * 900 + 150, 900);
    S.x.lineTo(x + Math.sin(a) * 900 - 150, 900);
    S.x.fill();
  }
  S.x.restore();
  S.paper(P('M-20 -20H1940V120Q960 40 -20 120Z'), '#241552', { sh: 20 });
  for (let i = 0; i < 30; i++)
    S.glow(circ(40 + i * 64, 70 - Math.sin((i / 29) * Math.PI) * 34, 8 + 4 * pulse(t + i * 0.05)), '#ffe3a4', 1);
  S.paper(P('M180 640Q960 560 1740 640V760H180Z'), '#5c3aa0', { sh: 26 });
  S.paper(P('M180 676Q960 598 1740 676V760H180Z'), '#432a80', { sh: 0 });
  for (let i = 0; i < 24; i++) S.glow(circ(210 + i * 65, 694 - Math.sin((i / 23) * Math.PI) * 56, 6), '#ff9cc8', 1);
  // singer: anonymous paper silhouette
  S.at(960, 612, Math.sin(t * 3) * 0.02, 3.1, () => {
    S.halo(0, -50, 110, '255,230,255', 0.7);
    const f = '#f6e9ff';
    S.paper(P('M-14 0Q-20 -30 -9 -46Q-10 -56 0 -58Q10 -56 9 -46Q20 -30 14 0Z'), f, { sh: 8 });
    S.paper(
      M.limb(
        [
          [-8, -52],
          [-26, -66],
          [-5, -88],
        ],
        3.4,
        3,
      ),
      f,
      { sh: 5 },
    );
    S.paper(
      M.limb(
        [
          [8, -52],
          [26, -66],
          [5, -88],
        ],
        3.4,
        3,
      ),
      f,
      { sh: 5 },
    );
    S.paper(circ(0, -68, 10), f, { sh: 5 });
    S.paper(
      P('M-12 -66Q-14 -82 0 -81Q14 -82 12 -66Q16 -50 9 -50Q12 -66 0 -72Q-12 -66 -9 -50Q-16 -50 -12 -66Z'),
      '#c9a4ec',
      { sh: 3 },
    );
  });
  // the heart flies to her
  if (u > 0.55) {
    const k = ss(0.6, 1.55, u);
    const s = lerp(20, 140, k);
    S.at(
      lerp(960, 1330, k),
      lerp(330, 560, k) - Math.sin(k * Math.PI) * 60,
      Math.sin(u * 6) * 0.06,
      back(0.55, 0.8, u) * (1 + 0.06 * pulse(t)),
      () => {
        S.halo(0, 0, s * 2.4, '255,130,170', 0.7);
        S.glow(heart(0, 0, s), '#ff86a6', 0.65);
      },
    );
  }
  // crowd
  const r = rng(12);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 30; i++) {
      const x = (i + 0.5 * (j % 2)) * 68 + r() * 20 - 20,
        y = 800 + j * 66 + Math.abs(Math.sin(bi(t) * Math.PI + i)) * -10;
      S.paper(circ(x, y, 30), ['#3a2470', '#2f1d60', '#24164e'][j], { sh: 8 });
      S.paper(rect(x - 34, y + 22, 68, 90, 24), ['#3a2470', '#2f1d60', '#24164e'][j], { sh: 0 });
      if (r() < 0.55)
        S.at(x + 26, y - 20, Math.sin(bi(t) * Math.PI + i * 0.3) * 0.35, 1, () =>
          S.glow(rect(-4, -66, 8, 56, 4), ['#ff9cc8', '#9be6ff', '#ffe3a4', '#c5b2ff'][Math.floor(r() * 4)], 0.9),
        );
    }
  S.at(780, 1130, 0, 4.6, () =>
    M.person(S, { w: 'him', look: 0.7, eye: 'smile', mouth: 'open', hl: [-24, -76 + pulse(t) * 4], hr: [21, -32] }),
  );
  const jp = u > 1.1 ? Math.abs(Math.sin((u - 1.1) * 9)) : 0;
  S.at(1090, 1130 - jp * 34, 0, 4.6, () =>
    M.person(S, {
      w: 'her',
      look: -0.1,
      lookY: -0.7,
      eye: u > 1 ? 'heart' : 'star',
      mouth: u > 0.9 ? 'big' : 'open',
      blush: 1,
      hl: [u > 0.95 ? -9 : -23, u > 0.95 ? -60 : -72],
      hr: [u > 0.95 ? 9 : 23, u > 0.95 ? -60 : -72],
    }),
  );
};
// ---------- 屋顶的星空 求婚
X.dome = (S, t, u, d) => {
  sky(S, ['#4a4a9c', '#343a86', '#252b6a', '#181c4c'], 960, 300, 1200);
  const on = ss(0.5, 1.6, u);
  const c = { y: lerp(-20, 26, ss(1.6, 4.6, u)), z: 1 + 0.13 * ss(2.2, 5, u), px: 900, py: 760 };
  lay(S, c, 0.4, () => {
    S.x.save();
    const dome = P('M60 760V420C60 60 420 -140 960 -140C1500 -140 1860 60 1860 420V760Z');
    S.paper(dome, '#2b3278', { sh: 0, rim: 0.2 });
    S.clip(dome, () => {
      S.alpha(on, () => {
        S.at(960, 900, t * 0.03, 1, () => {
          const r = rng(44);
          for (let i = 0; i < 230; i++) {
            const a = r() * TAU,
              q = 260 + r() * 820;
            const x = Math.cos(a) * q * 1.1,
              y = Math.sin(a) * q;
            const k = r();
            S.alpha(0.55 + 0.45 * Math.sin(t * 2 + i), () =>
              S.glow(
                k < 0.2 ? star4(x, y, 8 + r() * 12) : circ(x, y, 1.4 + r() * 2.6),
                k < 0.6 ? '#fff3cf' : '#cfe0ff',
                1,
              ),
            );
          }
          for (let i = 0; i < 5; i++)
            S.halo(
              Math.cos(i * 1.2) * 560,
              Math.sin(i * 1.2) * 560,
              330,
              ['140,110,230', '90,150,240', '200,120,220'][i % 3],
              0.35,
            );
        });
        C.moon(S, 1380, 170, 86, phase(t), -0.5, { h: 4, a: 0.6 });
      });
    });
    S.x.restore();
  });
  lay(S, c, 0.8, () => {
    S.paper(rect(-200, 740, 2400, 500), '#4d3f74', { sh: 16, dy: -6 });
    S.paper(ell(920, 880, 620, 84), '#8a6aa4', { sh: 12 });
    S.paper(ell(920, 876, 560, 68), '#a884ba', { sh: 0 });
    // plushies watching
    S.at(1590, 850, 0, 1.5, () => T.bear(S));
    S.at(1734, 872, 0.06, 1.1, () => T.dog(S));
    S.at(1466, 872, -0.06, 1.1, () => T.panda(S));
    for (let i = 0; i < 7; i++) {
      const x = 180 + i * 62;
      S.at(x, 850 + ((i * 29) % 30), 0, 1, () => {
        S.paper(rect(-9, -30, 18, 34, 4), '#fff1d8', { sh: 5 });
        S.glow(P('M0 -52C7 -42 6 -32 0 -31C-6 -32 -7 -42 0 -52Z'), '#ffcf7a', 1);
        S.halo(0, -40, 60, '255,210,130', 0.5 + 0.1 * Math.sin(t * 9 + i));
      });
    }
    // projector
    S.at(920, 884, 0, 1, () => {
      S.paper(P('M-44 0Q-44 -46 0 -48Q44 -46 44 0Z'), '#f1ece8', { sh: 8 });
      S.glow(ell(0, -44, 18, 7), '#ffeab4', on);
    });
    S.x.save();
    S.x.globalCompositeOperation = 'screen';
    const g = S.x.createLinearGradient(0, 840, 0, -100);
    g.addColorStop(0, `rgba(255,236,180,${0.5 * on})`);
    g.addColorStop(1, 'rgba(200,200,255,0)');
    S.x.fillStyle = g;
    S.x.beginPath();
    S.x.moveTo(908, 842);
    S.x.lineTo(932, 842);
    S.x.lineTo(1620, -200);
    S.x.lineTo(220, -200);
    S.x.fill();
    S.x.restore();
  });
  const kn = u > 2.2;
  lay(S, c, 1, () => {
    S.at(700, 930, 0, 4.1, () =>
      M.person(S, {
        w: 'him',
        pose: kn ? 'kneel' : 'stand',
        look: 0.75,
        lookY: kn ? -0.4 : 0,
        dir: 1,
        eye: blink(t) ? 'sleep' : 'open',
        mouth: u > 3 ? 'open' : 'smile',
        blush: 1,
        bob: kn ? -Math.sin(ss(2.2, 2.5, u) * Math.PI) * 3 : 0,
        hr: kn ? [26, -54] : [20, -30],
        hl: kn ? [21, -48] : [-20, -30],
      }),
    );
    if (kn)
      S.at(850, 770, 0.22, back(2.3, 2.7, u), () => {
        for (const [a, h] of [
          [-46, 120],
          [44, 126],
          [-18, 150],
          [22, 146],
        ])
          D.sunflower(S, a, h);
        for (const [a, b, q] of [
          [-30, -120, 17],
          [6, -152, 19],
          [36, -116, 17],
        ])
          S.paper(smooth(blobPts(a, b, q, 3, 12, a + 60)), '#f7b8c4', { sh: 4 });
        S.paper(P('M-70 -70Q0 -40 70 -70L18 60H-18Z'), '#fff1e0', { sh: 10 });
        S.paper(P('M-22 14Q0 24 22 14L18 30Q0 38 -18 30Z'), '#e5786c', { sh: 3 });
      });
    const m = u > 3.1;
    S.at(1090, 930, 0, 4.1, () =>
      M.person(S, {
        w: 'her',
        look: -0.65,
        lookY: kn ? 0.3 : -0.6,
        eye: m ? 'smile' : u > 1.4 && !kn ? 'star' : 'open',
        mouth: m ? 'open' : kn ? 'o' : 'open',
        blush: ss(2.4, 3.4, u),
        hl: kn ? [-7, -52] : [-18, -27],
        hr: kn ? [7, -52] : [18, -27],
      }),
    );
    if (u > 3.4)
      for (let i = 0; i < 7; i++) {
        const k = ((u - 3.4) * 0.42 + i / 7) % 1;
        S.alpha(Math.sin(k * Math.PI), () =>
          S.at(1000 + Math.sin(i * 2) * 190, 640 - k * 330, ((i % 2) - 0.5) * 0.4, 0.7 + 0.4 * (i % 3) * 0.5, () =>
            S.glow(heart(0, 0, 22), '#ff8fa0', 0.5),
          ),
        );
      }
  });
};
// ---------- 走完这一生：每盏灯下，慢慢变老
X.age = (S, t, u, d) => {
  sky(S, ['#ffd6a0', '#eea08c', '#b0749c', '#5f5296', '#2f3272'], 1250, 800, 1250);
  const pos = lerp(0, 2500, lin(-0.3, d + 0.4, u) * 1);
  const c = { x: pos, z: 1 };
  const g = curve(1700, 900 + 9000, 9000);
  const seas = ['#8fcf9a', '#5fae78', '#e79a4c', '#eef4fb'];
  S.alpha(ss(3, 7, u), () => stars(S, 97, 80, t, { h: 460 }));
  C.moon(S, 1600, 200, 70, phase(t), -0.5, { h: 5, a: 0.55 });
  lay(S, c, 0.12, () => {
    for (let i = 0; i < 5; i++)
      S.paper(ridge(760 - i * 0, 120, i + 70, 240, -400 + i * 600, 400 + i * 600), '#a77aa4', { sh: 10, sa: 0.2 });
  });
  lay(S, c, 0.45, () => {
    for (let i = 0; i < 9; i++) {
      const x = 80 + i * 330,
        s = Math.min(3, Math.floor(i / 2.2));
      const cs = [
        ['#d9799c', '#ec9db6', '#f8c3d0', '#ffe0e6'],
        ['#3f8a62', '#5aa676', '#7fbf8a', '#a5d6a0'],
        ['#c9632f', '#e5843c', '#f2a552', '#ffcb7c'],
        ['#b9c9e2', '#d2deef', '#e8f0fa', '#ffffff'],
      ][s];
      S.at(x, 870, 0, 1, () => D.cherry(S, 0, 400, 100 + i, { trunk: '#6a4a62', cols: cs }));
    }
  });
  const L0 = lay;
  L0(S, c, 1, () => {
    S.paper(rect(-400, 890, 6000, 600), '#6b5a94', { sh: 16, dy: -6 });
    S.paper(rect(-400, 936, 6000, 600), '#4f467f', { sh: 10, dy: -4 });
    const Lp = [
      [182.4, '爱你'],
      [182.72, '陪你'],
      [183.2, '支持你'],
    ];
    for (let i = 0; i < 9; i++) {
      const x = 300 + i * 430;
      S.at(x, 900, 0, 1, () => lampPost(S, 430, 0.35));
    }
    const W = pos + 960;
    const a = lin(1.2, 7.4, u);
    const gr = ss(0.38, 0.95, a);
    const hh = mix('#2b2636', '#e9e6ee', gr),
      hw = mix('#2a2230', '#efecf2', gr);
    const fit = a < 0.3 ? 0 : a < 0.68 ? 1 : 2;
    const ph = (t / BEAT) * Math.PI * lerp(1, 0.72, gr);
    const F = [
      ['jacket', 'hoodie'],
      ['tee', 'dress'],
      ['coat', 'coat'],
    ][fit];
    S.at(W, 934, 0, 1, () =>
      pair(S, t, {
        s: 4.0 * lerp(1, 0.95, gr),
        g: 46,
        walk: ph,
        amp: lerp(0.8, 0.42, gr),
        dir: 1,
        him: {
          fit: F[0],
          hat: false,
          hair: hh,
          look: 0.65,
          eye: gr > 0.6 ? 'smile' : blink(t) ? 'sleep' : 'open',
          lean: gr * 0.05,
          hl: gr > 0.6 ? [-21, -26] : null || [-20, -29],
        },
        her: { fit: F[1], hat: false, hair: hw, look: -0.4, eye: 'smile', lean: gr * 0.04, mouth: 'smile' },
      }),
    );
    if (gr > 0.6)
      S.at(W - 92 - 84, 934, 0, 1, () => {
        S.alpha(ss(0.6, 0.75, gr), () => {
          S.x.strokeStyle = '#a86b45';
          S.x.lineWidth = 9;
          S.x.lineCap = 'round';
          S.x.beginPath();
          S.x.moveTo(-4 + Math.sin(ph) * 10, 0);
          S.x.lineTo(-2, -120);
          S.x.quadraticCurveTo(0, -142, 20, -138);
          S.x.stroke();
        });
      });
  });
  // three promises
  [
    ['爱你', 181.86],
    ['陪你', 182.38],
    ['支持你', 183.02],
  ].forEach(([w, b], i) => {
    const k = back(b, b + 0.35, t);
    if (k > 0)
      S.at(520 + i * 330, 300 + Math.sin(t * 1.4 + i) * 8, (i - 1) * 0.04, k, () => {
        S.halo(0, 0, 230, '255,220,150', 0.5);
        S.x.strokeStyle = 'rgba(255,240,210,.6)';
        S.x.lineWidth = 3;
        S.x.beginPath();
        S.x.moveTo(0, -90);
        S.x.lineTo(0, -420);
        S.x.stroke();
        S.glow(P('M-104 -56Q-110 -92 0 -92Q110 -92 104 -56V50Q110 88 0 88Q-110 88 -104 50Z'), '#ffd98c', 0.45);
        S.paper(rect(-64, -104, 128, 18, 6), '#c9604a', { sh: 4 });
        S.paper(rect(-64, 82, 128, 18, 6), '#c9604a', { sh: 4 });
        text(S, w, 0, 0, w.length > 2 ? 56 : 68, '#8a3a34');
      });
  });
};
// ---------- 小满：持证上岗
X.cert = (S, t, u, d) => {
  sky(S, ['#fff3cf', '#ffdf9c', '#f7bd7c', '#dd8f72'], 960, 480, 1200);
  const c = { x: u * 10, z: 1 + u * 0.014 };
  lay(S, c, 0.2, () => {
    S.glow(circ(1520, 210, 1), '#fff', 0);
    C.moon(S, 1500, 230, 110, phase(t), -0.5, { h: 3.4, a: 0.5, dark: 'rgba(255,255,255,.35)' });
  });
  // wheat = 小满
  for (let j = 0; j < 3; j++)
    lay(S, c, 0.5 + j * 0.25, () => {
      for (let i = 0; i < 34; i++) {
        const x = -60 + i * 62 + j * 22,
          h = 230 + ((i * 37 + j * 50) % 90);
        S.at(x, 1130 + j * 24, Math.sin(t * 1.5 + i * 0.4 + j) * 0.05, 1, () => {
          S.paper(P(`M-3 0Q4 ${-h * 0.6} 0 ${-h}H4Q9 ${-h * 0.6} 3 0Z`), ['#d9a54a', '#e6b655', '#c99238'][j], {
            sh: 4,
            rw: 1,
          });
          for (let k = 0; k < 6; k++)
            for (const s of [-1, 1])
              S.paper(ell(s * 9 + 2, -h - 10 + k * 17, 6.5, 12, s * 0.5), ['#e9ba5a', '#f5cc6c', '#dba645'][j], {
                sh: 3,
                rw: 1,
              });
        });
      }
    });
  const bk = (x, y, r, k, c1) =>
    S.at(x, y, r, Math.max(0.01, k), () => {
      S.paper(rect(-150, -206, 300, 412, 14), '#c8323a', { sh: 26 });
      S.paper(rect(-134, -190, 268, 380, 10), '#d9444a', { sh: 0, rim: 0.3 });
      S.halo(0, -60, 120, '255,220,140', 0.3);
      S.glow(P('M-52 -60a34 34 0 0 1 52 -30a34 34 0 0 1 52 30q0 44 -52 76q-52 -32 -52 -76Z'), '#ffd873', 0.15);
      text(S, '结婚证', 0, 92, 62, '#ffe39a');
    });
  const a = back(0.25, 0.75, u),
    b = back(0.55, 1.05, u);
  S.at(560, 1000, 0, 4.7, () =>
    M.person(S, {
      w: 'him',
      fit: 'tee',
      look: 0.6,
      eye: u > 1.2 ? 'smile' : 'open',
      mouth: 'open',
      blush: 0.7,
      hr: [23, -70 + pulse(t) * 3],
      hl: [-20, -29],
      post: () => badge(S, 0, -40, '老公'),
    }),
  );
  S.at(1360, 1000, 0, 4.7, () =>
    M.person(S, {
      w: 'her',
      fit: 'dress',
      look: -0.6,
      eye: 'smile',
      mouth: 'open',
      blush: 0.7,
      hl: [-22, -68 + pulse(t + 0.1) * 3],
      hr: [19, -27],
      post: () => badge(S, 0, -37, '老婆'),
    }),
  );
  bk(806, 390, -0.1 + Math.sin(t) * 0.01, a);
  bk(1138, 400, 0.09 + Math.sin(t + 1) * 0.01, b);
  if (t > beat(328))
    S.at(972, 716, -0.16, lerp(2.2, 1, out(beat(328), beat(328) + 0.18, t)), () =>
      S.alpha(cl((t - beat(328)) * 8), () => {
        S.x.strokeStyle = '#c8323a';
        S.x.lineWidth = 8;
        S.x.beginPath();
        S.x.arc(0, 0, 92, 0, TAU);
        S.x.stroke();
        S.x.lineWidth = 3;
        S.x.beginPath();
        S.x.arc(0, 0, 80, 0, TAU);
        S.x.stroke();
        text(S, '小满', 0, -12, 58, '#c8323a');
        text(S, CFG.stampNote, 0, 40, 24, '#c8323a');
      }),
    );
  if (u > 2.2) confetti(S, 5, 60, t, 184.1 + 2.2, { x: 972, y: 800, v: 900 });
};
function badge(S, x, y, w) {
  S.x.strokeStyle = '#4a6fd0';
  S.x.lineWidth = 1.3;
  S.x.beginPath();
  S.x.moveTo(-7, -59);
  S.x.lineTo(x, y - 7);
  S.x.lineTo(7, -59);
  S.x.stroke();
  S.paper(rect(x - 9.5, y - 7, 19, 15, 2), '#ffffff', { sh: 3, rw: 0.5 });
  S.paper(rect(x - 9.5, y - 7, 19, 4.4, 2), '#4a6fd0', { sh: 0, rw: 0.3 });
  text(S, '上岗证', x, y - 4.7, 3.1, '#fff');
  text(S, w, x, y + 2.8, 6.6, '#c8323a');
}
// ---------- 两个社恐的婚礼
X.wed = (S, t, u, d) => {
  const pk = ss(1.55, 2.05, u),
    happy = ss(2.25, 2.7, u),
    op = ss(1.9, 3.5, u);
  const z = lerp(1.62, 1, op),
    cx = 960,
    cy = lerp(600, 540, op),
    FL = 800;
  const X0 = S.x;
  C.bg(S, 960, lerp(560, 470, op), ['#ffe3c6', '#eab694', '#b87866', '#74464a', '#3a222e'], 1250);
  S.at(960, 540, 0, z, () =>
    S.at(-cx, -cy, 0, 1, () => {
      // ribbed vault with light strips
      S.paper(P('M330 900V560C330 250 640 96 960 96S1590 250 1590 560V900Z'), '#b9795f', { sh: 0, rim: 0.2 });
      S.clip(P('M330 900V560C330 250 640 96 960 96S1590 250 1590 560V900Z'), () => {
        for (let i = 0; i < 13; i++) {
          X0.strokeStyle = `rgba(255,214,150,${0.16 + 0.1 * (i % 3)})`;
          X0.lineWidth = 2.5;
          X0.beginPath();
          X0.ellipse(960, 900, 150 + i * 60, 120 + i * 66, 0, Math.PI, 0);
          X0.stroke();
        }
        for (let i = 0; i < 15; i++) {
          const a = Math.PI + ((i + 0.5) / 15) * Math.PI;
          X0.strokeStyle = 'rgba(90,40,40,.16)';
          X0.beginPath();
          X0.moveTo(960, 900);
          X0.lineTo(960 + Math.cos(a) * 1000, 900 + Math.sin(a) * 1000);
          X0.stroke();
        }
      });
      S.paper(P('M560 900V690C600 560 780 500 960 500S1320 560 1360 690V900Z'), '#f2c8ab', { sh: 16, sa: 0.3 });
      const rib = (k, c) => {
        const p = new Path2D();
        p.rect(-900, -900, 3700, 1800);
        p.moveTo(960 + 630 + k * 105, 900);
        p.lineTo(960 + 630 + k * 105, 560 - k * 10);
        p.bezierCurveTo(960 + 630 + k * 105, 250 - k * 105, 960 + 320 + k * 52, 96 - k * 92, 960, 96 - k * 92);
        p.bezierCurveTo(
          960 - 320 - k * 52,
          96 - k * 92,
          960 - 630 - k * 105,
          250 - k * 105,
          960 - 630 - k * 105,
          560 - k * 10,
        );
        p.lineTo(960 - 630 - k * 105, 900);
        p.closePath();
        S.paper(p, c, { sh: 30, sa: 0.45, rule: 'evenodd', rim: 0.25 });
        const q = new Path2D();
        q.moveTo(960 - 650 - k * 105, 900);
        q.lineTo(960 - 650 - k * 105, 560 - k * 10);
        q.bezierCurveTo(960 - 650 - k * 105, 235 - k * 105, 960 - 330 - k * 52, 74 - k * 92, 960, 74 - k * 92);
        q.bezierCurveTo(
          960 + 330 + k * 52,
          74 - k * 92,
          960 + 650 + k * 105,
          235 - k * 105,
          960 + 650 + k * 105,
          560 - k * 10,
        );
        q.lineTo(960 + 650 + k * 105, 900);
        for (const [g, a, lw] of [
          [X0, 0.35, 20],
          [X0, 1, 8],
          [S.gx, 1, 9],
        ]) {
          g.save();
          g.globalAlpha = a * (0.85 + 0.15 * pulse(t));
          g.strokeStyle = lw > 10 ? '#ffcf96' : '#fff0d6';
          g.lineWidth = lw;
          g.stroke(q);
          g.restore();
        }
      };
      rib(0, '#a06a62');
      rib(1, '#875654');
      rib(2, '#6c4248');
      // the galaxy
      S.at(960, 372, -0.35, 1, () => {
        S.halo(0, 0, 430, '255,214,140', 0.45 + 0.25 * happy);
        D.spiral(S, 292, t * 0.22, { tt: t });
        S.glow(circ(0, 0, 17), '#fff3cf', 1);
      });
      // spotlights
      X0.save();
      X0.globalCompositeOperation = 'screen';
      X0.globalAlpha = lerp(0.62, 0.18, happy) * cl(u * 5);
      for (const s of [-1, 1]) {
        const g = X0.createLinearGradient(960 + s * 620, 60, 960, FL);
        g.addColorStop(0, 'rgba(255,248,220,.9)');
        g.addColorStop(1, 'rgba(255,240,200,.12)');
        X0.fillStyle = g;
        X0.beginPath();
        X0.moveTo(960 + s * 610, 40);
        X0.lineTo(960 + s * 640, 40);
        X0.lineTo(960 + s * 20 + 250, FL);
        X0.lineTo(960 + s * 20 - 250, FL);
        X0.fill();
      }
      X0.restore();
      // copper calla lilies
      for (const s of [-1, 1])
        S.at(960, FL, 0, 1, () => {
          const go = () => {
            for (let i = 0; i < 52; i++) {
              const r = rng(i * 7 + 3);
              const x = 430 + (((i * 61) % 52) / 52) * 660 + r() * 20,
                row = i / 52,
                h = (150 + Math.max(0, x - 430) * 0.44) * (1.12 - 0.62 * row) + r() * 60;
              const sw = Math.sin(t * 0.9 + i) * 0.012;
              S.at(x, 6, sw, 1, () => {
                const c = ['#8e4630', '#a9573a', '#733528', '#bd6c46'][i % 4];
                S.paper(
                  P(`M-2.5 0Q${6 - (i % 12)} ${-h * 0.5} -2 ${-h}H3Q${10 - (i % 12)} ${-h * 0.5} 3 0Z`),
                  '#4d2a28',
                  { sh: 3, rw: 0.8, rim: 0.2 },
                );
                S.at(0, -h, ((i % 5) - 2) * 0.16, 1, () => {
                  S.paper(P('M-3 14C-10 -10 -34 -26 -30 -52C-8 -44 14 -56 32 -48C30 -22 10 -8 4 14Z'), c, {
                    sh: 7,
                    rim: 0.55,
                  });
                  S.paper(P('M-30 -52C-8 -44 14 -56 32 -48C18 -34 -14 -32 -30 -52Z'), mix(c, '#e9a06c', 0.4), {
                    sh: 0,
                    rim: 0.3,
                  });
                  S.paper(P('M-2 -40L2 -56L6 -40Z'), '#ffd27a', { sh: 0, rw: 0.6 });
                });
              });
            }
          };
          s > 0 ? go() : S.flip(go);
        });
      S.paper(rect(-900, FL, 3720, 900), '#c08a72', { sh: 0, rim: 0 });
      // bride left, groom right, like the day itself
      const sh = (1 - pk) * Math.sin(t * 30) * 0.7,
        dn = (1 - pk) * 20,
        cl2 = (1 - pk) * 30;
      const s = 3.75;
      S.k = 1.2;
      S.at(866 + cl2 - sh, FL + 4, 0, s, () =>
        S.paper(P('M-20 -34C-44 -20 -70 -6 -104 1Q-60 8 10 3Z'), '#fbf1e6', { sh: 6, rw: 1 }),
      );
      S.at(1054 - cl2 + sh, FL + 4 + dn, (1 - pk) * -0.05, s, () =>
        M.person(S, {
          w: 'him',
          fit: 'suit',
          look: lerp(-0.1, -0.7, happy),
          eye: pk < 0.5 ? 'worry' : happy > 0.5 ? 'smile' : 'wide',
          mouth: pk < 0.5 ? 'wavy' : happy > 0.5 ? 'smile' : 'o',
          blush: 1,
          hl: happy > 0.5 ? [-26, -33] : [-16, -42],
          hr: [19, -29],
        }),
      );
      S.at(866 + cl2 - sh, FL + 4 + dn, (1 - pk) * 0.05, s, () =>
        M.person(S, {
          w: 'her',
          fit: 'gown',
          noglass: 1,
          look: lerp(0.1, 0.65, happy),
          eye: pk < 0.5 ? 'worry' : happy > 0.5 ? 'smile' : 'wide',
          mouth: pk < 0.5 ? 'wavy' : happy > 0.5 ? 'open' : 'o',
          blush: 1,
          hr: happy > 0.5 ? [24, -33] : [13, -40],
          hl: happy > 0.5 ? [-6, -36] : [-10, -40],
        }),
      );
      if (pk < 1)
        for (let i = 0; i < 4; i++) {
          const k = (u * 1.3 + i / 4) % 1;
          S.alpha((1 - k) * (1 - pk), () => sweat(S, [760, 1160, 742, 1184][i], 470 + k * 70 + dn, 1.5));
        }
      // the bouquet: first a shield, then just flowers
      S.at(lerp(960, 846, pk), lerp(585, FL - 128, pk) + Math.sin(t * 2) * 2, 0, lerp(1.35, 0.5, pk), () => {
        const r = rng(3);
        const cs = ['#ffe3a0', '#fff8ea', '#f7c37a', '#ffd98c', '#f3b0a0'];
        S.paper(P('M-44 60L44 60L20 160H-20Z'), '#fffaf2', { sh: 8 });
        for (let i = 0; i < 26; i++) {
          const a = i * 2.4,
            q = 24 * Math.sqrt(i);
          S.paper(smooth(blobPts(Math.cos(a) * q, Math.sin(a) * q * 0.86, 27 + r() * 8, 4, 14, i + 9)), cs[i % 5], {
            sh: 6,
            sa: 0.28,
          });
        }
        for (const [a, b] of [
          [-108, 10],
          [110, 16],
          [-74, 72],
          [80, 74],
        ])
          S.paper(ell(a, b, 34, 12, a > 0 ? 0.6 : 2.5), '#9fb37c', { sh: 4 });
      });
      S.k = 1;
      if (happy > 0) S.at(962, 300 - 0, 0, back(2.6, 2.95, u) * (1 + 0.1 * pulse(t)), () => {});
    }),
  );
  // mirror floor
  const fy = Math.round((FL - cy) * z + 540),
    h = 1080 - fy;
  if (h > 2) {
    for (const [g, a] of [
      [S.x, 0.62],
      [S.gx, 0.5],
    ]) {
      g.save();
      g.beginPath();
      g.rect(0, fy, 1920, h);
      g.clip();
      g.translate(0, fy * 2);
      g.scale(1, -1);
      g.globalAlpha = a;
      g.drawImage(g === S.x ? S.c : S.g, 0, 0);
      g.restore();
    }
    const g = S.x.createLinearGradient(0, fy, 0, 1080);
    g.addColorStop(0, 'rgba(255,226,190,.22)');
    g.addColorStop(0.25, 'rgba(120,70,66,.10)');
    g.addColorStop(1, 'rgba(50,26,36,.72)');
    S.x.fillStyle = g;
    S.x.fillRect(0, fy, 1920, h);
    S.glow(rect(0, fy - 1, 1920, 2.5), 'rgba(255,236,205,.55)', 0.4);
  }
  // golden bokeh drifting over the mirror
  const r = rng(41);
  for (let i = 0; i < 74; i++) {
    const k = r();
    const x = r() * 1960 - 20 + Math.sin(t * 0.6 + i) * 16,
      y = 1100 - k * k * 330 - ((u * 22 * (0.5 + r())) % 60),
      R = 6 + r() * 22 * (1 - k * 0.6);
    S.alpha((0.25 + 0.6 * op) * (0.35 + 0.5 * r()) * (0.7 + 0.3 * Math.sin(t * 2.2 + i)), () => {
      S.glow(circ(x, y, R), i % 4 ? '#ffdf94' : '#fff3cf', 0.55);
    });
  }
  // camera flashes while they hide
  if (u < 2.6)
    for (let i = 0; i < 7; i++) {
      const f = (u * 1.7 + i * 0.37) % 1;
      if (f < 0.16)
        S.glow(
          star4(
            [240, 520, 1500, 1720, 360, 1640, 1250][i],
            [860, 940, 900, 820, 760, 980, 960][i],
            60 * (1 - f / 0.16) + 10,
          ),
          '#fffdf2',
          1,
        );
    }
  if (u > 2.4) {
    petals(S, 57, 30, t, { s: 1.5, vx: -14, vy: 80, cols: ['#ffe9c8', '#ffd9a0', '#fff6e6'] });
    confetti(S, 15, 54, t, 188.85 + 2.4, {
      x: 960,
      y: 760,
      v: 1000,
      cols: ['#ffe3a0', '#f3c06a', '#fff6e2', '#f3b0a0'],
    });
  }
};
// ---------- 敦煌：鸣沙山万人合唱
X.dune = (S, t, u, d) => {
  const rise = ss(4.0, 6.2, u);
  sky(
    S,
    [
      mix('#ffc98a', '#8f7ac0', ss(0, 5, u)),
      mix('#dd8a80', '#5a5cb0', ss(0, 5, u)),
      mix('#8a669c', '#333f92', ss(0, 5, u)),
      mix('#4a4486', '#212a6c', ss(0, 5, u)),
      '#151a48',
    ],
    960,
    860,
    1250,
  );
  const c = { x: u * 14, y: lerp(70, -150, ss(3.6, 7.4, u)), z: 1.04 };
  lay(S, c, 0.12, () => {
    S.alpha(ss(0.5, 3, u), () => stars(S, 101, 210, t, { y: -240, h: 900, s: 1.15 }));
    C.moon(S, 1490, 150, 78, phase(t), -0.5, { h: 5, a: 0.6 });
  });
  lay(S, c, 0.3, () => {
    S.paper(
      P('M-300 1300V700Q120 420 560 640Q900 380 1300 620Q1640 470 2300 720V1300Z'),
      mix('#c98a68', '#6a5a9c', ss(0, 5, u)),
      { sh: 18 },
    );
    S.paper(P('M560 640Q900 380 1300 620Q1000 560 820 740Q700 700 560 640Z'), mix('#a86c5a', '#544a8c', ss(0, 5, u)), {
      sh: 0,
      rim: 0,
    });
  });
  lay(S, c, 0.5, () => {
    S.paper(P('M-300 1400V800Q300 600 860 760Q1400 600 2300 830V1400Z'), mix('#dba06c', '#8570a4', ss(0, 5, u)), {
      sh: 18,
    });
    // 月牙泉
    S.at(470, 850, 0, 1, () => {
      S.halo(0, 10, 260, '150,230,240', 0.5);
      S.glow(P('M-190 -30Q-10 90 200 -44Q20 34 -190 -30Z'), '#9fe6f0', 0.55);
      S.at(150, -40, 0, 1, () => D.pagoda(S, 0, 150, '#a4483c', 1));
      for (let i = 0; i < 4; i++) S.at(-170 + i * 30, -20, 0, 1, () => D.pine(S, 0, 54 + i * 6, '#4d7f6d', false));
    });
    S.at(1300, 752, 0, 1.5, () => D.stage(S, 0, 220, 150));
    for (let i = 0; i < 4; i++) {
      S.x.save();
      S.x.globalCompositeOperation = 'screen';
      const a = -0.7 + i * 0.45 + Math.sin(t * 1.2 + i) * 0.16;
      const g = S.x.createLinearGradient(1300, 640, 1300 + Math.sin(a) * 900, 640 - Math.cos(a) * 900);
      g.addColorStop(0, 'rgba(255,220,170,.45)');
      g.addColorStop(1, 'rgba(255,220,170,0)');
      S.x.fillStyle = g;
      S.x.beginPath();
      S.x.moveTo(1294, 640);
      S.x.lineTo(1306, 640);
      S.x.lineTo(1300 + Math.sin(a + 0.05) * 900, 640 - Math.cos(a + 0.05) * 900);
      S.x.lineTo(1300 + Math.sin(a - 0.05) * 900, 640 - Math.cos(a - 0.05) * 900);
      S.x.fill();
      S.x.restore();
    }
  });
  // sea of phone lights, some rise and become stars
  lay(S, c, 0.75, () => {
    S.paper(P('M-300 1500V900Q400 800 1000 880Q1500 820 2300 900V1500Z'), mix('#e9b67c', '#a084ae', ss(0, 5, u)), {
      sh: 18,
    });
    const r = rng(33);
    for (let i = 0; i < 460; i++) {
      const x = -100 + r() * 2100,
        k = r(),
        y = 880 + Math.pow(k, 1.2) * 250,
        f = r();
      const sw = Math.sin(bi(t) * Math.PI + x * 0.01) * 7;
      const up = i % 5 === 0 ? rise * (0.35 + f * 0.65) * 760 : 0;
      const a = ss(0.7 + f * 1.6, 1.1 + f * 1.6, u);
      S.alpha(a * (0.7 + 0.3 * Math.sin(t * 4 + i)), () =>
        S.glow(
          up > 20 ? star4(x + sw + Math.sin(u + i) * 20, y - up, 6 + f * 7) : circ(x + sw, y, 2.4 + k * 4.6),
          ['#ffe9b4', '#fff6e0', '#ffd08a', '#cfe3ff'][i % 4],
          1,
        ),
      );
    }
  });
  // the stars clap
  if (u > 4.3) {
    const r = rng(9);
    for (let i = 0; i < 9; i++) {
      const x = 230 + i * 180 + r() * 40,
        y = 130 + r() * 330;
      const k = back(4.3 + i * 0.12, 4.7 + i * 0.12, u);
      const a = Math.abs(Math.sin(bi(t) * Math.PI * 2 + i * 0.4));
      S.at(x, y - c.y * 0.2, Math.sin(t + i) * 0.08, Math.max(0.01, k) * 1.1, () => {
        S.halo(0, 0, 110, '255,230,160', 0.6);
        S.glow(star5(0, 0, 32), '#ffe08a', 0.6);
        S.x.fillStyle = '#6a4a3a';
        for (const s of [-1, 1]) {
          S.x.beginPath();
          S.x.arc(s * 7, -2, 2.6, 0, TAU);
          S.x.fill();
        }
        S.x.strokeStyle = '#6a4a3a';
        S.x.lineWidth = 2;
        S.x.beginPath();
        S.x.arc(0, 3, 5, 0.2, Math.PI - 0.2);
        S.x.stroke();
        for (const s of [-1, 1]) S.paper(circ(s * (4 + a * 13), 20, 6.5), '#fff3cf', { sh: 2, rw: 0.7 });
      });
    }
  }
  lay(S, c, 1, () => {
    S.at(840, 1130, 0, 1, () => {
      pair(S, t, {
        s: 3.9,
        g: 46,
        him: { back: 1, hl: [-24, -74 + Math.sin(bi(t) * Math.PI) * 4] },
        her: { back: 1, hr: [23, -68 + Math.sin(bi(t) * Math.PI) * 4], tilt: ss(3, 4.5, u) * -0.12 },
      });
      for (const [x, y] of [
        [-184, -292],
        [186, -276],
      ]) {
        S.halo(x, y, 60, '255,235,180', 0.8);
        S.glow(rect(x - 9, y - 16, 18, 30, 3), '#fff3cf', 1);
      }
    });
  });
};
// ---------- 副歌3 全景
X.pl3 = (S, t, u, d) => {
  const a = -0.35 + u * 0.05;
  const [mx, my] = moonOrbit(a);
  space(S, { pal: 'dusk', pal2: 'indigo', mix: ss(5, 10, u) * 0.6, t, X: 700, z: lerp(1.35, 1, out(0, 1.6, u)) });
  orbit(S);
  C.moon(S, mx, my, 102, phase(t), -0.5, { h: 4.4, a: 0.62 });
  planet(S, {
    X: 700,
    Y: 556,
    s: lerp(1.5, 1, out(0, 1.6, u)),
    rot: -250 + u * 6.2,
    t,
    grow: {
      city: 1,
      sakura: 1,
      sea: 1,
      rose: 1,
      ice: lin(0.1, 1.3, u),
      stage: lin(0.7, 1.9, u),
      wed: lin(1.3, 2.5, u),
      dune: lin(1.9, 3.3, u),
    },
    heartGlow: ss(4.6, 6.5, u) * (1.05 + 0.2 * Math.sin(t * 3)),
    couple: (on) =>
      on(
        281,
        () =>
          pair(S, t, {
            s: 0.92,
            g: 46,
            him: { look: 0.6, eye: 'smile' },
            her: { eye: 'smile', mouth: 'open', hr: [23, -68] },
          }),
        1,
        4,
      ),
  });
  A.drizzle(S, t, u, 4.3, d, mx, my, 700, 556);
};
// ---------- 副歌3：滑沙，再被月亮气球接走
X.slide3 = (S, t, u, d) => {
  S.at(0, 56, 0, 1, () => slide3(S, t, u, d));
};
const slide3 = (S, t, u, d) => {
  const J = u - 6.0;
  S.x.save();
  S.x.translate(0, -56);
  S.gx.save();
  S.gx.translate(0, -56);
  sky(S, ['#fff0c4', '#ffcb90', '#f09a86', '#b0719c', '#5c5096'], 1350, 520, 1250);
  clouds(S, 250, 111, 6, '#ffdcb8', t, 10, 1.4, { sa: 0.2 });
  lay(S, {}, 0.2, () => S.glow(circ(1500, 330, 90), '#ffe9b0', 0.7));
  S.x.restore();
  S.gx.restore();
  S.paper(P('M-100 1200V620Q400 380 900 560Q1300 420 2020 640V1200Z'), '#e2a676', { sh: 16 });
  const st = 2.6;
  const k = u < st ? 0 : Math.pow(lin(st, 6.0, u), 1.35);
  const px = (q) => lerp(260, 1330, q),
    py = (q) => 330 + Math.sin(q * Math.PI * 0.5) * 430 + (q > 0.86 ? -(q - 0.86) * 560 : 0);
  S.paper(
    P(
      'M-100 1300V318Q200 300 330 356Q700 520 960 700Q1130 800 1240 746Q1310 706 1370 700L1390 760Q1380 1000 1420 1300Z',
    ),
    '#d18c5c',
    { sh: 26 },
  );
  S.paper(P('M-100 1300V360Q220 340 360 420Q700 590 940 770Q1120 880 1290 800L1330 1300Z'), '#e9b67c', { sh: 8 });
  for (let i = 0; i < 7; i++) {
    S.x.strokeStyle = 'rgba(140,80,50,.18)';
    S.x.lineWidth = 4;
    S.x.beginPath();
    S.x.moveTo(-60, 480 + i * 110);
    S.x.quadraticCurveTo(400, 520 + i * 110, 980, 920 + i * 80);
    S.x.stroke();
  }
  const hold = u > 4.9;
  const s = 3.3;
  let x, y, r;
  if (J < 0) {
    const qx = k;
    x = px(qx);
    const f = (q) => {
      const X0 = px(q);
      return X0 < 330
        ? 340
        : X0 < 960
          ? 356 + Math.pow((X0 - 330) / 630, 1.05) * 344
          : X0 < 1240
            ? 700 + Math.sin(((X0 - 960) / 280) * Math.PI * 0.62) * 62
            : 746 - (X0 - 1240) * 0.36;
    };
    y = f(qx);
    r = Math.atan2(
      f(Math.min(1, qx + 0.03)) - f(Math.max(0, qx - 0.01)),
      px(Math.min(1, qx + 0.03)) - px(Math.max(0, qx - 0.01)),
    );
  } else {
    const q = cl(J / 1.15);
    x = lerp(1330, 1452, q);
    y = lerp(714, 722, q) - Math.sin(q * Math.PI) * 330;
    r = -0.35 * (1 - q);
  }
  const by3 = J > 0 ? lerp(1250, 560, ss(0, 1.5, J)) - Math.max(0, J - 1.4) * 70 : 0,
    bx3 = 1500 - 60 * ss(0, 1.5, J);
  if (J > 0 && J <= 1.15)
    S.at(bx3, by3, 0, 0.95, () => {
      C.moon(S, 0, -250, 190, phase(t), -0.3, { h: 2.4, a: 0.5, dark: 'rgba(190,180,220,.55)' });
      S.x.strokeStyle = 'rgba(255,240,210,.8)';
      S.x.lineWidth = 2.5;
      for (const a of [-1, -0.4, 0.4, 1]) {
        S.x.beginPath();
        S.x.moveTo(Math.sin(a) * 182, -250 + Math.cos(a) * 184 - (Math.abs(a) > 0.9 ? 18 : 0));
        S.x.lineTo(a * 96, 48);
        S.x.stroke();
      }
    });
  const zs = J > 0 ? lerp(1, 0.66, ss(0.35, 1.1, J)) : 1;
  if (J < 1.15)
    S.at(x, y, r, zs, () => {
      const sit = (o, b) => {
        S.at(-64, -8, 0, s, () => M.person(S, Object.assign({ w: 'him', pose: 'sit', look: 0.6, fit: 'jacket' }, o)));
        S.at(84, -8, 0, s, () => M.person(S, Object.assign({ w: 'her', pose: 'sit', look: 0.6, fit: 'hoodie' }, b)));
      };
      sit(
        u < st
          ? { eye: 'worry', mouth: 'wavy', hl: [-10, -28], hr: [10, -28], bob: Math.sin(t * 34) * 0.5 }
          : hold
            ? { eye: J > 0 ? 'smile' : 'open', mouth: 'big', hl: [-25, -66], hr: [23, -46] }
            : { eye: 'tight', mouth: 'big', hl: [-9, -62], hr: [10, -62] },
        u < st
          ? { eye: 'star', mouth: 'open', look: -0.5, hr: [24, -58], hl: [-19, -20] }
          : hold
            ? { eye: 'smile', mouth: 'open', hl: [-22, -46], hr: [24, -66] }
            : { eye: 'smile', mouth: 'big', hl: [-24, -64], hr: [24, -66] },
      );
      S.paper(P('M-190 -10H180Q220 -14 232 -46L246 -42Q236 6 190 8H-190Z'), '#c9503f', { sh: 12 });
      S.paper(rect(-186, -4, 372, 6, 3), '#ffd873', { sh: 0 });
    });
  if (u > st && J < 0)
    for (let i = 0; i < 9; i++) {
      const q = (u * 2.2 + i / 9) % 1;
      puff(
        S,
        x - 120 - q * 190 + Math.sin(i * 3) * 20,
        y - 10 - q * 70 + Math.cos(i * 5) * 20,
        34 + q * 66,
        0.55 * (1 - q),
        '255,226,176',
      );
    }
  if (J > 0.0) {
    const q = ss(0, 1.5, J);
    const by = lerp(1250, 560, q) - Math.max(0, J - 1.4) * 70;
    if (J > 1.15) vehicle(S, t, 'balloon', { x: lerp(1500, 1440, q) - Math.max(0, J - 1.4) * 60, y: by, s: 0.95 });
    else
      S.at(bx3, by3, 0, 0.95, () => {
        S.paper(P('M-110 44H110L92 128Q0 142 -92 128Z'), '#c98a5c', { sh: 16 });
      });
  }
};
// ---------- 躺在沙丘上，星星连成一座房子
X.stars3 = (S, t, u, d) => {
  sky(S, ['#7d86dc', '#4d58b4', '#2f3a8e', '#1d2566', '#121746'], 960, 900, 1300);
  const c = { y: lerp(-40, 30, ss(0, 6, u)), z: 1 + (0.05 * u) / d, py: 300 };
  lay(S, c, 0.1, () => {
    stars(S, 121, 240, t, { y: -80, h: 860, s: 1.1 });
    C.moon(S, 360, 220, 92, phase(t), -0.5, { h: 4.6, a: 0.6 });
  });
  // constellation → home
  const V = [
    [760, 560],
    [760, 330],
    [1000, 150],
    [1240, 330],
    [1240, 560],
    [760, 560],
    [940, 560],
    [940, 420],
    [1060, 420],
    [1060, 560],
    [1240, 560],
  ];
  lay(S, c, 0.3, () => {
    const k = lin(1.4, 6.6, u) * (V.length - 1);
    S.x.lineCap = 'round';
    for (let i = 0; i < V.length - 1; i++) {
      const q = cl(k - i);
      if (q <= 0) break;
      const [a, b] = V[i],
        [e, f] = V[i + 1];
      S.x.strokeStyle = 'rgba(255,232,176,.75)';
      S.x.lineWidth = 4;
      S.x.beginPath();
      S.x.moveTo(a, b);
      S.x.lineTo(lerp(a, e, q), lerp(b, f, q));
      S.x.stroke();
    }
    V.forEach(([a, b], i) => {
      const q = back(0.6 + i * 0.08, 1.1 + i * 0.08, u);
      if (q > 0) {
        S.halo(a, b, 46, '255,230,160', 0.8 * q);
        S.glow(star4(a, b, (15 + (k > i ? 6 * Math.exp(-(k - i) * 1.5) : 0)) * q), '#ffeeb8', 1);
      }
    });
    if (k > V.length - 1.05)
      S.alpha(ss(6.6, 7.6, u), () => {
        S.x.fillStyle = 'rgba(255,226,150,.20)';
        S.x.fill(
          poly([
            [760, 560],
            [760, 330],
            [1000, 150],
            [1240, 330],
            [1240, 560],
          ]),
        );
        S.glow(rect(940, 420, 120, 140), '#ffdf94', 0.4);
        S.halo(1000, 470, 330, '255,220,150', 0.6);
      });
    if (u > 3 && u < 4.4) {
      const q = lin(3, 4.1, u);
      S.alpha(1 - q, () =>
        S.glow(
          M.limb(
            [
              [1620 - q * 520, 80 + q * 200],
              [1660 - q * 520, 64 + q * 200],
              [1760 - q * 520, 26 + q * 200],
            ],
            5,
            0.6,
          ),
          '#fff6d8',
          1,
        ),
      );
    }
  });
  lay(S, c, 0.9, () => {
    S.paper(P('M-300 1400V830Q400 700 980 800Q1500 720 2300 850V1400Z'), '#5e529a', { sh: 20 });
    S.paper(P('M-300 1400V900Q500 800 1100 890Q1600 830 2300 920V1400Z'), '#7a68a8', { sh: 14 });
    // the two, seen from behind, sitting
    S.at(960, 930, 0, 1, () => {
      const l = ss(2.4, 4, u);
      S.at(-84, 0, 0, 3.9, () =>
        M.person(S, {
          w: 'him',
          back: 1,
          pose: 'sit',
          hr: l > 0.3 ? [30, -34] : [20, -20],
          tilt: 0.04 * l,
          lean: 0.02,
        }),
      );
      S.at(76 - l * 16, 0, 0, 3.9, () =>
        M.person(S, { w: 'her', back: 1, pose: 'sit', tilt: -0.16 * l, lean: -0.05 * l }),
      );
      if (l > 0.3)
        S.at(-84, 0, 0, 3.9, () => {
          S.at(0, 13, 0, 1, () =>
            S.paper(
              M.limb(
                [
                  [13, -51],
                  [26, -50],
                  [lerp(20, 46, l), -42],
                ],
                4.4,
                3.8,
              ),
              '#444a70',
              { sh: 4, rw: 0.8, rim: 0.45 },
            ),
          );
        });
    });
    S.paper(P('M-300 1400V960Q600 890 1200 950Q1700 910 2300 980V1400Z'), '#8d79b4', { sh: 14 });
  });
};
