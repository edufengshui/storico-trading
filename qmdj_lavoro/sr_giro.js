// S86 (01/12/2026). Edu 30/11: "se lo Short o il Long e' forte si fermera' solo dove incontra un forte supporto o una forte resistenza".
// Per ogni giorno di mercato di ogni cross (tratti come nascita_trend.js / fanyin_giro.js, soglia 4): il tratto in corso ha DAVANTI un
// livello (supporto se scende, resistenza se sale) entro una giornata? E quel giorno sta vicino al GIRO del tratto (estremo-2 .. estremo+3)?
// Uso: node qmdj_lavoro/sr_giro.js [FMIN 6]
const fs = require('fs'), SR = require('../supporti_resistenze.js'), DIR = require('path').join(__dirname, '..'), H = JSON.parse(fs.readFileSync(DIR + '/full1h.json')).crosses;
const SOG = 4, FMIN = +(process.argv[2] || 6), med = a => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; }, R = [];
for (const c in H) { const days = {}; for (const b of H[c]) (days[b.t.slice(0, 10)] = days[b.t.slice(0, 10)] || []).push(b);
  const ds = Object.keys(days).sort().filter(d => ![0, 6].includes(new Date(d + 'T12:00:00Z').getUTCDay())), C = ds.map(d => days[d][days[d].length - 1].c), Rg = ds.map(d => Math.max(...days[d].map(b => Math.max(b.o, b.c))) - Math.min(...days[d].map(b => Math.min(b.o, b.c))));
  let dir = 0, ext = 60, nato = 60; const piv = [], F = {};
  for (let i = 61; i < ds.length; i++) { const u = med(Rg.slice(i - 60, i));
    if (dir !== 0) F[ds[i]] = { f: Math.abs(C[i - 1] - C[nato]) / u * (Math.sign(C[i - 1] - C[nato]) === dir ? 1 : -1), v: dir };
    if (dir === 0) { if (Math.abs(C[i] - C[60]) > SOG * u) { dir = C[i] > C[60] ? 1 : -1; ext = i; } continue; }
    if ((C[i] - C[ext]) * dir > 0) ext = i; else if ((C[ext] - C[i]) * dir > SOG * u) { piv.push({ i: ext, dir }); dir = -dir; nato = ext; ext = i; } }
  const G = {}; for (const b of piv) for (let j = -2; j <= 3; j++) if (ds[b.i + j]) G[ds[b.i + j]] = b.dir;
  for (const d of ds) { const fz = F[d]; if (!fz) continue; const L = SR.livelli(DIR, c, d); if (!L) continue; const o = fz.v < 0 ? L.supporto : L.resistenza;
    R.push({ d, c, f: fz.f, of: o ? o.forza : -1, od: o ? Math.abs(o.distU) : null, giro: G[d] === fz.v ? 1 : 0 }); } }
const riga = (nome, f) => { const out = [nome.padEnd(54)]; for (const per of [d => d < '2024', d => d >= '2024']) { const a = R.filter(r => per(r.d) && f(r)), n = a.length, w = a.filter(r => r.giro).length; out.push((n ? (100 * w / n).toFixed(1) : '-').padStart(5) + '% (' + String(n).padStart(5) + ')'); } console.log(out.join(' · ')); };
console.log('giorni-cross col tratto in corso:', R.length, '— percentuale di giorni VICINI AL GIRO del tratto; prima del 2024 · dal 2024');
for (const [tit, base] of [['TUTTI I GIORNI', r => true], ['TRATTO CARICO (forza >= ' + FMIN + ')', r => r.f >= FMIN]]) { console.log(tit);
  riga('  tutti', base); riga('  nessun livello davanti entro una giornata', r => base(r) && r.of < 0);
  for (const [a, b] of [[0, 1], [1, 2], [2, 3], [3, 5], [5, 99]]) riga('  livello davanti, forza ' + a + '-' + b, r => base(r) && r.of >= a && r.of < b);
  riga('  livello davanti forza >=3 entro un quarto di giornata', r => base(r) && r.of >= 3 && r.od < .25); }
