# RIPARTENZA S83 — contatore dei pip macinati ACCESO, griglia del trend, cascata, qimen e Lio (chat del 30/11 pomeriggio - 01/12/2026 mattina)

Leggere prima: questo file, poi RIPARTENZA_30_11_2026_S82.md (carte e punti in attesa, tutti ancora validi). Avvio come in S76 (clonare
storico-trading e trading con git diretto, token di chiave.txt; Edu ha gia' dato l'ok). La frase per la chat nuova comincia con "Trading".
CHIEDERE chiave.txt. Base dei conti: ORARIO=full1h.json DUMPC=/tmp/dumpc.json node misura_vivo.js 2020-02-20 <oggi> (3 minuti, 5384 carte),
poi cp /tmp/dumpc.json /tmp/dump.json. Link: /home/claude/qm -> storico-trading/qmdj_lavoro, /root/trading -> /home/claude/trading.

## RICHIAMO DI EDU (30/11, 15:29) — VALE PER SEMPRE
"Continuando solo con le osservazioni non andiamo mai da nessuna parte, le osservazioni si sommano ad altre osservazioni e poi non si fa
nulla, occorrono delle modifiche concrete al software." Ogni chat deve finire con qualcosa di cambiato nel software, non con soli conti.

## CABLATO IN S83 (repo trading e copia in storico-trading: qmdj.js; storico-trading: qmdj_registro.js)
1. CONTATORE DEI PIP MACINATI — idea di Edu, ACCESO da lui il 30/11 ore 20:00. Parole sue: "lo ZF che e' l'indicatore del trend si deve
   rafforzare con l'incremento dei pip 'macinati' sul suo percorso. Durante un periodo relativamente calmo azzeriamo il contatore. Ad ogni
   guadagno o perdita mettiamo i due valori, esempio +30/-90. Facciamo contare i pip come una forza energetica che si aggiunge alla forza
   stagionale del palazzo dove sta lo ZF." Poi: "Gli incrementi possono essere pochi ogni singola volta ma si sommano se il trend e'
   insistente... se lo Short o il Long e' forte si fermera' solo dove incontra un forte supporto o una forte resistenza." E all'accensione:
   "Accendi ma il contatore deve contare i pip macinati non il singolo trade come 1."
   - qmdj_registro.js contatorePip(): pip saliti / pip scesi (chiusura 21 su chiusura 21, da orario_live.json) dall'ultimo periodo calmo.
     NUMERI DI CLAUDE (Edu non li ha fissati, li ha sentiti e non li ha cambiati): periodo calmo = chiusura a meno di 1,5 escursioni
     giornaliere mediane (40 giorni) dalla chiusura di 10 giorni prima -> azzera. forza = (pip col trend - pip contro) in escursioni.
     Il registro scrive per ogni trade e ogni fermo il campo pip {su, giu, dal, forza, testo} e passa alla carta c.pipZF, c.pipTesto.
   - qmdj.js bilancia(): voce "pip macinati" per "segue" se c.pipZF >= 2 (QMDJ_BIL_PIP_MIN), peso = forza/2 arrotondato in giu', minimo 1
     (QMDJ_BIL_PIP_PASSO). QMDJ_BIL_PIP=false la spegne.
   - AVVISO DATO A EDU PRIMA DELL'ACCENSIONE: nei sei anni piu' pip col trend = il mercato segue MENO (forza 6-12: 47,2% · 41,1%; dopo 5 e
     10 giorni il prezzo e' piu' spesso tornato indietro); dal 17/10 al 27/11/2026 invece segue 67% (60 giorni) e 64% (28) contro 45% a
     contatore fermo. Supporto/resistenza (minimo o massimo di 6 e 12 mesi): nessuna differenza utile. Edu ha deciso di accendere.
   - 30/11: il contatore avrebbe letto bene tutti e 5 i cross (carico su EURUSD, GBPUSD, AUDUSD dove ha seguito; fermo su USDCAD, l'unico
     che non ha seguito). 01/12: primi trade col contatore: qimen SHORT su EURUSD e NZDUSD (Lio fermo). DA VERIFICARE GLI ESITI.
