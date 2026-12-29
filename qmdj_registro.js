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
// S84 (01/12/2026): CONTATORE DEI PIP DALLA NASCITA DEL TREND. Edu, guardando EURUSD (short nato il 20/08/2026: +644/-1438 pip al 30/11,
// mentre il contatore di S83, azzerato a ogni pausa, leggeva +73/-228): "Assolutamente si" a contare dalla nascita e azzerare solo
// quando il trend gira. Nascita = giorno dell'estremo (chiusure delle 21, lun-ven) da cui il tratto e' partito; il tratto GIRA quando la
// chiusura torna indietro di QMDJ_PIP_GIRO (4) escursioni giornaliere mediane dall'ultimo estremo (numero di Claude, come nascita_trend.js).
// forza = (pip nel verso del trend EMA - pip contro) / escursione giornaliera mediana (40 giorni). sale = lo stesso saldo col segno del
// prezzo (positivo = il cross sale), per la forza delle valute. Tutto sui giorni PRIMA di data. Il contatore di S83 (periodo calmo) e' in git.
const PIP_GIRO = 4;
// S100 (07/12/2026): IL CANALE DEL TRATTO. Edu, col grafico giornaliero di USDJPY e le due linee disegnate (supporto sotto, tetto sopra):
// "quando il prezzo si avvicina al tetto o e' appena rimbalzato verso il basso, i 'macinati' di un trend long hanno meno forza di quando
// invece si ha una situazione contraria in cui il prezzo va a sbattere contro il supporto del trend in basso e ricomincia a salire. Qui i
// macinati ingranando la marcia ed esprimono piu' potenza"; "e' un'area di rimbalzo e vale anche per la linea di resistenza in alto".
// COME LO CALCOLA IL SOFTWARE (geometria e numeri di Claude, detti a Edu): dalla nascita del tratto a ieri, la linea di SUPPORTO e' l'ultimo
// lato lungo (almeno CAN_LATO 8 giorni, finito almeno CAN_FERMO 3 giorni fa) del guscio che sta sotto tutti i minimi; il TETTO e' l'ultimo
// lato lungo del guscio sopra i massimi, da dove parte il supporto (senza: la parallela per il massimo piu' lontano; per un tratto SHORT tutto rovesciato: la linea del trend sta sopra,
// il fondo del canale sotto). pos = dove sta l'ultima chiusura fra linea del trend (0) e bordo
// opposto (1). Stato: 'tetto' = pos >= CAN_ALTO (0,75), oppure negli ultimi CAN_GIORNI (5) il prezzo ha toccato l'area del bordo (entro
// CAN_AREA 0,25 giornate) e l'ultima chiusura e' sotto quella del giorno del tocco; 'supporto' = negli ultimi 5 giorni ha toccato l'area della linea del trend
// e l'ultima chiusura e' nel verso del tratto. Altrimenti 'mezzo'.
const CAN_LATO = 8, CAN_FERMO = process.env.CAN_FERMO != null ? +process.env.CAN_FERMO : 3, CAN_ALTO = 0.75, CAN_AREA = 0.25, CAN_GIORNI = 5;
function canaleTratto(HI, LO, C, nato, dir, u, cifre) {
  try { const n = C.length; if (!dir || n - nato < CAN_LATO + CAN_FERMO + 2) return null;
    const lo = dir > 0 ? LO : HI.map(x => -x), hi = dir > 0 ? HI : LO.map(x => -x), c = dir > 0 ? C : C.map(x => -x);   // tratto SHORT: tutto rovesciato
    const lato = (v, sotto, da, fermo) => { const h = [];   // guscio sotto i minimi (sotto) o sopra i massimi
        for (let j = da; j < n; j++) { while (h.length >= 2) { const p = h[h.length - 2], q = h[h.length - 1], x = (v[q] - v[p]) * (j - p) - (v[j] - v[p]) * (q - p); if (sotto ? x >= 0 : x <= 0) h.pop(); else break; } h.push(j); }
        for (let k = h.length - 1; k >= 1; k--) if (h[k] - h[k - 1] >= CAN_LATO && h[k] <= n - 1 - fermo) return { a: h[k - 1], b: h[k], m: (v[h[k]] - v[h[k - 1]]) / (h[k] - h[k - 1]) };
        return null; };
    // S100 (Edu 09/12/2026, GBPUSD: "Non sta sbattendo contro il tetto del canale discendente?"): in una cascata senza rimbalzi l'unico
    // lato lungo arriva fino agli ultimi giorni e la regola dei 3 giorni lo scartava: ora si tiene (fresca) e il prezzo risulta SULLA linea.
    let S = lato(lo, true, nato, CAN_FERMO), fresca = false; if (!S || S.m <= 0) { S = lato(lo, true, nato, 0); fresca = true; } if (!S || S.m <= 0) return null; const sup = j => lo[S.a] + S.m * (j - S.a);
    // Edu 07/12/2026 (USDJPY: "il prezzo e' appena sbattuto sul tetto e sta tornando indietro"): il tetto e' la linea PER I MASSIMI come la
    // disegna lui, non la parallela (che su USDJPY stava a 162,4 e non vedeva il tocco del 02/12): ultimo lato lungo del guscio sopra i
    // massimi, contati da dove parte la linea di supporto. Senza un lato lungo che sale: la parallela per il massimo piu' lontano.
    const T = lato(hi, false, S.a, 0); let tet;
    if (T && T.m > 0) tet = j => hi[T.a] + T.m * (j - T.a); else { let w = 0; for (let j = S.a; j < n; j++) w = Math.max(w, hi[j] - sup(j)); tet = j => sup(j) + w; }
    if (tet(n) - sup(n) < u) return null;   // canale piu' stretto di una giornata: non e' un canale
    const pos = (c[n - 1] - sup(n - 1)) / (tet(n - 1) - sup(n - 1));
    let toccoT = -1, toccoS = -1; for (let j = Math.max(S.b + (fresca || S.b > n - 4 ? 0 : 1), n - CAN_GIORNI); j < n; j++) { if (hi[j] >= tet(j) - CAN_AREA * u) toccoT = j; if (lo[j] <= sup(j) + CAN_AREA * u) toccoS = j; }
    let stato = 'mezzo';
    if (toccoS >= 0 && toccoS >= toccoT && c[n - 1] > c[n - 2] && c[n - 1] > sup(n - 1) - CAN_AREA * u) stato = 'supporto';
    else if (pos >= CAN_ALTO || (toccoT >= 0 && toccoT < n - 1 && c[n - 1] < c[toccoT])) stato = 'tetto';   // vicino al tetto, o toccato e da allora chiude piu' in basso
    if (stato === 'mezzo' && toccoS >= 0 && toccoS >= toccoT && pos <= 0.25) stato = 'linea';   // sulla linea del trend, non ancora ripartito: non cambia il voto
    const f = x => (dir > 0 ? x : -x).toFixed(cifre), nL = dir > 0 ? 'supporto del trend' : 'resistenza del trend', nB = dir > 0 ? 'tetto del canale' : 'fondo del canale';
    return { stato, pos: Math.round(pos * 100) / 100, linea: +f(sup(n)), bordo: +f(tet(n)), da: S.a, linea0: +f(sup(S.a)), bordo0: +f(tet(S.a)), n: n,
      testo: nL + ' ' + f(sup(n)) + ', ' + nB + ' ' + f(tet(n)) + ', prezzo al ' + Math.round(pos * 100) + '% del canale: ' +
        (stato === 'tetto' ? (dir > 0 ? 'vicino al tetto o appena respinto verso il basso' : 'vicino al fondo o appena respinto verso l\'alto') + ', i pip macinati hanno meno forza'
          : stato === 'supporto' ? (dir > 0 ? 'ha toccato il supporto del trend e ricomincia a salire' : 'ha toccato la resistenza del trend e ricomincia a scendere') + ', i pip macinati ingranano la marcia' : stato === 'linea' ? 'e\' sulla linea del trend e non e\' ancora ripartito: o riparte col trend o la rompe' : 'a meta\' strada') };
  } catch (e) { return null; } }
