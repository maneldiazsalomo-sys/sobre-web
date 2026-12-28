{
const $ = i => document.getElementById(i), eur = n => n ? `${n} €` : 'Gratis';
const COL = { olivera: ['Olivera', '#6f8f1f'], argila: ['Argila', '#e2502f'], mar: ['Mar', '#2f6fb8'], sorra: ['Sorra', '#e9ab3c'] };
const M = {
  targeta: { n: 'Targeta', p: 0, t: 'Ja surt oberta: noms, dia, lloc i mapa. Porta «Feta amb Sobre» al peu.', s: 'Targeta fixa, amb mapa' },
  sobre: { n: 'Sobre', p: 20, t: 'Toquen el segell i en surt la targeta. A sota, el compte enrere i la confirmació per WhatsApp. La podeu canviar després d\'enviar-la.', s: 'Sobre animat i confirmació per WhatsApp' },
  cofre: { n: 'Cofre', p: 50, t: 'Aixequen la tapa i hi ha la targeta i dos anells. Amb tres idiomes, programa, fotos i tots els extres.', s: 'Capsa animada, tres idiomes, fotos i extres' } };
const X = { xs: ['Reserva la data', 'Un avís per enviar mesos abans', 5], xk: ['Kit per imprimir', 'Menú, taules, llista de llocs i gràcies, en PDF', 15], xt: ['Gràcies', 'La mateixa animació, l\'endemà, amb la vostra foto', 5] };
const LL = { anglesa: 'Cal·ligrafia', classica: 'Impremta', cartell: 'Cartell' };
const MOSTRA = { n1: 'Laia', n2: 'Pau' };
const s0 = { m: 'sobre', c: 'olivera', l: 'anglesa', n1: 'Laia', n2: 'Pau', day: '2027-06-19', hour: '18:00', where: 'Una masia entre oliveres, Priorat', addr: '', phone: '', langs: ['ca'], prog: '18:00 Cerimònia sota l\'olivera\n19:00 Aperitiu\n21:00 Sopar\n23:30 Ball', dress: 'Còmodes i amb sabates per a l\'herba.', bus: 'Autobús des del poble a les 17:15. Torna a la 1 i a les 3.', sleep: 'Al poble hi ha dues cases rurals.', gift: 'Que vingueu ja és el regal.', xs: false, xk: false, xt: false };
let s = structuredClone(s0), photos = [], view = 'inv', kit = null;
const KEY = 'sobre-esborrany-3';
const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
const clean = d => { const o = structuredClone(s0); if (d && typeof d === 'object') for (const k in o) if (typeof d[k] === typeof o[k] && !(k === 'langs' && !(Array.isArray(d.langs) && d.langs.length && d.langs.every(l => LANGS[l])))) o[k] = d[k]; if (!M[o.m]) o.m = 'sobre'; if (!COL[o.c]) o.c = 'olivera'; if (!LL[o.l]) o.l = 'anglesa'; return o; };

/* portada i capsa: 3D en directe. El desplaçament marca on ha d'anar i l'escena hi arriba amb inèrcia. */
const CALMA = CALM || !Escena.ok, ez = t => { t = lim(t); return t * t * (3 - 2 * t); }, big = () => innerWidth > 860 && innerWidth > innerHeight;
document.body.classList.toggle('calma', CALMA);
const film = (sec, box, opt) => { const v = Escena.ok ? Escena(box, { res: 1360, tilt: 1, wind: true, ...opt }) : null; if (!v) return null; const go = () => { const h = sec.offsetHeight - innerHeight; if (!CALMA) v.to(-sec.getBoundingClientRect().top / Math.max(1, h)); }; addEventListener('scroll', go, { passive: true }); addEventListener('resize', go); if (CALMA) v.hold(1); else go(); return v; };
let pas = null;
/* els noms de la portada fan seva tota la web */
const own = d => ({ ...d, n1: s.n1.trim() || MOSTRA.n1, n2: s.n2.trim() || MOSTRA.n2, l: s.l }), listen = [];
const slug = () => { const o = own(s0); return `${o.n1}-i-${o.n2}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
const mida = document.createElement('span'); mida.className = 'mida'; document.body.append(mida);
// cada línia omple l'amplada, com als cartells d'impremta: primer tria l'amplada de la lletra i després la mida
const omple = (e, t, W, cap) => { t = (t || ' ').toLocaleUpperCase('ca'); mida.textContent = t; const w = x => { mida.style.fontStretch = x + '%'; return mida.getBoundingClientRect().width / 100; }, z = cap / .7; let a = 62, b = 125; if (w(a) * z >= W) b = a; else if (w(b) * z > W) for (let i = 0; i < 7; i++) { const m = (a + b) / 2; w(m) * z > W ? b = m : a = m; } else a = b; const st = b === 62 ? 62 : a, f = Math.min(z, W / w(st)); e.style.fontStretch = st + '%'; e.style.fontSize = f + 'px'; e.style.height = f * (/[\u00c0-\u00de]/.test(t) ? .98 : .8) + 'px'; return w(st) * f; };
function portada() { const W = $('noms').clientWidth, hi = big() ? Math.min(innerHeight * .25, 250) : innerHeight * .125; omple($('hc1'), 'ens casem.', W, hi); omple($('hc2'), 'passa-ho!', W, hi);
  // els dos noms, sempre sencers dins del seu forat
  const f = big() ? Math.min(innerHeight * .062, 50) : 34, w = $('h1a').clientWidth - 24; mida.style.fontStretch = '100%'; let k = 1; for (const i of ['h1a', 'h1b']) { mida.textContent = $(i).value || 'Nom'; k = Math.min(k, w / (mida.getBoundingClientRect().width / 100 * f)); } $('qui').style.setProperty('--f', Math.max(16, f * k) + 'px'); }
function noms() { const o = own(s0), nn = `${o.n1} i ${o.n2}`; for (const [i, k] of [['h1a', 'n1'], ['h1b', 'n2']]) if ($(i).value !== s[k]) $(i).value = s[k]; document.querySelectorAll('[data-nn]').forEach(e => e.textContent = nn); document.querySelectorAll('[data-sl]').forEach(e => e.textContent = 'sobre.example/' + slug());
  const d = parseDay(s.day), T = { nn, es: 'i hi haurà ball', dd: d ? `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}` : 'aviat' }; document.querySelectorAll('[data-t]').forEach(e => { const n = Math.max(4, Math.ceil(60 / (T[e.dataset.t].length + 2))); e.innerHTML = ''; for (let i = 0; i < n; i++) e.append(el('span', '', T[e.dataset.t])); }); portada(); $('cta').textContent = $('top').classList.contains('tocat') && nn.length < 19 ? `Acaba la de ${nn}` : 'Crea la teva'; requestAnimationFrame(() => pas?.()); listen.forEach(f => f()); }
for (const [i, k] of [['h1a', 'n1'], ['h1b', 'n2']]) { $(i).oninput = e => { $('top').classList.add('tocat'); s[k] = e.target.value; sync(); draw(); inv.done(); noms(); }; $(i).onfocus = e => { $('top').classList.add('tocat'); e.target.select(); }; $(i).onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); i === 'h1a' ? $('h1b').focus() : $('ini').querySelector('[data-demo]').click(); } }; }
addEventListener('resize', portada); document.fonts.load('900 40px Archivo').then(portada, () => {}); document.fonts.ready.then(portada);
const tint = c => { document.documentElement.dataset.c = c; const i = $('tres'); if (i && !i.src.endsWith(`tres-${c}.webp`)) i.src = `img/tres-${c}.webp`; };
{ // La mà és una foto retallada amb un forat a la pantalla: a sota hi ha l'escena de debò. La càmera hi entra, el sobre s'obre i torna a sortir.
  const w = 1536, h = 2036, f = [514, 189, 1008, 1206], cx = (f[0] + f[2]) / 2, cy = (f[1] + f[3]) / 2, hw = f[2] - f[0], hh = f[3] - f[1], foto = $('foto'), mob = $('mob');
  const zoom = p => CALMA ? 0 : ez((p - .1) / .24) * (1 - ez((p - .8) / .18));
  const calc = (W, H, p) => { const b = big(), t = b ? 0 : $('ini').offsetTop + $('ini').offsetHeight + 30, s0 = b ? Math.min(.8 * H / hh, .3 * W / hw) : Math.max(.52 * W / hw, Math.min((H - t) * .94 / hh, .66 * W / hw)), X0 = b ? .7 * W : W / 2, Y0 = b ? H * .5 : t + hh * s0 / 2;
    const z = zoom(p), s1 = Math.max(W / hw, H / hh) * 1.16, s = s0 * Math.pow(s1 / s0, z), k = (s - s0) / (s1 - s0), X = X0 * (1 - k) + W / 2 * k, Y = Y0 * (1 - k) + H / 2 * k, r = { x: X - hw * s / 2, y: Y - hh * s / 2, w: hw * s, h: hh * s };
    return { s, z, X, Y, h: r, r: { x: r.x * (1 - z), y: r.y * (1 - z), w: r.w + (W - r.w) * z, h: r.h + (H - r.h) * z, clip: r } }; };
  const place = p => { const c = calc($('fw').clientWidth, $('fw').clientHeight, p);
    foto.style.transform = `translate(${c.X - cx * c.s}px,${c.Y - cy * c.s}px) scale(${c.s})`; foto.style.visibility = c.z > .995 ? 'hidden' : 'visible'; Object.assign(mob.style, { width: c.h.w + 'px', height: c.h.h + 'px', transform: `translate(${c.h.x}px,${c.h.y}px)` });
    const a = (id, o, y = 0) => { const e = $(id); e.style.opacity = o; e.style.visibility = o < .01 ? 'hidden' : 'visible'; e.style.translate = `0 ${y}px`; };
    if (CALMA) { a('mob', v ? 0 : 1); return; } a('mob', 1 - ez((p - .03) / .06)); a('ini', 1 - ez((p - .08) / .08)); a('fi', ez((p - .9) / .08), 24 * (1 - ez((p - .9) / .08))); };
  let v; v = film($('top'), $('fw'), { map: p => CALMA ? 1 : lim((p - .26) / .56), onframe: place, rect: (W, H, p) => calc(W, H, p).r });
  const tx = () => { v?.set('sobre', s.c); v?.text(words(own(s0), 'ca')); }; tx(); listen.push(tx); place(CALMA ? 1 : 0); new ResizeObserver(() => { place(v?.p || 0); v?.wake(); }).observe($('fw')); new ResizeObserver(() => { place(v?.p || 0); v?.wake(); }).observe($('ini'));
}
const near = (e, m, f) => { const io = new IntersectionObserver(x => { if (x.some(y => y.isIntersecting)) { io.disconnect(); f(); } }, { rootMargin: m }); io.observe(e); };

/* l'auca: les vinyetes són fotos i els rodolins expliquen com va */
$('au').innerHTML = [['Han dit que sí de bon matí', 'i ara ho han de fer sentir.', 'Una parella s\'abraça i riu a la cuina'], ['Escriuen el lloc i el dia', 'i ja veuen com seria.', 'Una parella mira el mòbil al sofà'], ['Paguen un cop i avall,', 'sense quotes ni treball.', 'Dues mans brinden amb vermut'], ['L\'enllaç surt volant, volant,', 'i a la colla va arribant.', 'Una colla riu mirant els mòbils'], ['L\'àvia toca el segell', 'i s\'obre com un ocell.', 'Una dona gran riu amb el mòbil a les mans'], ['«Som quatre!», diu el cosí,', 'i us arriba de seguit aquí.', 'Un home amb síndria ensenya quatre dits'], ['Si es fa tard i canvia l\'hora,', 'l\'enllaç ho diu sense demora.', 'Un nuvi corre amb una sabata a la mà'], ['Ni carter ni paperassa:', 'tot al mòbil, i cap a plaça.', 'Un carter dorm en un banc']].map(([a, b, t], i) => `<li><img src="img/a${i + 1}.webp" alt="${t}" width="1080" height="1080" loading="lazy"><p>${a}<br>${b}</p></li>`).join('');
{ const u = $('au'), step = d => u.scrollBy({ left: d * (u.children[1].offsetLeft - u.children[0].offsetLeft), behavior: CALM ? 'auto' : 'smooth' }), up = () => { $('ap').disabled = u.scrollLeft < 8; $('an').disabled = u.scrollLeft > u.scrollWidth - u.clientWidth - 8; }; $('ap').onclick = () => step(-1); $('an').onclick = () => step(1); u.addEventListener('scroll', up, { passive: true }); up(); }

/* models: una foto de debò amb tres mòbils. Les pantalles estan retallades i a sota hi ha les invitacions, en directe. */
const sws = (c, m = '') => Object.entries(COL).map(([k, v]) => `<button type="button" data-c="${k}" data-m="${m}" aria-pressed="${k === c}" aria-label="${v[0]}" title="${v[0]}" style="--c:${v[1]};--m:url(${new URL(`img/lli-${k}.webp`, document.baseURI)})"><i></i></button>`).join('');
let triaModel = null;
{ let cur = 'sobre', col = 'olivera', v = null, prop = false;
  const KS = Object.keys(M), PW = 2016, PH = 1344, w = 320, h = 680, mans = $('mans'), viu = $('viu'), pt = [...mans.querySelectorAll('canvas.pt')];
  // cantonades de cada pantalla a la foto, en píxels
  const QD = [[[338, 338], [654, 328], [680, 1002], [361, 1013]], [[754, 167], [1054, 137], [1133, 770], [832, 809]], [[1262, 175], [1555, 193], [1514, 788], [1225, 771]]];
  // la mateixa perspectiva que té el mòbil a la foto
  const persp = ([a, b, c, d]) => { const x1 = b[0] - c[0], x2 = d[0] - c[0], x3 = a[0] - b[0] + c[0] - d[0], y1 = b[1] - c[1], y2 = d[1] - c[1], y3 = a[1] - b[1] + c[1] - d[1], D = x1 * y2 - x2 * y1, g = (x3 * y2 - x2 * y3) / D, k = (x1 * y3 - x3 * y1) / D; return `matrix3d(${[(b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, 0, g / w, (d[0] - a[0] + k * d[0]) / h, (d[1] - a[1] + k * d[1]) / h, 0, k / h, 0, 0, 1, 0, a[0], a[1], 0, 1].join()})`; };
  pt.forEach((e, i) => { e.style.transform = persp(QD[i]); e.width = w * 2; e.height = h * 2; });
  const omplePt = (i, src, sw, sh) => { const c = pt[i], x = c.getContext('2d'), k = Math.max(c.width / sw, c.height / sh); x.drawImage(src, (c.width - sw * k) / 2, (c.height - sh * k) / 2, sw * k, sh * k); };
  const quietes = () => KS.forEach((k, i) => { const im = new Image; im.onload = () => { if (!(k === 'targeta' && v)) omplePt(i, im, im.naturalWidth, im.naturalHeight); }; im.src = `img/m-${k}-${k === 'targeta' ? 'olivera' : col}.webp`; });
  // la càmera: de la taula sencera al mòbil triat, sense ensenyar mai la vora de la foto
  const camera = () => { const W = $('stage').clientWidth, H = $('stage').clientHeight, q = QD[KS.indexOf(cur)], s0 = Math.max(W / PW, H / PH), cx = q.reduce((a, p) => a + p[0], 0) / 4, cy = q.reduce((a, p) => a + p[1], 0) / 4, s = prop ? Math.max(s0, H * (W > 860 ? .9 : .84) / (q[3][1] - q[0][1] + 90)) : s0;
    const X = lim(W / 2 - (prop ? cx : W > 860 ? PW / 2 : 943) * s, W - PW * s, 0), Y = lim(H / 2 - (prop ? cy : 620) * s, H - PH * s, 0); mans.style.transform = `translate(${X}px,${Y}px) scale(${s})`; };
  $('mods').innerHTML = Object.entries(M).map(([k, m]) => `<section class="${k}"><h3><button type="button" data-k="${k}" aria-expanded="false" aria-controls="d-${k}">${m.n}<span>${eur(m.p)}</span></button></h3><div class="de" id="d-${k}"><p>${m.t}</p>${k === 'targeta' ? '' : `<div class="sw" role="group" aria-label="Color">${sws('olivera', k)}</div>`}<a class="pill" href="#crea" data-go="${k}">Tria ${m.n}</a></div></section>`).join('');
  const targeta = () => { if (!v?.cv.width) return; const c = cur; v.set('targeta', 'olivera', true); v.text(words(own({ ...s0, m: 'targeta' }), 'ca')); v.fit(); v.still(1); omplePt(0, v.cv, v.cv.width, v.cv.height); if (c !== 'targeta') { v.set(c, col, true); v.text(words(own({ ...s0, m: c }), 'ca')); } };
  const act = (k, play) => { const nou = k !== cur; cur = k; const i = KS.indexOf(k); viu.style.transform = persp(QD[i]); if (nou && v && !CALM) viu.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 });
    $('mods').querySelectorAll('[data-k]').forEach(b => { const on = b.dataset.k === k; b.ariaExpanded = on; b.closest('section').classList.toggle('on', on); $('d-' + b.dataset.k).inert = !on; }); $('rep').hidden = k === 'targeta' || !v || CALM; $('mods').querySelectorAll('[data-c]').forEach(b => b.ariaPressed = b.dataset.c === col);
    camera(); pt.forEach((e, j) => e.classList.toggle('dorm', !!seen && j !== i)); if (v) { v.set(k, k === 'targeta' ? 'olivera' : col, nou); v.text(words(own({ ...s0, m: k }), 'ca')); if (k === 'targeta' || CALM) v.hold(1); else { v.hold(0); if (play) v.play(950); } } };
  let seen = 0; act(cur); quietes();
  near($('stage'), '900px', () => { v = Escena.ok ? Escena(viu, { res: 1360, tilt: 1.2, wind: true }) : null; act(cur); v?.ready.then(() => { targeta(); act(cur, seen); let n; listen.push(() => { clearTimeout(n); n = setTimeout(() => { const p = v.p; targeta(); if (cur === 'targeta' || p > .9) v.hold(1); else if (p) v.play(300); else v.hold(0); }, 350); }); }); });
  new ResizeObserver(() => { mans.style.transition = 'none'; camera(); requestAnimationFrame(() => mans.style.transition = ''); }).observe($('stage'));
  const vaja = k => { seen = 1; prop = true; act(k, true); }, io = new IntersectionObserver(e => { if (e[0].isIntersecting && !seen) { io.disconnect(); setTimeout(() => seen || vaja(cur), 900); } }, { threshold: .7 }); io.observe($('stage'));
  triaModel = vaja; $('rep').onclick = () => vaja(cur);
  // tocar un mòbil de la foto
  const quin = e => { const r = mans.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * PW, y = (e.clientY - r.top) / r.height * PH; return QD.findIndex(q => x > Math.min(q[0][0], q[3][0]) - 30 && x < Math.max(q[1][0], q[2][0]) + 30 && y > Math.min(q[0][1], q[1][1]) - 40 && y < Math.max(q[2][1], q[3][1]) + 40); };
  mans.onclick = e => { const i = quin(e); if (i >= 0) vaja(KS[i]); else if (seen) { prop = !prop; camera(); } }; mans.onpointermove = e => { mans.style.cursor = quin(e) >= 0 ? 'pointer' : prop ? 'zoom-out' : 'zoom-in'; };
  $('mods').onclick = e => { const k = e.target.closest('[data-k]'), b = e.target.closest('button[data-c]'), g = e.target.closest('[data-go]');
    if (k) vaja(k.dataset.k); if (b) { col = b.dataset.c; $('mods').querySelectorAll('[data-c]').forEach(x => x.ariaPressed = x.dataset.c === col); tint(col); s.c = col; sync(); draw(); quietes(); if (v) v.set(cur, col); listen.forEach(f => f()); } if (g) { s.m = g.dataset.go; if (s.m !== 'targeta') s.c = col; view = 'inv'; sync(); show(true); } }; }

/* barra de dalt: una marca segueix el ratolí i el tros on ets, i cada nom ensenya el que hi ha a dins */
{ const nav = $('nav'), ls = [...document.querySelectorAll('#ls .l')], cal = $('cal'), cc = $('calc'); let ara = '', ob = '', t = 0;
  const mod = () => Object.entries(M).map(([k, m]) => `<a href="#models" data-mk="${k}"><img src="img/m-${k}-olivera.webp" alt=""><b>${m.n}</b><span>${eur(m.p)}</span></a>`).join('');
  const DINS = {
    auca: () => `<div class="c8">${[...$('au').children].map((l, i) => `<a href="#auca" data-ro="${i}"><img src="img/a${i + 1}.webp" alt=""><span>${l.querySelector('p').innerHTML.replace('<br>', ' ')}</span></a>`).join('')}</div>`,
    models: () => `<div class="c3">${mod()}</div><a class="mes" href="#compara">Compara-les totes tres</a>`,
    dia: () => `<div class="c2"><a href="#dia"><img src="img/kit.webp" alt=""></a><div><p>Menú, números de taula, llocs i gràcies, en un PDF amb els vostres noms.</p><button class="pill" type="button" data-kit>Prova el kit</button></div></div>`,
    preguntes: () => `<div class="cq">${[...document.querySelectorAll('#preguntes summary')].slice(0, 6).map((q, i) => `<a href="#preguntes" data-pq="${i}">${q.textContent}</a>`).join('')}</div>` };
  pas = () => { const l = ls.find(x => x.dataset.p === (ob || ara)); if (!l || !l.offsetWidth) { $('pas').style.opacity = 0; return; } Object.assign($('pas').style, { opacity: 1, width: l.offsetWidth + 'px', transform: `translateX(${l.offsetLeft}px)` }); };
  const obre = k => { clearTimeout(t); if (ob === k) return; const era = ob; ob = k; cc.innerHTML = DINS[k](); cal.style.height = cc.offsetHeight + 'px'; nav.classList.add('ob'); if (era && !CALM) cc.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180 }); pas(); }, tanca = () => { clearTimeout(t); ob = ''; nav.classList.remove('ob'); cal.style.height = 0; pas(); };
  ls.forEach(l => { l.onpointerenter = e => { if (e.pointerType === 'mouse') { clearTimeout(t); t = setTimeout(() => obre(l.dataset.p), ob ? 0 : 90); } }; l.onfocus = () => { if (l.matches(':focus-visible')) obre(l.dataset.p); }; });
  nav.onpointerleave = () => { clearTimeout(t); t = setTimeout(tanca, 160); }; nav.onpointerenter = () => ob && clearTimeout(t); nav.addEventListener('focusout', e => { if (!nav.contains(e.relatedTarget)) tanca(); }); addEventListener('keydown', e => { if (e.key === 'Escape' && ob) tanca(); });
  const ves = e => { const m = e.target.closest('[data-mk]'), r = e.target.closest('[data-ro]'), q = e.target.closest('[data-pq]'), k = e.target.closest('[data-kit]'), a = e.target.closest('a'); if (!a && !k) return; $('menu').close(); tanca(); if (m) triaModel(m.dataset.mk); if (k) kitOpen(); if (q) { const d = document.querySelectorAll('#preguntes details'); d.forEach((x, i) => x.open = i === +q.dataset.pq); }
    if (r) { const i = +r.dataset.ro, u = $('au'); if (u.scrollWidth > u.clientWidth + 8 && getComputedStyle(u).overflowX !== 'visible') u.scrollTo({ left: u.children[i].offsetLeft - u.children[0].offsetLeft }); else { e.preventDefault(); const c = $('auca'), h = c.offsetHeight - innerHeight + nav.offsetHeight, x = lim((u.children[i].offsetLeft + u.children[i].offsetWidth / 2 - innerWidth / 2) / Math.max(1, u.offsetWidth - innerWidth)); scrollTo({ top: c.offsetTop - nav.offsetHeight + h * x }); } } };
  nav.addEventListener('click', ves); $('menuc').addEventListener('click', ves);
  $('mn').onclick = () => { $('menuc').innerHTML = `<div class="gr">${[['#auca', 'Com va'], ['#models', 'Models'], ['#dia', 'Per imprimir'], ['#preguntes', 'Preguntes'], ['#crea', 'Crea la teva']].map(([a, n]) => `<a href="${a}">${n}</a>`).join('')}</div><div class="c3">${mod()}</div>`; open($('menu')); };
  const seg = [['auca', 'auca'], ['models', 'models'], ['compara', 'models'], ['dia', 'dia'], ['preguntes', 'preguntes']], on = () => { const y = innerHeight * .4; let k = ''; for (const [id, n] of seg) { const r = $(id).getBoundingClientRect(); if (r.top < y && r.bottom > y) k = n; } nav.classList.toggle('dalt', $('top').getBoundingClientRect().bottom > nav.offsetHeight + 4); if (k !== ara) { ara = k; ls.forEach(l => l.toggleAttribute('aria-current', l.dataset.p === k)); pas(); } };
  addEventListener('scroll', on, { passive: true }); addEventListener('resize', () => { on(); pas(); }); document.fonts.ready.then(pas); on(); }

/* què hi troben: el mòbil avança amb el text */
$('dl').innerHTML = [['cd1', 'Quants dies falten', 'El compte enrere va sol, fins al minut.', 'Sobre i Cofre'], ['mp', 'On és', 'Un botó obre el mapa amb l\'adreça posada.', 'Tots els models'], ['pr', 'Què passa i quan', 'La cerimònia, l\'aperitiu, el sopar i el ball, amb les hores.', 'Cofre'], ['if', 'Com vestir-se i on dormir', 'I també com arribar-hi, a quina hora torna l\'autobús i què fer amb el regal.', 'Sobre i Cofre'], ['rs', 'Hi seràs?', 'Diuen que sí, quants són, i s\'obre el vostre xat amb el missatge escrit.', 'Sobre i Cofre']].map(([k, n, t, w]) => `<li data-s="${k}"><h3>${n}</h3><p class="lead">${t}</p><small>${w}</small></li>`).join('');
near($('dins'), '600px', () => { const d = Invite($('din'), 'img/m-cofre-olivera.webp'); const dr = () => d.render({ ...own(s0), m: 'cofre', langs: ['ca', 'es', 'en'], addr: 'Priorat' }, 'inv', []); dr();
  const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { $('dl').querySelectorAll('li').forEach(x => x.classList.toggle('on', x === e.target)); const t = $('din').querySelector('.' + e.target.dataset.s); if (t) $('din').scrollTo({ top: t.offsetTop - $('din').clientHeight * .16, behavior: CALM ? 'auto' : 'smooth' }); } }, { rootMargin: innerWidth > 860 ? '-48% 0px -48% 0px' : '-74% 0px -22% 0px' }); $('dl').querySelectorAll('li').forEach(l => io.observe(l)); });
document.addEventListener('click', e => { const b = e.target.closest('[data-demo]'); if (b) guest('inv', { ...own(s0), m: b.dataset.demo, c: s.c }, []); });

/* editor */
const POS = { targeta: 0, sobre: 1, cofre: 2 };
$('ms').innerHTML = Object.entries(M).map(([k, m]) => `<label class="mo"><input type="radio" name="m" id="m-${k}" value="${k}"><i class="tros t${POS[k]}"></i><b>${m.n}</b><em>${eur(m.p)}</em></label>`).join('');
$('xs').innerHTML = Object.entries(X).map(([k, x]) => `<label class="tl"><input type="checkbox" id="${k}"><span>${x[0]}<small>${x[1]}</small></span><em id="p-${k}"></em></label>`).join('');
const inv = Invite($('cfg')), F = ['n1', 'n2', 'day', 'hour', 'where', 'addr', 'phone', 'prog', 'dress', 'bus', 'sleep', 'gift'];
const inc = () => s.m === 'cofre', has = k => inc() || s[k], total = () => M[s.m].p + (inc() ? 0 : Object.keys(X).reduce((a, k) => a + (s[k] ? X[k][2] : 0), 0));
const VIEWS = () => [['inv', 'Invitació'], ...(has('xs') ? [['save', 'Reserva']] : []), ...(has('xt') ? [['thx', 'Gràcies']] : [])];
// els espais en blanc de la frase fan la mida del que s'hi escriu
const regla = el('span', 'regla'); $('f').append(regla);
const mides = () => document.querySelectorAll('.frase input').forEach(i => { if (i.type === 'date' || i.type === 'time') return; regla.textContent = i.value || i.placeholder || '…'; i.style.width = Math.ceil(regla.getBoundingClientRect().width) + 8 + 'px'; });
document.fonts.ready.then(mides); addEventListener('resize', mides);
function sync() {
  document.querySelectorAll('[name=m]').forEach(r => r.checked = r.value === s.m); F.forEach(k => { if ($(k).value !== s[k]) $(k).value = s[k]; });
  $('cf').hidden = s.m === 'targeta'; $('cn').textContent = COL[s.c][0]; $('tm').textContent = M[s.m].n + (s.m === 'targeta' ? '' : ', ' + COL[s.c][0].toLowerCase()); $('tmp').textContent = eur(M[s.m].p); $('cfgsw').innerHTML = sws(s.c);  $('lts').innerHTML = Object.entries(LL).map(([k, n]) => `<label class="${k}"><input type="radio" name="lt" id="lt-${k}" value="${k}" ${s.l === k ? 'checked' : ''}><b></b><span>${n}</span></label>`).join(''); $('lts').querySelectorAll('b').forEach(b => { b.innerHTML = '<span></span><i>i</i><span></span>'; b.firstChild.textContent = s.n1 || 'Laia'; b.lastChild.textContent = s.n2 || 'Pau'; b.style.setProperty('--k', Math.min(1, 6.6 / Math.max(b.firstChild.textContent.length, b.lastChild.textContent.length))); });
  $('wf').hidden = $('kf2').hidden = s.m === 'targeta'; $('pgl').hidden = !inc(); $('pf').hidden = !inc() && !s.xt; $('pf').querySelector('legend').textContent = inc() ? 'Programa i fotos' : 'La foto de les gràcies';
  $('phn').textContent = photos.length ? `${photos.length} ${photos.length === 1 ? 'foto' : 'fotos'}` : inc() ? 'Fins a 6' : ''; $('phx').hidden = !photos.length;
  const max = inc() ? 3 : 1; if (s.langs.length > max) s.langs = s.langs.slice(0, max); $('lgn').textContent = inc() ? 'Podeu triar-ne tres. El lloc i el programa surten tal com els escriviu.' : 'Amb Cofre, fins a tres.';
  $('lgs').innerHTML = Object.entries(LANGS).map(([k, n]) => `<label><input type="${inc() ? 'checkbox' : 'radio'}" name="lang" id="lang-${k}" value="${k}" ${s.langs.includes(k) ? 'checked' : ''} ${inc() && s.langs.length >= 3 && !s.langs.includes(k) ? 'disabled' : ''}>${n}</label>`).join('');
  $('xn').textContent = inc() ? 'Tots inclosos.' : 'Per a abans i per a després.'; for (const k in X) { $(k).checked = has(k); $(k).disabled = inc(); $('p-' + k).textContent = inc() ? 'Inclòs' : `+${X[k][2]} €`; }
  const v = VIEWS(); if (!v.some(x => x[0] === view)) view = 'inv'; $('tabs').innerHTML = v.map(([k, n]) => `<button type="button" data-v="${k}" aria-pressed="${k === view}">${n}</button>`).join(''); $('tabs').hidden = v.length < 2; mides();
  const T = total(); $('sum').textContent = T ? `Total: ${T} €` : 'Gratis'; $('barp').textContent = eur(T); $('sumt').textContent = T ? 'Un sol pagament, IVA inclòs. Sense subscripció.' : 'Amb «Feta amb Sobre» al peu.';
  const d = M.cofre.p - T, tip = !inc() && T >= 40; $('tip').hidden = !tip; if (tip) { $('tip').innerHTML = `Per ${d} € més, Cofre ja ho porta tot. <button type="button" id="up">Canvia a Cofre</button>`; $('up').onclick = () => { s.m = 'cofre'; sync(); show(true); $('m-cofre').focus(); }; }
  $('buy').textContent = $('barb').textContent = T ? 'Continua' : 'Crea-la gratis'; $('msg').textContent = ''; keep();
}
const draw = () => inv.render(s, view, photos);
function show(play) { draw(); if (play && !CALM && inv.stage.moves) { $('cfg').scrollTop = 0; inv.closed(); inv.open(350); } else inv.done(); }
const peek = id => {  const q = { prog: '.pr', phone: '.rs', addr: '.mp', ph: '.ph', dress: '.if', bus: '.if', sleep: '.if', gift: '.if' }[id], c = $('cfg'), e = q && c.querySelector(q); c.scrollTo({ top: e ? e.offsetTop - 20 : 0, behavior: CALM ? 'auto' : 'smooth' }); };
$('f').addEventListener('input', async e => {
  const x = e.target; if (x.id === 'ph') return;
  if (x.name === 'm') { s.m = x.value; view = 'inv'; sync(); return show(true); }
  if (x.name === 'lt') { const id = x.id; s.l = x.value; sync(); draw(); inv.done(); $(id).focus(); $('cfg').scrollTop = 0; return; }
  if (x.name === 'lang') { const id = x.id; s.langs = inc() ? x.checked ? [...s.langs, x.value] : s.langs.filter(l => l !== x.value) : [x.value]; if (!s.langs.length) s.langs = [x.value]; sync(); draw(); inv.done(); $(id).focus(); $('cfg').scrollTop = 0; return; }
  if (x.type === 'checkbox') { s[x.id] = x.checked; if (x.checked && x.id === 'xs') view = 'save'; if (x.checked && x.id === 'xt') view = 'thx'; if (!x.checked) view = 'inv'; sync(); draw(); inv.done(); $('cfg').scrollTop = 0; return; }
  s[x.id] = x.value; if (['n1', 'n2', 'day'].includes(x.id)) noms(); if (view !== 'inv') view = 'inv'; x.removeAttribute('aria-invalid'); sync(); draw(); inv.done(); peek(x.id); });
$('cfgsw').onclick = e => { const b = e.target.closest('button[data-c]'); if (b) { s.c = b.dataset.c; tint(s.c); sync(); listen.forEach(f => f()); $('cfgsw').querySelector('[aria-pressed=true]').focus(); draw(); } };
$('tabs').onclick = e => { const b = e.target.closest('[data-v]'); if (b) { view = b.dataset.v; sync(); $('tabs').querySelector('[aria-pressed=true]').focus(); show(false); $('cfg').scrollTop = 0; } };
$('again').onclick = () => { $('cfg').scrollTop = 0; inv.closed(); inv.open(100); };
$('ph').onchange = async e => {
  const f = [...e.target.files].filter(x => x.type.startsWith('image/')); e.target.value = ''; let bad = 0;
  for (const x of f) { if (photos.length >= (inc() ? 6 : 1)) { if (inc()) break; photos = []; } try { const b = await createImageBitmap(x), k = Math.min(1, 1200 / Math.max(b.width, b.height)), c = el('canvas'); c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); photos.push(c.toDataURL('image/jpeg', .84)); } catch { bad++; } }
  if (!inc()) view = 'thx'; sync(); draw(); inv.done(); peek('ph'); if (bad) $('phn').textContent += ` · ${bad} no s'han pogut obrir`; };
$('phx').onclick = () => { photos = []; sync(); draw(); inv.done(); };

/* barra del mòbil, només dins de l'editor */
{ const io = new IntersectionObserver(e => $('bar').classList.toggle('on', e[0].isIntersecting), { rootMargin: '-45% 0px -45% 0px' }); io.observe($('crea')); }
$('barv').onclick = () => guest(); $('asg').onclick = () => guest(); $('barb').onclick = () => buy();

/* finestres */
document.querySelectorAll('dialog').forEach(d => { d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); d.addEventListener('close', () => { if (!document.querySelector('dialog[open]')) document.documentElement.style.overflow = ''; }); });
const open = d => { document.documentElement.style.overflow = 'hidden'; d.showModal(); };
let full = null;
function guest(v = view, d = s, ph = photos) { open($('conv')); full?.destroy(); full = Invite($('full')); $('conv').querySelector('.cx').scrollTop = 0; full.render(d, v, ph); full.closed(); }
$('conv').addEventListener('close', () => { full?.destroy(); full = null; });
function buy() {
  const miss = [['n1', 'Falta un nom.'], ['n2', 'Falta l\'altre nom.'], ['day', 'Falta el dia.'], ['where', 'Falta el lloc.']].find(([k]) => !s[k].trim());
  if (miss) { $('msg').textContent = miss[1]; $(miss[0]).setAttribute('aria-invalid', 'true'); $(miss[0]).focus(); return; }
  if (s.phone && !phoneIntl(s.phone)) { $('msg').textContent = 'El telèfon no sembla correcte. Si no és d\'Espanya, comença amb + i el prefix.'; $('phone').focus(); return; }
  const T = total(), rows = [[`${M[s.m].n}${s.m === 'targeta' ? '' : ', ' + COL[s.c][0].toLowerCase()}`, eur(M[s.m].p)], ...Object.keys(X).filter(has).map(k => [X[k][0], inc() ? 'Inclòs' : `${X[k][2]} €`]), ['Total', eur(T)]];
  const c = $('payc'), h = el('h2', '', T ? 'Tot a punt.' : 'Gratis, de debò.'), li = el('div', 'li'), b = el('button', 'pill', T ? `Simula el pagament de ${T} €` : 'Crea l\'enllaç de mostra'); h.id = 'payh'; b.type = 'button';
  for (const r of rows) { const d = el('div'); d.append(el('span', '', r[0]), el('span', '', r[1])); li.append(d); }
  c.replaceChildren(h, el('p', '', `${s.n1} i ${s.n2}, ${longDate(s.day, 'ca')}.`), li); if (s.m !== 'targeta' && !s.phone) c.append(el('p', 'tip', 'Encara no hi ha cap telèfon de WhatsApp. Sense telèfon, els convidats no podran confirmar.'));
  c.append(b, el('p', 'note', 'Això és una mostra. No es cobra res i no demanem cap targeta.')); b.onclick = paid; if (!$('pay').open) open($('pay')); }
function paid() {
  const slug = `${s.n1}-i-${s.n2}`.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), link = `sobre.example/${slug}`, L = TXT[s.langs[0]], text = `${L.inv}. ${s.n1} & ${s.n2}`;
  const c = $('payc'), h = el('h2', '', 'Ja la tens.'), w = el('div', 'wa'), p = el('p'), bt = el('div', 'bt'); h.id = 'payh'; p.append(text, el('br'), el('u', '', link)); w.append(p);
  const add = (n, f, alt) => { const b = el('button', 'pill' + (alt ? ' alt' : ''), n); b.type = 'button'; b.onclick = f; bt.append(b); return b; };
  add('Obre-la com un convidat', () => guest('inv')); const cp = add('Copia el missatge', async () => { try { await navigator.clipboard.writeText(`${text}\nhttps://${link}`); cp.textContent = 'Copiat'; } catch { cp.textContent = 'No s\'ha pogut copiar'; } }, 1);
  if (has('xs')) add('Mira la reserva', () => guest('save'), 1); if (has('xt')) add('Mira les gràcies', () => guest('thx'), 1); if (has('xk')) add('Obre el kit', kitOpen, 1);
  c.replaceChildren(h, el('p', '', 'Això és el que enviaries per WhatsApp:'), w, bt, el('p', 'note', 'L\'enllaç és inventat i encara no porta enlloc. Quan la web sigui oberta, serà el de debò.')); c.parentNode.scrollTop = 0; }
