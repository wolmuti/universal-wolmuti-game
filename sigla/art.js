const INK='#0b1f3a';
const PAL = [['#c4e9ff', '#5bb8ff', '#ffb6ca', '#ffa6be', '#c4587c', '#1c74bd', '#3d97de'], ['#ffe3bd', '#ff9d76', '#94dcea', '#82cfdf', '#2c7f97', '#d63a4a', '#f0626a'], ['#cdf6e6', '#58c6a5', '#ffe493', '#ffda78', '#c98a2b', '#d9527f', '#f07ba0'], ['#3b63ab', '#152f5c', '#bccaff', '#acbcf8', '#5363b5', '#f0a028', '#ffc25c'], ['#ffdbe4', '#ee7d9c', '#fff4d8', '#fbe8bf', '#c0934e', '#2f978c', '#53bbae']];
let pal = PAL[0];
const mix = (a, b, k) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const circ = (g, x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const oval = (g, x, y, a, b, c, rot = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, rot, 0, 7); g.fill(); };
const box = (g, x, y, w, h, r, c) => { g.fillStyle = c; g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); g.fill(); };
const line = (g, w, col, pts) => { g.lineWidth = w; g.strokeStyle = col; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };

// Wolmuti, unità = raggio, i piedi poggiano a y = 1.25
function wolmuti(g, x, y, r, o = {}) {
  const T = o.time ?? now, mood = o.mood || 'ok', [lx, ly] = o.look || [0, .2], w = o.walk ? Math.sin(o.walk * 9) : 0;
  g.save(); g.translate(x, y); g.scale(r, r); if (o.rot) g.rotate(o.rot); if (o.sq) g.scale(1 + o.sq, 1 - o.sq); g.lineCap = g.lineJoin = 'round';
  g.save(); g.rotate(-.35); g.lineWidth = .06; g.strokeStyle = '#8b97a9'; g.beginPath(); g.ellipse(0, 0, 1.24, .42, 0, Math.PI, 2 * Math.PI); g.stroke(); g.restore();
  if (!o.noFeet) for (const s of [-1, 1]) { const up = Math.max(0, s * w) * .22; line(g, .15, '#1c5f9c', [[s * .33, .85], [s * .36, 1.13 - up]]); oval(g, s * .42, 1.17 - up, .22, .12, INK); }
  g.save(); g.beginPath(); g.arc(0, 0, 1, 0, 7); g.clip(); g.fillStyle = '#8fd0ff'; g.fillRect(-1, -1, 2, 2);
  g.globalAlpha = .3; for (const q of [-.7, .1, .82]) oval(g, 0, q, 1.1, .13, '#2b84d6', -.12);
  g.globalAlpha = .2; g.fillStyle = INK; g.beginPath(); g.rect(-2, -2, 4, 4); g.moveTo(.78, -.22); g.arc(-.2, -.22, .98, 0, 6.2832); g.fill('evenodd');
  g.globalAlpha = .6; oval(g, -.46, -.66, .2, .1, '#fff', -.65); g.restore();
  const shut = mood === 'joy' || mood === 'sleep' || (T % 3.7) < .12;
  for (const s of [-1, 1]) {
    const ex = s * .33, ey = -.36, er = mood === 'fear' ? .27 : .23;
    if (shut) { g.lineWidth = .085; g.strokeStyle = INK; g.beginPath(); mood === 'joy' ? g.arc(ex, ey + .07, .17, Math.PI * 1.1, Math.PI * 1.9) : g.arc(ex, ey - .04, .17, .2, Math.PI - .2); g.stroke(); continue; }
    circ(g, ex, ey, er, '#fff'); circ(g, ex + lx * .09, ey + ly * .09, er * (mood === 'fear' ? .42 : .6), INK); circ(g, ex + lx * .09 - .04, ey + ly * .09 - .05, er * .2, '#fff');
  }
  g.globalAlpha = .4; for (const s of [-1, 1]) oval(g, s * .64, -.08, .13, .08, '#ff5c7f'); g.globalAlpha = 1;
  const m = mood === 'fear' ? .7 : 1, W = [[-.4 * m, .06], [-.2 * m, .6], [0, .22], [.2 * m, .6], [.4 * m, .06]]; line(g, .25, INK, W); line(g, .15, '#fff', W); // la bocca è la W del logo
  g.save(); g.rotate(-.35); const a = T * 1.3, X = Math.cos(a) * 1.24, Y = Math.sin(a) * .42; if (Y > -.1 || Math.abs(X) > .98) { circ(g, X, Y, .12, INK); circ(g, X, Y, .09, '#fff'); } g.restore();
  g.restore();
}
// Casa, unità = casella, base a y = .34
function house(g, x, y, s, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s); if (o.rot) g.rotate(o.rot); g.lineJoin = g.lineCap = 'round';
  if (o.legs) for (const q of [-1, 1]) { const up = Math.max(0, q * Math.sin(o.legs * 9)) * .08; line(g, .05, INK, [[q * .16, .3], [q * .17, .42 - up]]); oval(g, q * .2, .43 - up, .08, .04, INK); }
  g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-.29, .34); g.lineTo(-.34, -.08); g.lineTo(.34, -.08); g.lineTo(.29, .34); g.fill();
  g.fillStyle = '#d5e2f0'; g.beginPath(); g.moveTo(.12, -.08); g.lineTo(.34, -.08); g.lineTo(.29, .34); g.lineTo(.1, .34); g.fill();
  box(g, .14, -.52, .11, .26, .02, INK);
  g.fillStyle = '#e8415f'; g.beginPath(); g.moveTo(-.45, -.04); g.lineTo(-.06, -.52); g.quadraticCurveTo(0, -.58, .06, -.52); g.lineTo(.45, -.04); g.quadraticCurveTo(0, -.12, -.45, -.04); g.fill();
  g.fillStyle = '#b82a48'; g.beginPath(); g.moveTo(.02, -.55); g.lineTo(.06, -.52); g.lineTo(.45, -.04); g.quadraticCurveTo(.3, -.08, .16, -.085); g.fill();
  box(g, -.1, .06, .2, .28, [.1, .1, 0, 0], o.open ? '#ffe28a' : '#1c74bd'); if (!o.open) circ(g, .055, .21, .018, '#fff');
  circ(g, -.2, .08, .055, '#5bb8ff'); circ(g, .2, .08, .055, '#5bb8ff');
  line(g, .035, '#fff', [[-.09, -.32], [-.045, -.2], [0, -.28], [.045, -.2], [.09, -.32]]); g.restore();
}
function tree(g, x, y, s, k = 1, o = {}) { // k: quanto è sveglio (0 = dorme sottoterra)
  oval(g, x, y + .3 * s, .3 * s, .1 * s, '#0b1f3a2e'); g.save(); g.translate(x, y + .3 * s); g.scale(s, s * Math.max(.16, k)); if (o.sway) g.rotate(o.sway);
  box(g, -.06, -.34, .12, .36, .03, '#7a4b3a'); circ(g, 0, -.56, .3, pal[5]); circ(g, -.2, -.4, .2, pal[5]); circ(g, .2, -.4, .2, pal[5]); circ(g, -.08, -.63, .17, pal[6]); circ(g, -.22, -.45, .09, pal[6]);
  if (k > .5) { circ(g, -.08, -.44, .03, INK); circ(g, .1, -.44, .03, INK); }
  g.restore();
}
function rock(g, x, y, s) { oval(g, x, y + .27 * s, .36 * s, .11 * s, '#0b1f3a2e'); g.save(); g.translate(x, y); g.scale(s, s);
  g.fillStyle = '#76849b'; g.beginPath(); g.moveTo(-.36, .28); g.quadraticCurveTo(-.4, -.08, -.14, -.22); g.quadraticCurveTo(.1, -.34, .27, -.08); g.quadraticCurveTo(.4, .08, .36, .28); g.fill();
  g.fillStyle = '#9dabc0'; g.beginPath(); g.moveTo(-.29, .1); g.quadraticCurveTo(-.26, -.14, -.08, -.18); g.quadraticCurveTo(.06, -.2, .08, -.08); g.quadraticCurveTo(-.14, -.06, -.29, .1); g.fill(); g.restore(); }