// S101 (07/12/2026, Edu "Fallo"): quando il canale non c'e' perche' il prezzo sta toccando la linea proprio adesso (ultimo punto della
// linea negli ultimi CAN_FERMO giorni: il rimbalzo non e' ancora confermato), si dice e si disegna la linea. SOLO per l'app (sezione
// Grafici): non entra in nessuna decisione. Edu: "il prezzo deve accumulare energia per avere la forza per sfondare un supporto o una
// resistenza nella trend line".
function lineaTocco(HI, LO, nato, dir, cifre) {
  try { const n = LO.length; if (!dir || n - nato < CAN_LATO + 2) return null; const lo = dir > 0 ? LO : HI.map(x => -x), h = [];
    for (let j = nato; j < n; j++) { while (h.length >= 2) { const p = h[h.length - 2], q = h[h.length - 1], x = (lo[q] - lo[p]) * (j - p) - (lo[j] - lo[p]) * (q - p); if (x >= 0) h.pop(); else break; } h.push(j); }
    let S = null; for (let k = h.length - 1; k >= 1; k--) if (h[k] - h[k - 1] >= CAN_LATO) { S = { a: h[k - 1], b: h[k], m: (lo[h[k]] - lo[h[k - 1]]) / (h[k] - h[k - 1]) }; break; }
    if (!S || S.m <= 0 || S.b <= n - 1 - 3) return null;
    const f = x => +(dir > 0 ? x : -x).toFixed(cifre);
    return { a: S.a, b: S.b, linea0: f(lo[S.a]), linea: f(lo[S.a] + S.m * (n - S.a)), giorni: n - S.a, lungo: S.b - S.a };
  } catch (e) { return null; } }
