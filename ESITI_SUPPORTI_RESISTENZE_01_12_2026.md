# ESITI — SUPPORTI E RESISTENZE SUL PREZZO (S86, 01/12/2026)

Richiesta di Edu (01/12/2026): "Dobbiamo inserire anche strumento dei trader professionisti. Il piu' semplice sono Supporto e Resistenza che
puoi farli calcolare dal software... se in passato l'indice ha rimbalzato verso l'alto quando ha toccato quel prezzo significa che il
pavimento e' forte e occorrera' che l'indice accumuli forza maggiore per romperlo". E il 30/11: "se lo Short o il Long e' forte si fermera'
solo dove incontra un forte supporto o una forte resistenza".

## Come li calcola il software (supporti_resistenze.js; le misure sono scelte di Claude)
- giorni lun-ven, massimo e minimo del giorno dalle barre orarie (full1h.json + orario_live.json), solo giorni PRIMA della carta;
- "giornata di cammino" = escursione giornaliera mediana degli ultimi 40 giorni;
- punto di svolta = minimo (massimo) di un giorno che e' il piu' basso (alto) dei 5 giorni prima e dei 5 dopo;
- forza del punto = quanto e' rimbalzato nei 5 giorni dopo, in giornate (tetto 4), dimezzata ogni 250 giorni di eta';
- livello = fascia a LARGHEZZA FISSA di mezza giornata; forza del livello = somma delle forze dei punti dentro. Vecchi massimi valgono anche
  da supporto e vecchi minimi da resistenza;
- per ogni carta: supporto sotto e resistenza sopra piu' forti entro una giornata dal prezzo delle 00:00, distanza in pip e forza.
Comando: node supporti_resistenze.js EURUSD 2026-12-01

## Conti sui sei anni (prima del 2024 · dal 2024)
Base: misura_vivo.js su full1h.json (Leggo io 4.801 trade, 66%, +91.073 pip).
1. IL MERCATO SEGUE IL TREND? (qmdj_lavoro/sr_conto.js, 5.115 carte) — tutte: 49,9% · 49,1%.
   Nessun livello davanti al trend entro una giornata: 49,1% (753) · 49,7% (330).
   Livello davanti forza 2-3: 51,1% (403) · 46,4% (362); forza 3-5: 49,1% (638) · 49,5% (535); forza oltre 5: 53,1% (356) · 52,2% (822).
   Col livello forte davanti il mercato NON segue di meno; semmai un po' di piu'.
2. LIO CHE ENTRA VERSO UN LIVELLO (qmdj_lavoro/sr_uscita.js, 4.556 trade) — vince come sempre: forza oltre 5: 66,6% · 65,5% (tutti 66,7% · 64,2%).
   USCIRE AL LIVELLO invece che alle 21: +29.963 · +20.647 pip contro +46.095 · +38.727 tenendo fino alle 21. Dimezza il guadagno.
3. IL TRATTO GIRA AL LIVELLO? (qmdj_lavoro/sr_giro.js, 14.674 giorni-cross) — giorni vicini al giro (estremo-2..estremo+3): tutti 16,0% · 15,1%;
   nessun livello davanti 18,1% · 18,8%; livello davanti forza oltre 5: 14,2% · 12,5%. Col tratto carico (forza >= 6): 19,1% · 20,2% senza
   livello, 19,0% · 15,1% con forza oltre 5. I tratti non girano di piu' davanti ai livelli forti.
4. SECONDA DEFINIZIONE, solo i grandi punti di svolta (estremi dei tratti passati; qmdj_lavoro/sr_giro_tratti.js): con un vecchio estremo
   davanti entro una giornata il giro e' 16,8% · 14,0% (senza: 15,8% · 16,4%) e il mercato va col tratto 48,6% · 50,2%. Niente nemmeno qui.

## Lettura di Claude
Su questi nove cross, che girano da anni dentro le stesse fasce, quasi ogni prezzo ha vecchi punti di svolta vicini: la "forza" calcolata
cosi' misura soprattutto quanto la zona e' affollata, e le zone affollate il prezzo le attraversa. Sull'orizzonte di una giornata (entrata
00:00, uscita 21:00) il livello non ferma il trend. Non e' provato che i livelli non esistano: e' provato che QUESTE due misure non li
catturano. Strade non provate: livelli sul grafico settimanale, numeri tondi, livelli toccati piu' volte dentro lo stesso tratto.