function flower(g, x, y, s) { for (const [dx, dy, c] of [[-.18, .1, '#fff'], [.17, .16, '#ffe169'], [.02, -.1, '#ff7fa0']]) { line(g, .04 * s, '#2f8f5b', [[x + dx * s, y + (dy + .17) * s], [x + dx * s, y + dy * s]]); for (let i = 0; i < 5; i++) circ(g, x + (dx + Math.cos(i * 1.257) * .075) * s, y + (dy - .02 + Math.sin(i * 1.257) * .075) * s, .055 * s, c); circ(g, x + dx * s, y + (dy - .02) * s, .045 * s, c === '#ffe169' ? '#e8415f' : '#ffb02e'); } }
function cactus(g, x, y, s) { oval(g, x, y + .3 * s, .24 * s, .08 * s, '#0b1f3a2e'); g.lineCap = 'round'; line(g, .19 * s, '#2f8f5b', [[x, y + .24 * s], [x, y - .24 * s]]); g.lineJoin = 'round'; for (const q of [-1, 1]) line(g, .1 * s, '#2f8f5b', [[x, y + (.1 - q * .04) * s], [x + q * .22 * s, y + (.1 - q * .04) * s], [x + q * .22 * s, y - (.08 + q * .03) * s]]);
  for (const [a, b] of [[-.03, -.2], [.04, -.06], [-.03, .08], [.04, .2], [-.22, 0], [.22, 0]]) line(g, .022 * s, '#d8ffe4', [[x + (a - .02) * s, y + b * s], [x + (a + .02) * s, y + (b - .04) * s]]); circ(g, x, y - .34 * s, .06 * s, '#ff7fa0'); }


