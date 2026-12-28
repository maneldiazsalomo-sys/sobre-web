// Escenes de les celebracions: cada pàgina hi posa el seu món (mon-*.js). Tenen les mateixes ordres que el sobre de les bodes.
// Un món és { imatges, text(o), inicia(o), pinta(c, o), mou(o, x, y), durada }
const FAM = { anglesa: '400 100px "Pinyon Script"', classica: '400 100px "Libre Caslon Display"', cartell: '900 100px "Schibsted Grotesk"', ma: '400 100px "Nothing You Could Do"', maquina: '400 100px "Special Elite"', retro: '400 100px Shrikhand', fina: '400 100px Italiana', cinema: '400 100px Limelight' };
const COS = '400 100px "Libre Caslon Text"', lletra = (f, z) => f.replace('100px', z + 'px');
const suau = x => x * x * (3 - 2 * x), surt3 = x => 1 - (1 - x) ** 3, tram = (t, a, b) => lim((t - a) / (b - a));
const Escenes = {};
function Escena(box) {
  const mon = Escenes[FESTA], say = el('p', 'sr'), cv = el('canvas', 'esc2'), c = cv.getContext('2d'); box.append(say, cv); cv.setAttribute('aria-hidden', 'true');
  const o = { W: 0, H: 0, t: 0, dt: 0, p: 0, st: '', s: null, im: {}, zona: null }; let viu = true, raf = 0, veu = false, bruta = true, cb = null, abans = 0, esp;
  const estat = n => { o.st = n; box.dataset.st = n; bruta = true; roda(); };
  const pinta = ara => { const t = ara / 1000; o.dt = Math.min(.05, abans ? t - abans : .016); abans = t; o.t += o.dt; if (o.st === 'pl') { o.p += o.dt / mon.durada(o); if (o.p >= 1) { o.p = 1; estat('fi'); cb?.(); cb = null; } }
    if (!o.W || !o.s) return; const k = cv.width / o.W; c.setTransform(k, 0, 0, k, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; mon.pinta(c, o); bruta = false; };
  const roda = () => { if (raf || !viu) return; raf = requestAnimationFrame(a => { raf = 0; if (!veu && !bruta) return abans = 0; pinta(a); if (veu && !CALM) roda(); }); };
  const mida = () => { const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return; const k = Math.min(devicePixelRatio || 1, 2, 1700 / Math.max(W, H)); o.W = W; o.H = H; cv.width = W * k; cv.height = H * k; const zona = (n, d) => { const z = getComputedStyle(box).getPropertyValue(n).trim().split(/\s+/).map(Number); return z.length === 4 ? [z[0] * W, z[1] * H, z[2] * W, z[3] * H] : d; }; o.z = zona('--zona', [0, 0, W, H]); o.zf = zona('--zonaf', o.z); bruta = true; mon.mida?.(o); roda(); };
  const ro = new ResizeObserver(mida), io = new IntersectionObserver(e => { veu = e[e.length - 1].isIntersecting; if (veu) roda(); }, { rootMargin: '80px' }); ro.observe(box); io.observe(box);
  for (const n of mon.imatges) { const i = o.im[n] = new Image(); i.onload = () => { bruta = true; mon.text(o); roda(); }; i.src = `${CAMI}v/${n}.webp`; }
  const ulls = e => { const r = box.getBoundingClientRect(); o.mx = (e.clientX - r.left) / r.width * 2 - 1; o.my = (e.clientY - r.top) / r.height * 2 - 1; }; box.addEventListener('pointermove', ulls);
  const e = { fotos: [], get moves() { return !CALM && o.s?.m !== 'targeta'; }, get open() { return o.st === 'fi'; },
    set(m, col) { o.m = m; o.c = hexDe(col); bruta = true; if (o.s) mon.text(o); roda(); },
    text(s, lang, kind = 'inv') { const L = TXT[lang], paid = s.m !== 'targeta', own = paid && kind === 'inv' && lang === s.langs[0] && (s.say || '').trim(); o.s = s; o.c = hexDe(s.c); o.kind = kind;
      o.frase = kind === 'save' ? L.save : kind === 'thx' ? L.thx : own || deSempre(s, lang); o.noms = [s.n1, s.n2].map(x => (x || '').trim()).filter(Boolean); if (!o.noms.length) o.noms = ['·']; o.i = s.i && s.i !== 'i' ? s.i : { ca: 'i', es: 'y', fr: 'et', en: '&' }[lang];
      o.dia = (s.d === 'xifres' && parseDay(s.day) ? s.day.split('-').reverse().join(' · ') : longDate(s.day, lang)); o.hora = kind === 'inv' && s.hour ? `${L.at} ${s.hour}` : ''; o.lloc = kind === 'save' ? L.saveEnd : kind === 'thx' ? L.thxEnd : s.where; o.per = (s.per || '').trim(); o.any = s.any || ''; o.f = FAM[s.l] || FAM.anglesa; o.tinta = paid && esHex(s.t || '') ? fosc(s.t, 4.5, '#ffffff') : '#23260f'; o.firma = paid && s.sig ? new Path2D(s.sig) : null;
      say.textContent = `${o.frase}. ${els(s)}. ${o.dia} ${o.hora}. ${o.lloc}`; mon.text(o); bruta = true; roda();
      const u = e.fotos[0] || s.foto || ''; if (o.url !== u) { o.url = u; o.foto = null; if (u) { const i = new Image(); i.onload = () => { if (o.url === u) { o.foto = i; mon.text(o); bruta = true; roda(); } }; i.src = u; } }
      const fl = [o.f, COS, COS.replace('400', 'italic 400'), mon.lletra].filter(Boolean); if (fl.some(f => !document.fonts.check(f, els(s) || 'a'))) Promise.all(fl.map(f => document.fonts.load(f, els(s) + 'aà'))).then(() => { mon.text(o); bruta = true; roda(); }).catch(() => {}); },
    closed() { if (!e.moves) return e.done(); clearTimeout(esp); o.p = 0; mon.inicia(o); estat('0'); },
    play(w = 0, f) { cb = f; if (!e.moves) { e.done(); return f?.(); } if (o.st !== '0') e.closed(); clearTimeout(esp); esp = setTimeout(() => { if (viu && o.st === '0') { mon.obre?.(o); estat('pl'); } }, w); },
    done() { clearTimeout(esp); o.p = 1; estat('fi'); }, arrossega(x, y, dx, dy) { if (o.st !== '0') return false; bruta = true; roda(); return !!mon.mou?.(o, x, y, dx, dy); }, bufa(v) { return o.st === '0' && !!mon.bufa?.(o, v); },
    foto(s, m, W = 300, H = 400) { const q = document.createElement('canvas'), k = o.p; q.width = W; q.height = H; const v = { ...o, W, H, z: [0, 0, W, H], zf: [0, 0, W, H], m, s: { ...s, m }, p: m === 'sobre' ? 0 : 1, st: m === 'sobre' ? '0' : 'fi', mini: true }; mon.mida?.(v); mon.text(v); mon.inicia(v); mon.pinta(q.getContext('2d'), v); return q.toDataURL('image/webp', .8); },
    destroy() { viu = false; clearTimeout(esp); cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); } };
  mon.inicia(o); mida(); return e;
}
// Text centrat que es fa petit fins que hi cap
function escriu(c, t, x, y, f, z, max, col) { c.font = lletra(f, z); const w = c.measureText(t).width; if (w > max) c.font = lletra(f, z *= max / w); if (col) c.fillStyle = col; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText(t, x, y); return z; }
function parteix(c, t, f, z, max, n = 2) { c.font = lletra(f, z); const W = t.split(/\s+/), L = []; let l = ''; for (const w of W) { const q = l ? l + ' ' + w : w; if (l && c.measureText(q).width > max) { L.push(l); l = w; } else l = q; } if (l) L.push(l); if (L.length > n && z > 6) return parteix(c, t, f, z * .94, max, n); if (L.length === 2) { let best = [1e9]; for (let i = 1; i < W.length; i++) { const a = W.slice(0, i).join(' '), b = W.slice(i).join(' '), d = Math.max(c.measureText(a).width, c.measureText(b).width); if (d <= max && d < best[0]) best = [d, a, b]; } if (best[1]) return [z, [best[1], best[2]]]; } return [z, L]; }
function linies(c, t, x, y, f, z, max, n, pas, col) { const [q, L] = parteix(c, t, f, z, max, n); L.forEach((l, i) => escriu(c, l, x, y + i * q * pas, f, q, max, col)); return y + L.length * q * pas; }
const cobreix = (c, i, x, y, w, h, fx = .5, fy = .5) => { const W = i.naturalWidth || i.width, H = i.naturalHeight || i.height, k = Math.max(w / W, h / H), a = w / k, b = h / k; c.drawImage(i, (W - a) * fx, (H - b) * fy, a, b, x, y, w, h); };
const rodo = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
// Ombra tova (Safari no té filtres al llenç, però sí ombres)
const ombra0 = (c, x, y, w, h, a) => { c.save(); c.shadowColor = `rgba(14,16,32,${a})`; c.shadowBlur = w * .14 * (c.getTransform().a || 1); c.shadowOffsetY = h * .045 * (c.getTransform().a || 1); c.shadowOffsetX = 9000 * (c.getTransform().a || 1); c.fillStyle = '#000'; c.fillRect(x - w * .47 - 9000, y - h * .48, w * .94, h * .96); c.restore(); };
if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h) { this.rect(x, y, w, h); };