$('f').onsubmit = e => { e.preventDefault(); buy(); };

/* kit */
const kd = () => ({ n1: s.n1, n2: s.n2, menu: $('kmenu').value, seats: $('kseats').value, tables: $('ktables').value, thanks: $('kthanks').value });
const kd1 = () => $('kfs').replaceChildren(...kitPages(kd()).filter(p => !p.extra).map(kitSvg));
async function kitOpen() { if (!kit) { kit = true; $('kmenu').value = KIT_DEF.menu; $('kseats').value = KIT_DEF.seats; $('ktables').value = KIT_DEF.tables; $('kthanks').value = KIT_DEF.thanks; } open($('kitd')); try { await Promise.all([document.fonts.load(`40px ${LLETRES}`), document.fonts.load(`italic 40px ${LLETRES}`), document.fonts.load(`40px ${TITOLS}`)]); } catch {} kd1(); }
$('kitb').onclick = kitOpen; $('kf').oninput = kd1;
$('kf').onsubmit = async e => { e.preventDefault(); const say = x => $('kmsg').textContent = x; say('Preparant el PDF…');
  try { const b = await kitPdf(kd()), d = window.claude?.use ? await claude.use('downloads') : null; if (d) { await d.save({ filename: 'kit-sobre.pdf', data: b }); say('PDF baixat.'); } else { const a = el('a'); a.href = URL.createObjectURL(b); a.download = 'kit-sobre.pdf'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); say('PDF a punt.'); } }
  catch (x) { say(x?.code === 'declined' ? 'No s\'ha baixat.' : 'Aquí no es pot baixar el PDF. Prova-ho en un ordinador.'); } };

