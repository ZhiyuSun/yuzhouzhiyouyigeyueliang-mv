const fs = require('fs'),
  { spawn } = require('child_process');
const L = require('./paper'),
  K = require('./kit');
const { C, cl, ss, lin, lerp, out, Path2D, P, circ, rect, TAU, beat } = K;
const { Stage } = L;
const A = require('./scenes1'),
  B = require('./scenes2'),
  E = require('./scenes3');
const X = Object.assign({}, A, B, E);
const LY = JSON.parse(fs.readFileSync(__dirname + '/../data/lyrics.json'));
// [id, start, fn, {tr:transition in, d:its length, dark:lyrics on bright picture, fin:finish options}]
const TR = (v, kind, o) => (S, t, u, d) => A.travel(S, t, u, d, Object.assign({ v, kind }, o));
const SC = [
  ['intro', 0, X.intro],
  ['meet', 18.45, X.meet, { tr: 'iris', d: 0.9 }],
  ['pot', 22.9, X.pot, { tr: 'cut' }],
  ['table', 27.4, X.table, { tr: 'sheet', d: 0.5 }],
  ['bund', 36.45, X.bund, { tr: 'cloud', d: 0.8 }],
  ['lens', 50.5, X.lens, { tr: 'fade', d: 0.5 }],
  ['cal', 54.85, X.cal, { tr: 'sheet', d: 0.5, dark: 1 }],
  ['tri', 59.12, X.tri, { tr: 'cut' }],
  ['warm', 63.5, X.warm, { tr: 'sheet', d: 0.45, dark: 1 }],
  ['heart', 68.45, X.heart, { tr: 'iris', d: 0.6 }],
  ['pl1', 72.75, X.pl1, { tr: 'white', d: 0.6 }],
  ['jump1', 81.65, X.jump1, { tr: 'cloud', d: 0.7 }],
  ['trav1', 90.05, TR(1, 'plane', { from: 560, to: 1040 }), { tr: 'cloud', d: 0.6 }],
  ['moon1', 99.5, X.moon1, { tr: 'fade', d: 0.8 }],
  ['petal', 108.95, X.petal, { tr: 'iris', d: 0.7 }],
  ['glass', 111.88, X.glass, { tr: 'fade', d: 0.35 }],
  ['brave', 114.05, X.brave, { tr: 'cut' }],
  ['sunf', 116.42, X.sunf, { tr: 'sheet', d: 0.35 }],
  ['rose', 118.55, X.rose, { tr: 'iris', d: 0.5 }],
  ['smile', 121.03, X.smile, { tr: 'fade', d: 0.3, dark: 0 }],
  ['sea', 123.2, X.sea, { tr: 'cloud', d: 0.5 }],
  ['pl2', 129.2, X.pl2, { tr: 'iris', d: 0.7 }],
  ['boat2', 138.35, X.boat2, { tr: 'cloud', d: 0.7 }],
  ['trav2', 146.75, TR(2, 'boat', { from: 620, to: 1040, y: 600 }), { tr: 'cloud', d: 0.6 }],
  ['moon2', 156.1, X.moon2, { tr: 'fade', d: 0.8 }],
  ['harbin', 165.55, X.harbin, { tr: 'cloud', d: 0.6 }],
  ['show', 168.44, X.show, { tr: 'cut' }],
  ['dome', 170.68, X.dome, { tr: 'fade', d: 0.35 }],
  ['age', 175.75, X.age, { tr: 'fade', d: 0.7 }],
  ['cert', 184.1, X.cert, { tr: 'sheet', d: 0.5, dark: 1 }],
  ['wed', 188.85, X.wed, { tr: 'iris', d: 0.5 }],
  ['dune', 193.4, X.dune, { tr: 'cloud', d: 0.6 }],
  ['pl3', 201.85, X.pl3, { tr: 'iris', d: 0.7 }],
  ['slide3', 210.6, X.slide3, { tr: 'cloud', d: 0.7 }],
  ['trav3', 219.2, TR(3, 'balloon', { from: 640, to: 1060, y: 640, s: 0.95 }), { tr: 'cloud', d: 0.6 }],
  ['stars3', 228.6, X.stars3, { tr: 'fade', d: 0.8 }],
  ['nomorn', 238.5, X.nomorn, { tr: 'sheet', d: 0.5, dark: 1 }],
  ['drag', 240.9, X.drag, { tr: 'cut', dark: 1 }],
  ['sun', 245.42, X.sun, { tr: 'sheet', d: 0.4, dark: 1 }],
  ['night', 254.5, X.night, { tr: 'fade', d: 0.45 }],
  ['plate', 267.0, X.plate, { tr: 'fade', d: 0.9 }],
  ['plan', 272.5, X.plan, { tr: 'fade', d: 0.6 }],
  ['pushed', 276.25, X.pushed, { tr: 'sheet', d: 0.5 }],
  ['ouch', 281.35, X.ouch, { tr: 'fade', d: 0.5, dark: 1 }],
  ['rain', 287.15, X.rain, { tr: 'cut' }],
  ['cook', 289.0, X.cook, { tr: 'fade', d: 0.5 }],
  ['sheets', 294.95, X.sheets, { tr: 'fade', d: 0.9 }],
  ['lamp', 304.4, X.lamp, { tr: 'fade', d: 0.7 }],
  ['pl4', 308.24, X.pl4, { tr: 'white', d: 0.25 }],
  ['hers', 312.62, X.hers, { tr: 'fade', d: 0.5 }],
  ['jump4', 317.05, X.jump4, { tr: 'cloud', d: 0.6 }],
  ['shoulder', 321.8, X.shoulder, { tr: 'fade', d: 0.6 }],
  ['salt', 325.75, X.salt, { tr: 'sheet', d: 0.5 }],
  ['verse', 330.2, X.verse, { tr: 'fade', d: 0.6 }],
  ['cake', 335.0, X.cake, { tr: 'iris', d: 0.6 }],
  ['seasons', 340.2, X.seasons, { tr: 'cloud', d: 0.7 }],
  ['fit', 345.85, X.fit, { tr: 'fade', d: 0.9 }],
  ['room', 352.35, X.room, { tr: 'fade', d: 0.5 }],
].filter((s) => s[2]);
const END = 365;
SC.forEach((s, i) => {
  s.end = i + 1 < SC.length ? SC[i + 1][1] + ((SC[i + 1][3] || {}).d || 0) : END;
  s.o = s[3] || {};
});
const VERT = {
  12: ['宇宙那么大', '只有一个月亮'],
  13: ['悄悄住在', '我的心上'],
  28: ['宇宙那么大', '只有一个月亮'],
  29: ['悄悄住在', '我的心上'],
  48: ['宇宙那么大', '只有一个月亮'],
  49: ['悄悄住在', '我的心上'],
  78: ['宇宙那么大', '只有一个月亮'],
  85: ['往后每一年', '我都在你身旁'],
};
const SA = new Stage(),
  SB = new Stage();
