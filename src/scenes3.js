// 3:58 – end
const CFG = require('./config');
const K = require('./kit'),
  { planet, space, hole } = require('./planet'),
  A = require('./scenes1'),
  B = require('./scenes2');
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
const FULL = { city: 1, sakura: 1, sea: 1, rose: 1, ice: 1, stage: 1, wed: 1, dune: 1, home: 1 };
const RW = '#7c3528',
  RW2 = '#9a4a36',
  RW3 = '#5f261f'; // 红木
const sock = (S, c = '#f5f0e4') => S.paper(P('M-12 -34H6V-12Q24 -10 24 0H-12Z'), c, { sh: 5, sa: 0.3 });
// lattice panel, the "red-wood" motif
function lattice(S, x, y, w, h) {
  S.paper(rect(x, y, w, h, 4), RW, { sh: 8 });
  S.paper(rect(x + 8, y + 8, w - 16, h - 16, 2), '#f0d3a6', { sh: 0, rim: 0.1 });
  S.x.strokeStyle = RW;
  S.x.lineWidth = 5;
  S.clip(rect(x + 8, y + 8, w - 16, h - 16), () => {
    const n = Math.max(2, Math.round(w / 46));
    for (let i = 0; i <= n; i++)
      for (let j = 0; j <= Math.round(h / 46); j++) {
        const a = x + 8 + i * 46,
          b = y + 8 + j * 46;
        S.x.strokeRect(a, b, 23, 23);
        S.x.beginPath();
        S.x.moveTo(a + 23, b + 11);
        S.x.lineTo(a + 46, b + 11);
        S.x.moveTo(a + 11, b + 23);
        S.x.lineTo(a + 11, b + 46);
        S.x.stroke();
      }
  });
}
// ---------- 周末没有早上：上午的数字从钟上掉下来
X.nomorn = (S, t, u, d) => {
  sky(S, ['#fff2cf', '#ffdca4', '#f6bb8c', '#d99a86'], 1200, 420, 1250);
  const c = { z: 1 + u * 0.02 };
  lay(S, c, 1, () => {
    S.paper(rect(-50, 800, 2100, 400), '#d9a06c', { sh: 10, dy: -4 });
    S.at(620, 420, 0, back(0, 0.4, u), () => {
      S.halo(0, 0, 470, '255,245,210', 0.6);
      S.paper(circ(0, 0, 300), RW2, { sh: 30 });
      S.paper(circ(0, 0, 266), '#fffaf0', { sh: 0 });
      S.x.fillStyle = 'rgba(120,130,170,.16)';
      S.x.beginPath();
      S.x.moveTo(0, 0);
      S.x.arc(0, 0, 262, (Math.PI * 5) / 6, Math.PI * 1.5);
      S.x.fill();
      for (let h = 1; h <= 12; h++) {
        const a = (h / 12) * TAU - Math.PI / 2;
        const fall = h >= 7 && h <= 11;
        const f = fall ? Math.max(0, t - (239.75 + (h - 7) * 0.14)) : 0;
        S.at(
          Math.cos(a) * 214 + (fall ? f * (h - 9) * 50 : 0),
          Math.sin(a) * 214 + f * f * 1500,
          f * (h % 2 ? 5 : -5),
          1,
          () => text(S, String(h), 0, 0, 54, fall ? '#8a90b4' : '#5a3a40'),
        );
      }
      const hr = lerp(6.6, 12, ss(0.3, 2.0, u));
      S.at(0, 0, (hr / 12) * TAU, 1, () => S.paper(rect(-8, -140, 16, 160, 8), '#5a3a40', { sh: 8 }));
      S.at(0, 0, hr * TAU, 1, () => S.paper(rect(-5, -206, 10, 232, 5), '#d9503f', { sh: 8 }));
      S.paper(circ(0, 0, 17), '#d9503f', { sh: 4 });
    });
    // her: a lump under the quilt
    S.at(1330, 860, 0, 1, () => {
      S.paper(rect(-390, -250, 60, 330, 14), RW, { sh: 14 });
      S.paper(rect(330, -150, 50, 230, 12), RW, { sh: 14 });
      S.paper(rect(-370, -20, 730, 86, 14), RW2, { sh: 16 });
      S.paper(rect(-350, -86, 700, 86, 26), '#fff6e6', { sh: 8 });
      S.paper(P('M-330 -80Q-330 -152 -240 -152H-150Q-70 -150 -70 -80Z'), '#dfe8f8', { sh: 8 });
      const br = 1 + 0.02 * Math.sin(t * 3);
      S.at(-190, -98, -1.32, 2.7, () =>
        S.at(0, 73, 0, 1, () => {
          M.headHer(S, { w: 'her', eye: 'sleep', mouth: u > 1.2 ? 'o' : 'flat', noglass: 1, blush: 0.3 });
        }),
      );
      S.paper(
        P(`M-140 0C-150 ${-150 * br} -10 ${-230 * br} 140 ${-200 * br}C300 ${-180 * br} 350 -70 350 0Z`),
        '#f7c95f',
        { sh: 14 },
      );
      for (const [a, b] of [
        [20, -90],
        [130, -130],
        [220, -70],
        [90, -50],
        [280, -100],
      ])
        S.at(a, b, -0.4, 1, () => S.paper(crescent(17, 0.35), '#fff1cf', { sh: 0 }));
      for (let i = 0; i < 3; i++) {
        const k = (u * 0.7 + i / 3) % 1;
        S.alpha(Math.sin(k * Math.PI), () =>
          text(S, 'Z', -150 + k * 90 + i * 10, -250 - k * 150, 34 + k * 34, '#8a6a90'),
        );
      }
    });
    S.at(1650, 150, 0.04 + Math.sin(t) * 0.01, back(0.2, 0.6, u), () => {
      S.paper(rect(-92, -90, 184, 180, 12), '#fffaf0', { sh: 14 });
      S.paper(rect(-92, -90, 184, 48, 12), '#e5786c', { sh: 0 });
      text(S, '周六', 0, 24, 64, '#d9503f');
    });
  });
};
// ---------- 连人带被子拖出门
X.drag = (S, t, u, d) => {
  const hall = ss(2.25, 2.6, u);
  sky(
    S,
    [mix('#fdf3e4', '#ffe7c0', hall), mix('#f3dcc4', '#f2c294', hall), mix('#d9b7ac', '#c98f86', hall)],
    960,
    420,
    1300,
  );
  const pos = u * 330 + 900 * ss(1.95, 2.75, u);
  const at = (x, fn) => {
    const a = x - pos;
    if (a > -700 && a < 2500) S.at(a, 0, 0, 1, fn);
  };
  for (let i = 0; i < 4; i++)
    at(200 + i * 430, () => {
      const cols = [
        ['#8fc4e6', '#f2cf77'],
        ['#f7b3bb', '#6f72b8'],
        ['#8ccab8', '#e5786c'],
        ['#d8c2f0', '#ffd15c'],
        ['#f0a868', '#4a6fd0'],
      ][i];
      S.paper(rect(-150, 150, 300, 250, 6), RW2, { sh: 18 });
      S.paper(rect(-128, 172, 256, 206, 3), cols[0], { sh: 0 });
      S.clip(rect(-128, 172, 256, 206), () => {
        if (i % 3 == 0) {
          S.paper(circ(30, 290, 64), cols[1], { sh: 8 });
          S.paper(P('M-140 390L-40 250L60 390Z'), '#fff6e6', { sh: 6 });
        } else if (i % 3 == 1) {
          for (let k = 0; k < 5; k++)
            S.paper(circ(-90 + k * 46, 275 + Math.sin(k * 1.4) * 46, 30 - k * 3), k % 2 ? '#fff6e6' : cols[1], {
              sh: 6,
            });
        } else {
          S.paper(P('M-140 330Q-60 230 20 320T160 280V400H-140Z'), cols[1], { sh: 6 });
          S.paper(circ(70, 220, 24), '#fff6e6', { sh: 5 });
        }
      });
      S.paper(rect(-34, 416, 68, 20, 3), '#fffaf0', { sh: 4 });
      S.halo(0, 170, 220, '255,245,210', 0.4);
    });
  at(2560, () => {
    S.paper(rect(-260, 110, 760, 360, 10), '#3f6b5c', { sh: 20 });
    S.paper(rect(-276, 100, 792, 16, 6), RW2, { sh: 5 });
    text(S, '讲 座', 120, 230, 92, '#f3f7ee');
    S.x.strokeStyle = 'rgba(243,247,238,.7)';
    S.x.lineWidth = 5;
    S.x.beginPath();
    S.x.moveTo(-60, 330);
    S.x.quadraticCurveTo(120, 360, 300, 322);
    S.x.stroke();
    S.at(-60, 760, 0, 3.1, () =>
      M.person(S, {
        w: 'him',
        fit: 'suit',
        hair: '#8a8a98',
        look: 0.5,
        eye: 'smile',
        mouth: 'open',
        hr: [25, -62 + Math.sin(t * 8) * 3],
      }),
    );
    S.paper(P('M-150 560H40L20 780H-130Z'), RW, { sh: 14 });
  });
  S.paper(rect(-50, 760, 2100, 400), '#c98f62', { sh: 12, dy: -4 });
  for (let i = 0; i < 16; i++) {
    const x = ((((i * 190 - pos) % 3040) + 6080) % 3040) - 300;
    S.x.strokeStyle = 'rgba(110,60,40,.22)';
    S.x.lineWidth = 3;
    S.x.beginPath();
    S.x.moveTo(x, 764);
    S.x.lineTo(x - 140, 1090);
    S.x.stroke();
  }
  const ph = (t / BEAT) * Math.PI * 2;
  const cape = ss(2.7, 3.1, u);
  S.at(1240, 952, 0, 4.2, () =>
    M.person(S, {
      w: 'him',
      look: lerp(0.8, -0.5, ss(2.9, 3.3, u)),
      dir: 1,
      eye: 'open',
      mouth: 'open',
      walk: ph,
      lean: lerp(0.16, 0.03, cape),
      hl: cape < 0.5 ? [-33, -34] : [-22, -33],
      hr: [22, -48 + Math.sin(ph) * 5],
    }),
  );
  if (cape < 0.5)
    S.at(lerp(860, 890, cape), 930 + Math.abs(Math.sin(ph)) * -7, -0.06 + Math.sin(ph) * 0.02, 1, () => {
      S.paper(P('M-10 -60Q120 -120 238 -170L252 -140Q150 -70 60 -10Z'), '#e9b044', { sh: 8 });
      S.paper(P('M-230 14C-250 -90 -110 -130 20 -108C120 -90 130 0 96 18Z'), '#f7c95f', { sh: 14 });
      for (const [a, b] of [
        [-140, -40],
        [-40, -70],
        [40, -30],
        [-70, -10],
      ])
        S.at(a, b, -0.4, 1, () => S.paper(crescent(15, 0.35), '#fff1cf', { sh: 0 }));
      S.at(-232, -62, -0.42, 3.9, () =>
        S.at(0, 73, 0, 1, () =>
          M.headHer(S, { w: 'her', eye: u < 0.6 ? 'sleep' : 'half', mouth: u < 0.7 ? 'o' : 'wavy', look: 0.3 }),
        ),
      );
      S.paper(P('M-206 16C-216 -30 -190 -74 -150 -92C-120 -60 -120 -20 -140 16Z'), '#ffe0a0', { sh: 6 });
      for (let i = 0; i < 4; i++) puff(S, -330 - i * 50 - ((u * 260 + i * 30) % 60), 4, 26 + i * 7, 0.5, '255,250,235');
    });
  else
    S.at(lerp(900, 1010, cape), 952, 0, 4.2, () => {
      S.paper(P(`M-14 -58Q-40 -30 ${-52 - Math.sin(ph) * 5} -6Q-10 4 16 -6L14 -56Z`), '#f7c95f', { sh: 8 });
      M.person(S, {
        w: 'her',
        fit: 'pj',
        look: 0.6,
        dir: 1,
        eye: u > 3.5 ? 'smile' : 'half',
        mouth: u > 3.5 ? 'open' : 'flat',
        walk: ph + 0.4,
        hr: [24, -34],
      });
    });
  const b1 = back(2.45, 2.75, u) * (1 - ss(4.0, 4.3, u));
  if (b1 > 0)
    S.at(cape < 0.5 ? 600 : 800, cape < 0.5 ? 700 : 430, -0.04 + Math.sin(t * 3) * 0.02, b1, () => {
      bubble(S, 0, 0, 270, 130, 1, '#fffaf0', 1);
      text(S, '好累～', 0, -66, 62, '#8a5a78');
    });
};
// ---------- 百万阳光房（红木家具）
const JUNK = [
  [1190, 960, 'sock', -0.4, 1.9],
  [1330, 1010, 'book', 0.3, 1],
  [1480, 940, 'ball', 0, 1],
  [1620, 1000, 'shirt', 0.2, 1],
  [1760, 950, 'pad', -0.3, 1],
  [1410, 1040, 'sock', 0.6, 1.9],
  [1690, 1052, 'book2', -0.5, 1],
];
const HOME = [
  [1312, 338],
  [1400, 338],
  [1700, 520],
  [1310, 520],
  [1430, 520],
  [1360, 338],
  [1448, 338],
];
function junk(S, k) {
  if (k === 'sock') sock(S);
  else if (k === 'book' || k === 'book2') {
    S.paper(rect(-17, -104, 34, 104, 3), k === 'book' ? '#5c86d8' : '#e5786c', { sh: 6, sa: 0.3 });
    S.x.fillStyle = 'rgba(255,255,255,.6)';
    S.x.fillRect(-9, -88, 18, 6);
  } else if (k === 'ball') {
    S.paper(circ(0, -30, 30), '#f0a868', { sh: 8, sa: 0.3 });
    S.paper(P('M-30 -30Q0 -14 30 -30Q0 -46 -30 -30Z'), '#fff3dc', { sh: 0 });
  } else if (k === 'shirt')
    S.paper(P('M-58 0Q-66 -30 -26 -36Q0 -56 30 -36Q68 -32 60 0Z'), '#7fb3e8', { sh: 8, sa: 0.3 });
  else if (k === 'pad')
    S.paper(P('M-36 0Q-44 -34 -16 -30H16Q44 -34 36 0Q26 10 16 -6H-16Q-26 10 -36 0Z'), '#55507a', { sh: 7, sa: 0.3 });
}
X.sun = (S, t, u, d) => {
  const mess = t - 249.92,
    tidy = t - 252.68;
  sky(S, ['#fff3d0', '#ffe2b0', '#f6c592', '#e0a27c'], 560, 420, 1500);
  const c = {
    x: lerp(-70, 0, ss(0, 4, u)) + lerp(0, 70, ss(4.2, 5, u)),
    z: lerp(1.16, 1.0, ss(3.9, 4.9, u)) + 0.015 * u * (u < 4 ? 1 : 0),
    px: 640,
    py: 700,
  };
  lay(S, c, 1, () => {
    // window
    const wx = 230,
      wy = 58,
      ww = 700,
      wh = 600,
      win = rect(wx, wy, ww, wh, 6);
    S.paper(rect(wx - 26, wy - 26, ww + 52, wh + 52, 8), RW2, { sh: 16, sa: 0.3 });
    S.clip(win, () => {
      const g = S.x.createLinearGradient(0, wy, 0, wy + wh);
      g.addColorStop(0, '#8fd0ee');
      g.addColorStop(1, '#fff0c8');
      S.x.fillStyle = g;
      S.x.fillRect(wx, wy, ww, wh);
      S.halo(450, 170, 430, '255,240,190', 1);
      S.glow(circ(450, 170, 60), '#fff6d0', 0.9);
      clouds(S, 260, 6, 4, '#fffaf0', t, 9, 0.8, { sa: 0.15, dy: 160 });
      for (const [a, w, h] of [
        [300, 80, 190],
        [420, 60, 250],
        [560, 90, 170],
        [690, 70, 230],
        [820, 90, 180],
      ])
        S.at(a, 640, 0, 1, () => {
          S.paper(rect(-w / 2, -h, w, h), '#c5d8de', { sh: 6, sa: 0.16 });
          for (let j = 0; j < h / 26 - 1; j++)
            for (let i = 0; i < 3; i++) {
              S.x.fillStyle = 'rgba(255,255,255,.55)';
              S.x.fillRect(-w * 0.36 + i * w * 0.27, -h + 10 + j * 26, w * 0.17, 12);
            }
        });
      for (let k = 0; k < 3; k++) {
        const p = new Path2D();
        const r = rng(k + 3);
        for (let i = 0; i < 15; i++)
          p.addPath(circ(wx + i * 56 + r() * 20 - 10, 590 + k * 32 + r() * 14, 46 + r() * 20));
        S.paper(p, ['#5f9f78', '#7dba84', '#9ccf93'][k], { sh: 9, sa: 0.22, rim: 0, edge: 0 });
      }
    });
    for (const p of [rect(wx + ww / 2 - 9, wy, 18, wh), rect(wx, wy + 205, ww, 14)])
      S.paper(p, RW2, { sh: 8, sa: 0.25 });
    S.paper(rect(wx - 48, wy + wh + 4, ww + 96, 30, 6), RW, { sh: 14, sa: 0.3 });
    for (const [a, s] of [
      [180, 1],
      [980, -1],
    ])
      for (let k = 0; k < 4; k++) {
        const px = a + s * (k * 28 - 24);
        S.paper(
          P(
            `M${px - 30} -80H${px + 30}Q${px + 20} 340 ${px + 32 + s * 6 + Math.sin(t + k) * 3} 726Q${px} 742 ${px - 32} 726Q${px - 16} 340 ${px - 30} -80Z`,
          ),
          ['#fff9ec', '#fdeccd', '#fff6e2', '#f8dfb6'][k],
          { sh: 9, sa: 0.2, rim: 0.6 },
        );
      }
    S.at(816, 648, 0.25, 1.05, () =>
      S.paper(P('M-10 0A34 34 0 1 1 24 -52A27 27 0 1 0 -10 0Z'), '#e3a63c', { sh: 7, sa: 0.35, rim: 0.8 }),
    );
    // price tag
    const pt = back(1.1, 1.5, u);
    if (pt > 0)
      S.at(930, 96, Math.sin(t * 2) * 0.07 + 0.06, pt, () => {
        S.x.strokeStyle = '#8a5a48';
        S.x.lineWidth = 3;
        S.x.beginPath();
        S.x.moveTo(0, -50);
        S.x.lineTo(0, 0);
        S.x.stroke();
        S.paper(P('M0 -6L46 28V210H-46V28Z'), '#fffaf0', { sh: 12 });
        S.paper(circ(0, 22, 7), '#d99a68', { sh: 0 });
        text(S, '百万', 0, 82, 44, '#d9503f');
        text(S, '阳光', 0, 150, 40, '#8a5a48');
      });
    // floor + sun
    const fy = 776;
    S.paper(rect(-300, fy - 22, 2600, 26), RW, { sh: 8, sa: 0.2 });
    S.paper(rect(-300, fy, 2600, 440), '#dda56d', { sh: 0, rim: 0 });
    S.x.strokeStyle = 'rgba(140,80,40,.26)';
    S.x.lineWidth = 2;
    for (let i = -16; i <= 16; i++) {
      S.x.beginPath();
      S.x.moveTo(960 + i * 92, fy);
      S.x.lineTo(960 + i * 190, 1120);
      S.x.stroke();
    }
    S.x.save();
    S.x.globalCompositeOperation = 'screen';
    const pane = (a, b, e, f, y0, y1) => {
      const g = S.x.createLinearGradient(0, y0, 0, y1);
      g.addColorStop(0, 'rgba(255,238,180,.92)');
      g.addColorStop(1, 'rgba(255,222,150,.6)');
      S.x.fillStyle = g;
      S.x.fill(
        poly([
          [a, y0],
          [b, y0],
          [f, y1],
          [e, y1],
        ]),
      );
    };
    pane(396, 690, 470, 824, fy + 8, fy + 98);
    pane(712, 1010, 848, 1206, fy + 8, fy + 98);
    pane(478, 836, 560, 980, fy + 108, fy + 262);
    pane(860, 1220, 1004, 1420, fy + 108, fy + 262);
    S.x.restore();
    S.at(110, 930, 0, 1.72, () => T.bear(S));
    // red-wood shelf (博古架)
    S.paper(rect(1236, 150, 560, 30, 4), RW, { sh: 14 });
    for (const x of [1240, 1764]) S.paper(rect(x, 150, 28, 400, 4), RW, { sh: 12 });
    S.paper(rect(1262, 336, 508, 18, 3), RW2, { sh: 12 });
    S.paper(rect(1262, 518, 508, 20, 3), RW2, { sh: 12 });
    lattice(S, 1268, 184, 96, 40);
    lattice(S, 1668, 184, 96, 40);
    ['#7fb3d8', '#8ccab8', '#f2cf77'].forEach((q, i) =>
      S.paper(rect(1500 + i * 24, 250 + i * 7, 21, 86 - i * 7, 3), q, { sh: 4, sa: 0.3 }),
    );
    S.at(1620, 336, 0, 0.8, () => T.dog(S));
    S.at(1704, 336, 0, 0.8, () => T.panda(S));
    S.at(1560, 518, 0, 1, () => {
      S.paper(rect(-40, -100, 80, 100, 4), '#fff7e6', { sh: 6, sa: 0.3 });
      S.paper(rect(-31, -91, 62, 82, 2), '#f6c3c9', { sh: 0 });
      S.paper(heart(0, -50, 16), '#dd5b70', { sh: 3 });
    });
    // her shadow is a cat
    const sh = ss(2.6, 3.6, u);
    if (sh > 0) {
      S.x.save();
      S.x.globalAlpha = 0.36 * sh;
      S.x.globalCompositeOperation = 'multiply';
      S.x.fillStyle = '#8a4f3a';
      S.x.translate(130, -8);
      const tw = Math.sin(t * 3) * 14;
      S.x.fill(
        P(
          'M720 948C800 1000 1010 1000 1090 962C1130 940 1138 906 1118 884L1132 838L1094 862C1072 852 1048 852 1028 862L996 838L1000 884C960 872 860 880 800 902Z',
        ),
      );
      S.x.lineWidth = 17;
      S.x.lineCap = 'round';
      S.x.strokeStyle = '#8a4f3a';
      S.x.beginPath();
      S.x.moveTo(1090, 958);
      S.x.bezierCurveTo(1150, 1000, 1214 + tw, 966, 1196 + tw, 920);
      S.x.stroke();
      S.x.restore();
    }
    // red-wood day bed
    S.paper(rect(456, 748, 28, 206, 6), RW, { sh: 10 });
    S.paper(rect(1010, 748, 28, 206, 6), RW, { sh: 10 });
    lattice(S, 470, 730, 110, 120);
    S.paper(rect(462, 846, 570, 46, 8), RW2, { sh: 14 });
    for (const x of [486, 968])
      S.paper(P(`M${x} 890H${x + 36}Q${x + 40} 940 ${x + 22} 966H${x + 8}Q${x + 6} 930 ${x} 890Z`), RW, { sh: 8 });
    S.paper(rect(480, 816, 536, 42, 18), '#fff1d2', { sh: 8 });
    const e = mess > 0.5 && tidy < 0.9;
    S.at(760, 828, 0, 1.36, () => {
      const br = Math.sin(t * 2.4) * 2;
      S.paper(
        P(
          'M-84 -52C-126 -58 -146 -30 -148 -4C-152 14 -160 20 -172 17C-160 32 -136 32 -122 26C-108 34 -84 32 -70 22L-48 16C-40 -10 -52 -46 -84 -52Z',
        ),
        M.HW,
        { sh: 6, rim: 0.2, sa: 0.35 },
      );
      S.paper(P('M92 -18C118 -10 116 14 92 18L30 20Q20 14 28 8L76 2Z'), '#6d86b3', { sh: 5, sa: 0.3 });
      S.paper(P('M34 5L12 6Q-2 12 6 20H34Z'), '#ffffff', { sh: 4, sa: 0.3 });
      S.paper(
        P(
          `M-62 14C-70 -34 -34 ${-74 - br} 18 ${-76 - br}C76 ${-78 - br} 116 -40 108 -8C100 10 72 4 44 8C10 14 -30 22 -62 14Z`,
        ),
        '#e4d0ae',
        { sh: 8, sa: 0.35 },
      );
      S.paper(P('M-20 12C-26 -20 0 -48 34 -56C10 -40 0 -16 2 9Z'), '#d3bc94', { sh: 0, rim: 0.1, edge: 0.06 });
      S.at(-94, -10, -0.3, 1.95, () =>
        S.at(0, 73, 0, 1, () =>
          M.headHer(S, {
            w: 'her',
            look: 0.25,
            eye: e ? 'half' : 'sleep',
            mouth: e ? 'flat' : 'smile',
            blush: 0.6,
            noglass: 0,
          }),
        ),
      );
      S.paper(
        M.limb(
          [
            [-46, 2],
            [-80, 20],
            [-112, 20],
          ],
          8,
          6.6,
        ),
        '#ecdcc0',
        { sh: 4 },
      );
      S.paper(circ(-118, 19, 7), M.SK, { sh: 3 });
    });
    if (!e)
      for (let i = 0; i < 3; i++) {
        const k = (u * 0.6 + i / 3) % 1;
        S.alpha(Math.sin(k * Math.PI) * 0.8, () =>
          text(S, 'z', 590 + k * 50 + i * 6, 700 - k * 110, 24 + k * 22, '#a0603c'),
        );
      }
    if (e && tidy < 0)
      S.at(700, 650, 0.06, back(250.9 - 245.42, 251.2 - 245.42, u), () => {
        S.paper(circ(0, 0, 40), '#fffaf0', { sh: 10 });
        text(S, '！', 9, 2, 52, '#d9503f');
      });
    // chaos, then order
    JUNK.forEach(([x, y, k, r, s], i) => {
      const a = mess - 0.12 * i,
        b = tidy - 0.25 - 0.13 * i;
      if (a <= 0) return;
      const [hx, hy] = HOME[i];
      let X0,
        Y0,
        R0,
        s0 = s * (k === 'sock' ? 1 : 1.05);
      const p = cl(a / 0.45);
      X0 = lerp(1840, x, p);
      Y0 = lerp(620, y, p * p) - Math.sin(p * Math.PI) * 170;
      R0 = r + (1 - p) * 5;
      if (b > 0) {
        const q = out(0, 0.42, b);
        X0 = lerp(x, hx, q);
        Y0 = lerp(y, hy, q) - Math.sin(q * Math.PI) * 120;
        R0 = lerp(r, 0, q);
        s0 = lerp(s0, k === 'sock' ? 1.1 : k === 'shirt' ? 0.8 : 0.86, q);
      }
      S.at(X0, Y0, R0, s0, () => junk(S, k));
      if (b > 0.4 && b < 0.95) S.alpha(1 - (b - 0.4) / 0.55, () => S.glow(star4(hx + 16, hy - 70, 22), '#fff3c4', 1));
    });
    if (mess > -0.1) {
      const run = tidy > 0.1 && tidy < 1.45;
      const hx = tidy < 0 ? lerp(2060, 1640, out(0, 0.6, mess)) : run ? 1560 + Math.sin((tidy - 0.1) * 9) * 230 : 1500;
      const y = 990;
      if (run)
        for (let i = 1; i < 4; i++)
          S.alpha(0.18, () =>
            S.at(hx - Math.cos((tidy - 0.1) * 9) * i * 34, y, 0, 4.0, () =>
              M.person(S, { w: 'him', fit: 'tee', look: -0.6, walk: t * 30 }),
            ),
          );
      S.at(hx, y, 0, 4.0, () =>
        M.person(S, {
          w: 'him',
          fit: 'tee',
          look: tidy < 0 ? -0.4 : tidy > 1.4 ? -0.7 : Math.cos((tidy - 0.1) * 9),
          eye: tidy > 1.4 ? 'smile' : tidy < 0 && mess > 1.4 ? 'wide' : 'open',
          mouth: tidy > 1.4 ? 'open' : tidy < 0 && mess > 1.4 ? 'wavy' : 'smile',
          walk: run ? t * 26 : null,
          hl: tidy < 0 ? [-24, -60 + Math.sin(t * 12) * 8] : tidy > 1.4 ? [-20, -29] : [-22, -48],
          hr: tidy > 1.4 ? [22, -72] : [22, -46],
        }),
      );
      if (tidy < 0 && mess > 1.4) sweat(S, hx + 84, y - 370, 1.6);
    }
    if (tidy > 1.2)
      for (let i = 0; i < 14; i++) {
        const r = rng(i + 5);
        const k = back(1.2 + r() * 0.4, 1.6 + r() * 0.4, tidy);
        S.glow(star4(1180 + r() * 640, 150 + r() * 760, (9 + r() * 15) * k), '#fff6d6', 1);
      }
    // light shafts + dust
    S.x.save();
    S.x.globalCompositeOperation = 'screen';
    const g = S.x.createLinearGradient(260, 60, 1250, 1000);
    g.addColorStop(0, 'rgba(255,240,190,.30)');
    g.addColorStop(1, 'rgba(255,230,170,0)');
    S.x.fillStyle = g;
    S.x.fill(
      poly([
        [wx, wy],
        [wx + 320, wy],
        [980, 1040],
        [560, 1040],
      ]),
    );
    S.x.fill(
      poly([
        [wx + 350, wy],
        [wx + ww, wy],
        [1420, 1040],
        [1010, 1040],
      ]),
    );
    S.x.restore();
    const q = rng(31);
    for (let i = 0; i < 46; i++)
      S.glow(
        circ(430 + q() * 760 + Math.sin(t * 0.6 + i) * 22, 240 + q() * 640 + Math.cos(t * 0.5 + i) * 18, 1 + q() * 2.2),
        '#fff6d6',
        0.8,
      );
  });
};
// ---------- 夜里一趟又一趟
X.night = (S, t, u, d) => {
  const TR = [
    [254.95, 256.0, 'sock'],
    [256.0, 257.1, 'cup'],
    [257.1, 258.4, 'ac'],
  ];
  const last = t > 265.75;
  let on = 0;
  for (const [a, b] of TR) on = Math.max(on, ss(a, a + 0.12, t) * (1 - ss(b - 0.16, b, t)));
  on = Math.max(on, last ? ss(265.85, 266.0, t) : 0);
  const w = (k) => mix(k[0], k[1], on);
  sky(
    S,
    [w(['#46498c', '#ffdca0']), w(['#30356f', '#e9a987']), w(['#21265a', '#a9708a']), w(['#161a45', '#5a3f6c'])],
    1480,
    430,
    1250,
  );
  const zi = ss(258.6, 261.4, t) * 0.32 - ss(264.6, 264.8, t) * 0.12;
  const c = { z: 1 + zi, px: 700, py: 640 };
  lay(S, c, 1, () => {
    // window: no need to draw the moon, she is right here
    S.paper(rect(200, 60, 300, 330, 8), RW3, { sh: 14 });
    S.clip(rect(216, 76, 268, 298), () => {
      S.x.fillStyle = '#1c2560';
      S.x.fillRect(216, 76, 268, 298);
      stars(S, 5, 22, t, { x: 216, y: 76, w: 268, h: 298 });
      C.moon(S, 400, 160, 34, phase(t), -0.5, { h: 4, a: 0.5 });
    });
    S.paper(rect(344, 76, 12, 298), RW3, { sh: 4 });
    S.paper(rect(216, 216, 268, 12), RW3, { sh: 4 });
    // AC
    S.at(980, 130, 0, 1, () => {
      S.paper(rect(-160, -46, 320, 92, 16), w(['#aab0d8', '#fffaf0']), { sh: 12 });
      S.paper(rect(-140, 18, 280, 10, 5), w(['#8087b8', '#d9d2cc']), { sh: 0 });
      S.glow(circ(130, -18, 5), t > 258.1 ? '#7fe0a0' : '#ff8a7a', 1);
      if (t > 258 && t < 262)
        for (let i = 0; i < 4; i++) {
          const k = ((t - 258) * 0.6 + i / 4) % 1;
          S.alpha(Math.sin(k * Math.PI) * 0.6, () => {
            S.x.strokeStyle = '#cfe8ff';
            S.x.lineWidth = 5;
            S.x.lineCap = 'round';
            S.x.beginPath();
            const x = -90 + i * 60;
            S.x.moveTo(x, 50 + k * 60);
            S.x.quadraticCurveTo(x + 16, 70 + k * 60, x, 90 + k * 60);
            S.x.stroke();
          });
        }
    });
    // bed
    const q1 = w(['#4b4f92', '#f7c95f']),
      q2 = w(['#5d62a6', '#ffe0a0']);
    S.paper(P('M330 960V420Q330 380 372 380H1290Q1330 380 1330 420V960Z'), w([RW3, RW]), { sh: 24 });
    lattice2(S, 380, 410, 900, 110, w);
    S.paper(rect(360, 540, 940, 120, 20), w(['#8a90c4', '#fff6e6']), { sh: 10 });
    S.paper(rect(420, 520, 380, 140, 50), w(['#a3a9d8', '#ffffff']), { sh: 10 });
    S.paper(rect(860, 520, 380, 140, 50), w(['#a3a9d8', '#ffffff']), { sh: 10 });
    // where is he?
    let trip = -1,
      k = 0;
    TR.forEach(([a, b], i) => {
      if (t >= a && t < b) {
        trip = i;
        k = (t - a) / (b - a);
      }
    });
    const herX = 610,
      himX = 1050;
    const dk = (o) => 1 - on;
    const shade = () => {};
    const sit = ss(264.72, 264.86, t) * (1 - ss(266.3, 266.6, t));
    const hs = trip >= 0 && trip < 3 && k < 0.45 ? 'open' : 'sleep';
    S.at(herX, 892 + 0, 0, 4.2, () =>
      M.person(S, {
        w: 'her',
        fit: 'pj',
        noglass: 1,
        look: 0.2,
        eye:
          t < 258.4
            ? trip >= 0 && k < 0.6
              ? k < 0.5
                ? 'half'
                : 'smile'
              : 'sleep'
            : last && t < 266.1
              ? 'half'
              : 'sleep',
        mouth: t < 258.4 && trip >= 0 && k < 0.4 ? 'o' : last && t < 266.3 ? 'o' : 'smile',
        blush: 0.4,
        bob: Math.sin(t * 1.9) * 0.5,
      }),
    );
    if (trip < 0)
      S.at(himX, 912 - sit * 70, 0, 4.2, () =>
        M.person(S, {
          w: 'him',
          fit: 'pj',
          noglass: sit < 0.5,
          look: t > 259 ? -0.7 : -0.2,
          eye:
            t < 254.95
              ? 'sleep'
              : t < 259.0
                ? 'sleep'
                : t < 264.72
                  ? blink(t)
                    ? 'sleep'
                    : t > 262.8
                      ? 'worry'
                      : 'smile'
                  : t < 265.95
                    ? 'wide'
                    : 'smile',
          mouth: t < 259 ? 'flat' : t < 262.4 ? 'smile' : t < 264.72 ? 'flat' : t < 265.9 ? 'big' : 'open',
          blush: t > 259 ? 0.8 : 0.2,
          bob: Math.sin(t * 1.7) * 0.5,
          tilt: sit > 0.5 ? -0.08 : 0,
        }),
      );
    // quilt
    S.paper(P(`M330 720Q520 ${676} 700 712Q860 740 1040 ${706 + sit * 52}Q1200 690 1330 720V1010H330Z`), q1, {
      sh: 16,
      dy: -3,
    });
    S.paper(
      P(
        `M330 720Q520 676 700 712Q860 740 1040 ${706 + sit * 52}Q1200 690 1330 720V768Q1200 740 1040 ${756 + sit * 52}Q860 790 700 762Q520 726 330 768Z`,
      ),
      q2,
      { sh: 6 },
    );
    for (const [a, b] of [
      [430, 860],
      [600, 920],
      [780, 850],
      [960, 930],
      [1140, 860],
      [1260, 940],
      [520, 960],
      [860, 960],
    ])
      S.at(a, b, -0.4, 1, () => S.paper(crescent(20, 0.35), w(['#7a80c0', '#fff3d4']), { sh: 0 }));
    for (const x of [318, 1318]) S.paper(rect(x, 820, 34, 210, 8), w([RW3, RW]), { sh: 12 });
    // night stand + moon lamp
    S.at(1520, 1000, 0, 1, () => {
      S.paper(rect(-110, -230, 220, 230, 8), w([RW3, RW2]), { sh: 16 });
      S.paper(rect(-124, -246, 248, 24, 6), w([RW3, RW]), { sh: 8 });
      lattice2(S, -86, -196, 172, 84, w);
      S.paper(rect(-26, -270, 52, 26, 6), w(['#5a4a5a', '#c9905c']), { sh: 5 });
      if (on > 0.02) S.halo(0, -346, 620, '255,220,150', 0.75 * on);
      const m = circ(0, -346, 78);
      if (on > 0.5) S.glow(m, '#ffeab2', 0.8);
      else S.paper(m, '#767cb8', { sh: 10 });
      S.x.fillStyle = `rgba(200,150,90,${0.12 + 0.18 * on})`;
      for (const [a, b, r] of [
        [-24, -370, 16],
        [22, -330, 20],
        [-14, -318, 10],
      ]) {
        S.x.beginPath();
        S.x.arc(a, b, r, 0, TAU);
        S.x.fill();
      }
    });
    // trips
    if (trip >= 0) {
      const [a, b, it] = TR[trip];
      const bx = back(a - 0.35, a - 0.08, t) * (1 - ss(b - 0.5, b - 0.3, t));
      bubbleIcon(S, 470, 400, t > 257.35 && it === 'ac' ? 0 : bx, it);
      const x = k < 0.5 ? lerp(1700, 430, ss(0, 1, k * 2)) : lerp(430, 1640, ss(0, 1, (k - 0.5) * 2));
      const dir = k < 0.5 ? -1 : 1;
      S.at(x, 1080, 0, 4.2, () => {
        M.person(S, {
          w: 'him',
          fit: 'pj',
          dir,
          look: 0.7 * dir,
          eye: k < 0.5 ? 'open' : 'smile',
          mouth: 'open',
          walk: t * 22,
          lean: 0.1 * dir,
          hl: [-24, -44],
          hr: [24, -44],
        });
        if (k < 0.5) S.at(-28, -50, 0, 0.8, () => icon(S, it, 0.62));
      });
    }
    if (t > 257.4 && t < 259.4)
      S.alpha(ss(257.4, 257.6, t) * (1 - ss(259, 259.4, t)), () => {
        S.at(520, 360, -0.03, 1, () => {
          bubble(S, 0, 0, 300, 110, 1, '#fffaf0', 1);
          text(S, '又麻烦你啦', 0, -55, 46, '#8a5a78');
        });
      });
    // he smiles in the dark
    if (t > 259.4 && t < 262)
      for (let i = 0; i < 5; i++) {
        const q = lin(259.5 + i * 0.35, 261 + i * 0.35, t);
        if (q > 0 && q < 1)
          S.alpha(Math.sin(q * Math.PI), () =>
            S.at(1180 + Math.sin(i * 2 + t) * 24 + i * 14, 560 - q * 190, 0, 0.8, () =>
              S.glow(heart(0, 0, 17), '#ff8fa0', 0.6),
            ),
          );
      }
    // the bubble that never comes
    if (t > 262.0 && t < 264.72)
      S.alpha(ss(262, 262.5, t), () => {
        S.x.save();
        S.x.setLineDash([12, 14]);
        S.x.strokeStyle = 'rgba(230,232,255,.8)';
        S.x.lineWidth = 5;
        S.x.stroke(
          P(
            'M400 270H590Q620 270 620 300V372Q620 402 590 402H560L570 432L524 402H400Q370 402 370 372V300Q370 270 400 270Z',
          ),
        );
        S.x.restore();
        const n = Math.floor((t - 262.4) / 0.5) % 4;
        text(S, '·'.repeat(Math.max(0, n)), 495, 334, 84, 'rgba(230,232,255,.9)');
      });
    if (sit > 0.1 && t < 265.9)
      for (let i = 0; i < 3; i++)
        S.at(1200 + i * 46, 480 - i * 12, 0.15 + i * 0.16, back(264.74 + i * 0.05, 264.95 + i * 0.05, t), () =>
          S.glow(P('M-8 -56H12L6 4H-4ZM-6 18H8V32H-6Z'), '#ffd873', 0.5),
        );
    if (sit > 0.1 && t < 265.9) sweat(S, 930, 520 + ((t * 90) % 50), 1.6);
    if (last) bubbleIcon(S, 470, 400, back(265.62, 265.85, t), 'cup');
  });
};
function lattice2(S, x, y, w, h, m) {
  S.x.save();
  S.x.strokeStyle = m(['#3a2030', '#a9583f']);
  S.x.lineWidth = 5;
  S.x.beginPath();
  S.x.rect(x, y, w, h);
  S.x.clip();
  for (let i = 0; i < w / 44; i++)
    for (let j = 0; j < h / 44; j++) {
      const a = x + i * 44 + 8,
        b = y + j * 44 + 8;
      S.x.strokeRect(a, b, 22, 22);
      S.x.beginPath();
      S.x.moveTo(a + 22, b + 11);
      S.x.lineTo(a + 44, b + 11);
      S.x.moveTo(a + 11, b + 22);
      S.x.lineTo(a + 11, b + 44);
      S.x.stroke();
    }
  S.x.restore();
}
function icon(S, it, s = 1) {
  S.at(0, 0, 0, s, () => {
    if (it === 'sock') {
      S.at(-14, 18, 0, 1.35, () => sock(S, '#f7b3bb'));
      S.at(16, 24, 0.1, 1.35, () => sock(S, '#f7b3bb'));
    } else if (it === 'cup') {
      S.paper(P('M-30 -34H30L22 34H-22Z'), '#cfe8fb', { sh: 6 });
      S.paper(P('M-27 -14H27L22 34H-22Z'), '#7fc0ee', { sh: 0 });
    } else {
      S.x.strokeStyle = '#6fb0e6';
      S.x.lineWidth = 7;
      S.x.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        S.x.beginPath();
        S.x.moveTo(-Math.cos((i * Math.PI) / 3) * 32, -Math.sin((i * Math.PI) / 3) * 32);
        S.x.lineTo(Math.cos((i * Math.PI) / 3) * 32, Math.sin((i * Math.PI) / 3) * 32);
        S.x.stroke();
      }
      S.paper(circ(0, 0, 9), '#6fb0e6', { sh: 0 });
    }
  });
}
function bubbleIcon(S, x, y, k, it) {
  if (k <= 0.02) return;
  S.at(x, y, 0, k, () => {
    bubble(S, 0, 0, 170, 150, 1, '#fffaf0', 1);
    S.at(0, -75, 0, 1, () => icon(S, it));
  });
}
// ---------- 她把爱吃的悄悄放一边
const dishTripe = (S, s = 1) =>
  S.at(0, 0, 0, s, () => {
    S.paper(ell(0, 0, 132, 34), '#fbf4e8', { sh: 12 });
    S.paper(ell(0, -6, 104, 24), '#efe3d0', { sh: 0 });
    const r = rng(4);
    for (let i = 0; i < 15; i++)
      S.at((r() - 0.5) * 150, -12 - r() * 34, r() * 3, 1, () =>
        S.paper(smooth(blobPts(0, 0, 22 + r() * 8, 6, 12, i)), ['#a8604c', '#8d4a40', '#c98a68'][i % 3], { sh: 5 }),
      );
    for (let i = 0; i < 6; i++)
      S.at((r() - 0.5) * 130, -26 - r() * 22, r() * 3, 1, () =>
        S.paper(rect(-12, -3, 24, 6, 3), i % 2 ? '#7fb86c' : '#d9503f', { sh: 3 }),
      );
  });