function contatorePip(DIR, cross, data, tr) {
  try {
    if (_orario === undefined) { try { _orario = JSON.parse(fs.readFileSync(path.join(DIR, 'orario_live.json'), 'utf8')); } catch (e) { _orario = null; } }
    const B = _orario && (_orario[cross] || (_orario.crosses && _orario.crosses[cross])); if (!B) return null;
    const fest = d => [0, 6].includes(new Date(d + 'T12:00:00Z').getUTCDay()), by = {}, med = a => { const x = a.slice().sort((p, q) => p - q); return x[Math.floor(x.length / 2)]; };
    for (const b of B) { const d = b.t.slice(0, 10), h = b.t.slice(11, 13), g = by[d] = by[d] || { hi: -1e9, lo: 1e9, hv: -1e9, lv: 1e9 }; g.hi = Math.max(g.hi, b.o, b.c); g.lo = Math.min(g.lo, b.o, b.c); g.hv = Math.max(g.hv, b.h != null ? b.h : Math.max(b.o, b.c)); g.lv = Math.min(g.lv, b.l != null ? b.l : Math.min(b.o, b.c)); if (h === '00') g.o = b.o; else if (h === '21') g.c = b.c; }
    const gg = Object.keys(by).sort().filter(d => d < data && !fest(d) && by[d].o != null && by[d].c != null); if (gg.length < 45) return null;
    const C = gg.map(d => by[d].c), Rg = gg.map(d => by[d].hi - by[d].lo), pip = /JPY$/.test(cross) ? 100 : 10000, P0 = 10;
    let dir = 0, ext = P0, nato = P0, u = 0;
    for (let j = P0 + 1; j < gg.length; j++) { u = med(Rg.slice(Math.max(0, j - 39), j + 1));
      if (dir === 0) { if (Math.abs(C[j] - C[P0]) > PIP_GIRO * u) { dir = C[j] > C[P0] ? 1 : -1; ext = j; } }
      else if ((C[j] - C[ext]) * dir > 0) ext = j;
      else if ((C[ext] - C[j]) * dir > PIP_GIRO * u) { dir = -dir; nato = ext; ext = j; } }
    if (!dir || !u) return { su: 0, giu: 0, dal: null, forza: 0, sale: 0, verso: null, testo: '+0/-0 (nessun tratto)' };
    let up = 0, dn = 0; for (let k = nato + 1; k < gg.length; k++) { const m = C[k] - C[k - 1]; if (m > 0) up += m; else dn -= m; }
    const sale = (up - dn) / u, net = tr === 'LONG' ? sale : -sale;
    const can = canaleTratto(gg.map(d => by[d].hv), gg.map(d => by[d].lv), C, nato, dir, u, /JPY$/.test(cross) ? 3 : 5);
    if (can) { can.dal = gg[can.da]; can.giorni = can.n - can.da; delete can.da; delete can.n; }
    let toc = can ? null : lineaTocco(gg.map(d => by[d].hv), gg.map(d => by[d].lv), nato, dir, /JPY$/.test(cross) ? 3 : 5);
    if (toc) { const nome = dir > 0 ? 'supporto' : 'resistenza', gm = d => d.slice(8, 10) + '/' + d.slice(5, 7);
      toc = { dal: gg[toc.a], tocco: gg[toc.b], giorni: toc.giorni, linea0: toc.linea0, linea: toc.linea, verso: dir > 0 ? 'LONG' : 'SHORT',
        testo: 'il prezzo sta toccando la linea del trend (' + nome + ' ' + toc.linea + ', linea di ' + toc.lungo + ' giorni, ultimo tocco il ' + gm(gg[toc.b]) + '): rimbalzo non ancora confermato, il canale si disegna dopo 3 giorni' }; }
    return { canale: can, tocco: toc, su: Math.round(up * pip), giu: Math.round(dn * pip), dal: gg[nato], fino: gg[gg.length - 1], verso: dir > 0 ? 'LONG' : 'SHORT', forza: Math.round(net * 10) / 10, sale: Math.round(sale * 10) / 10,
      testo: '+' + Math.round(up * pip) + '/-' + Math.round(dn * pip) + ' dal ' + gg[nato] + ' (tratto ' + (dir > 0 ? 'LONG' : 'SHORT') + ')' };
  } catch (e) { return null; }
}
// S84 (01/12/2026): QUANDO DECIDE IL QIMEN AL POSTO DI LIO. Edu: "Oltre forza 12 interviene e decide il qimen. Se sotto 12, si vede se i
// trade aperti sono tutti contro una valuta forte (esempio USD) e si fa la sommatoria della forza di USD in quei cross e se supera la
// media di 12 il qimen interviene e decide." Poi: "Possiamo abbassare la media a 10". Letture di Claude, dette a Edu: "tutti contro una
// valuta" = i trade di Lio del giorno che vendono quella valuta, almeno 2; forza della valuta sul cross = saldo dei pip del tratto nel
// verso della valuta, in escursioni; "decide il qimen" = si entra nel verso della bilancia del qimen (campo bilancia.qmdj), a lotto 0,01;
// se la bilancia e' in parita' non si entra. AVVISO DATO A EDU: nei sei anni Lio contro il trend a forza oltre 12 ha ragione 67% · 71%
// (contatore_nascita_soglia.js), contro il dollaro forte su 5+ cross 68% · 67% (valuta_forte.js); dal vivo dal 12/11 5 su 18.
// S84 (01/12/2026, Edu "Ok"): il TRATTO accanto al trend EMA: verso e data di nascita del trend misurato dal contatore, e se e' d'accordo con l'EMA.
function tratto(cpip, tr) { if (!cpip || !cpip.verso) return null; const ok = cpip.verso === tr;
  return { verso: cpip.verso, dal: cpip.dal, ema: tr, accordo: ok, testo: 'trend EMA ' + tr + ', tratto ' + cpip.verso + ' dal ' + cpip.dal + (ok ? ': d\'accordo' : ': IN DISACCORDO') }; }
