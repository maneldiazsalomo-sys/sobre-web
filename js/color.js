// Els colors. Quatre estan filmats; qualsevol altre es tenyeix en directe damunt de la presa d'olivera.
const COL = { olivera: ['Olivo', '#7f9a2b'], argila: ['Arcilla', '#c2483a'], mar: ['Mar', '#3f78bd'], sorra: ['Arena', '#dfae52'] };
const MESCOL = { '#eb9fb4': 'Rosa', '#a38fd0': 'Lavanda', '#8fc4bd': 'Agua', '#e8743b': 'Mandarina', '#1f5140': 'Bosque', '#25335f': 'Noche', '#6d1f33': 'Vino', '#f1e9da': 'Crudo' };
const esHex = c => /^#[0-9a-f]{6}$/i.test(c), hexDe = c => COL[c]?.[1] || c, nomColor = c => (COL[c]?.[0] || (typeof FILS !== 'undefined' && FILS?.[c]) || (typeof SOBRES !== 'undefined' && SOBRES[c]) || MESCOL[c] || `color ${c}`).toLowerCase();
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), aHex = a => '#' + a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
const llum = h => { const [r, g, b] = rgb(h).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
// El mateix color, enfosquit fins que s'hi llegeixi bé
const fosc = (h, min = 4.8, fons = '#ffffff') => { let c = rgb(h); const F = llum(fons) + .05; for (let i = 0; i < 60 && F / (llum(aHex(c)) + .05) < min; i++) c = c.map(v => v * .95); return aHex(c); };
const hsv = h => { const [r, g, b] = rgb(h).map(v => v / 255), x = Math.max(r, g, b), d = x - Math.min(r, g, b), t = !d ? 0 : x === r ? ((g - b) / d + 6) % 6 : x === g ? (b - r) / d + 2 : (r - g) / d + 4; return [t * 60, x ? d / x : 0, x]; };
const deHsv = (h, s, v) => aHex([5, 3, 1].map(n => { const k = (n + h / 60) % 6; return 255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))); }));
const filmat = c => { if (COL[c]) return c; const a = rgb(c); return Object.keys(COL).sort((x, y) => { const d = k => rgb(COL[k][1]).reduce((t, v, i) => t + (v - a[i]) ** 2, 0); return d(x) - d(y); })[0]; };

// On és el segell a cada fotograma de sobre-olivera.mp4 (720 × 1280, 24 per segon)
const SEGELL = [[354,642],[348,654],[338,666],[330,672],[328,668],[328,666],[330,666],[330,664],[332,664],[334,666],[334,668],[334,674],[338,676],[343,682],[346,686],[346,684],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[0,0],[355,734],[357,760],[359,772],[361,772],[362,766],[359,765],[358,768],[352,774],[350,786],[352,804],[352,810],[354,813],[353,809],[350,805],[344,802],[338,802],[334,805],[334,816],[334,827],[335,840],[333,842],[328,844],[323,846],[315,850],[308,848],[286,837],[0,0],[0,0],[0,0],[0,0],[336,766],[350,770],[356,774],[354,786],[352,790],[352,790],[352,790],[348,790],[348,790]];
const cera = f => { const n = f.videoWidth ? Math.min(114, Math.floor(f.currentTime * 24 + .01)) : /-0\.webp/.test(f.currentSrc || f.src) ? 0 : 99, p = SEGELL[n]; return p && p[0] ? [...p, ...(n < 40 ? [61.5, 61.5] : n < 67 ? [56, 51.5] : [33.5, 33.5])] : [0, 0, 0, 0]; };

