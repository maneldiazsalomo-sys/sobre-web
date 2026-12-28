{
const $ = i => document.getElementById(i), $$ = (q, r = document) => [...r.querySelectorAll(q)], eur = n => n ? `${n} €` : 'Gratis';
const M = {
  targeta: { n: 'Targeta', p: 0, v: 'La llegeixen.', t: ['Els noms, el dia, el lloc i el mapa', 'Porta «Feta amb Brindelia» al peu'] },
  sobre: { n: 'Sobre', p: 20, v: 'L\'obren.', t: ['El sobre s\'obre, del color que vulgueu', 'Amb la vostra frase i la vostra firma', 'Us contesten per WhatsApp'] },
  cofre: { n: 'Cofre', p: 50, v: 'La tornen a obrir.', t: [UN ? 'Una capsa de tela que s\'obre' : 'La capsa amb els anells', 'Tres idiomes, el programa i les fotos', 'Tot el que porta Sobre, i els extres'] } };
if (NOMS) for (const k in M) Object.assign(M[k], NOMS[k]);
const X = { xs: ['Reserva la data', 'Un avís per enviar mesos abans', 5], xk: ['Kit per imprimir', 'Menú, taules, llista de llocs i gràcies, en PDF', 15], xt: ['Gràcies', 'El mateix vídeo, l\'endemà, amb la vostra foto', 5] };
const LL = { anglesa: 'Cal·ligrafia', classica: 'Impremta', cartell: 'Cartell', ma: 'A mà', maquina: 'Màquina', retro: 'Setantes', fina: 'Fina', cinema: 'Cinema' }, ENLL = ['i', '&', '+', '♥'];
const TINTES = { '#23260f': 'Negra', '#1d2a55': 'Blava', '#6d1f33': 'Vi', '#1f5140': 'Verda', '#b03a22': 'Teula', '#7a4a86': 'Lila' };
const FIRMA = 'M58 128C70 74 96 40 104 58C112 78 78 150 66 158C96 150 118 128 132 112C124 134 128 146 142 138C156 130 162 112 164 108C160 130 164 144 178 136C188 130 194 118 198 110M236 122C254 100 270 104 262 122C252 144 232 146 240 126M330 156C338 116 352 66 366 58C392 46 404 78 380 98C366 110 352 108 346 104M400 124C410 106 428 104 426 118C422 138 402 146 400 128M428 112C424 130 430 142 444 132C454 124 460 112 462 108C458 126 462 142 476 134C500 120 520 118 548 126';
const s0 = { m: 'sobre', c: 'olivera', l: 'anglesa', i: 'i', t: '#23260f', d: 'llarga', n1: 'Laia', n2: 'Pau', say: '', sig: '', day: '2027-06-19', hour: '18:00', where: 'Una masia entre oliveres, Priorat', addr: '', phone: '', langs: ['ca'], prog: '18:00 Cerimònia sota l\'olivera\n19:00 Aperitiu\n21:00 Sopar\n23:30 Ball', dress: 'Còmodes i amb sabates per a l\'herba.', bus: 'Autobús des del poble a les 17:15. Torna a la 1 i a les 3.', sleep: 'Al poble hi ha dues cases rurals.', gift: 'Que vingueu ja és el regal.', xs: false, xk: false, xt: false, ...DADES };
let s = structuredClone(s0), photos = [], view = 'inv', kit = null;
const KEY = 'sobre-esborrany-7' + (UN ? '-' + FESTA : ''), keep = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} };
const clean = d => { const o = structuredClone(s0); if (d && typeof d === 'object') for (const k in o) if (typeof d[k] === typeof o[k] && !(k === 'langs' && !(Array.isArray(d.langs) && d.langs.length && d.langs.every(l => LANGS[l])))) o[k] = d[k]; if (!M[o.m]) o.m = 'sobre'; if (!COL[o.c] && !esHex(o.c)) o.c = s0.c; if (UN && !/^\d{0,3}$/.test(o.any || '')) o.any = ''; if (!esHex(o.t)) o.t = s0.t; if (!ENLL.includes(o.i)) o.i = 'i'; if (o.d !== 'xifres') o.d = 'llarga'; if (!LL[o.l]) o.l = 'anglesa'; if (!/^[MLQC\d .\-]*$/.test(o.sig)) o.sig = ''; return o; };
const own = d => ({ ...d, n1: s.n1.trim() || s0.n1, n2: s.n2.trim() || s0.n2, ...(FESTA === 'aniversari' ? { any: s.any } : {}), l: s.l, i: s.i, t: s.t, d: s.d, day: s.day || s0.day }), mostra = m => ({ ...own(s0), m, c: s.c, say: s.say, ...(UN && (!s.n1.trim() || s.n1.trim() === s0.n1) ? { foto: MOSTRA } : {}), sig: s.sig || (/^laia$/i.test(own(s0).n1) && /^pau$/i.test(own(s0).n2) ? FIRMA : '') }), listen = [];
const slug = () => { const o = own(s0); return els(o, '-i-').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
const near = (e, m, f) => { const io = new IntersectionObserver(x => { if (x.some(y => y.isIntersecting)) { io.disconnect(); f(); } }, { rootMargin: m }); io.observe(e); };
const swap = (e, t) => { const a = e.firstElementChild; if (a.textContent === t) return; const n = el('span', '', t); if (CALM) return e.replaceChildren(n); e.append(n); while (e.children.length > 2) e.firstElementChild.remove(); n.animate([{ opacity: 0, translate: '0 .28em', filter: 'blur(4px)' }, { opacity: 1, translate: 0, filter: 'none' }], { duration: 420, easing: 'cubic-bezier(.23,1,.32,1)' }); const x = e.firstElementChild; x.classList.add('fora'); x.animate([{ opacity: 1 }, { opacity: 0, translate: '0 -.2em' }], { duration: 180, easing: 'ease-out', fill: 'forwards' }).onfinish = () => x.remove(); };

/* els vídeos només corren quan es veuen */
{ const io = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: i }) => { if (i && !CALM) { if (!v.src) v.src = `${CAMI}v/${v.dataset.v}.mp4`; if (!v.dataset.stop) v.play().catch(() => {}); } else v.pause(); }), { rootMargin: '120px' }); $$('video.vi').forEach(v => { v.muted = true; if (CALM) { v.autoplay = false; v.pause(); } io.observe(v); });
  const b = $('pau'), v = $('pv'); if (b) { const up = () => { b.classList.toggle('on', v.paused); b.ariaLabel = v.paused ? 'Engega el vídeo' : 'Atura el vídeo'; }; b.onclick = () => { if (v.paused) { delete v.dataset.stop; v.play(); } else { v.dataset.stop = 1; v.pause(); } }; v.onplay = v.onpause = up; up(); } }

