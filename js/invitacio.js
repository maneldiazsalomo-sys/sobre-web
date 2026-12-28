// La invitació que veu el convidat: escena que s'obre i, a sota, els detalls.
// No desa ni envia res: la confirmació obre el WhatsApp de la parella.
const LANGS = { ca: 'Catalán', es: 'Castellano', en: 'Inglés', fr: 'Francés' };
const TXT = {
  ca: { mes: 'Mira els detalls', cal: 'Apunta-t\'ho al calendari', cp: 'Copia', ok: 'Copiat', info: ['Bo de saber', 'Com vestir‑se', 'Com arribar-hi', 'On dormir', 'Regal'], inv: 'Ens casem i volem que hi siguis', at: 'a les', save: 'Reserva la data', saveEnd: 'Aviat et direm l\'hora i el lloc', thx: 'Gràcies per ser-hi', thxEnd: 'Ens ho vam passar molt bé amb vosaltres', seal: 'Toca el segell', box: 'Toca la capsa', left: 'Compte enrere', d: 'dies', h: 'hores', m: 'minuts', where: 'On és', map: 'Obre el mapa', prog: 'El dia', pics: 'Nosaltres', rsvp: 'Hi seràs?', yes: 'Hi seré', no: 'No puc', how: 'Quants sou?', name: 'El teu nom', send: 'Respon per WhatsApp', wait: 'Aquí s\'obriria el WhatsApp de la parella.', msgY: (n, q) => `Hola! Soc ${n}. Hi serem: som ${q}.`, msgY1: n => `Hola! Soc ${n}. Hi seré!`, msgN: n => `Hola! Soc ${n}. No podré venir, però us envio una abraçada.` },
  es: { mes: 'Mira los detalles', cal: 'Apúntatelo en el calendario', cp: 'Copia', ok: 'Copiado', info: ['Bueno es saberlo', 'Cómo vestirse', 'Cómo llegar', 'Dónde dormir', 'Regalo'], inv: 'Nos casamos y queremos que estés', at: 'a las', save: 'Reserva la fecha', saveEnd: 'Pronto te diremos la hora y el lugar', thx: 'Gracias por venir', thxEnd: 'Lo pasamos muy bien con vosotros', seal: 'Toca el sello', box: 'Toca la caja', left: 'Cuenta atrás', d: 'días', h: 'horas', m: 'minutos', where: 'Dónde es', map: 'Abre el mapa', prog: 'El día', pics: 'Nosotros', rsvp: '¿Vendrás?', yes: 'Allí estaré', no: 'No puedo', how: '¿Cuántos sois?', name: 'Tu nombre', send: 'Responde por WhatsApp', wait: 'Aquí se abriría el WhatsApp de la pareja.', msgY: (n, q) => `¡Hola! Soy ${n}. Iremos: somos ${q}.`, msgY1: n => `¡Hola! Soy ${n}. ¡Allí estaré!`, msgN: n => `¡Hola! Soy ${n}. No podré ir, pero os mando un abrazo.` },
  en: { mes: 'See the details', cal: 'Add to calendar', cp: 'Copy', ok: 'Copied', info: ['Good to know', 'What to wear', 'Getting there', 'Where to stay', 'Gift'], inv: 'We are getting married and want you there', at: 'at', save: 'Save the date', saveEnd: 'Time and place to follow soon', thx: 'Thank you for coming', thxEnd: 'We had a wonderful time with you', seal: 'Tap the seal', box: 'Tap the box', left: 'Countdown', d: 'days', h: 'hours', m: 'minutes', where: 'Where', map: 'Open the map', prog: 'The day', pics: 'Us', rsvp: 'Will you be there?', yes: 'I\'ll be there', no: 'I can\'t', how: 'How many of you?', name: 'Your name', send: 'Reply on WhatsApp', wait: 'This would open the couple\'s WhatsApp.', msgY: (n, q) => `Hi! It's ${n}. We'll be there: ${q} of us.`, msgY1: n => `Hi! It's ${n}. I'll be there!`, msgN: n => `Hi! It's ${n}. I can't make it, but I'm sending a hug.` },
  fr: { mes: 'Voir les détails', cal: 'Ajouter au calendrier', cp: 'Copier', ok: 'Copié', info: ['Bon à savoir', 'Tenue', 'Comment venir', 'Où dormir', 'Cadeau'], inv: 'Nous nous marions et vous attendons', at: 'à', save: 'Réservez la date', saveEnd: 'L\'heure et le lieu suivront bientôt', thx: 'Merci d\'être venus', thxEnd: 'Nous avons passé un très beau moment avec vous', seal: 'Touchez le sceau', box: 'Touchez la boîte', left: 'Compte à rebours', d: 'jours', h: 'heures', m: 'minutes', where: 'Le lieu', map: 'Ouvrir le plan', prog: 'La journée', pics: 'Nous', rsvp: 'Serez-vous là ?', yes: 'Je serai là', no: 'Je ne peux pas', how: 'Combien serez-vous ?', name: 'Votre nom', send: 'Répondre sur WhatsApp', wait: 'Ici s\'ouvrirait le WhatsApp du couple.', msgY: (n, q) => `Bonjour ! C'est ${n}. Nous serons là : ${q} personnes.`, msgY1: n => `Bonjour ! C'est ${n}. Je serai là !`, msgN: n => `Bonjour ! C'est ${n}. Je ne pourrai pas venir, mais je vous embrasse.` },
};
if (UN) for (const [l, [f, w]] of Object.entries({ ca: ['Fotos', 'Aquí s\'obriria el WhatsApp de la família.'], es: ['Fotos', 'Aquí se abriría el WhatsApp de la familia.'], en: ['Photos', 'This would open the family\'s WhatsApp.'], fr: ['Photos', 'Ici s\'ouvrirait le WhatsApp de la famille.'] })) { Object.assign(TXT[l], { pics: f, wait: w }); TXT[l].info[3] = CANVIS[l]; TXT[l].seal = TXT[l].box = OBRE[l]; }
const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const parseDay = d => { const [y, m, x] = (d || '').split('-').map(Number); return y ? new Date(y, m - 1, x) : null; };
const longDate = (d, lang) => { const x = parseDay(d); return x ? new Intl.DateTimeFormat(lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(x) : ''; };

// Cara de la targeta: text de debò damunt del paper filmat. La frase i la firma les posa la parella.
const TINTA = 'http://www.w3.org/2000/svg';
function Face() {
  const cd = el('div', 'cd'), tx = el('div', 'ctx'), top = el('p', 'fr'), nm = el('div', 'nm'), a = el('span'), z = el('span'), dt = el('p', 'dt'), end = el('p', 'en'), sg = document.createElementNS(TINTA, 'svg'), pa = document.createElementNS(TINTA, 'path');
  sg.setAttribute('viewBox', '0 0 600 220'); sg.classList.add('sg'); pa.setAttribute('pathLength', '1'); sg.append(pa); nm.append(a, el('i', '', 'i'), z); tx.append(top, nm, dt, end); cd.append(tx, sg); if (!UN) tx.append(sg);
  const art = el('div', 'art'), vesteix = s => { const l = disseny(s.l), D = DISSENYS[l], t = s.m !== 'targeta' && esHex(s.t || '') ? fosc(s.t, 4.5, '#f4f1e8') : D.t; if (art.dataset.l !== l) { art.dataset.l = l; if (D.art) { const g = el('img'); g.alt = ''; g.src = `${CAMI}v/art-${D.art}.webp`; art.replaceChildren(g); } else art.replaceChildren(el('i', 'r1'), el('i', 'r2'), el('i', 'r3')); } cd.dataset.l = l; art.dataset.m = s.m; for (const e of [cd, art]) e.style.setProperty('--tinta', t); tx.dataset.ini = [s.n1, s.n2].map(n => ([...(n || '').trim()][0] || '').toLocaleUpperCase('ca')).join(''); };
  return { cd, art, text(s, lang, kind = 'inv') {
    const L = TXT[lang], paid = s.m !== 'targeta', own = paid && kind === 'inv' && lang === s.langs[0] && (s.say || '').trim();
    const sol = UN && !(s.n2 || '').trim(); nm.classList.toggle('sol', sol); a.textContent = s.n1 || '·'; z.textContent = sol ? '' : s.n2 || '·'; nm.children[1].textContent = s.i && s.i !== 'i' ? s.i : I[lang](s.n2); cd.dataset.m = s.m; if (UN) { cd.style.color = paid && esHex(s.t || '') ? fosc(s.t, 4.5, '#e9e4d2') : ''; cd.dataset.l = s.l || 'anglesa'; } else vesteix(s);
    const n = Math.max((s.n1 || '').length, (s.n2 || '').length, 3); cd.style.setProperty('--n', Math.min(1, 7 / n)); cd.style.setProperty('--n2', Math.min(1, 5.2 / n));
    top.textContent = kind === 'save' ? L.save : kind === 'thx' ? L.thx : own || deSempre(s, lang); top.style.setProperty('--k', Math.min(1, Math.sqrt(34 / Math.max(34, top.textContent.length))));
    dt.textContent = (s.d === 'xifres' && parseDay(s.day) ? s.day.split('-').reverse().join(' · ') : longDate(s.day, lang)) + (kind === 'inv' && s.hour ? `, ${L.at} ${s.hour}` : '');
    end.textContent = kind === 'save' ? L.saveEnd : kind === 'thx' ? L.thxEnd : s.where; const f = paid ? s.sig || '' : ''; if (pa.getAttribute('d') !== f) pa.setAttribute('d', f); sg.style.display = f ? '' : 'none';
    return `${top.textContent}. ${els(s)}. ${dt.textContent}. ${end.textContent}`; } };
}

// La presa filmada de cada model. `card` és on queda la targeta a l'últim fotograma, en tant per u de la imatge 9:16.
// `tot` és el paper sencer, on va el dibuix; v/masc-*.webp en retalla els dits i els anells.
const PRESA = { targeta: { card: [.142, .185, .715, .52], tot: [.128, .176, .744, .54], gir: 1.8 }, sobre: { card: [.125, .16, .74, .58], tot: [.12, .152, .77, .596], gir: 1, film: 1 }, cofre: { card: [.215, .4, .465, .48], tot: [.215, .403, .47, .484], gir: .5, film: 1 } };
// Fora de les bodes, la capsa no porta anells i només està filmada en olivera: els altres colors es tenyeixen.
const capsa = m => UN && m === 'cofre', arxiu = (m, c, f) => CAMI + (m === 'targeta' ? 'v/targeta.webp' : `v/${capsa(m) ? 'capsa' : m}-${c}${f}`), base0 = (m, c) => capsa(m) ? 'olivera' : Tint.va ? 'olivera' : esHex(c) ? Tint.va ? 'olivera' : filmat(c) : c, tenyit = (m, c) => !!PRESA[m].film && c !== 'olivera';
function Stage(box) {
  const im = el('div', 'im'), say = el('p', 'sr'), tk = el('div', 'tk'), vi = el('video'), im0 = el('img'), im1 = el('img', 'hi'), cv = el('canvas', 'tint'), face = Face(), marca = document.createElementNS(TINTA, 'svg'); let m = 'sobre', c = 'olivera', st = '', cb = null, viu = true, raf;
  const base = () => base0(m, c);
  // Color lliure: el que tocaria veure (foto tancada, vídeo o foto oberta) es tenyeix al llenç de sobre
  const pinta = () => { const lliure = tenyit(m, c); cv.hidden = !lliure; if (!lliure) return; let f = st === '0' ? im0 : im1; if (st === 'pl') f = vi.readyState > 1 && vi.currentTime > 0 ? vi : im0; if (st === 'fi' && !(im1.complete && im1.naturalWidth)) f = vi.readyState > 1 ? vi : im0; if ((f === vi || f.complete && f.naturalWidth) && !Tint.pinta(f, m, hexDe(c), cv)) { cv.hidden = true; const b = capsa(m) ? 'olivera' : filmat(c); posa(im0, arxiu(m, b, '-0.webp')); posa(im1, arxiu(m, b, '-1.webp')); posa(vi, arxiu(m, b, '.mp4')); } };
  const roda = () => { cancelAnimationFrame(raf); if (st !== 'pl' || !tenyit(m, c)) return; pinta(); raf = requestAnimationFrame(roda); };
  im0.onload = im1.onload = () => pinta();
  vi.muted = vi.playsInline = true; vi.setAttribute('muted', ''); vi.setAttribute('playsinline', ''); vi.preload = 'none'; vi.tabIndex = -1; vi.setAttribute('aria-hidden', 'true'); im0.alt = im1.alt = ''; cv.setAttribute('aria-hidden', 'true'); cv.hidden = true; im.append(face.art, face.cd); tk.append(im0, vi, im1, cv, marca, im); box.classList.add('boda'); marca.setAttribute('viewBox', '0 0 720 1280'); marca.setAttribute('class', 'marca'); marca.setAttribute('aria-hidden', 'true');
  // Les inicials al segell (o a la tapa) i, si l'enllaç és per a algú, el seu nom escrit a sobre
  const escriu = s => { const T = (cls, x, y, z, txt) => { const e = document.createElementNS(TINTA, 'text'); e.setAttribute('class', cls); e.setAttribute('x', x); e.setAttribute('y', y); e.setAttribute('font-size', z); e.textContent = txt; return e; }, ini = FESTA === 'aniversari' && +s.any ? s.any : [s.n1, s.n2].map(n => ([...(n || '').trim()][0] || '').toLocaleUpperCase('ca')).join(''), per = (s.per || '').trim(), z = Math.min(98, 800 / Math.max(6, per.length)); marca.style.setProperty('--ti', llum(hexDe(s.c)) < .36 ? '#f6efe0' : '#23200f'); marca.replaceChildren(...(s.m === 'sobre' ? [T('ini', 356, 658, 50, ini), ...(per ? [T('per', 340, 850, z, per)] : [])] : s.m === 'cofre' ? [T('per', 352, per ? 760 : 850, 120, ini), ...(per ? [T('per', 352, 930, z * .92, per)] : [])] : [])); }; box.append(say, tk);
  const encaixa = () => { const W = box.clientWidth, H = box.clientHeight; if (!W || !H) return; const N = box.dataset.nav && innerWidth > 900 ? 76 : 0, w = Math.max(W, H * 9 / 16), h = w * 16 / 9, [x, y, a, b] = PRESA[m].card; Object.assign(tk.style, { width: w + 'px', height: h + 'px', left: (W - w) / 2 + 'px', top: (H - h) / 2 + 'px' });
    const k = Math.max(1, Math.min(W * .9 / (a * w), (H - N) * .88 / (b * h), 1.9)), cx = (x + a / 2) * w, cy = (y + b / 2) * h, X0 = (W - w) / 2, Y0 = (H - h) / 2; const X = lim(W / 2 - cx * k, W - w * k, 0) - X0, Y = lim((H + N) / 2 - cy * k, H - h * k, 0) - Y0;
    tk.style.setProperty('--z', `translate(${X}px,${Y}px) scale(${k})`); Object.assign(face.cd.style, { left: x * 100 + '%', top: y * 100 + '%', width: a * 100 + '%', height: b * 100 + '%', rotate: PRESA[m].gir + 'deg' }); const [p, q, r, t] = PRESA[m].tot; Object.assign(face.art.style, { left: p * 100 + '%', top: q * 100 + '%', width: r * 100 + '%', height: t * 100 + '%', rotate: PRESA[m].gir + 'deg' }); im.style.setProperty('--masc', `url(${new URL(`${CAMI}v/masc-${m}.webp`, document.baseURI)})`); };
  const ro = new ResizeObserver(encaixa); ro.observe(box); const posa = (e, u) => { if (e.getAttribute('src') !== u) e.src = u; };
  const estat = (n, now) => { st = n; box.classList.toggle('ara', !!now); box.dataset.st = n; pinta(); roda(); };
  const o = { get moves() { return !!PRESA[m].film && !CALM; }, get open() { return st === 'fi'; },
    set(nm, nc) { const era = m + base(), canvi = nm !== m || nc !== c || !im1.getAttribute('src'); m = nm; c = nc; if (!canvi) return; if (era === m + base() && im1.getAttribute('src')) return pinta(); const p = st, b = base(); vi.pause(); posa(im1, arxiu(m, b, '-1.webp')); if (PRESA[m].film) { posa(im0, arxiu(m, b, '-0.webp')); posa(vi, arxiu(m, b, '.mp4')); } else { im0.removeAttribute('src'); vi.removeAttribute('src'); } encaixa(); if (p === 'pl' || !PRESA[m].film) estat('fi', true); else pinta(); },
    text(s, lang, kind) { say.textContent = face.text(s, lang, kind); escriu(s); },
    closed() { if (!o.moves) return o.done(); vi.preload = 'auto'; vi.pause(); try { vi.currentTime = 0; } catch {} estat('0', true); },
    play(wait = 0, f) { cb = f; if (!o.moves) { o.done(); return f?.(); } if (st !== '0') o.closed(); const jo = st; clearTimeout(o.t); o.t = setTimeout(() => { if (!viu || st !== '0') return; estat('pl'); vi.play().catch(() => st === 'pl' && acaba()); }, wait); },
    done() { clearTimeout(o.t); vi.pause(); estat('fi', true); }, destroy() { viu = false; clearTimeout(o.t); cancelAnimationFrame(raf); ro.disconnect(); vi.pause(); vi.removeAttribute('src'); vi.load(); } };
  const acaba = () => { if (st !== 'pl') return; estat('fi'); cb?.(); cb = null; }; vi.onended = acaba; vi.onerror = () => { if (st === 'pl') acaba(); };
  return o;
}

// Un fitxer de calendari normal, fet al mateix mòbil
async function calendari(s, kind) { const x = t => String(t || '').replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n'), d = s.day.replace(/-/g, ''), h = kind === 'inv' && s.hour, t = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Brindelia//CA', 'BEGIN:VEVENT', `UID:${d}-${encodeURIComponent(s.n1 + s.n2)}@sobre`, `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, '')}`, h ? `DTSTART:${d}T${s.hour.replace(':', '')}00` : `DTSTART;VALUE=DATE:${d}`, `SUMMARY:${x(els(s, '+'))}`, ...(kind === 'inv' ? [`LOCATION:${x([s.where, s.addr].filter(Boolean).join(', '))}`] : []), 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n'), b = new Blob([t], { type: 'text/calendar' }); try { const q = window.claude?.use ? await claude.use('downloads') : null; if (q) return await q.save({ filename: 'invitacio.ics', data: b }); } catch { return; } const a = el('a'); a.href = URL.createObjectURL(b); a.download = 'invitacio.ics'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); }
const phoneIntl = p => { let d = (p || '').replace(/[^\d+]/g, ''); if (d.startsWith('+')) d = d.slice(1); else if (d.startsWith('00')) d = d.slice(2); else if (d.length === 9) d = '34' + d; return /^\d{10,15}$/.test(d) ? d : ''; };

// Invitació completa dins de `root`. s = dades, photos = [dataURL]
function Invite(root) {
  root.classList.add('inv');
  const st = el('div', 'st'), hit = el('button', 'hit'), hint = el('span'), lg = el('div', 'lg'), body = el('div');
  hit.type = 'button'; hit.append(hint); root.append(st, body); let mic = null; const stage = (UN ? Escena : Stage)(st); st.append(hit, lg);
  // Un cop oberta, un botó diu que a sota n'hi ha més
  const mes = el('button', 'mes2'); mes.type = 'button'; mes.hidden = true; if (root.id === 'full') st.append(mes); mes.onclick = () => body.firstElementChild?.scrollIntoView({ behavior: CALM ? 'auto' : 'smooth' });
  let s, kind, photos = [], lang = 'ca', tick, rs = { yes: true, q: 2, name: '' };
  const o = { stage,
    render(state, k = 'inv', ph = []) {
      s = state; kind = k; photos = ph; if (stage.fotos) { stage.fotos.length = 0; stage.fotos.push(...ph); } stage.set(s.m, s.c); const ls = s.m === 'cofre' ? s.langs : [s.langs[0]]; if (!ls.includes(lang)) lang = ls[0];
      const L = TXT[lang], cl = s.m === 'targeta' ? COL.olivera[1] : hexDe(s.c); root.lang = lang; mes.textContent = L.mes; if (!UN) root.dataset.d = disseny(s.l); root.style.setProperty('--accent', fosc(cl)); root.style.setProperty('--rosa', `color-mix(in srgb,${cl} 34%,#fff)`); root.style.setProperty('--mira', `color-mix(in srgb,${cl} 20%,#fff)`); stage.text(s, lang, kind);
      if (mic) mic.textContent = BUFA[lang][0]; { const h = s.m === 'cofre' ? L.box : L.seal, per = (s.per || '').trim(); hint.textContent = per ? `${per}, ${h[0].toLowerCase()}${h.slice(1)}` : h; if (per && !rs.name) rs.name = per; }
      lg.replaceChildren(...(ls.length > 1 ? ls.map(x => { const b = el('button', '', x.toUpperCase()); b.type = 'button'; b.ariaPressed = x === lang; b.ariaLabel = LANGS[x]; b.onclick = () => { lang = x; o.render(s, kind, photos); }; return b; }) : [])); lg.hidden = ls.length < 2;
      clearInterval(tick); body.replaceChildren(); const sec = (cls, title) => { const e = el('section', cls); if (title) e.append(el('h4', '', title)); body.append(e); return e; };
      const paid = s.m !== 'targeta', full = s.m === 'cofre';
      if (kind !== 'thx' && paid && parseDay(s.day)) {
        const e = sec('cd1', L.left), g = el('div', 'cn'), n = ['d', 'h', 'm'].map(u => { const d = el('div'), b = el('b'); d.append(b, el('span', '', L[u])); g.append(d); return b; }); e.append(g);
        const [hh, mm] = (s.hour || '12:00').split(':').map(Number), T = parseDay(s.day); T.setHours(hh, mm);
        const up = () => { const x = Math.max(0, T - Date.now()) / 6e4; n[0].textContent = Math.floor(x / 1440); n[1].textContent = Math.floor(x / 60) % 24; n[2].textContent = Math.floor(x) % 60; }; up(); tick = setInterval(up, 2e4); const b = el('button', 'b', L.cal); b.type = 'button'; b.onclick = () => calendari(s, kind); e.append(b);
      }
      if (kind === 'thx' && photos.length) { const e = sec('ph'), g = el('div', 'fo'); const i = el('img'); i.src = photos[0]; i.alt = ''; g.append(i); e.append(g); }
      if (kind === 'inv') {
        const q = [s.where, s.addr].filter(Boolean).join(', ');
        if (q) { const e = sec('mp', L.where); e.append(el('p', '', s.where)); if (s.addr) e.append(el('p', '', s.addr)); const b = el('a', 'b', L.map); b.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.addr || s.where); b.target = '_blank'; b.rel = 'noopener'; e.append(b); }
        const pr = s.prog.split('\n').map(x => x.trim()).filter(Boolean);
        if (full && pr.length) { const e = sec('pr', L.prog), g = el('div', 'pg'); for (const l of pr) { const m = l.match(/^(\d{1,2}[:.]\d{2})\s*(.*)$/), d = el('div'); d.append(el('b', '', m ? m[1] : ''), el('span', '', m ? m[2] : l)); g.append(d); } e.append(g); }
        const info = [['dress', 1], ['bus', 2], ['sleep', 3], ['gift', 4]].filter(([f]) => (s[f] || '').trim());
        if (paid && info.length) { const e = sec('if', L.info[0]); for (const [f, n] of info) { e.append(el('h5', '', L.info[n]), el('p', '', s[f])); const num = f === 'gift' && /\b[A-Z]{2}\d{2}(?: ?\d{4}){5}\b|(?:\+34 ?)?\b[67]\d{2} ?\d{3} ?\d{3}\b/.exec(s[f]); if (num) { const b = el('button', 'b cp', `${L.cp} ${num[0]}`); b.type = 'button'; b.onclick = async () => { try { await navigator.clipboard.writeText(num[0].replace(/ /g, '')); b.textContent = L.ok; } catch { b.textContent = num[0]; } }; e.append(b); } } }
        if (full && photos.length) { const e = sec('ph', L.pics), g = el('div', 'fo'); for (const p of photos) { const i = el('img'); i.src = p; i.alt = ''; g.append(i); } e.append(g); }
        if (paid) rsvp(sec('rs', L.rsvp), L);
      }
      if (!paid || (s.marca ?? CONFIG.gratis.actiu)) { const b = el('div', 'by'); const a = el('a', '', 'Hecha con Brindelia'); a.href = Enllac.arrel + '?de=peu'; a.target = '_blank'; a.rel = 'noopener'; b.append(a); body.append(b); }
      root.classList.toggle('free', !paid);
    },
    closed() { stage.closed(); hit.hidden = !stage.moves; mes.hidden = stage.moves; if (mic) mic.hidden = hit.hidden; },
    open(wait = 0) { hit.hidden = true; if (mic) mic.hidden = true; calla(); stage.play(wait, () => setTimeout(() => mes.hidden = false, 1900)); },
    done() { hit.hidden = true; if (mic) mic.hidden = true; calla(); mes.hidden = false; stage.done(); },
    destroy() { calla(); clearInterval(tick); stage.destroy(); root.replaceChildren(); } };
  hit.onclick = () => o.open();
  // Als altres mons també s'hi pot passar el dit: estripar, estirar o apagar espelmes
  if (UN) { let d = null; hit.style.touchAction = 'pan-y'; hit.onpointerdown = e => { d = [e.clientX, e.clientY, 0]; try { hit.setPointerCapture(e.pointerId); } catch {} }; hit.onpointermove = e => { if (!d && FESTA !== 'aniversari') return; const r = hit.getBoundingClientRect(), a = d || [e.clientX, e.clientY, 0], dx = (e.clientX - a[0]) / r.width; if (d) d = [e.clientX, e.clientY, d[2] + Math.abs(dx)]; if (d && stage.arrossega((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, dx)) { d = null; o.open(); } }; hit.onpointerup = hit.onpointercancel = () => { const m = d?.[2]; d = null; if (m > .04) { hit.onclick = null; setTimeout(() => hit.onclick = () => o.open(), 60); } }; }
  // Bufar de debò: el micròfon només mesura la força del buf. No es grava ni s'envia res.
  let so = null; function calla() { so?.getTracks().forEach(t => t.stop()); so?.ctx?.close(); so = null; }
  if (FESTA === 'aniversari' && navigator.mediaDevices?.getUserMedia && !CALM) { mic = el('button', 'mic', ''); mic.type = 'button'; mic.hidden = hit.hidden; st.append(mic); mic.onclick = async () => { const L = BUFA[lang]; try { so = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); const x = so.ctx = new AudioContext(), a = x.createAnalyser(), B = new Float32Array(1024), S = so; a.fftSize = 1024; x.createMediaStreamSource(S).connect(a); mic.textContent = L[1]; const mira = () => { if (so !== S) return; a.getFloatTimeDomainData(B); const v = Math.sqrt(B.reduce((q, y) => q + y * y, 0) / B.length); if (v > .09 && stage.bufa(Math.min(.09, v * .16))) return o.open(); requestAnimationFrame(mira); }; mira(); } catch { mic.textContent = L[2]; } }; }
  function rsvp(e, L) {
    const yn = el('div', 'yn'), y = el('button', '', L.yes), n = el('button', '', L.no), qt = el('div', 'qt'), less = el('button', '', '−'), more = el('button', '', '+'), q = el('span'), name = el('input'), send = el('a', 'b', L.send), note = el('p', 'nt');
    for (const b of [y, n, less, more]) b.type = 'button'; less.ariaLabel = '−1'; more.ariaLabel = '+1'; name.placeholder = name.ariaLabel = L.name; name.maxLength = 40; name.value = rs.name; note.setAttribute('role', 'status');
    qt.append(less, q, more); yn.append(y, n); e.append(yn, qt, name, send, note); const num = phoneIntl(s.phone); send.target = '_blank'; send.rel = 'noopener'; send.href = '#crea';
    const up = () => { y.ariaPressed = rs.yes; n.ariaPressed = !rs.yes; qt.hidden = !rs.yes; q.textContent = `${L.how} ${rs.q}`; const w = rs.name.trim() || '…', t = rs.yes ? rs.q > 1 ? L.msgY(w, rs.q) : L.msgY1(w) : L.msgN(w); o.msg = t; if (num) send.href = `https://wa.me/${num}?text=${encodeURIComponent(t)}`; note.textContent = ''; };
    y.onclick = () => { rs.yes = true; up(); }; n.onclick = () => { rs.yes = false; up(); }; less.onclick = () => { rs.q = Math.max(1, rs.q - 1); up(); }; more.onclick = () => { rs.q = Math.min(12, rs.q + 1); up(); }; name.oninput = () => { rs.name = name.value; up(); };
    send.onclick = ev => { if (!rs.name.trim()) { ev.preventDefault(); note.textContent = L.name + '.'; name.focus(); } else if (!num) { ev.preventDefault(); note.textContent = `«${o.msg}» ${L.wait}`; } }; up();
  }
  return o;
}