## Cosa e' entrato nel software
- supporti_resistenze.js (storico-trading): il calcolo.
- qmdj_registro.js: campo "sr" su ogni riga del registro (trade di Lio e fermi), accanto a pip e tratto: prezzo, giornata, supporto,
  resistenza, ostacolo (quello che il trend ha davanti).
- qmdj.js (uguale nei due repo): voce della bilancia "supporti e resistenze", SCRITTA SENZA VOTO. QMDJ_BIL_SR_PESO (0) le da' il voto
  "non segue" quando l'ostacolo ha forza >= QMDJ_BIL_SR_FORZA (3). Verificato: i verdetti della bilancia non cambiano (5 giorni, 25/11-01/12).
- tolto qmdj_lavoro/supporti.js (la prova di S85 con le fasce incatenate).

## AGGIUNTA DELLE 12:25 — fan yin + livello davanti (qmdj_lavoro/sr_fanyin.js)
Edu: "Se un supporto anche non solidissimo coincide con una carta Fan Yin come l'abbiamo vista prima, un pivot e' quasi certo".
Segue il trend: fan yin da solo 47% (272) · 45% (300); fan yin + livello davanti entro una giornata (ogni forza) 49% (192) · 45% (264);
fan yin + livello debole (forza < 2) 33% (36) · 42% (67); fan yin + livello forte (>= 2) 53% (156) · 46% (197). Non e' quasi certo.