/* portada: qui la rep va canviant amb el vídeo, i el missatge ja porta els vostres noms */
if (!UN) { const v = $('pv'), T = [[0, 'La vostra àvia,'], [4, 'Els vostres pares,'], [7.9, 'La vostra millor amiga,'], [11.9, 'La colla, al bus,']]; let k = 0;
  const tic = () => { let i = 0; T.forEach((t, j) => { if (v.currentTime >= t[0] - .04) i = j; }); if (i !== k) { k = i; swap($('hq'), T[i][1]); } };
  const r = () => { tic(); v.requestVideoFrameCallback ? v.requestVideoFrameCallback(r) : 0; }; v.requestVideoFrameCallback ? v.requestVideoFrameCallback(r) : v.ontimeupdate = tic; }
const CAMPS = [['h1a', 'n1'], ['h1b', 'n2'], ['h1c', 'any']].filter(([i]) => $(i));
function noms() { const o = own(s0), nn = els(o); for (const [i, k] of [...CAMPS, ['n1', 'n1'], ['n2', 'n2'], ['any', 'any']]) if ($(i) && $(i).value !== s[k]) $(i).value = s[k]; $$('[data-nn]').forEach(e => e.textContent = nn); $$('[data-sl]').forEach(e => e.textContent = 'brindelia.example/' + slug());
  for (const [i] of CAMPS) if (i !== 'h1c') $(i).style.width = Math.max(3, ($(i).value || 'Nom').length + .6) * .6 + 'em'; $('cta').textContent = !UN && document.body.classList.contains('tocat') && nn.length < 20 ? `La ${/^[aeiouàèéíòóúh]/i.test(nn) && UN ? 'd\'' : 'de '}${nn}` : 'Fes la teva'; listen.forEach(f => f()); requestAnimationFrame(() => pas()); }
for (const [i, k] of CAMPS) { $(i).oninput = e => { document.body.classList.add('tocat'); s[k] = e.target.value; sync(); draw(); inv.done(); noms(); }; $(i).onfocus = e => e.target.select(); $(i).onkeydown = e => { if (e.key === 'Enter' && i === 'h1a' && $('h1b')) { e.preventDefault(); $('h1b').focus(); } }; }
$('hf').onsubmit = e => { e.preventDefault(); document.activeElement.blur(); guest('inv', mostra('sobre'), []); };

/* barra: la marca segueix el ratolí */
let pas = () => {};
{ const ls = $$('#ls a'); let ara = '', ob = '';
  pas = () => { const l = ls.find(x => x.dataset.p === (ob || ara)) || ls[0].parentNode.querySelector('[aria-current]'), p = $('pas'); if (!l || !l.offsetWidth) return p.style.opacity = 0; Object.assign(p.style, { opacity: 1, width: l.offsetWidth + 'px', transform: `translateX(${l.offsetLeft}px)` }); };
  ls.forEach(l => { l.onpointerenter = e => { if (e.pointerType === 'mouse') { ob = l.dataset.p; pas(); } }; }); $('ls').onpointerleave = () => { ob = ''; pas(); };
  const on = () => { const y = innerHeight * .4; let k = ''; for (const l of ls) { const r = $(l.dataset.p)?.getBoundingClientRect(); if (r && r.top < y && r.bottom > y) k = l.dataset.p; } $('nav').classList.toggle('ple', scrollY > innerHeight * .7); if (k !== ara) { ara = k; ls.forEach(l => $(l.dataset.p) && l.toggleAttribute('aria-current', l.dataset.p === k)); pas(); } };
  addEventListener('scroll', on, { passive: true }); addEventListener('resize', () => { on(); pas(); }); document.fonts.ready.then(() => { on(); pas(); });
  $('mn').onclick = () => open($('menu')); $('menu').onclick = e => { if (e.target.closest('a')) $('menu').close(); }; }

