'use strict';
// RACCOLTA NOTTURNA DEI TRADE (S52, 23/09/2026 — richiesta di Edu: "Si può automatizzare il
// processo di raccolta e analisi dei trade persi?").
// Gira da solo ogni notte su GitHub (file .github/workflows/raccolta.yml) e fa quello che l'app fa
// quando Edu apre il report: prende il feed delle 00:00 GMT dal Worker, rifà il report dei nove
// cross con la scala A/B/C/D, lo stesso codice dell'app (app.js e i motori, copie dell'archivio), salva i trade
// proposti nel registro, compila gli esiti del giorno prima dal feed (entrata 00:00, uscita 21:00
// GMT) e riscrive trade_persi.md nel formato del pulsante "Copia i trade perdenti".
// File scritti: registro_live.json (il registro, come nell'app) e trade_persi.md.
// Prova senza rete: node raccolta_notturna.js feed_di_prova.json
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = __dirname;
const WORKER_URL = 'https://trading-forex-seed.decumano16.workers.dev/';
const REG_FILE = path.join(DIR, 'registro_live.json');
const OUT_FILE = path.join(DIR, 'trade_persi.md');
// S52 (29/09/2026, Edu: "Voglio ottenere una statistica su quanti successi e fallimenti abbiamo"):
// il registro dell'app tiene solo due mesi; storico_live.json tiene TUTTI i trade dal primo giorno
// della raccolta (29/09/2026), per la statistica.
const STORICO_FILE = path.join(DIR, 'storico_live.json');

global.window = global;
const lj = require('lunar-javascript'); global.Solar = lj.Solar; global.Lunar = lj.Lunar;
// S113: il solstizio (cambio di Dun) del giorno GMT "data", se cade fra le ore DA e A GMT. Estate: da Yang a Yin; inverno: da Yin a Yang.
function cambioDunDelGiorno(data, da, a) {
  da = da != null ? da : (process.env.CAMBIO_DUN_DA != null ? +process.env.CAMBIO_DUN_DA : 1); a = a != null ? a : (process.env.CAMBIO_DUN_A != null ? +process.env.CAMBIO_DUN_A : 20);
  const y = +data.slice(0, 4), t = lj.Lunar.fromYmd(y, 6, 1).getJieQiTable(), L = [['夏至', 'Yang', 'Yin'], ['DONG_ZHI', 'Yin', 'Yang'], ['冬至', 'Yin', 'Yang']];
  for (const [k, d1, d2] of L) { const s = t[k]; if (!s) continue;
    const u = new Date(Date.UTC(s.getYear(), s.getMonth() - 1, s.getDay(), s.getHour() - 8, s.getMinute(), s.getSecond())), iso = u.toISOString();
    if (iso.slice(0, 10) !== data) continue; const h = u.getUTCHours() + u.getUTCMinutes() / 60;
    if (h >= da && h < a) return { ora_gmt: iso.slice(11, 16), da: d1, a: d2 }; }
  return null; }

const R = f => require(path.join(DIR, f));
global.XKDGSolarTime = R('solar-time.js'); global.XKDGJieQi = R('jieqi-gmt.js');
global.XKDGDaLiuRen = R('daliuren.js'); global.XKDGTrend = R('trend.js');
global.XKDGPlumBlossom = R('plumblossom.js'); global.XKDGLiuYao = R('liuyao.js');
global.XKDGMotoreDLR = R('motore_dlr.js'); global.DLRNuovo = R('dlr_nuovo.js');   // S116: il DLR nuovo dentro Lio (Edu 29/12/2026) global.creaMotore = R('motore_lettura.js').creaMotore;
global.TrendLY = R('trend_ly.js');
// S57 (17/10/2026): la scala nuova usa il metodo del trend e il sistema D, come nell'app
global.LetturaTrend = R('lettura_trend.js'); global.InventarioCarta = R('inventario_carta.js'); global.SistemaD = R('livello_d.js'); global.SistemaLY = R('livello_ly.js'); global.SistemaPB = R('livello_pb.js'); global.SistemaDLR = R('livello_dlr.js'); global.ColpoMese = R('colpo_mese.js'); global.Semplificato = R('semplificato.js'); global.LeggoIo = R('leggo_io.js');

// il registro dell'app vive nel localStorage: qui vive in registro_live.json
const store = {};
try { store['report-registro-v1'] = fs.readFileSync(REG_FILE, 'utf8'); } catch (e) {}
global.localStorage = { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } };
function finto() { return { style: {}, innerHTML: '', textContent: '', value: '', dataset: {},
  querySelectorAll: () => [], querySelector: () => null, addEventListener() {}, scrollIntoView() {} }; }
const box = finto();
global.addEventListener = () => {};
// Node 20 (quello di GitHub) non ha navigator: l'app lo usa per il service worker e gli appunti
if (typeof navigator === 'undefined') global.navigator = {};
global.document = { getElementById: id => (id === 'report' ? box : null), querySelector: () => null,
  querySelectorAll: () => [], addEventListener: () => {} };

// S79: campo medio giornaliero = media, sugli ultimi 20 giorni lun-ven prima di "data", di (massimo - minimo) dei prezzi orari
// (apertura e chiusura delle barre dalle 00 alle 21 GMT). Lo stesso calcolo della misura (lio_seconda.py).
const SECONDA_FRAZ = 0.2;
function campoMedio(barre, data) {
  const by = {};
  (barre || []).forEach(b => { const d = b.t.slice(0, 10), h = b.t.slice(11, 13); if (d >= data || h > '21') return;
    const g = (by[d] = by[d] || { lo: Infinity, hi: -Infinity, a: false, z: false });
    g.lo = Math.min(g.lo, b.o, b.c); g.hi = Math.max(g.hi, b.o, b.c); if (h === '00') g.a = true; if (h === '21') g.z = true; });
  const gg = Object.keys(by).sort().filter(d => by[d].a && by[d].z && ![0, 6].includes(new Date(d + 'T12:00:00Z').getUTCDay())).slice(-20);
  if (gg.length < 15) return null;
  return gg.reduce((s, d) => s + (by[d].hi - by[d].lo), 0) / gg.length;
}

