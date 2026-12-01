# RIPARTENZA S85 — SUPPORTI E RESISTENZE da cablare (primo punto); fan yin = tavolo ribaltato, "possibile giro", tetto a 3 sui pip, Commander contro solo nel DsHs (chat del 01/12/2026, tarda mattina)

Leggere prima: questo file, poi RIPARTENZA_01_12_2026_S84.md e RIPARTENZA_01_12_2026_S83.md (punti in attesa ancora validi). Avvio come in
S84: clonare storico-trading e trading con git diretto (mai add_repo), token di chiave.txt (Edu ha gia' dato l'ok; CHIEDERE chiave.txt se non
c'e'). Link: /home/claude/qm -> storico-trading/qmdj_lavoro, /root/trading -> /home/claude/trading. Base dei conti: dalla cartella
storico-trading, NODE_PATH=node_modules ORARIO=full1h.json DUMPC=/tmp/dumpc.json node misura_vivo.js 2020-02-20 <oggi> (3 minuti; il
01/12: Leggo io 4.801 trade, 66%, +91.073 pip), poi cp /tmp/dumpc.json /tmp/dump.json. Un comando alla volta. La frase per la chat nuova
comincia con "Trading".
Pagina "Carte OAP": slug 5ef71a7f-9123-48e2-8d52-fcc0c3cb1b44, versione 1796122518-65d4 (read_file con paths ["index.html"], carta nuova
in cima dopo <main><h1>...</h1>, publish_files con base_version; piccole aggiunte con edit_version).

## PRIMO PUNTO DELLA CHAT NUOVA (Edu, 01/12 ore 12:05: "Benissimo, sviluppiamo supporti e resistenze nella nuova chat")
Parole di Edu: "Dobbiamo inserire anche strumento dei trader professionisti. Il piu' semplice sono Supporto e Resistenza che puoi farli
calcolare dal software. Per esempio oggi EURUSD ha cozzato contro un forte supporto? Ti ricordo che supporti e resistenze si calcolano sul
prezzo: se in passato l'indice ha rimbalzato verso l'alto quando ha toccato quel prezzo significa che il pavimento e' forte e occorrera' che
l'indice accumuli forza maggiore per romperlo e proseguire la discesa verso il basso. Stessa cosa al contrario per un trend rialzista quando
incontra una resistenza."
Fatto in S85: solo lo script di prova qmdj_lavoro/supporti.js CROSS AAAA-MM-GG [N] (punti di svolta = minimo/massimo di un giorno che e' il
piu' basso/alto degli N=5 giorni prima e dopo; elenca i livelli entro 3 escursioni giornaliere dal prezzo). ATTENZIONE: il raggruppamento in
"fasce" dello script e' sbagliato (incatena i livelli e fa fasce larghissime): va rifatto con una fascia a larghezza fissa.
Risposta data a Edu su EURUSD 01/12 (apertura 1,08836): fascia di supporto 1,0865-1,0895, discreta non fortissima: quattro massimi del 2024
(22/02 1,0872; 09/04 1,0881; 02/02 1,0891; 16/05 1,0894), il minimo del 23/11 a 1,0882 (rimbalzo fino a 1,0957 in tre giorni), il minimo del
30/11 a 1,0864 con chiusura di nuovo a 1,0884. Sotto: 1,0833-1,0835 (07/03/2022 e 30/06/2023), poi la zona larga di 1,075.
LIMITE DETTO A EDU: EURUSD gira da anni fra 1,05 e 1,12, quasi ogni prezzo ha un vecchio punto di svolta vicino (dal 2024 e' passato in
quella fascia 77 giorni su 916): serve una misura della FORZA del livello (quanti rimbalzi, quanto grandi, quanto recenti).
PIANO PROPOSTO A EDU (lui: "Benissimo"): 1) per ogni trade il software calcola il supporto piu' vicino sotto e la resistenza piu' vicina
sopra, con distanza in pip e forza; 2) lo scrive sulla carta e nel registro accanto al tratto (qmdj_registro.js, come pip e tratto); 3) voce
della bilancia: trend SHORT con supporto forte entro una giornata di cammino -> "non segue" (e LONG sotto una resistenza); il peso si decide
coi conti sui sei anni. Ricordare il richiamo di Edu del 30/11: la chat deve finire con qualcosa di cambiato nel software.