const Tint = (() => {
  const cv = document.createElement('canvas'); let gl, U, mort = false;
  const FS = `precision highp float;varying vec2 u;uniform sampler2D t;uniform vec3 c;uniform vec4 w;uniform float r,q;uniform vec2 z;uniform vec4 o;uniform float vi;
  float sm(float a,float b,float x){return smoothstep(a,b,x);}
  vec3 hs(vec3 a){float x=max(a.r,max(a.g,a.b)),d=x-min(a.r,min(a.g,a.b)),h=0.;
  if(d>.0001){if(x==a.r)h=mod((a.g-a.b)/d,6.);else if(x==a.g)h=(a.b-a.r)/d+2.;else h=(a.r-a.g)/d+4.;h*=60.;}return vec3(h,x>0.?d/x:0.,x);}
  float baix=1.;
  float ma(vec3 v){float h=v.x,l=mix(baix,1.,sm(.22,.36,v.z));if(h<100.)h+=13.*(1.-sm(.12,.34,v.z));return sm(w.x,w.y,h)*(1.-sm(150.,170.,h))*sm(w.z*l,w.w*l,v.y);}
  float va(vec2 p){vec3 a=texture2D(t,u+p*z).rgb;return max(a.r,max(a.g,a.b));}
  float ve(vec2 p){return ma(hs(texture2D(t,u+p*z).rgb));}
  void main(){baix=o.z>0.&&u.y>.5&&u.y<.82?.4:1.;vec3 a=texture2D(t,u).rgb,v=hs(a);float x=v.z,s=v.y,h0=v.x,h=h0,m=ma(v);
  // quadradets que deixa la compressió del vídeo: si tot el voltant és tela, també ho és
  if(m<.95&&h0>30.&&h0<100.){float n=(ve(vec2(18.,0.))+ve(vec2(-18.,0.))+ve(vec2(0.,18.))+ve(vec2(0.,-18.))+ve(vec2(12.,12.))+ve(vec2(-12.,12.))+ve(vec2(12.,-12.))+ve(vec2(-12.,-12.)))/8.;m=max(m,sm(.55,.8,n));
  float y=h0+13.*(1.-sm(.12,.34,x));m=max(m,sm(.18,.4,n)*sm(w.x-11.,w.x-3.,y)*sm(w.z,w.w,s));}
  // a l'ombra més fosca el to ja no es distingeix: mana el que hi ha al voltant
  if(m<.95&&x<.3&&s>.05&&h0<110.){float n=0.;for(int i=0;i<5;i++){float a=float(i)*1.2566;vec2 d=vec2(cos(a),sin(a));n+=ve(d*9.)+ve(d*20.);}m=max(m,sm(.34,.5,n/10.)*(1.-sm(.2,.3,x))*sm(24.,32.,h0+(s<.12?40.:0.)));}
  // la cera no es tenyeix mai, ni la vora on s'hi reflecteix la tela
  float ce=0.;if(o.z>0.)ce=1.-sm(.97,1.03,length((u/z-o.xy)/o.zw));m*=1.-ce;
  // l'ombra dura del sol, més fina: es dobla la llum on la tela és fosca, però les línies primes dels plecs es queden
  float k=x/r,li=0.;if(m>0.&&k<.9)for(int i=0;i<4;i++){float a=float(i)*.7854;vec2 d=vec2(cos(a),sin(a))*4.;li=max(li,min(va(d),va(-d)));}
  float f=mix(.52+.48*k,k,max(sm(.62,.85,li/r),sm(.74,.9,k)));if(vi>0.&&k<.9&&m>0.&&u.y<.74){float n=0.;for(int i=0;i<6;i++){float a=float(i)*1.0472;vec2 d=vec2(cos(a),sin(a));n+=ve(d*10.)+ve(d*26.);}f=mix(f,k,vi*(1.-sm(.6,.98,n/12.))*(1.-sm(.66,.74,u.y)));} // vora els dits en moviment, l'ombra es queda fosca
  k=k<1.?f:k;float l=dot(c,vec3(.3,.59,.11));k=mix(k,pow(k,.8),sm(.5,.9,l));
  vec3 o=c*min(k,1.)+(1.-c)*max(k-1.,0.)*.42;o+=(1.-l)*(1.-l)*.05*k;
  // vora de dits i cera: s'hi treu el reflex verd de la tela
  float g=ce>.5&&s>.25&&h0>20.&&h0<90.?37.+(h0-45.)*.25:h0>32.&&h0<75.?mix(h0,32.+(h0-32.)*q,sm(.22,.42,s)):h0;vec3 e=clamp(abs(mod(g/60.+vec3(0.,4.,2.),6.)-3.)-1.,0.,1.);
  if(g!=h0)a=min(x*(ce>.5&&s>.25?1.16:1.),1.)*mix(vec3(1.),e,ce>.5?s*.9:s);gl_FragColor=vec4(mix(a,o,m),1.);}`;
  const inicia = () => { gl = cv.getContext('webgl', { preserveDrawingBuffer: true, premultipliedAlpha: false }); if (!gl) throw 0; const p = gl.createProgram();
    for (const [t, q] of [[gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x+1.,1.-p.y)*.5;gl_Position=vec4(p,0.,1.);}'], [gl.FRAGMENT_SHADER, FS]]) { const x = gl.createShader(t); gl.shaderSource(x, q); gl.compileShader(x); gl.attachShader(p, x); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw 0; gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const l = gl.getAttribLocation(p, 'p'); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); U = Object.fromEntries(['c', 'w', 'r', 'q', 'z', 'o', 'vi'].map(n => [n, gl.getUniformLocation(p, n)])); };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); gl = null; });
  // Pinta `src` (imatge o vídeo) amb el color `c` dins del llenç 2D `on`. Torna false si aquest navegador no pot.
  const pinta = (src, m, c, on) => { const W = src.videoWidth || src.naturalWidth, H = src.videoHeight || src.naturalHeight; if (mort || !W) return !mort; try { if (!gl || gl.isContextLost()) inicia(); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } gl.viewport(0, 0, W, H); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, src);
      gl.uniform3fv(U.c, rgb(c).map(v => v / 255)); gl.uniform4fv(U.w, m === 'cofre' ? [50, 57, .18, .34] : [50, 60, .14, .3]); gl.uniform2f(U.z, 1 / W, 1 / H); gl.uniform1f(U.r, m === 'cofre' ? .47 : .58); gl.uniform1f(U.q, m === 'cofre' ? .7 : .3); gl.uniform1f(U.vi, m === 'sobre' && src.videoWidth ? Math.max(0, Math.min(1, src.currentTime * 3 - .6)) : 0); gl.uniform4fv(U.o, m === 'sobre' ? cera(src) : [0, 0, 0, 0]); gl.drawArrays(gl.TRIANGLES, 0, 3); if (on.width !== W || on.height !== H) { on.width = W; on.height = H; } on.getContext('2d').drawImage(cv, 0, 0); return true; } catch { mort = true; return false; } };
  return { pinta, get va() { if (!mort && !gl) try { inicia(); } catch { mort = true; } return !mort; } };
})();

