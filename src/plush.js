const L = require('./paper');
const { P, rect, circ, ell, smooth, blobPts, TAU } = L;
function eyes(S, x, y, d, r, c = '#2c1f28') {
  S.x.fillStyle = c;
  for (const s of [-1, 1]) {
    S.x.beginPath();
    S.x.arc(x + s * d, y, r, 0, TAU);
    S.x.fill();
  }
  S.x.fillStyle = 'rgba(255,255,255,.9)';
  for (const s of [-1, 1]) {
    S.x.beginPath();
    S.x.arc(x + s * d + r * 0.3, y - r * 0.35, r * 0.3, 0, TAU);
    S.x.fill();
  }
}
// sitting toys, ~100 tall, base at y=0
function dog(S) {
  const A = '#e8b262',
    B = '#f4cf8e',
    E = '#c98d3f';
  S.paper(P('M34 -8Q62 -14 56 -40Q50 -26 30 -24Z'), A, { sh: 4 });
  S.paper(smooth(blobPts(0, -27, 30, 1, 24, 3, 1)), A, { sh: 7 });
  S.paper(ell(0, -24, 18, 22), B, { sh: 0 });
  for (const s of [-1, 1]) {
    S.paper(ell(s * 20, -6, 14, 8.5), B, { sh: 4 });
    S.paper(ell(s * 21, -32, 7.5, 15, s * -0.35), A, { sh: 4 });
  }
  S.paper(ell(0, -72, 31, 27), A, { sh: 7 });
  for (const s of [-1, 1]) S.paper(ell(s * 29, -68, 10, 22, s * -0.28), E, { sh: 5 });
  S.paper(ell(0, -62, 15, 11.5), B, { sh: 3 });
  eyes(S, 0, -76, 11, 3.2);
  S.paper(ell(0, -67, 5, 3.6), '#3a2620', { sh: 0 });
  S.x.strokeStyle = '#3a2620';
  S.x.lineWidth = 1.5;
  S.x.beginPath();
  S.x.arc(-4, -61, 4, 0, Math.PI * 0.9);
  S.x.moveTo(8, -61);
  S.x.arc(4, -61, 4, 0, Math.PI * 0.9);
  S.x.stroke();
  S.paper(P('M-20 -48Q0 -38 20 -48L19 -42Q0 -32 -19 -42Z'), '#4a6fd0', { sh: 3 });
}
function panda(S) {
  const W = '#fbf6ee',
    K = '#3a3444';
  S.paper(ell(0, -26, 30, 28), W, { sh: 7 });
  S.paper(P('M-29 -34Q0 -52 29 -34Q30 -46 18 -50Q0 -56 -18 -50Q-30 -46 -29 -34Z'), K, { sh: 0 });
  for (const s of [-1, 1]) {
    S.paper(ell(s * 20, -7, 14, 9.5), K, { sh: 4 });
    S.paper(ell(s * 25, -34, 8, 16, s * -0.4), K, { sh: 4 });
    S.paper(circ(s * 23, -94, 10), K, { sh: 4 });
  }
  S.paper(ell(0, -72, 32, 28), W, { sh: 7 });
  for (const s of [-1, 1]) S.paper(ell(s * 13, -74, 8.5, 10.5, s * 0.45), K, { sh: 0 });
  eyes(S, 0, -74, 12.5, 3.1, '#fff');
  S.x.fillStyle = '#17131c';
  for (const s of [-1, 1]) {
    S.x.beginPath();
    S.x.arc(s * 12.5, -74, 2, 0, TAU);
    S.x.fill();
  }
  S.paper(ell(0, -63, 4.4, 3), K, { sh: 0 });
  S.x.strokeStyle = K;
  S.x.lineWidth = 1.5;
  S.x.beginPath();
  S.x.arc(0, -60, 4, 0.2, Math.PI - 0.2);
  S.x.stroke();
  S.x.fillStyle = 'rgba(240,130,130,.35)';
  for (const s of [-1, 1]) {
    S.x.beginPath();
    S.x.ellipse(s * 21, -62, 5, 3.4, 0, 0, TAU);
    S.x.fill();
  }
}
function bear(S, col = '#b98763', lt = '#e2bd98') {
  S.paper(ell(0, -34, 40, 37), col, { sh: 9 });
  S.paper(ell(0, -31, 25, 27), lt, { sh: 0 });
  for (const s of [-1, 1]) {
    S.paper(ell(s * 27, -9, 18, 13), col, { sh: 5 });
    S.paper(ell(s * 27, -9, 10, 7.5), lt, { sh: 0 });
    S.paper(ell(s * 38, -43, 10, 21, s * -0.5), col, { sh: 5 });
    S.paper(circ(s * 28, -119, 13), col, { sh: 5 });
    S.paper(circ(s * 28, -119, 7), lt, { sh: 0 });
  }
  S.paper(ell(0, -92, 39, 34), col, { sh: 9 });
  S.paper(ell(0, -82, 17, 13), lt, { sh: 3 });
  eyes(S, 0, -97, 14, 3.8);
  S.paper(ell(0, -87, 6, 4.2), '#3a2620', { sh: 0 });
  S.x.strokeStyle = '#3a2620';
  S.x.lineWidth = 1.8;
  S.x.beginPath();
  S.x.arc(0, -83, 5.5, 0.2, Math.PI - 0.2);
  S.x.stroke();
  S.paper(P('M-24 -62Q0 -50 24 -62L22 -54Q0 -44 -22 -54Z'), '#d9604f', { sh: 3 });
  S.paper(P('M6 -56L20 -32L10 -30L0 -54Z'), '#c44f41', { sh: 3 });
}
module.exports = { dog, panda, bear, eyes };