/* una peça filmada: toca-la i s'obre */
const punt = (k, n, h, c) => `<button type="button" data-c="${k}" aria-pressed="${k === c}" aria-label="${n}" title="${n}" style="--c:${h}"></button>`, sws = c => FILS ? Object.entries(FILS).map(([k, n]) => punt(k, n, k, c)).join('') : Object.entries(COL).map(([k, v]) => punt(k, v[0], v[1], c)).join('') + (Tint.va ? Object.entries(MESCOL).filter(([k]) => ['#eb9fb4', '#25335f'].includes(k)).map(([k, n]) => punt(k, n, k, c)).join('') : '');
function Peca(box, m, txt) { box.classList.add('peca'); box.dataset.nav = 1; const st = (UN ? Escena : Stage)(box), b = el('button', 'toc'); b.type = 'button'; b.innerHTML = '<span></span>'; box.append(b); let cur = m;
  const lab = t => { b.firstChild.textContent = t; }, p = { get m() { return cur; }, tenyeix(c) { st.set(cur, c); }, up() { const d = { ...mostra(cur), per: box.id === 'gran' ? $('operi')?.value || '' : '' }; if (UN) { d.m = cur; if (!s.n1.trim() || s.n1.trim() === s0.n1) d.foto = MOSTRA; if (st.fotos) { st.fotos.length = 0; st.fotos.push(...photos); } } st.set(cur, s.c); st.text(d, 'ca'); b.hidden = cur === 'targeta' || CALM; }, posa(n, play) { const nou = n !== cur; cur = n; p.up(); if (nou || play) play ? p.obre(250) : p.tanca(); }, tanca() { st.closed(); lab(st.moves ? txt() : ''); b.classList.remove('ob'); }, obre(w = 0) { st.closed(); if (!st.moves) return; b.classList.add('ob'); lab(''); st.play(w, () => lab('Torna-la a obrir')); } };
  b.onclick = () => p.obre(); listen.push(() => p.up()); st.set(m, s.c); p.up(); p.tanca(); return p; }
let gran, esc;
near($('gran'), '900px', () => { gran = Peca($('gran'), 'sobre', () => UN ? OBRE.ca : 'Toca el segell'); }); if ($('osw')) $('osw').innerHTML = sws('olivera');
const paletes = [], marca = () => { $$('.sw [data-c]').forEach(b => b.ariaPressed = b.dataset.c === s.c); paletes.forEach(p => p.mostra(s.c)); };
const color = c => { s.c = c; marca(); sync(); draw(); listen.forEach(f => f()); };
if ($('operi')) $('operi').oninput = () => { gran?.up(); if ($('gran').dataset.st !== '0') gran?.tanca(); };
if ($('osw')) $('osw').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { color(b.dataset.c); gran?.tanca(); } };
/* mentre es mou el dit només es tenyeix el que es veu; en deixar-lo, es posa a tot arreu */
let pend = 0; const prova = (peca, c, fi, acaba) => { s.c = c; if (fi) { cancelAnimationFrame(pend); pend = 0; color(c); return acaba(); } if (!pend) pend = requestAnimationFrame(() => { pend = 0; peca(s.c); }); };

/* preus: una frase per model. Tocar-la passa la seva presa */
{ $('tri').innerHTML = Object.entries(M).map(([k, m]) => `<article data-k="${k}"><h3><button type="button" aria-expanded="false" aria-controls="t-${k}"><span>${m.v}</span><em>${eur(m.p)}</em></button></h3><div class="de" id="t-${k}"><div><p class="nm2">${m.n}</p><ul>${m.t.map(x => `<li>${x}</li>`).join('')}</ul><a class="pill" href="#crea" data-tria="${k}">${m.p ? `Fes-la amb ${m.n}` : 'Fes-la gratis'}</a></div></div></article>`).join('');
  let vist = 0; const act = (k, play) => { $$('#tri article').forEach(a => { const on = a.dataset.k === k; a.classList.toggle('on', on); a.querySelector('button').ariaExpanded = on; a.querySelector('.de').inert = !on; }); esc?.posa(k, play); };
  act('sobre'); if ($('esc')) near($('esc'), '900px', () => { esc = Peca($('esc'), 'sobre', () => esc?.m === 'cofre' ? 'Aixeca la tapa' : 'Toca el segell'); });
  $('tri').onclick = e => { const b = e.target.closest('h3 button'), t = e.target.closest('[data-tria]'); if (b) { vist = 1; act(b.closest('article').dataset.k, true); } if (t) { s.m = t.dataset.tria; sync(); show(false); } };
  if ($('esc')) new IntersectionObserver((e, io) => { if (e[0].isIntersecting && !vist) { vist = 1; io.disconnect(); setTimeout(() => esc?.obre(), 500); } }, { threshold: .6 }).observe($('esc')); }

/* el que us preguntaran, i on ho diu la invitació */
{ const Q = PREGUNTES || [['A quina hora és la cerimònia?', '.pr'], ['On era, que no ho trobo?', '.mp'], ['I jo què em poso?', '.if'], ['Quant falta?', '.cd1'], ['Com us dic que vinc?', '.rs']]; let t, i = 0;
  if ($('qs')) $('qs').innerHTML = Q.map(([q], j) => `<button type="button" data-i="${j}" aria-pressed="${!j}">${q}</button>`).join('');
  if ($('din')) near($('din'), '800px', () => { const d = Invite($('din')), up = () => { d.render({ ...mostra('cofre'), langs: ['ca', 'es', 'en'], addr: UN ? '' : 'Priorat' }, 'inv', []); d.done(); }; up(); listen.push(up);
    const ves = j => { i = j; $$('#qs button').forEach((b, n) => b.ariaPressed = n === j); const e = $('din').querySelector(Q[j][1]); $$('#din section').forEach(x => x.classList.toggle('mira', x === e)); if (e) $('din').scrollTo({ top: e.offsetTop - Math.max(0, ($('din').clientHeight - e.offsetHeight) / 2), behavior: CALM ? 'auto' : 'smooth' }); };
    $('qs').onclick = e => { const b = e.target.closest('button'); if (b) { clearInterval(t); ves(+b.dataset.i); } }; $('din').addEventListener('pointerdown', () => clearInterval(t));
    new IntersectionObserver((e, io) => { if (e[0].isIntersecting) { io.disconnect(); ves(0); if (!CALM) t = setInterval(() => ves((i + 1) % Q.length), 3200); } }, { threshold: .5 }).observe($('din')); }); }