$('hb').onclick = () => { const l = $('hr').textContent.trim() === '18:00', t = l ? '19:00' : '18:00', a = $('hr').firstElementChild, n = el('span', 'in', t); $('hr').append(n); a.className = 'out'; $('despres').classList.toggle('tard', l); setTimeout(() => a.remove(), CALM ? 0 : 420); $('hb').textContent = l ? 'Torna-la a les 18:00' : 'Passa-la a les 19:00'; };
{ let q = 4; const N = ['', 'un', 'dos', 'tres', 'quatre', 'cinc', 'sis', 'set', 'vuit', 'nou']; document.querySelector('.qts').onclick = e => { const b = e.target.closest('[data-q]'); if (!b) return; q = lim(q + +b.dataset.q, 1, 9); $('q').textContent = q; $('hq').textContent = q === 1 ? 'I ve sol.' : `Són ${N[q]}.`; $('qb').textContent = q === 1 ? 'Hola! Soc el cosí Arnau. Hi seré!' : `Hola! Soc el cosí Arnau. Hi serem: som ${N[q]}.`; const bu = $('qb').parentNode; if (!CALM) bu.animate([{ transform: 'scale(.92)' }, { transform: 'scale(1.03)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); }; }

/* tovallons: a la foto final volen de debò */
{ const cv = $('vol'), x = cv.getContext('2d'), im = [1, 2].map(i => { const m = new Image; m.src = `img/t${i}.webp`; return m; }); let P = [], raf = 0, last = 0, auto = 0;
  const go = t => { const dt = Math.min(.04, (t - last) / 1e3 || .016); last = t; const W = cv.clientWidth, H = cv.clientHeight, d = Math.min(devicePixelRatio, 2); if (cv.width !== Math.round(W * d)) { cv.width = W * d; cv.height = H * d; } x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H);
    P = P.filter(p => p.y < H + p.z); for (const p of P) { p.vy += 760 * dt; p.vx *= 1 - .5 * dt; if (p.vy > 230) p.vy += (230 - p.vy) * 2.2 * dt; p.x += (p.vx + Math.sin(t / 260 + p.f) * 50) * dt; p.y += p.vy * dt; p.a += p.w * dt; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.scale(Math.cos(t / 330 + p.f) * .3 + .8, 1); x.drawImage(p.i, -p.z / 2, -p.z / 2, p.z, p.z); x.restore(); }
    raf = P.length ? requestAnimationFrame(go) : 0; if (!raf) x.clearRect(0, 0, W, H); };
  const tira = (px, py, n) => { if (CALM) return; const W = cv.clientWidth, k = Math.min(1, W / 1100); for (let i = 0; i < n && P.length < 70; i++) { const i0 = im[Math.floor(Math.random() * 2)]; if (i0.complete && i0.naturalWidth) P.push({ i: i0, x: px, y: py, vx: (Math.random() - .5) * 900 * k, vy: -(520 + Math.random() * 520), a: Math.random() * 6, w: (Math.random() - .5) * 7, f: Math.random() * 6, z: (110 + Math.random() * 130) * Math.max(.62, k) }); } if (!raf) { last = performance.now(); raf = requestAnimationFrame(go); } };
  $('fin').addEventListener('click', e => { if (e.target.closest('a')) return; const r = $('fin').getBoundingClientRect(); e.target.closest('button') ? tira(r.width / 2, r.height * .75, 16) : tira(e.clientX - r.left, e.clientY - r.top, 5); });
  new IntersectionObserver(e => { if (e[0].isIntersecting && !auto) { auto = 1; tira(cv.clientWidth * .2, cv.clientHeight * .9, 8); tira(cv.clientWidth * .8, cv.clientHeight * .9, 8); } }, { threshold: .5 }).observe($('fin')); }

/* compara */
$('th').innerHTML = '<tr><td></td>' + Object.entries(M).map(([k, m]) => `<th scope="col">${m.n}</th>`).join('') + '</tr>';
{ const Q = {
    targeta: ['Per avisar-los avui mateix.', ['Els noms, el dia, el lloc i el mapa', 'Un color, sense animació', '«Feta amb Sobre» al peu']],
    sobre: ['La que obriran dues vegades.', ['El sobre s\'obre quan toquen la cera', 'Us contesten per WhatsApp', 'Compte enrere, vestit, autobús i hotels', 'Quatre colors, i canvis després d\'enviar-la']],
    cofre: ['Tota la boda en un enllaç.', ['La capsa, amb la targeta i els anells', 'Tot el que porta Sobre', 'Tres idiomes, el programa i les vostres fotos', 'Reserva la data, gràcies i kit per imprimir']] };
  $('cols').innerHTML = Object.entries(M).map(([k, m]) => `<article><i class="tros t${POS[k]}"></i><h3>${m.n}</h3><p class="preu">${eur(m.p)}</p><p class="per">${Q[k][0]}</p><ul>${Q[k][1].map(x => `<li>${x}</li>`).join('')}</ul><a class="pill${k === 'sobre' ? '' : ' alt'}" href="#crea" data-tria="${k}">Tria ${m.n}</a></article>`).join('');
  $('cols').onclick = e => { const b = e.target.closest('[data-tria]'); if (b) { s.m = b.dataset.tria; view = 'inv'; sync(); show(true); } }; }
$('tb').innerHTML = [['Què es veu a la pantalla', 'Una targeta', 'Un sobre que s\'obre', 'Una capsa que s\'obre'], ['Què arriba a casa', 'Res', 'Res', 'Res'], ['Colors', '1', '4', '4'], ['Noms, data, lloc i mapa', 'Sí', 'Sí', 'Sí'], ['Confirmació per WhatsApp', '–', 'Sí', 'Sí'], ['Vestit, transport, hotels i regal', '–', 'Sí', 'Sí'], ['Compte enrere', '–', 'Sí', 'Sí'], ['Canvis després d\'enviar-la', '–', 'Sí', 'Sí'], ['Sense la nostra marca', '–', 'Sí', 'Sí'], ['Idiomes', '1', '1', 'Fins a 3'], ['Programa del dia i fotos', '–', '–', 'Sí'], ['Reserva la data', '+5 €', '+5 €', 'Inclosa'], ['Kit per imprimir', '+15 €', '+15 €', 'Inclòs'], ['Gràcies', '+5 €', '+5 €', 'Incloses'], ['Enllaç actiu després', '1 mes', '1 any', '3 anys']].map(r => '<tr>' + r.map((c, i) => i ? `<td>${c === '–' ? '<span role="img" aria-label="No inclòs">–</span>' : c}</td>` : `<th scope="row">${c}</th>`).join('') + '</tr>').join('');

const start = d => { let saved = d?.s; if (!saved) try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {} s = clean(saved); tint(s.c); sync(); draw(); noms(); near($('cfg'), '500px', () => show(true)); };
const h = window.claude?.hot; h?.snapshot?.(() => ({ s })); h?.ready ? h.ready(start) : start(h?.data);
}
