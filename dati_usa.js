// S99 (05/12/2026, Edu: "si esce un'ora prima se si prevede un pivot o si lascia tutto come e' se non lo si prevede. E se prevediamo
// un pivot si rientra subito andando al contrario"). CALENDARIO DEI DATI USA: la raccolta notturna legge il calendario pubblico della
// settimana (Forex Factory, file JSON) e tiene in calendario_dati.json i dati USA di impatto alto, giorno per giorno, in ora GMT.
// Se la lettura fallisce si usa quello che c'e' gia' nel file.
const fs = require('fs'), path = require('path');
const URL_CAL = 'https://nfs.faireconomy.media/ff_calendar_thisweek.json';
function leggi(DIR) { try { return JSON.parse(fs.readFileSync(path.join(DIR, 'calendario_dati.json'), 'utf8')); } catch (e) { return {}; } }
// mette nel calendario gli eventi della settimana (lista del file pubblico); ritorna quanti giorni ha toccato
// S100 (Edu 05/12/2026: "ci sono anche quelli EU che sono importanti"): si tengono i dati di impatto alto di USD e di EUR, ognuno con la
// sua valuta (campo valuta); un trade guarda i dati delle due valute del suo cross.
// S106 (Edu 16/12/2026, GBPUSD sceso sull'inflazione inglese delle 07:00 GMT che il calendario non vedeva): anche i dati GBP.
const VALUTE = ['USD', 'EUR', 'GBP'];
function unisci(cal, lista) { const nuovi = {};
  (lista || []).forEach(e => { if (!e || VALUTE.indexOf(e.country) < 0 || e.impact !== 'High' || !e.date) return;
    const t = new Date(e.date); if (isNaN(t)) return; const iso = t.toISOString(), g = iso.slice(0, 10);
    (nuovi[g] || (nuovi[g] = [])).push({ ora_gmt: iso.slice(11, 16), valuta: e.country, titolo: String(e.title || '').slice(0, 60) }); });
  Object.keys(nuovi).forEach(g => { cal[g] = nuovi[g].sort((a, b) => a.ora_gmt < b.ora_gmt ? -1 : 1); });
  return Object.keys(nuovi).length; }
async function aggiorna(DIR) { const cal = leggi(DIR);
  try { const r = await fetch(URL_CAL, { cache: 'no-store' }); if (!r.ok) throw new Error('risposta ' + r.status);
    const n = unisci(cal, await r.json()); cal._letto = new Date().toISOString();
    fs.writeFileSync(path.join(DIR, 'calendario_dati.json'), JSON.stringify(cal, null, 1)); console.log('calendario dei dati USD, EUR e GBP: ' + n + ' giorni con dati questa settimana');
  } catch (e) { console.log('CALENDARIO DEI DATI NON LETTO (' + e.message + '): uso quello in archivio'); }
  return cal; }
// il primo dato del giorno fra le 02:00 e le 20:00 GMT delle valute chieste (default USD; un evento senza valuta e' USD, come prima
// di S100); gli altri alla stessa ora stanno nel titolo; null se non ce n'e'
function delGiorno(cal, data, valute) { valute = valute || ['USD'];
  const l = ((cal && cal[data]) || []).filter(e => e.ora_gmt >= '02:00' && e.ora_gmt <= '20:00' && valute.indexOf(e.valuta || 'USD') >= 0); if (!l.length) return null;
  const primo = l[0], m = +primo.ora_gmt.slice(0, 2) * 60 + +primo.ora_gmt.slice(3, 5), u = m - 60, h = Math.floor(m / 60);
  return { ora_gmt: primo.ora_gmt, valuta: primo.valuta || 'USD', titolo: l.filter(e => e.ora_gmt === primo.ora_gmt).map(e => (e.valuta || 'USD') + ' ' + e.titolo).join(' + '),
    esci_gmt: (u < 600 ? '0' : '') + Math.floor(u / 60) + ':' + (u % 60 < 10 ? '0' : '') + (u % 60),
    ora_cinese_gmt: h % 2 ? h : h - 1 }; }   // inizio GMT dell'ora cinese che contiene il dato (ore dispari)
// il dato che conta per un cross: il primo del giorno fra le sue valute (EURUSD guarda USD ed EUR, GBPUSD USD e GBP, EURGBP EUR e GBP, EURJPY solo EUR, USDJPY solo USD)
function perCross(cal, data, cross) { const v = VALUTE.filter(x => cross.indexOf(x) >= 0); return v.length ? delGiorno(cal, data, v) : null; }
module.exports = { aggiorna, unisci, leggi, delGiorno, perCross, VALUTE, URL_CAL };