/* Fes la teva: una pregunta cada vegada */
const PASOS = [['noms', 'Noms'], ['dia', 'Dia'], ['frase', 'Frase'], ['obre', 'Com s\'obre'], ['detalls', 'Detalls'], ['fi', 'Enviar']], IDEES = DITES || ['Després d\'onze anys i un gos, ja toca', 'Hi haurà croquetes. I casament', 'Ho hem dit: sí. Ara us toca a vosaltres', 'La mare ja ho sap'];
const on = k => PASOS.findIndex(p => p[0] === k), inv = Invite($('cfg')), F = ['n1', 'n2', 'day', 'hour', 'where', 'addr', 'phone', 'prog', 'dress', 'bus', 'sleep', 'gift', 'say', ...($('any') ? ['any'] : [])]; let pasA = 0;
$('pasos').innerHTML = PASOS.map(([k, n], i) => `<li><button type="button" data-i="${i}">${n}</button></li>`).join(''); $('idees').innerHTML = IDEES.map(t => `<button type="button">${t}</button>`).join('');
$('ms').innerHTML = Object.entries(M).map(([k, m]) => `<label><input type="radio" name="m" id="m-${k}" value="${k}"><img alt=""><b>${m.n}</b><em>${eur(m.p)}</em></label>`).join('');
$('xl').innerHTML = Object.entries(X).map(([k, x]) => `<label class="tl"><input type="checkbox" id="${k}"><span>${x[0]}<small>${x[1]}</small></span><em id="p-${k}"></em></label>`).join('');
const inc = () => s.m === 'cofre', has = k => inc() || s[k], total = () => M[s.m].p + (inc() ? 0 : Object.keys(X).reduce((a, k) => a + (s[k] ? X[k][2] : 0), 0));
/* miniatura de cada model, tenyida si el color és lliure */
let mk = '', mt; const minis = () => { const k = [s.c, s.n1, s.n2, s.any, s.l, s.i, photos.length].join(); if (k === mk) return; mk = k; clearTimeout(mt); mt = setTimeout(() => $$('[name=m]').forEach(r => { r.nextElementSibling.src = inv.stage.foto({ ...own(s0), n1: s.n1, n2: s.n2, c: s.c, l: s.l }, r.value); }), 300); };
const orig = {}; function mini(i, m, u) { const c = s.c, k = u + (tenyit(m, c) && Tint.va ? c : ''); if (i.dataset.k === k) return; i.dataset.k = k; if (k === u) return i.src = u; const o = orig[u] ||= Object.assign(new Image(), { src: u }); o.decode().then(() => { if (i.dataset.k !== k) return; const t = el('canvas'); i.src = Tint.pinta(o, m, hexDe(c), t) ? t.toDataURL('image/jpeg', .85) : u; }).catch(() => { i.src = u; }); }
$('tsw').innerHTML = Object.entries(TINTES).map(([k, n]) => `<button type="button" data-t="${k}" aria-label="${n}" title="${n}" style="--c:${k}"></button>`).join('') + '<label class="mes" id="tlb"><input type="color" id="tl"><span class="sr">Una altra tinta</span></label>';
$('eis').innerHTML = ENLL.map(x => `<label><input type="radio" name="ei" value="${x}"><b>${x}</b></label>`).join(''); $('cfgsw').innerHTML = sws(s.c);
function sync() {
  $$('[name=m]').forEach(r => { r.checked = r.value === s.m; const u = arxiu(r.value, base0(r.value, s.c), '-0.webp'), i = r.nextElementSibling; if (!UN) mini(i, r.value, u); }); if (UN) minis(); F.forEach(k => { if ($(k).value !== s[k]) $(k).value = s[k]; });
  $('f').classList.toggle('free', s.m === 'targeta'); $('cc').hidden = s.m === 'targeta'; marca(); $('ccn').textContent = COLOR || (s.m === 'cofre' ? 'El color de la capsa' : 'El color del sobre'); if (document.activeElement !== $('chex')) $('chex').value = hexDe(s.c); $$('[name=ei]').forEach(r => r.checked = r.value === s.i); $$('[name=dd]').forEach(r => r.checked = r.value === s.d); $$('#tsw button').forEach(b => b.ariaPressed = b.dataset.t === s.t); if ($('tl').value !== s.t) $('tl').value = s.t; $('tlb').classList.toggle('on', !TINTES[s.t]); $('tlb').style.setProperty('--c', s.t); $('lts').innerHTML = Object.entries(LL).map(([k, n]) => `<label class="${k}"><input type="radio" name="lt" id="lt-${k}" value="${k}" ${s.l === k ? 'checked' : ''}><b></b><span>${n}</span></label>`).join(''); $$('#lts b').forEach(b => b.textContent = UN && !s.n2.trim() ? [...(s.n1.trim() || s0.n1)].slice(0, 2).join('') : `${(s.n1 || 'L')[0]} i ${(s.n2 || 'P')[0]}`.toLocaleUpperCase('ca').replace(' I ', ' i '));
  const d = parseDay(s.day), dies = d ? Math.ceil((d - Date.now()) / 864e5) : 0; $('falten').textContent = dies > 0 ? `Falten ${dies} dies. Hi sou a temps.` : 'Trieu el dia i us direm quant falta.';
  if ($('eib')) $('eib').hidden = !s.n2.trim(); $('padp').setAttribute('d', s.sig); $('padt').hidden = !!s.sig; $('padx').hidden = !s.sig;
  $('wf').hidden = s.m === 'targeta'; $('dt0').textContent = s.m === 'targeta' ? 'La Targeta porta els noms, el dia, el lloc i el mapa. Ja ho teniu tot posat.' : 'Deixeu en blanc el que no us calgui.'; $('pgl').hidden = !inc(); $('pf').hidden = UN ? s.m === 'targeta' || FESTA === 'bateig' && !inc() && !s.xt : !inc() && !s.xt; $('phn').textContent = photos.length ? `${photos.length} ${photos.length === 1 ? 'foto' : 'fotos'}` : FOTO || (inc() ? 'Fins a sis' : 'Per a les gràcies'); $('phx').hidden = !photos.length;
  const max = inc() ? 3 : 1; if (s.langs.length > max) s.langs = s.langs.slice(0, max); $('lgn').textContent = inc() ? 'En podeu triar tres.' : 'Amb Cofre, fins a tres.'; $('lgs').innerHTML = Object.entries(LANGS).map(([k, n]) => `<label><input type="${inc() ? 'checkbox' : 'radio'}" name="lang" id="lang-${k}" value="${k}" ${s.langs.includes(k) ? 'checked' : ''} ${inc() && s.langs.length >= 3 && !s.langs.includes(k) ? 'disabled' : ''}>${n}</label>`).join('');
  for (const k in X) { $(k).checked = has(k); $(k).disabled = inc(); $('p-' + k).textContent = inc() ? 'Inclòs' : `+${X[k][2]} €`; }
  const T = total(); $('tm').textContent = M[s.m].n + (s.m === 'targeta' ? '' : ', ' + nomColor(s.c)); $('tmp').textContent = eur(M[s.m].p); $('sum').textContent = T ? `Total: ${T} €` : 'Gratis'; $('sumt').textContent = T ? 'Un sol pagament, IVA inclòs. Sense subscripció.' : 'Amb «Feta amb Brindelia» al peu.'; $('barp').textContent = eur(T); $('wt').textContent = s.m !== 'targeta' && s.say.trim() || deSempre(s, s.langs[0]);
  const df = M.cofre.p - T, tip = !inc() && T >= 40; $('tip').hidden = !tip; if (tip) $('tip').innerHTML = `Per ${df} € més, Cofre ja ho porta tot. <button type="button" class="lk" id="up">Canvia a Cofre</button>`;
  $('buy').textContent = pasA < PASOS.length - 1 ? 'Següent' : T ? `Envia-la per ${T} €` : 'Crea-la gratis'; $('enr').style.visibility = pasA ? '' : 'hidden'; $('msg').textContent = ''; $$('#pasos button').forEach((b, i) => { b.toggleAttribute('aria-current', i === pasA); b.classList.toggle('fet', i < pasA); }); keep(); }
