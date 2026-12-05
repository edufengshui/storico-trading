# RIPARTENZA S99 — DATO USA: ESCI E RIBALTA (COSTRUITO, SPENTO), CALENDARIO, TRE FORME NUOVE DELL'ORA DEL DATO (chat 04-05/12/2026)

Frase per la chat nuova: "Trading - leggi ripartenza S99."

PRIMA COSA, SENZA CHIEDERE: come in S98 (add_repo di edufengshui/storico-trading e edufengshui/trading con push, clonarli, link
/home/claude/qm -> storico-trading/qmdj_lavoro, misura_vivo.js in primo piano con timeout lungo: cd storico-trading;
NODE_PATH=node_modules ORARIO=full1h.json DUMPC=/tmp/dumpc.json node misura_vivo.js 2020-02-20 <oggi>; poi cp /tmp/dumpc.json /tmp/dump.json).
Carte: copiare carte_ore/build_GBPUSD_2025-08-01.py; disegno node qmdj_lavoro/render.js data stelo ramo ju dun RAMO_DEL_GIORNO.
UNA CARTA = UN ARTEFATTO (publish_files, titolo "CROSS gg/mm/aaaa"). Vuoti SOLO dal software. Leggere prima: questo file, poi S98, S97.
Push: in S99 passato da solo. Stampa veloce di una carta: vedi /tmp/carta.js rifatto da qmdj_lavoro/pivot_nfp.js (Q.oraria, Q.bilancia, QO.ore).

## LUNEDI' 07/12 MATTINA: chiedere a Edu
- Se l'EA e' entrato alle 01:00 GMT (chiave rimessa il 04/12).
- Se i 5 trade a mano del 04/12 (EURUSD, GBPUSD, AUDUSD, NZDUSD SHORT; USDJPY LONG) sono stati chiusi: sabato 05/12 erano ancora aperti.
  Risultati dalle 01:00 GMT alla chiusura di venerdi': EURUSD -21, GBPUSD -34, AUDUSD +32, NZDUSD +5, USDJPY -23 = -42 pip. Alle 12 GMT,
  prima del dato sul lavoro (13:30 GMT), erano +70 in tutto.
- Controllare che la raccolta di lunedi' abbia scritto calendario_dati.json (prima lettura vera del calendario).

## ESCI E RIBALTA SUL DATO USA (Edu 05/12: "si esce un'ora prima se si prevede un pivot o si lascia tutto come e' se non lo si prevede. E se
## prevediamo un pivot si rientra subito andando al contrario"). Edu ha scelto: COSTRUIRE TUTTO, RIBALTAMENTO SPENTO finche' la previsione non e' pronta.
- dati_usa.js (nuovo): la raccolta notturna legge https://nfs.faireconomy.media/ff_calendar_thisweek.json (dati USD di impatto High),
  li tiene in calendario_dati.json; delGiorno() = primo dato fra le 02 e le 20 GMT, uscita un'ora prima, ora cinese che lo contiene.
- qmdj_registro.js pivotDato(): in ogni trade col dollaro t.dato = {ora_gmt, titolo, esci_gmt, previsione ribalta/resta, motivo}.
  Previsione attuale (MIA, incompleta): ora cinese del dato segnata dal software (oreCarta) col verso contrario al trade -> ribalta.
- raccolta_notturna.js: segnali.dato_usa, segnali.ribalta_attivo (true solo con RIBALTA_EA=1 nel workflow: ORA SPENTO); ribalta_live.json
  tiene le previsioni giorno per giorno per contarle dal vivo.
- worker_index.js: righe DATO;CROSS;HHMM;RIBALTA solo se ribalta_attivo. ea/LioEA.mq4 1.32: Giro() chiude i trade di Lio del cross e apre
  il contrario con lo stesso lotto (commento "Giro") fino alle 21. NON COMPILATO, NON INSTALLATO: Worker ed EA nuovi si mettono quando si
  accende il ribaltamento (un passo per messaggio: Worker, poi EA con la procedura VPS di S97/S98, chiave piena).
