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
