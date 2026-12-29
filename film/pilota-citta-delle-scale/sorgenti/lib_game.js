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
    const ex = s * .33, ey = -.36, er = (mood === "fear" ? .27 : .23);
    if (shut) { g.lineWidth = .085; g.strokeStyle = INK; g.beginPath(); mood === 'joy' ? g.arc(ex, ey + .07, .17, Math.PI * 1.1, Math.PI * 1.9) : g.arc(ex, ey - .04, .17, .2, Math.PI - .2); g.stroke(); continue; }
    circ(g, ex, ey, er, '#fff'); circ(g, ex + lx * .09, ey + ly * .09, er * (mood === 'fear' ? .42 : .6), INK); circ(g, ex + lx * .09 - .04, ey + ly * .09 - .05, er * .2, '#fff'); if (o.lid) { g.save(); g.beginPath(); g.arc(ex, ey, er * 1.06, 0, 7); g.clip(); g.translate(ex, ey - er); g.rotate(s * .22); g.fillStyle = '#6db4ea'; g.fillRect(-.4, -.3, .8, .3 + er * 2 * o.lid); g.restore(); }
  }
  if (o.brow !== undefined) for (const s of [-1, 1]) line(g, .07, INK, [[s * .5, -.68 + o.brow * .1], [s * .2, -.68 - o.brow * .1]]);
  g.globalAlpha = .4; for (const s of [-1, 1]) oval(g, s * .64, -.08, .13, .08, '#ff5c7f'); g.globalAlpha = 1;
  const m = mood === 'fear' ? .7 : 1, W = [[-.4 * m, .06], [-.2 * m, .6], [0, .22], [.2 * m, .6], [.4 * m, .06]]; const tk = o.talk || 0; W[1][1] += tk * .16; W[3][1] += tk * .16; W[2][1] -= tk * .1; const mo = o.mo ?? 1; for (const q of W) { q[1] = .33 + (q[1] - .33) * mo; q[0] *= 1 - .2 * (1 - Math.abs(mo)); } line(g, .25, INK, W); line(g, .15, "#fff", W); // la bocca è la W del logo
  g.save(); g.rotate(-.35); const a = T * 1.3, X = Math.cos(a) * 1.24, Y = Math.sin(a) * .42; if (!o.noMoon) if (Y > -.1 || Math.abs(X) > .98) { circ(g, X, Y, .12, INK); circ(g, X, Y, .09, '#fff'); } g.restore();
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