- Scelte mie da far confermare a Edu: un trade che entrerebbe dopo l'ora del ribaltamento quel giorno non si apre; con piu' dati conta il primo;
  solo cross col dollaro; d'estate il dato delle 12:30 GMT cade nell'ultima mezz'ora dell'ora Wu (11-13): guardare anche l'ora dopo?

## FORME NUOVE DELLE ORE (qmdj_ore.js + FOR_ORE in qmdj.js, tutte -1 = non segue, ACCESE, letture di Edu)
1. autoZFblocca (EURUSD 04/12/2026, Ding Wei; vale anche per GBPUSD 04/12, stessa carta): autoclash sullo ZF forma 'ramo' + lo stelo dell'ora
   si combina con lo stelo dello ZF nel cielo (lo blocca) + nella terra di fronte clasha lo stelo che ha sopra. 22 ore in sei anni.
   QMDJ_ORE_AUTOZFBLOCCA=false spegne.
2. autoZFspazza (USDJPY 04/12/2026, Ding Wei, 45 contro; artefatto 72da8420-6ae4-4f01-ae53-f5dbbd9e41f0). Edu: "Ding su Kan e Wei dentro Rice
   su Li fanno autoclash e lo ZF viene spazzato via perche' molto untimely"; "Quando c'e' una combinazione e un clash allo stesso momento
   l'effetto e' peggiore soprattutto in un palazzo untimely che non ha la forza di 'tenersi stretto' alla combinazione per resistere al
   Clash". In un palazzo untimely la combinazione (regola del 01/12, EURJPY 22/09) NON lega il ramo portato. 101 ore.
   QMDJ_ORE_COMBINA_UNTIMELY=false rimette la regola vecchia.
3. autopenaZF (GBPUSD 01/08/2025, Jia Wu, 116 contro; artefatto b89e5fe3-5653-47da-b180-a197d2989f43). Edu: "Nell'ora Jia Wu Xin scatta
   l'autopenalita' che colpisce il commander". Xin nel cielo dello ZF in Li + ora Jia Wu. 46 ore; sopra 20 pip 11 su 16 contro il trend.
   Edu: "L'autopenalita' e' dottrina quindi scatta sempre se c'e'": ACCESA anche Ren in Xun all'ora Jia Chen (QMDJ_ORE_AUTOPENA_REN=false spegne).
Con queste, sul 04/12 la previsione e' giusta su tutti e 5 (EURUSD, GBPUSD, USDJPY ribalta; AUDUSD, NZDUSD resta).
Misure: qmdj_lavoro/autozf_blocca.js (FLAG=nome, DATO=1, SOGLIA, LISTA), pivot_nfp.js (primi venerdi' del mese; TRADE=trend), ribalta_dato.js.

## PUNTI APERTI (in ordine)
- Continuare coi giri forti al dato sul lavoro non previsti (TRADE=trend node qmdj_lavoro/pivot_nfp.js): EURUSD 2022-01-07, EURUSD e NZDUSD
  2022-02-04, AUDUSD e EURUSD 2026-02-06, USDJPY 2026-03-06, EURUSD 2026-10-02. Leggerli da soli, portare a Edu una carta per volta solo
  se non si chiude. USDCAD e NZDUSD 01/08/2025: la bilancia diceva gia' "non segue" (non portati).
- Nota: molti "giri" contro il trade di Lio sono giorni in cui Lio era contro il trend e la bilancia diceva "segue" (USDCAD 06/12/2024,
  EURUSD 05/06/2026): non sono pivot, e' il conflitto Lio/qimen.
- Quando la previsione regge: accendere RIBALTA_EA=1, Worker, LioEA 1.32 (compilare in MetaEditor).
- Rimisurare la bilancia sui sei anni con le tre forme (solo controllo).
- Mia lettura da validare (S98): ZF untimely depresso dall'autoclash non si rialza con la sua ora compatta.
- Carta EURUSD 04/12: mettere i pip (Ding Wei: 13:00 1.08029 -> 15:00 1.08346, 32 contro; giornata 00-21: circa 18 contro). Esiti NZDUSD e
  GBPUSD 03/12. Misurare le voci S97. Quelli di S97, S96, S95.