const draw = () => inv.render(s, view, photos), show = play => { draw(); $('cfg').scrollTop = 0; if (play && inv.stage.moves) { inv.closed(); inv.open(250); } else inv.done(); };
const peek = id => { const q = { prog: '.pr', phone: '.rs', addr: '.mp', ph: '.ph', dress: '.if', bus: '.if', sleep: '.if', gift: '.if' }[id], c = $('cfg'), e = q && c.querySelector(q); c.scrollTo({ top: e ? e.offsetTop - 20 : 0, behavior: CALM ? 'auto' : 'smooth' }); };
function ves(i, foc = true) { const dir = i > pasA ? 1 : -1; pasA = lim(i, 0, PASOS.length - 1); const k = PASOS[pasA][0]; $$('#f>fieldset').forEach(f => f.hidden = f.dataset.s !== k); view = 'inv'; sync(); const f = document.querySelector(`[data-s="${k}"]`); if (foc && !CALM) f.animate([{ opacity: 0, transform: `translateX(${dir * 28}px)` }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.23,1,.32,1)' });
  if (foc) { const p = $('pasos'), b = p.children[pasA]; p.scrollTo({ left: b.offsetLeft - 20, behavior: CALM ? 'auto' : 'smooth' }); const y = $('f').getBoundingClientRect().top, sup = innerWidth > 900 ? 0 : document.querySelector('.pv').offsetHeight; if (Math.abs(y - sup) > 8) scrollBy({ top: y - sup, behavior: 'instant' }); if (innerWidth > 900) f.querySelector('input:not([type=radio],[type=checkbox],[type=file]),textarea')?.focus({ preventScroll: true }); draw(); k === 'fi' ? show(true) : inv.done(); if (k !== 'fi') $('cfg').scrollTo({ top: 0 }); } }
$('pasos').onclick = e => { const b = e.target.closest('button'); if (b) ves(+b.dataset.i); }; $('enr').onclick = () => ves(pasA - 1);
$('idees').onclick = e => { const b = e.target.closest('button'); if (b) { s.say = b.textContent; sync(); draw(); inv.done(); listen.forEach(f => f()); } };
$('f').addEventListener('click', e => { if (e.target.closest('[data-puja]')) { s.m = 'sobre'; sync(); draw(); inv.done(); } if (e.target.id === 'up') { s.m = 'cofre'; sync(); show(true); } });
$('f').addEventListener('input', e => { const x = e.target, id = x.id; if (['ph', 'cf', 'tl', 'chex'].includes(id)) return; if (x.name === 'ei' || x.name === 'dd') { s[x.name === 'ei' ? 'i' : 'd'] = x.value; sync(); draw(); inv.done(); listen.forEach(f => f()); return; }
  if (x.name === 'm') { s.m = x.value; sync(); return show(true); }
  if (x.name === 'lt') { s.l = x.value; sync(); draw(); inv.done(); $(id).focus(); listen.forEach(f => f()); return; }
  if (x.name === 'lang') { s.langs = inc() ? x.checked ? [...s.langs, x.value] : s.langs.filter(l => l !== x.value) : [x.value]; if (!s.langs.length) s.langs = [x.value]; sync(); draw(); inv.done(); $(id).focus(); return; }
  if (x.type === 'checkbox') { s[id] = x.checked; view = x.checked && id === 'xs' ? 'save' : x.checked && id === 'xt' ? 'thx' : 'inv'; sync(); draw(); inv.done(); $('cfg').scrollTop = 0; return; }
  s[id] = x.value; if (['n1', 'n2'].includes(id)) document.body.classList.add('tocat'); x.removeAttribute('aria-invalid'); sync(); if (['n1', 'n2', 'any', 'day', 'say'].includes(id)) noms(); draw(); inv.done(); peek(id); });
$('cfgsw').onclick = $('cfsw').onclick = e => { const b = e.target.closest('[data-c]'); if (b) { color(b.dataset.c); show(true); } };
$('tsw').onclick = e => { const b = e.target.closest('[data-t]'); if (b) tinta(b.dataset.t); }; $('tl').oninput = e => { e.stopPropagation(); tinta(e.target.value); };
const tinta = c => { s.t = c; sync(); draw(); inv.done(); listen.forEach(f => f()); };
if (Tint.va) paletes.push(Paleta($('cpal'), (c, fi) => prova(x => { if ($('cfg').firstChild.dataset.st !== '0') { $('cfg').scrollTop = 0; inv.closed(); } inv.stage.set(s.m, x); $('chex').value = x; }, c, fi, () => show(true)))); else $('mescol').hidden = true;
$('chex').oninput = e => { e.stopPropagation(); let v = e.target.value.trim(); if (v && v[0] !== '#') v = '#' + v; if (esHex(v)) { color(v.toLowerCase()); show(true); } }; $('chex').onblur = () => sync();
$('cf').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (!f) return; try { const L = colorsDe(await createImageBitmap(f)); $('cfsw').innerHTML = L.map((h, i) => punt(h, `Color ${i + 1} de la foto`, h, '')).join(''); $('cfm').textContent = 'De la vostra foto:'; if (L[0]) { color(L[0]); show(true); } } catch { $('cfm').textContent = 'Aquesta foto no s\'ha pogut obrir.'; } };
$('again').onclick = () => { $('cfg').scrollTop = 0; inv.closed(); inv.open(100); }; $('asg').onclick = () => guest();
/* la firma: el traç es guarda com a dibuix, només en aquest dispositiu */
{ const p = $('pad'); let L = null, base = ''; const pt = e => { const r = p.getBoundingClientRect(); return [lim((e.clientX - r.left) / r.width * 600, 4, 596), lim((e.clientY - r.top) / r.height * 220, 4, 216)].map(v => +v.toFixed(1)); };
  const path = tracat;
  p.onpointerdown = e => { e.preventDefault(); p.setPointerCapture(e.pointerId); L = [pt(e)]; base = s.sig; $('padt').hidden = true; }; p.onpointermove = e => { if (!L) return; for (const x of e.getCoalescedEvents?.().length ? e.getCoalescedEvents() : [e]) { const q = pt(x), u = L[L.length - 1]; if (Math.hypot(q[0] - u[0], q[1] - u[1]) > 2.5) L.push(q); } $('padp').setAttribute('d', base + path(L)); };
  p.onpointerup = p.onpointercancel = () => { if (!L) return; if ((base + path(L)).length < 12000) s.sig = base + path(L); L = null; sync(); draw(); inv.done(); listen.forEach(f => f()); }; $('padx').onclick = () => { s.sig = ''; sync(); draw(); inv.done(); listen.forEach(f => f()); }; }
