// On-screen text that is personal. The defaults are the public version of the film.
// To render a private version, copy personal.example.json to personal.json (git-ignored) and edit it.
const fs = require('fs');
const path = require('path');

const defaults = {
  subtitle: '把我们唱成一首歌', // under the title at 0:07
  stampNote: '持证上岗', // small line inside the stamp at 3:07
  cardDate: '', // date on the card in the last shot; empty draws a heart
  artist: '', // written to the video file's metadata
};
const file = process.env.PERSONAL || path.join(__dirname, '../personal.json');
const own = !process.env.PUB && fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};

module.exports = { ...defaults, ...own };
