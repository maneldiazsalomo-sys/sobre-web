// L'enllaç de prova: la invitació viatja dins del mateix enllaç, darrere del #, que el navegador no envia a cap servidor.
const tracat = l => { if (l.length < 2) return `M${l[0][0]} ${l[0][1]}L${l[0][0] + .5} ${l[0][1]}`; let d = `M${l[0][0]} ${l[0][1]}`; for (let i = 1; i < l.length - 1; i++) d += `Q${l[i][0]} ${l[i][1]} ${((l[i][0] + l[i + 1][0]) / 2).toFixed(1)} ${((l[i][1] + l[i + 1][1]) / 2).toFixed(1)}`; const z = l[l.length - 1]; return d + `L${z[0]} ${z[1]}`; };
const Enllac = (() => {
  // La firma es desa com a passos curts: una lletra per a cada moviment en x i en y
  const plega = sig => sig.split('M').slice(1).map(t => { const n = t.match(/^[^LQC]+|[LQC][^LQC]+/g).map(p => p.replace(/^[LQC]/, '').trim().split(/\s+/).map(Number)).map(p => p.length === 6 ? p.slice(4) : p.slice(0, 2)); const [a, b] = n[0].map(Math.round); let x = a, y = b, o = String(a).padStart(3, '0') + String(b).padStart(3, '0');
    n.slice(1).forEach((p, i, L) => { if (Math.hypot(p[0] - x, p[1] - y) < 8 && i < L.length - 1) return; const k = Math.ceil(Math.max(Math.abs(p[0] - x), Math.abs(p[1] - y)) / 44) || 1, x0 = x, y0 = y; for (let j = 1; j <= k; j++) { const X = Math.round(x0 + (p[0] - x0) * j / k), Y = Math.round(y0 + (p[1] - y0) * j / k); o += String.fromCharCode(80 + X - x, 80 + Y - y); x = X; y = Y; } }); return o; });
  const desplega = L => L.map(o => { let x = +o.slice(0, 3), y = +o.slice(3, 6); const l = [[x, y]]; for (let i = 6; i + 1 < o.length; i += 2) l.push([x += o.charCodeAt(i) - 80, y += o.charCodeAt(i + 1) - 80]); return tracat(l); }).join('');
  const b64 = u => btoa(Array.from(u, c => String.fromCharCode(c)).join('')).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), de64 = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
  const passa = async (u, S) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new S('deflate-raw'))).arrayBuffer());
  return {
    async fes(s, base) { const o = {}; for (const k in s) if (!['sig', 'xs', 'xk', 'xt'].includes(k) && JSON.stringify(s[k]) !== JSON.stringify(base[k])) o[k] = s[k]; if (s.sig && s.m !== 'targeta') try { o.f = plega(s.sig); } catch {} const u = new TextEncoder().encode(JSON.stringify(o)); try { return 'z' + b64(await passa(u, CompressionStream)); } catch { return 'p' + b64(u); } },
    async llegeix(t) { let u = de64(t.slice(1)); if (t[0] === 'z') u = await passa(u, DecompressionStream); const o = JSON.parse(new TextDecoder().decode(u)); if (Array.isArray(o.f)) o.sig = desplega(o.f); delete o.f; return o; },
    // Fora de la web (per exemple, a la còpia privada) l'enllaç ha d'apuntar a la web de prova
    get arrel() { return CONFIG.servidor ? `${location.origin}/${CARPETA}` : /(^|\.)github\.io$|^localhost$|^127\./.test(location.hostname) ? location.origin + location.pathname : 'https://maneldiazsalomo-sys.github.io/sobre-web/' + CARPETA; },
    get rebut() { const m = /^#i=([zp][\w-]+)(?:&per=([^&]*))?/.exec(location.hash); let per = ''; try { per = decodeURIComponent(m?.[2] || '').slice(0, 28); } catch {} return m && { t: m[1], per }; } };
})();
