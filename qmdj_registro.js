// Registro del sistema unito QMDJ sui trade di Lio (Edu 24/11/2026: "Procedi col sistema unito (Lio + qimen)").
// Ogni notte, PRIMA che il trade parta, scrive in qmdj_live.json cosa dice il QMDJ unito (ZFTY; DsHs dove lo ZFTY tace)
// su ogni trade di Lio del giorno: d'accordo, contro o muto. Non cambia i trade: serve a contare in avanti, con le regole
// del giorno (campo "regole" = impronta di qmdj.js). Una riga gia' scritta non viene piu' toccata.
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const BR = '子丑寅卯辰巳午未申酉戌亥';
// S83 (30/11/2026): GRIGLIA DI PARTENZA DEL TREND. Quanti degli ultimi 5 giorni di borsa (lun-ven, con le barre delle 00 e delle 21)
// il mercato ha seguito il trend EMA sullo stesso cross, a trend uguale a quello di oggi. Prezzi da orario_live.json; trend ed esito
// come misura_vivo.js (EMA sulle chiusure delle 21 dei giorni prima; esito = apertura delle 00 -> chiusura delle 21).
// Ritorna 5 solo se 5 su 5; 0 se il trend e' cambiato o mancano i dati. La bilancia (qmdj.js) ci mette un voto per "non segue".
let _orario;
function filaTrend(DIR, cross, data, tr) {
  try {
    if (_orario === undefined) { try { _orario = JSON.parse(fs.readFileSync(path.join(DIR, 'orario_live.json'), 'utf8')); } catch (e) { _orario = null; } }
    const B = _orario && (_orario[cross] || (_orario.crosses && _orario.crosses[cross])); if (!B) return 0;
    const T = global.XKDGTrend || require(path.join(DIR, 'trend.js')); if (!T || !T.emaTrend) return 0;
    const fest = d => [0, 6].includes(new Date(d + 'T12:00:00Z').getUTCDay()), by = {};
    for (const b of B) { const d = b.t.slice(0, 10), h = b.t.slice(11, 13); if (h === '00') (by[d] = by[d] || {}).o = b.o; else if (h === '21') (by[d] = by[d] || {}).c = b.c; }
    const gg = Object.keys(by).sort().filter(d => d < data && !fest(d) && by[d].o != null && by[d].c != null); if (gg.length < 20) return 0;
    let n = 0;
    for (let i = gg.length - 5; i < gg.length; i++) { const et = T.emaTrend(gg.slice(0, i).map(d => by[d].c)), t = et.direction === 'up' ? 'LONG' : et.direction === 'down' ? 'SHORT' : null;
      if (t !== tr) return 0; if ((by[gg[i]].c > by[gg[i]].o ? 'LONG' : 'SHORT') === tr) n++; }
    return n;
  } catch (e) { return 0; }
}
// S83 (30/11/2026, Edu: "lo ZF che e' l'indicatore del trend si deve rafforzare con l'incremento dei pip 'macinati' sul suo percorso.
// Durante un periodo relativamente calmo azzeriamo il contatore. Ad ogni guadagno o perdita mettiamo i due valori, esempio +30/-90.
// Facciamo contare i pip come una forza energetica che si aggiunge alla forza stagionale del palazzo dove sta lo ZF").
// CONTATORE DEI PIP per cross, alla vigilia del giorno "data": pip saliti e pip scesi (chiusura delle 21 su chiusura delle 21) dall'ultimo
// periodo calmo. I numeri che Edu non ha fissato sono di Claude: periodo calmo = la chiusura sta a meno di 1,5 escursioni giornaliere
// mediane (40 giorni) dalla chiusura di 10 giorni prima -> il contatore si azzera. "forza" = (pip col trend - pip contro) in escursioni.
function contatorePip(DIR, cross, data, tr) {
  try {
    if (_orario === undefined) { try { _orario = JSON.parse(fs.readFileSync(path.join(DIR, 'orario_live.json'), 'utf8')); } catch (e) { _orario = null; } }
    const B = _orario && (_orario[cross] || (_orario.crosses && _orario.crosses[cross])); if (!B) return null;
    const fest = d => [0, 6].includes(new Date(d + 'T12:00:00Z').getUTCDay()), by = {}, med = a => { const x = a.slice().sort((p, q) => p - q); return x[Math.floor(x.length / 2)]; };
    for (const b of B) { const d = b.t.slice(0, 10), h = b.t.slice(11, 13), g = by[d] = by[d] || { hi: -1e9, lo: 1e9 }; g.hi = Math.max(g.hi, b.o, b.c); g.lo = Math.min(g.lo, b.o, b.c); if (h === '00') g.o = b.o; else if (h === '21') g.c = b.c; }
    const gg = Object.keys(by).sort().filter(d => d < data && !fest(d) && by[d].o != null && by[d].c != null); if (gg.length < 45) return null;
    const C = gg.map(d => by[d].c), Rg = gg.map(d => by[d].hi - by[d].lo), pip = /JPY$/.test(cross) ? 100 : 10000; let up = 0, dn = 0, da = null, u = 0;
    for (let i = 40; i < gg.length; i++) { u = med(Rg.slice(i - 40, i)); const m = C[i] - C[i - 1]; if (m > 0) up += m; else dn -= m; if (da == null) da = gg[i];
      if (Math.abs(C[i] - C[i - 10]) < 1.5 * u) { up = 0; dn = 0; da = null; } }
    const net = u ? (tr === 'LONG' ? up - dn : dn - up) / u : 0;
    return { su: Math.round(up * pip), giu: Math.round(dn * pip), dal: da, forza: Math.round(net * 10) / 10, testo: '+' + Math.round(up * pip) + '/-' + Math.round(dn * pip) + (da ? ' dal ' + da : ' (azzerato)') };
  } catch (e) { return null; }
}
function aggiorna(reg, data, DIR, feed) {
  const file = path.join(DIR, 'qmdj_live.json');
  let arch = {}; try { arch = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) {}
  if (arch[data]) return arch[data];                       // gia' scritto: non si riscrive dopo l'esito
  if (!global.XKDGJieQiGMT) global.XKDGJieQiGMT = require(path.join(DIR, 'jieqi-gmt.js'));
  if (!global.XKDGSolarTime) global.XKDGSolarTime = require(path.join(DIR, 'solar-time.js'));
  const Q = require(path.join(DIR, 'qmdj.js'));
  const regole = crypto.createHash('md5').update(fs.readFileSync(path.join(DIR, 'qmdj.js'))).digest('hex').slice(0, 8);
  const p = data.split('-').map(Number), righe = [];
  for (const t of (reg[data] || [])) {
    if (t.livello !== 'LI' || t.cantina || (t.signal !== 'LONG' && t.signal !== 'SHORT') || !t.seed) continue;
    const tr = /LONG/i.test(t.trend) ? 'LONG' : /SHORT/i.test(t.trend) ? 'SHORT' : null; if (!tr) continue;
    const ch = Q.oraria(Date.UTC(p[0], p[1] - 1, p[2]), BR[((t.seed - 1) % 12 + 12) % 12]); if (!ch) continue;
    const fila = filaTrend(DIR, t.cross, data, tr); ch.filaTrend = fila;   // S83: griglia di partenza del trend
    const cpip = contatorePip(DIR, t.cross, data, tr); ch.pipZF = cpip ? cpip.forza : null; ch.pipTesto = cpip ? cpip.testo : null;   // S83: contatore dei pip (forza dello ZF)
    const u = Q.unito(ch, tr) || {};
    // S78 (Edu 25/11/2026): la BILANCIA scritta prima dell'entrata. Indicazioni del QMDJ (pesi a 1) + Lio (1 punto, 2 se forte).
    // Non decide niente: serve a contare in avanti.
    let bil = null;
    try { const b = Q.bilancia ? Q.bilancia(ch, tr) : null;
      if (b) { const pl = (t.forza || 'forte') === 'forte' ? 2 : 1, L = b.long + (t.signal === 'LONG' ? pl : 0), S = b.short + (t.signal === 'SHORT' ? pl : 0);
        bil = { qmdj: b.dir, long_qmdj: b.long, short_qmdj: b.short, long: L, short: S, dir: L > S ? 'LONG' : S > L ? 'SHORT' : null,
          voci: b.voci.map(v => (v.dir ? v.dir + ' ' + v.peso : '-') + ' | ' + v.t).concat([t.signal + ' ' + pl + ' | Lio ' + (t.forza || 'forte')]) };
        bil.verso = !bil.dir ? 'pari' : (bil.dir === t.signal ? 'per Lio' : 'contro Lio'); } } catch (e) {}
    // S79 (25/11/2026): il verdetto (qmdj) lo da' la bilancia; "cascata" = cosa avrebbe detto la vecchia cascata, per contare in avanti.
    righe.push({ cross: t.cross, lio: t.signal, forza: t.forza || '', trend: tr, seed: t.seed, qmdj: u.dir || null, da: u.da || null, cascata: u.cascata === undefined ? null : u.cascata, motivo: u.motivo || null, flusso: flussoTesto(Q, ch),
      verso: !u.dir ? 'muto' : (u.dir === t.signal ? 'accordo' : 'contro'), segueForte: !!u.segueForte, fila: fila, pip: cpip, bilancia: bil });
  }
  // S80 (28/11/2026, Edu: "Vale la pena usare il qimen quando Lio tace, fallo"): il verdetto del qimen (bilancia) scritto PRIMA dell'entrata
  // anche sui cross dove Lio e' fermo (nessun trade di Lio nel registro del giorno), col trend EMA consolidato e il seme non sul bordo.
  // Serve a contare in avanti e a mostrarlo nell'app. NON va all'EA (misura 27/11: qimen da solo coi fermi di Lio 52,8% · 54,7%).
  const fermi = [];
  try { const conLio = {}; (reg[data] || []).forEach(t => { if (t.signal === 'LONG' || t.signal === 'SHORT') conLio[t.cross] = 1; });
    for (const r of ((feed && feed.date === data && feed.rows) || [])) {
      if (!r || r.status !== 'ok' || conLio[r.cross] || r.seedFragile === true || r.emaConsolidated === false || !r.branch) continue;
      const tr = r.direction === 'up' ? 'LONG' : r.direction === 'down' ? 'SHORT' : null; if (!tr) continue;
      const ch = Q.oraria(Date.UTC(p[0], p[1] - 1, p[2]), r.branch); if (!ch) continue;
      const fila = filaTrend(DIR, r.cross, data, tr); ch.filaTrend = fila;   // S83: griglia di partenza del trend
      const cpip = contatorePip(DIR, r.cross, data, tr); ch.pipZF = cpip ? cpip.forza : null; ch.pipTesto = cpip ? cpip.testo : null;   // S83: contatore dei pip (forza dello ZF)
      const b = Q.bilancia ? Q.bilancia(ch, tr) : null; if (!b) continue;
      fermi.push({ cross: r.cross, trend: tr, seed: r.seed == null ? null : r.seed, qmdj: b.dir || null, long: b.long, short: b.short, scarto: Math.abs(b.long - b.short),
        segue: b.dir ? b.dir === tr : null, fila: fila, pip: cpip, voci: b.voci.map(v => (v.dir ? v.dir + ' ' + v.peso : '-') + ' | ' + v.t), flusso: flussoTesto(Q, ch) });
    } } catch (e) {}
  arch[data] = { scritto: new Date().toISOString(), regole: regole, trades: righe, fermi: fermi };
  fs.writeFileSync(file, JSON.stringify(arch, null, 1));
  return arch[data];
}
// LOTTO (Edu 24/11/2026, "D'accordo con la tua proposta"): 0,02 solo sui trade FORTI di Lio col QMDJ unito d'accordo; 0,01 su tutto
// il resto. L'EA da' il lotto pieno solo quando il campo forza e' esattamente "forte": quindi un forte senza l'accordo del QMDJ
// esce come "forte-lotto-minimo". La forza vera di Lio resta in forza_lio. Se il verdetto manca (errore) si va al lotto minimo.
// S78 (25/11/2026, Edu: "dove Lio sta intorno al 50% non si trada!"; "non voglio che il disastro di una perdita continua su
// AUDUSD si ripeta"): caselle di Lio che NON vanno all'EA. AUDUSD debole contro il trend: Lio 46,7% (30) · 40,9% (22),
// unica casella sotto il 50% nei due periodi (ESITI_BILANCIA_25_11_2026.md). Il trade resta nel registro: si continua a misurarlo.
// EURGBP debole (col trend e contro): 50,6% · 50,7% (Edu 25/11/2026: "Ovvio").
const NON_TRADARE = [{ cross: 'AUDUSD', forza: 'debole', trend: 'contro' }, { cross: 'EURGBP', forza: 'debole' }];
// S78 (25/11/2026, Edu su EURJPY 06/11: "o il qimen interviene per aggiustare la decisione finale oppure bisogna capire perche' Lio
// ha sbagliato"): due tipi di trade dove Lio sta sotto il 50% nei due periodi (qmdj_lavoro/lio_voci_contro.js):
//   - Lio debole col sistema D contro: 36,7% (245) · 42,0% (193), in perdita di pip in tutti e due;
//   - Lio media col Semplificato E il qimen contro: 47,9% (146) · 45,4% (163), in perdita di pip in tutti e due.
// Le voci si leggono dal testo del registro ("Sistema D SHORT", "Semplificato SHORT"); il qimen da qmdj_live (verso 'contro').
// S79 (Edu 25/11/2026, flusso del qi): il percorso del qi del mese scritto in parole, PRIMA dell'entrata. Solo informazione: non decide.
function flussoTesto(Q, ch) { try { const f = Q.flussoQi && Q.flussoQi(ch); if (!f) return null;
  const N = { 1:'Kan', 2:'Kun', 3:'Zhen', 4:'Xun', 6:'Qian', 7:'Dui', 8:'Gen', 9:'Li' }, giro = v => v.map(k => N[k] + (k === f.zf ? ' (ZF)' : k === f.ty ? ' (TY)' : ch.palaces[k].zhiShi ? ' (ZS)' : k === f.pm ? ' (ramo del mese)' : '')).join(' genera ');
  if (f.zf === f.ty) return 'ZF e TY nello stesso palazzo';
  if (f.arrivaZF && f.arrivaTY) return f.viaTY.includes(f.zf) ? 'il qi passa dallo ZF e finisce sul TY: ' + giro(f.viaTY) : f.viaZF.includes(f.ty) ? 'il qi passa dal TY e finisce sullo ZF: ' + giro(f.viaZF) : 'il qi arriva a tutti e due: ' + giro(f.viaZF) + ' | ' + giro(f.viaTY);
  if (f.arrivaZF) return 'il qi del mese nutre lo ZF: ' + giro(f.viaZF);
  if (f.arrivaTY) return 'il qi del mese nutre il TY: ' + giro(f.viaTY);
  return 'il qi del mese (' + N[f.pm] + ') non arriva ne\' allo ZF ne\' al TY';
} catch (e) { return null; } }
function voce(t, nome) { const m = new RegExp('(?:^|[ ·‖]) ?' + nome + ' (LONG|SHORT)').exec(t.voci || t.decisore || ''); return m ? m[1] : null; }
function motivoNo(t, versoQm) {
  const fl = t.forza || 'forte', ct = (t.trend === 'LONG' || t.trend === 'SHORT') ? (t.trend === t.signal ? 'con' : 'contro') : null;
  if (NON_TRADARE.some(n => n.cross === t.cross && (!n.forza || n.forza === fl) && (!n.trend || n.trend === ct))) return 'casella del cross dove Lio sta intorno al 50%';
  const op = t.signal === 'LONG' ? 'SHORT' : 'LONG';
  if (fl === 'debole' && voce(t, 'Sistema D') === op) return 'Lio debole col sistema D contro';
  if (fl === 'media' && voce(t, 'Semplificato') === op && versoQm === 'contro') return 'Lio media col Semplificato e il qimen contro';
  return null;
}
function segnaliTrades(lio, qm) {
  const per = {}; ((qm && qm.trades) || []).forEach(r => { per[r.cross] = r.verso; });
  return lio.filter(t => !motivoNo(t, per[t.cross])).map(t => { const fl = t.forza || 'forte', v = per[t.cross] || 'manca';
    return { cross: t.cross, dir: t.signal, forza: fl !== 'forte' ? fl : (v === 'accordo' ? 'forte' : 'forte-lotto-minimo'), forza_lio: fl, qmdj: v }; });
}
function segnaliSaltati(lio, qm) { const per = {}; ((qm && qm.trades) || []).forEach(r => { per[r.cross] = r.verso; });
  return lio.map(t => ({ t, m: motivoNo(t, per[t.cross]) })).filter(x => x.m).map(x => ({ cross: x.t.cross, dir: x.t.signal, forza_lio: x.t.forza || 'forte', motivo: x.m })); }
function segnaliFermi(qm) { return ((qm && qm.fermi) || []).filter(f => f.qmdj).map(f => ({ cross: f.cross, dir: f.qmdj, trend: f.trend, segue: f.segue, scarto: f.scarto })); }
module.exports = { contatorePip, filaTrend, aggiorna, segnaliTrades, segnaliSaltati, segnaliFermi };
if (require.main === module) {   // prova a mano: node qmdj_registro.js AAAA-MM-GG
  global.window = global; const lj = require('lunar-javascript'); global.Solar = lj.Solar; global.Lunar = lj.Lunar;
  const reg = JSON.parse(fs.readFileSync(path.join(__dirname, 'registro_live.json'), 'utf8')), qm = aggiorna(reg, process.argv[2], __dirname);
  console.log(JSON.stringify(qm, null, 1));
  console.log(JSON.stringify(segnaliTrades((reg[process.argv[2]] || []).filter(t => t.livello === 'LI' && !t.cantina && (t.signal === 'LONG' || t.signal === 'SHORT')), qm)));
}
