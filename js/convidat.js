// Pàgina del convidat: la invitació desada, i prou. El nom del convidat ve darrere del #, que no arriba al servidor.
{ const D = JSON.parse(document.getElementById('dades').textContent), v = Invite(document.getElementById('full')); let per = ''; try { per = decodeURIComponent((/^#per=(.*)$/.exec(location.hash) || [])[1] || '').slice(0, 28); } catch {}
  v.render({ ...D.dades, per: D.dades.m === 'targeta' ? '' : per }, D.vista, D.fotos); v.closed(); compta('oberta'); }
