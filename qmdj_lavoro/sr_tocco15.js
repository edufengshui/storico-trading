// S87 (01/12/2026). IL RIMBALZO AL TOCCO, SULLE BARRE A 15 MINUTI (m15/<CROSS>.csv esportato da Edu da MT4: data,ora,apertura,massimo,
// minimo,chiusura,volume; ora del server = GMT+2 d'inverno, +3 con l'ora legale americana — verificato sulle aperture di full1h.json).
// Come sr_tocco.js, ma col massimo e il minimo veri di ogni quarto d'ora:
// - TOCCO = primo quarto d'ora fra le 00 e le 21 GMT in cui il minimo (massimo) arriva al livello; entrata AL LIVELLO (ordine limite);
// - GARA dal livello: +X prima di -X (X = 0,1 - 0,15 - 0,25 giornate; stesso quarto d'ora con tutti e due = non contato);
// - pip a 1-2-4 ore dal tocco e alle 21, dal livello, nel verso del rimbalzo; massimo rimbalzo nella prima ora;
// - livelli finti: lo specchio dall'altra parte dell'apertura e il livello spostato di 0,35 giornate (se li' non c'e' un livello vero).
// Uso: [CROSS=EURUSD] node qmdj_lavoro/sr_tocco15.js
const SR = require('../supporti_resistenze.js'), fs = require('fs'), path = require('path'), DIR = path.join(__dirname, '..');
const cross = process.env.CROSS || 'EURUSD', C = require('/tmp/dump.json'), carta = {}; for (const x of C) if (x.cross === cross) carta[x.date] = x;
const legale = t => { const y = new Date(t).getUTCFullYear(), dom = (m, k) => { const d = new Date(Date.UTC(y, m, 1)); return Date.UTC(y, m, 1 + (7 - d.getUTCDay()) % 7 + 7 * (k - 1)); }; return t >= dom(2, 2) && t < dom(10, 1); };
const bars = fs.readFileSync(path.join(DIR, 'm15', cross + '.csv'), 'utf8').trim().split(/\r?\n/).map(r => { const c = r.split(','), t0 = Date.parse(c[0].replace(/\./g, '-') + 'T' + c[1] + ':00Z');
  const t = new Date(t0 - (legale(t0) ? 3 : 2) * 3600e3).toISOString(); return { d: t.slice(0, 10), h: t.slice(11, 16), o: +c[2], hi: +c[3], lo: +c[4], c: +c[5] }; });
