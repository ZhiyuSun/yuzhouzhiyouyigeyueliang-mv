const L = require('../src/paper'),
  C = require('../src/common'),
  M = require('../src/people');
const { Stage, rect } = L;
require('fs').mkdirSync(require('path').join(__dirname, '../build'), { recursive: true });
const S = new Stage();
C.bg(S, 960, 500, ['#7f7fd0', '#4a56a8', '#2c377f'], 1200);
S.k = 1.6;
const row = [
  ['jacket', 'hoodie', {}],
  ['coat', 'coat', {}],
  ['suit', 'gown', {}],
  ['beach', 'beach', { straw: 1 }],
  ['pj', 'pj', {}],
  ['apron', 'dress', {}],
];
row.forEach(([a, b, x], i) => {
  S.at(110 + i * 310, 400, 0, 3.1, () =>
    M.person(S, {
      w: 'him',
      fit: a,
      look: 0.6,
      eye: ['open', 'smile', 'wide', 'open', 'sleep', 'smile'][i],
      mouth: ['smile', 'open', 'wavy', 'big', 'flat', 'smile'][i],
      walk: i == 0 ? 1 : null,
    }),
  );
  S.at(240 + i * 310, 400, 0, 3.1, () =>
    M.person(S, {
      w: 'her',
      fit: b,
      look: -0.6,
      straw: x.straw,
      eye: ['open', 'smile', 'worry', 'star', 'half', 'heart'][i],
      mouth: ['smile', 'open', 'o', 'big', 'sad', 'smile'][i],
      hr: i == 1 ? [24, -76] : null,
      hl: i == 5 ? [-4, -38] : null,
    }),
  );
});
S.at(120, 790, 0, 3.1, () => M.person(S, { w: 'him', pose: 'sit', look: 0.5 }));
S.at(250, 790, 0, 3.1, () => M.person(S, { w: 'her', pose: 'sit', look: -0.5 }));
S.at(420, 790, 0, 3.1, () => M.person(S, { w: 'him', pose: 'kneel', look: 0.6, hr: [24, -50], hl: [20, -46] }));
S.at(560, 790, 0, 3.1, () => M.person(S, { w: 'her', look: -0.4, hl: [-4, -50], hr: [5, -50], eye: 'heart' }));
S.at(700, 790, 0, 3.1, () => M.person(S, { w: 'him', back: 1 }));
S.at(820, 790, 0, 3.1, () => M.person(S, { w: 'her', back: 1, tilt: -0.2 }));
M.bust(S, 1130, 680, 9, { w: 'him', look: 0.4, blush: 0.6 });
M.bust(S, 1560, 700, 9, { w: 'her', look: -0.35, eye: 'smile', blush: 0.7 });
S.finish({ bloom: 0.8, vig: 0.3 });
C.save(S, require('path').join(__dirname, '../build/character_sheet.jpg'));
