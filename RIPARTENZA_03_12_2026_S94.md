# RIPARTENZA S94 — ORE COME MOMENTO D'INGRESSO, PORTA DEATH, ORA DEL SEME (chat del 03/12/2026, mattina)

Frase per la chat nuova: "Trading - leggi ripartenza S94."

PRIMA COSA, SENZA CHIEDERE: add_repo di edufengshui/storico-trading e edufengshui/trading (accesso push; se rifiutato riprovare: in S94 e'
passato al secondo tentativo), clonarli, link /home/claude/qm -> storico-trading/qmdj_lavoro, base dei conti misura_vivo.js (vedi S90).
Leggere prima: questo file, poi S93, S92, S90 (formato delle carte: UNA CARTA = UN ARTEFATTO).

## REGOLA DI EDU (03/12/2026), DA RISPETTARE SEMPRE
"Non esiste nella vita un unico fattore che decide il risultato ma una combinazione di fattori che lo fanno." Una lettura nuova di Edu
("influente", "influisce") entra come VOCE della bilancia, sommata alle altre. NON si misura da sola accesa/spenta, NON si riferisce a Edu
"da sola sta al 50%" o "toglie pip", NON si propone di toglierla. Si guarda come lavora INSIEME alle altre voci, carta per carta.

## FATTO IN S94
- 03/12: prime entrate dell'EA 1.30 (10 posizioni: 6 di Lio/qimen alle 01 GMT, 1 seconda entrata GBPUSD, 3 "Ore" Ji Chou). Le ore funzionano.
  Su EURJPY e NZDUSD buy delle ore contro il sell di Lio/qimen: Edu ha chiuso a mano i doppioni in perdita.
- drenaZFauto FUORI dagli ingressi delle ore (FUORI_INGRESSO in qmdj.js; QMDJ_ORE_INGRESSO_DRENAAUTO=true la rimette). In bilancia resta.
- segnali.json del 03/12: "ore" svuotato a mano (niente trade separati delle ore oggi).
- REGOLA DI EDU SULL'EA (03/12, DA FARE): "se Lio o il qimen approvano un trade allora si deve aprire nell'ora indicata. Se non c'e' nessuna
  indicazione allora si apre normalmente alle 1:00 am GMT". Le ore NON sono trade a se': scelgono QUANDO entra il trade del giorno.
  Piu' ore con lo stesso verso: si entra nella PRIMA. SENZA RISPOSTA: se l'ora segnata ha verso OPPOSTO al trade di Lio (Edu: "col qimen non
  puo' presentarsi", ma NZDUSD 03/12 lo mostra) -> entrare alle 01 o non aprire? Casi mostrati: EURJPY 18/09/2026 (ora contraria giusta, Lio
  -100) e EURJPY 14/10/2026 (ora contraria sbagliata, Lio +74). FINCHE' NON RISPONDE: la raccolta notturna NON deve mandare ore all'EA
  -> FATTO: raccolta_notturna.js non manda piu ore all EA (ORE_EA=1 le rimanda). Resta da
  cablare la regola (raccolta: campo ora_gmt d'ingresso nel trade; EA: entrata a quell'ora -> serve
  LioEA 1.31 da ricaricare sul VPS).
- NZDUSD 03/12/2026 (seme 54, Gui Si, yin 5; artefatto d844d601-88a4-4bcf-824f-b475ca939883, carte_ore/NZDUSD_2026-12-03.html). LETTURA DI EDU:
  "Sarebbe dovuto essere non segue partendo proprio dall'ora Ji Chou perche' l'autoclash di Kun fa da ponte con il TY ma il problema e' la
  porta Death che blocca". CABLATO in qmdj_ore.js: deathBlocca (palazzo ponte o che lo ZF genera con la porta Death: attivaPonteTY, drenaZF,
  drenaZFgiorno, drenaZFauto non agiscono; QMDJ_ORE_DEATH_BLOCCA=false spegne). Bilancia: 9.304 · 3.791 pip (prima 9.228 · 3.864).