const idx = {}; bars.forEach((b, i) => { if (!(b.d in idx)) idx[b.d] = i; });
const { by, gg } = SR.giorni(DIR, cross), pip = /JPY$/.test(cross) ? 100 : 10000, passo = 50 / pip, EV = [];
for (let n = 130; n < gg.length; n++) {
  const d = gg[n]; if (!(d in idx)) continue; const i0 = idx[d]; if (bars[i0].h > '00:15') continue;
  const px = bars[i0].o, L = SR.livelli(DIR, cross, d, px); if (!L) continue; const u = L.u / pip;
  let i1 = i0; while (i1 < bars.length && bars[i1].d === d && bars[i1].h < '21:00') i1++;
  const cand = [], veri = L.fasce.map(f => f.livello);
  const metti = (fam, cls, liv, finto) => { const dist = Math.abs(liv - px) / u; if (dist < 0.1 || dist > 1.5) return; cand.push({ fam, cls, liv, finto, lato: liv < px ? 'sup' : 'res' }); };
  const finti = (fam, cls, liv) => { for (const m of [2 * px - liv, liv + 0.35 * u, liv - 0.35 * u]) if (!veri.some(v => Math.abs(v - m) < 0.2 * u)) metti(fam, cls, m, 1); };
  for (const f of L.fasce) { const cls = f.forza < 2 ? 'forza <2' : f.forza < 4 ? 'forza 2-4' : 'forza 4+'; metti('giornaliero', cls, f.livello, 0); finti('giornaliero', cls, f.livello); }
  const M = SR.livelliMese(DIR, cross, d, px);
  if (M) for (const [x, bordo] of [[M.supporto, 'a'], [M.resistenza, 'da']]) if (x && !x.dentro) { metti('mensile', 'bordo', x[bordo], 0); finti('mensile', 'bordo', x[bordo]); }
  const giu = Math.floor(px / passo) * passo, t = v => (Math.round(v * pip) % 100 === 0 ? '00' : '50');
  for (const v of [giu, giu + passo]) metti('tondo', t(v), v, 0);
  for (const v of [giu - passo / 2, giu + passo / 2, giu + 1.5 * passo]) metti('tondo', '25/75', v, 1);
  const ev = (k, nome) => { let hi = -1e9, lo = 1e9; for (let j = n - k; j < n; j++) { hi = Math.max(hi, by[gg[j]].hi); lo = Math.min(lo, by[gg[j]].lo); } return [[hi, nome, 'res'], [lo, nome, 'sup']]; };
  const visti = [];
  for (const [v, nome, lato] of ev(60, '60 giorni').concat(ev(20, '20 giorni'), ev(1, 'ieri'))) { if ((lato === 'res') !== (v > px) || visti.some(q => Math.abs(q - v) < 1e-9)) continue; visti.push(v); metti('evidente', nome, v, 0); finti('evidente', nome, v); }
  const x = carta[d];
  for (const c of cand) {
    const s = c.lato === 'sup' ? 1 : -1, pro = b => s > 0 ? b.hi - c.liv : c.liv - b.lo, contro = b => s > 0 ? c.liv - b.lo : b.hi - c.liv; let it = -1;
    for (let i = i0; i < i1; i++) if (contro(bars[i]) >= 0) { it = i; break; }
    if (it < 0) continue;
    const gara = X => { for (let i = it; i < Math.min(bars.length, it + 192); i++) { const b = bars[i], a = i > it && pro(b) >= X * u, z = contro(b) >= X * u; if (a && z) return null; if (z) return 0; if (a) return 1; } return null; };
    const dopo = k => it + k < bars.length ? Math.round(s * (bars[it + k].c - c.liv) * pip * 10) / 10 : null;
    let mx = 0, mn = 0; for (let i = it + 1; i <= Math.min(bars.length - 1, it + 4); i++) { mx = Math.max(mx, pro(bars[i])); mn = Math.max(mn, contro(bars[i])); }
    EV.push({ d, fam: c.fam, cls: c.cls, finto: c.finto, lato: c.lato, ora: bars[it].h, g10: gara(0.1), g15: gara(0.15), g25: gara(0.25), p1: dopo(4), p2: dopo(8), p4: dopo(16),
      p21: Math.round(s * (bars[i1 - 1].c - c.liv) * pip * 10) / 10, mx: Math.round(mx * pip), mn: Math.round(Math.max(mn, contro(bars[it])) * pip),
      tr: x ? (((x.trend === 'SHORT') === (c.lato === 'sup')) ? 'davanti' : 'spalle') : null });
  }
}
fs.writeFileSync('/tmp/tocchi15.json', JSON.stringify(EV));
const riga = (nome, f) => { const a = EV.filter(f), pc = k => { const b = a.filter(e => e[k] != null); return (b.length ? (100 * b.filter(e => e[k] === 1).length / b.length).toFixed(1) : '-').padStart(5); },
    md = k => { const b = a.filter(e => e[k] != null); return (b.length ? (b.reduce((s, e) => s + e[k], 0) / b.length).toFixed(1) : '-').padStart(5); };
  console.log(nome.padEnd(40) + String(a.length).padStart(5) + ' tocchi | rimbalza ' + pc('g10') + '% (0,1) ' + pc('g15') + '% (0,15) ' + pc('g25') + '% (0,25) | pip 1h ' + md('p1') + ' 2h ' + md('p2') + ' 4h ' + md('p4') + ' a21 ' + md('p21') + ' | 1a ora: pro ' + md('mx') + ' contro ' + md('mn')); };
console.log(cross, 'giorni', Object.keys(idx).length, 'tocchi', EV.length, 'dal', bars[0].d, 'al', bars[bars.length - 1].d);
for (const fam of ['giornaliero', 'mensile', 'tondo', 'evidente']) {
  console.log('\n' + fam.toUpperCase()); const cls = [...new Set(EV.filter(e => e.fam === fam).map(e => e.cls))].sort();
  if (fam !== 'tondo') { riga('VERI tutti', e => e.fam === fam && !e.finto); riga('finti tutti', e => e.fam === fam && e.finto); }
  if (cls.length > 1) for (const k of cls) { if (fam === 'tondo') riga((k === '25/75' ? 'finti ' : 'veri ') + k, e => e.fam === fam && e.cls === k); else { riga('veri ' + k, e => e.fam === fam && e.cls === k && !e.finto); riga('finti ' + k, e => e.fam === fam && e.cls === k && e.finto); } }
  for (const tr of ['davanti', 'spalle']) { riga('veri, ' + tr + ' al trend', e => e.fam === fam && !e.finto && e.tr === tr); riga('finti, ' + tr + ' al trend', e => e.fam === fam && e.finto && e.tr === tr); }
}
console.log('\nTUTTE LE FAMIGLIE'); riga('VERI', e => !e.finto); riga('finti', e => e.finto);
for (const [a, b] of [['2024', '2025-07'], ['2025-07', '2027']]) { riga('veri ' + a + ' -> ' + b, e => !e.finto && e.d >= a && e.d < b); riga('finti ' + a + ' -> ' + b, e => e.finto && e.d >= a && e.d < b); }
