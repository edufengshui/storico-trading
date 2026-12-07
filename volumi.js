// S102 (07/12/2026, Edu: "Fai leggere il volume all'EA da MT4"): unisce i file volumi_ea/*.csv (mandati dall'EA 1.33 tramite il Worker)
// in volumi_live.json { cross: { 'AAAA-MM-GG': [24 volumi, ore GMT] } }. SOLO DATI: non decide niente (servono a Force Index e MFI).
// File: prima riga SCARTO=<secondi fra server e GMT quel giorno>;AAAA-MM-GG, poi CROSS;AAAAMMGG;v0,...,v23 (giorno e ore del SERVER).
// IPOTESI DI CLAUDE (da controllare coi primi dati: l'ora morta delle 21-22 GMT deve cadere al posto giusto): il server segue l'ora legale
// americana (GMT+2 d'inverno, GMT+3 d'estate), quindi per lo storico lo scarto di ogni barra = scarto del file corretto con l'ora legale
// americana del giorno della barra. I file del giorno (scarto vero di quel giorno) passano sopra lo storico.
const fs = require('fs'), path = require('path');
function oraLegaleUSA(d) { const y = +d.slice(0, 4), dom = (m, n) => { const g = new Date(Date.UTC(y, m, 1)).getUTCDay(); return 1 + (7 - g) % 7 + 7 * (n - 1); };
  const a = y + '-03-' + String(dom(2, 2)).padStart(2, '0'), b = y + '-11-' + String(dom(10, 1)).padStart(2, '0'); return d >= a && d < b; }
function leggi(testo, out) { const righe = testo.replace(/\r/g, '').split('\n'), m = /^SCARTO=(-?\d+)(?:;(\d{4}-\d{2}-\d{2}))?/.exec(righe[0] || ''); if (!m) return 0;
  const sc = +m[1], base = sc - (m[2] && oraLegaleUSA(m[2]) ? 3600 : 0); let n = 0;
  for (const r of righe.slice(1)) { const c = r.split(';'); if (c.length < 3 || !/^[A-Z]{6}$/.test(c[0]) || !/^\d{8}$/.test(c[1])) continue;
    const d = c[1].slice(0, 4) + '-' + c[1].slice(4, 6) + '-' + c[1].slice(6), v = c[2].split(',').map(Number), off = base + (m[2] && oraLegaleUSA(d) ? 3600 : 0);
    for (let h = 0; h < 24; h++) { if (!v[h]) continue; const t = new Date(Date.parse(d + 'T00:00:00Z') + h * 3600000 - off * 1000), g = t.toISOString().slice(0, 10);
      const x = out[c[0]] = out[c[0]] || {}; (x[g] = x[g] || new Array(24).fill(0))[t.getUTCHours()] = v[h]; n++; } }
  return n; }
function aggiorna(DIR) { const dir = path.join(DIR, 'volumi_ea'); if (!fs.existsSync(dir)) return null;
  const f = fs.readdirSync(dir).filter(x => /\.csv$/.test(x)), out = {};
  for (const x of f.filter(x => /^storico_/.test(x)).sort().concat(f.filter(x => !/^storico_/.test(x)).sort())) leggi(fs.readFileSync(path.join(dir, x), 'utf8'), out);
  const ord = {}; let giorni = 0; for (const c of Object.keys(out).sort()) { ord[c] = {}; for (const g of Object.keys(out[c]).sort()) { ord[c][g] = out[c][g]; giorni++; } }
  if (!giorni) return null; fs.writeFileSync(path.join(DIR, 'volumi_live.json'), JSON.stringify(ord)); return { cross: Object.keys(ord).length, giorni }; }
module.exports = { aggiorna, leggi, oraLegaleUSA };
if (require.main === module) console.log(aggiorna(__dirname));