## AGGIUNTA DELLE 12:40 — LIVELLI SUI CORPI DELLE CANDELE MENSILI
Edu, col grafico mensile di EURUSD: "Vedo supporti forti qui fra gennaio e febbraio 2020". Nei dati: feb 2020 minimo 1,0783 chiusura 1,1027;
mar 2020 minimo 1,0652 chiusura 1,1031; apr 2020 minimo 1,0738 chiusura 1,0951; mag 2020 apertura 1,0945. Le ombre bucano, i corpi tengono
fra 1,09 e 1,10: il calcolo sui minimi giornalieri metteva il supporto a 1,0777 e quel pavimento non lo vedeva.
Nuovo calcolo (supporti_resistenze.js, livelliMese): fascia larga una giornata attorno a ogni chiusura di mese, forza = chiusure di mese
dentro la fascia (meta' ogni 36 mesi). EURUSD 01/12/2026: il prezzo (1,08836) e' DENTRO la fascia 1,0832-1,0890, forza 3,9, sette chiusure
di mese (fra cui nov 2023 1,0887, ott 2024 1,0883, nov 2026 1,0884). LIMITE: lo storico parte da febbraio 2020, il 2019 del grafico di Edu
non c'e' (il Worker da' solo barre orarie).
Conto dal 2021 (qmdj_lavoro/sr_mese_conto.js; 2021-2023 · dal 2024), segue il trend: nessuna fascia mensile davanti 49% (557) · 52% (325);
forza 2-3: 54% (250) · 51% (560); forza oltre 3: 48% (114) · 47% (449); prezzo dentro la fascia con forza >= 2: 50% · 50%.
Fan yin + fascia mensile davanti: 49% (185) · 43% (265); fan yin + prezzo dentro la fascia: 54% (100) · 40% (151). Niente di stabile nei due periodi.
Nel software: il registro scrive anche il livello mensile (campo sr.mese e testo "sul mensile: ..."), senza voto.

## AGGIUNTA DELLE 15:50 — EURUSD CON LA STORIA MENSILE LUNGA (file di Edu esportato da MT4)
Edu ha esportato da MT4 il mensile di EURUSD (dal 1971; usato dal 1999): sta in mensile/EURUSD.csv e livelliMese lo usa da solo (mesi
prima del mese della carta). EURUSD 01/12/2026: prezzo dentro la fascia 1,0833-1,0890, forza 4,1, NOVE chiusure di mese (dic 2015,
feb 2016, gen 2023, mar 2023, ago 2023, nov 2023, mag 2024, ott 2024, nov 2026).
Conto solo EURUSD dal 2020 (CROSS=EURUSD DAL=2020 node qmdj_lavoro/sr_mese_conto.js; 613 carte; fino al 2023 · dal 2024):
- con 27 anni di storia OGNI carta ha una fascia mensile davanti entro una giornata (zero carte senza): da sola la fascia non distingue;
- fascia forza oltre 3: segue 45% (44) · 48% (56); tutte 49% · 46%;
- fan yin col prezzo DENTRO una fascia mensile: nella giornata segue 56% (18) · 60% (20), ma a 5 giorni il prezzo e' contro il trend
  61% · 75% (tutte le carte 51% · 54%). 38 carte: un indizio che il giro si prende qualche giorno, non una prova.

## AGGIUNTA (01/12, ore 16:15) — IL GIRO A 3-5 GIORNI SUI NOVE CROSS (storia mensile lunga di tutti)
Edu ha esportato da MT4 i mensili degli altri otto cross (mensile/<CROSS>.csv, tutti e nove ora). GBPUSD aveva un buco giugno-novembre 2026 e
una candela di novembre monca: supporti_resistenze.js ora scarta l'ultima riga del file (mese in corso) e ogni mese che viene dopo un buco.
Conto: qmdj_lavoro/sr_mese_giro.js (base /tmp/sr_fy.json di sr_fanyin.js, che ora scrive anche d3 e d5 = chiusura del 3o / 5o giorno meno
l'apertura, in giornate, positivo = contro il trend). 5.084 carte dal 2020; prima del 2024 · dal 2024; "contro a 5 gg" (giro vero = contro di
almeno una giornata):
- tutte: 51% · 52% (giro vero 29% · 30%); prezzo dentro la fascia mensile, qualunque forza: 51% · 52%. La fascia da sola non dice niente.
- FAN YIN, tutte: 55% (272) · 54% (297). E' l'unico segnale che regge nei due periodi (poco: 3 punti sopra la base).
- fan yin + prezzo dentro la fascia: 54% (149) · 60% (147); fan yin fuori dalla fascia: 56% (123) · 48% (150). Prima del 2024 la fascia non
  aggiunge niente, dal 2024 si'. Non stabile.
- fan yin + dentro, forza >= 2: 51% · 59%, a 3 giorni 43% · 63%: si contraddice fra i periodi. Con forza < 2: 59% · 60% (63 · 68 carte).
- per cross (fan yin + dentro, 8-23 carte ciascuno) nessuno regge nei due periodi; EURUSD dal 2024 75% (20) era il caso che aveva fatto
  nascere l'idea e resta il piu' forte, ma da solo.
LETTURA DI CLAUDE: la fascia mensile cosi' misurata non distingue (quasi ogni prezzo ne ha una vicina, la meta' delle carte ci sta dentro). Il
fan yin da solo da' un piccolo vantaggio contro il trend a 5 giorni in tutti e due i periodi; il livello non lo rafforza in modo stabile.
Niente cablato.

## AGGIUNTA S87 (01/12/2026, ore 16:45) — IL RIMBALZO AL TOCCO DEL LIVELLO (qmdj_lavoro/sr_tocco.js)
Domanda: quando il prezzo TOCCA un livello durante la giornata (00-21), rimbalza piu' spesso che su un prezzo qualsiasi?
Come: nove cross, sei anni, barre orarie (solo apertura e chiusura dell'ora). Livelli entro 1,5 giornate di cammino dall'apertura delle 00.
Gara dal livello: rimbalzo di 0,25 (e 0,5) giornate prima di una rottura uguale. Pip a 2-4-8 ore e fino alle 21 dalla chiusura dell'ora del
tocco. Base = livello finto (lo specchio dall'altra parte dell'apertura; per i tondi 25 e 75). 35.775 tocchi.
ESITO (prima del 2024 · dal 2024, gara a 0,25): NESSUNA DIFFERENZA fra livelli veri e finti.
- giornaliero veri 35,8% · 34,1% — finti 35,1% · 34,1%. Per forza: 4+ veri 35,0% · 33,4% contro finti 39,2% · 37,2% (i forti non meglio).
- mensile sui corpi veri 35,6% · 33,2% — finti 38,2% · 36,6%.
- tondi 00: 35,4% · 33,4%; 50: 35,6% · 33,7%; finti 25/75: 35,8% · 35,3%.
- evidenti (massimo/minimo di ieri, 20 e 60 giorni) veri 35,7% · 35,6% — finti 34,4% · 37,7%. 60 giorni: 39,6% · 31,5% (non stabile).
- pip dopo il tocco: fra -1 e +2 di media in tutte le famiglie, veri come finti.
- livello davanti al trend o alle spalle: nessuna differenza stabile fra veri e finti.
(Il 35% e non 50% viene dal fatto che l'ora del tocco chiude gia' oltre il livello; vale uguale per veri e finti.)
LIMITE: lo storico ha solo apertura e chiusura dell'ora. Un rimbalzo di pochi minuti dentro l'ora (l'ombra della candela) qui non si vede.
Niente cablato. Resta la strada dei 5-10 livelli segnati a occhio da Edu su EURUSD.

## AGGIUNTA S87 (01/12/2026, ore 17:00) — IL RIMBALZO AL TOCCO SU EURUSD A 15 MINUTI (qmdj_lavoro/sr_tocco15.js)
Edu ha esportato da MT4 le barre a 15 minuti di EURUSD (m15/EURUSD.csv, dal 22/03/2024 al 01/12/2026, 65.001 barre, col massimo e il minimo
veri). Ora del server MT4 = GMT+2 d'inverno, +3 con l'ora legale americana (verificato sulle aperture di full1h.json).
Come: tocco = primo quarto d'ora fra le 00 e le 21 GMT in cui minimo/massimo arriva al livello; entrata AL LIVELLO; gara +X prima di -X
(X = 0,1 - 0,15 - 0,25 giornate, circa 6 - 9 - 15 pip); pip a 1-2-4 ore dal livello. Finti: specchio dall'altra parte dell'apertura e
livello spostato di 0,35 giornate. 5.693 tocchi (2.768 veri, 2.925 finti).
ESITO (gara a 0,1 · 0,15 · 0,25): TUTTI I VERI 44,2% · 46,3% · 47,0% — TUTTI I FINTI 45,2% · 46,4% · 47,3%. Nessuna differenza.
- giornaliero veri 45,5 · 47,9 · 49,5 (1.321) — finti 43,0 · 44,7 · 46,9 (1.393): 2-3 punti in piu', ma i pip dopo sono zero (1h 0,0; 4h 0,1).
  Forza 2-4: 48,9 · 49,6 · 49,3 contro 41,8 · 44,8 · 46,4; forza 4+: 46,3 · 48,1 · 48,8 contro 41,2 · 43,9 · 48,7.
  Davanti al trend: veri 45,7 · 52,2 · 52,4 (254) contro finti 36,5 · 43,1 · 46,8 (270): il solo spunto, piccolo, un cross, 2,5 anni.
- mensile (bordo della fascia) veri 47,4 · 46,5 · 46,9 (273) — finti 48,4 · 48,4 · 45,3.
- tondi 00: 40,6 · 39,5 · 42,0 (305); 50: 40,6 · 46,6 · 46,3 (287); finti 25/75: 48,3 · 49,3 · 49,8 (722). I tondi vengono ROTTI piu' dei finti.
- evidenti veri 43,3 · 45,9 · 44,5 (582) — finti 45,2 · 46,1 · 46,0. Massimo/minimo dei 20 giorni: pip a 4 ore -8,3 (83 tocchi): si rompe.
- prima ora dopo il tocco, tutte le famiglie: rimbalzo massimo 9,4 pip, affondo massimo 11,5 pip (finti 9,6 e 11,3).
- due meta' del periodo: veri 43,2 · 45,0 contro finti 46,7 · 43,4 (a 0,1): si scambiano.
LETTURA DI CLAUDE: anche col quarto d'ora, comprare al supporto e vendere alla resistenza calcolati dal software non rende piu' che farlo
su un prezzo qualsiasi. Lo spunto del giornaliero davanti al trend va rivisto con altri cross a 15 minuti prima di dirlo a Edu come uso.
Niente cablato.
EDU (01/12, 16:45): "Lascerei questa strada". STRADA DEI SUPPORTI E RESISTENZE CHIUSA: non riaprire senza una sua richiesta.

## AGGIUNTA S87 (01/12/2026, ore 17:10) — LE CARTE FAN YIN E' MEGLIO NON TRADARLE? (domanda di Edu) — NO
Trade di Lio (base /tmp/sr_fy.json di sr_fanyin.js; prima del 2024 · dal 2024):
- NON fan yin: 67,3% (2.013) 20,3 pip a trade · 64,8% (2.026) 17,0 pip a trade;
- FAN YIN: 68,4% (244) 21,4 pip a trade, +5.233 · 64,1% (273) 15,9 pip a trade, +4.330. Come gli altri giorni.
- fan yin totale: 70,6% (51) · 59,0% (39), comunque in guadagno (+793 · +455); di stelle e steli 67,9% (193) · 65,0% (234).
- per forza di Lio: forte 78,5% · 72,6% (non fan yin 78,7% · 71,9%); media 64,6% · 55,6% (64,1% · 60,3%); debole 55,2% · 61,4% (51,5% · 58,4%).
- Lio contro il trend in fan yin: 69,7% (122) · 68,6% (140); Lio col trend in fan yin: 67,2% (122) · 59,4% (133) (non fan yin 68,8% · 64,9%).
Togliere i giorni fan yin costerebbe +9.563 pip in sei anni. Niente cablato.
