'use strict';
// S112 (18/12/2026). Edu: "ci serve di inserire almeno uno dei cross che si muovono di piu' in ogni sessione"; alla proposta "metto GBPJPY e GBPAUD nella
// raccolta della notte come osservati, senza tradarli": "Si".
// CROSS OSSERVATI: ogni notte, PRIMA dell'entrata, il qimen (bilancia e ore della carta) di GBPJPY e GBPAUD col trend EMA calcolato come nel backtest
// (chiusure delle 21 GMT lun-ven) e il seme dell'apertura delle 00 GMT; la notte dopo l'esito (01 -> 21 GMT). Scrive osservati_live.json.
// NON entra nel registro, nei segnali ne' nell'EA: serve a contare dal vivo se il verso regge. Il qimen qui e' quello della carta da sola
// (senza Lio, senza contatore dei pip, canale e fila del trend, che sui nuovi non hanno storico nella raccolta).
// Una chiamata a /page per cross a notte (1.500 barre orarie, circa 60 giorni). OSSERVATI=GBPJPY,GBPAUD cambia l'elenco; OSSERVATI=no spegne.
const fs = require('fs'), path = require('path');
const BR = '子丑寅卯辰巳午未申酉戌亥', EMA_PIATTA = 2;
const f3 = p => { const d = String(p).replace(/[^0-9]/g, '').replace(/^0+/, ''); return d.slice(0, Math.abs(Number(p)) < 1 ? 2 : 3); };
function elenco() { const e = process.env.OSSERVATI; if (e === 'no') return []; return (e || 'GBPJPY,GBPAUD').split(',').map(s => s.trim().toUpperCase()).filter(Boolean); }
// barre -> riga del giorno "data" (null se manca l'apertura delle 00 GMT) + esiti da compilare
function calcola(cross, barre, data, DIR) {
  const T = global.XKDGTrend || require(path.join(DIR, 'trend.js'));
  if (!global.XKDGJieQiGMT) global.XKDGJieQiGMT = require(path.join(DIR, 'jieqi-gmt.js'));
  if (!global.XKDGSolarTime) global.XKDGSolarTime = require(path.join(DIR, 'solar-time.js'));
  const Q = require(path.join(DIR, 'qmdj.js')), pf = /JPY$/.test(cross) ? 100 : 10000, by = {};
  (barre || []).forEach(x => { if (!x || !x.t) return; const d = x.t.slice(0, 10), h = x.t.slice(11, 13); const g = (by[d] = by[d] || {});
    if (h === '00') g.o = x.o; if (h === '01') g.o1 = x.o; if (h === '20') g.c20 = x.c; if (h === '21') g.c = x.c; });
  const lv = d => ![0, 6].includes(new Date(d + 'T12:00:00Z').getUTCDay());
  const giorni = Object.keys(by).sort().filter(d => d < data && lv(d) && by[d].o != null && by[d].c != null);
  const oggi = by[data] || {}; if (oggi.o == null || giorni.length < 30) return { riga: null, by: by, pf: pf };
  const e = T.emaTrend(giorni.map(d => by[d].c)), tr = e.direction === 'up' ? 'LONG' : e.direction === 'down' ? 'SHORT' : null;
  const emaPip = (e.ema != null && e.emaPrev != null) ? Math.round(Math.abs(e.ema - e.emaPrev) * pf * 10) / 10 : null;
  const seed = parseInt(f3(oggi.o), 10), p = data.split('-').map(Number);
  const riga = { cross: cross, seed: seed, apertura: oggi.o, trend: tr, consolidato: !!e.consolidated, durata: e.runLen, ema_pip: emaPip,
    definito: !(emaPip != null && emaPip < EMA_PIATTA), qimen: null, segue: null, long: null, short: null, voci: [], ore: [], esito: null };
  if (!tr || !seed) return { riga: riga, by: by, pf: pf };
  try { const ch = Q.oraria(Date.UTC(p[0], p[1] - 1, p[2]), BR[((seed - 1) % 12 + 12) % 12]);
    if (ch) { riga.ora_seme = ch.pilastro; riga.giorno = ch.giorno; const b = Q.bilancia(ch, tr);
      if (b) { riga.qimen = b.dir || null; riga.segue = b.segue === undefined ? null : b.segue; riga.long = b.long; riga.short = b.short;
        riga.voci = b.voci.map(v => (v.dir ? v.dir + ' ' + v.peso : '-') + ' | ' + v.t); }
      riga.ore = (Q.oreCarta(ch, tr) || []).map(o => ({ ora_gmt: o.ora_gmt, pilastro: o.pilastro, segue: o.segue, forme: o.forme })); }
  } catch (err) { riga.errore = err.message; }
  return { riga: riga, by: by, pf: pf };
}
// esito di un giorno gia' scritto: apertura 01 GMT -> chiusura delle 20 GMT (= prezzo delle 21), come i trade dell'EA
function esito(r, g, pf) {
  if (!r || r.esito || !g) return false; const a = g.o1 != null ? g.o1 : g.o, z = g.c20 != null ? g.c20 : g.c; if (a == null || z == null) return false;
  const mossa = Math.round((z - a) * pf * 10) / 10;
  r.esito = { mossa: mossa, col_trend: r.trend ? Math.round(mossa * (r.trend === 'LONG' ? 1 : -1) * 10) / 10 : null,
    qimen_pip: r.qimen ? Math.round(mossa * (r.qimen === 'LONG' ? 1 : -1) * 10) / 10 : null };
  return true;
}
async function aggiorna(data, DIR, WORKER_URL, pausaMs) {
  const file = path.join(DIR, 'osservati_live.json'); let arch = {}; try { arch = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) {}
  const lista = elenco(); if (!lista.length) return null; let toccato = false;
  for (const cross of lista) {
    let pg = null;
    try { pg = await (await fetch(WORKER_URL + 'page?symbol=' + cross + '&interval=1h&size=1500', { cache: 'no-store' })).json(); }
    catch (e) { console.log('osservati ' + cross + ': ' + e.message); }
    if (pg && Array.isArray(pg.bars) && pg.bars.length) {
      const k = calcola(cross, pg.bars, data, DIR);
      Object.keys(arch).forEach(d => { if (d < data) (arch[d] || []).forEach(r => { if (r.cross === cross && esito(r, k.by[d], k.pf)) toccato = true; }); });
      if (k.riga && !(arch[data] || []).some(r => r.cross === cross)) { (arch[data] = arch[data] || []).push(k.riga); toccato = true; }   // scritto una volta, mai riscritto
    } else console.log('osservati ' + cross + ': nessuna barra');
    await new Promise(z => setTimeout(z, pausaMs == null ? 8000 : pausaMs));
  }
  if (toccato) { fs.writeFileSync(file, JSON.stringify(arch, null, 1));
    try { require('child_process').execSync('git add osservati_live.json', { cwd: DIR, stdio: 'ignore' }); } catch (e) {} }
  console.log('osservati: ' + lista.join(', ') + ' · ' + (arch[data] || []).map(r => r.cross + ' ' + (r.trend || '-') + ' qimen ' + (r.qimen || 'pari')).join(' · '));
  return arch[data] || null;
}
module.exports = { aggiorna, calcola, esito, elenco };
