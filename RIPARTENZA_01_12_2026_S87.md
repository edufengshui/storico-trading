# RIPARTENZA S87 — PRIMO PUNTO: IL RIMBALZO AL TOCCO DEL LIVELLO (supporti e resistenze come li usano i professionisti) (chat del 01/12/2026, pomeriggio)

Leggere prima: questo file, poi RIPARTENZA_01_12_2026_S86.md (cosa e' entrato nel software sui supporti e resistenze, punti aperti) e
ESITI_SUPPORTI_RESISTENZE_01_12_2026.md (tutti i conti, con l'aggiunta delle 16:15). Avvio come in S86: clonare storico-trading e trading con
git diretto (mai add_repo), token di chiave.txt (CHIEDERE chiave.txt se non c'e'). Link: /home/claude/qm -> storico-trading/qmdj_lavoro,
/root/trading -> /home/claude/trading. Base dei conti: dalla cartella storico-trading, NODE_PATH=node_modules ORARIO=full1h.json
DUMPC=/tmp/dumpc.json node misura_vivo.js 2020-02-20 <oggi> (3 minuti; il 01/12: Leggo io 4.801 trade, 66%, +91.073 pip), poi
cp /tmp/dumpc.json /tmp/dump.json. Un comando alla volta. La frase per la chat nuova comincia con "Trading".
Pagina "Carte OAP": slug 5ef71a7f-9123-48e2-8d52-fcc0c3cb1b44 (non toccata in S86 e S87).

## FATTO NELLA SECONDA META' DI S86 (pushato; ultimo commit storico-trading 45c2e2f)
1. mensile/<CROSS>.csv per TUTTI E NOVE i cross (esportati da Edu da MT4, MN). livelliMese li usa dal 1999.
2. supporti_resistenze.js scarta le candele mensili monche: l'ultima riga del file (mese in corso) e ogni mese che viene dopo un buco
   (GBPUSD aveva giugno 2026 -> novembre 2026, luglio-ottobre mancanti: li danno le barre orarie).
3. sr_fanyin.js scrive anche d3 e d5 (chiusura del 3o/5o giorno meno l'apertura, in giornate, positivo = contro il trend);
   qmdj_lavoro/sr_mese_giro.js conta il giro a 3-5 giorni sui nove cross.
   Esito (5.084 carte, prima del 2024 · dal 2024, contro a 5 gg): tutte 51% · 52%; prezzo dentro la fascia mensile 51% · 52% (non distingue);
   FAN YIN da solo 55% (272) · 54% (297), l'unico stabile; fan yin + dentro la fascia 54% · 60%, fan yin fuori 56% · 48%: non stabile.
   Niente cablato.

## PRIMO PUNTO DELLA CHAT NUOVA (Edu, 01/12 ore 16:25: "Fallo nella prossima chat")
Edu ha chiesto: "Mi vuoi dire che i trader professionisti sbagliano a usare supporti e resistenze?". Risposta data: no; noi abbiamo usato
il livello come previsione della direzione della giornata (00-21) o dei 5 giorni, il professionista ASPETTA CHE IL PREZZO TOCCHI il livello,
guarda la reazione e lo usa per entrata, stop e uscita; usa pochi livelli evidenti (estremi importanti, numeri tondi). Citato a memoria
(Osler, Fed di New York, primi anni 2000): effetto reale ma piccolo e di poche ore dopo il tocco.
IL CONTO DA FARE (proposto da Claude, Edu ha detto di farlo qui):
- sulle barre orarie dei sei anni (full1h.json), per ogni cross e giorno: quando il prezzo TOCCA un livello (supporto dall'alto, resistenza
  dal basso) entro la giornata, quante volte rimbalza invece di rompere? Confronto con prezzi qualsiasi (stessa distanza, livello finto)
  per avere la base;
- misurare: rimbalzo di almeno X pip (es. mezza giornata) prima di rompere di Y pip; pip fatti nelle 2-4-8 ore dopo il tocco;
- dividere per forza del livello (giornaliero, mensile sui corpi, numeri tondi 00/50) e per livello "evidente" (estremi dei tratti passati);
- col trend del giorno: il livello DAVANTI al trend (contro il trade di Lio) e il livello ALLE SPALLE;
- se il rimbalzo c'e': proporre a Edu l'uso per Lio come USCITA, spostamento dello STOP o SECONDA ENTRATA (non come direzione). Prima i
  numeri a Edu, niente cablato senza la sua decisione.
- Resta in piedi l'altra strada (c) di S86: farsi segnare da Edu 5-10 livelli a occhio su EURUSD (mensile) e misurare su quelli.

## LIVELLI DEL 01/12 PER CROSS (calcolo nuovo; fascia mensile = corpi delle candele)
EURUSD dentro 1,0833-1,0890 (forza 4,1) · GBPUSD dentro 1,2990-1,3054 (1,6), giornaliero 1,3011 forza 5 · EURJPY dentro 173,07-174,07 (1,7),
resistenza giornaliera 175,10 forza 6,2 · USDJPY dentro 159,25-159,97 (2,8, tre chiusure del 2026) · USDCAD dentro 1,4274-1,4332 (1),
resistenza giornaliera 1,4297 a 16 pip forza 6,3 · USDCHF dentro 0,8386-0,8439 (1,5), fra 0,8399 (4,8) e 0,8444 (3,7) · AUDUSD NON dentro:
fra 0,6523-0,6569 (3,4) e 0,6649-0,6694 (3,2) · NZDUSD sul bordo basso 0,5426-0,5466 (1), sotto nessun livello giornaliero (sotto il minimo
del 2020) · EURGBP dentro 0,8321-0,8348 (2,7), supporto giornaliero 0,8320 forza 6,6.

## PUNTI APERTI
- Tutti quelli di S86 (controllo del 02/12: campo "sr" e voce "supporti e resistenze" nel registro e nell'app) e di S85 (carta EURUSD 01/12:
  pip e ore dopo le 21 GMT; esiti del 01/12; controlli del 02/12; riga del tratto col giorno di nascita; fine del trend; fan yin a 2 punti;
  Lio contro il trend sotto soglia; valuta forte; voce "fila"; carte del 30/11 da portare), S84, S83, S82, S81, S80.
- Il fan yin da solo contro il trend a 5 giorni (55% · 54%) e' piccolo ma stabile: non serve al trade 00-21, ma potrebbe servire a un
  trade di piu' giorni; non detto ancora a Edu come uso, solo come numero.
