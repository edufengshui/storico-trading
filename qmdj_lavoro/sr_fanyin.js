// S86 (01/12/2026). Edu: "Se un supporto anche non solidissimo coincide con una carta Fan Yin come l'abbiamo vista prima, un pivot e' quasi certo".
// Per ogni carta (base /tmp/dump.json): fan yin (totale / di stelle e steli non superato da un ponte, come nella bilancia) E il trend ha
// davanti un livello entro una giornata (supporto se SHORT, resistenza se LONG), di qualunque forza. Si conta: a) il mercato quel giorno
// segue il trend? b) il giorno sta vicino al GIRO del tratto (estremo-2 .. estremo+3)? c) nei 5 giorni dopo il prezzo e' andato contro il trend?
// Uso: NODE_PATH=node_modules node qmdj_lavoro/sr_fanyin.js
global.window = global; const lj = require('lunar-javascript'); global.Solar = lj.Solar; global.Lunar = lj.Lunar;
global.XKDGSolarTime = require('/home/claude/trading/solar-time.js'); global.XKDGJieQiGMT = require('/home/claude/trading/jieqi-gmt.js');
const Q = require('/home/claude/trading/qmdj.js'), fs = require('fs'), BR = '子丑寅卯辰巳午未申酉戌亥', SR = require('../supporti_resistenze.js'), DIR = require('path').join(__dirname, '..');
const H = JSON.parse(fs.readFileSync(DIR + '/full1h.json')).crosses, D = require('/tmp/dump.json').filter(x => x.trend && x.real);
const SOG = 4, med = a => { const s = a.slice().sort((x, y) => x - y); return s[Math.floor(s.length / 2)]; };
const f3 = p => { const s = String(p).replace(/[^0-9]/g, '').replace(/^0+/, ''); return s.slice(0, Math.abs(Number(p)) < 1 ? 2 : 3); };
const GIRO = {}, O = {}, DOPO = {}, DOPO3 = {}; // DOPO3 (S86): chiusura del terzo giorno
for (const c in H) { const days = {}; for (const b of H[c]) { (days[b.t.slice(0, 10)] = days[b.t.slice(0, 10)] || []).push(b); if (b.t.slice(11, 13) === '00') O[c + b.t.slice(0, 10)] = b.o; }
  const ds = Object.keys(days).sort().filter(d => ![0, 6].includes(new Date(d + 'T12:00:00Z').getUTCDay())), C = ds.map(d => days[d][days[d].length - 1].c), Rg = ds.map(d => Math.max(...days[d].map(b => Math.max(b.o, b.c))) - Math.min(...days[d].map(b => Math.min(b.o, b.c))));
  let dir = 0, ext = 60; const piv = [];
  for (let i = 61; i < ds.length; i++) { const u = med(Rg.slice(i - 60, i)); if (i + 4 < ds.length) DOPO[c + ds[i]] = (C[i + 4] - days[ds[i]][0].o) / u; if (i + 2 < ds.length) DOPO3[c + ds[i]] = (C[i + 2] - days[ds[i]][0].o) / u;
    if (dir === 0) { if (Math.abs(C[i] - C[60]) > SOG * u) { dir = C[i] > C[60] ? 1 : -1; ext = i; } continue; }
    if ((C[i] - C[ext]) * dir > 0) ext = i; else if ((C[ext] - C[i]) * dir > SOG * u) { piv.push({ i: ext, dir }); dir = -dir; ext = i; } }
  for (const b of piv) for (let j = -2; j <= 3; j++) if (ds[b.i + j]) GIRO[c + ds[b.i + j]] = b.dir > 0 ? 'LONG' : 'SHORT'; }
const R = [];
for (const x of D) { const o = O[x.cross + x.date]; if (o == null) continue; const seed = parseInt(f3(o), 10), p = x.date.split('-').map(Number); let c, b;
  try { c = Q.oraria(Date.UTC(p[0], p[1] - 1, p[2]), BR[((seed - 1) % 12 + 12) % 12]); b = Q.bilancia(c, x.trend); } catch (e) { continue; } if (!b) continue;
  const t = b.voci.map(v => (v.k || '') + ' ' + (v.t || '')).join('|'), tot = /fan yin totale/.test(t), ss = /fan yin di stelle e steli/.test(t), sup = /ponte.*supera|superato/.test(t);
  const L = SR.livelli(DIR, x.cross, x.date); if (!L) continue; const ost = x.trend === 'SHORT' ? L.supporto : L.resistenza, dp = DOPO[x.cross + x.date];
  R.push({ d: x.date, c: x.cross, tr: x.trend, fy: tot ? 'T' : ss ? 'S' : '', giroV: /possibile giro/.test(t), of: ost ? ost.forza : -1, od: ost ? Math.abs(ost.distU) : 9, segue: x.real === x.trend, m: x.real === x.trend ? x.move : -x.move, giro: GIRO[x.cross + x.date] === x.trend, contro5: dp == null ? null : (x.trend === 'SHORT' ? dp > 0 : dp < 0), d5: dp == null ? null : (x.trend === 'SHORT' ? dp : -dp), d3: DOPO3[x.cross + x.date] == null ? null : (x.trend === 'SHORT' ? DOPO3[x.cross + x.date] : -DOPO3[x.cross + x.date]), li: x.liDir, real: x.real, move: x.move });
}
fs.writeFileSync('/tmp/sr_fy.json', JSON.stringify(R));
const riga = (nome, f) => { const out = [nome.padEnd(60)]; for (const per of [d => d < '2024', d => d >= '2024']) { const a = R.filter(r => per(r.d) && f(r)), n = a.length, a5 = a.filter(r => r.contro5 != null);
    out.push('segue ' + (n ? (100 * a.filter(r => r.segue).length / n).toFixed(0) : '-').padStart(3) + '%  giro ' + (n ? (100 * a.filter(r => r.giro).length / n).toFixed(0) : '-').padStart(3) + '%  contro a 5 gg ' + (a5.length ? (100 * a5.filter(r => r.contro5).length / a5.length).toFixed(0) : '-').padStart(3) + '% (' + String(n).padStart(4) + ') ' + ((a.reduce((s, r) => s + r.m, 0) > 0 ? '+' : '') + a.reduce((s, r) => s + r.m, 0)).padStart(6)); } console.log(out.join(' · ')); };
console.log('carte', R.length, '; prima del 2024 · dal 2024; ultimo numero = pip seguendo il trend');
riga('tutte', r => true); riga('nessun fan yin', r => !r.fy); riga('fan yin (totale o stelle e steli)', r => r.fy);
riga('fan yin + livello davanti entro una giornata (ogni forza)', r => r.fy && r.of >= 0);
riga('fan yin + NESSUN livello davanti', r => r.fy && r.of < 0);
riga('fan yin + livello davanti entro mezza giornata', r => r.fy && r.of >= 0 && r.od <= .5);
riga('fan yin + livello davanti entro un quarto di giornata', r => r.fy && r.of >= 0 && r.od <= .25);
riga('fan yin + livello davanti debole (forza < 2)', r => r.fy && r.of >= 0 && r.of < 2);
riga('fan yin + livello davanti forza >= 2', r => r.fy && r.of >= 2);
riga('fan yin di stelle e steli + livello davanti', r => r.fy === 'S' && r.of >= 0);
riga('fan yin totale + livello davanti', r => r.fy === 'T' && r.of >= 0);
riga('"possibile giro" (fan yin+View+TY vibrante)', r => r.giroV);
riga('"possibile giro" + livello davanti', r => r.giroV && r.of >= 0);
