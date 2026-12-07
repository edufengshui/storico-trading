// S100 (07/12/2026, Edu: "nel software non puoi aggiungere una sezione cliccando la quale il singolo trade viene visualizzato con l'EMA,
// le trend lines e i vari commenti? Quasi aiuterebbe anche me a fare analisi"). La raccolta notturna scrive grafici.json: per ognuno dei
// nove cross le ultime GIORNI candele giornaliere (00-21 GMT, lun-ven), l'EMA del trend (EMA 12 sulle chiusure, la stessa di trend.js),
// le due linee del canale del tratto (qmdj_registro.canaleTratto), e i commenti del giorno (trend, tratto, pip macinati, canale, Lio,
// qimen, ore segnate, dato del giorno, cosa fa l'EA). L'app (trading/grafico.js) lo legge e lo disegna.
const fs = require('fs'), path = require('path');
const CROSS = ['EURUSD', 'GBPUSD', 'USDJPY', 'USDCHF', 'AUDUSD', 'USDCAD', 'NZDUSD', 'EURJPY', 'EURGBP'], GIORNI = 70, EMA = 12;
function candele(DIR, cross, data) {
  const j = JSON.parse(fs.readFileSync(path.join(DIR, 'orario_live.json'), 'utf8')), B = j[cross] || (j.crosses && j.crosses[cross]) || [], by = {};
  for (const b of B) { const d = b.t.slice(0, 10), h = b.t.slice(11, 13), g = by[d] = by[d] || { d, h: -1e9, l: 1e9 };
    g.h = Math.max(g.h, b.h != null ? b.h : Math.max(b.o, b.c)); g.l = Math.min(g.l, b.l != null ? b.l : Math.min(b.o, b.c)); if (h === '00') g.o = b.o; if (h === '21') g.c = b.c; }
  return Object.values(by).filter(g => g.d < data && ![0, 6].includes(new Date(g.d + 'T12:00:00Z').getUTCDay()) && g.o != null && g.c != null).sort((a, b) => a.d < b.d ? -1 : 1);
}
function ema(C) { const k = 2 / (EMA + 1), out = []; let prev = null;
  for (let i = 0; i < C.length; i++) { if (i < EMA - 1) { out.push(null); continue; } if (i === EMA - 1) { let s = 0; for (let q = 0; q < EMA; q++) s += C[q]; prev = s / EMA; } else prev = C[i] * k + prev * (1 - k); out.push(prev); }
  return out; }