// Els colors que més manen en una foto. Es calculen aquí mateix: la foto no surt del dispositiu.
function colorsDe(img, n = 5) { const c = document.createElement('canvas'), k = 72 / Math.max(img.width, img.height); c.width = Math.max(1, img.width * k); c.height = Math.max(1, img.height * k); const x = c.getContext('2d'); x.drawImage(img, 0, 0, c.width, c.height); const d = x.getImageData(0, 0, c.width, c.height).data, B = new Map();
  for (let i = 0; i < d.length; i += 4) { const q = [d[i], d[i + 1], d[i + 2]], id = q.map(v => v >> 4).join(), b = B.get(id) || [0, 0, 0, 0]; q.forEach((v, j) => b[j] += v); b[3]++; B.set(id, b); }
  const L = [...B.values()].map(b => { const q = b.slice(0, 3).map(v => v / b[3]), mx = Math.max(...q), sat = mx ? (mx - Math.min(...q)) / mx : 0; return [q, Math.sqrt(b[3]) * (.25 + sat) * (mx > 40 ? 1 : .2)]; }).sort((a, b) => b[1] - a[1]), R = [];
  for (const [q] of L) { if (R.every(r => Math.hypot(...r.map((v, j) => v - q[j])) > 62)) R.push(q); if (R.length === n) break; } return R.map(aHex); }

// La paleta: es passa el dit i el sobre canvia. fer(color, deixat)
function Paleta(box, fer) {
  box.classList.add('pal'); box.innerHTML = '<div class="camp" tabindex="0" role="application" aria-label="Paleta. Muévete con las flechas para elegir el color"><i></i></div>'; const f = box.firstChild, p = f.firstChild; let x = .95, y = .4;
  const col = () => y < .5 ? deHsv(x * 359, .12 + y * 1.5, 1 - y * .16) : deHsv(x * 359, .87 - (y - .5) * .3, .92 - (y - .5) * 1.55), posa = () => { Object.assign(p.style, { left: x * 100 + '%', top: y * 100 + '%', background: col() }); };
  const G = document.createElement('canvas'); G.width = 60; G.height = 30; const g = G.getContext('2d'), x0 = x, y0 = y; for (let i = 0; i < 60; i++) for (let j = 0; j < 30; j++) { x = i / 59; y = j / 29; g.fillStyle = col(); g.fillRect(i, j, 1, 1); } x = x0; y = y0; f.style.backgroundImage = `url(${G.toDataURL()})`; posa();
  let baix = false; const mou = (e, fi) => { const r = f.getBoundingClientRect(); x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)); y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height)); posa(); fer(col(), fi); };
  f.onpointerdown = e => { baix = true; f.setPointerCapture(e.pointerId); mou(e, false); }; f.onpointermove = e => baix && mou(e, false); f.onpointerup = e => { if (baix) { baix = false; mou(e, true); } }; f.onpointercancel = () => { if (baix) { baix = false; fer(col(), true); } };
  f.onkeydown = e => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); x = Math.max(0, Math.min(1, x + d[0] * .02)); y = Math.max(0, Math.min(1, y + d[1] * .04)); posa(); fer(col(), true); };
  return { mostra(c) { if (baix || c === col()) return; const [h, s, v] = hsv(hexDe(c)); x = h / 359; y = v < .9 ? Math.min(1, .5 + (.92 - v) / 1.55) : Math.max(0, Math.min(.5, (s - .12) / 1.5)); posa(); p.style.background = hexDe(c); } };
}
