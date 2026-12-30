const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
  ss = (a, b, t) => {
    t = cl((t - a) / (b - a));
    return t * t * (3 - 2 * t);
  },
  lin = (a, b, t) => cl((t - a) / (b - a)),
  lerp = (a, b, t) => a + (b - a) * t;
const out = (a, b, t) => 1 - Math.pow(1 - lin(a, b, t), 3),
  inn = (a, b, t) => Math.pow(lin(a, b, t), 2.4);
const back = (a, b, t, k = 1.7) => {
  const u = lin(a, b, t) - 1;
  return u <= -1 ? 0 : 1 + u * u * ((k + 1) * u + k);
};
const BEAT = 0.5660304,
  P0 = 0.17932;
const beat = (n) => P0 + n * BEAT,
  bi = (t) => (t - P0) / BEAT; // 106 BPM grid
const pulse = (t, d = 0.5) => {
  const f = bi(t) % 1;
  return Math.exp(((-f * BEAT) / d) * 4);
}; // 1 on each beat, decays
const near = (t) => beat(Math.round(bi(t))); // snap to a beat
const hx = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const mix = (a, b, k) => {
  const A = hx(a),
    B = hx(b);
  return (
    '#' +
    A.map((v, i) =>
      Math.round(v + (B[i] - v) * cl(k))
        .toString(16)
        .padStart(2, '0'),
    ).join('')
  );
};
module.exports = { cl, ss, lin, lerp, out, inn, back, BEAT, beat, bi, pulse, near, mix };