- ORA DEL SEME (Edu: "il seme che calcoliamo coincide con un'ora di quel giorno... in EURJPY 14/10/2026 il seme e' Bing Shen e in Kun c'e'
  proprio Bing con Shen. Questo spiegherebbe perche' segue il trend anche quando lo ZF genera il TY"; poi: "se il seme e' compatto in un
  palazzo, questo puo' essere influente nell'interpretazione (dipende da cosa fa questo palazzo nella carta), lo stesso in senso negativo se
  fa autoclash"). CABLATO in qmdj.js, ACCESO (Edu: "Ok procedi"): voce di bilancia "ora del seme", peso 1: compatta nello ZF segue, nel TY
  non segue, autoclash dello ZF non segue, del TY segue; tace con ZF e TY nello stesso palazzo. QMDJ_BIL_SEME=false spegne;
  QMDJ_BIL_SEME_SOLO='ruoli'/'tutte' prove mie (spente). Bilancia sei anni sopra 10 pip: senza 9.304 · 3.791; con 8.127 · 4.759.
  LA MIA TRADUZIONE E' INCOMPLETA: forma per forma (qmdj_lavoro/seme_voce.js) tutte intorno al 50%. Nota: lo stelo del seme sta sempre nel
  di pan dello ZF (lo ZF vola sullo stelo dell'ora), quindi "compatta nello ZF" = il ramo del seme e' un ramo del palazzo dello ZF.
  Carte lette senza chiuderle: USDJPY 18/02/2026 (seme Wu Shen in Kun con lo ZF sopra Xin, mese Yin, 169 contro; la bilancia era gia' giusta
  3 a 2), GBPUSD 09/03/2026, EURJPY 25/09/2026 (autoclash TY "portato", 145 contro).
  RISPOSTA DI EDU (03/12): "L'autoclash eccita un palazzo timely ma deprime uno untimely". CABLATO, ACCESO: autoclash del seme sullo ZF
  timely segue, untimely non segue; sul TY il contrario (timely = elemento del mese o generato dal mese, tutto il resto untimely: correzione di Edu). QMDJ_BIL_SEME_AUTO='negativo'
  rimette la prima versione; QMDJ_BIL_SEME_TIMELY='stretto' prova mia spenta. Bilancia: 8.696 · 2.823 pip (versione 'negativo' 8.127 · 4.759;
  senza la voce 9.304 · 3.791). Dal 2024 costa: leggere le carte dal 2024 dove l'autoclash del seme sbaglia (anche il lato 'portato').

## GBPUSD 03/12/2026 (seme 130, Ding You, fan yin totale; artefatto 3db67f5a-fc38-4b98-9898-5c164d6604b7) — LETTURA DI EDU
"ZF e TY sono paralleli, in tal caso si doveva prendere DsHs ma non sarebbe cambiato niente, sono paralleli anch'essi. Allora si doveva
vedere la stagione. Gen e' piu' forte in inverno di Kun: +1 per Gen. Poi i pip macinati: molto di piu' a favore del trend = +1 ancora."
-> la carta diceva SEGUE (SHORT); Lio LONG forte andava fermato. Il software pareggiava 4 a 4 per il fan yin totale (peso 3, scelto da me).
Edu: "il fan yin significa piu' che altro che l'indice balla molto... credevo che tu l'avessi tolto dal punteggio". FATTO: il fan yin (totale
e di stelle e steli) NON vota piu' nella bilancia, resta come avviso a peso 0 (QMDJ_BIL_FANYIN_VOTA=true rimette i pesi). GBPUSD 03/12 ora
SHORT 4 a 1. Da vedere stasera: esito della giornata e dell'ora Jia Wu 11-13 GMT (bloccaZF doppio, non segue).

## REGOLA DELL'EA APPROVATA DA EDU (03/12/2026, "Ok") — DA SCRIVERE PER PRIMA COSA NELLA CHAT NUOVA
1. Il trade del giorno (Lio o qimen) entra nella PRIMA ora segnata dalla carta con lo STESSO verso; senza ore segnate entra alle 01:00 GMT.
2. Ora segnata di verso OPPOSTO al trade: si entra lo stesso alle 01:00 GMT se lo ZF e' SOSTENUTO; NON si apre se lo ZF e' SCOPERTO.
   Sostenuto (EURJPY 14/10/2026, 74 con): seme compatto nel palazzo dello ZF e palazzo dello ZF timely. Scoperto (EURJPY 18/09/2026, 100
   contro): seme non con lo ZF (stelo nel cielo del TY) e palazzo dello ZF untimely. Lettura di Claude su due carte, approvata da Edu.
   Casi misti (uno solo dei due): NON DETTO da Edu -> leggere le carte e decidere con la combinazione dei fattori, non con un conto.
3. Da fare: raccolta_notturna.js scrive nel trade l'ora d'ingresso (o lo salta, con motivo); worker_index.js la passa; LioEA 1.31 entra a
   quell'ora (Edu deve incollare il Worker e ricaricare l'EA sul VPS). Le ore NON sono piu' trade a se' (ORE_EA resta spento).
Due tipi di fattori (Edu, esempio della Formula 1): quelli che SPINGONO (si sommano: seme, ponte, timely) e il BULLONE (un blocco che
annulla tutto: porta Death sul ponte, doppia combinazione che blocca lo ZF). "Blocca/impedisce/non puo'" = bullone; "influisce" = spinta.

## PUNTI APERTI
- LioEA 1.31 con la regola approvata (sopra).
- Completare la voce "ora del seme" leggendo le carte (ruolo del palazzo: ponte, palazzo che lo ZF genera, View...).
- Yi Wei 13-15 GMT di NZDUSD 03/12 (autoclash in Gen, porta Birth): vedere cosa ha fatto il cross.
- /stato-ea risponde sempre {"visto":false}: avviso "EA fermo" da guardare.
- Contare dal vivo i trade delle ore e mostrarli nell'app.
- EURJPY 14/10/2026: verso dell'ora Jia Wu (in parte risposto da Edu col seme compatto; GBPUSD stessa carta, seme Ji Hai, non segue).
- Tutti quelli di S93, S92, S91, S90.
