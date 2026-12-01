// SUPPORTI E RESISTENZE SUL PREZZO (S86, 01/12/2026).
// Edu (01/12/2026): "Dobbiamo inserire anche strumento dei trader professionisti. Il piu' semplice sono Supporto e Resistenza che puoi
// farli calcolare dal software... si calcolano sul prezzo: se in passato l'indice ha rimbalzato verso l'alto quando ha toccato quel prezzo
// significa che il pavimento e' forte e occorrera' che l'indice accumuli forza maggiore per romperlo e proseguire la discesa verso il
// basso. Stessa cosa al contrario per un trend rialzista quando incontra una resistenza."
//
// COME SI CALCOLA (le misure sono scelte di Claude, dette a Edu):
// - giorni lun-ven, massimo e minimo del giorno dalle barre orarie (storico full1h.json + raccolta orario_live.json), tutto PRIMA di data;
// - escursione = mediana di (massimo - minimo) degli ultimi 40 giorni: e' il "cammino di una giornata";
// - punto di svolta = minimo (massimo) di un giorno che e' il piu' basso (alto) dei 5 giorni prima e dei 5 dopo: li' il prezzo ha girato;
// - forza di un punto di svolta = quanto e' rimbalzato nei 5 giorni dopo, in escursioni (tetto 4), dimezzata ogni 250 giorni di mercato
//   di eta' (un anno): conta quanto grande e quanto recente;
// - livello = FASCIA A LARGHEZZA FISSA di mezza escursione; la forza del livello e' la somma delle forze dei punti di svolta dentro la
//   fascia (conta quanti rimbalzi). Le fasce non si incatenano: si prende la piu' forte, si tolgono i suoi punti, si ripete.
//   Un vecchio massimo vale anche da supporto e un vecchio minimo da resistenza (il livello rotto cambia ruolo).
// - prezzo = apertura della barra delle 00:00 di data (se non c'e' ancora: ultima chiusura).
// Ritorna il supporto sotto e la resistenza sopra piu' FORTI entro VICINO (1) escursione, e i piu' vicini in assoluto.
const fs = require('fs'), path = require('path');
const N = 5, CAMPO = 40, TETTO = 4, MEZZA_VITA = 250, FASCIA = 0.5, RAGGIO = 3;
const _cache = {}, _file = {};
function giorni(DIR, cross) {
  const k = DIR + '|' + cross; if (_cache[k]) return _cache[k];
  const leggi = f => { const kf = DIR + '|' + f; if (!(kf in _file)) { try { const j = JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); _file[kf] = j.crosses || j; } catch (e) { _file[kf] = {}; } } return _file[kf][cross] || []; };
  const visti = {}, by = {};
  for (const b of leggi('orario_live.json').concat(leggi('full1h.json'))) {     // la raccolta (con massimi e minimi veri) vince sullo storico
    if (visti[b.t]) continue; visti[b.t] = 1;
    const d = b.t.slice(0, 10), h = b.t.slice(11, 13), g = by[d] = by[d] || { hi: -1e9, lo: 1e9, o: null, c: null, ult: '' };
    g.hi = Math.max(g.hi, b.h != null ? b.h : Math.max(b.o, b.c)); g.lo = Math.min(g.lo, b.l != null ? b.l : Math.min(b.o, b.c));
    if (h === '00') g.o = b.o; if (h === '21') g.c = b.c; if (b.t > g.ult && h <= '21') { g.ult = b.t; g.cu = b.c; }
  }
  const fest = d => [0, 6].includes(new Date(d + 'T12:00:00Z').getUTCDay());
  const gg = Object.keys(by).sort().filter(d => !fest(d));
  return (_cache[k] = { by, gg });
}
const med = a => { const x = a.slice().sort((p, q) => p - q); return x[Math.floor(x.length / 2)]; };