$('ph').onchange = async e => { const f = [...e.target.files].filter(x => x.type.startsWith('image/')); e.target.value = ''; let bad = 0;
  for (const x of f) { if (photos.length >= (inc() ? 6 : 1)) { if (inc()) break; photos = []; } try { const b = await createImageBitmap(x), k = Math.min(1, 1200 / Math.max(b.width, b.height)), c = el('canvas'); c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); photos.push(c.toDataURL('image/jpeg', .84)); } catch { bad++; } }
  if (!inc() && !UN) view = 'thx'; listen.forEach(f => f()); sync(); draw(); inv.done(); peek(UN ? '' : 'ph'); if (bad) $('phn').textContent += ` · ${bad} no s'han pogut obrir`; }; $('phx').onclick = () => { photos = []; sync(); draw(); inv.done(); };
$('f').onsubmit = e => { e.preventDefault(); pasA < PASOS.length - 1 ? ves(pasA + 1) : buy(); };
new IntersectionObserver(e => { document.body.classList.toggle('edit', e[0].isIntersecting); }, { rootMargin: '0px 0px -30% 0px' }).observe($('crea')); new IntersectionObserver(e => { document.body.classList.toggle('preu', e[0].isIntersecting); }, { rootMargin: '-30% 0px -30% 0px' }).observe($('preus')); new IntersectionObserver(e => { document.body.classList.toggle('baixat', !e[0].isIntersecting); }).observe($('top'));