## CABLATO IN S85 (tutto pushato; vale dalla raccolta della notte fra 01 e 02/12)
Commit: trading 569f5fd, ce0d686, 42f40c7, 7423910; storico-trading a81960c, 0c02af4, 3da9d51, e444ac2 (qmdj.js uguale nei due repo).
1. TETTO A 3 PUNTI sulla voce "pip macinati" della bilancia (Edu: "Ok tetto a tre punti"; QMDJ_BIL_PIP_TETTO). Punto aperto di S84 chiuso.
2. "COMMANDER OPPOSTO AL VINCITORE" SOLO NEL DsHs (Edu: "Si"). La regola (Edu 24/10, USDJPY 01/05/2024: "il Commander e' pure contro
   (opposto a Dui)") era stata allargata da Claude allo ZFTY; li' il Commander e' lo ZF stesso, con ZF e TY opposti ribaltava sempre a
   favore dello ZF. QMDJ_CMD_OPP_ZFTY=true la riaccende. Non misurato l'effetto sui sei anni. Detto a Edu: su EURUSD 01/12 il DsHs ribalta
   ancora col Commander nello stesso palazzo del DS (nemmeno li' e' proprio un terzo): lui non ha commentato.
3. FAN YIN = TAVOLO RIBALTATO, I PIP FUORI DAI CONTI (Edu: "Fan Yin per definizione e' come ribaltare il tavolo da gioco quindi i pip
   macinati sono momentaneamente fuori dai conti"). Nella carta fan yin (totale, o di stelle e steli non superato da un ponte) la voce dei
   pip si scrive con peso 0. QMDJ_BIL_PIP_FANYIN=true la fa pesare. Scelte di Claude dette a Edu e non contestate: vale per tutti e due i
   tipi di fan yin; se un ponte ha superato il fan yin i pip tornano a contare.
4. VOCE "POSSIBILE GIRO", 3 punti per "non segue" (Edu: "Certo, non segue, non parita'. Con fan yin non c'e' mai parita' sopratutto quando
   chi gioca contro il trend ha indicatori forti (View di per se' rappresenta l'INDICE) su palazzo vibrante"; prima: "Le carte fan yin sono
   le migliori candidate per segnalare un trend reversal"; "Fan Yin e' solo una parte, qui il TY e' anche con un palazzo vibrante con View
   che clasha lo ZF. Per favore ricordati di guardare anche il resto non una cosa singola"). Scatta con le tre cose insieme: carta fan yin +
   porta View nel palazzo del TY, di fronte allo ZF + palazzo del TY vibrante. QMDJ_BIL_GIRO=false spegne. Letture di Claude dette a Edu,
   senza risposta: "vibrante" = il palazzo ha l'elemento del mese o e' generato dal mese; il peso 3; servono tutte e tre.
5. NEL FAN YIN NIENTE PARITA': a conti pari la carta fan yin dice "non segue" (voce da 1 punto; QMDJ_BIL_FY_PARI=false spegne).

## LA CARTA DI STUDIO: EURUSD 01/12/2026 (in cima alla pagina "Carte OAP", con la lettura di Edu)
Seme 108, Yi Hai 乙亥, yin 5; giorno Ji You 己酉, mese Ji Hai 己亥, anno Bing Wu 丙午. Trend SHORT, il mercato in mattinata NON seguiva; Lio
fermo; il qimen di notte aveva scritto SHORT 5 a 2 ed era entrato; Edu ha chiuso a mano ("la spinta contro il trend di oggi sembra forte").
ZF e DS Ji 己 in Qian (Assistant, Rest, sopra Yi 乙; ramo del mese e dell'ora in Qian); TY e HS Yi 乙 in Xun (Heart, View, sopra Ji 己);
Birth in Kan (ponte); fan yin di stelle e steli; vuoti del giorno Yin Mao 寅卯, dell'ora Shen You 申酉.
Con le regole nuove: "non segue" 6 a 3 (LONG). USDCHF 01/12 ha la stessa carta (seme 84, trend LONG): ora "non segue" 6 a 3 = SHORT, con Lio.
DA FARE: aggiungere i pip e le ore della giornata (stelo e ramo dell'ora per ogni movimento grande) dopo la chiusura delle 21 GMT;
verificare gli esiti del 01/12 (USDCHF SHORT, AUDUSD SHORT, EURJPY LONG, GBPUSD SHORT, USDJPY SHORT di Lio; EURUSD e NZDUSD SHORT del qimen).

## CONTI FATTI IN S85 (prima del 2024 · dal 2024)
- qmdj_lavoro/fanyin_giro.js: fan yin di stelle e steli da solo: il mercato segue 46% (231) · 44% (257), senza fan yin 50%; vicino al giro
  del tratto (dall'estremo-2 all'estremo+3) 15% · 19% contro 18% · 16%: da solo non segna il giro. Fan yin totale: 105 carte, niente di netto.
  Fan yin + View col TY di fronte allo ZF: segue 47% (36) · 34% (29); col tratto carico 47% (19) · 29% (21); vicino al giro 19% · 28%.
  Le tre insieme (anche TY vibrante): 18 carte, segue 44% · 44%; dal 2024 col tratto carico 4 su 8 vicino al giro. Poche carte.
- MONTH BREAK, CORREZIONE DETTA A EDU. Edu ha posto due questioni: "1) il trend che inizia con il month break (giorno che clasha il mese)
  2) cosa invece fa fermare il trend e avviare un nuovo corso?". I numeri di S82 (nascita_trend.js) usano l'ultima barra del giorno; il
  contatore usa le chiusure delle 21. Con le 21 lo short di EURUSD nasce il 21/08/2026 Ding Mao 丁卯 (non il 20/08 Bing Yin 丙寅, month
  break: massimo piatto, 9 pip fra i due giorni) e il vantaggio dei tratti nati in month break sparisce (lunghi: 43% (7) · 30% (27) contro
  26% · 34%). Regge con tutte e due le chiusure solo "nato nel giorno col ramo del mese": lunghi 46% · 53% e 56% · 50%. La traccia del
  month break dipende da come si sceglie il giorno di nascita: non solida.

## PUNTI APERTI
- LASCIATO A META' (Edu aveva detto "Si", poi ha interrotto per la carta di EURUSD): scrivere sulla riga del tratto il giorno di nascita coi
  pilastri e se era month break / giorno col ramo del mese (funzione nascita() in qmdj_registro.js). Il file e' stato RIPRISTINATO, niente
  e' rimasto nel software. Prima di rifarlo decidere con Edu quale giorno di nascita vale (chiusura delle 21 o ultima barra), visto sopra.
  ATTENZIONE TECNICA: in qmdj_registro.js la riga "// Registro del sistema unito" sta PRIMA di "function tratto": non usarla come fine del
  taglio in una sostituzione.
- Fine del trend: proposta di portare a Edu, una alla volta, le carte del giorno del giro dei tratti lunghi (prima USDCAD nato il 24/09/2024,
  112 giorni) e le carte fan yin cadute sull'estremo di un tratto lungo. Edu non ha risposto.
- Fan yin di stelle e steli da solo a 2 punti invece di 1 (proposta di Claude, 55 su 100 "non segue"): Edu non ha risposto.
- CONTROLLI DEL 02/12 (da S84): la raccolta ha girato? il log ha "orario veloce: N cross aggiornati"? pip.fino = 2026-12-01? segnali.json ha
  trade con origine "qimen-forza"? l'app mostra il riquadro "TREND MOLTO FORTE"? l'EA ha preso il verso del qimen a 0,01? In piu': le voci
  nuove di S85 (possibile giro, pip fuori dai conti nel fan yin, tetto a 3) compaiono nelle righe del registro?
- Proposta di Claude senza risposta (S84): Lio contro il trend sotto la soglia entra sempre a lotto minimo e senza seconda entrata.
- Contare in avanti dal registro: campo decide (qimen o Lio), campo tratto (EMA o tratto in disaccordo), voce "possibile giro".
- Valuta forte contata solo sui trade di Lio del giorno (S84): se Edu la vuole su tutti i cross va detto e cablato.
- Voce "fila" (5 su 5 col trend -> non segue): ne' approvata ne' bocciata.
- Carte del 30/11 da portare nella pagina "Carte OAP", una alla volta: GBPUSD (unica perdita che la regola di S84 non gira), USDCAD, AUDUSD, EURJPY.
- Tutti i punti aperti di S84, S83, S82, S81, S80.
