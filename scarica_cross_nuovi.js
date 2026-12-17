'use strict';
// STORICO ORARIO DEI SEI CROSS NUOVI IN OSSERVAZIONE (S109, 17/12/2026, Edu: "Scarica lo storico").
// Gira su GitHub (workflow scarica_cross_nuovi.yml), dove il Worker e' raggiungibile: per ogni cross chiede al Worker
// (/page con full=1) le barre orarie andando indietro da oggi fino al 29/01/2020 e scrive storico_cross_nuovi.zip
// (dentro storico_cross_nuovi.json, stessa forma dello storico dei nove: { crosses: { CROSS: [ { t, o, h, l, c } ] } }).
// Rilanciato, riparte da quello che c'e' gia' (completa indietro e accoda in avanti). Non tocca lo storico dei nove.
const fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const DIR = __dirname, WORKER = 'https://trading-forex-seed.decumano16.workers.dev/';
const ZIP = path.join(DIR, 'storico_cross_nuovi.zip'), JSONF = path.join(DIR, 'storico_cross_nuovi.json');
const CROSS = ['GBPJPY', 'AUDJPY', 'CADJPY', 'EURAUD', 'GBPAUD', 'EURCAD'], INIZIO = '2020-01-29';
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function pagina(cross, end) {
  const url = WORKER + 'page?symbol=' + cross + '&interval=1h&size=5000&full=1' + (end ? '&end=' + encodeURIComponent(end) : '');
  for (let prova = 0; prova < 5; prova++) {
    let pg;
    try { pg = await (await fetch(url)).json(); } catch (e) { console.log(cross + ': ' + e.message); await sleep(20000); continue; }
    if (pg.error) { console.log(cross + ': ' + pg.error); if (pg.code === 429) { await sleep(65000); continue; } return null; }
    return (pg.bars || []).filter(b => Number.isFinite(b.o) && Number.isFinite(b.c));
  }
  return null;
}
async function main() {
  let H = { crosses: {} };
  if (fs.existsSync(ZIP)) { execSync('unzip -o -q ' + JSON.stringify(ZIP) + ' -d ' + JSON.stringify(DIR)); H = JSON.parse(fs.readFileSync(JSONF, 'utf8')); }
  let errori = 0;
  for (const cross of CROSS) {
    const M = new Map((H.crosses[cross] || []).map(b => [b.t, b]));
    let end = null, primo = null;
    for (let giro = 0; giro < 30; giro++) {
      const pb = await pagina(cross, end);
      if (!pb) { errori++; break; }
      if (!pb.length) break;
      let nuove = 0;
      for (const b of pb) { if (!M.has(b.t)) nuove++; M.set(b.t, { t: b.t, o: b.o, h: b.h, l: b.l, c: b.c }); }
      primo = pb.reduce((m, b) => b.t < m ? b.t : m, pb[0].t);
      console.log(cross + ': pagina ' + (giro + 1) + ' da ' + primo + ', ' + nuove + ' barre nuove');
      if (primo <= INIZIO || primo === end) break;
      end = primo;
      await sleep(9000);                                 // Twelve Data: 8 chiamate al minuto
    }
    H.crosses[cross] = [...M.values()].filter(b => b.t >= INIZIO).sort((a, b) => a.t < b.t ? -1 : a.t > b.t ? 1 : 0);
    const B = H.crosses[cross];
    console.log(cross + ': ' + B.length + ' barre' + (B.length ? ', da ' + B[0].t + ' a ' + B[B.length - 1].t : ''));
    await sleep(9000);
  }
  H.generatedAt = new Date().toISOString();
  H.source = 'Worker /page (scarica_cross_nuovi.js), cross in osservazione';
  fs.writeFileSync(JSONF, JSON.stringify(H));
  if (fs.existsSync(ZIP)) fs.unlinkSync(ZIP);
  execSync('cd ' + JSON.stringify(DIR) + ' && zip -q -9 storico_cross_nuovi.zip storico_cross_nuovi.json');
  fs.unlinkSync(JSONF);
  console.log('zip scritto' + (errori ? ' (con ' + errori + ' cross interrotti: rilanciare)' : ''));
}
main().catch(e => { console.error(e); process.exit(1); });
