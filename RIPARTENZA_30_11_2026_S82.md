# RIPARTENZA S82 — possibile giro e griglia di partenza; stelo portato, giorno compatto, nascita e fine del trend (chat del 30/11/2026 pomeriggio)

Leggere prima: questo file, poi RIPARTENZA_30_11_2026_S81.md e ESITI_STELO_TRASPORTATO_30_11_2026.md. Avvio come in S76 (clonare storico-trading
e trading con git diretto, token di chiave.txt; Edu ha gia' dato l'ok). La frase per la chat nuova comincia con "Trading". CHIEDERE chiave.txt.
Base dei conti: ORARIO=full1h.json DUMPC=/tmp/dumpc.json node misura_vivo.js 2020-02-20 <oggi> (3 minuti, 5384 carte; full1h.json arriva al
16/10/2026), poi cp /tmp/dumpc.json /tmp/dump.json. Link: /home/claude/qm -> storico-trading/qmdj_lavoro, /root/trading -> /home/claude/trading.
Pagina "Carte OAP" (slug 5ef71a7f-9123-48e2-8d52-fcc0c3cb1b44, versione 1796046502-ff09): read_file con paths ["index.html"] salva la pagina
su disco; carta nuova in cima dopo <main><h1>...</h1>; publish_files con base_version. Per piccole aggiunte edit_version.

## COSA VUOLE EDU PER LA PROSSIMA CHAT (30/11, 15:16) — PRIMO PUNTO
"Voglio che mi porti sul possibile giro e griglia di partenza nella prossima chat."
Le due idee sono sue, nate guardando i trade del 30/11 (5 LONG di Lio contro un trend SHORT, tutti in perdita alle 13:40 GMT):
- GRIGLIA DI PARTENZA: "ad ogni apertura GMT diamo per scontato che tutti i corridori partano da zero avendo tutti le stesse chances, quando
  nella realta' sappiamo gia' che ci sono i piu' favoriti e i meno favoriti; un meccanismo simile alla formula 1: chi vince di piu' le prove
  libere guadagna le prime posizioni alla partenza". E prima: "un trend ribassista cosi' forte non aumenta il punteggio dello ZF verso lo short?"
- POSSIBILE GIRO: "visto che hai individuato un pattern inizio trend lunghi puoi individuare anche quando finiscono e inizia un cambio di
  direzione?" E: "EURUSD ha uno short molto potente che e' iniziato il 20 agosto, giorno clash, e che ancora corre."
DOMANDA RIMASTA SENZA RISPOSTA: i "corridori" per Edu sono il trend e Lio (come li ha contati Claude) o ZF e TY dentro la carta?

