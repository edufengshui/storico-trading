// S86 (01/12/2026). Conto sui sei anni: con un supporto forte sotto (trend SHORT) o una resistenza forte sopra (trend LONG) entro una
// giornata di cammino, il mercato segue meno il trend? Base: /tmp/dump.json (misura_vivo.js su full1h.json). Uso: node qmdj_lavoro/sr_conto.js
const SR = require('../supporti_resistenze.js'), C = require('/tmp/dump.json'), DIR = require('path').join(__dirname, '..');
const R = []; for (const x of C) { const L = SR.livelli(DIR, x.cross, x.date); if (!L) continue;
  const ost = x.trend === 'SHORT' ? L.supporto : L.resistenza, sp = x.trend === 'SHORT' ? L.resistenza : L.supporto;
  R.push({ x, L, ost, sp, segue: x.real === x.trend, m: x.real === x.trend ? x.move : -x.move }); }
require('fs').writeFileSync('/tmp/sr.json', JSON.stringify(R.map(r => ({ d: r.x.date, c: r.x.cross, tr: r.x.trend, real: r.x.real, move: r.x.move, li: r.x.liDir, lf: r.x.liForza, of: r.ost ? r.ost.forza : 0, od: r.ost ? Math.abs(r.ost.distU) : null, ot: r.ost ? r.ost.tocchi : 0, sf: r.sp ? r.sp.forza : 0, sd: r.sp ? Math.abs(r.sp.distU) : null }))));
const riga = (nome, f) => { const out = [nome.padEnd(58)]; for (const per of [d => d < '2024', d => d >= '2024']) { const a = R.filter(r => per(r.x.date) && f(r)), n = a.length, w = a.filter(r => r.segue).length, p = a.reduce((s, r) => s + r.m, 0);
    out.push((n ? (100 * w / n).toFixed(1) : '-').padStart(5) + '% (' + String(n).padStart(4) + ') ' + ((p > 0 ? '+' : '') + p).padStart(6) + ' pip'); } console.log(out.join(' · ')); };
console.log('carte', R.length, '— "segue" = il mercato ha seguito il trend EMA; prima del 2024 · dal 2024');
riga('tutte', r => true);
riga('OSTACOLO (supporto se SHORT, resistenza se LONG): nessuno', r => !r.ost);
for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 5], [5, 99]]) riga('ostacolo entro una giornata, forza ' + a + '-' + b, r => r.ost && r.ost.forza >= a && r.ost.forza < b);
for (const [a, b] of [[0, .25], [.25, .5], [.5, 1]]) riga('ostacolo forza >=2, distanza ' + a + '-' + b + ' giornate', r => r.ost && r.ost.forza >= 2 && Math.abs(r.ost.distU) >= a && Math.abs(r.ost.distU) < b);
riga('ALLE SPALLE: nessun livello', r => !r.sp);
for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 99]]) riga('livello alle spalle, forza ' + a + '-' + b, r => r.sp && r.sp.forza >= a && r.sp.forza < b);
riga('ostacolo >=2 e niente (o <1) alle spalle', r => r.ost && r.ost.forza >= 2 && (!r.sp || r.sp.forza < 1));
riga('spalle >=2 e niente (o <1) davanti', r => r.sp && r.sp.forza >= 2 && (!r.ost || r.ost.forza < 1));
