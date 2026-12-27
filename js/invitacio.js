// La invitació que veu el convidat: escena que s'obre i, a sota, els detalls.
// No desa ni envia res: la confirmació obre el WhatsApp de la parella.
const LANGS = { ca: 'Català', es: 'Castellà', en: 'Anglès', fr: 'Francès' };
const TXT = {
  ca: { info: ['Bo de saber', 'Com vestir‑se', 'Com arribar-hi', 'On dormir', 'Regal'], inv: 'Ens casem i volem que hi siguis', at: 'a les', save: 'Reserva la data', saveEnd: 'Aviat et direm l\'hora i el lloc', thx: 'Gràcies per ser-hi', thxEnd: 'Ens ho vam passar molt bé amb vosaltres', seal: 'Toca el segell', box: 'Toca la capsa', left: 'Compte enrere', d: 'dies', h: 'hores', m: 'minuts', where: 'On és', map: 'Obre el mapa', prog: 'El dia', pics: 'Nosaltres', rsvp: 'Hi seràs?', yes: 'Hi seré', no: 'No puc', how: 'Quants sou?', name: 'El teu nom', send: 'Respon per WhatsApp', wait: 'Aquí s\'obriria el WhatsApp de la parella.', msgY: (n, q) => `Hola! Soc ${n}. Hi serem: som ${q}.`, msgY1: n => `Hola! Soc ${n}. Hi seré!`, msgN: n => `Hola! Soc ${n}. No podré venir, però us envio una abraçada.` },
  es: { info: ['Bueno es saberlo', 'Cómo vestirse', 'Cómo llegar', 'Dónde dormir', 'Regalo'], inv: 'Nos casamos y queremos que estés', at: 'a las', save: 'Reserva la fecha', saveEnd: 'Pronto te diremos la hora y el lugar', thx: 'Gracias por venir', thxEnd: 'Lo pasamos muy bien con vosotros', seal: 'Toca el sello', box: 'Toca la caja', left: 'Cuenta atrás', d: 'días', h: 'horas', m: 'minutos', where: 'Dónde es', map: 'Abre el mapa', prog: 'El día', pics: 'Nosotros', rsvp: '¿Vendrás?', yes: 'Allí estaré', no: 'No puedo', how: '¿Cuántos sois?', name: 'Tu nombre', send: 'Responde por WhatsApp', wait: 'Aquí se abriría el WhatsApp de la pareja.', msgY: (n, q) => `¡Hola! Soy ${n}. Iremos: somos ${q}.`, msgY1: n => `¡Hola! Soy ${n}. ¡Allí estaré!`, msgN: n => `¡Hola! Soy ${n}. No podré ir, pero os mando un abrazo.` },
  en: { info: ['Good to know', 'What to wear', 'Getting there', 'Where to stay', 'Gift'], inv: 'We are getting married and want you there', at: 'at', save: 'Save the date', saveEnd: 'Time and place to follow soon', thx: 'Thank you for coming', thxEnd: 'We had a wonderful time with you', seal: 'Tap the seal', box: 'Tap the box', left: 'Countdown', d: 'days', h: 'hours', m: 'minutes', where: 'Where', map: 'Open the map', prog: 'The day', pics: 'Us', rsvp: 'Will you be there?', yes: 'I\'ll be there', no: 'I can\'t', how: 'How many of you?', name: 'Your name', send: 'Reply on WhatsApp', wait: 'This would open the couple\'s WhatsApp.', msgY: (n, q) => `Hi! It's ${n}. We'll be there: ${q} of us.`, msgY1: n => `Hi! It's ${n}. I'll be there!`, msgN: n => `Hi! It's ${n}. I can't make it, but I'm sending a hug.` },
  fr: { info: ['Bon à savoir', 'Tenue', 'Comment venir', 'Où dormir', 'Cadeau'], inv: 'Nous nous marions et vous attendons', at: 'à', save: 'Réservez la date', saveEnd: 'L\'heure et le lieu suivront bientôt', thx: 'Merci d\'être venus', thxEnd: 'Nous avons passé un très beau moment avec vous', seal: 'Touchez le sceau', box: 'Touchez la boîte', left: 'Compte à rebours', d: 'jours', h: 'heures', m: 'minutes', where: 'Le lieu', map: 'Ouvrir le plan', prog: 'La journée', pics: 'Nous', rsvp: 'Serez-vous là ?', yes: 'Je serai là', no: 'Je ne peux pas', how: 'Combien serez-vous ?', name: 'Votre nom', send: 'Répondre sur WhatsApp', wait: 'Ici s\'ouvrirait le WhatsApp du couple.', msgY: (n, q) => `Bonjour ! C'est ${n}. Nous serons là : ${q} personnes.`, msgY1: n => `Bonjour ! C'est ${n}. Je serai là !`, msgN: n => `Bonjour ! C'est ${n}. Je ne pourrai pas venir, mais je vous embrasse.` },
};
const CALM = matchMedia('(prefers-reduced-motion:reduce)').matches;
const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const parseDay = d => { const [y, m, x] = (d || '').split('-').map(Number); return y ? new Date(y, m - 1, x) : null; };
const longDate = (d, lang) => { const x = parseDay(d); return x ? new Intl.DateTimeFormat(lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(x) : ''; };

// Cara de la targeta: text de debò, que es pot canviar.
function Face() {
  const cd = el('div', 'cd'), inn = el('div'), top = el('p'), nm = el('div', 'nm'), a = el('span'), z = el('span'), dt = el('div', 'dt'), end = el('p');
  nm.append(a, el('i', '', '&'), z); inn.append(top, nm, dt, end); cd.append(inn);
  return { cd, text(s, lang, kind = 'inv') {
    const L = TXT[lang]; a.textContent = s.n1 || '·'; z.textContent = s.n2 || '·'; cd.classList.toggle('box', s.m === 'cofre');
    cd.style.setProperty('--n', Math.min(s.m === 'cofre' ? 15 : 16.5, 118 / Math.max(s.n1.length, s.n2.length, 1)) + 'cqw');
    top.textContent = kind === 'save' ? L.save : kind === 'thx' ? L.thx : L.inv;
    dt.textContent = longDate(s.day, lang) + (kind === 'inv' && s.hour ? `\n${L.at} ${s.hour}` : '');
    end.textContent = kind === 'save' ? L.saveEnd : kind === 'thx' ? L.thxEnd : s.where; } };
}
// Text de la targeta per a l'escena 3D (js/escena.js el dibuixa sobre el paper).
const words = (s, lang, kind = 'inv') => { const L = TXT[lang]; return { l: s.l || 'anglesa', a: s.n1 || '·', b: s.n2 || '·', top: kind === 'save' ? L.save : kind === 'thx' ? L.thx : L.inv, date: longDate(s.day, lang) + (kind === 'inv' && s.hour ? `\n${L.at} ${s.hour}` : ''), end: kind === 'save' ? L.saveEnd : kind === 'thx' ? L.thxEnd : s.where }; };

// Escena d'una invitació: 3D en directe. Si el mòbil no en pot fer, targeta plana amb el mateix text.
function Stage(box) {
  const say = el('p', 'sr'); box.append(say); let v = Escena.ok ? Escena(box, { wind: true }) : null, model = 'sobre', flat;
  if (!v) { flat = Face(); const i = el('img', 'flat'); i.src = 'img/buit.webp'; i.alt = ''; Object.assign(flat.cd.style, { left: '12%', top: '27%', width: '76%', height: '48%', opacity: 1 }); box.append(i, flat.cd); }
  return { get moves() { return !!v && model !== 'targeta'; }, view: v,
    set(m, c) { const now = m !== model; model = m; v?.set(m, c, now); },
    text(s, lang, kind) { const w = words(s, lang, kind); say.textContent = `${w.top}. ${w.a} & ${w.b}. ${w.date}. ${w.end}`; v ? v.text(w) : flat.text(s, lang, kind); },
    closed() { v?.hold(model === 'targeta' ? 1 : 0); }, play(wait, cb) { v ? v.play(wait, cb) : cb?.(); }, done() { v?.to(1); }, destroy() { v?.destroy(); v = null; } };
}

const phoneIntl = p => { let d = (p || '').replace(/[^\d+]/g, ''); if (d.startsWith('+')) d = d.slice(1); else if (d.startsWith('00')) d = d.slice(2); else if (d.length === 9) d = '34' + d; return /^\d{10,15}$/.test(d) ? d : ''; };

// Invitació completa dins de `root`. s = dades, photos = [dataURL]
function Invite(root, still) {
  root.classList.add('inv');
  const st = el('div', 'st'), hit = el('button', 'hit'), hint = el('span'), lg = el('div', 'lg'), body = el('div');
  hit.type = 'button'; hit.append(hint); root.append(st, body); const stage = still ? { set() {}, text() {}, closed() {}, play() {}, done() {}, destroy() {} } : Stage(st); if (still) { const i = el('img', 'flat'); i.src = still; i.alt = ''; st.append(i); hit.hidden = true; } st.append(hit, lg);
  let s, kind, photos = [], lang = 'ca', tick, rs = { yes: true, q: 2, name: '' };
  const o = { stage,
    render(state, k = 'inv', ph = []) {
      s = state; kind = k; photos = ph; stage.set(s.m, s.c); const ls = s.m === 'cofre' ? s.langs : [s.langs[0]]; if (!ls.includes(lang)) lang = ls[0];
      const L = TXT[lang]; root.lang = lang; stage.text(s, lang, kind);
      hint.textContent = s.m === 'cofre' ? L.box : L.seal;
      lg.replaceChildren(...(ls.length > 1 ? ls.map(x => { const b = el('button', '', x.toUpperCase()); b.type = 'button'; b.ariaPressed = x === lang; b.ariaLabel = LANGS[x]; b.onclick = () => { lang = x; o.render(s, kind, photos); }; return b; }) : [])); lg.hidden = ls.length < 2;
      clearInterval(tick); body.replaceChildren(); const sec = (cls, title) => { const e = el('section', cls); if (title) e.append(el('h4', '', title)); body.append(e); return e; };
      const paid = s.m !== 'targeta', full = s.m === 'cofre';
      if (kind !== 'thx' && paid && parseDay(s.day)) {
        const e = sec('cd1', L.left), g = el('div', 'cn'), n = ['d', 'h', 'm'].map(u => { const d = el('div'), b = el('b'); d.append(b, el('span', '', L[u])); g.append(d); return b; }); e.append(g);
        const [hh, mm] = (s.hour || '12:00').split(':').map(Number), T = parseDay(s.day); T.setHours(hh, mm);
        const up = () => { const x = Math.max(0, T - Date.now()) / 6e4; n[0].textContent = Math.floor(x / 1440); n[1].textContent = Math.floor(x / 60) % 24; n[2].textContent = Math.floor(x) % 60; }; up(); tick = setInterval(up, 2e4);
      }
      if (kind === 'thx' && photos.length) { const e = sec('ph'), g = el('div', 'fo'); const i = el('img'); i.src = photos[0]; i.alt = ''; g.append(i); e.append(g); }
      if (kind === 'inv') {
        const q = [s.where, s.addr].filter(Boolean).join(', ');
        if (q) { const e = sec('mp', L.where); e.append(el('p', '', s.where)); if (s.addr) e.append(el('p', '', s.addr)); const b = el('a', 'b', L.map); b.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.addr || s.where); b.target = '_blank'; b.rel = 'noopener'; e.append(b); }
        const pr = s.prog.split('\n').map(x => x.trim()).filter(Boolean);
        if (full && pr.length) { const e = sec('pr', L.prog), g = el('div', 'pg'); for (const l of pr) { const m = l.match(/^(\d{1,2}[:.]\d{2})\s*(.*)$/), d = el('div'); d.append(el('b', '', m ? m[1] : ''), el('span', '', m ? m[2] : l)); g.append(d); } e.append(g); }
        const info = [['dress', 1], ['bus', 2], ['sleep', 3], ['gift', 4]].filter(([f]) => (s[f] || '').trim());
        if (paid && info.length) { const e = sec('if', L.info[0]); for (const [f, n] of info) e.append(el('h5', '', L.info[n]), el('p', '', s[f])); }
        if (full && photos.length) { const e = sec('ph', L.pics), g = el('div', 'fo'); for (const p of photos) { const i = el('img'); i.src = p; i.alt = ''; g.append(i); } e.append(g); }
        if (paid) rsvp(sec('rs', L.rsvp), L);
      }
      if (!paid) { const b = el('div', 'by'); b.append('Feta amb ', el('b', '', 'Sobre')); body.append(b); }
      root.classList.toggle('free', !paid);
    },
    closed() { stage.closed(); hit.hidden = !stage.moves; },
    open(wait = 0) { hit.hidden = true; stage.play(wait); },
    done() { hit.hidden = true; stage.done(); },
    destroy() { clearInterval(tick); stage.destroy(); root.replaceChildren(); } };
  hit.onclick = () => o.open();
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
