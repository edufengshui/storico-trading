// S87 (01/12/2026). IL RIMBALZO AL TOCCO DEL LIVELLO: supporti e resistenze come li usano i professionisti (non previsione della
// giornata: si aspetta che il prezzo TOCCHI il livello e si guarda la reazione).
// Per ogni cross e giorno (lun-ven) dei sei anni, sulle barre orarie di full1h.json (solo apertura e chiusura dell'ora):
// - livelli sotto l'apertura delle 00 = supporti, sopra = resistenze, entro 1,5 giornate di cammino e ad almeno 0,1 dall'apertura;
// - TOCCO = prima barra fra le 00 e le 21 in cui il prezzo arriva al livello;
// - GARA dal livello: rimbalza di X (0,25 giornate, e 0,5) prima di romperlo di X? (sulle chiusure orarie, fino a 48 ore dopo);
// - pip nelle 2-4-8 ore dopo, dalla CHIUSURA dell'ora del tocco, nel verso del rimbalzo (quello che si poteva prendere);
// - famiglie: giornaliero (fasce di supporti_resistenze.js, per forza), mensile sui corpi, numeri tondi 00/50, evidenti (massimo e minimo
//   di ieri, dei 20 e dei 60 giorni);
// - BASE = livello finto: lo specchio del livello dall'altra parte dell'apertura (stessa distanza), se li' non c'e' un livello vero entro
//   0,2 giornate; per i tondi i finti sono 25 e 75;
// - col trend EMA del giorno e con Lio (base /tmp/dump.json): livello DAVANTI (supporto se SHORT) o ALLE SPALLE.
// Uso: node qmdj_lavoro/sr_tocco.js  -> /tmp/tocchi.json e tabelle
const SR = require('../supporti_resistenze.js'), fs = require('fs'), path = require('path'), DIR = path.join(__dirname, '..');
const F = require('../full1h.json').crosses, C = require('/tmp/dump.json');
const carta = {}; for (const x of C) carta[x.cross + x.date] = x;
const EV = [];
for (const cross in F) {
  const bars = F[cross].slice().sort((a, b) => a.t < b.t ? -1 : 1), { by, gg } = SR.giorni(DIR, cross);
  const idx = {}; bars.forEach((b, i) => { const d = b.t.slice(0, 10); if (!(d in idx)) idx[d] = i; });
  const pip = /JPY$/.test(cross) ? 100 : 10000, passo = 50 / pip;
  for (let n = 130; n < gg.length; n++) {
    const d = gg[n]; if (!(d in idx)) continue; const L = SR.livelli(DIR, cross, d); if (!L) continue;
    const i0 = idx[d]; if (bars[i0].t.slice(11, 13) !== '00') continue; const px = bars[i0].o, u = L.u / pip; if (!u) continue;
    let i1 = i0; while (i1 < bars.length && bars[i1].t.slice(0, 10) === d && bars[i1].t.slice(11, 13) <= '21') i1++;
    const cand = [], veri = L.fasce.map(f => f.livello);
    const metti = (fam, cls, liv, finto) => { const dist = Math.abs(liv - px) / u; if (dist < 0.1 || dist > 1.5) return; cand.push({ fam, cls, liv, finto, lato: liv < px ? 'sup' : 'res', dist }); };
    const specchio = (fam, cls, liv) => { const m = 2 * px - liv; if (veri.some(v => Math.abs(v - m) < 0.2 * u)) return; metti(fam, cls, m, 1); };
    for (const f of L.fasce) { const cls = f.forza < 2 ? 'forza <2' : f.forza < 4 ? 'forza 2-4' : 'forza 4+'; metti('giornaliero', cls, f.livello, 0); specchio('giornaliero', cls, f.livello); }
    const M = SR.livelliMese(DIR, cross, d);
    if (M) for (const [x, bordo] of [[M.supporto, 'a'], [M.resistenza, 'da']]) if (x && !x.dentro) { const cls = x.forza < 2 ? 'forza <2' : 'forza 2+'; metti('mensile', cls, x[bordo], 0); specchio('mensile', cls, x[bordo]); }
    const giu = Math.floor(px / passo) * passo, t = v => (Math.round(v * pip) % 100 === 0 ? '00' : '50');
    for (const v of [giu, giu + passo]) { metti('tondo', t(v), v, 0); }
    for (const v of [giu - passo / 2, giu + passo / 2, giu + 1.5 * passo]) metti('tondo', '25/75', v, 1);
    const ev = (k, nome) => { let hi = -1e9, lo = 1e9; for (let j = n - k; j < n; j++) { hi = Math.max(hi, by[gg[j]].hi); lo = Math.min(lo, by[gg[j]].lo); } return [[hi, nome, 'res'], [lo, nome, 'sup']]; };
    const visti = [];
    for (const [v, nome, lato] of ev(60, '60 giorni').concat(ev(20, '20 giorni'), ev(1, 'ieri'))) { if ((lato === 'res') !== (v > px) || visti.some(q => Math.abs(q - v) < 1e-9)) continue; visti.push(v); metti('evidente', nome, v, 0); specchio('evidente', nome, v); }
    const x = carta[cross + d];
    for (const c of cand) {
      const s = c.lato === 'sup' ? 1 : -1; let it = -1;                                  // s: verso del rimbalzo
      for (let i = i0; i < i1; i++) { const b = bars[i]; if (s * (Math.min(s * b.o, s * b.c)) <= s * c.liv) { it = i; break; } }
      if (it < 0) continue;
      const gara = X => { for (let i = it; i < Math.min(bars.length, it + 48); i++) { const z = s * (bars[i].c - c.liv); if (z >= X * u) return 1; if (z <= -X * u) return 0; } return null; };
      const dopo = h => it + h < bars.length ? Math.round(s * (bars[it + h].c - bars[it].c) * pip) : null;
      const finoA21 = Math.round(s * (bars[i1 - 1].c - bars[it].c) * pip);
      EV.push({ c: cross, d, fam: c.fam, cls: c.cls, finto: c.finto, lato: c.lato, dist: +c.dist.toFixed(2), ora: +bars[it].t.slice(11, 13), u: L.u,
        g25: gara(0.25), g50: gara(0.5), p2: dopo(2), p4: dopo(4), p8: dopo(8), p21: finoA21,
        tr: x ? (((x.trend === 'SHORT') === (c.lato === 'sup')) ? 'davanti' : 'spalle') : null,
        li: x && x.liDir ? (((x.liDir === 'SHORT') === (c.lato === 'sup')) ? 'contro Lio' : 'con Lio') : null, lf: x ? x.liForza : null });
    }
  }
}
fs.writeFileSync('/tmp/tocchi.json', JSON.stringify(EV));
const riga = (nome, f) => { const out = [nome.padEnd(46)]; for (const per of [d => d < '2024', d => d >= '2024']) { const a = EV.filter(e => per(e.d) && f(e));
    const pc = k => { const b = a.filter(e => e[k] != null); return b.length ? (100 * b.filter(e => e[k] === 1).length / b.length).toFixed(1) : '-'; };
    const md = k => { const b = a.filter(e => e[k] != null); return b.length ? (b.reduce((s, e) => s + e[k], 0) / b.length).toFixed(1) : '-'; };
    out.push(String(a.length).padStart(5) + ' tocchi | rimbalza ' + pc('g25').padStart(5) + '% (0,25) ' + pc('g50').padStart(5) + '% (0,5) | pip 2h ' + md('p2').padStart(5) + ' 4h ' + md('p4').padStart(5) + ' 8h ' + md('p8').padStart(5) + ' a21 ' + md('p21').padStart(5)); } console.log(out.join(' · ')); };
console.log('tocchi', EV.length, '— prima del 2024 · dal 2024');
for (const fam of ['giornaliero', 'mensile', 'tondo', 'evidente']) {
  console.log('\n' + fam.toUpperCase()); const cls = [...new Set(EV.filter(e => e.fam === fam).map(e => e.cls))].sort();
  if (fam !== 'tondo') { riga('VERI tutti', e => e.fam === fam && !e.finto); riga('finti tutti', e => e.fam === fam && e.finto); }
  for (const k of cls) { if (fam === 'tondo') riga((k === '25/75' ? 'finti ' : 'veri ') + k, e => e.fam === fam && e.cls === k); else { riga('veri ' + k, e => e.fam === fam && e.cls === k && !e.finto); riga('finti ' + k, e => e.fam === fam && e.cls === k && e.finto); } }
  for (const tr of ['davanti', 'spalle']) { riga('veri, livello ' + tr + ' al trend', e => e.fam === fam && !e.finto && e.tr === tr); riga('finti, livello ' + tr + ' al trend', e => e.fam === fam && e.finto && e.tr === tr); }
}