// livelli(DIR, cross, data [, prezzo]) -> { prezzo, u, pip, supporto, resistenza, supVicino, resVicino, fasce }
function livelli(DIR, cross, data, prezzo) {
  try {
    const { by, gg } = giorni(DIR, cross), n = gg.findIndex(d => d >= data) < 0 ? gg.length : gg.findIndex(d => d >= data);
    if (n < 120) return null;
    const pip = /JPY$/.test(cross) ? 100 : 10000, dec = /JPY$/.test(cross) ? 3 : 5;
    const u = med(gg.slice(n - CAMPO, n).map(d => by[d].hi - by[d].lo)); if (!u) return null;
    let px = prezzo; if (px == null) { const o = by[data]; px = o && o.o != null ? o.o : (by[gg[n - 1]].c != null ? by[gg[n - 1]].c : by[gg[n - 1]].cu); }
    if (px == null) return null;
    // punti di svolta confermati (servono N giorni dopo, tutti prima di data)
    const piv = [];
    for (let i = N; i < n - N; i++) {
      const g = by[gg[i]]; let lo = true, hi = true, mx = -1e9, mn = 1e9;
      for (let j = i - N; j <= i + N; j++) { if (j === i) continue; const q = by[gg[j]]; if (q.lo <= g.lo) lo = false; if (q.hi >= g.hi) hi = false; if (j > i) { mx = Math.max(mx, q.hi); mn = Math.min(mn, q.lo); } }
      const eta = Math.pow(0.5, (n - i) / MEZZA_VITA);
      if (lo && Math.abs(g.lo - px) <= (RAGGIO + FASCIA) * u) piv.push({ d: gg[i], p: g.lo, tipo: 'minimo', f: Math.min(TETTO, (mx - g.lo) / u) * eta });
      if (hi && Math.abs(g.hi - px) <= (RAGGIO + FASCIA) * u) piv.push({ d: gg[i], p: g.hi, tipo: 'massimo', f: Math.min(TETTO, (g.hi - mn) / u) * eta });
    }
    // fasce a larghezza fissa: la piu' forte, poi si tolgono i suoi punti, e si ripete
    const fasce = [], w = FASCIA * u; let rest = piv.slice();
    while (rest.length) {
      let best = null;
      for (const c of rest) { const dentro = rest.filter(x => Math.abs(x.p - c.p) <= w / 2), f = dentro.reduce((s, x) => s + x.f, 0); if (!best || f > best.f) best = { f, dentro }; }
      const F = best.f, liv = best.dentro.reduce((s, x) => s + x.p * x.f, 0) / (F || 1);
      const ps = best.dentro.map(x => x.p);
      fasce.push({ livello: +liv.toFixed(dec), da: +Math.min.apply(null, ps).toFixed(dec), a: +Math.max.apply(null, ps).toFixed(dec), forza: Math.round(F * 10) / 10, tocchi: best.dentro.length,
        ultimo: best.dentro.map(x => x.d).sort().pop(), punti: best.dentro.map(x => x.tipo + ' ' + x.d + ' ' + x.p.toFixed(dec)),
        dist: Math.round((liv - px) * pip), distU: Math.round((liv - px) / u * 100) / 100 });
      rest = rest.filter(x => best.dentro.indexOf(x) < 0);
    }
    const sotto = fasce.filter(f => f.distU <= 0 && f.distU >= -RAGGIO), sopra = fasce.filter(f => f.distU > 0 && f.distU <= RAGGIO);
    const forte = (a, lim) => a.filter(f => Math.abs(f.distU) <= lim).sort((x, y) => y.forza - x.forza)[0] || null;
    const vicino = a => a.slice().sort((x, y) => Math.abs(x.distU) - Math.abs(y.distU))[0] || null;
    return { prezzo: px, u: Math.round(u * pip), pip, supporto: forte(sotto, 1), resistenza: forte(sopra, 1), supVicino: vicino(sotto), resVicino: vicino(sopra), fasce: fasce.sort((x, y) => y.livello - x.livello) };
  } catch (e) { return null; }
}

// Testo per la carta e il registro.
function testo(L, cross) {
  if (!L) return null; const dec = /JPY$/.test(cross || '') ? 3 : 5, f = x => x.toFixed(dec).replace('.', ',');
  const uno = (x, nome) => x ? nome + ' ' + f(x.livello) + ' a ' + Math.abs(x.dist) + ' pip, forza ' + String(x.forza).replace('.', ',') + ' (' + x.tocchi + (x.tocchi === 1 ? ' rimbalzo' : ' rimbalzi') + ', ultimo ' + x.ultimo + ')' : 'nessun ' + nome + ' entro una giornata di cammino (' + L.u + ' pip)';
  return 'prezzo ' + f(L.prezzo) + ': ' + uno(L.supporto, 'supporto') + '; ' + uno(L.resistenza, 'resistenza');
}
module.exports = { livelli, testo, giorni };

if (require.main === module) {
  const [cross, data] = process.argv.slice(2), L = livelli(__dirname, cross, data);
  if (!L) { console.log('niente dati'); process.exit(0); }
  console.log(cross, data, testo(L, cross)); console.log('escursione', L.u, 'pip. Fasce entro 3 escursioni (dall\'alto):');
  for (const x of L.fasce) if (Math.abs(x.distU) <= RAGGIO) console.log(' ', String(x.livello).padEnd(9), (x.dist > 0 ? '+' : '') + x.dist, 'pip | forza', x.forza, '| tocchi', x.tocchi, '|', x.punti.join(', '));
}