## I NUMERI DI OGGI SU QUESTE DUE IDEE (prima del 2024 · dal 2024; tutti spunti, nessuna regola, niente cablato)
1. Forza del trend (qmdj_lavoro/forza_trend.py; pendenza dell'EMA 12 alla vigilia in escursioni giornaliere mediane): il mercato segue
   debole 50,4% · 51,3%, medio 52,7% · 47,0%, forte 49,1% · 48,9%, molto forte 46,3% · 49,6%. Eta' oltre 15 giorni: 49,3% · 44,2%.
   La forza in pip NON fa seguire di piu'. Lio contro un trend forte non va peggio (68,9% · 65,0% contro 65,7% · 65,2%; Lio e' sullo storico
   su cui e' costruito: vale la differenza, non il valore).
2. Griglia di partenza (qmdj_lavoro/griglia_partenza.py; prove libere = ultimi N giorni dello stesso cross, trend rimasto uguale):
   - il trend: seguito 5 volte su 5 -> oggi segue solo 39,0% (59) · 35,6% (45). 4 volte 48,9% · 47,8%; 3 volte 49,0% · 50,1%; 1 volta 51,7% · 52,1%.
     Chi ha vinto tutte le prove parte SFAVORITO (104 carte: lo spunto piu' netto della giornata).
   - tutti i cross: ieri il trend ha vinto su oltre due terzi dei cross -> oggi segue 46,9% · 43,1%.
   - Lio: vinti 5 su 5 sul cross -> 70,6% · 68,6%; 2 su 5 -> 63,2% · 62,7% (qui la griglia va nel verso di Edu, di poco).
3. Nascita del trend (qmdj_lavoro/nascita_trend.js [soglia]; tratti = zig-zag sulle chiusure giornaliere, giro a 4 escursioni mediane; 522 tratti):
   il conto trova da solo EURUSD nato il 20/08/2026, Bing Yin 丙寅 nel mese Bing Shen 丙申 (clash col mese; il giorno ha anche lo stelo
   dell'anno e del mese), lunghezza 15,9 al 16/10, ancora aperto. Lunghezza mediana e quota di tratti lunghi (>=10):
   qualunque 7,5 · 7,5, 28% · 32%; nato in giorno clash col mese 7,9 · 9,0, 28% · 43% (18 · 30 tratti; durata 33 · 40 giorni contro 26 · 25);
   nato col ramo del mese 9,5 · 10,2, 46% · 53% (24 · 15: l'unico che tiene nei due periodi); nato con lo stelo dell'anno 7,3 · 13,6, 31% · 71%.
   Fra i piu' lunghi: USDCAD e EURUSD nati il 24/09/2024, Xin Mao 辛卯 nel mese Gui You 癸酉, clash.
4. Fine del trend, dalla DATA (qmdj_lavoro/fine_trend.js): 17 legami fra il giorno della fine e il giorno di nascita / mese / anno:
   nessuno tiene nei due periodi (il piu' vicino: il mese clasha il ramo della nascita, 11,0% contro 5,0% prima del 2024, sparisce dopo).
5. Fine del trend, dalla CARTA (qmdj_lavoro/fine_trend_carta.js; tratti lunghi >=10): nei primi 3 giorni dopo l'estremo, con l'EMA ancora
   sul vecchio trend, la bilancia dice "non segue" 65,1% · 61,3% (di solito 54,4% · 53,7%) ed e' giusta 61,9% · 62,9% (di solito 51,8% · 52,0%);
   circa 125 carte, giorni scelti sapendo dopo dov'era l'estremo. Negli ultimi 3 giorni PRIMA dell'estremo niente di diverso.
   Lio nei giorni del giro va contro il trend 73,2% · 68,4% (di solito 53%).
PROPOSTE DI CLAUDE DA PORTARE A EDU (non decise):
- segnale "possibile giro" = tratto lungo + bilancia "non segue" + Lio contro il trend, da contare in avanti (il 30/11 su EURUSD c'erano
  tutti e tre e fino alle 13:40 GMT non ha girato);
- griglia = un punto contro "segue" dopo 5 giorni di fila col trend; piu' fiducia a Lio dopo una serie buona sul cross;
- mettere in testa a ogni carta la "nascita del trend" (data e pilastri del giorno in cui il tratto e' partito). Edu non ha ancora risposto.
DA FARE NELLA PROSSIMA CHAT: mettere insieme 2, 3 e 5 (es. dopo 5 giorni di fila col trend, cosa dice la bilancia? i tratti nati in giorno
clash finiscono in modo diverso?), contare il segnale di giro in avanti e senza sapere l'estremo (a quanti giorni dalla nascita, a che lunghezza),
e portare le carte dei giorni del giro UNA ALLA VOLTA (prima: il giorno dopo l'estremo dei tratti piu' lunghi).

## FATTO OGGI (S82)
- Pushati ripartenza S81 e i tre ESITI del mattino. NON ancora riscritti i 5 script del mattino (taisui_generale.js, taisui_forza.js,
  giorni_istituzioni.js, _data, _controllo): solo ora_trasportata.js e' stato riscritto.
- STELO PORTATO: Edu ha CONFERMATO i Sei Emblemi (coppie Wu-Xin, Ji-Ren, Geng-Gui). Cablato in trading/qmdj_ore.js il campo portatoZF (solo
  indicazione). Conto in ESITI_STELO_TRASPORTATO_30_11_2026.md: l'ora grande di quella forma va dove dice la bilancia 14 su 19 (51% le altre).
- CARTA USDCAD 06/07/2021 (in pagina, seconda dall'alto): stessa forma su una carta che segue, Xin Wei 辛未 104 pip con il trend.
  DOMANDA A EDU IN ATTESA: perche' qui lo ZF non cede? (Xin e' stelo dell'anno e del mese col ramo del mese Wu; oppure il clash Wu-Zi cade sul
  TY in Kan, vuoto del giorno.)
- TRADE DEL 30/11 (trend SHORT su tutti; Lio LONG su tutti; alle 13:40 GMT tutti contro): EURUSD forte 35 pip contro, bilancia LONG 1 a 0;
  GBPUSD media 49 contro, bilancia LONG 5 a 1; USDCAD media 9 contro, bilancia LONG 5 a 1 (stessa carta di GBPUSD: ZF in Gen indebolito e
  toccato dai vuoti); AUDUSD forte 41 contro, bilancia 2 a 2 (tace; la cascata diceva SHORT); EURJPY debole 53 contro, bilancia 2 a 2 (tace;
  cascata SHORT). Edu: "Fammi vedere questi trade iniziando da EURUSD". FATTA solo EURUSD. RESTANO GBPUSD, USDCAD, AUDUSD, EURJPY, una
  alla volta, con gli esiti veri della giornata (alle 21 GMT).
- CARTA EURUSD 30/11/2026 (in cima alla pagina): seme 109, Ren Zi 壬子, yin 2, fu yin completo; ZF, TY e HS in Dui, DS Wu 戊 in Kun.
  LETTURA DI EDU: "Il giorno e' Wu Shen, compatto su Kun che genera lo ZF." GIORNO COMPATTO = stelo e ramo del giorno nello stesso palazzo;
  qui quel palazzo genera lo ZF -> segue. La bilancia aveva letto la stessa relazione al contrario ("il giorno genera l'ora -> non segue").
  Conto (qmdj_lavoro/giorno_compatto.js): giorno compatto nel cielo su un palazzo che genera lo ZF, segue 50,0% (56) · 52,5% (40): da solo non sposta.
  IN ATTESA DI EDU: metterlo nella bilancia come voce generale peso 1, e/o togliere "il giorno genera l'ora -> non segue" quando HS e ZF
  stanno nello stesso palazzo? NON cablato (cambia i verdetti che vanno all'EA).

## PUNTI APERTI (oltre a quelli di S81, S80, S79, S78)
- Riscrivere e pushare i 5 script del mattino. Prossime carte dei giorni delle istituzioni: 21/10/2022 h15, 10/11/2022 h13, ...
- Esiti veri dei 5 trade del 30/11 e, nel registro, cosa ha fatto la bilancia.