const DECIDE_CROSS = 12, DECIDE_VALUTA = 10, DECIDE_MIN_TRADE = 2;
// S86 (01/12/2026): SUPPORTI E RESISTENZE SUL PREZZO (Edu: "strumento dei trader professionisti... puoi farli calcolare dal software").
// Calcolo in supporti_resistenze.js (storico full1h.json + orario_live.json). Scrive sulla carta (ch.srTesto, voce della bilancia senza
// voto) e nel registro, accanto al tratto: supporto sotto e resistenza sopra piu' forti entro una giornata di cammino, con distanza in pip
// e forza; "ostacolo" = quello che il trend EMA ha davanti (supporto se SHORT, resistenza se LONG). Serve a contare in avanti.
function livelliSR(DIR, cross, data, tr, ch) {
  try { const SR = require(path.join(DIR, 'supporti_resistenze.js')), L = SR.livelli(DIR, cross, data); if (!L) return null;
    const cut = x => x ? { livello: x.livello, pip: Math.abs(x.dist), forza: x.forza, rimbalzi: x.tocchi, ultimo: x.ultimo } : null;
    const o = { prezzo: L.prezzo, giornata: L.u, supporto: cut(L.supporto), resistenza: cut(L.resistenza), testo: SR.testo(L, cross) };
    o.ostacolo = tr === 'SHORT' ? o.supporto : o.resistenza;
    // S86: anche i livelli sui CORPI delle candele mensili (Edu, grafico mensile di EURUSD: "Vedo supporti forti qui fra gennaio e febbraio 2020").
    try { const Lm = SR.livelliMese(DIR, cross, data, L.prezzo); if (Lm) { o.mese = { supporto: Lm.supporto, resistenza: Lm.resistenza, ostacolo: tr === 'SHORT' ? Lm.supporto : Lm.resistenza }; o.testo += ' | sul mensile: ' + SR.testoMese(Lm, cross); } } catch (e) {}
    if (ch) { ch.srTesto = o.testo; ch.srOstacolo = o.ostacolo; }
    return o; } catch (e) { return null; }
}
function decideQimen(righe) {
  const per = {};
  for (const r of righe) { if (!r.pip || typeof r.pip.sale !== 'number' || !r.bilancia) continue;
    const s = r.lio === 'LONG' ? 1 : -1, v = s > 0 ? r.cross.slice(3) : r.cross.slice(0, 3);   // la valuta che Lio vende
    (per[v] = per[v] || []).push({ r, f: -s * r.pip.sale }); }
  for (const r of righe) { if (!r.pip || !r.bilancia) continue;
    if (r.pip.forza > DECIDE_CROSS) r.decide = { chi: 'qimen', dir: r.bilancia.qmdj || null, motivo: 'trend molto forte: forza ' + r.pip.forza + ' oltre ' + DECIDE_CROSS }; }
  for (const v in per) { const g = per[v]; if (g.length < DECIDE_MIN_TRADE) continue; const m = g.reduce((a, x) => a + x.f, 0) / g.length; if (!(m > DECIDE_VALUTA)) continue;
    for (const x of g) if (!x.r.decide) x.r.decide = { chi: 'qimen', dir: x.r.bilancia.qmdj || null,
      motivo: g.length + ' trade di Lio contro ' + v + ' forte: forza media ' + (Math.round(m * 10) / 10) + ' oltre ' + DECIDE_VALUTA + ' (' + g.map(y => y.r.cross + ' ' + (Math.round(y.f * 10) / 10)).join(', ') + ')' }; }
}
// S116 (DECISIONE DI EDU 29/12/2026: "Voglio che dai piu' importanza al qimen"; alla domanda in che modo ha scelto "In disaccordo decide il
// qimen"): OGNI volta che il qimen da solo (bilancia.qmdj) ha un verso ed e' CONTRO Lio, decide il qimen: si entra nel suo verso a 0,01,
// anche senza trend molto forte ne' valuta forte. Vale anche sui trade che prima venivano solo saltati ("Lio media col Semplificato e il
// qimen contro", le caselle di Lio al 50%, il tetto del canale). Qimen in parita': resta il trade di Lio come prima.
// AVVISO DATO A EDU prima della scelta: dal vivo 24/11-28/12, in disaccordo, il qimen ha avuto ragione il 39% delle volte (36 carte);
// le posizioni vere "decide il qimen contro Lio" 5 vinte su 13. QIMEN_DECIDE_SEMPRE=0 nell'ambiente spegne. Da contare in avanti dal 30/12.
function decideSempre(righe) { if (process.env.QIMEN_DECIDE_SEMPRE === '0') return;
  for (const r of righe) { if (r.decide || !r.bilancia) continue; const q = r.bilancia.qmdj;
    if ((q === 'LONG' || q === 'SHORT') && (r.lio === 'LONG' || r.lio === 'SHORT') && q !== r.lio) r.decide = { chi: 'qimen', dir: q, motivo: 'qimen contro Lio: decide il qimen' }; } }
