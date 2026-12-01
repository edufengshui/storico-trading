# RIPARTENZA S84 — contatore dalla NASCITA del trend, il qimen DECIDE al posto di Lio oltre forza 12 o contro una valuta forte, il TRATTO accanto al trend EMA (chat del 01/12/2026 mattina)

Leggere prima: questo file, poi RIPARTENZA_01_12_2026_S83.md e RIPARTENZA_30_11_2026_S82.md (carte e punti in attesa ancora validi). Avvio come
in S76 (clonare storico-trading e trading con git diretto, token di chiave.txt; Edu ha gia' dato l'ok). La frase per la chat nuova comincia con
"Trading". CHIEDERE chiave.txt. Base dei conti: dalla cartella storico-trading, NODE_PATH=node_modules ORARIO=full1h.json DUMPC=/tmp/dumpc.json
node misura_vivo.js 2020-02-20 <oggi> (3 minuti, 5384 carte), poi cp /tmp/dumpc.json /tmp/dump.json. Link: /home/claude/qm ->
storico-trading/qmdj_lavoro, /root/trading -> /home/claude/trading. Lanciare un comando alla volta (i comandi lunghi incollati insieme vengono rifiutati).

## RICHIAMO DI EDU (30/11) — VALE PER SEMPRE
Ogni chat deve finire con qualcosa di cambiato nel software, non con soli conti. In S84 e' stato fatto (vedi sotto).

## COME E' NATA (parole di Edu, 01/12)
- "Tu dici che qimen interviene solo quando Lio e' fermo. Beh in questo modo giornate come ieri torneranno ad accadere e cosa abbiamo fatto a
  fare tutto il discorso del contatore dei pip come metro di un trend forte?"
- "Ci serve anche la versione in cui oltre ad un certo numero di PIP caricati su ZF, il QMDJ prende il sopravvento su Lio proprio per evitare
  perdite generalizzate come ieri."
- "Perche' non prendiamo la giornata di ieri come prototipo di studio. Per esempio EURUSD dal 20 agosto a ieri come era il bilancio dei pip?"
  -> 644 pip su e 1.438 giu' (da 1,1677 a 1,0884). Il contatore di S83 leggeva 73 su e 228 giu': si azzerava a ogni pausa (28 volte in tre mesi).
- "Ieri tutte le perdite erano contro dollaro. Sembra quindi evidente che quando c'e' di mezzo una valuta forte e tutti i trade aperti la
  riguardano la forza del trend si somma." (Precisato a Edu: la quarta perdita, EURJPY, non riguarda il dollaro.)
- LA REGOLA: "Oltre forza 12 interviene e decide il qimen. Se sotto 12, si vede se i trade aperti sono tutti contro una valuta forte (esempio
  USD) e si fa la sommatoria della forza di USD in quei cross e se supera la media di 12 il qimen interviene e decide." Poi: "Possiamo
  abbassare la media a 10".
- "A questo punto non conviene usare un EMA dinamico diverso per ogni trade visto che comunque il software deve calcolare autonomamente da
  dove sta partendo il trade?" -> risposta data (vedi sotto), Edu: "Ok" ad AFFIANCARE il tratto all'EMA, non a sostituirlo.

## CABLATO IN S84 (storico-trading 8d52062 e 3f2f8f4; trading 653cc83 e 107cfad). Parte dalla raccolta della notte fra 01 e 02/12.
1. CONTATORE DALLA NASCITA (qmdj_registro.js contatorePip, riscritto): si conta dal giorno dell'estremo da cui il tratto e' partito (chiusure
   delle 21 lun-ven, da orario_live.json) e si azzera SOLO quando il tratto gira = la chiusura torna indietro di 4 escursioni giornaliere
   mediane dall'ultimo estremo (PIP_GIRO, numero di Claude). forza = (pip nel verso del trend EMA - pip contro) / escursione giornaliera mediana
   di 40 giorni. Campi: su, giu, dal, fino, verso, forza, sale (saldo col segno del prezzo, per le valute), testo. Edu ha chiesto come si
   calcola la forza e gli e' stato spiegato cosi'; le due scelte di Claude dette a lui: saldo invece del totale, giro a 4 escursioni.
