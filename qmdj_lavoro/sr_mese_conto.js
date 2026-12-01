// S86 (01/12/2026). Livelli sui corpi delle candele mensili (Edu: "Vedo supporti forti qui fra gennaio e febbraio 2020"): col trend che ha
// davanti (o sotto i piedi) una fascia mensile, il mercato segue? E con la carta fan yin? Base /tmp/sr_fy.json (sr_fanyin.js). Dal 2021
// (prima i mesi sono troppo pochi: lo storico parte da febbraio 2020). Uso: node qmdj_lavoro/sr_mese_conto.js
// CROSS=EURUSD DAL=2020 limita il conto a un cross (per i cross con la storia lunga in mensile/<CROSS>.csv).
const SR = require('../supporti_resistenze.js'), DIR = require('path').join(__dirname, '..'), R = require('/tmp/sr_fy.json').filter(r => r.d >= (process.env.DAL || '2021') && (!process.env.CROSS || r.c === process.env.CROSS));
for (const r of R) { const L = SR.livelliMese(DIR, r.c, r.d), o = L && (r.tr === 'SHORT' ? L.supporto : L.resistenza); r.mf = o ? o.forza : -1; r.md = o ? o.dentro : false; }
const riga = (nome, f) => { const out = [nome.padEnd(62)]; for (const per of [d => d < '2024', d => d >= '2024']) { const a = R.filter(r => per(r.d) && f(r)), n = a.length, a5 = a.filter(r => r.contro5 != null);
    out.push('segue ' + (n ? (100 * a.filter(r => r.segue).length / n).toFixed(0) : '-').padStart(3) + '%  giro ' + (n ? (100 * a.filter(r => r.giro).length / n).toFixed(0) : '-').padStart(3) + '%  contro a 5 gg ' + (a5.length ? (100 * a5.filter(r => r.contro5).length / a5.length).toFixed(0) : '-').padStart(3) + '% (' + String(n).padStart(4) + ')'); } console.log(out.join(' · ')); };
console.log('carte dal ' + (process.env.DAL || '2021') + ':', R.length, '; fino al 2023 · dal 2024');
riga('tutte', r => true); riga('nessuna fascia mensile davanti', r => r.mf < 0);
for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 99]]) riga('fascia mensile davanti, forza ' + a + '-' + b, r => r.mf >= a && r.mf < b);
riga('prezzo DENTRO la fascia mensile, forza >= 2', r => r.md && r.mf >= 2);
riga('FAN YIN', r => r.fy); riga('fan yin + nessuna fascia mensile', r => r.fy && r.mf < 0);
riga('fan yin + fascia mensile davanti (ogni forza)', r => r.fy && r.mf >= 0);
riga('fan yin + fascia mensile forza >= 2', r => r.fy && r.mf >= 2);
riga('fan yin + fascia mensile forza >= 3', r => r.fy && r.mf >= 3);
riga('fan yin + prezzo dentro la fascia mensile', r => r.fy && r.md);