// S93 (02/12/2026, Edu: "Vorrei aprire le posizioni nelle ore indicate nelle carte OAP per tenerle fino alla fine"): le ore segnate
// della carta (stesse forme della voce "ore della carta" della bilancia, senza le tre forme larghe), scritte PRIMA dell'entrata.
// Solo le ore fra le 01 e le 19 GMT: l'EA entra a 0,01 all'inizio dell'ora e chiude alle 21 con gli altri.
function oreDi(Q, ch, tr) { try { return (Q.oreCarta ? Q.oreCarta(ch, tr) : []).filter(o => o.ora_gmt >= 1 && o.ora_gmt <= 19)
  .map(o => ({ ora_gmt: o.ora_gmt, pilastro: o.pilastro, dir: o.dir, segue: o.segue, forme: o.forme })); } catch (e) { return []; } }
function sostegno(Q, ch) { try { return Q.sostegnoZF ? Q.sostegnoZF(ch) : null; } catch (e) { return null; } }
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
    const cpip = contatorePip(DIR, t.cross, data, tr); ch.pipZF = cpip ? cpip.forza : null; ch.pipTesto = cpip ? cpip.testo : null; ch.pipCanale = cpip && cpip.canale && cpip.verso === tr ? cpip.canale.stato : null; ch.pipCanalePos = cpip && cpip.canale && cpip.verso === tr ? cpip.canale.pos : null; ch.pipCanaleTesto = cpip && cpip.canale ? cpip.canale.testo : null; const trt = tratto(cpip, tr); ch.trattoTesto = trt ? trt.testo : null; const sr = livelliSR(DIR, t.cross, data, tr, ch);   // S83: contatore dei pip (forza dello ZF)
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
    righe.push({ canale: cpip && cpip.canale && cpip.verso === tr ? cpip.canale : null, cross: t.cross, lio: t.signal, forza: t.forza || '', trend: tr, seed: t.seed, qmdj: u.dir || null, da: u.da || null, cascata: u.cascata === undefined ? null : u.cascata, motivo: u.motivo || null, flusso: flussoTesto(Q, ch),
      verso: !u.dir ? 'muto' : (u.dir === t.signal ? 'accordo' : 'contro'), segueForte: !!u.segueForte, fila: fila, pip: cpip, tratto: trt, sr: sr, bilancia: bil , ore: oreDi(Q, ch, tr), zf: sostegno(Q, ch) });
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
      const cpip = contatorePip(DIR, r.cross, data, tr); ch.pipZF = cpip ? cpip.forza : null; ch.pipTesto = cpip ? cpip.testo : null; ch.pipCanale = cpip && cpip.canale && cpip.verso === tr ? cpip.canale.stato : null; ch.pipCanalePos = cpip && cpip.canale && cpip.verso === tr ? cpip.canale.pos : null; ch.pipCanaleTesto = cpip && cpip.canale ? cpip.canale.testo : null; const trt = tratto(cpip, tr); ch.trattoTesto = trt ? trt.testo : null; const sr = livelliSR(DIR, r.cross, data, tr, ch);   // S83: contatore dei pip (forza dello ZF)
      const b = Q.bilancia ? Q.bilancia(ch, tr) : null; if (!b) continue;
      fermi.push({ cross: r.cross, trend: tr, seed: r.seed == null ? null : r.seed, qmdj: b.dir || null, long: b.long, short: b.short, scarto: Math.abs(b.long - b.short),
        segue: b.dir ? b.dir === tr : null, fila: fila, pip: cpip, tratto: trt, sr: sr, voci: b.voci.map(v => (v.dir ? v.dir + ' ' + v.peso : '-') + ' | ' + v.t), flusso: flussoTesto(Q, ch) , ore: oreDi(Q, ch, tr), zf: sostegno(Q, ch) });
    } } catch (e) {}
  try { decideQimen(righe); } catch (e) {}   // S84: quando decide il qimen al posto di Lio
  try { decideSempre(righe); } catch (e) {}   // S116: in disaccordo decide sempre il qimen (Edu 29/12/2026)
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
// S100 (DECISIONE DI EDU 07/12/2026, "Preferisco la seconda soluzione"; "se il qimen e' l'unico attento alle variazioni del trend bisogna
// dargli piu' forza decisionale. Proprio USDJPY di oggi ce lo dice"): AL TETTO del canale (prezzo vicino al bordo o appena respinto), con
// Lio che entra COL trend e il qimen CONTRO, il trade di Lio NON SI APRE. Avviso dato a Edu: nei sei anni in quel caso Lio vince 73% · 63%
// (70 · 76 trade, +1.886 · +781 pip; qmdj_lavoro/canale_qimen_lio.js). CANALE_TETTO_FERMA=0 nell'ambiente spegne.
function tettoFerma(t, qm) { if (process.env.CANALE_TETTO_FERMA === '0') return null;
  const r = ((qm && qm.trades) || []).find(x => x.cross === t.cross); if (!r || !r.canale || r.canale.stato !== 'tetto' || r.trend !== t.signal || r.verso !== 'contro' || r.decide) return null;
  return 'canale: ' + r.canale.testo + ' — il qimen e\' contro: il trade di Lio non si apre'; }
