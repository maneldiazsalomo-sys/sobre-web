// El sobre i la capsa, en 3D i en directe. Es dibuixa a cada refresc de la pantalla:
// no hi ha fotogrames. Vegeu Escena() al final per fer-la servir.
const Escena = (() => {
  const K = { olivera: [.078, .106, .020], argila: [.40, .062, .022], mar: [.018, .070, .20], sorra: [.50, .27, .03] };
  // el quadre de les estovalles, més fosc que la cera perquè es llegeixi com a cotó tenyit
  const Q = { olivera: [.166, .203, .058], argila: [.52, .150, .075], mar: [.085, .175, .345], sorra: [.70, .43, .12] };
  const SUN = [1, -.45, -.95], OY = -.45, D = 7;
  const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k;
  const ease = t => { t = lim(t); return t * t * t * (t * (6 * t - 15) + 10); }, R = Math.PI / 180;
  // arrenca de pressa i s'atura a poc a poc, com quan ho mou una mà
  const ma = t => { t = lim(t); return 1 - (1 - t) ** 3 * (1 + 3 * t); }, molla = (t, f = 3) => t <= 0 ? 0 : Math.exp(-t * 5) * Math.sin(t * f * 6.283);
  let ok = !!window.THREE && !!window.ESCENA;
  if (ok) try { const c = document.createElement('canvas').getContext('webgl2'); ok = !!c; c?.getExtension('WEBGL_lose_context')?.loseContext(); } catch { ok = false; }
  if (!ok) { const f = () => null; f.ok = false; return f; }

  /* ---- ombrejat ---- */
  const C = THREE.ShaderChunk, SPAN = 5.6, FAR = 9;
  // Ombra de sol real: nítida on toca, tova quan l'objecte s'enlaira.
  { const t = C.shadowmap_pars_fragment, i = t.indexOf('float getShadow('); let j = t.indexOf('{', i), n = 0; do { if (t[j] === '{') n++; else if (t[j] === '}') n--; j++; } while (n); C.shadowmap_pars_fragment = t.slice(0, i) + `
	vec2 vog(int i,float n,float a){float r=sqrt((float(i)+.5)/n),t=float(i)*2.39996+a;return r*vec2(cos(t),sin(t));}
	float getShadow( sampler2D m, vec2 sz, float si, float bias, float rad, vec4 c ) {
		vec3 dx=dFdx(c.xyz),dy=dFdy(c.xyz);
		if(c.x<.01||c.x>.99||c.y<.01||c.y>.99||c.z>1.)return 1.;
		float det=dx.x*dy.y-dx.y*dy.x;vec2 g=vec2(0.);
		if(abs(det)>1e-12)g=clamp(vec2(dy.y*dx.z-dx.y*dy.z,dx.x*dy.z-dy.x*dx.z)/det,-1.6,1.6);
		float a=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584)))),z=c.z+bias,s=0.,k=0.;
		for(int i=0;i<8;i++){vec2 o=vog(i,8.,a)*.0065;float d=unpackRGBAToDepth(texture2D(m,c.xy+o));if(d<z+dot(o,g)-.0002){s+=d;k++;}}
		if(k<.5)return 1.;
		float w=clamp((z-s/k)*${(FAR * .024 / SPAN).toFixed(5)},1.1/sz.x,.0065);s=0.;
		for(int i=0;i<16;i++){vec2 o=vog(i,16.,a)*w;s+=step(z+dot(o,g),unpackRGBAToDepth(texture2D(m,c.xy+o)));}
		return s/16.;
	}
` + t.slice(j); }
  C.lights_fragment_begin = C.lights_fragment_begin.replace(/(directLight\.color \*= [^;]*directionalShadowMap[^;]*;)/, '$1\n\t\t#ifdef SOBRE\n\t\tdirectLight.color *= branca()*sol;\n\t\t#endif');
  C.lights_fragment_maps = C.lights_fragment_maps.replace('iblIrradiance += getIBLIrradiance( geometryNormal );', `
		#ifdef SOBRE
		{ vec3 wn=inverseTransformDirection(geometryNormal,viewMatrix); float up=wn.z*.5+.5;
		iblIrradiance += PI*ao*(vec3(.372,.378,.382)*mix(.42,1.,up)+(vec3(.16,.14,.11)+uCh*1.5)*(1.-up)+uCh*.10); }
		#else
		iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif`);
  C.tonemapping_pars_fragment = C.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', `vec3 CustomToneMapping( vec3 color ) {
		vec3 c=pow(AgXToneMapping(color),vec3(1./2.2));
		c=pow(c,vec3(1.28))*1.045; float l=dot(c,vec3(.2126,.7152,.0722)); c=clamp(mix(vec3(l),c,1.24),0.,1.);
		return pow(c,vec3(2.2)); }`);

  /* ---- dades compartides ---- */
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer, geos = {};
  for (const [g, ms] of Object.entries(ESCENA.g)) { geos[g] = {}; for (const [m, d] of Object.entries(ms)) {
    const q = new Uint16Array(bytes(d.p)), p = new Float32Array(q.length), b = new THREE.BufferGeometry();
    for (let i = 0; i < q.length; i++) p[i] = q[i] / 65535 * d.sc[i % 3] + d.lo[i % 3];
    b.setAttribute('position', new THREE.BufferAttribute(p, 3)); b.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(bytes(d.n)), 3, true));
    b.setIndex(new THREE.BufferAttribute(d.w === 2 ? new Uint16Array(bytes(d.i)) : new Uint32Array(bytes(d.i)), 1)); geos[g][m] = b; } }
  // Targeta amb la vora esquinçada a mà
  const card = (w, h, z) => {
    const nx = 60, ny = 80, p = [], n = [], ix = [], ns = (a, k) => Math.sin(a * 9 + k) * .5 + Math.sin(a * 23 + k * 2.3) * .35 + Math.sin(a * 57 + k * 5) * .3;
    const at = (i, j) => { let x = (i / nx - .5) * w, y = (j / ny - .5) * h; if (!i || i === nx) x += 0.0042 * ns(y, i ? 1 : 4); if (!j || j === ny) y += 0.0042 * ns(x, j ? 2 : 7); return [x, y]; };
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { p.push(...at(i, j), z); n.push(0, 0, 1); }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i; ix.push(a, a + 1, a + nx + 2, a, a + nx + 2, a + nx + 1); }
    const rim = []; for (let i = 0; i < nx; i++) rim.push([i, 0]); for (let j = 0; j < ny; j++) rim.push([nx, j]); for (let i = nx; i > 0; i--) rim.push([i, ny]); for (let j = ny; j > 0; j--) rim.push([0, j]);
    const s = p.length / 3; rim.forEach(([i, j], k) => { const [x, y] = at(i, j), ax = !i ? -1 : i === nx ? 1 : 0, ay = !j ? -1 : j === ny ? 1 : 0; p.push(x, y, z, x + ax * .002, y + ay * .002, 0); n.push(ax * .8, ay * .8, .6, ax, ay, 0); const a = s + k * 2, b = s + (k + 1) % rim.length * 2; ix.push(a, a + 1, b + 1, a, b + 1, b); });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(p), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n), 3)); g.setIndex(ix); return g; };
  geos.card = card(1.36, 1.84, .014); geos.card2 = card(1.2, 1.6, .012);
  const pics = {}, pic1 = (k, u) => pics[k] ??= new Promise((r, x) => { const i = new Image; i.onload = () => r(i); i.onerror = x; i.src = u; });
  const need = () => Promise.all(Object.entries(ESCENA.maps).map(([k, u]) => pic1(k, u))), REP = ['paper', 'tela', 'lli'];

  /* ---- el text de la targeta ---- */
  const PAL = 'Archivo, "Helvetica Neue", Arial, sans-serif', ANG = '"Pinyon Script", "Snell Roundhand", cursive', CAS = '"Libre Caslon Text", Baskerville, Georgia, serif', CAD = '"Libre Caslon Display", Baskerville, Georgia, serif';
  const FACES = { cartell: ['900 40px Archivo', '600 40px Archivo'], classica: ['40px "Libre Caslon Display"', '40px "Libre Caslon Text"', 'italic 40px "Libre Caslon Text"'], anglesa: ['40px "Pinyon Script"', '40px "Libre Caslon Text"', 'italic 40px "Libre Caslon Text"'] };
  function write(cv, w, h, t) {
    const x = cv.getContext('2d'), u = w / 100, box = t.box; cv.width = w; cv.height = h; x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.textAlign = 'center'; x.textBaseline = 'alphabetic';
    let y = (box ? 9.5 : 12) * u; const max = (box ? 84 : 80) * u;
    const lines = (s, max) => { const words = s.split(' '), fit = m => { const o = ['']; for (const q of words) { const v = o.at(-1) ? o.at(-1) + ' ' + q : q; if (o.at(-1) && x.measureText(v).width > m) o.push(q); else o[o.length - 1] = v; } return o; }; let r = fit(max); if (r.length > 1) for (let m = max * .5; m < max; m += max / 40) { const q = fit(m); if (q.length <= r.length) return q; } return r; };
    if (t.l === 'cartell') {
      // com un cartell d'impremta: cada nom omple tota l'amplada, amb l'amplada de lletra que li toca
      const W = (box ? 86 : 84) * u, cap = (box ? 23 : 31) * u, mid = w / 2; x.fillStyle = '#12150b';
      const big = n => { n = n.toLocaleUpperCase('ca'); let b = null; for (const st of ['expanded', 'semi-expanded', '', 'semi-condensed', 'condensed', 'extra-condensed']) { x.font = `900 ${st} 100px ${PAL}`; const q = W / x.measureText(n).width * 100; if (!b || Math.abs(q * .7 - cap) < Math.abs(b.q * .7 - cap)) b = { st, q }; } const z = Math.min(b.q, cap / .7); x.font = `900 ${b.st} ${z}px ${PAL}`; const m = x.measureText(n), k = Math.min(1.12, W / m.width), acc = /[\u00c0-\u00de]/.test(n) ? z * .17 : 0; y += z * .7 + acc; x.save(); x.translate(mid, y); x.scale(k, 1); x.fillText(n, 0, 0); x.restore(); };
      const sm = (q, z, wt, lead) => { x.font = `${wt} ${z * u}px ${PAL}`; for (const l of q.split('\n').flatMap(v => lines(v, W))) { y += z * u * lead; x.fillText(l, mid, y); } };
      y = (box ? 6 : 8.5) * u; sm(t.top, 4.9, 600, 1.2); y += 5.2 * u; big(t.a); y += 2.6 * u; x.fillStyle = '#5f7012'; sm(t.a ? 'i' : '', 9.5, 800, .82); x.fillStyle = '#12150b'; y += 3.4 * u; big(t.b); y += 5.4 * u; sm(t.date, 5.9, 700, 1.24); y += 1.4 * u; sm(t.end, 4.9, 500, 1.3); return;
    }
    // impremta clàssica: marc enfonsat al paper, noms grossos i la resta en Caslon
    const mid = w / 2, INK = '#14170c', VERD = '#56661a', cal = t.l !== 'classica';
    const rr = (m, r, c, l) => { x.strokeStyle = c; x.lineWidth = l; x.beginPath(); x.moveTo(m + r, m); for (const [a, b, p, q] of [[w - m - r, m, w - m, m + r], [w - m, h - m - r, w - m - r, h - m], [m + r, h - m, m, h - m - r], [m, m + r, m + r, m]]) { x.lineTo(a, b); x.quadraticCurveTo(a + (p - a) * .5 - (q - b) * .5 * Math.sign((p - a) * (q - b)) , b + (q - b) * .5 - (p - a) * .5 * Math.sign((p - a) * (q - b)) , p, q); } x.closePath(); x.stroke(); };
    rr(4.4 * u, 5 * u, '#e9e9e6', 1.1 * u); rr(6.4 * u, 4.4 * u, VERD, .28 * u);
    const fil = (q, z, st, lead, col = INK) => { x.fillStyle = col; x.font = `${st} ${z * u}px ${CAS}`; for (const l of q.split('\n').flatMap(v => lines(v, max * .94))) { y += z * u * lead; const m = x.measureText(l).width; if (m > max * .94) { x.save(); x.translate(mid, y); x.scale(max * .94 / m, max * .94 / m); x.fillText(l, 0, 0); x.restore(); } else x.fillText(l, mid, y); } };
    // versals espaiades, lletra per lletra
    const caps = (q, z, sp, lead, face, col = INK, wt = 400) => { q = q.toLocaleUpperCase('ca'); x.fillStyle = col; x.font = `${wt} 100px ${face}`; const g = sp * 100, L = [...q], wd = L.reduce((a, c) => a + x.measureText(c).width + g, -g); const k = Math.min(z * u / 100, max * .94 / wd); y += z * u * lead; x.save(); x.translate(mid - wd * k / 2, y); x.scale(k, k); x.textAlign = 'left'; let p = 0; for (const c of L) { x.fillText(c, p, 0); p += x.measureText(c).width + g; } x.restore(); };
    const nom = (n, z) => { x.fillStyle = INK; x.font = `400 100px ${ANG}`; const m = x.measureText(n), W = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, k = Math.min(z * u / 100, max * 1.02 / W); x.save(); x.translate(mid - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) * k / 2, y); x.scale(k, k); x.lineWidth = 1.1; x.strokeStyle = INK; x.strokeText(n, 0, 0); x.fillText(n, 0, 0); x.restore(); };
    y = (box ? 12 : 15.5) * u; fil(t.top, 5, 'italic 500', 1.2);
    if (cal) { const z = box ? 29 : 33; y += z * .82 * u; nom(t.a, z); y += (box ? 8.4 : 10) * u; x.font = `italic 400 ${8 * u}px ${CAS}`; x.fillStyle = VERD; if (t.a) x.fillText('i', mid, y); y += z * .75 * u; nom(t.b, z); y += (box ? 5 : 8) * u; }
    else { const z = box ? 17 : 20; y += 7 * u; caps(t.a, z, .05, .86, CAD); y += 1.5 * u; fil(t.a ? 'i' : '', 9, 'italic 400', 1.02, VERD); y += 3.2 * u; caps(t.b, z, .05, .86, CAD); y += (box ? 5 : 9) * u; }
    if (t.a) { x.fillStyle = VERD; x.fillRect(mid - 7 * u, y, 14 * u, .3 * u); } y += 2.6 * u;
    const [d1, ...d2] = t.date.split('\n'); if (d1) caps(d1, 4.7, .075, 1.5, CAS, INK, 600); if (d2.length) fil(d2.join(' '), 5.2, '500', 1.5); y += 1.8 * u; fil(t.end, box ? 4.6 : 5, 'italic 500', 1.34);
  }

  /* ---- una vista ---- */
  const views = new Set(); let raf = 0, last = 0, mx = 0, my = 0, px = 0, py = 0;
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  const loop = t => { raf = 0; const dt = Math.min(.05, (t - last) / 1e3 || .016); last = t; px += (mx - px) * (1 - Math.exp(-dt * 3.5)); py += (my - py) * (1 - Math.exp(-dt * 3.5)); let on = false; for (const v of views) on = v.tick(dt, t / 1e3) || on; if (on) go(); };
  const go = () => { if (!raf && !document.hidden) raf = requestAnimationFrame(loop); };
  document.addEventListener('visibilitychange', () => { last = performance.now(); go(); });

  function Vista(box, opt = {}) {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, cv = document.createElement('canvas'); cv.className = 'gl'; box.prepend(cv);
    let gl; try { gl = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch { cv.remove(); return null; }
    let q = Math.min(devicePixelRatio || 1, 2), W = 0, H = 0, dirty = true, ready = false, vis = false, slow = 0, seen = 0, dead = false;
    gl.toneMapping = THREE.CustomToneMapping; gl.toneMappingExposure = 1.68; gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.BasicShadowMap; gl.shadowMap.autoUpdate = false; gl.setClearColor(0xdfe3c4, 1);
    const sc = new THREE.Scene, cam = new THREE.PerspectiveCamera(30, 1, 1, 60), sun = new THREE.DirectionalLight(new THREE.Color().setRGB(1, .9, .74), 5.2), dir = new THREE.Vector3(...SUN).normalize();
    sun.target.position.set(0, .2, 0); sun.position.copy(sun.target.position).addScaledVector(dir, -4.5); sun.castShadow = true; const s = sun.shadow; s.mapSize.set(2048, 2048); Object.assign(s.camera, { left: -SPAN / 2, right: SPAN / 2, top: SPAN / 2, bottom: -SPAN / 2, near: .2, far: .2 + FAR }); s.bias = -.00018; s.normalBias = .0025; sc.add(sun, sun.target);
    const U = { uTx: { value: null }, uG: { value: null }, uS: { value: dir }, uW: { value: new THREE.Vector2 }, uIn: { value: null }, uSol: { value: null }, uCel: { value: null }, uAo: { value: null }, uTe: { value: null }, uB: { value: 0 }, uBut: { value: new THREE.Vector3(OY, 0, 0) }, uCh: { value: new THREE.Color().setRGB(...Q.olivera) } };
    const tex = {}, load = (i, rep, srgb) => { const t = new THREE.Texture(i); t.wrapS = t.wrapT = rep ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
    // tex: textura; rep: repeticions per unitat; str: relleu; cav: ombra dels porus
    const mat = (o) => { const m = new THREE.MeshStandardMaterial({ roughness: o.r, metalness: o.metal || 0, envMapIntensity: o.env ?? .35 }); m.color.setRGB(...o.c); const me = { uC: { value: new THREE.Vector2() }, uT: { value: null }, uP: { value: new THREE.Vector4(o.rep || 1, o.str || 0, o.cav || 0, 0) } }; m.userData = { t: o.t, me };
      m.onBeforeCompile = sh => { Object.assign(sh.uniforms, U, me); const def = '#define SOBRE\n' + (o.f || []).map(f => `#define ${f}\n`).join('');
        sh.vertexShader = def + 'varying vec3 vO,vOn,vW;uniform float uB;uniform vec2 uC;\n' + sh.vertexShader
          .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvOn=objectNormal;\n#ifdef BEND\nfloat ph=uB*max(0.,-position.y),cs=cos(ph),sn=sin(ph);objectNormal.yz=mat2(cs,sn,-sn,cs)*objectNormal.yz;\n#endif\n#ifdef TEXT\nobjectNormal=normalize(objectNormal+vec3(-2.*uC.x*position.x,-2.*uC.y*position.y,0.)*step(.5,objectNormal.z));\n#endif')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvO=position;\n#ifdef BEND\nif(uB>1e-4&&position.y<0.){transformed.y=-sn/uB-sn*position.z;transformed.z=-(1.-cs)/uB+cs*position.z;}\n#endif\n#ifdef TEXT\ntransformed.z+=uC.x*position.x*position.x+uC.y*position.y*position.y;\n#endif\nvW=(modelMatrix*vec4(transformed,1.)).xyz;');
        sh.fragmentShader = def + `varying vec3 vO,vOn,vW;uniform mat3 normalMatrix;uniform sampler2D uT,uG,uIn,uAo,uTe;uniform vec3 uS,uCh;uniform vec2 uW;uniform vec4 uP;float ao=1.,sol=1.;uniform sampler2D uSol,uCel;uniform vec3 uBut;
float branca(){vec2 p=(vW.xy-uS.xy*(vW.z/uS.z))/6.+.5;return texture2D(uG,p+uW*(.5+p.y*1.6)).r;}\n` + sh.fragmentShader.replace('#include <normal_fragment_maps>', `
{ vec3 an=abs(vOn);vec2 q;vec3 T=vec3(1.,0.,0.),B=vec3(0.,1.,0.);
#ifdef GROUND
q=vW.xy;
#else
if(an.z>.55)q=vO.xy;else if(an.x>an.y){q=vO.yz;T=vec3(0.,1.,0.);B=vec3(0.,0.,1.);}else{q=vO.xz;B=vec3(0.,0.,1.);}
#endif
#ifndef PLAIN
vec3 t=texture2D(uT,q*uP.x).xyz;vec2 d=(t.xy*2.-1.)*uP.y;
#ifndef GROUND
d+=(texture2D(uT,q*uP.x*.23+.31).xy*2.-1.)*uP.y*.55;
#endif
diffuseColor.rgb*=mix(1.,t.z,uP.z);
#ifdef GROUND
{vec2 pu=vW.xy/10.+.5;pu=1.-abs(1.-mod(pu,2.));sol=texture2D(uSol,pu).r/.6;float ce=texture2D(uCel,pu).r/.9;diffuseColor.rgb*=uCh/.62;ao=ce;}
vec2 au=vW.xy/6.+.5;ao*=texture2D(uAo,au).r;
#endif
normal=normalize(normal+normalMatrix*(T*d.x+B*d.y));
#endif
#ifdef DINS
{float ve=(vW.y-uBut.x-(.12+1.17*abs(vW.x-uBut.z)))*.65;float to=uBut.y;
#ifdef TEXT
if(to>.3&&ve<-.002)discard;
#endif
if(vW.y<uBut.x+1.)ao*=1.-to*(.60*exp(-max(ve,0.)*30.)+.34*exp(-max(ve,0.)*7.));sol*=1.-to*.85*exp(-max(ve,0.)*24.)*step(vW.y,uBut.x+1.);}
#endif
#ifdef INBOX
if(vO.z<.33)ao=mix(1.,pow(texture2D(uIn,vO.xy/2.4+.5).r,1.5),step(abs(vO.x),.79)*step(abs(vO.y),1.01));
#endif
#ifdef LEAF
{float k=.5+.5*sin(vO.x*11.+sin(vO.y*17.)*1.6);diffuseColor.rgb*=mix(vec3(1.),vec3(1.9,1.6,2.0),k*.8);}
#endif
#ifdef TEXT
if(vOn.z>.9){vec2 tu=vO.xy/uP.zw+.5,e=1.1/vec2(textureSize(uTe,0));vec3 c0=texture2D(uTe,tu).rgb;vec2 gr=vec2(texture2D(uTe,tu+vec2(e.x,0.)).g-texture2D(uTe,tu-vec2(e.x,0.)).g,texture2D(uTe,tu+vec2(0.,e.y)).g-texture2D(uTe,tu-vec2(0.,e.y)).g);
float pa=texture2D(uT,vO.xy*uP.x*1.7).z;diffuseColor.rgb*=mix(c0,vec3(1.),(1.-c0.g)*clamp((pa-.93)*.9+.02,0.,.08));normal=normalize(normal-normalMatrix*vec3(gr*.85,0.));}
#endif
}`); };
      m.customProgramCacheKey = () => (o.f || []).join() + '|' + !!o.t; return m; };
    const paper = { t: 'paper', rep: 1.35, str: .55, cav: .5 }, Ms = {
      p: mat({ c: [.85, .81, .73], r: .9, ...paper }), pb: mat({ c: [.85, .81, .73], r: .9, ...paper, f: ['BEND'] }), l: mat({ c: K.olivera, r: .75, ...paper, str: .4, env: .5, f: ['DINS'] }), lb: mat({ c: K.olivera, r: .75, ...paper, str: .4, env: .5, f: ['BEND'] }),
      c: mat({ c: [.94, .925, .89], r: .92, ...paper, str: .6, f: ['TEXT', 'DINS'] }), w: mat({ c: [.10, .135, .045], r: .34, t: 'paper', rep: .5, str: .10, env: 1.05 }),
      cloth: mat({ c: K.olivera, r: .95, t: 'tela', rep: .72, str: 1.5, cav: 1, env: .2, f: ['INBOX'] }), lidc: mat({ c: K.olivera, r: .95, t: 'tela', rep: .72, str: 1.5, cav: 1, env: .2 }), inner: mat({ c: [.80, .76, .68], r: .9, ...paper, f: ['INBOX'] }), tis: mat({ c: [.93, .91, .87], r: .8, ...paper, str: .15, f: ['INBOX'] }), gold: mat({ c: [.90, .62, .27], r: .2, metal: 1, env: 1.15, f: ['PLAIN'] }), foil: mat({ c: [.86, .60, .27], r: .32, metal: 1, env: 1.1, f: ['PLAIN'] }),
      lf: mat({ c: [.075, .115, .035], r: .48, env: .8, f: ['PLAIN', 'LEAF'] }), lb2: mat({ c: [.32, .36, .25], r: .75, f: ['PLAIN'] }), fr: mat({ c: [.12, .15, .03], r: .3, env: .9, f: ['PLAIN'] }), st: mat({ c: [.20, .15, .08], r: .85, f: ['PLAIN'] }),
      g: mat({ c: [1, 1, 1], r: 1, t: 'lli', rep: .36, str: .95, cav: 1, env: 0, f: ['GROUND'] }) };
    Ms.c.userData.me.uP.value.set(1.35, .6, 1.36, 1.84); Ms.c2 = mat({ c: [.94, .925, .89], r: .92, ...paper, str: .6, f: ['TEXT', 'INBOX'] }); Ms.c2.userData.me.uP.value.set(1.35, .6, 1.2, 1.6);
    for (const m of Object.values(Ms)) m.side = THREE.FrontSide; for (const k of ['lf', 'lb2', 'l', 'lb', 'c', 'c2']) Ms[k].side = THREE.DoubleSide;
    // el fons de la targeta no fa servir «cav»
    for (const k of ['c', 'c2']) { const f = Ms[k].onBeforeCompile; Ms[k].onBeforeCompile = (sh, r) => { f(sh, r); sh.fragmentShader = sh.fragmentShader.replace('diffuseColor.rgb*=mix(1.,t.z,uP.z);', 'diffuseColor.rgb*=mix(1.,t.z,.5);'); }; }
    const dep = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); dep.onBeforeCompile = sh => { sh.uniforms.uB = U.uB; sh.vertexShader = 'uniform float uB;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nif(uB>1e-4&&position.y<0.){float ph=-uB*position.y,cs=cos(ph),sn=sin(ph);transformed.y=-sn/uB-sn*position.z;transformed.z=-(1.-cs)/uB+cs*position.z;}'); };
    const dc = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); dc.onBeforeCompile = sh => { sh.uniforms.uC = Ms.c.userData.me.uC; sh.vertexShader = 'uniform vec2 uC;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.z+=uC.x*position.x*position.x+uC.y*position.y*position.y;'); }; dc.customProgramCacheKey = () => 'corba';
    const add = (par, geo, m, shadow = true, bend) => { const o = new THREE.Mesh(geo, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; if (bend) o.customDepthMaterial = dep; par.add(o); return o; };
    const grp = (par, x = 0, y = 0, z = 0) => { const g = new THREE.Group; g.position.set(x, y, z); par.add(g); return g; };
    const twig = (par, k) => { for (const [m, g] of Object.entries(geos[k])) add(par, g, Ms[m === 'lb' ? 'lb2' : m]); };
    const gr = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), Ms.g); gr.position.z = -.012; gr.receiveShadow = true; sc.add(gr);
    const env = grp(sc, 0, OY), sA = grp(sc), sB = grp(sc); add(env, geos.env.p, Ms.p); add(env, geos.env.l, Ms.l, false);
    const hin = grp(env, 0, 1, .062); add(hin, geos.flap.p, Ms.pb, true, true); add(hin, geos.flap.l, Ms.lb, false, true);
    const seal = grp(hin); add(grp(seal, 0, .94, -.016), geos.seal.w, Ms.w); const cd = add(env, geos.card, Ms.c); cd.customDepthMaterial = dc; twig(sA, 'sprigA'); twig(sB, 'sprigB');
    const bx = grp(sc, 0, -.12), sC = grp(sc); add(bx, geos.box.cloth, Ms.cloth); add(bx, geos.box.inner, Ms.inner); add(bx, geos.box.tis, Ms.tis); add(bx, geos.box.gold, Ms.gold); const c2 = add(bx, geos.card2, Ms.c2); c2.position.z = .229;
    const lid = grp(bx); add(lid, geos.lid.cloth, Ms.lidc); add(lid, geos.lid.gold, Ms.foil, false); twig(sC, 'sprigC'); const solo = add(sc, geos.card, Ms.c); solo.customDepthMaterial = dc; solo.position.set(0, -.1, .0); solo.rotation.z = .035;
    // reflexos: finestres suaus per a l'or i la cera
    { const e = new THREE.Scene, pm = new THREE.PMREMGenerator(gl); e.add(new THREE.Mesh(new THREE.SphereGeometry(20, 24, 16), new THREE.MeshBasicMaterial({ side: THREE.BackSide, color: new THREE.Color().setRGB(.40, .43, .46) })));
      const flat = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(.95, .84, .66), side: THREE.DoubleSide })); flat.position.z = -3; e.add(flat);
      for (const [p, w, h, v, c] of [[[-2.2, 1.2, 5], 1.1, 4, 4.5, [1, .95, .86]], [[2.6, -1, 5], .7, 4, 2.2, [1, 1, 1]], [[.6, 3.4, 3.2], 4, .6, 2.5, [1, .95, .88]], [[.5, .3, 6.5], 1.7, 1.9, .06, [1, 1, 1]]]) { const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(c[0] * v, c[1] * v, c[2] * v), side: THREE.DoubleSide })); b.position.set(...p); b.lookAt(0, 0, 0); e.add(b); }
      const old = gl.toneMapping; sc.environment = pm.fromScene(e, .02, .1, 60).texture; gl.toneMapping = old; pm.dispose(); }

    const tcv = document.createElement('canvas'), tt = new THREE.CanvasTexture(tcv); tt.colorSpace = THREE.SRGBColorSpace; tt.anisotropy = 8; U.uTe.value = tt;
    let model = 'sobre', p = 0, goal = 0, mode = 'hold', dur = 4.4, done = null, hue = [...K.olivera], hueTo = K.olivera, ch = [...Q.olivera], chTo = Q.olivera, lastRect = '', lastTxt = null;
    const setHue = () => { for (const k of ['l', 'lb', 'cloth', 'lidc']) Ms[k].color.setRGB(...hue); Ms.w.color.setRGB(...hue.map(v => v * 1.1)); U.uCh.value.setRGB(...ch); };

    let macro = 0;
    function pose(t, r, now) {
      const S = env.visible, B = bx.visible, port = r.h / r.w; let y, el, k, az = 0, g = calm ? 0 : ease(t / .12) * (1 - ease((t - .15) / .28));
      macro = S ? g : 0;
      if (S) {
        const a = ma((t - .12) / .32), s = ma((t - .30) / .33), l = ma((t - .56) / .42), lz = ease((t - .55) / .22), up = Math.sin(Math.PI * l);
        // la solapa cau, rebota una mica i no queda mai plana del tot
        hin.rotation.x = -(1.5 + a * (176 + 2.3 * ease(s * 1.6))) * R + molla(t - .34, 4.5) * .06; hin.position.z = .062 - .05 * ease((a - .5) * 2); U.uB.value = .95 * Math.sin(Math.PI * a) + .03 * a * (1 - s);
        const ph = U.uB.value * .94, b = U.uB.value; seal.position.set(0, b > 1e-4 ? -Math.sin(ph) / b - Math.sin(ph) * .016 : -.94, b > 1e-4 ? -(1 - Math.cos(ph)) / b + Math.cos(ph) * .016 : .016); seal.rotation.x = ph;
        // la targeta frega en sortir: gira un pèl, es corba en l'aire i cau una mica torta
        cd.position.set(.012 * Math.sin(s * 5) * (1 - l) + .015 * l, 1.98 * s - 1.70 * l, .026 + .026 * s + .05 * ease((s - .955) / .045) * (1 - lz) + .012 * lz + .40 * up * (1 - l * .3)); cd.rotation.set(.044 * s * (1 - lz) - .26 * up, .07 * up, .010 * Math.sin(s * 6.283) * (1 - l) + .034 * l);
        Ms.c.userData.me.uC.value.set(.004 + .020 * l - .05 * up, .012 * l - .085 * up);
        // el sobre recula quan n'estiren la targeta
        const es = Math.sin(Math.PI * s) * (1 - l); env.position.set(0, OY - .022 * es, 0); env.rotation.z = -.007 * es; sA.position.y = -.022 * es; U.uBut.value.set(env.position.y, 1 - lz, 0);
        const w0 = Math.min(r.w * .70 / 1.5, r.h * .60 / 2), wm = Math.min(r.w * .66 / 1.5, r.h * .60 / 2.5), w1 = Math.min(r.w * .86 / 1.36, r.h * .84 / 1.84), m = ease(t / .5), f = ease((t - .55) / .45);
        k = mix(mix(w0, wm, m), w1, f); y = mix(mix(OY, .12, m), OY + .28, f); el = mix(mix(66, 58, m), 82, f); az = mix(-9, 0, ease(t));
      } else if (B) {
        // la tapa s'aixeca pel davant i es deixa recolzada: una vora a la capsa, l'altra a la roba
        const l = ma(t / .34), m = ma((t - .20) / .56), up = Math.sin(Math.PI * m); lid.position.set(.03 * m, 2.0 * m, l * .30 * (1 - m) - .025 * m + .52 * up); lid.rotation.set(-.20 * l * (1 - m) - .163 * m - .10 * up + molla(t - .60, 4) * .02, 0, .018 * m);
        const w0 = Math.min(r.w * .70 / 1.7, r.h * .60 / 2.2), w1 = Math.min(r.w * .80 / 1.36, r.h * .74 / 1.9), f = ease((t - .35) / .65); k = mix(w0, w1, f); y = mix(-.12, mix(.02, -.1, lim(port - .6)), f); el = mix(60, 72, f); az = mix(10, 0, ease(t));
      } else { U.uBut.value.y = 0; Ms.c.userData.me.uC.value.set(.024, .014); k = Math.min(r.w * .82 / 1.36, r.h * .8 / 1.84); y = -.1; el = 80; }
      // una sola presa: la càmera s'acosta al segell i recula mentre s'obre
      if (S) { k *= 1 + 1.25 * g; el -= 17 * g; az += 9 * g; y += .05 * g; } else if (B) { k *= 1 + .5 * g; el -= 8 * g; az -= 6 * g; }
      { const w = calm || !opt.wind ? 0 : 1; az += (Math.sin(now * .41) * .28 + Math.sin(now * .97 + 1) * .10) * w; el += (Math.sin(now * .33 + 2) * .20 + Math.sin(now * .83) * .07) * w; } az += px * 3.2 * (opt.tilt || 0); el = Math.min(86, el - py * 2.2 * (opt.tilt || 0));
      const e = el * R, zt = B ? .18 : .03; cam.up.set(0, 1, 0); cam.position.set(D * Math.cos(e) * Math.sin(az * R), y - D * Math.cos(e) * Math.cos(az * R), zt + D * Math.sin(e)); cam.lookAt(0, y, zt); cam.fov = 2 * Math.atan(H / 2 / (k * D)) / R; cam.aspect = W / H; cam.setViewOffset(W, H, W / 2 - (r.x + r.w / 2), H / 2 - (r.y + r.h / 2), W, H); cam.updateProjectionMatrix();
    }
    function render(t) {
      const r = opt.rect ? opt.rect(W, H, p) : { x: 0, y: 0, w: W, h: H }; if (!r || r.w < 2) return;
      pose(opt.map ? opt.map(p) : p, r, t); const w = calm || !opt.wind ? 0 : 1; U.uW.value.set((Math.sin(t * .7) * .0085 + Math.sin(t * 1.63) * .0034) * w, (Math.sin(t * .53 + 1) * .0065) * w);
      if (r.clip) { const c = r.clip, x0 = Math.max(0, c.x), y0 = Math.max(0, c.y), x1 = Math.min(W, c.x + c.w), y1 = Math.min(H, c.y + c.h); gl.setScissorTest(true); gl.setScissor(x0, H - y1, Math.max(1, x1 - x0), Math.max(1, y1 - y0)); }
      gl.shadowMap.needsUpdate = true; if (lens) lens(r, t); else gl.render(sc, cam);
    }
    // objectiu macro: es dibuixa a part i es revela amb desenfocament, vinyeta i gra de pel·lícula
    let lens = null, rt = null, prof = 1;
    if (gl.extensions.has('EXT_color_buffer_float') || gl.extensions.has('EXT_color_buffer_half_float')) {
      rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }); const u = { T: { value: rt.texture }, S: { value: new THREE.Vector2 }, F: { value: new THREE.Vector4 }, Z: { value: 0 } };
      const qm = new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `varying vec2 v;uniform sampler2D T;uniform vec2 S;uniform vec4 F;uniform float Z;
float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
void main(){float d=v.y-F.x,c=smoothstep(F.y,F.y+F.z,abs(d))*F.w*(d>0.?1.:.8);vec3 s=texture2D(T,v).rgb;
if(c>.6){float n=1.,a=6.2832*h(gl_FragCoord.xy);for(int i=0;i<20;i++){float r=sqrt((float(i)+.5)/20.),t=float(i)*2.39996+a;s+=texture2D(T,v+vec2(cos(t),sin(t))*r*c/S).rgb;n++;}s/=n;}
vec2 e=(v-.5)*vec2(.9,1.);s*=1.-.42*dot(e,e);gl_FragColor=vec4(s,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(h(gl_FragCoord.xy+Z)-.5)*.030;}` }), qs = new THREE.Scene, qc = new THREE.Camera, mq = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), qm); mq.frustumCulled = false; qs.add(mq);
      lens = (r, t) => { prof = 1 + .9 * macro; const w = cv.width, h = cv.height; if (rt.width !== w || rt.height !== h) rt.setSize(w, h); u.S.value.set(w, h); u.F.value.set(1 - (r.y + r.h / 2) / H, .33 * r.h / H, .42 * r.h / H, .0125 * prof * r.h * h / H); u.Z.value = opt.wind && !calm ? Math.floor(t * 24) % 97 * 7.1 : 0; gl.setRenderTarget(rt); gl.render(sc, cam); gl.setRenderTarget(null); const a = gl.shadowMap.needsUpdate; gl.render(qs, qc); gl.shadowMap.needsUpdate = a; };
    }
    const v = { cv, get p() { return p; }, get model() { return model; },
      set(m, c, now) { if (m !== model) { model = m; dirty = true; } env.visible = sA.visible = sB.visible = model === 'sobre'; bx.visible = model === 'cofre'; sC.visible = model !== 'sobre'; solo.visible = model === 'targeta'; U.uAo.value = tex[model === 'sobre' ? 'ao_env' : model === 'cofre' ? 'ao_box' : 'blank'] || null; hueTo = K[c] || K.olivera; if (Q[c]) chTo = Q[c]; if (now || calm) { hue = [...hueTo]; ch = [...chTo]; } setHue(); v.wake(); if (lastTxt) v.text(lastTxt); },
      text(o) { lastTxt = o; const b = model === 'cofre', w = opt.res || 1088; const f = () => { if (lastTxt !== o || dead) return; const n = Math.min(b ? 17 : 18.5, 118 / Math.max(o.a.length, o.b.length, 1)); write(tcv, w, Math.round(w * (b ? 1.6 / 1.2 : 1.84 / 1.36)), { ...o, box: b, n }); tt.dispose(); tt.needsUpdate = true; v.wake(); }; f(); Promise.all((FACES[o.l] || FACES.classica).map(q => document.fonts.load(q))).then(f, () => {}); },
      to(g) { goal = calm && !opt.map ? 1 : lim(g); if (mode !== 'follow') mode = 'follow'; if (Math.abs(goal - p) > 1e-5) v.wake(); },
      hold(g) { mode = 'hold'; p = goal = lim(g); v.wake(); },
      play(wait = 0, cb) { done = cb; if (calm || model === 'targeta') { v.hold(1); cb?.(); return; } p = -wait / 1e3 / dur; mode = 'play'; dur = model === 'cofre' ? 4.8 : 4.6; v.wake(); },
      wake() { dirty = true; go(); },
      tick(dt, t) {
        if (dead || !ready || !vis || !W) return false; let mv = dirty; dirty = false;
        if (mode === 'follow') { const d = goal - p; if (Math.abs(d) > 2e-5) { p += calm ? d : d * (1 - Math.exp(-dt * 7.5)); mv = true; } }
        else if (mode === 'play') { p += dt / dur; mv = true; if (p >= 1) { p = 1; mode = 'hold'; done?.(); } }
        let dh = 0; for (let i = 0; i < 3; i++) { const e = hueTo[i] - hue[i]; dh += Math.abs(e); hue[i] += e * (1 - Math.exp(-dt * 8)); ch[i] += (chTo[i] - ch[i]) * (1 - Math.exp(-dt * 8)); } if (dh > 1e-4) { setHue(); mv = true; }
        if (opt.tilt && Math.abs(mx - px) + Math.abs(my - py) > .002) mv = true;
        const live = opt.wind && !calm; if (mv || live) { const pp = p; p = lim(p); render(t); p = pp; }
        // si l'aparell no arriba a 60, baixa una mica la resolució abans que perdre fluïdesa
        if (!Escena.fix && ++seen > 90 && (mv || live)) { if (dt > .0215) slow++; else { slow = Math.max(0, slow - .34); } if (slow > 16 && q > 1) { q = Math.max(1, q * .84); slow = 0; size(true); } }
        opt.onframe?.(lim(p)); return mv || live;
      },
      still(at) { p = lim(at); mode = 'hold'; render(0); }, fit: () => size(true),
      destroy() { dead = true; views.delete(v); io.disconnect(); ro.disconnect(); for (const x of Object.values(tex)) x.dispose(); tt.dispose(); for (const m of Object.values(Ms)) m.dispose(); sc.environment?.dispose(); rt?.dispose(); gl.dispose(); gl.forceContextLoss(); cv.remove(); } };
    function size(f) { const w = box.clientWidth, h = box.clientHeight; if (!w || !h || !f && w === W && h === H) return; W = w; H = h; gl.setPixelRatio(q); gl.setSize(W, H, false); v.wake(); }
    const ro = new ResizeObserver(() => size()); ro.observe(box); size();
    const io = new IntersectionObserver(e => { vis = e.at(-1).isIntersecting; if (vis) v.wake(); }, { rootMargin: '80px' }); io.observe(box);
    cv.addEventListener('webglcontextlost', e => e.preventDefault()); cv.addEventListener('webglcontextrestored', () => v.wake());
    v.ready = need().then(async a => { if (dead) return; Object.keys(ESCENA.maps).forEach((k, i) => tex[k] = load(a[i], REP.includes(k))); const b = document.createElement('canvas'); b.width = b.height = 2; const x = b.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 2, 2); tex.blank = load(b); U.uG.value = tex.gobo; U.uIn.value = tex.ao_in; U.uSol.value = tex.sol; U.uCel.value = tex.cel; for (const m of Object.values(Ms)) if (m.userData.t) m.userData.me.uT.value = tex[m.userData.t]; v.set(model, null, 0); hueTo = hue; 
      try { await gl.compileAsync(sc, cam); } catch {} if (dead) return; ready = true; v.wake(); box.classList.add('live'); });
    views.add(v); return v;
  }
  Vista.ok = true; Vista.write = write; Vista.fix = false; Vista.views = views; return Vista;
})();
