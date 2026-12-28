const LLETRES = '"Libre Caslon Text", Baskerville, Georgia, serif', TITOLS = '"Libre Caslon Display", Baskerville, Georgia, serif';
// Kit per imprimir. Les pàgines es descriuen un sol cop i es dibuixen a pantalla (SVG) i al PDF (jsPDF).
const KIT_DEF = {
  menu: 'Para empezar: Pan de pueblo, tomate y aceite nuevo\nPrimero: Ensalada de melocotón y queso\nSegundo: Cordero con patatas al horno\nPostre: Tarta de almendra e higos',
  seats: 'Mesa 1: Marta, Hugo, Julia, Nico, Aitana, Juan\nMesa 2: Carla, Álvaro, Berta, Rocío, Inés, Marcos\nMesa 3: Ana, Bruno, Clara, Pablo, Rita, Joaquín\nMesa 4: Emma, Martín, Lola, Gael, Iris, Teo',
  tables: '4', thanks: 'por estar hoy aquí' };
const kitPages = (() => {
  const INK = '#171a10', OL = '#5f7012', mm = 2.8346, cx = document.createElement('canvas').getContext('2d');
  const width = (t, size, it) => { cx.font = size >= 24 && !it ? `100px ${TITOLS}` : `${it ? 'italic ' : ''}100px ${LLETRES}`; return cx.measureText(t).width / 100 * size / mm; };
  const wrap = (t, size, max, it) => { const out = []; let l = ''; for (const w of t.split(/\s+/)) { const n = l ? l + ' ' + w : w; if (l && width(n, size, it) > max) { out.push(l); l = w; } else l = n; } if (l) out.push(l); return out; };
  const fit = (t, size, max, it) => Math.min(size, size * max / Math.max(width(t, size, it), .01));
  return d => {
    const pages = [], page = (name, w, h, one) => { const p = { name, w, h, one, items: [], cuts: [] }; pages.push(p); return p; };
    const T = (p, t, x, y, size, it, col) => p.items.push({ t, x, y, size, it, col: col || INK });
    const names = els(d);
    // Menú: dos per full A4 apaïsat
    const courses = d.menu.split('\n').map(x => x.trim()).filter(Boolean).map(l => { const i = l.indexOf(':'); return i > 0 ? [l.slice(0, i), l.slice(i + 1).trim()] : ['', l]; });
    const m = page('Menú', 297, 210, true); m.cuts.push([148.5, 0, 148.5, 210]);
    for (const x of [74.25, 222.75]) {
      T(m, 'Menú', x, 42, fit('Menú', 90, 112));
      const rows = courses.map(([a, b]) => [a, wrap(b, 13, 112)]), need = rows.reduce((s, [a, b]) => s + (a ? 8 : 0) + b.length * 6.4 + 9, 0), k = Math.min(1, 132 / Math.max(need, 1)); let y = 62 + (132 - need * k) / 3;
      for (const [a, b] of rows) { if (a) { T(m, a, x, y, 16 * k, true, OL); y += 8 * k; } for (const l of b) { T(m, l, x, y, 13 * k); y += 6.4 * k; } y += 9 * k; }
      T(m, names, x, 197, fit(names, 11, 110), true, OL);
    }
    // Números de taula: quatre per full
    const N = Math.max(1, Math.min(40, parseInt(d.tables) || 1));
    for (let i = 0; i < N; i += 4) { const p = page(i ? `Mesas ${i + 1} a ${Math.min(N, i + 4)}` : 'Números de mesa', 210, 297); p.extra = i > 0; p.cuts.push([105, 0, 105, 297], [0, 148.5, 210, 148.5]);
      for (let j = i; j < Math.min(N, i + 4); j++) { const x = 52.5 + (j - i) % 2 * 105, y = 148.5 * ((j - i) >> 1); T(p, 'Mesa', x, y + 46, 24, true, OL); T(p, String(j + 1), x, y + 96, 130); } }
    // Llista de llocs: un full A4 (es pot imprimir en A3)
    const tb = d.seats.split('\n').map(x => x.trim()).filter(Boolean).map(l => { const i = l.indexOf(':'); return [i > 0 ? l.slice(0, i) : l, i > 0 ? l.slice(i + 1).split(',').map(x => x.trim()).filter(Boolean) : []]; });
    const s = page('Lista de sitios', 210, 297), cols = tb.length > 6 ? 3 : tb.length > 1 ? 2 : 1, cw = 180 / cols, rowsN = []; T(s, '¿Dónde te sientas?', 105, 42, 64);
    for (let i = 0; i < tb.length; i += cols) rowsN.push(tb.slice(i, i + cols));
    const hs = rowsN.map(r => 10 + Math.max(...r.map(t => t[1].length)) * 7.2 + 12), k = Math.min(1.15, 226 / Math.max(hs.reduce((a, b) => a + b, 0), 1)); let y = 62;
    rowsN.forEach((r, ri) => { r.forEach(([a, l], ci) => { const x = 105 - r.length * cw / 2 + cw * (ci + .5); T(s, a, x, y, fit(a, 19 * k, cw - 6, true), true, OL); l.forEach((n, i) => T(s, n, x, y + (10 + i * 7.2) * k, fit(n, 14 * k, cw - 6))); }); y += hs[ri] * k; });
    // Gràcies: quatre A6 per full
    const g = page('Gracias', 210, 297); g.cuts.push([105, 0, 105, 297], [0, 148.5, 210, 148.5]);
    for (const x of [52.5, 157.5]) for (const y0 of [0, 148.5]) { T(g, 'Gracias', x, y0 + 68, fit('Gracias', 60, 88)); T(g, d.thanks, x, y0 + 82, fit(d.thanks, 17, 90, true), true, OL); T(g, names, x, y0 + 130, fit(names, 12, 86)); }
    return pages;
  };
})();
const kitSvg = p => { const S = 'http://www.w3.org/2000/svg', v = document.createElementNS(S, 'svg'); v.setAttribute('viewBox', `0 0 ${p.w} ${p.h}`); v.style.aspectRatio = p.w + '/' + p.h; v.setAttribute('role', 'img'); v.setAttribute('aria-label', p.name); if (p.one) v.classList.add('a');
  for (const [a, b, c, d] of p.cuts) { const l = document.createElementNS(S, 'line'); Object.entries({ x1: a, y1: b, x2: c, y2: d, stroke: '#cfcfc6', 'stroke-width': .25, 'stroke-dasharray': '2 2' }).forEach(e => l.setAttribute(...e)); v.append(l); }
  for (const i of p.items) { const t = document.createElementNS(S, 'text'); Object.entries({ x: i.x, y: i.y, 'font-size': i.size / 2.8346, fill: i.col, 'text-anchor': 'middle', 'font-family': i.size >= 24 && !i.it ? TITOLS : LLETRES, 'font-style': i.it ? 'italic' : 'normal' }).forEach(e => t.setAttribute(...e)); t.textContent = i.t; v.append(t); } return v; };
