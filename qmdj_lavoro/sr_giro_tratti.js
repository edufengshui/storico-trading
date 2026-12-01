// S86 (01/12/2026). Seconda definizione, piu' da "grafico giornaliero": i livelli sono solo i GRANDI punti di svolta, cioe' gli estremi dei
// tratti passati (dove un trend e' nato / finito, soglia 4 escursioni), usati solo dopo che il giro e' stato confermato.
// Domande: col tratto in corso che ha davanti (entro DIST escursioni) un vecchio estremo, a) il giorno sta vicino al giro del tratto?
// b) il mercato quel giorno va col tratto? Uso: node qmdj_lavoro/sr_giro_tratti.js [FMIN 6]
const fs = require('fs'), DIR = require('path').join(__dirname, '..'), H = JSON.parse(fs.readFileSync(DIR + '/full1h.json')).crosses;
const SOG = 4, FMIN = +(process.argv[2] || 6), med = a => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; }, R = [];
for (const c in H) { const days = {}; for (const b of H[c]) (days[b.t.slice(0, 10)] = days[b.t.slice(0, 10)] || []).push(b);
  const ds = Object.keys(days).sort().filter(d => ![0, 6].includes(new Date(d + 'T12:00:00Z').getUTCDay())), C = ds.map(d => days[d][days[d].length - 1].c), O = ds.map(d => days[d][0].o),
    HI = ds.map(d => Math.max(...days[d].map(b => Math.max(b.o, b.c)))), LO = ds.map(d => Math.min(...days[d].map(b => Math.min(b.o, b.c)))), Rg = ds.map((d, i) => HI[i] - LO[i]);
  let dir = 0, ext = 60, nato = 60; const piv = [], F = {}, U = {};
  for (let i = 61; i < ds.length; i++) { const u = med(Rg.slice(i - 60, i)); U[i] = u;
    if (dir !== 0) F[i] = { f: Math.abs(C[i - 1] - C[nato]) / u * (Math.sign(C[i - 1] - C[nato]) === dir ? 1 : -1), v: dir };
    if (dir === 0) { if (Math.abs(C[i] - C[60]) > SOG * u) { dir = C[i] > C[60] ? 1 : -1; ext = i; } continue; }
    if ((C[i] - C[ext]) * dir > 0) ext = i; else if ((C[ext] - C[i]) * dir > SOG * u) { piv.push({ i: ext, dir, conf: i, p: dir > 0 ? HI[ext] : LO[ext] }); dir = -dir; nato = ext; ext = i; } }
  const G = {}; for (const b of piv) for (let j = -2; j <= 3; j++) G[b.i + j] = b.dir;
  for (let i = 61; i < ds.length; i++) { const fz = F[i]; if (!fz) continue; const u = U[i], px = O[i];
    const noti = piv.filter(b => b.conf < i), dav = noti.map(b => ({ dU: (b.p - px) / u * fz.v, eta: i - b.i })).filter(x => x.dU > -0.25);   // davanti nel verso del tratto (o appena superato)
    const n1 = dav.filter(x => x.dU <= 1).length, n05 = dav.filter(x => x.dU <= .5).length, rec = dav.filter(x => x.dU <= 1 && x.eta <= 500).length;
    const m = (C[i] - O[i]) * fz.v; R.push({ d: ds[i], c, f: fz.f, n1, n05, rec, giro: G[i] === fz.v ? 1 : 0, col: m > 0 ? 1 : 0 }); } }
const riga = (nome, f) => { const out = [nome.padEnd(58)]; for (const per of [d => d < '2024', d => d >= '2024']) { const a = R.filter(r => per(r.d) && f(r)), n = a.length; out.push('giro ' + (n ? (100 * a.filter(r => r.giro).length / n).toFixed(1) : '-').padStart(5) + '%  va col tratto ' + (n ? (100 * a.filter(r => r.col).length / n).toFixed(1) : '-').padStart(5) + '% (' + String(n).padStart(5) + ')'); } console.log(out.join(' · ')); };
console.log('giorni-cross col tratto in corso:', R.length, '; prima del 2024 · dal 2024');
for (const [tit, base] of [['TUTTI I GIORNI', r => true], ['TRATTO CARICO (forza >= ' + FMIN + ')', r => r.f >= FMIN]]) { console.log(tit);
  riga('  tutti', base); riga('  nessun vecchio estremo davanti entro una giornata', r => base(r) && r.n1 === 0);
  riga('  1 vecchio estremo davanti entro una giornata', r => base(r) && r.n1 === 1); riga('  2 o piu\' entro una giornata', r => base(r) && r.n1 >= 2);
  riga('  almeno 1 entro mezza giornata', r => base(r) && r.n05 >= 1); riga('  almeno 1 entro una giornata, degli ultimi due anni', r => base(r) && r.rec >= 1); }