function costruisci(DIR, data, reg, qm, segnali, QR) {
  const out = { data, generato: new Date().toISOString(), ema: EMA, cross: {} };
  const righe = ((qm && qm.trades) || []).concat((qm && qm.fermi) || []), giorno = (reg && reg[data]) || [];
  for (const c of CROSS) { try {
    const G = candele(DIR, c, data); if (G.length < 30) continue; const cif = /JPY/.test(c) ? 3 : 5, r5 = x => +x.toFixed(cif), E = ema(G.map(g => g.c));
    const r = righe.find(x => x.cross === c) || {}, lv = giorno.find(x => x.cross === c) || {};
    const tr = r.trend || (/LONG/i.test(lv.trend || '') ? 'LONG' : /SHORT/i.test(lv.trend || '') ? 'SHORT' : (E[E.length - 1] > E[E.length - 2] ? 'LONG' : 'SHORT'));
    const p = QR.contatorePip(DIR, c, data, tr), can = p && p.canale, da = Math.max(0, G.length - GIORNI);
    const t = ((segnali && segnali.trades) || []).find(x => x.cross === c), sl = ((segnali && segnali.saltati) || []).find(x => x.cross === c);
    const ore = (r.ore || []).map(o => o.pilastro + ' ' + (o.ora_gmt < 10 ? '0' : '') + o.ora_gmt + '-' + (o.ora_gmt + 2) + ' GMT: ' + o.dir + ' (' + (o.segue ? 'segue' : 'non segue') + ')');
    const com = [];
    com.push({ k: 'Trend EMA', t: tr + (p && p.verso ? ' · tratto ' + p.verso + ' dal ' + p.dal + (p.verso === tr ? ' (d\'accordo)' : ' (IN DISACCORDO)') : '') });
    if (p && p.testo) com.push({ k: 'Pip macinati', t: p.testo + ' · forza ' + p.forza });
    const toc = !can && p && p.tocco ? p.tocco : null;   // S101: prezzo sulla linea, rimbalzo non confermato
    com.push({ k: 'Canale', t: can ? can.testo : toc ? toc.testo + (toc.verso !== tr ? ' (linea del tratto ' + toc.verso + ', contro il trend EMA)' : '') : 'il software non trova un canale leggibile su questo tratto' });
    if (lv.signal === 'LONG' || lv.signal === 'SHORT') com.push({ k: 'Lio', t: lv.signal + ' ' + (lv.forza || 'forte') + (lv.signal === tr ? ', col trend' : ', contro il trend') });
    else com.push({ k: 'Lio', t: 'fermo' });
    if (r.motivo || r.qmdj || r.long != null) com.push({ k: 'Qimen', regola: true, t: (r.qmdj ? r.qmdj : 'tace') + (r.motivo ? ' · ' + r.motivo : (r.long != null ? ' · per LONG ' + r.long + ', per SHORT ' + r.short : '')) });
    if (ore.length) com.push({ k: 'Ore segnate', regola: true, t: ore.join(' · ') });
    try { const PT = require(path.join(DIR, 'posizioni_trader.js')), pt = PT.testo((PT.delGiorno(DIR, data) || {})[c], c); if (pt) com.push({ k: 'Posizioni dei trader', t: pt }); } catch (e) {}
    if (t && t.dato) com.push({ k: 'Dato del giorno', t: t.dato.titolo + ' alle ' + t.dato.ora_gmt + ' GMT' });
    com.push({ k: 'EA', t: t ? t.dir + ' alle ' + (t.ora_gmt < 10 ? '0' : '') + (t.ora_gmt == null ? 1 : t.ora_gmt) + ':00 GMT, ' + (t.forza === 'forte' ? 'lotto pieno' : t.forza === 'forte-lotto-minimo' ? 'lotto minimo' : t.forza) + (t.motivo ? ' · ' + t.motivo : '')
      : sl ? 'non si apre: ' + sl.motivo : 'nessun trade' });
    out.cross[c] = { trend: tr, candele: G.slice(da).map(g => [g.d, r5(g.o), r5(g.h), r5(g.l), r5(g.c)]), ema: E.slice(da).map(x => x == null ? null : r5(x)),
      canale: can ? { stato: can.stato, pos: can.pos, dal: can.dal, giorni: can.giorni, linea0: can.linea0, linea: can.linea, bordo0: can.bordo0, bordo: can.bordo, verso: p.verso } : null,
      tocco: toc ? { dal: toc.dal, tocco: toc.tocco, giorni: toc.giorni, linea0: toc.linea0, linea: toc.linea, verso: toc.verso } : null,
      trade: t ? { dir: t.dir, ora_gmt: t.ora_gmt == null ? 1 : t.ora_gmt } : null, commenti: com };
  } catch (e) { console.log('grafico ' + c + ' non fatto: ' + e.message); } }
  fs.writeFileSync(path.join(DIR, 'grafici.json'), JSON.stringify(out));
  return out;
}
module.exports = { costruisci, candele, ema };
if (require.main === module) {   // prova a mano: node grafici.js AAAA-MM-GG
  const DIR = __dirname, data = process.argv[2], rd = f => { try { return JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')); } catch (e) { return null; } };
  const sg = rd('segnali.json'), o = costruisci(DIR, data, rd('registro_live.json'), (rd('qmdj_live.json') || {})[data], sg && sg.data === data ? sg : null, require('./qmdj_registro.js'));
  for (const c in o.cross) console.log(c, o.cross[c].candele.length, JSON.stringify(o.cross[c].canale), '\n ', o.cross[c].commenti.map(x => x.k + ': ' + x.t.slice(0, 110)).join('\n  '));
}
