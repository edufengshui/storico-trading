// S86 (01/12/2026). Due conti sui trade di Lio (Leggo io), prima del 2024 · dal 2024:
// 1) Lio che entra VERSO un livello (short con supporto sotto / long con resistenza sopra entro una giornata) vince meno?
// 2) USCITA AL LIVELLO: se durante la giornata il prezzo tocca il livello si chiude li', altrimenti alle 21. Confronto col tenere fino alle 21.
// Entrata all'apertura delle 00:00 come nella base. Lo storico non ha massimi e minimi veri: il tocco si vede su aperture e chiusure orarie.
const SR = require('../supporti_resistenze.js'), C = require('/tmp/dump.json'), DIR = require('path').join(__dirname, '..');
const G = {}; const bars = (c, d) => { if (!G[c]) { G[c] = {}; const f = JSON.parse(require('fs').readFileSync(DIR + '/full1h.json')).crosses[c]; for (const b of f) (G[c][b.t.slice(0, 10)] = G[c][b.t.slice(0, 10)] || []).push(b); } return G[c][d] || []; };
const R = [];
for (const x of C) { if (!x.liDir) continue; const L = SR.livelli(DIR, x.cross, x.date); if (!L) continue;
  const o = x.liDir === 'SHORT' ? L.supporto : L.resistenza, tieni = x.liDir === x.real ? x.move : -x.move; let esce = tieni, toccato = false;
  if (o) { const B = bars(x.cross, x.date).filter(b => b.t.slice(11, 13) <= '21'), lim = o.livello;
    for (const b of B) { const hi = Math.max(b.o, b.c), lo = Math.min(b.o, b.c); if (x.liDir === 'SHORT' ? lo <= lim : hi >= lim) { toccato = true; break; } }
    if (toccato) esce = Math.abs(o.dist); }
  R.push({ x, o, tieni, esce, toccato }); }
const riga = (nome, f) => { const out = [nome.padEnd(50)]; for (const per of [d => d < '2024', d => d >= '2024']) { const a = R.filter(r => per(r.x.date) && f(r)), n = a.length, w = a.filter(r => r.tieni > 0).length, p = a.reduce((s, r) => s + r.tieni, 0), q = a.reduce((s, r) => s + r.esce, 0), t = a.filter(r => r.toccato).length;
    out.push((n ? (100 * w / n).toFixed(1) : '-').padStart(5) + '% (' + String(n).padStart(4) + ') fino alle 21 ' + ((p > 0 ? '+' : '') + p).padStart(6) + ' | uscita al livello ' + ((q > 0 ? '+' : '') + q).padStart(6) + ' (toccato ' + t + ')'); } console.log(out.join(' · ')); };
console.log('trade di Lio', R.length);
riga('tutti', r => true); riga('nessun livello davanti entro una giornata', r => !r.o);
for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 5], [5, 99]]) riga('livello davanti, forza ' + a + '-' + b, r => r.o && r.o.forza >= a && r.o.forza < b);
for (const [a, b] of [[0, .25], [.25, .5], [.5, 1]]) riga('livello davanti forza >=2, distanza ' + a + '-' + b, r => r.o && r.o.forza >= 2 && Math.abs(r.o.distU) >= a && Math.abs(r.o.distU) < b);