2. GRIGLIA DI PARTENZA DEL TREND — costruzione di Claude dal conto, peso 2 di Claude: dopo 5 giorni di borsa su 5 col trend (trend uguale)
   un voto per "non segue" (qmdj_registro.js filaTrend(), campo fila; c.filaTrend; QMDJ_BIL_FILA=false la spegne). Giorni veri consecutivi:
   segue 43,9% (198) · 37,9% (124). MA nei 27 casi dal 17/10 al 27/11 ha seguito 20 volte. TACE quando il contatore dei pip e' carico
   (scommetteva contro la voce di Edu). Edu non l'ha ne' approvata ne' bocciata: CHIEDERGLI se tenerla.
3. NON cablati: griglia ZF/TY (prove libere = verdetti della bilancia degli ultimi 5 giorni: concorde 52,8% · 55,8%, contraria 48,8% · 51,3%;
   sommare i punti non migliora); "CASCATA" (ieri estremo di 20 giorni + 7 candele su 10 col trend: il giorno dopo segue 47% · 47%).

## RISPOSTE DATE A EDU, DA NON RIFARE
- "Non sarebbe il caso di usare un'EMA basata sui pip?" No: la media a 12 giorni di (pip su - pip giu) da' la stessa direzione dell'EMA a 12
  giorni nel 100% dei casi; il contatore aggiunge la quantita', non la direzione. Proposta rimasta senza risposta: scrivere "trend senza
  forza" nella carta dove il contatore e' azzerato.
- "Non abbiamo gia' integrato il qimen nel Lio?" Si', ma il qimen decide solo il lotto (0,02 se Lio forte e qimen d'accordo), trada dove
  Lio e' fermo, ed e' mostrato. Conto (qimen_contro_lio.js): fermare Lio quando il qimen e' contro NON conviene: Lio col qimen contro vince
  66,0% (946) · 63,6% (934) e porta circa 19.800 · 14.900 pip; col qimen d'accordo 69,3% · 65,5%. Dal vivo dal 24/11: contro 2 vinti su 3,
  accordo 3 su 7, muto 1 su 3 (troppo pochi).
- Lio dopo 5 su 5 col trend: contro il trend 84% · 77% (31 · 22), col trend 64% · 53%. Proposta di lotto rimasta senza risposta.

## TRADE DEL 30/11 (esiti EA, 01:00-21:00 GMT; trend SHORT su tutti, Lio LONG su tutti)
EURUSD forte 0,02: 41,7 pip persi (-7,66 EUR) · GBPUSD media: 49,5 persi · AUDUSD forte: 33,2 persi · EURJPY debole: 58,9 persi ·
USDCAD media: 29,0 guadagnati. Totale 154 pip persi, -16,79 EUR. Le carte di GBPUSD, USDCAD, AUDUSD, EURJPY restano DA PORTARE una alla
volta nella pagina "Carte OAP" (EURUSD gia' in cima alla pagina).
SEGNALI DEL 01/12: USDCHF SHORT (Lio forte, qimen contro, 0,01), AUDUSD SHORT (Lio media, accordo), EURJPY LONG (Lio forte, qimen contro,
0,01), EURUSD SHORT e NZDUSD SHORT (qimen, Lio fermo).

## SCRIPT NUOVI (qmdj_lavoro)
griglia_zfty.js, griglia_prova.js, griglia_giorni_veri.js, cascata.js, contatore_pip.js, supporto.js, qimen_contro_lio.js.
ATTENZIONE: griglia_partenza.py (S82) usava le ultime 5 CARTE della base, non 5 giorni di fila: vale griglia_giorni_veri.js.

## PUNTI APERTI (oltre a S82, S81, S80)
- Contare in avanti dal registro (campi pip e fila): la voce dei pip dal vivo, giorno per giorno. Scala del peso e soglia del periodo calmo
  da far confermare a Edu. Tenere o togliere la voce "fila".
- Il "possibile giro" (primo punto di S82) NON e' stato toccato in questa chat: segnale tratto lungo + bilancia "non segue" + Lio contro.
  Col contatore: il giro potrebbe essere il momento in cui il contatore si azzera o cambia segno (idea di Claude, da provare).
- Edu vorrebbe che il contatore pesasse anche su Lio? Non l'ha detto; il conto dice che fermare Lio col qimen contro non conviene.
