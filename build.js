// Packs the menu and the four games into one self-contained file: node build.js
'use strict';
const fs = require('fs');
const path = require('path');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');

// Each game keeps its own page inside an iframe, so their globals, loops and sounds never mix.
const games = {};
for (const dir of ['puzzle', 'runner', 'shooter', 'builder']) games[dir] = read(`${dir}/index.html`);
const data = JSON.stringify(games).replace(/</g, '\\u003c');

const shell = `
/* ---------- the games, packed into this file ---------- */
const PAGES = ${data};
let current = null, pushed = false;
const back = makeCanvas(1, 13);
back.id = 'back';
back.setAttribute('role', 'button');
back.hidden = true;
document.body.appendChild(back);

function drawBack() {
  if (!current) return;
  const ru = current.contentDocument.documentElement.lang === 'ru';
  document.title = current.contentDocument.title;
  const label = ru ? 'МЕНЮ' : 'MENU', g = back.getContext('2d');
  back.width = textWidth(label) + 10;
  g.fillStyle = '#6f80c8'; g.fillRect(1, 0, back.width - 2, 13); g.fillRect(0, 1, back.width, 11);
  g.fillStyle = '#263266'; g.fillRect(1, 1, back.width - 2, 11);
  [...label].forEach((ch, i) => g.drawImage(glyph(ch, '#eef4ff'), 5 + i * 6, 3));
  const scale = innerWidth < 600 || innerHeight < 500 ? 2 : 3;
  back.style.width = back.width * scale + 'px';
  back.style.height = 13 * scale + 'px';
  back.setAttribute('aria-label', ru ? 'В главное меню (Backspace)' : 'Back to main menu (Backspace)');
  back.title = back.getAttribute('aria-label');
}

function toMenu() {
  if (pushed) history.back(); // so the browser's Back button stays in step
  else location.hash = '';
}

function close() {
  if (!current) return;
  const chosen = current.contentDocument.documentElement.lang;
  current.remove(); // stops the game's loop and sound
  current = null;
  pushed = false;
  back.hidden = true;
  canvas.hidden = false;
  if ((chosen === 'en' || chosen === 'ru') && chosen !== lang) toggleLang();
  applyLang();
  canvas.focus();
}

function route() {
  const dir = location.hash.slice(1);
  if (!Object.prototype.hasOwnProperty.call(PAGES, dir)) { close(); return; }
  if (current) return;
  selected = GAMES.findIndex(g => g.dir === dir);
  const frameEl = document.createElement('iframe');
  frameEl.title = GAMES[selected].title[lang];
  frameEl.allow = 'autoplay';
  frameEl.addEventListener('load', () => {
    const win = frameEl.contentWindow;
    win.addEventListener('keydown', e => { if (e.code === 'Backspace') { e.preventDefault(); toMenu(); } });
    win.focus();
    document.title = win.document.title;
    back.hidden = false;
    drawBack();
  });
  frameEl.srcdoc = PAGES[dir];
  canvas.hidden = true;
  current = frameEl;
  document.body.appendChild(frameEl);
}

back.addEventListener('click', toMenu);
addEventListener('hashchange', route);
setInterval(() => { if (current && !back.hidden) drawBack(); }, 300); // follows the game's language
`;

const css = `  canvas[hidden] { display: none; }
  iframe { position: fixed; inset: 0; width: 100%; height: 100%; border: 0; }
  #back { position: fixed; left: max(8px, env(safe-area-inset-left)); bottom: max(8px, env(safe-area-inset-bottom)); z-index: 2; cursor: pointer; }
</style>`;

let page = read('index.html');
const swap = (from, to) => {
  if (!page.includes(from)) throw new Error(`index.html no longer contains: ${from}`);
  page = page.replace(from, () => to);
};
swap('</style>', css);
swap('function play(i) { location.href = `${GAMES[i].dir}/index.html`; }', 'function play(i) { pushed = true; location.hash = GAMES[i].dir; }');
swap('  lastFrame = now;\n', '  lastFrame = now;\n  if (current) { requestAnimationFrame(frame); return; }\n');
swap('  if (e.metaKey || e.ctrlKey || e.altKey) return;\n', "  if (e.metaKey || e.ctrlKey || e.altKey) return;\n  if (current) { if (e.code === 'Backspace') toMenu(); return; }\n");
swap("addEventListener('resize', layout);", shell + "\naddEventListener('resize', layout);");
swap('canvas.focus();\nrequestAnimationFrame(frame);', 'canvas.focus();\nrequestAnimationFrame(frame);\nroute();');

fs.writeFileSync(path.join(__dirname, 'newyear-arcade.html'), page);
console.log('newyear-arcade.html', Buffer.byteLength(page), 'bytes');