function segnaliTrades(lio, qm) {
  const per = {}, dec = {}, can = {}; ((qm && qm.trades) || []).forEach(r => { per[r.cross] = r.verso; if (r.decide) dec[r.cross] = r.decide; if (r.canale && r.trend === r.lio) can[r.cross] = r.canale; });
  // S100 (Edu 07/12/2026, "Va bene la prima parte"): Lio non guarda i grafici, glielo dice il canale. Quando il prezzo ha toccato la linea
  // del trend ed e' ripartito (canale 'supporto') e Lio FORTE entra col trend, il lotto e' pieno anche se il qimen tace o e' contro
  // (sei anni: 14 su 14 prima del 2024, 9 su 9 dopo). Al tetto Lio resta com'e'.
  // S84: dove decide il qimen (trend molto forte o valuta forte) il trade va nel verso del qimen; se e' quello di Lio resta il trade di Lio.
  const qmDecide = t => { const d = dec[t.cross]; return !!(d && d.dir && d.dir !== t.signal); };   // S116: il qimen contro Lio passa davanti ai motivi per non aprire il trade di Lio
  return lio.filter(t => qmDecide(t) || (!motivoNo(t, per[t.cross]) && !(dec[t.cross] && !dec[t.cross].dir) && !tettoFerma(t, qm))).map(t => { const fl = t.forza || 'forte', v = per[t.cross] || 'manca', d = dec[t.cross];
    if (d && d.dir !== t.signal) return { cross: t.cross, dir: d.dir, forza: 'qimen', forza_lio: fl, qmdj: 'decide', origine: 'qimen-forza', lio: t.signal, motivo: d.motivo };
    const o = { cross: t.cross, dir: t.signal, forza: fl !== 'forte' ? fl : (v === 'accordo' ? 'forte' : 'forte-lotto-minimo'), forza_lio: fl, qmdj: v };
    if (d) o.motivo = d.motivo + ' — il qimen conferma Lio';
    if (o.forza === 'forte-lotto-minimo' && can[t.cross] && can[t.cross].stato === 'supporto') { o.forza = 'forte'; o.canale = 'supporto'; o.motivo = (o.motivo ? o.motivo + ' · ' : '') + 'canale: ' + can[t.cross].testo + ' — lotto pieno'; }
    return o; });
}
function segnaliSaltati(lio, qm) { const per = {}, dec = {}; ((qm && qm.trades) || []).forEach(r => { per[r.cross] = r.verso; if (r.decide) dec[r.cross] = r.decide; });
  return lio.filter(t => !(dec[t.cross] && dec[t.cross].dir && dec[t.cross].dir !== t.signal)).map(t => ({ t, m: motivoNo(t, per[t.cross]) || (dec[t.cross] && !dec[t.cross].dir ? dec[t.cross].motivo + ' — qimen in parita\', non si entra' : null) || tettoFerma(t, qm) })).filter(x => x.m).map(x => ({ cross: x.t.cross, dir: x.t.signal, forza_lio: x.t.forza || 'forte', motivo: x.m })); }