/* finestres */
$$('dialog').forEach(d => { d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-close]')) d.close(); }); d.addEventListener('close', () => { if (!document.querySelector('dialog[open]')) document.documentElement.style.overflow = ''; }); });
const open = d => { document.documentElement.style.overflow = 'hidden'; d.showModal(); }; let full = null;
function guest(v = view, d = s, ph = photos) { open($('conv')); full?.destroy(); full = Invite($('full')); $('conv').querySelector('.cx').scrollTop = 0; full.render(d, v, ph); full.closed(); }
$('conv').addEventListener('close', () => { full?.destroy(); full = null; });
function buy() {
  const miss = [['n1', 'Falta un nom.', 'noms'], ...(UN ? [] : [['n2', 'Falta l\'altre nom.', 'noms']]), ['day', 'Falta el dia.', 'dia'], ['where', 'Falta el lloc.', 'dia']].find(([k]) => !s[k].trim());
  if (miss) { ves(on(miss[2])); $('msg').textContent = miss[1]; $(miss[0]).setAttribute('aria-invalid', 'true'); $(miss[0]).focus(); return; }
  if (s.m !== 'targeta' && s.phone && !phoneIntl(s.phone)) { ves(on('detalls')); $('msg').textContent = 'El telèfon no sembla correcte. Si no és d\'Espanya, comença amb + i el prefix.'; $('phone').focus(); return; }
  const T = total(), rows = [[`${M[s.m].n}${s.m === 'targeta' ? '' : ', ' + nomColor(s.c)}`, eur(M[s.m].p)], ...Object.keys(X).filter(has).map(k => [X[k][0], inc() ? 'Inclòs' : `${X[k][2]} €`]), ['Total', eur(T)]];
  const c = $('payc'), h = el('h2', '', T ? 'Tot a punt.' : 'Gratis, de debò.'), li = el('div', 'li'), b = el('button', 'pill', T ? `Simula el pagament de ${T} €` : 'Crea l\'enllaç de mostra'); h.id = 'payh'; b.type = 'button';
  for (const r of rows) { const d = el('div'); d.append(el('span', '', r[0]), el('span', '', r[1])); li.append(d); }
  c.replaceChildren(h, el('p', '', `${els(s)}, ${longDate(s.day, 'ca')}.`), li); if (s.m !== 'targeta' && !s.phone) c.append(el('p', 'tip', 'Encara no hi ha cap telèfon de WhatsApp. Sense telèfon, els convidats no podran confirmar.'));
  c.append(b, el('p', 'note', 'Això és una mostra. No es cobra res i no demanem cap targeta.')); b.onclick = paid; if (!$('pay').open) open($('pay')); }
/* prova de debò: un enllaç que porta la invitació a dins */
{ let link = '', cua = 0; const txt = () => { const o = own(s), per = perq(); return `${per ? per + '! ' : ''}${$('wt').textContent}. ${els(o)}`; }, perq = () => s.m === 'targeta' ? '' : $('pper').value.trim();
  const up = async () => { const n = ++cua, c = await Enllac.fes({ ...s, n1: own(s).n1, n2: own(s).n2 }, s0); if (n !== cua) return; const per = perq(); link = `${Enllac.arrel}#i=${c}${per ? '&per=' + encodeURIComponent(per) : ''}`; $('ptx').textContent = txt(); $('pwa').href = 'https://wa.me/?text=' + encodeURIComponent(`${txt()}\n${link}`); };
  $('penv').onclick = () => { $('pperl').hidden = s.m === 'targeta'; $('pfo').hidden = !photos.length; $('pmsg').textContent = ''; up(); open($('prova')); }; $('pper').oninput = up; $('pfm').onsubmit = e => e.preventDefault();
  $('pcp').onclick = async () => { await up(); try { await navigator.clipboard.writeText(link); $('pmsg').textContent = 'Copiat. Obre\'l en un altre mòbil i ho veuràs.'; } catch { $('pmsg').textContent = 'Aquí no es pot copiar. Prova amb WhatsApp.'; } };
  $('pve').onclick = () => guest('inv', { ...s, per: perq() }); }
function paid() {
  const link = `brindelia.example/${slug()}`, text = `${$('wt').textContent}. ${els(s)}`, c = $('payc'), h = el('h2', '', 'Ja la teniu.'), w = el('div', 'wa'), p = el('span'), bt = el('div', 'bt'); h.id = 'payh'; p.append(text, el('br'), el('u', '', link)); w.append(p);
  const add = (n, f, alt) => { const b = el('button', 'pill' + (alt ? ' alt' : ''), n); b.type = 'button'; b.onclick = f; bt.append(b); return b; };
  add('Obre-la com un convidat', () => guest('inv')); const cp = add('Copia el missatge', async () => { try { await navigator.clipboard.writeText(`${text}\nhttps://${link}`); cp.textContent = 'Copiat'; } catch { cp.textContent = 'No s\'ha pogut copiar'; } }, 1);
  if (has('xs')) add('Mira la reserva', () => guest('save'), 1); if (has('xt')) add('Mira les gràcies', () => guest('thx'), 1); if (has('xk')) add('Obre el kit', kitOpen, 1);
  c.replaceChildren(h, el('p', '', 'Això és el que enviaríeu per WhatsApp:'), w, bt, el('p', 'note', 'L\'enllaç és inventat i encara no porta enlloc. Quan la web sigui oberta, serà el de debò.')); c.parentNode.scrollTop = 0; }

/* kit */
const kd = () => ({ n1: s.n1, n2: s.n2, menu: $('kmenu').value, seats: $('kseats').value, tables: $('ktables').value, thanks: $('kthanks').value });
const kd1 = () => $('kfs').replaceChildren(...kitPages(kd()).filter(p => !p.extra).map(kitSvg));
async function kitOpen() { if (!kit) { kit = true; $('kmenu').value = KIT_DEF.menu; $('kseats').value = KIT_DEF.seats; $('ktables').value = KIT_DEF.tables; $('kthanks').value = KIT_DEF.thanks; } open($('kitd')); try { await Promise.all([document.fonts.load(`40px ${LLETRES}`), document.fonts.load(`italic 40px ${LLETRES}`), document.fonts.load(`40px ${TITOLS}`)]); } catch {} kd1(); }
if ($('kitb')) $('kitb').onclick = kitOpen; $('kf').oninput = kd1;
$('kf').onsubmit = async e => { e.preventDefault(); const say = x => $('kmsg').textContent = x; say('Preparant el PDF…');
  try { const b = await kitPdf(kd()), d = window.claude?.use ? await claude.use('downloads') : null; if (d) { await d.save({ filename: 'kit-sobre.pdf', data: b }); say('PDF baixat.'); } else { const a = el('a'); a.href = URL.createObjectURL(b); a.download = 'kit-sobre.pdf'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); say('PDF a punt.'); } }
  catch (x) { say(x?.code === 'declined' ? 'No s\'ha baixat.' : 'Aquí no es pot baixar el PDF. Prova-ho en un ordinador.'); } };

