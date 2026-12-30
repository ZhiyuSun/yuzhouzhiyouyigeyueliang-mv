// Draws the caption-free cover picture (3840x2160): the star-gift shot, with the two of them a little larger.
const fs = require('fs'),
  path = require('path');
const K = require('../src/kit'),
  _ = 0;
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
const blink = (t, s = 0) => (t + s) % 3.7 < 0.13;
X.moon2 = (S, t, u, d) => {
  sky(S, ['#8a8fe0', '#565fbc', '#343f94', '#212a6c', '#141a4a'], 960, 600, 1200);
  const c = { y: 0, z: 1, px: 960, py: 600 };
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
  const Bx = 960,
    By = 700;
  lay(S, c, 0.8, () => {
    S.at(Bx, By, 0, 0.94, () => {
      S.halo(0, 60, 560, '255,226,150', 0.55);
      const g = ss(0.7, 1.3, v);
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

      S.at(-128, 164, 0, 4.7, () =>
        M.person(S, {
          w: 'him',
          pose: 'sit',
          look: v < 0 ? -0.7 : 0.8,
          lookY: v < 0 ? 0.5 : 0,
          eye: v > 0.5 ? 'smile' : blink(t) ? 'sleep' : 'open',
          mouth: v > 0 ? 'open' : 'smile',
          hl: v < 0.7 ? [-22, -34] : [-20, -22],
          hr: v < 0.7 ? [-14, -32] : [25, -41],
        }),
      );
      S.at(128, 164, 0, 4.7, () =>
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
        S.at(108, 34, 0.1, 1.15, () => {
          S.halo(0, 0, 120, '255,225,140', 0.7);
          S.paper(star5(0, 0, 34), '#ffc93f', { sh: 10, rw: 2.4, rim: 0.7 });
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

const S = new L.Stage(3840, 2160);
S.reset();
for (const k of [S.x, S.gx]) k.scale(2, 2);
S.k = 2;
X.moon2(S, 164.6, 164.6 - 156.1, 10.2);
for (const k of [S.x, S.gx]) k.setTransform(1, 0, 0, 1, 0, 0);
S.finish({ bloom: 0.95, vig: 0.35 });
fs.mkdirSync(path.join(__dirname, '../build'), { recursive: true });
fs.writeFileSync(path.join(__dirname, '../build/cover_base.png'), S.c.toBuffer('image/png'));