2. QUANDO DECIDE IL QIMEN (qmdj_registro.js decideQimen, DECIDE_CROSS 12, DECIDE_VALUTA 10, DECIDE_MIN_TRADE 2): forza sul cross oltre 12 ->
   decide il qimen; altrimenti, se almeno 2 trade di Lio del giorno vendono la stessa valuta e la forza media di quella valuta su quei cross
   supera 10 -> decide il qimen su tutti quelli. "Decide" = si entra nel verso della bilancia del qimen (bilancia.qmdj) a 0,01, senza seconda
   entrata; se il qimen dice come Lio resta il trade di Lio; se la bilancia e' in parita' non si entra (va fra i saltati). Letture di Claude
   dette a Edu e non contestate: "tutti contro una valuta" = i trade di Lio del giorno che vendono quella valuta, almeno due; parita' = fermi.
   Nel registro (qmdj_live.json) ogni riga ha il campo decide {chi, dir, motivo}; in segnali.json il trade ha forza "qimen", qmdj "decide",
   origine "qimen-forza", lio (cosa diceva Lio), motivo; nuovo campo qimen_decide per l'app. I trade gia' saltati (Lio debole col sistema D
   contro ecc.) restano saltati: li' il qimen non entra (scelta di Claude, da dire a Edu se capita).
3. PREZZI DELLA GIORNATA CHIUSA PRIMA DEI CONTI (raccolta_notturna.js orarioVeloce): il contatore di notte era indietro di un giorno perche'
   orario_live.json si aggiornava solo in fondo. Ora la raccolta scarica le ultime 72 barre di ogni cross prima di QR.aggiorna. NON PROVATO
   dal vivo (il Worker dei prezzi non si raggiunge dalla chat): CONTROLLARE la mattina del 02/12 nel log della raccolta la riga "orario veloce:
   N cross aggiornati" e che il campo pip.fino dei trade sia il 2026-12-01.
4. APP (trading app.js, i18n.js): riquadro "TREND MOLTO FORTE · decide il qimen (entra su MetaTrader a 0,01)" con scritto "Lio diceva ..."; il
   trade di Lio su quel cross passa fra i non tradati col motivo "trend molto forte: decide il qimen". Testi inglesi aggiunti. sw.js non toccato.
5. IL TRATTO ACCANTO AL TREND EMA (qmdj_registro.js tratto(); qmdj.js bilancia: voce "tratto" senza voto; qmdj_lavoro/carta_live.js stampa la
   riga TRATTO): "trend EMA SHORT, tratto LONG dal 2026-10-30: IN DISACCORDO". Campo tratto {verso, dal, ema, accordo, testo} su ogni riga del
   registro (trade e fermi). Solo indicazione: i verdetti non cambiano.

