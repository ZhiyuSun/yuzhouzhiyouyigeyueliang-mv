// Renders one video file per scene into build/scenes, two at a time.
// node tools/render.js            all scenes that are not there yet
// node tools/render.js wed room   only these scenes, again
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const { SC, END } = require('../src/film');

const FPS = 24;
const OUT = path.join(__dirname, '../build/scenes');
const WORKERS = +(process.env.WORKERS || 2);
fs.mkdirSync(OUT, { recursive: true });

const only = process.argv.slice(2);
const total = Math.round(END * FPS);
const all = SC.map(([id, start], i) => ({
  id,
  from: Math.round(start * FPS),
  to: i + 1 < SC.length ? Math.round(SC[i + 1][1] * FPS) : total,
  file: `${String(i).padStart(2, '0')}_${id}.mp4`,
}));
fs.writeFileSync(path.join(OUT, 'list.txt'), all.map((s) => `file ${s.file}`).join('\n') + '\n');

const jobs = all.filter((s) => (only.length ? only.includes(s.id) : !fs.existsSync(path.join(OUT, s.file))));
let next = 0;
let failed = 0;

function run() {
  if (next >= jobs.length) return Promise.resolve();
  const job = jobs[next++];
  const t = Date.now();
  return new Promise((done) => {
    const args = [path.join(__dirname, '../src/film.js'), job.from, job.to, path.join(OUT, job.file)];
    spawn('node', args, { stdio: 'inherit' }).on('close', (code) => {
      if (code) failed++;
      console.log(
        `${job.id}: ${job.to - job.from} frames, ${Math.round((Date.now() - t) / 1000)}s${code ? '  FAILED' : ''}`,
      );
      done();
    });
  }).then(run);
}

Promise.all(Array.from({ length: WORKERS }, run)).then(() => {
  console.log(failed ? `${failed} scene(s) failed` : 'all scenes done');
  process.exit(failed ? 1 : 0);
});