// S93: le ore segnate di tutti i cross con una carta (trade di Lio e cross fermi), per segnali.json e per l'EA.
function segnaliOre(qm) { const out = [], visti = {};
  ((qm && qm.trades) || []).concat((qm && qm.fermi) || []).forEach(r => { if (visti[r.cross]) return; visti[r.cross] = 1;
    (r.ore || []).forEach(o => out.push({ cross: r.cross, dir: o.dir, ora_gmt: o.ora_gmt, pilastro: o.pilastro, segue: o.segue, forme: o.forme })); });
  return out.sort((a, b) => a.ora_gmt - b.ora_gmt || (a.cross < b.cross ? -1 : 1)); }
function segnaliFermi(qm) { return ((qm && qm.fermi) || []).filter(f => f.qmdj).map(f => ({ cross: f.cross, dir: f.qmdj, trend: f.trend, segue: f.segue, scarto: f.scarto })); }
// S95 (regola dell'EA approvata da Edu il 03/12/2026, "Ok"): le ore non sono trade a se', scelgono QUANDO entra il trade del giorno.
// 1. Il trade (Lio o qimen) entra nella PRIMA ora segnata con lo STESSO verso; senza ore segnate entra alle 01:00 GMT.
// 2. Solo ore di verso OPPOSTO: si entra alle 01:00 se lo ZF e' SOSTENUTO (seme compatto nello ZF e palazzo timely), NON si apre se e'
//    SCOPERTO (seme non con lo ZF e palazzo untimely). Caso misto (non detto da Edu): si entra alle 01:00 e lo si segna, per leggere la carta.
// Scrive t.ora_gmt e t.ingresso (motivo); i trade da non aprire escono dalla lista e tornano in "saltati".
function ingressi(trades, qm) { const per = {}, saltati = [];
  ((qm && qm.trades) || []).concat((qm && qm.fermi) || []).forEach(r => { if (!per[r.cross]) per[r.cross] = r; });
  const tenuti = trades.filter(t => { const r = per[t.cross] || {}, ore = (r.ore || []).slice().sort((a, b) => a.ora_gmt - b.ora_gmt);
    const stesso = ore.find(o => o.dir === t.dir), contro = ore.filter(o => o.dir !== t.dir), pil = o => o.pilastro + ' ' + (o.ora_gmt < 10 ? '0' : '') + o.ora_gmt + ' GMT';
    if (stesso) { t.ora_gmt = stesso.ora_gmt; t.ingresso = 'prima ora segnata col verso del trade: ' + pil(stesso); return true; }
    t.ora_gmt = 1;
    if (!contro.length) { t.ingresso = 'nessuna ora segnata: 01 GMT'; return true; }
    const z = r.zf || null, oc = contro.map(pil).join(', ');
    // S102 (Edu 10/12/2026, "Approvo", dopo USDJPY 10/12 saltato e salito +46 pip col trend): se il trade e' del QIMEN e va COL trend
    // EMA, le ore contrarie con lo ZF scoperto non lo tolgono: entra alle 01 GMT. QIMEN_ORE_LEGGERE=0 spegne.
    if (z && z.stato === 'scoperto' && /^qimen/.test(t.origine || '') && r.trend && t.dir === r.trend && process.env.QIMEN_ORE_LEGGERE !== '0') {
      t.ingresso = 'ora segnata contro il trade (' + oc + ') e ZF scoperto, ma il qimen va col trend: 01 GMT'; t.ore_leggere = true; return true; }
    // S102 (Edu 11/12/2026, GBPUSD 11/12/2026: Lio SHORT forte, qimen LONG 6 a 1, ora Wu Chen segnata LONG, salito): "GBPUSD si doveva aprire
    // LONG!". Quando il trade di Lio non si apre per l'ora contraria con lo ZF scoperto, il qimen e' contro Lio e l'ora contraria e' una delle
    // due forme dettate l'11/12 (autoclash del Commander di fronte al giorno; fu yin con lo stelo dell'ora di fronte allo ZF debole), si apre
    // il trade del QIMEN a quell'ora, lotto minimo. SOLO queste due forme: su tutte le ore contrarie (traduzione larga di Claude) il qimen
    // contro Lio perde (/tmp/w/gira.js: 40-45% · 34-39%). QIMEN_GIRA_ORA=0 spegne.
    if (z && z.stato === 'scoperto' && !t.origine && r.qmdj && r.qmdj !== t.dir && process.env.QIMEN_GIRA_ORA !== '0') {
      const og = contro.find(o => o.dir === r.qmdj && (o.forme || []).some(f => /autoclash del Commander che sta di fronte al giorno|fu yin: lo stelo dell'ora nel palazzo timely/.test(f)));
      if (og) { saltati.push({ cross: t.cross, dir: t.dir, forza_lio: t.forza_lio || t.forza, motivo: 'ora segnata contro il trade (' + oc + ') e ZF scoperto: il trade di Lio non si apre, entra il qimen ' + r.qmdj + ' alle ' + (og.ora_gmt < 10 ? '0' : '') + og.ora_gmt + ' GMT' });
        t.lio = t.dir; t.dir = r.qmdj; t.forza_lio = t.forza_lio || t.forza; t.forza = 'qimen'; t.qmdj = 'decide'; t.origine = 'qimen-ora'; t.ora_gmt = og.ora_gmt; delete t.seconda;
        t.ingresso = 'il qimen e\' contro Lio e l\'ora ' + pil(og) + ' colpisce: entra il qimen a quell\'ora'; return true; } }
    if (z && z.stato === 'scoperto') { saltati.push({ cross: t.cross, dir: t.dir, forza_lio: t.forza_lio || t.forza, motivo: 'ora segnata contro il trade (' + oc + ') e ZF scoperto (seme non con lo ZF, palazzo untimely): non si apre' }); return false; }
    t.ingresso = 'ora segnata contro il trade (' + oc + ') ma ZF ' + (z ? z.stato : 'non letto') + (z && z.stato === 'misto' ? ' (seme ' + (z.seme ? 'con' : 'non con') + ' lo ZF, palazzo ' + (z.timely ? 'timely' : 'untimely') + ': caso non detto, da leggere)' : '') + ': 01 GMT';
    if (z && z.stato === 'misto') t.misto = true; return true; });
  return { trades: tenuti, saltati }; }
// S99 (Edu 04-05/12/2026: "uscire dal trade almeno 1 ora prima dei dati e rientrare subito SE si prevede una forte inversione, altrimenti
// rimane nel trade"; "se prevediamo un pivot si rientra subito andando al contrario", stesso lotto). Nei giorni col dato USA scrive in
// ogni trade dei cross col dollaro t.dato = { ora del dato, ora d'uscita, previsione 'ribalta' | 'resta', motivo }.
// PREVISIONE ATTUALE, MIA E INCOMPLETA (S98: sui trade di Lio ribalta giusto solo 36-39%): l'ora cinese del dato e' segnata dal software
// col verso CONTRARIO al trade -> ribalta. Per questo segnali.ribalta_attivo resta false finche' Edu non l'accende.
// S100: ev puo' essere un dato solo (vecchio uso, solo cross col dollaro) o una funzione cross -> dato (dati USA ed EUR, dati_usa.perCross)
function pivotDato(trades, qm, ev) { if (!ev) return trades; const per = {};
  ((qm && qm.trades) || []).concat((qm && qm.fermi) || []).forEach(r => { if (!per[r.cross]) per[r.cross] = r; });
  const evDi = typeof ev === 'function' ? ev : (c => c.indexOf('USD') >= 0 ? ev : null);
  trades.forEach(t0 => { const t = t0, ev = evDi(t.cross); if (!ev) return;
    const o = ((per[t.cross] || {}).ore || []).find(x => x.ora_gmt === ev.ora_cinese_gmt), contro = !!(o && o.dir !== t.dir);
    t.dato = { ora_gmt: ev.ora_gmt, valuta: ev.valuta || 'USD', titolo: ev.titolo, esci_gmt: ev.esci_gmt, previsione: contro ? 'ribalta' : 'resta',
      motivo: o ? 'ora del dato ' + o.pilastro + ' segnata ' + o.dir + ' (' + (o.forme || []).join(', ') + ')' : 'ora del dato non segnata' }; });
  return trades; }
module.exports = { pivotDato, ingressi, decideQimen, contatorePip, filaTrend, aggiorna, segnaliTrades, segnaliSaltati, segnaliFermi, segnaliOre };
if (require.main === module) {   // prova a mano: node qmdj_registro.js AAAA-MM-GG
  global.window = global; const lj = require('lunar-javascript'); global.Solar = lj.Solar; global.Lunar = lj.Lunar;
  const reg = JSON.parse(fs.readFileSync(path.join(__dirname, 'registro_live.json'), 'utf8')), qm = aggiorna(reg, process.argv[2], __dirname);
  console.log(JSON.stringify(qm, null, 1));
  console.log(JSON.stringify(segnaliTrades((reg[process.argv[2]] || []).filter(t => t.livello === 'LI' && !t.cantina && (t.signal === 'LONG' || t.signal === 'SHORT')), qm)));
}