if ($('th')) {
$('th').innerHTML = '<tr><td></td>' + Object.values(M).map(m => `<th scope="col">${m.n}</th>`).join('') + '</tr>';
$('tb').innerHTML = [['Què es veu a la pantalla', 'Una targeta', 'Un sobre que s\'obre', 'Una capsa que s\'obre'], ['Què arriba a casa', 'Res', 'Res', 'Res'], ['Noms, data, lloc i mapa', 'Sí', 'Sí', 'Sí'], ['La vostra frase i la firma', '–', 'Sí', 'Sí'], ['Color del sobre o de la capsa', '1', 'El que vulgueu', 'El que vulgueu'], ['Tinta de la targeta', '1', 'La que vulgueu', 'La que vulgueu'], ['Lletra dels noms', '8', '8', '8'], ['El nom del convidat a fora', '–', 'Sí', 'Sí'], [FESTA === 'aniversari' ? 'Els anys que fa' : 'Les inicials', '–', 'Al segell', 'A la tapa'], ['Confirmació per WhatsApp', '–', 'Sí', 'Sí'], ['Botó per apuntar-ho al calendari', '–', 'Sí', 'Sí'], [UN ? 'Com vestir-se, com arribar-hi i regal' : 'Vestit, transport, hotels i regal', '–', 'Sí', 'Sí'], ['Compte enrere', '–', 'Sí', 'Sí'], ['Canvis després d\'enviar-la', '–', 'Sí', 'Sí'], ['Sense la nostra marca', '–', 'Sí', 'Sí'], ['Idiomes', '1', '1', 'Fins a 3'], ['Programa del dia i fotos', '–', '–', 'Sí'], ['Reserva la data', '+5 €', '+5 €', 'Inclosa'], ['Kit per imprimir', '+15 €', '+15 €', 'Inclòs'], ['Gràcies', '+5 €', '+5 €', 'Incloses'], ['Enllaç actiu després', '1 mes', '1 any', '3 anys']].map(r => '<tr>' + r.map((c, i) => i ? `<td>${c === '–' ? '<span role="img" aria-label="No inclòs">–</span>' : c}</td>` : `<th scope="row">${c}</th>`).join('') + '</tr>').join('');
}

/* algú ha obert un enllaç de prova: només veu la invitació */
const rep = async R => { try { const d = clean(await Enllac.llegeix(R.t)); d.per = d.m === 'targeta' ? '' : R.per; document.title = els(d); $('pv')?.removeAttribute('src'); $('pv')?.load(); guest('inv', d, []); } catch { document.documentElement.classList.remove('rep'); history.replaceState(null, '', location.pathname); $('trenc').hidden = false; } };
addEventListener('hashchange', () => { if (Enllac.rebut) location.reload(); });
const start = d => { let saved = d?.s; if (!saved) try { saved = JSON.parse(localStorage.getItem(KEY)); } catch {} s = clean(saved); ves(0, false); draw(); inv.done(); noms(); const R = Enllac.rebut; if (R) rep(R); };
const h = window.claude?.hot; h?.snapshot?.(() => ({ s })); h?.ready ? h.ready(start) : start(h?.data);
}
