// S101 (07/12/2026, Edu: "il prezzo deve accumulare energia per avere la forza per sfondare un supporto o una resistenza nella trend
// line. Ci sono degli indicatori che misurano proprio quello, la quantita' di investitori nell'una e nell'altra direzione"; "Ok
// myfxbook.com"). Legge ogni notte il Community Outlook di Myfxbook (API ufficiale, account gratuito: 100 letture al giorno): per ogni
// cross percentuale di LONG e SHORT dei piccoli trader, numero di posizioni e prezzi medi d'entrata dei due schieramenti.
// Scrive posizioni_live.json { data: { cross: { long, short, pos_long, pos_short, prezzo_long, prezzo_short } } }.
// NON DECIDE NIENTE: si registra e si conta in avanti (non c'e' storico per provarlo sui sei anni).
// Email e password stanno nei segreti di GitHub (MYFXBOOK_EMAIL, MYFXBOOK_PASSWORD), MAI nel repo. Senza segreti non fa niente.
const fs = require('fs'), path = require('path');
const CROSS = ['EURUSD', 'GBPUSD', 'USDJPY', 'USDCHF', 'AUDUSD', 'USDCAD', 'NZDUSD', 'EURJPY', 'EURGBP'], API = 'https://www.myfxbook.com/api/';
async function leggi() {
  const em = process.env.MYFXBOOK_EMAIL, pw = process.env.MYFXBOOK_PASSWORD; if (!em || !pw) return { errore: 'segreti MYFXBOOK_EMAIL / MYFXBOOK_PASSWORD mancanti' };
  const j = async u => { const r = await fetch(API + u, { cache: 'no-store', headers: { 'User-Agent': 'Mozilla/5.0' } }); return r.json(); };
  const lg = await j('login.json?email=' + encodeURIComponent(em) + '&password=' + encodeURIComponent(pw));
  if (!lg || lg.error || !lg.session) return { errore: 'login non riuscito: ' + ((lg && lg.message) || '?') };
  // la sessione arriva gia' codificata per l'indirizzo: non va ricodificata
  let out; try { const o = await j('get-community-outlook.json?session=' + lg.session);
    if (!o || o.error || !o.symbols) out = { errore: 'lettura non riuscita: ' + ((o && o.message) || '?') };
    else { out = { cross: {} }; for (const s of o.symbols) { if (!CROSS.includes(s.name)) continue;
        out.cross[s.name] = { long: +s.longPercentage, short: +s.shortPercentage, pos_long: +s.longPositions, pos_short: +s.shortPositions, prezzo_long: +s.avgLongPrice, prezzo_short: +s.avgShortPrice }; } }
  } finally { try { await j('logout.json?session=' + lg.session); } catch (e) {} }
  return out;
}
async function aggiorna(DIR, data) {
  const file = path.join(DIR, 'posizioni_live.json'); let arch = {}; try { arch = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) {}
  const r = await leggi(); if (r.errore) { console.log('posizioni dei trader: ' + r.errore); return arch[data] || null; }
  arch[data] = Object.assign({ letto: new Date().toISOString() }, r.cross); fs.writeFileSync(file, JSON.stringify(arch, null, 1)); return arch[data];
}
function delGiorno(DIR, data) { try { return JSON.parse(fs.readFileSync(path.join(DIR, 'posizioni_live.json'), 'utf8'))[data] || null; } catch (e) { return null; } }
// testo per la sezione Grafici
function testo(p, cross) { if (!p) return null; const cif = /JPY$/.test(cross) ? 3 : 5, mag = p.long >= p.short ? 'LONG' : 'SHORT';
  return 'LONG ' + Math.round(p.long) + '% · SHORT ' + Math.round(p.short) + '% (' + p.pos_long + ' posizioni long, ' + p.pos_short + ' short) · prezzo medio dei long ' + p.prezzo_long.toFixed(cif) + ', degli short ' + p.prezzo_short.toFixed(cif) +
    ' · la maggioranza dei piccoli trader e\' ' + mag + ' — fonte Myfxbook, si registra e si conta, non decide niente'; }
module.exports = { leggi, aggiorna, delGiorno, testo };
if (require.main === module) leggi().then(r => console.log(JSON.stringify(r, null, 1)));