const flag = (S, x, y, w) =>
  S.at(x, y, 0, 1, () => {
    S.paper(rect(-2.5, -92, 5, 92), '#a86b52', { sh: 3 });
    S.paper(P('M2 -92H96L80 -68L96 -44H2Z'), '#e5786c', { sh: 6 });
    text(S, w, 44, -67, 32, '#fff6e2');
  });
X.plate = (S, t, u, d) => {
  sky(S, ['#ffe2b4', '#eeb088', '#b97a7c', '#6a4a70', '#3b2f58'], 960, 420, 1150);
  const mv = ss(3.1, 4.7, u);
  const c = { z: 1 + u * 0.014, x: lerp(0, 46, ss(2.8, 4.6, u)), px: 1100, py: 700 };
  lay(S, c, 0.6, () => {
    S.x.strokeStyle = 'rgba(255,240,210,.5)';
    S.x.lineWidth = 4;
    S.x.beginPath();
    S.x.moveTo(960, -40);
    S.x.lineTo(960, 130);
    S.x.stroke();
    S.paper(P('M840 210Q850 118 960 112Q1070 118 1080 210Q960 236 840 210Z'), RW2, { sh: 14 });
    S.glow(ell(960, 212, 104, 16), '#ffe2a0', 1);
    S.halo(960, 300, 560, '255,225,160', 0.6);
  });
  lay(S, c, 1, () => {
    S.at(650, 980, 0, 4.9, () =>
      M.person(S, {
        w: 'him',
        fit: 'tee',
        look: lerp(0.3, 0.75, mv),
        lookY: 0.5,
        eye: u > 4.4 ? 'worry' : 'smile',
        mouth: u > 4.4 ? 'flat' : 'open',
        hr: [14, -40],
        hl: [-13, -36],
      }),
    );
    S.at(1290, 980, 0, 4.9, () =>
      M.person(S, {
        w: 'her',
        look: lerp(-0.5, 0.4, mv * (1 - ss(4.6, 5, u))),
        lookY: 0.5,
        eye: u > 4.7 ? 'smile' : 'open',
        mouth: 'smile',
        hl: u > 0.8 && u < 2.8 ? [-20, -42] : [-13, -37],
        hr: [lerp(12, 31, mv), lerp(-37, -32, mv)],
      }),
    );
    S.paper(P('M-300 1300V812Q960 780 2300 812V1300Z'), RW, { sh: 26, dy: -10 });
    S.paper(P('M-300 1300V842Q960 812 2300 842V1300Z'), RW2, { sh: 0 });
    S.at(960, 880, 0, 1.15, () => {
      S.paper(ell(0, 0, 140, 36), '#fbf4e8', { sh: 12 });
      S.paper(ell(0, -6, 112, 26), '#efe3d0', { sh: 0 });
      const r = rng(9);
      for (let i = 0; i < 15; i++)
        S.at((r() - 0.5) * 170, -10 - r() * 30, r() * 3, 1, () =>
          S.paper(smooth(blobPts(0, 0, 20 + r() * 10, 5, 12, i)), i % 2 ? '#ffd45e' : '#ea6a4c', { sh: 4 }),
        );
    });
    S.at(lerp(1210, 1790, mv), lerp(900, 872, mv), 0, lerp(1.1, 0.96, mv), () => {
      S.alpha(1 - 0.35 * mv, () => {
        dishTripe(S);
        flag(S, 30, -26, '牛肚');
      });
    });
    for (const x of [560, 1370])
      S.at(x, 944, 0, 1, () => {
        S.paper(P('M-62 -40Q-52 26 0 28Q52 26 62 -40Z'), '#fff4df', { sh: 10 });
        S.paper(smooth(blobPts(0, -46, 52, 5, 16, 3, 0.42)), '#ffffff', { sh: 3 });
      });
    if (u > 0.6 && u < 3) {
      const k = (u - 0.6) / 2.4;
      S.at(1160 - Math.sin(k * Math.PI) * 170, 770 + Math.sin(k * Math.PI * 2) * 30, -0.6, 1, () => {
        for (const s of [-0.03, 0.03]) S.at(0, 0, s, 1, () => S.paper(rect(-150, -3, 330, 7, 3), '#8a5a48', { sh: 6 }));
      });
    }
  });
};
// ---------- 她替我们把很远的以后打算
X.plan = (S, t, u, d) => {
  sky(S, ['#5f62a8', '#3f4590', '#2a3074', '#1a1f52'], 520, 520, 1250);
  const k = ss(0.6, 3.3, u);
  const c = { x: lerp(0, 150, k), z: 1.02, py: 600 };
  lay(S, c, 1, () => {
    S.halo(470, 560, 620, '255,220,150', 0.55);
    S.at(470, 880, 0, 4.7, () =>
      M.person(S, {
        w: 'her',
        look: 0.6,
        lookY: 0.6,
        eye: blink(t) ? 'sleep' : 'open',
        mouth: 'smile',
        hr: [17 + Math.sin(t * 7) * 2, -40],
        hl: [-9, -38],
        tilt: 0.05,
      }),
    );
    S.paper(rect(-200, 800, 900, 40, 6), RW2, { sh: 20, dy: -4 });
    S.paper(rect(-200, 836, 900, 400), RW, { sh: 0 });
    lattice2(S, -60, 880, 620, 150, (z) => '#a9583f');
    S.at(210, 800, 0, 1, () => {
      S.paper(ell(0, 0, 56, 14), '#e9b044', { sh: 6 });
      S.x.strokeStyle = '#e9b044';
      S.x.lineWidth = 11;
      S.x.lineCap = 'round';
      S.x.beginPath();
      S.x.moveTo(0, -4);
      S.x.lineTo(-24, -130);
      S.x.lineTo(64, -206);
      S.x.stroke();
      S.at(78, -206, 0.7, 1, () => {
        S.paper(P('M-56 24Q-46 -44 0 -48Q46 -44 56 24Z'), '#f7c95f', { sh: 10 });
        S.glow(ell(0, 24, 50, 9), '#fff3cf', 1);
      });
    });
    // the scroll of plans
    const X1 = lerp(700, 2050, k);
    const p = P(
      `M560 800C760 800 720 560 ${Math.min(900, X1)} 520L${X1} 480V760L${Math.min(960, X1)} 800C860 830 760 836 560 836Z`,
    );
    S.paper(p, '#fff6e2', { sh: 24 });
    S.clip(p, () => {
      S.x.strokeStyle = '#d9a06c';
      S.x.lineWidth = 9;
      S.x.setLineDash([22, 16]);
      S.x.beginPath();
      S.x.moveTo(620, 820);
      S.x.bezierCurveTo(900, 790, 980, 700, 1160, 680);
      S.x.bezierCurveTo(1400, 650, 1500, 720, 1700, 640);
      S.x.lineTo(2100, 600);
      S.x.stroke();
      S.x.setLineDash([]);
      const it = (x, y, a, fn) => {
        const q = back(a, a + 0.35, u);
        if (q > 0) S.at(x, y, Math.sin(t * 2 + x) * 0.03, q, fn);
      };
      it(1000, 640, 1.1, () => {
        S.paper(P('M-46 34Q-62 -20 -10 -34H22Q58 -28 52 10Q44 36 20 38H-30Z'), '#f7b3bb', { sh: 6 });
        S.paper(rect(-10, -42, 28, 7, 3), '#c9604a', { sh: 0 });
        S.x.fillStyle = '#5a3a40';
        S.x.beginPath();
        S.x.arc(36, -4, 4, 0, TAU);
        S.x.fill();
        text(S, '存钱', 0, 68, 30, '#8a5a48');
      });
      it(1240, 590, 1.7, () => {
        S.paper(rect(-42, -28, 84, 66), '#fbe3bf', { sh: 7 });
        S.paper(P('M-56 -26L0 -72L56 -26Z'), '#d5674f', { sh: 6 });
        S.glow(rect(-26, -10, 24, 22, 2), '#ffd98c', 0.5);
        S.paper(rect(8, 2, 20, 36, 2), '#8c5a48', { sh: 2 });
        text(S, '小家', 0, 66, 30, '#8a5a48');
      });
      it(1480, 600, 2.3, () => {
        S.at(-20, 38, 0, 1, () =>
          D.cherry(S, 0, 104, 12, { trunk: '#6a4a4a', cols: ['#5fa377', '#7cbb84', '#97ce93', '#bfe3ae'] }),
        );
        S.at(34, 38, 0, 0.8, () => T.dog(S));
        text(S, '散步', 4, 68, 30, '#8a5a48');
      });
      it(1730, 560, 2.8, () => {
        S.at(0, 40, 0, 0.62, () =>
          pair(S, t, { s: 1.5, g: 44, him: { hair: '#e9e6ee', eye: 'smile' }, her: { hair: '#efecf2', eye: 'smile' } }),
        );
        text(S, '很老很老', 4, 72, 30, '#8a5a48');
      });
    });
    S.at(X1, 620, 0, 1, () => S.paper(rect(-16, -160, 40, 320, 18), '#c9905c', { sh: 16 }));
  });
};
// ---------- 我却被日子推着往前
X.pushed = (S, t, u, d) => {
  sky(S, ['#8f9ad8', '#5f68b4', '#3a4290', '#232a66'], 700, 560, 1250);
  const st = u * 260;
  for (let j = 0; j < 3; j++)
    S.paper(
      ridge(560 + j * 110, 90, j + 130, 150, -300 - ((st * (0.2 + j * 0.15)) % 1), 2300),
      ['#5a63ac', '#4a529a', '#3c4488'][j],
      { sh: 12, sa: 0.25 },
    );
  S.paper(rect(-50, 900, 2100, 300), '#2c3476', { sh: 14, dy: -6 });
  for (let i = 0; i < 14; i++) {
    const x = ((((i * 170 - st * 1.6) % 2380) + 2380) % 2380) - 200;
    S.paper(rect(x, 930, 90, 8, 4), '#4a529a', { sh: 0 });
  }
  const px = lerp(1010, 1130, ss(0, d, u)) + Math.sin(t * 7) * 5;
  // wave of calendar days
  for (let i = 0; i < 30; i++) {
    const r = rng(i + 7);
    const a = r(),
      b = r(),
      e = r();
    const x = px - 150 - a * 760 + Math.sin(t * 2 + i) * 16,
      y = 880 - b * (330 + a * 330) + Math.cos(t * 2.4 + i) * 14;
    S.at(x, y, (e - 0.5) * 1.0 + Math.sin(t * 3 + i) * 0.1, 0.8 + b * 0.5, () => {
      S.paper(rect(-62, -66, 124, 132, 8), '#fffaf0', { sh: 14 });
      S.paper(rect(-62, -66, 124, 32, 8), i % 6 ? '#7f8ad0' : '#e5786c', { sh: 0 });
      text(S, String(((i * 7 + Math.floor(t * 6) + i * 5) % 31) + 1), 0, 18, 62, '#5a5078');
    });
  }
  S.at(px, 916, 0, 4.8, () =>
    M.person(S, {
      w: 'him',
      look: -0.5,
      eye: 'tight',
      mouth: 'wavy',
      lean: -0.2,
      dir: 1,
      walk: Math.PI * 0.5 + Math.sin(t * 9) * 0.1,
      amp: 0.9,
      hl: [-24, -52],
      hr: [25, -58 + Math.sin(t * 10) * 5],
    }),
  );
  for (let i = 0; i < 5; i++) puff(S, px - 10 - i * 36 - ((u * 260) % 36), 906, 20 + i * 8, 0.5, '200,208,255');
  for (let i = 0; i < 3; i++) {
    const k = (u * 1.2 + i / 3) % 1;
    S.alpha(1 - k, () => sweat(S, px + 130 + k * 60, 520 + i * 50 - k * 60, 1.6));
  }
  S.paper(rect(-50, 1040, 2100, 200), '#1f2660', { sh: 16, dy: -6 });
};
// ---------- 你疼了就喊出来 我疼了总是笑笑
X.ouch = (S, t, u, d) => {
  const b = ss(3.3, 3.7, u);
  sky(S, ['#fff0d2', '#ffd9ae', '#f2b293'], 480, 500, 1200);
  const hit = 0.55,
    hit2 = 3.95;
  const panel = (side, fn, cols) => {
    const p =
      side < 0
        ? poly([
            [-20, -20],
            [lerp(2100, 1010, b), -20],
            [lerp(2000, 910, b), 1100],
            [-20, 1100],
          ])
        : poly([
            [1034, -20],
            [1940, -20],
            [1940, 1100],
            [934, 1100],
          ]);
    S.at(side > 0 ? (1 - b) * 1100 : 0, 0, 0, 1, () => {
      S.paper(p, cols[1], { sh: 30 });
      S.clip(p, () => {
        const g = S.x.createRadialGradient(side < 0 ? 480 : 1440, 480, 60, side < 0 ? 480 : 1440, 480, 900);
        g.addColorStop(0, cols[0]);
        g.addColorStop(1, cols[1]);
        S.x.fillStyle = g;
        S.x.fillRect(-20, -20, 1980, 1140);
        S.at(side < 0 ? lerp(420, 0, b) : 0, 0, 0, 1, fn);
      });
    });
  };
  const cab = (x) => {
    S.paper(rect(x, 300, 190, 620, 8), RW, { sh: 18 });
    lattice(S, x + 20, 330, 150, 190);
    S.paper(rect(x + 20, 550, 150, 150, 6), RW2, { sh: 8 });
    S.paper(circ(x + 95, 625, 12), '#e9b044', { sh: 4 });
    S.paper(rect(x - 12, 880, 214, 50, 6), RW3, { sh: 8 });
  };
  panel(
    -1,
    () => {
      S.paper(rect(-520, 900, 2600, 300), '#d99e78', { sh: 10, dy: -4 });
      cab(90);
      const v = u - hit;
      const h = v > 0;
      const jy = h ? Math.abs(Math.sin(v * 8)) * 46 * Math.exp(-v * 1.0) : 0;
      const x = lerp(760, 480, ss(0, hit, u)) + (h ? ss(0, 0.3, v) * 50 : 0);
      if (h) {
        const k = back(0, 0.22, v);
        S.at(620, 330, Math.sin(t * 20) * 0.02 * Math.exp(-v), k * (1 + 0.05 * pulse(t)), () => {
          const q = [];
          for (let i = 0; i < 28; i++) {
            const a = (i / 28) * TAU,
              r = i % 2 ? 210 : 280 + (i % 3) * 22;
            q.push([Math.cos(a) * r * 1.18, Math.sin(a) * r * 0.74]);
          }
          S.paper(poly(q), '#fff3c4', { sh: 18 });
          text(S, '啊——！', 0, -6, 104, '#d9503f');
        });
      }
      S.at(x, 930 - jy, h ? Math.sin(v * 16) * 0.05 * Math.exp(-v) : 0, 4.9, () =>
        M.person(S, {
          w: 'her',
          fit: 'pj',
          look: h ? 0.3 : -0.6,
          eye: h ? 'tight' : 'open',
          mouth: h ? 'big' : 'smile',
          dir: -1,
          walk: h ? null : t * 9,
          hl: h ? [-23, -66] : [-20, -32],
          hr: h ? [23, -66] : [20, -32],
        }),
      );
      if (h)
        for (let i = 0; i < 4; i++)
          S.alpha(1 - ((v * 1.4 + i / 4) % 1), () =>
            sweat(S, x + [-150, 160, -120, 130][i], 540 - ((v * 1.4 + i / 4) % 1) * 90, 1.6),
          );
      if (h)
        S.at(300, 900, 0, 1, () => {
          for (let i = 0; i < 3; i++)
            S.at(Math.cos(t * 5 + i * 2.1) * 46, -20 + Math.sin(t * 5 + i * 2.1) * 14, 0, 1, () =>
              S.paper(star5(0, 0, 16), '#ffcf4d', { sh: 4 }),
            );
        });
    },
    ['#fff3d8', '#f7c49c'],
  );
  if (b > 0)
    panel(
      1,
      () => {
        S.paper(rect(900, 900, 1100, 300), '#7a74b0', { sh: 10, dy: -4 });
        S.at(960, 0, 0, 1, () => cab(660));
        const v = u - hit2,
          h = v > 0;
        const x = lerp(1300, 1520, ss(hit2 - 0.5, hit2, u)) - (h ? ss(0, 0.3, v) * 30 : 0);
        S.at(x, 930, h ? Math.sin(v * 40) * 0.012 * Math.exp(-v * 2) : 0, 4.9, () =>
          M.person(S, {
            w: 'him',
            fit: 'tee',
            look: h ? -0.3 : 0.7,
            eye: h ? (v < 0.5 ? 'wide' : 'smile') : 'open',
            mouth: h ? (v < 0.5 ? 'flat' : 'smile') : 'smile',
            dir: 1,
            walk: h ? null : t * 9,
            brow: h ? -0.5 : 0,
            blush: h ? 1 : 0.2,
            hl: h ? [-20, -29] : null || [-20, -30],
            hr: h ? [8, -44] : [20, -30],
          }),
        );
        if (h) {
          S.at(x + 16, 930 - 94 * 4.9, -0.4, back(0.7, 1, v), () => {
            S.paper(rect(-40, -13, 80, 26, 10), '#f2c9a0', { sh: 5 });
            S.paper(rect(-14, -13, 28, 26, 2), '#fff6e6', { sh: 0 });
          });
          for (let i = 0; i < 2; i++) sweat(S, x - 116 - i * 22, 520 + ((v * 70 + i * 30) % 64), 1.5);
          S.at(x - 190, 430, 0, back(0.9, 1.2, v), () => {
            bubble(S, 0, 0, 210, 110, 1, '#fffaf0', 1);
            text(S, '没事', 0, -55, 54, '#6a6a9c');
          });
        }
      },
      ['#b9b6e4', '#7f7cc0'],
    );
};
// ---------- 往后的风雨 我都挡在前面
X.rain = (S, t, u, d) => {
  sky(S, ['#6d78b8', '#454e96', '#2a3172', '#171c4c'], 1250, 560, 1200);
  const c = { x: u * 22, z: 1.05 + u * 0.03, px: 1100, py: 700 };
  lay(S, c, 0.4, () => clouds(S, 130, 141, 8, '#3a427f', -t, 30, 2));
  const drop = (seed, n, a) => {
    const r = rng(seed);
    S.x.save();
    S.x.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const v = 1500 + r() * 500;
      let x = r() * 2700 - 100 - t * v * 0.45,
        y = r() * 1400 + t * v;
      x = (((x % 2700) + 2700) % 2700) - 200;
      y = (((y % 1300) + 1300) % 1300) - 120;
      const L0 = 40 + r() * 40;
      if (x > 930 && x < 1500 && y > lerp(300, 360, cl((x - 930) / 500))) continue;
      S.x.strokeStyle = `rgba(190,205,255,${a * (0.5 + r() * 0.5)})`;
      S.x.lineWidth = 3 + r() * 2;
      S.x.beginPath();
      S.x.moveTo(x, y);
      S.x.lineTo(x - L0 * 0.42, y + L0);
      S.x.stroke();
    }
    S.x.restore();
  };
  drop(5, 130, 0.45);
  lay(S, c, 1, () => {
    S.paper(rect(-300, 930, 2700, 400), '#39407f', { sh: 14, dy: -6 });
    S.halo(1290, 700, 420, '255,220,150', 0.75);
    S.at(1310, 960, 0, 4.7, () =>
      M.person(S, { w: 'her', look: -0.6, eye: 'open', mouth: 'smile', blush: 0.6, hl: [-22, -42], hr: [8, -42] }),
    );
    S.at(1000, 960, -0.03, 4.9, () =>
      M.person(S, {
        w: 'him',
        look: -0.5,
        dir: -1,
        eye: 'open',
        brow: 0.9,
        mouth: 'flat',
        hl: [-26, -60],
        hr: [27, -40],
      }),
    );
    S.at(872, 530, -0.46 + Math.sin(t * 7) * 0.03, 1, () => {
      S.paper(rect(-6, -10, 12, 250, 5), '#c9905c', { sh: 6 });
      S.paper(
        P(
          'M-360 0Q-330 -250 0 -262Q330 -250 360 0Q300 -44 240 0Q180 -44 120 0Q60 -44 0 0Q-60 -44 -120 0Q-180 -44 -240 0Q-300 -44 -360 0Z',
        ),
        '#f7c95f',
        { sh: 20 },
      );
      for (const a of [-240, -120, 0, 120, 240]) {
        S.x.strokeStyle = 'rgba(180,110,40,.4)';
        S.x.lineWidth = 3;
        S.x.beginPath();
        S.x.moveTo(0, -262);
        S.x.quadraticCurveTo(a * 0.9, -190, a, 0);
        S.x.stroke();
      }
      S.paper(rect(-5, -290, 10, 32, 4), '#c9905c', { sh: 3 });
    });
    for (let i = 0; i < 14; i++) {
      const r = rng(i);
      const k = (t * 3 + r()) % 1;
      const x = 610 + r() * 560;
      S.alpha(1 - k, () =>
        S.paper(circ(x - k * 50 * (r() + 0.4), 440 + Math.abs(x - 840) * 0.16 - Math.sin(k * 2) * 60, 5), '#cfdcff', {
          sh: 0,
        }),
      );
    }
  });
  drop(9, 60, 0.7);
};
// ---------- 厨房与书桌：他把她爱吃的端了回来
X.cook = (S, t, u, d) => {
  sky(S, ['#3a3f86', '#2a2f70', '#1c2154'], 960, 540, 1200);
  const srv = ss(3.7, 4.9, u);
  const c = { z: lerp(1, 1.13, ss(3.4, 5.6, u)), px: 1250, py: 640 };
  lay(S, c, 1, () => {
    S.paper(rect(60, 80, 1800, 900, 22), RW3, { sh: 34 });
    const kl = rect(86, 106, 820, 848, 8),
      kr = rect(946, 106, 888, 848, 8);
    S.clip(kl, () => {
      S.x.fillStyle = '#ffdca8';
      S.x.fillRect(86, 106, 820, 848);
      S.halo(480, 330, 520, '255,240,200', 0.7);
      for (let j = 0; j < 7; j++)
        for (let i = 0; i < 12; i++) {
          S.x.strokeStyle = 'rgba(200,140,90,.22)';
          S.x.lineWidth = 2;
          S.x.strokeRect(86 + i * 70, 106 + j * 62, 70, 62);
        }
      S.paper(rect(120, 170, 300, 120, 8), RW2, { sh: 10 });
      S.paper(rect(268, 170, 4, 120), RW3, { sh: 0 });
      S.paper(P('M560 106H760L800 250H520Z'), '#c9cfe4', { sh: 12 });
      for (let i = 0; i < 4; i++)
        S.at(150 + i * 62, 400, 0, 1, () => {
          S.x.strokeStyle = '#8a5a48';
          S.x.lineWidth = 5;
          S.x.beginPath();
          S.x.moveTo(0, -50);
          S.x.lineTo(0, -10);
          S.x.stroke();
          S.paper(
            i % 2 ? circ(0, 16, 25) : P('M-10 -14H10V40Q0 52 -10 40Z'),
            ['#c9604a', '#b8bed4', '#8f98b8', '#e9b044'][i],
            { sh: 6 },
          );
        });
      S.x.strokeStyle = '#8a5a48';
      S.x.lineWidth = 6;
      S.x.beginPath();
      S.x.moveTo(120, 350);
      S.x.lineTo(380, 350);
      S.x.stroke();
    });
    S.clip(kr, () => {
      S.x.fillStyle = '#8a86c4';
      S.x.fillRect(946, 106, 888, 848);
      S.halo(1540, 480, 520, '255,226,170', 0.75);
      S.paper(rect(1010, 170, 250, 230, 6), RW2, { sh: 10 });
      S.clip(rect(1026, 186, 218, 198), () => {
        S.x.fillStyle = '#1f2866';
        S.x.fillRect(1026, 186, 218, 198);
        stars(S, 8, 18, t, { x: 1026, y: 186, w: 218, h: 198 });
        C.moon(S, 1180, 240, 26, phase(t), -0.5, { h: 4, a: 0.5 });
      });
      S.paper(rect(1400, 200, 380, 16, 4), RW2, { sh: 10 });
      ['#e5786c', '#f2cf77', '#8ccab8', '#7fb3d8', '#d8c2f0'].forEach((q, i) =>
        S.paper(rect(1420 + i * 30, 110 + i * 5, 26, 90 - i * 5, 3), q, { sh: 4 }),
      );
      S.at(1660, 200, 0, 0.75, () => T.panda(S));
    });
    // him cooking
    const toss = Math.abs(Math.sin((bi(t) * Math.PI) / 2));
    const gone = srv > 0;
    if (!gone)
      S.at(480, 938, 0, 4.5, () =>
        M.person(S, {
          w: 'him',
          fit: 'apron',
          look: 0.5,
          lookY: 0.3,
          eye: 'smile',
          mouth: 'smile',
          blush: 0.4,
          hr: [27, -42 - toss * 5],
          hl: [-20, -32],
          bob: -toss * 1.4,
        }),
      );
    S.clip(kl, () => {
      S.paper(rect(86, 800, 820, 170), RW, { sh: 14, dy: -4 });
      S.paper(rect(86, 786, 820, 26, 4), '#e9d2b4', { sh: 8 });
      S.at(690, 780, 0, 1, () => {
        for (let i = 0; i < 5; i++)
          S.glow(
            P(
              `M${-60 + i * 28} 6q-9 -20 2 ${-30 - Math.sin(t * 14 + i) * 7}q13 14 8 ${30 + Math.sin(t * 14 + i) * 7}Z`,
            ),
            i % 2 ? '#ffb458' : '#7fb8ff',
            0.8,
          );
        S.at(0, -44 - (gone ? 0 : toss * 14), gone ? 0 : -toss * 0.1, 1, () => {
          S.paper(rect(-196, -20, 110, 15, 7), '#5a3a40', { sh: 5 });
          S.paper(P('M-104 -24Q-90 40 0 42Q90 40 104 -24Z'), '#4a4a68', { sh: 10 });
          if (!gone) {
            const r = rng(6);
            for (let i = 0; i < 10; i++)
              S.at((r() - 0.5) * 140, -30 - r() * 26 - toss * (40 + r() * 90), t * 4 + i, 1, () =>
                S.paper(smooth(blobPts(0, 0, 17, 5, 12, i)), ['#a8604c', '#8d4a40', '#7fb86c', '#d9503f'][i % 4], {
                  sh: 4,
                }),
              );
          }
        });
      });
    });
    // desk + her
    S.at(1500, 936, 0, 4.4, () =>
      M.person(S, {
        w: 'her',
        look: lerp(0.3, -0.7, ss(2.8, 3.4, u)),
        lookY: lerp(0.5, 0, ss(2.6, 3.2, u)),
        eye: u > 4.7 ? 'heart' : u > 3.0 && u < 3.6 ? 'wide' : u > 3.6 ? 'smile' : blink(t) ? 'sleep' : 'half',
        mouth: u > 4.6 ? 'big' : u > 3 ? 'open' : 'flat',
        blush: ss(3.4, 5, u),
        hl: u > 4.6 ? [-24, -62] : [-12, -38 + Math.sin(t * 15) * 1.2],
        hr: u > 4.6 ? [24, -62] : [12, -38 - Math.sin(t * 15) * 1.2],
      }),
    );
    S.clip(kr, () => {
      S.paper(rect(1210, 770, 600, 30, 4), RW2, { sh: 14, dy: -3 });
      S.paper(rect(1236, 798, 40, 170), RW, { sh: 8 });
      S.paper(rect(1740, 798, 40, 170), RW, { sh: 8 });
      S.at(1560, 770, 0, 1, () => {
        S.paper(P('M-92 0L-80 -104H80L92 0Z'), '#d4d9ea', { sh: 10 });
        S.paper(heart(0, -52, 13), '#aab2d0', { sh: 0 });
        S.paper(rect(-110, -4, 220, 10, 4), '#b8bfd8', { sh: 4 });
      });
      S.at(1744, 770, 0, 0.8, () => {
        S.paper(ell(0, 0, 46, 11), '#e9b044', { sh: 5 });
        S.paper(rect(-5, -110, 10, 110), '#e9b044', { sh: 4 });
        S.paper(P('M-54 -96Q-44 -160 0 -164Q44 -160 54 -96Z'), '#f7c95f', { sh: 9 });
        S.glow(ell(0, -96, 48, 8), '#fff3cf', 1);
      });
    });
    S.paper(rect(900, 100, 50, 860), RW, { sh: 16 });
    S.paper(P('M900 960V560Q900 500 925 500Q950 500 950 560V960Z'), '#b98a70', { sh: 0 });
    // aroma ribbon
    const rb = ss(2.2, 3.4, u) * (1 - ss(4.8, 5.4, u));
    if (rb > 0.01) {
      const N = 60;
      const n = Math.floor(N * ss(2.2, 3.5, u));
      for (let j = 0; j < 3; j++) {
        S.x.save();
        S.x.globalAlpha = rb * 0.8;
        S.x.strokeStyle = ['#fff3cf', '#ffd59a', '#f7b3a0'][j];
        S.x.lineWidth = [17, 11, 7][j];
        S.x.lineCap = 'round';
        S.x.shadowColor = 'rgba(60,20,30,.4)';
        S.x.shadowBlur = 12;
        S.x.beginPath();
        for (let i = 0; i <= n; i++) {
          const q = i / N;
          const x = lerp(690, 1420, q),
            y = lerp(690, 560, q) - Math.sin(q * Math.PI) * 190 + Math.sin(q * 13 - t * 4 + j * 0.9) * (24 + j * 8);
          i ? S.x.lineTo(x, y) : S.x.moveTo(x, y);
        }
        S.x.stroke();
        S.x.restore();
      }
    }
    if (gone) {
      const x = lerp(820, 1190, srv);
      S.at(x, 966, 0, 4.5, () =>
        M.person(S, {
          w: 'him',
          fit: 'apron',
          look: 0.7,
          dir: 1,
          eye: 'smile',
          mouth: 'open',
          blush: 0.8,
          walk: srv < 1 ? t * 10 : null,
          hr: [25, -50],
          hl: [16, -46],
        }),
      );
      S.at(x + 124, 744, 0, 0.78, () => {
        for (let i = 0; i < 3; i++) {
          const k = (u * 0.7 + i / 3) % 1;
          puff(S, (i - 1) * 46, -50 - k * 120, 30 + k * 40, 0.5 * Math.sin(k * Math.PI));
        }
        dishTripe(S);
        flag(S, 26, -26, '牛肚');
      });
      if (u > 4.9)
        S.at(1350, 360, 0, back(4.9, 5.2, u) * (1 + 0.1 * pulse(t)), () => {
          S.halo(0, 0, 130, '255,150,150', 0.6);
          S.glow(heart(0, 0, 34), '#ff7486', 0.6);
        });
    }
  });
};
// ---------- 没写完的答案，折成会飞的纸鹤
const crane = (S, f, c = '#fff6e2') => {
  S.paper(P(`M-8 6L-58 ${-46 * f}L18 -8Z`), mix(c, '#c9cfee', 0.4), { sh: 6 });
  S.paper(P('M-40 12L-84 -6L-20 0L30 -2L62 -34L74 -26L60 -22L34 16Q0 26 -40 12Z'), c, { sh: 8 });
  S.paper(P(`M-10 6L-30 ${-70 * f}L32 -4Z`), '#ffffff', { sh: 8 });
};
X.sheets = (S, t, u, d) => {
  const calm = ss(4.6, 7.4, u);
  sky(
    S,
    [
      mix('#5b60ac', '#8f86d0', calm),
      mix('#3a4090', '#5f5fb8', calm),
      mix('#252b6c', '#3a4092', calm),
      mix('#151a48', '#20276a', calm),
    ],
    960,
    760,
    1200,
  );
  const c = { y: lerp(0, -16, calm), z: lerp(1.12, 1, ss(0, 7, u)) };
  lay(S, c, 0.1, () => {
    stars(S, 151, 120, t, { h: 760 });
    S.alpha(0.35 + 0.65 * calm, () => C.moon(S, 1500, 220, 96, phase(t), -0.5, { h: 4.6, a: 0.65 }));
  });
  const words = ['工作：____', '房子：____', '哪座城市：____', '什么时候：____', '以后：____', '？', '______', '？'];
  const r = rng(17);
  for (let i = 0; i < 22; i++) {
    const x = 80 + r() * 1760,
      y0 = r() * 760,
      s = 0.55 + r() * 0.7,
      ro = (r() - 0.5) * 0.6;
    const T0 = 4.5 + ((i * 7) % 22) * 0.19;
    const k = lin(T0, T0 + 0.7, u);
    const fy = ((y0 + u * (26 + s * 22)) % 880) - 60;
    if (k < 1)
      S.alpha(ss(0, 0.7, u) * (1 - k * 0.0), () =>
        S.at(x + Math.sin(u * 1.1 + i) * 30, fy, ro + Math.sin(u * 1.3 + i) * 0.14, s * (1 - k * 0.55), () => {
          S.x.save();
          for (const q of [S.x, S.gx]) {
            q.save();
            q.scale(1 - k * 0.6, 1);
          }
          S.paper(rect(-105, -72, 210, 144, 5), mix('#d6daf2', '#fff6e2', k), { sh: 16 });
          text(S, words[i % 8], 0, -18, words[i % 8].length < 2 ? 70 : 26, '#7a80b0');
          for (let j = 0; j < 2; j++) {
            S.x.fillStyle = 'rgba(120,128,180,.35)';
            S.x.fillRect(-74, 18 + j * 22, 148 - j * 50, 4);
          }
          for (const q of [S.x, S.gx]) q.restore();
          S.x.restore();
        }),
      );
    if (k > 0.6) {
      const v = u - T0 - 0.45;
      const f = Math.sin(t * 7 + i);
      const X0 = x + v * (60 + s * 60),
        Y0 = fy - v * v * 26 - v * 30;
      S.at(X0, Y0, -0.18, back(0.6, 1, k) * s * 1.05, () => {
        S.halo(0, 0, 90, '255,225,160', 0.55);
        crane(S, 0.75 + 0.4 * f, ['#fff6e2', '#ffe3a4', '#f7c9cf', '#cfe3f5'][i % 4]);
      });
    }
  }
  const hill = P('M-300 1400V900Q960 760 2220 900V1400Z');
  lay(S, c, 1, () => {
    S.paper(hill, mix('#3a4488', '#5f6fae', calm), { sh: 24 });
    S.paper(P('M-300 1400V960Q960 830 2220 960V1400Z'), mix('#2c3574', '#4a589a', calm), { sh: 14 });
    // red-wood bench
    S.paper(rect(620, 770, 680, 30, 8), RW2, { sh: 14 });
    for (const x of [650, 1240]) S.paper(rect(x, 796, 26, 120, 5), RW, { sh: 8 });
    S.paper(rect(620, 620, 680, 22, 8), RW2, { sh: 10 });
    for (let i = 0; i < 9; i++) S.paper(rect(650 + i * 76, 640, 14, 132, 4), RW, { sh: 6 });
    const lean = ss(6.2, 7.6, u);
    S.at(850, 905, 0, 4.4, () =>
      M.person(S, {
        w: 'him',
        pose: 'sit',
        look: lerp(0.1, 0.55, ss(3.8, 4.4, u)),
        lookY: u < 3.6 ? -0.5 : 0.1,
        eye: blink(t) ? 'sleep' : calm > 0.5 ? 'smile' : 'open',
        mouth: u > 4.2 ? 'smile' : 'flat',
        hl: u > 3.6 && u < 4.8 ? [-6, -34] : [-12, -26],
        hr: lean > 0.4 ? [30, -20] : u > 3.6 && u < 4.8 ? [6, -34] : [12, -26],
      }),
    );
    S.at(1068 - lean * 22, 905, 0, 4.4, () =>
      M.person(S, {
        w: 'her',
        pose: 'sit',
        look: lerp(0.2, -0.4, ss(4, 5, u)),
        lookY: u < 4.4 ? -0.7 : 0,
        eye: u < 4.2 ? 'worry' : lean > 0.8 ? 'sleep' : u < 6 ? 'star' : 'smile',
        mouth: u < 4.2 ? 'sad' : 'smile',
        lean: -0.1 * lean,
        tilt: -0.22 * lean,
        hl: [-9, -24],
        hr: [10, -24],
      }),
    );
    if (u > 3.4 && u < 4.75)
      S.at(850, 752 - ss(3.4, 3.7, u) * 0, Math.sin(u * 9) * 0.05, 1, () => {
        const k = ss(3.8, 4.6, u);
        S.paper(
          k < 0.5 ? rect(-60 * (1 - k * 0.6), -40, 120 * (1 - k * 0.6), 80, 3) : P('M-34 24L0 -34L34 24Z'),
          '#fff6e2',
          { sh: 10 },
        );
      });
    if (u > 4.6)
      S.at(850 + (u - 4.6) * 150, 740 - Math.pow(u - 4.6, 1.4) * 110, -0.2, 0.95, () => {
        S.halo(0, 0, 110, '255,225,160', 0.7);
        crane(S, 0.75 + 0.4 * Math.sin(t * 8), '#ffe3a4');
      });
  });
};
// ---------- 这一次 换我来勇敢：提灯跑遍整颗星球
X.lamp = (S, t, u, d) => {
  const run = ss(0.55, d - 0.02, u);
  const a = run * 352;
  space(S, { pal: 'indigo', t, X: 960, Y: 600 });
  S.x.fillStyle = `rgba(8,10,40,${lerp(0.5, 0, run)})`;
  S.x.fillRect(0, 0, 1920, 1080);
  const z = lerp(1.75, 1.22, ss(0.3, d, u));
  const Y = lerp(950, 640, ss(0.3, d, u));
  const amp = u > 0.55 && u < d ? 1 : 0;
  planet(S, {
    X: 960,
    Y,
    s: z,
    rot: -a,
    t,
    grow: FULL,
    dark: { from: a + 5, to: 360 + (run < 0.02 ? -5 : -2), a: 0.92 },
    couple: (on) => {
      on(
        a,
        () => {
          S.halo(24, -44, 150, '255,220,140', 0.85);
          M.person(S, {
            w: 'him',
            look: 0.7,
            dir: 1,
            eye: u < 0.5 ? 'open' : 'open',
            brow: 0.8,
            mouth: run > 0.05 ? 'open' : 'flat',
            walk: amp ? t * 21 : null,
            lean: amp * 0.13,
            hr: [26, -56],
            hl: [-22, -42],
          });
          S.at(29, -58, Math.sin(t * 12) * 0.12, 1, () => {
            S.x.strokeStyle = '#8a5a48';
            S.x.lineWidth = 1.4;
            S.x.beginPath();
            S.x.moveTo(0, -2);
            S.x.lineTo(0, 5);
            S.x.stroke();
            S.paper(rect(-6, 4, 12, 3, 1), RW2, { sh: 1, rw: 0.4 });
            S.glow(P('M-6.5 7H6.5L5.5 21H-5.5Z'), '#ffdf94', 1);
            S.paper(rect(-6, 21, 12, 3, 1), RW2, { sh: 1, rw: 0.4 });
          });
        },
        0.95,
      );
    },
  });
  C.moon(S, 1600, 230, 86, phase(t), -0.5, { h: 4.6, a: 0.3 + 0.35 * run });
};
// ---------- 全部点亮
X.pl4 = (S, t, u, d) => {
  const p = 1 + 0.12 * Math.exp(-u * 2.4);
  space(S, { pal: 'gold', pal2: 'dusk', mix: ss(1, 4, u) * 0.35, t, X: 700, z: lerp(1.3, 1, out(0, 0.8, u)), warm: 1 });
  B.orbit(S);
  const [mx, my] = B.moonOrbit(-0.42 + u * 0.05);
  C.moon(S, mx, my, 118, 1, 0, { h: 4.6, a: 0.8 });
  [
    [260, 250, 220, '#ffd27a'],
    [1130, 190, 240, '#ff9cb4'],
    [240, 860, 190, '#9be6ff'],
    [1180, 900, 210, '#ffe6a8'],
    [980, 120, 160, '#c5b2ff'],
    [400, 140, 170, '#8ff0c0'],
  ].forEach(([x, y, R, co], i) => {
    firework(S, x, y, R, u - i * BEAT * 0.5, co, i, 18);
    firework(S, x + 60, y - 20, R * 0.8, u - i * BEAT * 0.5 - 2.26, co, i + 4, 16);
  });
  planet(S, {
    X: 700,
    Y: 556,
    s: lerp(1.22, 1, out(0, 0.9, u)) * p,
    rot: 8 + u * 2,
    t,
    grow: FULL,
    warm: 1,
    heartGlow: 1.1,
    couple: (on) =>
      on(
        6,
        () =>
          pair(S, t, {
            s: 1.0,
            g: 46,
            y1: -Math.abs(Math.sin(bi(t) * Math.PI)) * 9,
            y2: -Math.abs(Math.sin(bi(t) * Math.PI + 0.4)) * 9,
            him: { eye: 'smile', mouth: 'open', hl: [-24, -74] },
            her: { eye: 'smile', mouth: 'open', hr: [23, -70] },
          }),
        1,
        -3,
      ),
  });
  if (u < 0.5) {
    S.x.fillStyle = `rgba(255,244,214,${0.5 * (1 - u / 0.5)})`;
    S.x.fillRect(0, 0, 1920, 1080);
  }
};
// ---------- 三十二岁的你 依然闪闪发光
X.hers = (S, t, u, d) => {
  sky(S, ['#ffe6b0', '#f3b08c', '#c9789a', '#7a58a4', '#3a3784'], 960, 470, 1150);
  S.at(960, 480, t * 0.05, 1, () => {
    S.x.save();
    S.x.globalCompositeOperation = 'screen';
    for (let i = 0; i < 20; i++)
      S.at(0, 0, (i / 20) * TAU, 1, () => {
        const g = S.x.createLinearGradient(0, -300, 0, -1300);
        g.addColorStop(0, 'rgba(255,236,180,.42)');
        g.addColorStop(1, 'rgba(255,236,180,0)');
        S.x.fillStyle = g;
        S.x.fill(
          poly([
            [-26, -300],
            [26, -300],
            [104, -1300],
            [-104, -1300],
          ]),
        );
      });
    S.x.restore();
  });
  C.moon(S, 960, 480, 400 * back(0, 0.6, u, 0.8) + 4 * pulse(t), 1, 0, { h: 2.3, a: 0.6, g: 0.28 });
  const r = rng(8);
  for (let i = 0; i < 34; i++) {
    const a = i * 2.4 + t * 0.35,
      q = 430 + r() * 330;
    const x = 960 + Math.cos(a) * q * 1.15,
      y = 480 + Math.sin(a) * q * 0.8;
    S.glow(
      r() < 0.5 ? star4(x, y, 10 + 10 * pulse(t + r())) : star5(x, y, 9 + r() * 8),
      i % 3 ? '#fff3c4' : '#ffd873',
      1,
    );
  }
  // 32 balloons
  for (const [n, x, ph, co] of [
    ['3', 430, 0, '#ef7f8c'],
    ['2', 1490, 1, '#7fb3e8'],
  ])
    S.at(
      x,
      lerp(1300, 420, back(0.2 + ph * 0.12, 1.0 + ph * 0.12, u, 1)) + Math.sin(t * 1.6 + ph) * 14,
      Math.sin(t * 1.3 + ph) * 0.06,
      1,
      () => {
        S.x.strokeStyle = 'rgba(255,250,235,.7)';
        S.x.lineWidth = 3;
        S.x.beginPath();
        S.x.moveTo(0, 130);
        S.x.quadraticCurveTo(20, 360, -10, 760);
        S.x.stroke();
        const c2 = S.x;
        c2.save();
        c2.font = '330px WK';
        c2.textAlign = 'center';
        c2.textBaseline = 'middle';
        c2.lineJoin = 'round';
        c2.shadowColor = 'rgba(40,20,60,.5)';
        c2.shadowBlur = 30;
        c2.shadowOffsetY = 8;
        c2.strokeStyle = co;
        c2.lineWidth = 74;
        c2.strokeText(n, 0, 0);
        c2.shadowColor = 'transparent';
        c2.lineWidth = 60;
        c2.strokeStyle = mix(co, '#ffffff', 0.22);
        c2.strokeText(n, -4, -6);
        c2.fillStyle = mix(co, '#ffffff', 0.22);
        c2.fillText(n, -4, -6);
        c2.lineWidth = 9;
        c2.strokeStyle = 'rgba(255,255,255,.6)';
        c2.strokeText(n, -7, -12);
        c2.restore();
      },
    );
  const sp = Math.sin(u * 2.2) * 0.05;
  S.k = 1.8;
  S.at(960, 1010, sp, 7.6, () =>
    M.person(S, {
      w: 'her',
      fit: 'dress',
      look: Math.sin(u * 1.5) * 0.35,
      eye: u < 1.1 ? (blink(t) ? 'sleep' : 'open') : 'smile',
      mouth: u > 1 ? 'open' : 'smile',
      blush: 0.8,
      hl: [-23, -44 + Math.sin(u * 2.4) * 3],
      hr: [23, -44 - Math.sin(u * 2.4) * 3],
      tilt: Math.sin(u * 2.2) * 0.06,
    }),
  );
  S.k = 1;
};
// ---------- 这一次他先伸手
X.jump4 = (S, t, u, d) => {
  const J = u - 2.75;
  sky(S, ['#ffe9b4', '#ffc08c', '#e78c98', '#9a68b0', '#46408c'], 1350, 820, 1250);
  lay(S, {}, 1, () => stars(S, 161, 60, t, { h: 460 }));
  const rise = ss(1.6, 3.8, u);
  C.moon(S, 1420, lerp(1700, 1010, rise), 470, 1, 0, { h: 1.9, a: 0.6, g: 0.25 });
  clouds(S, 620, 7, 6, '#eab0b4', t, 6, 1.2);
  clouds(S, 820, 8, 7, '#f5c8b8', t, 10, 1.5);
  // friends come along
  const fl = (k, x, y, s, fn) => S.at(x, y + Math.sin(t * 1.7 + k) * 10, Math.sin(t * 1.1 + k) * 0.04, s, fn);
  const e = ss(0.2, 3.8, u);
  fl(0, lerp(-300, 760, e), lerp(420, 190, e), 0.52, () => {
    S.paper(P('M-330 -40L300 -14L-150 40Z'), '#c9d3ee', { sh: 12 });
    S.at(-30, -14, 0, 1.7, () => T.panda(S));
    S.paper(P('M-330 -40L300 -14L-60 22Z'), '#f4f6ff', { sh: 8 });
    S.paper(P('M-150 40L-60 22L300 -14L-96 92Z'), '#dfe6f8', { sh: 6 });
  });
  fl(1, lerp(2200, 1180, e), lerp(500, 250, e), 0.5, () => {
    S.at(0, 40, 0, 1.8, () => T.dog(S));
    const p = P('M-236 -66C-190 110 190 110 236 -66C170 26 -170 26 -236 -66Z');
    S.glow(p, '#ffe9ae', 0.5);
  });
  fl(2, lerp(1650, 1700, e), lerp(1300, 390, e), 0.62, () => {
    S.paper(circ(0, -250, 180), '#ef8f94', { sh: 20 });
    for (const a of [-90, 0, 90]) S.paper(ell(a * 0.9, -250, 34, 178), '#fff1dc', { sh: 0, rim: 0.2 });
    S.x.strokeStyle = 'rgba(255,240,210,.8)';
    S.x.lineWidth = 3;
    for (const a of [-1, 1]) {
      S.x.beginPath();
      S.x.moveTo(a * 140, -140);
      S.x.lineTo(a * 92, 48);
      S.x.stroke();
    }
    S.at(0, 96, 0, 1.5, () => T.bear(S));
    S.paper(P('M-110 44H110L92 128Q0 142 -92 128Z'), '#c98a5c', { sh: 10 });
  });
  S.paper(P('M-400 1300V742Q120 722 640 752Q742 760 752 800Q700 850 716 930Q650 1010 690 1300Z'), '#6a5aa6', {
    sh: 26,
  });
  S.paper(P('M-400 770Q120 736 640 762Q742 766 752 800Q640 812 520 800Q200 806 -400 830Z'), '#8fc08f', { sh: 8 });
  for (let i = 0; i < 9; i++)
    S.at(-40 + i * 74, 770 - ((i * 13) % 4) * 3, Math.sin(t * 2 + i) * 0.08, 1.6, () =>
      D.flower(S, 0, 18 + (i % 3) * 6, ['#fff1d8', '#f7b3bb', '#ffd873'][i % 3]),
    );
  if (J < 0) {
    const of = ss(0.5, 0.95, u),
      run = lin(1.75, 2.75, u);
    if (run <= 0) {
      S.at(560, 770, 0, 3.5, () =>
        M.person(S, {
          w: 'him',
          look: -0.8,
          dir: -1,
          eye: 'smile',
          mouth: 'open',
          brow: 0.3,
          hl: [lerp(-20, -32, of), lerp(-29, -42, of)],
          hr: [20, -29],
        }),
      );
      const got = ss(1.15, 1.5, u);
      S.at(360, 772, 0, 3.5, () =>
        M.person(S, {
          w: 'her',
          look: 0.8,
          eye: got > 0.5 ? 'smile' : 'wide',
          mouth: got > 0.5 ? 'open' : 'o',
          blush: 0.8,
          hr: [lerp(18, 29, got), lerp(-27, -41, got)],
        }),
      );
    } else
      S.at(lerp(460, 700, run), 770 - Math.abs(Math.sin(bi(t) * Math.PI * 2)) * 10, 0, 1, () =>
        S.flip(() =>
          pair(S, t, {
            s: 3.5,
            g: 47,
            walk: bi(t) * Math.PI * 2,
            dir: -1,
            him: { look: -0.7, eye: 'open', mouth: 'open' },
            her: { look: -0.6, eye: 'smile', mouth: 'open' },
          }),
        ),
      );
  } else {
    const k = cl(J / 1.25);
    const x = lerp(700, 1420, k);
    S.at(x, k < 1 ? lerp(770, 548, k) - Math.sin(k * Math.PI) * 250 : 548, 0.06 * Math.sin(k * Math.PI), 1, () =>
      S.flip(() =>
        pair(S, t, {
          s: 3.4,
          g: 50,
          handY: k < 1 ? -48 : -33,
          walk: k < 1 ? 1.2 : null,
          dir: -1,
          him: {
            look: -0.5,
            eye: 'smile',
            mouth: 'big',
            hr: k < 1 ? [24, -76] : null,
            hl: k < 1 ? [-24, -50] : [-23.5, -33],
          },
          her: { look: -0.3, eye: 'smile', mouth: 'open', hl: k < 1 ? [-23, -72] : null },
        }),
      ),
    );
  }
};
// ---------- 坐在月亮上，看着自己的小星球
X.shoulder = (S, t, u, d) => {
  space(S, { pal: 'indigo', pal2: 'rose', mix: 0.35, t, X: 960, Y: 400 });
  S.at(0, 0, 0, 1, () => stars(S, 171, 90, t, { h: 900 }));
  planet(S, { X: 960, Y: 330, s: 0.62 + u * 0.012, rot: t * 4, t, grow: FULL, warm: 1, heartGlow: 0.9 });
  C.moon(S, 960, 1700, 960, 1, 0, { h: 1.35, a: 0.55, g: 0.22 });
  const l = ss(0.2, 1.5, u);
  S.k = 1.4;
  S.at(860, 790, 0, 4.6, () =>
    M.person(S, { w: 'him', back: 1, pose: 'sit', tilt: 0.05 * l, hr: [20, -20], hl: [-20, -18] }),
  );
  S.at(1046 - l * 24, 794, 0, 4.6, () =>
    M.person(S, { w: 'her', back: 1, pose: 'sit', tilt: -0.24 * l, lean: -0.07 * l, hr: [17, -18], hl: [-14, -20] }),
  );
  S.at(860, 790, 0, 4.6, () =>
    S.at(0, 13, 0, 1, () =>
      S.paper(
        M.limb(
          [
            [13, -51],
            [lerp(20, 28, l), lerp(-34, -49, l)],
            [lerp(20, 45, l), lerp(-22, -39, l)],
          ],
          4.4,
          3.8,
        ),
        '#444a70',
        { sh: 4, rw: 0.8, rim: 0.45 },
      ),
    ),
  );
  S.k = 1;
  if (u > 1.2)
    for (let i = 0; i < 8; i++) {
      const k = ((u - 1.2) * 0.4 + i / 8) % 1;
      S.alpha(Math.sin(k * Math.PI) * 0.9, () =>
        S.glow(
          i % 2
            ? star4(960 + Math.sin(i * 2.1) * 220, 700 - k * 330, 12)
            : heart(960 + Math.sin(i * 2.1) * 220, 700 - k * 330, 13),
          i % 2 ? '#ffe6a6' : '#ff9cab',
          0.8,
        ),
      );
    }
};
// ---------- 柴米油盐是一座城
X.salt = (S, t, u, d) => {
  sky(S, ['#fff1c4', '#ffd08e', '#f59d8c', '#b9779c', '#5f519a'], 1500, 760, 1350);
  const pos = u * 150;
  const L1 = (dp, fn) => S.at(-pos * dp, 0, 0, 1, fn);
  S.at(1560, 760, 0, 1, () => {
    S.halo(0, 0, 560, '255,236,180', 0.8);
    S.glow(circ(0, 0, 130), '#ffe9b0', 0.8);
  });
  L1(0.2, () => clouds(S, 260, 181, 6, '#ffe0c0', t, 8, 1.4, { sa: 0.2 }));
  L1(0.35, () => S.paper(ridge(760, 150, 19, 190, -300, 2800), '#d99a9c', { sh: 14, sa: 0.25 }));
  const lab = (x, y, s, w, co = '#fff6e2') => text(S, w, x, y, s, co);
  L1(0.7, () => {
    // the pantry skyline
    S.at(230, 860, 0, 1, () => {
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 4 - i; j++)
          S.at(-130 + j * 78 + i * 39, -40 - i * 64, 0, 1, () => {
            S.paper(circ(0, 0, 40), '#a8704c', { sh: 10 });
            S.paper(circ(0, 0, 30), '#e0b07c', { sh: 0 });
            S.x.strokeStyle = 'rgba(120,70,40,.4)';
            S.x.lineWidth = 3;
            for (const q of [10, 20]) {
              S.x.beginPath();
              S.x.arc(0, 0, q, 0, TAU);
              S.x.stroke();
            }
          });
      S.paper(circ(-14, -260, 46), '#fffaf0', { sh: 10 });
      lab(-14, -258, 56, '柴', '#8a4a34');
    });
    S.at(660, 870, 0, 1, () => {
      S.paper(P('M-150 0Q-176 -210 -110 -330Q-60 -360 0 -340Q60 -360 110 -330Q176 -210 150 0Z'), '#f6e6c8', { sh: 20 });
      S.paper(P('M-100 -330Q-120 -392 -60 -380Q0 -400 60 -380Q120 -392 100 -330Q0 -300 -100 -330Z'), '#fff8ea', {
        sh: 8,
      });
      S.paper(P('M-104 -326Q0 -298 104 -326L104 -310Q0 -282 -104 -310Z'), '#c9604a', { sh: 4 });
      S.paper(circ(0, -160, 76), '#c9503f', { sh: 4 });
      lab(0, -158, 92, '米');
    });
    S.at(1060, 870, 0, 1, () => {
      S.paper(P('M-78 0V-280Q-78 -340 -34 -370V-450H34V-370Q78 -340 78 -280V0Z'), '#f0b445', { sh: 20 });
      S.glow(P('M-60 -12V-270Q0 -300 60 -270V-12Z'), '#ffd15c', 0.35);
      S.paper(rect(-42, -490, 84, 50, 8), '#c9604a', { sh: 8 });
      S.paper(rect(-58, -230, 116, 130, 8), '#fffaf0', { sh: 5 });
      lab(0, -164, 88, '油', '#c98a2c');
    });
    S.at(1420, 870, 0, 1, () => {
      S.paper(P('M-92 0L-74 -300H74L92 0Z'), '#dfe8f8', { sh: 20 });
      S.paper(P('M-82 -300Q-76 -390 0 -396Q76 -390 82 -300Z'), '#9aa6cc', { sh: 10 });
      for (let i = 0; i < 5; i++)
        S.paper(circ(-36 + i * 18, -362 + Math.abs(i - 2) * 5, 5), '#5a628f', { sh: 0, rim: 0 });
      lab(0, -150, 96, '盐', '#5a6fb0');
    });
    S.at(1830, 870, 0, 1, () => {
      S.paper(P('M-84 0Q-110 -140 -50 -220V-300H50V-220Q110 -140 84 0Z'), '#6b3a3a', { sh: 20 });
      S.paper(rect(-34, -340, 68, 48, 8), '#c9604a', { sh: 6 });
      S.paper(circ(0, -110, 58), '#fff1dc', { sh: 4 });
      lab(0, -108, 72, '醋', '#6b3a3a');
    });
    S.at(2180, 870, 0, 1, () => {
      S.paper(P('M-100 0Q-130 -170 0 -190Q130 -170 100 0Z'), '#5f8f86', { sh: 18 });
      S.paper(ell(0, -190, 62, 16), '#8fc0b4', { sh: 6 });
      lab(0, -90, 88, '茶');
    });
  });
  S.paper(P('M-100 1300V872Q960 830 2020 860V1300Z'), '#e0a878', { sh: 20, dy: -6 });
  S.x.save();
  S.x.fillStyle = 'rgba(255,240,205,.8)';
  S.x.beginPath();
  S.x.moveTo(1540, 856);
  S.x.lineTo(1570, 856);
  S.x.quadraticCurveTo(1400, 930, 1180, 1100);
  S.x.lineTo(500, 1100);
  S.x.quadraticCurveTo(1300, 960, 1540, 856);
  S.x.fill();
  S.x.restore();
  S.at(lerp(560, 900, u / d), lerp(1000, 972, u / d), 0, 1, () => {
    pair(S, t, {
      s: 3.9,
      g: 47,
      walk: bi(t) * Math.PI,
      dir: 1,
      him: { fit: 'tee', look: 0.6, eye: 'smile', mouth: 'open', hl: [-23, -34] },
      her: { fit: 'dress', look: 0.3, eye: 'smile', mouth: 'open' },
    });
    S.at(-92 - 92, -118, Math.sin(t * 5) * 0.06, 1, () => {
      S.x.strokeStyle = '#a86b45';
      S.x.lineWidth = 6;
      S.x.beginPath();
      S.x.arc(0, -6, 34, Math.PI, 0);
      S.x.stroke();
      for (const [a, q] of [
        [-18, '#7fb86c'],
        [4, '#e5786c'],
        [22, '#f2cf77'],
      ])
        S.paper(circ(a, -12, 16), q, { sh: 4 });
      S.paper(P('M-46 -8H46L34 48H-34Z'), '#c98a5c', { sh: 8 });
    });
  });
};
// ---------- 把日子酿成诗行：一路的画面挂成一行行诗
let TH = null;
function thumbs() {
  if (TH) return TH;
  const { Stage, createCanvas } = L;
  const s = new Stage();
  const list = [
    [A.meet, 21.6, 18.45],
    [A.pot, 24.6, 22.9],
    [A.bund, 45.8, 36.45],
    [A.warm, 66.2, 63.5],
    [A.jump1, 86.6, 81.65],
    [B.brave, 115, 114.05],
    [B.sea, 128.2, 123.2],
    [B.harbin, 167.3, 165.55],
    [B.show, 170, 168.44],
    [B.dome, 174.8, 170.68],
    [B.wed, 192.4, 188.85],
    [B.dune, 198.6, 193.4],
    [X.sun, 248.6, 245.42],
    [X.drag, 244.6, 240.9],
    [X.cook, 294.2, 289],
    [B.cert, 187.6, 184.1],
  ];
  TH = list.map(([f, t, a]) => {
    s.reset();
    f(s, t, t - a, 6);
    s.k = 1;
    s.finish({ bloom: 0.95, vig: 0.3 });
    const c = createCanvas(520, 292);
    const x = c.getContext('2d');
    x.imageSmoothingQuality = 'high';
    x.drawImage(s.c, 0, 0, 520, 292);
    return c;
  });
  return TH;
}
X.verse = (S, t, u, d) => {
  const th = thumbs();
  sky(S, ['#8d80cc', '#5f5ab0', '#3d3f90', '#23296a'], 960, 620, 1250);
  const c = { x: lerp(-60, 120, u / d), z: lerp(1.12, 1, ss(0, 2.4, u)), py: 480 };
  lay(S, c, 0.2, () => stars(S, 191, 120, t, { h: 1000 }));
  lay(S, c, 1, () => {
    for (let col = 0; col < 5; col++) {
      const x = 1640 - col * 350;
      const sw = Math.sin(t * 1.1 + col) * 0.012;
      S.at(x, -90, sw, 1, () => {
        S.x.strokeStyle = 'rgba(255,240,210,.7)';
        S.x.lineWidth = 3;
        S.x.beginPath();
        S.x.moveTo(0, 0);
        S.x.lineTo(0, 1010 - (col % 2) * 60);
        S.x.stroke();
        for (let j = 0; j < 3; j++) {
          const i = col * 3 + j;
          if (i > 14) return;
          const a = 0.05 + i * 0.12;
          const k = back(a, a + 0.4, u);
          if (k <= 0) continue;
          const y = 262 + j * 262 + (col % 2) * 52;
          S.at(0, y, (((i * 37) % 7) - 3) * 0.012 + Math.sin(t * 1.4 + i) * 0.012, k * 0.92, () => {
            S.paper(rect(-154, -104, 308, 200, 8), '#fff8ea', { sh: 20 });
            S.x.drawImage(th[i], -142, -92, 284, 160);
            S.gx.save();
            S.gx.globalCompositeOperation = 'destination-out';
            S.gx.fillRect(-154, -104, 308, 200);
            S.gx.restore();
            S.paper(rect(-12, -116, 24, 26, 5), '#e9b044', { sh: 4 });
          });
        }
        S.glow(star5(0, 1016 - (col % 2) * 60, 17), '#ffe08a', 0.7);
      });
    }
  });
  S.paper(P('M-100 1300V980Q960 900 2020 980V1300Z'), '#3a3f86', { sh: 22, dy: -6 });
  S.at(960, 1040, 0, 1, () =>
    pair(S, t, {
      s: 3.0,
      g: 47,
      him: { look: 0.3, lookY: -0.9, eye: 'open', mouth: 'smile', hl: [-23, -72] },
      her: { look: -0.1, lookY: -0.9, eye: 'star', mouth: 'open', hr: [23, -68] },
    }),
  );
};
// ---------- 生日快乐
X.cake = (S, t, u, d) => {
  const bd = t - 337.28;
  sky(S, ['#ffe0a8', '#f2a48c', '#c9749a', '#73529f', '#332f78'], 960, 640, 1200);
  lay(S, {}, 1, () => stars(S, 201, 70, t, { h: 560 }));
  C.moon(S, 960, 330, 240, 1, 0, { h: 2.8, a: 0.65, g: 0.3 });
  // bunting
  const W = '生日快乐';
  S.x.strokeStyle = 'rgba(255,245,220,.8)';
  S.x.lineWidth = 4;
  S.x.beginPath();
  S.x.moveTo(-20, 110);
  S.x.quadraticCurveTo(960, 330, 1940, 110);
  S.x.stroke();
  for (let i = 0; i < 15; i++) {
    const q = (i + 0.5) / 15;
    const x = -20 + 1960 * q,
      y = (1 - q) * (1 - q) * 110 + 2 * q * (1 - q) * 330 + q * q * 110;
    if ((i >= 5 && i <= 9 && i !== 7) || i === 7) {
    }
    const wi = { 4: 0, 6: 1, 8: 2, 10: 3 }[i];
    S.at(x, y, (q - 0.5) * -0.2 + Math.sin(t * 2 + i) * 0.05, 1, () => {
      if (wi != null) {
        const k = back(
          beat(596) + [-0.16, 0.4, 0.62, 1.18][wi] - 0.12,
          beat(596) + [-0.16, 0.4, 0.62, 1.18][wi] + 0.2,
          t,
        );
        S.paper(P('M-64 0H64V104L0 146L-64 104Z'), ['#e5786c', '#f2b04c', '#6aa88c', '#5c86d8'][wi], { sh: 14 });
        if (k > 0) S.at(0, 62, 0, k, () => text(S, W[wi], 0, 0, 84, '#fff6e2', { glow: 0.25 }));
      } else S.paper(P('M-44 0H44L0 84Z'), ['#ffd15c', '#ef7f8c', '#7fb3e8', '#8ccab8'][i % 4], { sh: 9 });
    });
  }
  const g = curve(960, 900 + 1500, 1500);
  S.paper(g.path(0), '#7fb083', { sh: 26, dy: -6 });
  S.paper(g.path(-40), '#96c291', { sh: 12, dy: -4 });
  for (let i = 0; i < 13; i++)
    g.put(S, 160 + i * 135, 1.9, () => D.flower(S, 0, 16 + (i % 3) * 5, ['#fff1d8', '#f7b3bb', '#ffd873'][i % 3]), 36);
  const hop = (i) => -Math.abs(Math.sin(bi(t) * Math.PI + i)) * 22 * (bd > 0 ? 1 : 0.3);
  const ph = (S2, x, y, s, fn, hy, co) =>
    g.put(
      S,
      x,
      s,
      () =>
        S.at(0, hop(x) / s, 0, 1, () => {
          fn(S);
          S.at(0, hy, 0, 1, () => {
            S.paper(P('M-15 0L0 -36L15 0Q0 5 -15 0Z'), co, { sh: 4 });
            S.paper(circ(0, -36, 5), '#ffe08a', { sh: 2 });
          });
        }),
      y,
    );
  ph(S, 250, 40, 2.2, T.bear, -122, '#5c86d8');
  ph(S, 480, 56, 2.0, T.dog, -96, '#ef7f8c');
  ph(S, 1450, 56, 2.0, T.panda, -98, '#ffd15c');
  g.put(
    S,
    730,
    4.0,
    () =>
      M.person(S, {
        w: 'him',
        look: 0.8,
        eye: 'smile',
        mouth: 'open',
        blush: 0.6,
        party: 1,
        hl: [-22, -44],
        hr: [17, -46],
        bob: hop(1) / 6,
      }),
    60,
  );
  g.put(
    S,
    1195,
    4.0,
    () =>
      M.person(S, {
        w: 'her',
        fit: 'dress',
        look: -0.6,
        eye: bd < 0 ? 'sleep' : bd < 1.4 ? 'star' : 'smile',
        mouth: bd < 0 ? 'smile' : 'open',
        blush: 1,
        party: 1,
        hl: [-6, bd < 0.2 ? -50 : -46],
        hr: [4, bd < 0.2 ? -50 : -46],
        bob: bd > 0 ? hop(2) / 6 : 0,
      }),
    60,
  );
  S.at(960, 962, 0, 1.28, () => cakeArt(S, t, 1, 3));
  if (bd > -0.05) {
    confetti(S, 25, 90, t, 337.25, { x: 300, y: 900, v: 1250, spread: 1.4 });
    confetti(S, 26, 90, t, 337.25, { x: 1620, y: 900, v: 1250, spread: 1.4 });
    confetti(S, 28, 60, t, 338.62, { x: 960, y: 700, v: 1100 });
  }
};
function cakeArt(S, t, lit = 1, n = 1, sm = 0) {
  S.paper(ell(0, 0, 142, 20), '#e9ddd2', { sh: 12 });
  S.paper(P('M-108 -4V-84Q0 -66 108 -84V-4Q0 18 -108 -4Z'), '#fbe9cf', { sh: 10 });
  S.paper(P('M-108 -50Q0 -32 108 -50V-36Q0 -18 -108 -36Z'), '#e58c8f', { sh: 3 });
  S.paper(
    P(
      'M-112 -88Q-112 -108 0 -110Q112 -108 112 -88V-74Q104 -54 92 -72Q80 -48 64 -66Q50 -42 32 -62Q14 -40 -4 -61Q-22 -40 -40 -62Q-56 -44 -72 -68Q-86 -50 -98 -72Q-108 -62 -112 -76Z',
    ),
    '#fff8ec',
    { sh: 7 },
  );
  for (let i = 0; i < 5; i++) S.paper(circ(-76 + i * 38, -97 + Math.abs(i - 2) * 2, 8.5), '#d9485f', { sh: 4 });
  for (let j = 0; j < n; j++) {
    const x = n === 1 ? 0 : (j - 1) * 52,
      h = n === 1 ? 0 : j === 1 ? 0 : 8;
    S.at(x, h, 0, 1, () => {
      S.paper(rect(-5, -164, 10, 62, 2), ['#f7b3bb', '#f6c95e', '#a9d6ec'][n === 1 ? 1 : j], { sh: 4 });
      S.clip(rect(-5, -164, 10, 62, 2), () => {
        for (let k = 0; k < 4; k++)
          S.paper(
            poly([
              [-5, -116 - k * 13],
              [5, -122 - k * 13],
              [5, -117 - k * 13],
              [-5, -111 - k * 13],
            ]),
            '#fff4d8',
            { sh: 0, rim: 0, edge: 0 },
          );
      });
      if (lit > 0) {
        const f = 1 + 0.1 * Math.sin(t * 13 + j * 2) + 0.05 * Math.sin(t * 29 + j),
          w = Math.sin(t * 7 + j) * 2.4;
        S.halo(0, -184, 230 * lit * f, '255,200,110', 0.8 * lit);
        S.at(0, -166, w * 0.03, lit, () => {
          S.glow(P(`M0 ${-46 * f}C12 ${-28 * f} 11 -4 0 -1C-11 -4 -12 ${-28 * f} 0 ${-46 * f}Z`), '#ffc35e', 1);
          S.glow(P(`M0 ${-30 * f}C6 ${-20 * f} 6 -6 0 -4C-6 -6 -6 ${-20 * f} 0 ${-30 * f}Z`), '#fff6d8', 1);
        });
      }
    });
  }
}
// ---------- 往后每一年：四季转过去，月亮越来越近
X.seasons = (S, t, u, d) => {
  const q = (u / d) * 4;
  const P4 = [
    ['rose', 'teal'],
    ['teal', 'amber'],
    ['amber', 'ice'],
    ['ice', 'indigo'],
  ];
  const i = Math.min(3, Math.floor(q)),
    f = ss(0.45, 1, q - i);
  space(S, { pal: P4[i][0], pal2: P4[i][1], mix: f, t, X: 700, z: 1 });
  B.orbit(S);
  const a = -0.42 - u * 0.1 + ss(4.2, 5.6, u) * 0.1,
    k = ss(3.6, d, u);
  const mx = lerp(700 + Math.cos(a) * 735, 1290, k),
    my = lerp(496 + Math.sin(a) * 297, 420, k);
  C.moon(S, mx, my, lerp(118, 96, k), 1, 0, { h: 4.4, a: 0.7 });
  planet(S, {
    X: 700,
    Y: 556,
    s: 1,
    rot: 10 - (u / d) * 360 * ss(0, 1, u / d) * 1.0 + 0,
    t,
    grow: FULL,
    warm: 1,
    heartGlow: 1.1,
  });
  S.at(700, 556 - 262 - 4, 0, 1.02, () =>
    pair(S, t, {
      s: 1,
      g: 46,
      walk: bi(t) * Math.PI * 2,
      dir: 1,
      him: { fit: ['jacket', 'beach', 'tee', 'coat'][i], eye: 'smile', mouth: 'open' },
      her: { fit: ['hoodie', 'beach', 'dress', 'coat'][i], straw: i === 1, eye: 'smile', mouth: 'open', hr: [22, -60] },
    }),
  );
  const pt = (w, fn, n, vy) => {
    if (w <= 0) return;
    S.alpha(w, () => {
      const r = rng(w > 0 ? n : 1);
      for (let j = 0; j < 44; j++) {
        const kk = 0.6 + r();
        const x = ((r() * 1960 - u * 50 * kk + 1960 * 3) % 1960) - 20,
          y = ((r() * 1140 + u * vy * kk) % 1140) - 30;
        S.at(x + Math.sin(t * 2 + j) * 16, y, t * (r() - 0.5) * 4 + j, kk, () => fn(j));
      }
    });
  };
  const w = (j) => cl(1.25 - Math.abs(q - j - 0.5) * 1.25) * 1;
  pt(w(0), (j) => S.paper(P('M0 -9Q9 -3 0 10Q-9 -3 0 -9Z'), ['#ffd0dc', '#f3a5bd'][j % 2], { sh: 3 }), 11, 120);
  pt(w(1), (j) => S.glow(circ(0, 0, 3.4), '#d8ff9c', 0.9), 12, -60);
  pt(
    w(2),
    (j) => S.paper(P('M0 -12Q12 -4 0 13Q-12 -4 0 -12Z'), ['#f2a552', '#e5843c', '#ffcb7c'][j % 3], { sh: 3 }),
    13,
    130,
  );
  pt(w(3), (j) => S.paper(circ(0, 0, 5), '#ffffff', { sh: 2 }), 14, 110);
};
// ---------- 月亮住进心口
const FITT = 351.05;
X.fit = (S, t, u, d) => {
  const z = lerp(1, 2.43, ss(1.2, 5.0, u)),
    Xc = lerp(700, 960, ss(0, 4.0, u)),
    Yc = lerp(556, 540, ss(0, 4, u));
  space(S, {
    pal: 'indigo',
    pal2: 'gold',
    mix: 0.25 + 0.45 * ss(FITT, FITT + 0.8, t),
    t,
    X: Xc,
    Y: Yc,
    z: lerp(1, 1.6, ss(1.2, 5, u)),
    warm: 1,
  });
  const k = ss(346.2, FITT, t),
    in_ = t >= FITT;
  const g = ss(FITT, FITT + 0.5, t);
  const sq = in_ ? 1 + 0.05 * Math.exp(-(t - FITT) * 5) * Math.sin((t - FITT) * 26) : 1;
  planet(S, {
    X: Xc,
    Y: Yc,
    s: z * sq,
    rot: 0,
    t,
    grow: FULL,
    warm: 1 + g,
    heartGlow: (1 - g) * 1.2,
    inside: in_ ? 0.6 + 0.4 * g : 0,
    couple: (on) => {
      on(
        6,
        () =>
          pair(S, t, {
            s: 1.0,
            g: 46,
            him: { look: 0.4, lookY: 0.7, eye: 'smile' },
            her: { look: -0.4, lookY: 0.7, eye: 'smile', tilt: -0.12 },
          }),
        1,
        -3,
      );
    },
  });
  if (!in_) {
    const sx = 1290,
      sy = 420;
    const e = k;
    const cx = 1240,
      cy = 140;
    const w = 1 - e;
    const x = w * w * sx + 2 * w * e * cx + e * e * Xc,
      y = w * w * sy + 2 * w * e * cy + e * e * Yc;
    C.moon(S, x, y, lerp(96, 66 * z, ss(0, 1, e)), 1, 0, { h: 4.2, a: 0.75 });
    for (let i = 0; i < 12; i++) {
      const q = Math.max(0, e - i * 0.018),
        v = 1 - q;
      S.alpha((1 - i / 12) * 0.7 * cl(e * 8), () =>
        S.glow(
          star4(
            v * v * sx + 2 * v * q * cx + q * q * Xc + Math.sin(i * 4 + t * 4) * 22,
            v * v * sy + 2 * v * q * cy + q * q * Yc + Math.cos(i * 3 + t * 4) * 22,
            11 - i * 0.6,
          ),
          '#ffe6a6',
          1,
        ),
      );
    }
  } else {
    const v = t - FITT;
    for (let i = 0; i < 3; i++) {
      const q = lin(i * 0.16, 1.1 + i * 0.16, v);
      if (q > 0 && q < 1)
        S.alpha((1 - q) * 0.8, () => {
          S.x.strokeStyle = '#fff0c0';
          S.x.lineWidth = 16 * (1 - q) + 2;
          S.x.beginPath();
          S.x.arc(Xc, Yc, 66 * z + q * 900, 0, TAU);
          S.x.stroke();
        });
    }
  }
};
// ---------- 原来是床头的一盏灯
X.room = (S, t, u, d) => {
  const blow = 361.1;
  const z = lerp(2.75, 1, ((k) => k * k * (3 - 2 * k))(cl((u - 0.45) / 3.5)));
  const lx = 800,
    ly = 486;
  const cx = lerp(lx, 960, ss(0.6, 3.9, u)),
    cy = lerp(ly, 540, ss(0.6, 3.9, u));
  const lit = t < blow ? 1 : 1 - ss(blow, blow + 0.14, t);
  const dim = t > blow ? ss(blow, blow + 1, t) * 0.0 : 0;
  S.at(960, 540, 0, z * (1 + 0.012 * Math.max(0, u - 3.6) * 0.4), () =>
    S.at(-cx, -cy, 0, 1, () => {
      const x = S.x;
      x.save();
      x.fillStyle = '#17153a';
      x.fillRect(-400, -300, 2800, 1800);
      const g0 = x.createRadialGradient(880, 520, 0, 880, 520, 1200);
      ['#80596f', '#523c64', '#2f2852', '#1d1b42', '#131331'].forEach((q, i) => g0.addColorStop(i / 4, q));
      x.fillStyle = g0;
      x.fillRect(-400, -300, 2800, 1800);
      x.restore();
      // window, no moon outside: it is in the lamp
      S.paper(rect(1290, -140, 420, 660, 10), RW3, { sh: 20 });
      S.clip(rect(1312, -140, 376, 636, 4), () => {
        const g = x.createLinearGradient(0, 0, 0, 500);
        g.addColorStop(0, '#1a2563');
        g.addColorStop(1, '#4a559f');
        x.fillStyle = g;
        x.fillRect(1300, -140, 400, 660);
        stars(S, 5, 30, t, { x: 1312, y: -100, w: 376, h: 440 });
        for (const [px, w, h] of [
          [1340, 50, 110],
          [1395, 44, 170],
          [1450, 60, 130],
          [1520, 40, 210],
          [1575, 56, 150],
          [1640, 60, 120],
          [1690, 40, 180],
        ])
          S.at(px, 500, 0, 1, () => D.tower(S, 0, w, h, '#2b3472', { seed: px, frac: 0.22 }));
      });
      S.paper(rect(1492, -140, 16, 640), RW3, { sh: 8 });
      S.paper(rect(1300, 232, 400, 14), RW3, { sh: 8 });
      S.paper(rect(1262, 494, 476, 26, 6), RW, { sh: 14 });
      for (const [a, s] of [
        [1225, 1],
        [1775, -1],
      ])
        for (let k = 0; k < 4; k++) {
          const px = a + s * k * 26 - s * 20;
          S.paper(
            P(
              `M${px - 26} -140H${px + 26}Q${px + 20} 300 ${px + 30 + s * 4 + Math.sin(t * 0.8 + k) * 2} 650Q${px} 664 ${px - 30} 650Q${px - 18} 300 ${px - 26} -140Z`,
            ),
            ['#a56a72', '#b87a7d', '#a56a72', '#8f5a68'][k],
            { sh: 12, sa: 0.4 },
          );
        }
      // paper pictures of the places
      const fr = (px, py, w, h, r, c, fn) =>
        S.at(px, py, r, 1, () => {
          S.paper(rect(-w / 2, -h / 2, w, h, 3), RW2, { sh: 14 });
          S.paper(rect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 2), c, { sh: 0, rim: 0 });
          S.clip(rect(-w / 2 + 12, -h / 2 + 12, w - 24, h - 24), fn);
        });
      fr(150, 190, 190, 140, -0.03, '#8d9fd0', () => {
        S.paper(P('M-90 18Q-30 -6 10 12T90 6V70H-90Z'), '#4f8fb8', { sh: 4 });
        S.paper(circ(30, -16, 15), '#ffb676', { sh: 3 });
      });
      fr(338, 150, 124, 154, 0.03, '#f0c3c9', () => S.paper(heart(0, 2, 24), '#d9566c', { sh: 4 }));
      fr(180, 360, 150, 118, 0.02, '#4a4f98', () => {
        S.paper(P('M-70 26Q-20 -10 20 16T70 8V60H-70Z'), '#c98650', { sh: 4 });
        for (let i = 0; i < 8; i++) S.glow(circ(-58 + i * 17, -34 + ((i * 13) % 26), 1.8), '#fff3cf', 1);
      });
      fr(336, 352, 112, 122, -0.02, '#f7e2e6', () => S.at(0, 56, 0, 1, () => D.cherry(S, 0, 92, 4)));
      // bedside table (red wood)
      S.paper(P('M-420 868Q960 842 2340 868V1400H-420Z'), RW, { sh: 30, dy: -8 });
      S.paper(P('M-420 890Q960 864 2340 890V1400H-420Z'), RW2, { sh: 0 });
      for (let i = 0; i < 10; i++) {
        x.strokeStyle = 'rgba(60,20,20,.24)';
        x.lineWidth = 2;
        x.beginPath();
        x.moveTo(-420, 910 + i * 21);
        x.quadraticCurveTo(960, 886 + i * 22 + (i % 3) * 4, 2340, 910 + i * 21);
        x.stroke();
      }
      const B0 = 352;
      S.halo(lx, ly, 900, '255,200,130', 0.5);
      S.halo(800, 900, 760, '255,200,120', 0.4);
      S.paper(rect(lx - 250, ly + B0 + 18, 120, 26, 8), RW3, { sh: 10 });
      S.paper(rect(lx + 130, ly + B0 + 18, 120, 26, 8), RW3, { sh: 10 });
      const ho = rect(lx - B0, ly - B0, 2 * B0, 2 * B0, 50);
      S.clip(ho, () => {
        const g = x.createRadialGradient(lx, ly, 0, lx, ly, 520);
        ['#c9b4f0', '#8d86dc', '#5f63bd', '#3a4396'].forEach((q, i) => g.addColorStop(i / 3, q));
        x.fillStyle = g;
        x.fillRect(lx - B0, ly - B0, 2 * B0, 2 * B0);
        S.halo(lx, ly, 520, '255,226,170', 0.4);
        const p = new Path2D();
        p.addPath(rect(lx - 900, ly - 900, 1800, 1800));
        const h = hole(430, 17, 41);
        S.at(lx, ly, t * 0.02, 1, () => {
          const q = new Path2D();
          q.addPath(rect(-900, -900, 1800, 1800));
          q.addPath(h);
          S.paper(q, '#303c8a', { sh: 30, rule: 'evenodd', sa: 0.55, rim: 0.2 });
        });
        stars(S, 77, 26, t, { x: lx - B0, y: ly - B0, w: 2 * B0, h: 2 * B0, s: 0.8 });
        planet(S, {
          X: lx,
          Y: ly,
          s: 0.884 - 0.074 * ss(0.6, 3.9, u),
          rot: 0,
          t,
          grow: FULL,
          warm: 1,
          inside: 1,
          couple: (on) =>
            on(
              6,
              () =>
                pair(S, t, {
                  s: 1.0,
                  g: 46,
                  him: { look: 0.4, lookY: 0.7, eye: 'smile' },
                  her: { look: -0.4, lookY: 0.7, eye: 'smile', tilt: -0.12 },
                }),
              1,
              -3,
            ),
        });
      });
      const f1 = new Path2D();
      f1.roundRect(lx - B0 - 34, ly - B0 - 34, 2 * B0 + 68, 2 * B0 + 68, 74);
      f1.roundRect(lx - B0, ly - B0, 2 * B0, 2 * B0, 50);
      S.paper(f1, '#a65a3f', { sh: 44, sa: 0.75, rule: 'evenodd', rim: 0.5, rw: 3 });
      const f2 = new Path2D();
      f2.roundRect(lx - B0 - 12, ly - B0 - 12, 2 * B0 + 24, 2 * B0 + 24, 58);
      f2.roundRect(lx - B0, ly - B0, 2 * B0, 2 * B0, 50);
      S.paper(f2, RW, { sh: 26, sa: 0.7, rule: 'evenodd', rim: 0.2 });
      S.clip(P('M-420 892Q960 866 2340 892V1400H-420Z'), () => {
        x.save();
        x.globalCompositeOperation = 'screen';
        const g = x.createRadialGradient(lx, 890, 20, lx, 930, 640);
        g.addColorStop(0, 'rgba(255,205,130,.55)');
        g.addColorStop(1, 'rgba(255,190,120,0)');
        x.fillStyle = g;
        x.fillRect(-420, 860, 2800, 400);
        x.restore();
      });
      if (t > 356.9)
        S.halo(lx, ly, 1250, '255,222,160', 0.62 * Math.exp(-(t - 356.9) * 1.5) * Math.min(1, (t - 356.9) * 14)); // the last chord
      S.at(232, 946, Math.sin(t * 1.2) * 0.012, 2.35, () => T.dog(S));
      S.at(1290, 940, Math.sin(t * 1.2 + 1) * 0.012, 2.2, () => T.panda(S));
      S.at(1580, 954, 0, 1.25, () => {
        cakeArt(S, t, lit, 1);
        if (t > blow) {
          const v = t - blow;
          for (let i = 0; i < 16; i++) {
            const k = lin(i * 0.05, 1.9 + i * 0.05, v);
            if (k <= 0 || k >= 1) continue;
            const aa = -1.9 + (i / 15) * 3.4;
            const tx = 36 + Math.cos(aa) * -44,
              ty = -330 + Math.sin(aa) * 58;
            S.alpha(Math.sin(k * Math.PI) * 0.8, () =>
              puff(
                S,
                lerp(0, tx, ss(0, 0.8, k)) + Math.sin(v * 2 + i) * 5,
                lerp(-172, ty, ss(0, 0.8, k)),
                10 + k * 12,
                0.8,
                '235,232,255',
              ),
            );
          }
        }
      });
      // little card
      S.at(560, 985, -0.05, 1, () => {
        S.paper(P('M-118 -96H118V34H-118Z'), '#fffaf0', { sh: 14 });
        if (!CFG.cardDate) {
          text(S, '给 小月亮', 0, -48, 42, '#8c2f3a');
          S.paper(heart(0, 6, 12), '#dd5b70', { sh: 2 });
        } else {
          text(S, '给 小月亮', 0, -52, 40, '#8c2f3a');
          text(S, CFG.cardDate, 0, 2, 28, '#a07a6c');
        }
      });
      // 生日快乐
      'x生日快乐'
        .slice(1)
        .split('')
        .forEach((q, i) => {
          const T1 = [355.55, 356.02, 356.22, 356.48][i];
          const k = back(T1 - 0.05, T1 + 0.4, t);
          if (k > 0) S.at(1150 + i * 0, 0, 0, 1, () => {});
          if (k > 0)
            S.at(1300 + i * 132 + 0, 620 + Math.sin(t * 1.5 + i) * 5, 0, k, () => {
              S.halo(0, 0, 90, '255,220,150', 0.5);
              text(S, q, 0, 0, 104, '#ffe6ac', { glow: 0.55, sh: 'rgba(30,10,30,.8)', blur: 16 });
            });
        });
    }),
  );
};