const script = src => new Promise((r, j) => { if (document.querySelector(`script[src="${src}"]`)) return r(); const s = el('script'); s.src = src; s.onload = r; s.onerror = () => { s.remove(); j(new Error(src)); }; document.head.append(s); });
async function kitPdf(d) {
  await Promise.all([script(CAMI + 'js/jspdf.umd.min.js'), script(CAMI + 'js/lletra.js')]);
  const ps = kitPages(d), o = p => p.w > p.h ? 'landscape' : 'portrait', doc = new jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: o(ps[0]) });
  doc.addFileToVFS('n.ttf', LLETRA.n); doc.addFont('n.ttf', 'Bod', 'normal'); doc.addFileToVFS('i.ttf', LLETRA.i); doc.addFont('i.ttf', 'Bod', 'italic'); doc.addFileToVFS('b.ttf', LLETRA.b); doc.addFont('b.ttf', 'Bod', 'bold'); doc.setProperties({ title: 'Kit para imprimir' });
  ps.forEach((p, i) => { if (i) doc.addPage('a4', o(p)); doc.setDrawColor(205); doc.setLineWidth(.15); doc.setLineDashPattern([2, 2], 0); for (const c of p.cuts) doc.line(...c);
    for (const t of p.items) { doc.setFont('Bod', t.it ? 'italic' : t.size >= 24 ? 'bold' : 'normal'); doc.setFontSize(t.size); doc.setTextColor(t.col); doc.text(t.t, t.x, t.y, { align: 'center' }); } });
  return doc.output('blob');
}