async function main() {
  let feed;
  if (process.argv[2]) feed = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  else {
    const res = await fetch(WORKER_URL, { cache: 'no-store' });
    feed = await res.json();
    // 30/09/2026: la notte del 30/09 il Worker non ha fatto il suo giro delle 00:00 GMT e il feed era
    // ancora quello del giorno prima (Edu l'ha sbloccato aprendo /run). Se nei giorni lun-ven il feed
    // non e' di oggi, la raccolta chiama /run da sola e rilegge.
    const oggi = new Date().toISOString().slice(0, 10), gs = new Date().getUTCDay();
    if (feed && feed.date !== oggi && gs >= 1 && gs <= 5) {
      console.log('feed del ' + feed.date + ', non di oggi (' + oggi + '): chiamo /run');
      try { await fetch(WORKER_URL + 'run', { cache: 'no-store' }); } catch (e) { console.log('/run fallito: ' + e.message); }
      await new Promise(r => setTimeout(r, 20000));
      const res2 = await fetch(WORKER_URL, { cache: 'no-store' });
      feed = await res2.json();
      console.log('feed riletto: ' + feed.date);
    }
  }
  if (!feed || !feed.rows || !feed.date) throw new Error('feed vuoto o senza data: ' + JSON.stringify(feed).slice(0, 300));
  // 03/10/2026: sabato e domenica il mercato e' chiuso. Un feed con data di fine settimana non da'
  // trade veri: si tolgono dal registro e dallo storico i giorni di fine settimana e ci si ferma.
  const fineSett = d => { const g = new Date(d + 'T12:00:00Z').getUTCDay(); return g === 0 || g === 6; };
  const pulisci = f => { try { const o = JSON.parse(fs.readFileSync(f, 'utf8')); let tolti = 0;
    Object.keys(o).forEach(d => { if (fineSett(d)) { delete o[d]; tolti++; } });
    if (tolti) fs.writeFileSync(f, JSON.stringify(o, null, 1)); return tolti; } catch (e) { return 0; } };
  const t1 = pulisci(REG_FILE), t2 = pulisci(STORICO_FILE);
  if (t1 || t2) { try { store['report-registro-v1'] = fs.readFileSync(REG_FILE, 'utf8'); } catch (e) {}
    try { require('child_process').execSync('git add storico_live.json', { cwd: DIR, stdio: 'ignore' }); } catch (e) {} }
  const weekend = fineSett(feed.date);
  if (weekend) console.log('feed del ' + feed.date + ': fine settimana, mercato chiuso — nessun trade');
  const realFetch = global.fetch;
  global.fetch = async () => { throw new Error('nessuna rete dentro l\'app'); };
  const src = fs.readFileSync(path.join(DIR, 'app.js'), 'utf8');
  vm.runInThisContext(src + '\n;global.__app={ set:function(f){ forexData=f; }, report: renderReportTreSistemi, esiti: aggiornaEsitiDalFeed, leggi: leggiRegistro };');
  global.fetch = realFetch;
  __app.set(feed);
  const prima = __app.leggi();
  // S58 (19/10/2026): il report si fa UNA volta per giorno di feed. Nel fine settimana il feed resta al venerdi' e la
  // raccolta del sabato/domenica rifaceva il report del venerdi' col software nuovo, sovrascrivendo i trade proposti
  // davvero (16/10/2026: USDJPY/EURUSD/NZDUSD diventati NZDUSD/EURJPY/EURGBP). Ora se il giorno c'e' gia' non si tocca.
  const giaFatto = (prima[feed.date] || []).length > 0;
  if (giaFatto) console.log('report del ' + feed.date + ' gia\' nel registro: non si rifa\'');
  if (!weekend && !giaFatto) __app.report();        // rifà il report e lo salva nel registro (come nell'app)
  __app.esiti();                       // esiti del giorno prima dal feed (il report li compila gia')
  const reg = __app.leggi();
  let scritti = 0;
  Object.keys(prima).forEach(d => (prima[d] || []).forEach(t => {
    if (typeof t.esito === 'number') return;
    const n = (reg[d] || []).find(x => x.cross === t.cross);
    if (n && typeof n.esito === 'number') scritti++;
  }));
  const auto = { scritti };
  fs.writeFileSync(REG_FILE, JSON.stringify(reg, null, 1));

  // S70 (17/11/2026, Edu: EA su MetaTrader 4 che entra alle 01:00 GMT sui segnali di Lio): i trade di Lio del
  // giorno del feed in un file piccolo, segnali.json, che l'EA legge. Solo cross, verso e forza: niente dottrina.
  // S75 (24/11/2026, Edu: "Procedi col sistema unito (Lio + qimen)"): prima il verdetto del QMDJ unito sui trade di Lio del giorno
  // (qmdj_live.json, scritto prima dell'entrata e mai riscritto), poi i segnali: lotto pieno solo sui forti col QMDJ d'accordo.
  // S84 (01/12/2026): il contatore dei pip, la fila col trend e il campo medio leggevano orario_live.json PRIMA che arrivassero le barre
  // della giornata appena chiusa (il file si aggiornava solo in fondo, nel confronto): il contatore era indietro di un giorno. Qui si
  // scaricano subito le ultime barre orarie di ogni cross. Se fallisce si va avanti coi prezzi che ci sono.
  if (!weekend && !process.argv[2]) { try { await orarioVeloce(feed); } catch (e) { console.log('ORARIO VELOCE FALLITO: ' + e.message); } }
  let qmGiorno = null, QR = null;
  try { QR = require(path.join(DIR, 'qmdj_registro.js'));
    if (!weekend) { qmGiorno = QR.aggiorna(reg, feed.date, DIR, feed);
      require('child_process').execSync('git add qmdj_live.json', { cwd: DIR, stdio: 'ignore' }); }
  } catch (e) { console.log('qmdj_live.json non scritto: ' + e.message); }
  try {
    const lio = (reg[feed.date] || []).filter(t => t.livello === 'LI' && !t.cantina && (t.signal === 'LONG' || t.signal === 'SHORT'));
    const trades = QR ? QR.segnaliTrades(lio, qmGiorno)
      : lio.map(t => ({ cross: t.cross, dir: t.signal, forza: (t.forza || 'forte') === 'forte' ? 'forte-lotto-minimo' : t.forza, forza_lio: t.forza || 'forte', qmdj: 'manca' }));
    // S79 (27/11/2026, Edu: "Procedi"): SECONDA ENTRATA sul ritracciamento. Sui trade forti e medi di Lio, se a un'ora piena fra le
    // 02 e le 07 GMT il prezzo e' andato CONTRO Lio di 0,2 del campo medio giornaliero (20 giorni, barre orarie 00-21 GMT) rispetto
    // all'apertura delle 00:00, l'EA entra una seconda volta a 0,01 e esce alle 21:00. Misura (lio_seconda_ea.py, 2020-23 · 2024-26):
    // seconda entrata 73,1% (572) +28,2 pip · 63,8% (538) +19,5; dal vivo 23/10-26/11 14 trade, 13 vinti, +216 pip.
    // Qui si calcola il livello (prezzo) e lo si scrive nel trade: campo "seconda".
    try {
      const orario = JSON.parse(fs.readFileSync(path.join(DIR, 'orario_live.json'), 'utf8'));
      trades.forEach(t => {
        if ((t.forza_lio || 'forte') === 'debole' || t.origine) return;   // S84: niente seconda entrata dove ha deciso il qimen
        const row = (feed.rows || []).find(r => r.cross === t.cross), cm = campoMedio(orario[t.cross], feed.date);
        if (!row || !(row.price > 0) || !cm) return;
        const jpy = /JPY$/.test(t.cross), s = t.dir === 'LONG' ? 1 : -1;
        t.seconda = { livello: +(row.price - s * SECONDA_FRAZ * cm).toFixed(jpy ? 3 : 5), pip: Math.round(SECONDA_FRAZ * cm * (jpy ? 100 : 10000) * 10) / 10,
          dalle_gmt: '02:00', entro_gmt: '07:00', lotti: 0.01 };
      });
    } catch (e) { console.log('seconda entrata non calcolata: ' + e.message); }
    // S81 (28/11/2026, Edu: "Voglio mandare il Qimen ALL'EA, e che quindi diventa operativo a tutti gli effetti"): dove Lio e' fermo
    // e il qimen (bilancia) ha un verdetto, il trade va all'EA come gli altri: forza "qimen" (l'EA da' 0,01 a tutto cio' che non e'
    // "forte"), senza seconda entrata. Misura del 27/11: qimen coi fermi di Lio 52,8% · 54,7% (detto a Edu, ha deciso lui).
    // S102 (Edu 10/12/2026, "Approvo"): col verdetto netto (scarto della bilancia 3 o piu') il trade del qimen da solo prende il lotto
    // pieno (forza "forte" -> 0,02 nell'EA). AVVISO DATO A EDU: nell'archivio (27/11, giorni di clash) scarto 3+ = 49% · 47%.
    // (storia) S102: acceso per default dal 10/12 al 24/12/2026; dal 24/12 (S115) SPENTO per default, vedi sotto.
    // S115 (EDU 24/12/2026, "Fai le modifiche"): LOTTO PIENO DEL QIMEN DA SOLO SPENTO. Dal vivo dal 10/12 al 23/12 (esiti_ea): qimen da solo a
    // 0,01 15 vinti su 19, circa +630 pip; a 0,02 (scarto 3+) 2 vinti su 9, circa -65 pip, piu' GBPUSD 24/12 in perdita. Lo scarto 3+ viene
    // quasi sempre dai 3 punti dei pip macinati, non dalla carta. Ora il qimen da solo entra sempre a 0,01. QIMEN_LOTTO_PIENO=1 lo riaccende.
    const QIMEN_LOTTO_PIENO = process.env.QIMEN_LOTTO_PIENO === '1';
    const qmFermi = (weekend || !QR || !QR.segnaliFermi) ? [] : QR.segnaliFermi(qmGiorno);
    qmFermi.forEach(f => { if (!trades.some(t => t.cross === f.cross))
      trades.push({ cross: f.cross, dir: f.dir, forza: (QIMEN_LOTTO_PIENO && f.scarto >= 3) ? 'forte' : 'qimen', forza_lio: 'fermo', qmdj: 'solo', origine: 'qimen', scarto: f.scarto }); });
    // S95 (regola dell'EA approvata da Edu il 03/12/2026): ogni trade entra nella prima ora segnata col suo verso (o alle 01:00 GMT);
    // con sole ore contrarie e ZF scoperto non si apre (va in "saltati"). Campo ora_gmt nel trade; l'EA 1.31 entra a quell'ora.
    let saltatiIng = [], tradesEA = trades;
    if (!weekend && QR && QR.ingressi) { try { const ig = QR.ingressi(trades, qmGiorno); tradesEA = ig.trades; saltatiIng = ig.saltati; } catch (e) { console.log('ingressi non calcolati: ' + e.message); } }
    // S107 (DECISIONE DI EDU 16/12/2026: "Con EMA non definita non si trada. Non abbiamo i pip macinati"; "Mezzo pip e' poco, non c'e' un
    // trend ancora"; "Va bene sotto i due pip"). Quando la EMA 12 del feed si e' mossa di meno di 2 pip (|ema - emaPrev|) il trend del
    // cross non e' definito: quel giorno il cross NON va all'EA, ne' come trade di Lio ne' come trade del qimen. Il trade resta nel
    // registro (si continua a misurarlo) e va in "saltati" col motivo. Nato da NZDUSD 16/10/2026 (EMA salita di 0,03 pip dopo 34 giorni
    // in discesa, contatore dei pip ancora del tratto SHORT). AVVISO DATO A EDU: dal vivo 18 trade di Lio su 197, -7 pip in tutto; sui
    // sei anni 565 su 4.801, che avevano guadagnato 8.500 pip (dlr_lavoro/trend_non_definito.js, ema_gira.js). EMA_PIATTA_PIP=0 spegne.
    const EMA_PIATTA = process.env.EMA_PIATTA_PIP != null ? +process.env.EMA_PIATTA_PIP : 2, piatta = {}; let qmFermiEA = qmFermi;
    if (!weekend && EMA_PIATTA > 0) { try {
      (feed.rows || []).forEach(r => { if (r.ema == null || r.emaPrev == null) return; const p = Math.abs(r.ema - r.emaPrev) * (/JPY$/.test(r.cross) ? 100 : 10000); if (p < EMA_PIATTA) piatta[r.cross] = Math.round(p * 10) / 10; });
      const mot = c => 'trend non definito: la EMA 12 si e\' mossa di ' + String(piatta[c]).replace('.', ',') + ' pip in un giorno (sotto ' + EMA_PIATTA + ') — non si trada';
      tradesEA.filter(t => t.cross in piatta).forEach(t => saltatiIng.push({ cross: t.cross, dir: (t.origine === 'qimen-forza' && t.lio) ? t.lio : t.dir, forza_lio: t.forza_lio || 'forte', origine: t.origine || null, motivo: mot(t.cross) }));
      tradesEA = tradesEA.filter(t => !(t.cross in piatta)); qmFermiEA = qmFermi.filter(f => !(f.cross in piatta));
      if (Object.keys(piatta).length) console.log('TREND NON DEFINITO (EMA sotto ' + EMA_PIATTA + ' pip): ' + Object.keys(piatta).map(c => c + ' ' + piatta[c]).join(', '));
    } catch (e) { console.log('trend non definito non calcolato: ' + e.message); } }
    // S114 (EDU 22/12/2026, GBPUSD 22/12/2026, fan yin di stelle e steli, Lio fermo, qimen SHORT col trend 6 a 3 di cui 3 dai pip macinati,
    // giornata contro il trend: "Non avevamo detto di non Tradare le carte fan yin?"; "Non ho capito perche' e' stata tradata sapendo inoltre
    // che caso mai non segue!"). Il 25/11 aveva detto "Se fan yin sta intorno al 50% non lo tradare!": misurato allora solo sui trade di Lio.
    // Quando Lio e' fermo e la carta qimen e' fan yin (totale, o di stelle e steli non superato da un ponte: la voce "fan yin" della
    // bilancia), il trade del SOLO QIMEN non va all'EA: va in "saltati" col motivo, resta nel registro (campo fermi di qmdj_live.json) per
    // contarlo. I trade di Lio non sono toccati. FANYIN_EA=si lo rimanda all'EA.
    let fanYinFermi = [];
    if (!weekend && process.env.FANYIN_EA !== 'si') { try {
      const fyDi = {}; ((qmGiorno && qmGiorno.fermi) || []).forEach(f => { if ((f.voci || []).some(v => /^- \| fan yin/.test(v))) fyDi[f.cross] = 1; });
      const eFy = t => t.origine === 'qimen' && fyDi[t.cross];
      const motF = 'carta qimen fan yin con Lio fermo: il cross balla e caso mai non segue — non si trada';
      tradesEA.filter(eFy).forEach(t => { saltatiIng.push({ cross: t.cross, dir: t.dir, forza_lio: t.forza_lio || 'fermo', origine: t.origine, motivo: motF }); fanYinFermi.push(t.cross); });
      tradesEA = tradesEA.filter(t => !eFy(t)); qmFermiEA = qmFermiEA.filter(f => !fyDi[f.cross]);
      if (fanYinFermi.length) console.log('FAN YIN A LIO FERMO (non va all\'EA): ' + fanYinFermi.join(', '));
    } catch (e) { console.log('fan yin a Lio fermo non calcolato: ' + e.message); } }
    // S113 (DECISIONE DI EDU 21/12/2026: "oggi e' il solstizio... Le carte qimen cambiano da Yin Dun a Yang Dun. Poiche' il cambio avviene quasi
    // alla fine della giornata di trade non ho detto niente, ma se in futuro dovesse cadere in mezzo al giorno... non si puo' Tradare"; "Si" alla
    // soglia). Se il solstizio (cambio di Dun) cade fra le 01:00 e le 20:00 GMT del giorno, quel giorno NESSUN trade va all'EA, ne' di Lio ne' del
    // qimen: tutti in "saltati" col motivo, e il campo cambio_dun nei segnali. I trade restano nel registro. CAMBIO_DUN=no spegne;
    // CAMBIO_DUN_DA / CAMBIO_DUN_A (ore GMT, default 1 e 20) spostano la soglia. Prossimi: 21/06/2027 14:11 GMT, 22/12/2027 02:42 GMT.
    let cambioDun = null;
    if (!weekend && process.env.CAMBIO_DUN !== 'no') { try { cambioDun = cambioDunDelGiorno(feed.date);
      if (cambioDun) { const motD = 'cambio di Dun (solstizio alle ' + cambioDun.ora_gmt + ' GMT): le carte qimen passano da ' + cambioDun.da + ' Dun a ' + cambioDun.a + ' Dun in mezzo alla giornata — non si trada';
        tradesEA.forEach(t => saltatiIng.push({ cross: t.cross, dir: (t.origine === 'qimen-forza' && t.lio) ? t.lio : t.dir, forza_lio: t.forza_lio || 'forte', origine: t.origine || null, motivo: motD }));
        tradesEA = []; qmFermiEA = []; cambioDun.motivo = motD; console.log('CAMBIO DI DUN: ' + motD); }
    } catch (e) { console.log('cambio di Dun non calcolato: ' + e.message); } }
    // S115 (EDU 24/12/2026, "Fai le modifiche"): FESTE A MERCATO CHIUSO. Il 25/12 e il 01/01 il forex e' fermo: nessun trade all'EA (ne' Lio
    // ne' qimen), tutti in "saltati" col motivo; i trade restano nel registro. FESTE_EA=no spegne; FESTE_EA_DATE="12-25,12-31,01-01" cambia l'elenco (31/12 aggiunto il 29/12/2026, Edu: "Il 31/12 non aprire trade").
    let festa = null;
    if (!weekend && process.env.FESTE_EA !== 'no') { try {
      const FESTE = (process.env.FESTE_EA_DATE || '12-25,12-31,01-01').split(',').map(x => x.trim());
      if (FESTE.indexOf(String(feed.date).slice(5, 10)) >= 0) { festa = String(feed.date).slice(5, 10) === '12-25' ? 'Natale' : (String(feed.date).slice(5, 10) === '01-01' ? 'Capodanno' : (String(feed.date).slice(5, 10) === '12-31' ? 'vigilia di Capodanno' : 'festa'));
        const motFe = festa === 'vigilia di Capodanno' ? 'vigilia di Capodanno, mercato a orari ridotti: non si trada' : 'mercato chiuso per festa (' + festa + '): non si trada'; // 31/12: EDU 29/12/2026 "Il 31/12 non aprire trade"
        tradesEA.forEach(t => saltatiIng.push({ cross: t.cross, dir: (t.origine === 'qimen-forza' && t.lio) ? t.lio : t.dir, forza_lio: t.forza_lio || 'forte', origine: t.origine || null, motivo: motFe }));
        tradesEA = []; qmFermiEA = []; console.log('FESTA: ' + motFe); }
    } catch (e) { console.log('feste non calcolate: ' + e.message); } }
    // S99 (Edu 05/12/2026): giorni col dato USA. Calendario pubblico della settimana -> calendario_dati.json; in ogni trade col dollaro
    // il campo "dato" (ora, uscita un'ora prima, previsione ribalta/resta). Il ribaltamento parte solo con RIBALTA_EA=1 (ora SPENTO:
    // la previsione e' incompleta); intanto ribalta_live.json tiene le previsioni giorno per giorno, per contarle dal vivo.
    let datoOggi = null, datiGiorno = null;
    if (!weekend) { try { const DU = require(path.join(DIR, 'dati_usa.js')), cal = process.argv[2] ? DU.leggi(DIR) : await DU.aggiorna(DIR);
      // S100 (Edu 05/12/2026): anche i dati EUR. dato_usa resta il primo dato USA; dati_giorno = primo USA e primo EUR; ogni trade
      // prende il primo dato fra le valute del suo cross.
      datoOggi = DU.delGiorno(cal, feed.date, ['USD']); datiGiorno = { USD: datoOggi, EUR: DU.delGiorno(cal, feed.date, ['EUR']), GBP: DU.delGiorno(cal, feed.date, ['GBP']) };
      if ((datoOggi || datiGiorno.EUR || datiGiorno.GBP) && QR && QR.pivotDato) { QR.pivotDato(tradesEA, qmGiorno, c => DU.perCross ? DU.perCross(cal, feed.date, c) : (c.indexOf('USD') >= 0 ? datoOggi : null));
        const fl = path.join(DIR, 'ribalta_live.json'); let rl = {}; try { rl = JSON.parse(fs.readFileSync(fl, 'utf8')); } catch (e) {}
        if (!rl[feed.date]) { rl[feed.date] = { dato: datoOggi, dati: datiGiorno, trades: tradesEA.filter(t => t.dato).map(t => ({ cross: t.cross, dir: t.dir, dato: t.dato.valuta + ' ' + t.dato.ora_gmt, previsione: t.dato.previsione, motivo: t.dato.motivo })) };
          fs.writeFileSync(fl, JSON.stringify(rl, null, 1)); } }
      ['calendario_dati.json', 'ribalta_live.json'].forEach(f => { if (fs.existsSync(path.join(DIR, f))) { try { require('child_process').execSync('git add ' + f, { cwd: DIR, stdio: 'ignore' }); } catch (e) {} } });
    } catch (e) { console.log('dati USD/EUR/GBP non calcolati: ' + e.message); } }
    const segnali = { data: feed.date, generato: new Date().toISOString(), entrata_gmt: '01:00', uscita_gmt: '21:00',
      dato_usa: datoOggi, dati_giorno: datiGiorno, ribalta_attivo: process.env.RIBALTA_EA === '1', cambio_dun: cambioDun,
      trades: weekend ? [] : tradesEA, saltati: ((weekend || !QR || !QR.segnaliSaltati) ? [] : QR.segnaliSaltati(lio, qmGiorno)).concat(saltatiIng),
      // S80 (28/11/2026): il qimen dove Lio e' fermo, per l'app e per contare in avanti. Da S81 gli stessi stanno anche in "trades".
      qimen_lio_fermo: qmFermiEA, qimen_all_ea: true, trend_non_definito: Object.keys(piatta).map(c => ({ cross: c, pip: piatta[c] })),
      // S93 (02/12/2026, Edu: "Vorrei aprire le posizioni nelle ore indicate nelle carte OAP per tenerle fino alla fine"): le ore
      // segnate delle carte del giorno. L'EA 1.30 entra a 0,01 all'inizio di ogni ora (commento "Ore") e chiude alle 21:00.
      // S94 (Edu 03/12/2026): le ore non sono trade a se', scelgono quando entra il trade del giorno. Finche' l'EA 1.31 non lo fa, niente ore all'EA (ORE_EA=1 le rimanda).
      ore: (weekend || !QR || !QR.segnaliOre || process.env.ORE_EA !== '1') ? [] : QR.segnaliOre(qmGiorno),
      // S84 (01/12/2026): dove il qimen ha deciso AL POSTO di Lio (trend molto forte o valuta forte), per l'app.
      qimen_decide: (weekend ? [] : trades).filter(t => t.origine === 'qimen-forza' && !(t.cross in piatta)).map(t => { const l = lio.find(x => x.cross === t.cross) || {};
        return { cross: t.cross, dir: t.dir, lio: t.lio, trend: l.trend || null, segue: l.trend ? l.trend === t.dir : null }; }) };
    fs.writeFileSync(path.join(DIR, 'segnali.json'), JSON.stringify(segnali, null, 1));
    require('child_process').execSync('git add segnali.json', { cwd: DIR, stdio: 'ignore' });
    // S101 (Edu 07/12/2026): posizioni long e short dei piccoli trader (Myfxbook), solo registrate. Senza i segreti non fa niente.
    if (!weekend && !process.argv[2]) { try { if (await require(path.join(DIR, 'posizioni_trader.js')).aggiorna(DIR, feed.date)) require('child_process').execSync('git add posizioni_live.json', { cwd: DIR, stdio: 'ignore' }); } catch (e) { console.log('posizioni dei trader non lette: ' + e.message); } }
    // S102 (Edu 07/12/2026): volume orario letto dall'EA su MT4 (volumi_ea/*.csv -> volumi_live.json), solo dati.
    try { if (require(path.join(DIR, 'volumi.js')).aggiorna(DIR)) require('child_process').execSync('git add volumi_live.json', { cwd: DIR, stdio: 'ignore' }); } catch (e) { console.log('volumi non uniti: ' + e.message); }
    // S100 (Edu 07/12/2026): grafici.json per la sezione "Grafico" dell'app (candele, EMA, canale del tratto, commenti del giorno).
    if (!weekend && QR) { try { require(path.join(DIR, 'grafici.js')).costruisci(DIR, feed.date, reg, qmGiorno, segnali, QR);
      require('child_process').execSync('git add grafici.json', { cwd: DIR, stdio: 'ignore' }); } catch (e) { console.log('grafici.json non scritto: ' + e.message); } }
  } catch (e) { console.log('segnali.json non scritto: ' + e.message); }

  // storico permanente: ogni trade una volta sola (giorno + cross), l'esito si aggiorna
  let storico = {};
  try { storico = JSON.parse(fs.readFileSync(STORICO_FILE, 'utf8')); } catch (e) {}
  Object.keys(reg).forEach(d => (reg[d] || []).forEach(t => {
    storico[d] = storico[d] || [];
    const i = storico[d].findIndex(x => x.cross === t.cross);
    if (i < 0) storico[d].push(t); else storico[d][i] = t;
  }));
  // S70 (17/11/2026): i risultati VERI dell'EA di MetaTrader (file esiti_ea/AAAA-MM-GG.csv, scritti dal Worker alle
  // 21:00 GMT) entrano nello storico accanto all'esito del feed, nel campo "ea" del trade. Riga del CSV:
  // CROSS;VERSO;LOTTI;ORA_ENTRATA_GMT;PREZZO_ENTRATA;ORA_USCITA_GMT;PREZZO_USCITA;PIP;PROFITTO;SWAP;COMMISSIONE;VALUTA
  let qmLive, qmLiveToccato = false;
  try {
    const dirEA = path.join(DIR, 'esiti_ea');
    (fs.existsSync(dirEA) ? fs.readdirSync(dirEA) : []).filter(f => /^\d{4}-\d{2}-\d{2}\.csv$/.test(f)).forEach(f => {
      const d = f.slice(0, 10);
      // S79 (27/11/2026): con la seconda entrata un cross puo' avere DUE righe nello stesso giorno. La prima per ora di entrata va
      // nel campo "ea", la seconda nel campo "ea2".
      const viste = {};
      if (qmLive === undefined) { try { qmLive = JSON.parse(fs.readFileSync(path.join(DIR, 'qmdj_live.json'), 'utf8')); } catch (e) { qmLive = null; } }
      const righeCsv = fs.readFileSync(path.join(dirEA, f), 'utf8').split(/\r?\n/).map(r => r.split(';')).filter(c => c.length >= 11 && /^[A-Z]{6}$/.test(c[0]));
      // S93: le righe dei trade delle ORE (13a colonna "Ore", EA 1.30) vanno nel registro del qimen (qmLive[d].ore_ea), non nel trade di Lio.
      const righeOre = righeCsv.filter(c => c[12] === 'Ore');
      if (righeOre.length && qmLive && qmLive[d]) { const prima = JSON.stringify(qmLive[d].ore_ea || null);
        qmLive[d].ore_ea = righeOre.map(c => ({ cross: c[0], verso: c[1], lotti: +c[2], entrata: c[3], prezzoEntrata: +c[4], uscita: c[5], prezzoUscita: +c[6], pip: +c[7], profitto: +c[8] }));
        if (JSON.stringify(qmLive[d].ore_ea) !== prima) qmLiveToccato = true; }
      righeCsv.filter(c => c[12] !== 'Ore')
        .sort((a, b) => (a[3] < b[3] ? -1 : a[3] > b[3] ? 1 : 0)).forEach(c => {
        const t = (storico[d] || []).find(x => x.cross === c[0]);
        if (!t) {   // S81: trade del solo qimen (Lio fermo): l'esito vero va nel registro del qimen
          const f = qmLive && qmLive[d] && (qmLive[d].fermi || []).find(x => x.cross === c[0]);
          if (f && !viste[c[0]]) { viste[c[0]] = 1; qmLiveToccato = true;
            f.ea = { verso: c[1], lotti: +c[2], entrata: c[3], prezzoEntrata: +c[4], uscita: c[5], prezzoUscita: +c[6], pip: +c[7], profitto: +c[8] }; }
          return; }
        const campo = viste[c[0]] ? 'ea2' : 'ea'; if (viste[c[0]] > 1) return; viste[c[0]] = (viste[c[0]] || 0) + 1;
        t[campo] = { verso: c[1], lotti: +c[2], entrata: c[3], prezzoEntrata: +c[4], uscita: c[5], prezzoUscita: +c[6],
          pip: +c[7], profitto: +c[8], swap: +c[9], commissione: +c[10], valuta: c[11] || '' };
      });
    });
    if (qmLiveToccato) { fs.writeFileSync(path.join(DIR, 'qmdj_live.json'), JSON.stringify(qmLive, null, 1));
      try { require('child_process').execSync('git add qmdj_live.json', { cwd: DIR, stdio: 'ignore' }); } catch (e) {} }
  } catch (e) { console.log('esiti dell\'EA non letti: ' + e.message); }
  fs.writeFileSync(STORICO_FILE, JSON.stringify(storico, null, 1));
  // il file raccolta.yml salva solo registro_live.json e trade_persi.md: lo storico lo mette in lista qui
  try { require('child_process').execSync('git add storico_live.json', { cwd: DIR, stdio: 'ignore' }); } catch (e) {}

  // la statistica: trade chiusi (con esito), vinti, persi, pip; per livello e per mese
  function conta(lista) {
    const c = lista.filter(t => typeof t.esito === 'number');
    const v = c.filter(t => t.esito > 0).length, p = c.filter(t => t.esito < 0).length;
    const pip = c.reduce((a, t) => a + t.esito, 0);
    return { n: c.length, v, p, z: c.length - v - p, pip,
      perc: (v + p) ? Math.round(1000 * v / (v + p)) / 10 : null };
  }
  function riga(nome, c) {
    return '| ' + nome + ' | ' + c.n + ' | ' + c.v + ' | ' + c.p + ' | ' + (c.perc == null ? '—' : String(c.perc).replace('.', ',') + '%') +
      ' | ' + (c.pip > 0 ? '+' : '') + c.pip + ' |';
  }
  // Livello A in cantina (Edu, 09/10/2026): i trade segnati cantina si registrano con l'esito ma non si tradano,
  // quindi stanno fuori dal totale e dai mesi; hanno una riga loro per continuare a misurarli.
  // Scala rinominata il 09/10/2026 (Edu): i record fino all'08/10 usano le lettere vecchie e vanno tradotti
  // (vecchio A = concordi tutti e tre -> oggi "cantina"; B->A, C->B, D->C) per non mischiare due scale.
  const NUOVO = { A: 'cantina', B: 'A', C: 'B', D: 'C' };
  const tuttiReg = [].concat(...Object.keys(storico).map(d => storico[d].map(t => {
    const u = Object.assign({ data: d }, t);
    if (d < '2026-10-09' && NUOVO[u.livello]) { u.livello = NUOVO[u.livello]; if (u.livello === 'cantina') u.cantinaVecchia = true; }
    return u;
  })));
  const cantina = tuttiReg.filter(t => t.cantina || t.livello === 'cantina'), tutti = tuttiReg.filter(t => !t.cantina && t.livello !== 'cantina');
  const giorni = Object.keys(storico).sort();
  let stat = '## Statistica dal ' + (giorni[0] || '—') + '\n\n' +
    '| | trade chiusi | vinti | persi | successo | pip |\n|---|---|---|---|---|---|\n' + riga('**Totale**', conta(tutti)) + '\n';
  stat += '| *Scala dal 09/10/2026: A = sistema attuale e DLR concordi · B = PB e LY concordi, DLR tace · C = DLR e Lettura concordi; i trade prima del 09/10 sono tradotti nella scala nuova* | | | | | |\n';
  ['A', 'B', 'C'].forEach(L => { const c = conta(tutti.filter(t => t.livello === L)); if (c.n) stat += riga('Livello ' + L, c) + '\n'; });
  { const c = conta(cantina.filter(t => t.cantinaVecchia)); if (c.n) stat += riga('In cantina, tradato fino all\'08/10 (PB, LY e DLR concordi)', c) + '\n'; }
  { const c = conta(cantina.filter(t => !t.cantinaVecchia)); if (c.n) stat += riga('In cantina dal 09/10, non tradato (solo osservato)', c) + '\n'; }
  [...new Set(tutti.map(t => t.data.slice(0, 7)))].sort().forEach(m => { const c = conta(tutti.filter(t => t.data.slice(0, 7) === m)); if (c.n) stat += riga('Mese ' + m, c) + '\n'; });
  const aperti = tuttiReg.filter(t => typeof t.esito !== 'number').length;
  stat += '\nTrade ancora senza esito: ' + aperti + '. Un trade a 0 pip non conta ne\' come vinto ne\' come perso.\n\n';

  // trade_persi.md: stesso testo del pulsante "Copia i trade perdenti", dal piu' recente
  const out = [];
  Object.keys(reg).sort().reverse().forEach(d => (reg[d] || []).forEach(t => {
    if (typeof t.esito === 'number' && t.esito < 0) {
      out.push(t.cross + ', ' + d + (t.cantina ? ' (in cantina, non tradato)' : '') +
        '\nTrend EMA: ' + t.trend +
        '\nIl sistema dice: ' + t.signal + ' (' + (t.segue ? 'segue' : 'non segue') + ' il trend)' +
        '\nEsito: ' + t.esito + ' pip' +
        '\nSeme ' + t.seed + ' · superiore ' + t.sup + ' · inferiore ' + t.inf + ' · mutante L' + t.linea +
        '\nBazi: ' + (t.bazi || '') +
        (t.livello ? '\nLivello: ' + t.livello + (t.fiducia ? ' · fiducia ' + t.fiducia : '') + ' · ' + (t.voci || '') + (t.dlrVia ? ' · via DLR: ' + t.dlrVia : '') : '') +
        '\nDeciso da: ' + (t.decisore || ''));
    }
  }));
  const oggi = reg[feed.date] || [];
  const testa = '# Trade persi — raccolta automatica\n\n' +
    'Aggiornato: ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ' GMT · feed del ' + feed.date +
    ' · trade proposti oggi: ' + oggi.length +
    (oggi.length ? ' (' + oggi.map(t => t.cross + ' ' + t.signal).join(', ') + ')' : '') +
    ' · esiti compilati stanotte: ' + auto.scritti + '\n\n';
  fs.writeFileSync(OUT_FILE, testa + stat + (out.length ? 'Trade perdenti del report:\n\n' + out.join('\n\n') + '\n' : 'Nessun trade perdente da capire.\n'));
  if (!process.argv[2] && !weekend) {
    try { await confronto(feed); } catch (e) { console.log('CONFRONTO FALLITO: ' + e.message); }
  }
  // S112 (18/12/2026, Edu: "Si"): CROSS OSSERVATI (GBPJPY, GBPAUD: quelli che si muovono di piu' in ogni sessione). Qimen della carta scritto ogni
  // notte in osservati_live.json con l'esito del giorno prima. In fondo a tutto: non tocca registro, segnali ne' EA; se fallisce si va avanti.
  if (!weekend && !process.argv[2]) { try { await require(path.join(DIR, 'osservati.js')).aggiorna(feed.date, DIR, WORKER_URL); } catch (e) { console.log('OSSERVATI FALLITI: ' + e.message); } }
  console.log('feed ' + feed.date + ' · proposti ' + oggi.length + ' · esiti compilati ' + auto.scritti + ' · persi in elenco ' + out.length);
}
// S84 (01/12/2026): le ultime barre orarie (72 ore) di ogni cross dentro orario_live.json, PRIMA dei conti della notte.
async function orarioVeloce(feed) {
  const ORARIO = path.join(DIR, 'orario_live.json');
  let orario; try { orario = JSON.parse(fs.readFileSync(ORARIO, 'utf8')); } catch (e) { return; }
  let fatti = 0;
  for (const r of (feed.rows || [])) {
    if (!r || r.status !== 'ok' || !orario[r.cross]) continue;
    try {
      const pg = await (await fetch(WORKER_URL + 'page?symbol=' + r.cross + '&interval=1h&size=72', { cache: 'no-store' })).json();
      if (pg && Array.isArray(pg.bars) && pg.bars.length) {
        const m = {}; orario[r.cross].forEach(x => { m[x.t] = x; });
        pg.bars.forEach(x => { if (x && x.t >= '2026-07-01' && Number.isFinite(x.o) && Number.isFinite(x.c)) m[x.t] = Object.assign({}, m[x.t], { t: x.t, o: x.o, c: x.c }); });
        orario[r.cross] = Object.keys(m).sort().map(k => m[k]); fatti++;
      }
    } catch (e) { console.log(r.cross + ' orario veloce: ' + e.message); }
    await new Promise(z => setTimeout(z, 8000));
  }
  if (fatti) fs.writeFileSync(ORARIO, JSON.stringify(orario));
  console.log('orario veloce: ' + fatti + ' cross aggiornati');
}
// ---- CONFRONTO COL BACKTEST (S52, 02/10/2026) ----------------------------------------------
// Il livello A dal vivo ha vinto 4 trade su 15 contro il 71% del backtest. Il Worker calcola il
// trend EMA sulle chiusure GIORNALIERE di Twelve Data; il backtest lo calcola sulle chiusure delle
// 21:00 UTC dei giorni lun-ven (pb_stress.js). Ogni notte si scaricano dal Worker le barre orarie
// (/page), si rifanno seme, trend, filtro del trend consolidato ed esito di ieri ESATTAMENTE come
// nel backtest, si confrontano col feed e si rifa' il report con i dati del backtest.
// Scrive confronto_live.md (il confronto) e orario_live.json (le barre orarie dal 01/07/2026, per
// allungare lo storico del backtest).
async function confronto(feed) {
  const T = global.XKDGTrend;
  const f3 = p => { const d = String(p).replace(/[^0-9]/g, '').replace(/^0+/, ''); return d.slice(0, Math.abs(Number(p)) < 1 ? 2 : 3); };
  const pf = c => (/JPY$/.test(c) ? 100 : 10000);
  const ORARIO = path.join(DIR, 'orario_live.json');
  let orario = {}; try { orario = JSON.parse(fs.readFileSync(ORARIO, 'utf8')); } catch (e) {}
  const righe = [], alt = [];
  for (const r of feed.rows) {
    if (r.status !== 'ok') continue;
    let pg = null;
    try {
      const res = await fetch(WORKER_URL + 'page?symbol=' + r.cross + '&interval=1h&size=3500', { cache: 'no-store' });
      pg = await res.json();
    } catch (e) { righe.push('| ' + r.cross + ' | errore: ' + e.message + ' |'); continue; }
    await new Promise(z => setTimeout(z, 8000));
    if (!pg || !pg.bars) { righe.push('| ' + r.cross + ' | nessuna barra: ' + JSON.stringify(pg).slice(0, 80) + ' |'); continue; }
    const m = {}; (orario[r.cross] || []).forEach(b => { m[b.t] = b; });
    pg.bars.forEach(b => { if (b.t >= '2026-07-01') m[b.t] = Object.assign({}, m[b.t], { t: b.t, o: b.o, c: b.c }); });
    // MASSIMI E MINIMI (24/10/2026, Edu: stop 50 sui trade di Leggo io col DLR concorde, da seguire dal vivo): seconda richiesta
    // piccola con full=1 (come aggiorna_storico HL), solo h e l delle barre; apertura e chiusura restano quelle di sopra.
    try {
      const ph = await (await fetch(WORKER_URL + 'page?symbol=' + r.cross + '&interval=1h&size=300&full=1', { cache: 'no-store' })).json();
      (ph.bars || []).forEach(b => { if (m[b.t] && Number.isFinite(b.h) && Number.isFinite(b.l)) { m[b.t].h = b.h; m[b.t].l = b.l; } });
    } catch (e) { console.log(r.cross + ' h/l: ' + e.message); }
    await new Promise(z => setTimeout(z, 8000));
    orario[r.cross] = Object.keys(m).sort().map(k => m[k]);
    const by = {};
    pg.bars.forEach(x => { const d = x.t.slice(0, 10), hh = x.t.slice(11, 13); by[d] = by[d] || {}; if (hh === '00') by[d].o = x.o; if (hh === '21') by[d].c = x.c; });
    const giorni = Object.keys(by).sort().filter(d => by[d].o != null && by[d].c != null && d < feed.date && ![0, 6].includes(new Date(d + 'T12:00:00Z').getUTCDay()));   // S58: solo lun-ven
    const e = T.emaTrend(giorni.map(d => by[d].c));
    const oggiO = by[feed.date] && by[feed.date].o;
    const seme = oggiO != null ? parseInt(f3(oggiO), 10) : null;
    const ieri = giorni[giorni.length - 1];
    const mossa = ieri ? Math.round((by[ieri].c - by[ieri].o) * pf(r.cross) * 10) / 10 : null;
    const diff = [];
    if (seme !== r.seed) diff.push('seme');
    if (e.direction !== r.direction) diff.push('TREND');
    if (e.consolidated !== r.emaConsolidated) diff.push('consolidato');
    if (e.runLen !== r.emaRun) diff.push('durata');
    righe.push('| ' + r.cross + ' | ' + r.seed + ' / ' + seme + ' | ' + r.direction + ' / ' + e.direction +
      ' | ' + r.emaConsolidated + ' / ' + e.consolidated + ' | ' + r.emaRun + ' / ' + e.runLen +
      ' | ' + r.prevMovePip + ' / ' + mossa + ' | ' + (diff.join(', ') || 'uguale') + ' |');
    alt.push(Object.assign({}, r, { seed: seme != null ? seme : r.seed, direction: e.direction, emaConsolidated: e.consolidated, emaRun: e.runLen }));
  }
  fs.writeFileSync(ORARIO, JSON.stringify(orario));
  // il report rifatto coi dati del backtest, senza toccare il registro vero
  const salvato = store['report-registro-v1'];
  __app.set(Object.assign({}, feed, { rows: alt }));
  __app.report();
  const nuovi = (__app.leggi()[feed.date] || []);
  if (salvato == null) delete store['report-registro-v1']; else store['report-registro-v1'] = salvato;
  __app.set(feed);
  const veri = (JSON.parse(salvato || '{}')[feed.date] || []);
  const fmt = l => l.map(t => t.cross + ' ' + t.signal + ' ' + (t.livello || '')).join(', ') || 'nessuno';
  const txt = '# Confronto fra il feed del Worker e il calcolo del backtest — ' + feed.date + '\n\n' +
    'Ogni casella: Worker / backtest (barre orarie, chiusure delle 21:00 UTC lun-ven).\n\n' +
    '| cross | seme | trend | consolidato | durata | esito di ieri (pip) | differenze |\n|---|---|---|---|---|---|---|\n' +
    righe.join('\n') + '\n\n' +
    'Trade del report col feed del Worker: ' + fmt(veri) + '\n\n' +
    'Trade del report coi dati calcolati come nel backtest: ' + fmt(nuovi) + '\n';
  const CF = path.join(DIR, 'confronto_live.md');
  let vecchio = ''; try { vecchio = fs.readFileSync(CF, 'utf8'); } catch (e) {}
  fs.writeFileSync(CF, txt + (vecchio ? '\n---\n\n' + vecchio : ''));
  try { require('child_process').execSync('git add confronto_live.md orario_live.json', { cwd: DIR, stdio: 'ignore' }); } catch (e) {}
  console.log('confronto scritto');
}
main().catch(e => { console.error('RACCOLTA FALLITA: ' + e.message); process.exit(1); });
