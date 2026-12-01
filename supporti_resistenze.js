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

// LIVELLI MENSILI SUI CORPI DELLE CANDELE (S86, 01/12/2026). Edu, mostrando il grafico mensile di EURUSD: "Vedo supporti forti qui fra
// gennaio e febbraio 2020": li' le ombre dei mesi bucano sotto (1,078 - 1,065 - 1,074) ma i corpi chiudono fra 1,09 e 1,10. Il calcolo
// sopra usa i minimi giornalieri (le ombre) e quel pavimento non lo vede. Qui (misure di Claude):
// - candele mensili dai giorni PRIMA di data (solo mesi finiti); punto = chiusura del mese;
// - fascia a larghezza fissa di UNA giornata di cammino attorno a ogni chiusura;
// - forza = chiusure di mese dentro la fascia, ogni mese pesa meta' ogni 36 mesi (i mesi "respinti", col minimo sotto la fascia e la
//   chiusura dentro o sopra, sono contati a parte e non entrano nella forza: su cross che girano nelle stesse fasce ce ne sono ovunque).
// Ritorna il supporto (la fascia piu' forte fra quelle col bordo alto non piu' di una giornata sotto il prezzo e il bordo basso sotto il
// prezzo: "ci siamo sopra o ci arriviamo oggi") e la resistenza allo stesso modo. ATTENZIONE: lo storico parte da febbraio 2020.
function livelliMese(DIR, cross, data, prezzo) {
  try {
    const { by, gg } = giorni(DIR, cross), k = gg.findIndex(d => d >= data), n = k < 0 ? gg.length : k; if (n < 120) return null;
    const pip = /JPY$/.test(cross) ? 100 : 10000, dec = /JPY$/.test(cross) ? 3 : 5, u = med(gg.slice(n - CAMPO, n).map(d => by[d].hi - by[d].lo)); if (!u) return null;
    let px = prezzo; if (px == null) { const o = by[data]; px = o && o.o != null ? o.o : (by[gg[n - 1]].c != null ? by[gg[n - 1]].c : by[gg[n - 1]].cu); } if (px == null) return null;
    const M = {}, mese = data.slice(0, 7);
    for (let i = 0; i < n; i++) { const d = gg[i], m = d.slice(0, 7); if (m >= mese) break; const g = by[d], x = M[m] = M[m] || { m, hi: -1e9, lo: 1e9, c: null };
      x.hi = Math.max(x.hi, g.hi); x.lo = Math.min(x.lo, g.lo); if (g.c != null) x.c = g.c; else if (g.cu != null) x.c = g.cu; }
    // storia lunga: mensile/<CROSS>.csv esportato da MT4 da Edu (data,ora,apertura,massimo,minimo,chiusura,volume), dal 1999, solo mesi
    // PRIMA del mese della carta; dove c'e' vince sui mesi ricostruiti dalle barre orarie.
    const lunga = mensileCsv(DIR, cross); for (const m in lunga) if (m < mese && m >= '1999-01') M[m] = lunga[m];
    const ms = Object.keys(M).sort().map(m => M[m]).filter(x => x.c != null); if (ms.length < 6) return null;
    ms.forEach((x, i) => { x.w = Math.pow(0.5, (ms.length - i) / 36); });
    const fasce = ms.filter(x => Math.abs(x.c - px) <= 2.5 * u).map(c0 => { const lo = c0.c - u / 2, hi = c0.c + u / 2; let ch = 0, rs = 0, rr = 0; const mesi = [];
      for (const x of ms) { const dentro = x.c >= lo && x.c <= hi; if (dentro) { ch += x.w; mesi.push(x.m); }
        if (x.lo < lo && x.c >= lo && !dentro) rs += x.w; else if (x.lo < lo && dentro) rs += x.w;
        if (x.hi > hi && x.c <= hi) rr += x.w; }
      return { livello: +c0.c.toFixed(dec), da: +lo.toFixed(dec), a: +hi.toFixed(dec), fSup: Math.round(ch * 10) / 10, fRes: Math.round(ch * 10) / 10, respSotto: Math.round(rs * 10) / 10, respSopra: Math.round(rr * 10) / 10, chiusure: mesi.length, mesi }; });
    const sup = fasce.filter(f => f.da < px && px - f.a <= u).sort((x, y) => y.fSup - x.fSup)[0] || null;
    const res = fasce.filter(f => f.a > px && f.da - px <= u).sort((x, y) => y.fRes - x.fRes)[0] || null;
    const cut = (f, k) => f ? { livello: f.livello, da: f.da, a: f.a, forza: f[k], chiusure: f.chiusure, mesi: f.mesi, pip: Math.round(Math.abs(f.livello - px) * pip), dentro: px >= f.da && px <= f.a } : null;
    return { prezzo: px, u: Math.round(u * pip), mesi: ms.length, supporto: cut(sup, 'fSup'), resistenza: cut(res, 'fRes') };
  } catch (e) { return null; }
}
const _mens = {};
function mensileCsv(DIR, cross) {
  const k = DIR + '|' + cross; if (_mens[k]) return _mens[k]; const o = {};
  try { for (const r of fs.readFileSync(path.join(DIR, 'mensile', cross + '.csv'), 'utf8').split(/\r?\n/)) { const c = r.split(','); if (c.length < 6) continue;
      const m = c[0].slice(0, 4) + '-' + c[0].slice(5, 7), hi = +c[3], lo = +c[4], ch = +c[5]; if (isFinite(ch) && ch > 0) o[m] = { m, hi, lo, c: ch }; } } catch (e) {}
  // candele monche (S86, GBPUSD di Edu: da 2026.06 salta a 2026.11, e novembre ha 77 pip di escursione): l'ultima riga del file e' il mese
  // in corso al momento dell'esportazione, e un mese che viene dopo un buco e' incompleto. Si tolgono; quei mesi li danno le barre orarie.
  const ks = Object.keys(o).sort(), prec = m => { const y = +m.slice(0, 4), q = +m.slice(5, 7); return q === 1 ? (y - 1) + '-12' : y + '-' + String(q - 1).padStart(2, '0'); };
  const via = ks.filter((m, i) => i === ks.length - 1 || (i > 0 && !o[prec(m)])); for (const m of via) delete o[m];
  return (_mens[k] = o);
}
function testoMese(L, cross) {
  if (!L) return null; const dec = /JPY$/.test(cross || '') ? 3 : 5, f = x => x.toFixed(dec).replace('.', ',');
  const uno = (x, nome) => x ? nome + ' mensile ' + f(x.da) + '-' + f(x.a) + (x.dentro ? ' (il prezzo e\' dentro)' : ' a ' + x.pip + ' pip') + ', forza ' + String(x.forza).replace('.', ',') + ' (' + x.chiusure + ' chiusure di mese: ' + x.mesi.slice(-4).join(', ') + ')' : 'nessun ' + nome + ' mensile entro una giornata';
  return uno(L.supporto, 'supporto') + '; ' + uno(L.resistenza, 'resistenza');
}
// Testo per la carta e il registro.
function testo(L, cross) {
  if (!L) return null; const dec = /JPY$/.test(cross || '') ? 3 : 5, f = x => x.toFixed(dec).replace('.', ',');
  const uno = (x, nome) => x ? nome + ' ' + f(x.livello) + ' a ' + Math.abs(x.dist) + ' pip, forza ' + String(x.forza).replace('.', ',') + ' (' + x.tocchi + (x.tocchi === 1 ? ' rimbalzo' : ' rimbalzi') + ', ultimo ' + x.ultimo + ')' : 'nessun ' + nome + ' entro una giornata di cammino (' + L.u + ' pip)';
  return 'prezzo ' + f(L.prezzo) + ': ' + uno(L.supporto, 'supporto') + '; ' + uno(L.resistenza, 'resistenza');
}
module.exports = { livelli, testo, giorni, livelliMese, testoMese };

if (require.main === module) {
  const [cross, data] = process.argv.slice(2), L = livelli(__dirname, cross, data);
  if (!L) { console.log('niente dati'); process.exit(0); }
  console.log(cross, data, testo(L, cross)); console.log('MENSILE:', testoMese(livelliMese(__dirname, cross, data), cross)); console.log('escursione', L.u, 'pip. Fasce entro 3 escursioni (dall\'alto):');
  for (const x of L.fasce) if (Math.abs(x.distU) <= RAGGIO) console.log(' ', String(x.livello).padEnd(9), (x.dist > 0 ? '+' : '') + x.dist, 'pip | forza', x.forza, '| tocchi', x.tocchi, '|', x.punti.join(', '));
}
