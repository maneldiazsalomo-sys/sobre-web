// Els dissenys de les bodes. Cada un porta la seva composició (css/dissenys.css), la seva tinta i el sobre que hi fa joc.
const DISSENYS = {
  olivera: { n: 'Olivo', t: '#34412c', c: '#7d8b62', f: '#e6e9df', art: 'olivera' },
  magnolia: { n: 'Magnolia', t: '#8a1f47', c: '#d497a4', f: '#f5e6ea', art: 'magnolia' },
  ratlles: { n: 'Rayas', t: '#c2452d', c: '#e6b98f', f: '#f7ebdf' },
  iris: { n: 'Iris', t: '#24408a', c: '#7d9ac2', f: '#e2e9f3', art: 'iris' },
  rosa: { n: 'Rosa', t: '#3f4a35', c: '#c4687a', f: '#f3e4e4', art: 'rosa' },
  cartell: { n: 'Cartel', t: '#2246b8', c: '#e8b542', f: '#f6edd6' },
  ametller: { n: 'Almendro', t: '#5d2f3a', c: '#6d2536', f: '#ece4e3', art: 'ametller' },
  monograma: { n: 'Monograma', t: '#25314b', c: '#2b3a59', f: '#e3e6ec' } };
// Les invitacions d'abans portaven només una lletra
const disseny = l => DISSENYS[l] ? l : { ma: 'olivera', cartell: 'cartell', retro: 'ratlles', fina: 'ametller', classica: 'monograma' }[l] || 'olivera';
const SOBRES = { '#7d8b62': 'Salvia', '#7d9ac2': 'Cielo', '#d497a4': 'Rosa', '#c4687a': 'Frambuesa', '#6d2536': 'Vino', '#e6b98f': 'Melocotón', '#e8b542': 'Mostaza', '#2b3a59': 'Noche' };