function lyrics(S, t, dark, strong) {
  LY.forEach((l, i) => {
    if (i === 88) return;
    const a = l.ch[0],
      nx = i + 1 < LY.length ? LY[i + 1].ch[0] : 999,
      b = Math.min(l.off, nx - 0.13);
    const al = ss(a - 0.13, a - 0.01, t) * (1 - ss(b - 0.16, b, t));
    if (al <= 0) return;
    let n = 0;
    while (n < l.ch.length && t >= l.ch[n] - 0.04) n++;
    S.x.save();
    S.x.globalAlpha = al;
    if (VERT[i]) C.lyricV(S, VERT[i], { x: 1660, y: lerp(500, 488, al), size: 58, gap: 112, n });
    else C.lyric(S, l.text, { n, dark, strong, y: lerp(1028, 1022, al) });
    S.x.restore();
  });
}
function bank(S, k, seed, day) {
  S.k = 1;
  const cols = day
    ? ['#fff8ec', '#ffefd8', '#ffe4c6', '#fcd7b6', '#f6c8a8']
    : seed % 2
      ? ['#8f8ad8', '#7a78cc', '#6568bc', '#5058a8', '#3f4892']
      : ['#a897d8', '#8d86cc', '#7074bc', '#5760aa', '#434d96'];
  for (let j = 0; j < 5; j++) {
    const r = L.rng(seed * 11 + j);
    const x = lerp(2700 + j * 70, -2700 - j * 70, k),
      w = 1480 + j * 40,
      y = -150 + j * 232;
    const p = new Path2D();
    const n = 11,
      st = (2 * w) / n;
    p.moveTo(x - w, 1300);
    p.lineTo(x - w, y + 110);
    for (let m = 0; m < n; m++) {
      const x0 = x - w + m * st,
        h = 78 + r() * 62;
      p.bezierCurveTo(
        x0 + st * 0.02,
        y + 110 - h * 1.5,
        x0 + st * 0.98,
        y + 110 - h * 1.5,
        x0 + st,
        y + 110 + (m % 2 ? 16 : 0),
      );
    }
    p.lineTo(x + w, 1300);
    p.closePath();
    for (let m = 0; m < 4; m++)
      for (const sd of [-1, 1])
        S.paper(circ(x + sd * (w - 20), y + 190 + m * 210, 110 + r() * 50), cols[j], {
          sh: 30,
          sa: 0.35,
          rim: 0.4,
          rw: 2.6,
        });
    S.paper(p, cols[j], { sh: 40, sa: 0.42, rim: 0.4, edge: 0.1, rw: 2.6 });
  }
}
function one(S, s, t, over) {
  S.reset();
  const u = t - s[1],
    d = s.end - s[1];
  s[2](S, t, u, d);
  S.k = 1;
  if (over) {
    S.reset2();
    over(S);
  }
  S.finish(
    Object.assign({ bloom: 0.95, vig: s.o.dark ? 0.2 : 0.5, vc: s.o.dark ? '110,50,40' : '4,5,22' }, s.o.fin || {}),
  );
}
function frame(t) {
  let i = SC.length - 1;
  while (i > 0 && t < SC[i][1]) i--;
  const s = SC[i],
    u = t - s[1],
    o = s.o;
  let S = SA;
  const intr = i > 0 && o.d && u < o.d && o.tr !== 'cut';
  if (!intr) one(SA, s, t);
  else {
    const p = SC[i - 1],
      k = u / o.d,
      e = k * k * (3 - 2 * k);
    if (o.tr === 'white') {
      one(SA, s, t);
      SA.reset();
      SA.x.fillStyle = `rgba(255,240,205,${1 - e})`;
      SA.x.fillRect(0, 0, 1920, 1080);
    } else if (o.tr === 'cloud') one(SA, k < 0.5 ? p : s, t, (S) => bank(S, k, i, o.dark || p.o.dark));
    else {
      one(SA, p, t);
      SA.reset();
      one(SB, s, t);
      SB.reset();
      const x = SA.x;
      if (o.tr === 'fade') {
        x.save();
        x.globalAlpha = e;
        x.drawImage(SB.c, 0, 0);
        x.restore();
      } else if (o.tr === 'iris') {
        const R = Math.pow(e, 1.5) * 1180 + 0.01;
        const q = new Path2D();
        q.arc(960, 540, R, 0, TAU);
        x.save();
        x.shadowColor = 'rgba(4,6,26,.75)';
        x.shadowBlur = 60;
        x.fillStyle = '#ffe9b8';
        const g = new Path2D();
        g.arc(960, 540, R + 16, 0, TAU);
        x.fill(g);
        x.restore();
        x.save();
        x.clip(q);
        x.drawImage(SB.c, 0, 0);
        x.restore();
      } else if (o.tr === 'sheet') {
        const X0 = lerp(2010, 0, 1 - Math.pow(1 - k, 3));
        x.save();
        x.fillStyle = `rgba(5,6,26,${0.35 * e})`;
        x.fillRect(0, 0, 1920, 1080);
        x.shadowColor = 'rgba(4,6,26,.7)';
        x.shadowBlur = 60;
        x.fillStyle = '#fff';
        x.fillRect(X0, 0, 1930, 1080);
        x.restore();
        x.drawImage(SB.c, X0, 0);
      }
    }
  }
  const dk = intr && u < o.d * 0.5 ? SC[i - 1].o.dark : o.dark;
  SA.reset();
  lyrics(SA, t, dk, ['lens', 'smile', 'show', 'dune'].includes(s[0]));
  if (t > END - 2.2) {
    SA.x.fillStyle = `rgba(5,5,16,${ss(END - 2.2, END - 0.25, t)})`;
    SA.x.fillRect(0, 0, 1920, 1080);
  }
  return SA;
}
module.exports = { frame, SC, END };
if (require.main === module)
  (async () => {
    const a = process.argv.slice(2);
    if (a[0] === 'sheet') {
      const cols = +a[2] || 3,
        w = 1920 / cols,
        h = (w * 9) / 16;
      const ts = a.slice(3).map(Number);
      const c = L.createCanvas(1920, Math.ceil(ts.length / cols) * h),
        x = c.getContext('2d');
      ts.forEach((t, i) => {
        const S = frame(t);
        x.drawImage(S.c, (i % cols) * w, Math.floor(i / cols) * h, w, h);
        x.font = '20px WK';
        x.fillStyle = '#fff';
        x.fillText(t.toFixed(1), (i % cols) * w + 8, Math.floor(i / cols) * h + 22);
      });
      fs.writeFileSync(a[1], c.toBuffer('image/jpeg', 90));
      return;
    }
    if (a[0] === 'still') {
      for (const t of a.slice(1)) C.save(frame(+t), `t_${t}.jpg`);
      return;
    }
    const FPS = 24,
      [, f0, f1, name] = ['', +a[0], +a[1], a[2]];
    const tmp = name.replace('.mp4', '.tmp.mp4');
    const ff = spawn(
      'ffmpeg',
      [
        '-y',
        '-v',
        'error',
        '-f',
        'rawvideo',
        '-pix_fmt',
        'rgba',
        '-s',
        '1920x1080',
        '-r',
        '24',
        '-i',
        '-',
        '-c:v',
        'libx264',
        '-crf',
        process.env.CRF || '20',
        '-preset',
        'veryfast',
        '-pix_fmt',
        'yuv420p',
        '-color_primaries',
        'bt709',
        '-color_trc',
        'bt709',
        '-colorspace',
        'bt709',
        '-vf',
        'scale=out_color_matrix=bt709',
        '-g',
        '48',
        tmp,
      ],
      { stdio: ['pipe', 'inherit', 'inherit'] },
    );
    for (let f = f0; f < f1; f++) {
      const S = frame(f / FPS);
      const b = Buffer.from(S.x.getImageData(0, 0, 1920, 1080).data.buffer);
      if (!ff.stdin.write(b)) await new Promise((r) => ff.stdin.once('drain', r));
    }
    ff.stdin.end();
    const code = await new Promise((r) => ff.on('close', r));
    if (code === 0) fs.renameSync(tmp, name);
    else process.exit(1);
  })();
