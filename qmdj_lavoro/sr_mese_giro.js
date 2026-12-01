// S86 (01/12/2026). Il giro su 3-5 giorni, sui nove cross con la storia mensile lunga (mensile/<CROSS>.csv esportati da MT4 da Edu).
// Domanda: quando il prezzo sta DENTRO una fascia mensile (corpi delle candele, livelliMese) e la carta e' fan yin, nei giorni dopo il prezzo
// va contro il trend piu' del solito? Base /tmp/sr_fy.json (NODE_PATH=node_modules node qmdj_lavoro/sr_fanyin.js, che scrive d3 e d5:
// chiusura del 3o e del 5o giorno meno l'apertura della carta, in giornate di cammino, col segno POSITIVO = contro il trend).
// Misure: contro a 3 gg, contro a 5 gg, "giro vero" = contro il trend di almeno una giornata intera a 5 gg, media di d5.
// Uso: node qmdj_lavoro/sr_mese_giro.js   (DAL=2020 di default; FORZA=2 cambia la soglia della fascia "forte")
const SR = require('../supporti_resistenze.js'), DIR = require('path').join(__dirname, '..');
const R = require('/tmp/sr_fy.json').filter(r => r.d >= (process.env.DAL || '2020') && r.d5 != null && r.d3 != null), FZ = +(process.env.FORZA || 2);
for (const r of R) { const L = SR.livelliMese(DIR, r.c, r.d), o = L && (r.tr === 'SHORT' ? L.supporto : L.resistenza); r.mf = o ? o.forza : -1; r.md = !!(o && o.dentro); r.mp = o ? o.pip : null; }
const pc = (a, f) => a.length ? (100 * a.filter(f).length / a.length).toFixed(0).padStart(3) + '%' : '   -';
const riga = (nome, f) => { const out = [nome.padEnd(58)];
  for (const per of [d => d < '2024', d => d >= '2024']) { const a = R.filter(r => per(r.d) && f(r));
    out.push('contro 3gg ' + pc(a, r => r.d3 > 0) + '  5gg ' + pc(a, r => r.d5 > 0) + '  giro vero ' + pc(a, r => r.d5 > 1) + '  media ' + (a.length ? (a.reduce((s, r) => s + r.d5, 0) / a.length).toFixed(2) : '-').padStart(5) + ' (' + String(a.length).padStart(4) + ')'); }
  console.log(out.join(' · ')); };
console.log('carte dal ' + (process.env.DAL || '2020') + ':', R.length, '; fino al 2023 · dal 2024. Positivo = contro il trend (in giornate)');
riga('tutte', r => true);
riga('prezzo DENTRO la fascia mensile (ogni forza)', r => r.md);
riga('prezzo dentro, forza >= ' + FZ, r => r.md && r.mf >= FZ);
riga('fascia mensile davanti, non dentro', r => !r.md && r.mf >= 0);
riga('FAN YIN (tutti)', r => r.fy);
riga('fan yin, prezzo NON dentro la fascia', r => r.fy && !r.md);
riga('fan yin + prezzo dentro la fascia', r => r.fy && r.md);
riga('fan yin + prezzo dentro, forza >= ' + FZ, r => r.fy && r.md && r.mf >= FZ);
riga('fan yin + prezzo dentro, forza < ' + FZ, r => r.fy && r.md && r.mf < FZ);
riga('fan yin totale + prezzo dentro', r => r.fy === 'T' && r.md);
riga('"possibile giro" + prezzo dentro', r => r.giroV && r.md);
riga('non fan yin + prezzo dentro', r => !r.fy && r.md);
if (process.env.CROSSES) for (const c of [...new Set(R.map(r => r.c))].sort()) riga('  ' + c + ': fan yin + prezzo dentro', r => r.c === c && r.fy && r.md);