## PROVA SULLA GIORNATA DEL 30/11 (trend SHORT su tutti, Lio LONG su tutti)
EURUSD forza 15,4 (634 su, 1.385 giu' dal 21/08): decide il qimen SHORT 7 a 1 (Lio aveva perso 49). EURJPY forza 13,9 (dal 25/08): qimen SHORT
8 a 2 (Lio perso 73). AUDUSD forza 11,3 (dal 28/10): tre trade contro il dollaro, media 11,3 oltre 10 -> qimen SHORT 7 a 2 (Lio perso 32).
GBPUSD forza 7,3 (dal 04/11): decide il qimen ma dice LONG 5 a 4 come Lio: la perdita di 53 restava. USDCAD: tratto LONG dal 30/10 contro
l'EMA SHORT (forza -5,6), invariato, Lio vinto 23. Quindi tre perdite su quattro girate.
Sul 01/12 (trade gia' partiti con le regole vecchie): EURJPY LONG di Lio forte ha forza 14,8, col qimen SHORT 8 a 0 -> con la regola nuova
sarebbe partito SHORT. AUDUSD SHORT forza 12,2: il qimen conferma Lio. DA VERIFICARE GLI ESITI del 01/12 (USDCHF SHORT, AUDUSD SHORT, EURJPY
LONG, EURUSD SHORT e NZDUSD SHORT del qimen).

## AVVISI DATI A EDU (i conti vanno contro la regola; ha deciso lui di accendere)
Prima del 2024 · dal 2024 · vivo dal 17/10. Lio e' costruito sui sei anni: li' e' favorito, vale la differenza.
- Lio contro il trend, forza del contatore nuovo oltre 8: 67% (465) · 71% (452); oltre 12: 67% (171) · 71% (161); oltre 16: 60% (50) · 81%
  (52); oltre 18: 57% (23) · 86% (28). Vivo, oltre 10: 11 su 20. A nessuna soglia Lio contro il trend smette di avere ragione.
- Il mercato segue il trend: forza 6-12 49,5% · 47,8%; oltre 12 48,2% · 48,6%. La forza non fa seguire di piu'.
- Contatore vecchio (S83), qimen contro Lio a forza >= 2: Lio giusto 68% (362) · 66% (358), vivo 7 su 16.
- Lio contro il trend su 5 o piu' cross insieme: 82% (141 trade, 27 giorni) · 74% (112, 21); quando sono tutti i trade del giorno 87% · 80%.
  Nello storico sono i giorni MIGLIORI di Lio; dal vivo un solo giorno cosi', il 30/11 (1 su 5).
- Dollaro forte su 5 o piu' cross (forza >= 6 nel verso del dollaro): Lio contro il dollaro 68% (385) · 67% (354); VIVO dal 12/11: 5 su 18;
  Lio col dollaro vivo 5 su 6. E' la traccia che dal vivo separa meglio.
- Distanza storico-vivo: dal 17/10 Lio contro il trend 22 su 44 (50%), col trend 18 su 29; storico circa 65%.
- EMA dinamico: quando EMA e tratto sono in disaccordo netto (tratto carico oltre 6 contro l'EMA) il mercato ha seguito l'EMA 53% · 53% (170 ·
  219); disaccordo leggero 50% · 51%. La nascita si conosce in ritardo (dopo 4 escursioni dal massimo). Tutto il resto poggia sull'EMA: per
  questo affiancato e non sostituito.

## SCRIPT NUOVI (qmdj_lavoro)
contatore_nascita.js [data] (contatore nuovo sui trade di un giorno, vecchio e nuovo a confronto; esporta serie/contatore),
contatore_nascita_conto.js (fasce di forza), contatore_nascita_soglia.js (soglie), qimen_sopra_lio.js (contatore vecchio),
lio_contro_insieme.js (Lio contro il trend su molti cross), valuta_forte.js [soglia] [data] (forza del dollaro).

## PUNTI APERTI
- CONTROLLI DEL 02/12: la raccolta ha girato? "orario veloce" ha scritto? segnali.json ha trade con origine "qimen-forza"? l'app mostra il
  riquadro? L'EA ha preso il verso del qimen a 0,01?
- PESO DEL CONTATORE NELLA BILANCIA: resta forza diviso 2 senza tetto (QMDJ_BIL_PIP_PASSO); col contatore nuovo le forze sono piu' alte, oltre
  12 il qimen dira' quasi sempre "segue". Chiesto a Edu due volte (tetto a 3 punti?), NON ha risposto: richiederglielo.
- Proposta di Claude senza risposta: Lio contro il trend SOTTO la soglia entra sempre a lotto minimo e senza seconda entrata.
- Contare in avanti dal registro: campo decide (chi aveva ragione, qimen o Lio), campo tratto (EMA o tratto quando sono in disaccordo).
- La valuta forte oggi e' contata solo sui trade di Lio del giorno; valuta_forte.js la conta su tutti i cross col dollaro: se Edu vuole la
  forza della valuta su tutti i cross (anche dove Lio non trada) va detto e cablato.
- Il "possibile giro" (primo punto di S82): col contatore nuovo il giro e' il momento in cui il tratto gira e il contatore si azzera. Non toccato.
- Voce "fila" (5 su 5 col trend -> non segue): Edu non l'ha ne' approvata ne' bocciata.
- Carte del 30/11 da portare nella pagina "Carte OAP", una alla volta: GBPUSD, USDCAD, AUDUSD, EURJPY (EURUSD gia' in cima). GBPUSD e' la piu'
  utile: unica perdita che la regola nuova non gira (qimen LONG 5 a 4).
- Tutti i punti aperti di S83, S82, S81, S80.
