# RIPARTENZA S86 — SUPPORTI E RESISTENZE: calcolati e scritti su carta e registro, SENZA VOTO (i conti sui sei anni non li reggono); Edu deve dire come proseguire (chat del 01/12/2026, primo pomeriggio)

Leggere prima: questo file, poi RIPARTENZA_01_12_2026_S85.md (carta di studio EURUSD 01/12, cablato di S85, punti aperti ancora validi) e
ESITI_SUPPORTI_RESISTENZE_01_12_2026.md. Avvio come in S85: clonare storico-trading e trading con git diretto (mai add_repo), token di
chiave.txt (CHIEDERE chiave.txt se non c'e'). Link: /home/claude/qm -> storico-trading/qmdj_lavoro, /root/trading -> /home/claude/trading.
Base dei conti: dalla cartella storico-trading, NODE_PATH=node_modules ORARIO=full1h.json DUMPC=/tmp/dumpc.json node misura_vivo.js
2020-02-20 <oggi> (3 minuti; il 01/12: Leggo io 4.801 trade, 66%, +91.073 pip), poi cp /tmp/dumpc.json /tmp/dump.json. Un comando alla
volta. La frase per la chat nuova comincia con "Trading".
Pagina "Carte OAP": slug 5ef71a7f-9123-48e2-8d52-fcc0c3cb1b44 (in S86 non toccata; versione in S85: 1796122518-65d4).

## FATTO IN S86 (pushato: storico-trading ef7a472, trading 87b60a8; vale dalla raccolta della notte fra 01 e 02/12)
1. supporti_resistenze.js (storico-trading): il calcolo rifatto con FASCIA A LARGHEZZA FISSA (mezza escursione giornaliera) e FORZA del
   livello (rimbalzi sommati, ognuno pesato per quanto e' grande e quanto e' recente: dimezza ogni 250 giorni). Prova a mano:
   node supporti_resistenze.js EURUSD 2026-12-01. Tolto qmdj_lavoro/supporti.js (fasce incatenate).
2. qmdj_registro.js: campo "sr" su ogni riga (trade di Lio e fermi) accanto a pip e tratto: prezzo, giornata, supporto, resistenza,
   ostacolo (il livello che il trend ha davanti: supporto se SHORT, resistenza se LONG).
3. qmdj.js (uguale nei due repo): voce "supporti e resistenze" nella bilancia, SCRITTA SENZA VOTO. QMDJ_BIL_SR_PESO (0) le da' il voto
   "non segue" con ostacolo di forza >= QMDJ_BIL_SR_FORZA (3). Verificato che i verdetti della bilancia non cambiano (25/11-01/12).
4. EURUSD 01/12 col calcolo nuovo (apertura 1,08836, giornata 57 pip): supporto 1,0879 a 5 pip, forza 0,8 (due massimi del 2024);
   resistenza 1,0905 a 21 pip, forza 1,5. Sotto, i livelli piu' carichi sono 1,0777 (107 pip sotto, forza 1,9, 8 rimbalzi) e 1,0737 (forza 2,1): nessuno arriva a forza 3.
   Quindi: il 01/12 EURUSD NON stava su un supporto forte secondo questa misura (corregge il "discreta non fortissima" di S85).

## I CONTI (prima del 2024 · dal 2024) — dettaglio in ESITI_SUPPORTI_RESISTENZE_01_12_2026.md
- Col livello forte davanti (forza oltre 5) il mercato segue il trend 53,1% (356) · 52,2% (822); senza livelli 49,1% · 49,7%. Non segue di meno.
- Lio che entra verso un livello forte vince uguale (66,6% · 65,5%). Uscire al livello invece che alle 21 dimezza i pip (+29.963 · +20.647
  contro +46.095 · +38.727).
- Il tratto non gira di piu' davanti a un livello forte (vicino al giro 14,2% · 12,5% contro 18,1% · 18,8% senza livelli), nemmeno col
  tratto carico, nemmeno usando come livelli solo i grandi punti di svolta (estremi dei tratti passati).
LETTURA DI CLAUDE DETTA A EDU: su cross che girano da anni nelle stesse fasce la forza cosi' calcolata misura quanto la zona e' affollata;
non e' provato che i livelli non contino, e' provato che queste due misure non li catturano sull'orizzonte di un giorno.

## DA DECIDERE CON EDU (prima cosa della chat nuova, se non ha gia' risposto)
Come vuole proseguire sui supporti e resistenze. Strade possibili, nessuna provata: a) livelli sul grafico settimanale / mensile;
b) numeri tondi (1,0800, 1,0900); c) solo i livelli che LUI segnerebbe a occhio sul grafico: farsene dare 5-10 su EURUSD e costruire la
misura su quelli (metodo delle carte: prima la sua lettura, poi il software); d) lasciare la voce senza voto e contare in avanti dal registro.
NON accendere il voto senza una sua decisione: i conti dicono che oggi costa.

## PUNTI APERTI
- Tutti quelli di S85 (DA FARE sulla carta EURUSD 01/12: pip e ore della giornata dopo le 21 GMT; esiti del 01/12; controlli del 02/12;
  riga del tratto col giorno di nascita; fine del trend; fan yin a 2 punti; Lio contro il trend sotto soglia; valuta forte; voce "fila";
  carte del 30/11 da portare) e di S84, S83, S82, S81, S80.
- Controllo in piu' il 02/12: nelle righe di qmdj_live.json c'e' il campo "sr" e fra le voci della bilancia "supporti e resistenze"?
  L'app la mostra fra le voci?

## AGGIUNTA (01/12, ore 12:25) — FAN YIN + LIVELLO DAVANTI
Edu: "Se un supporto anche non solidissimo coincide con una carta Fan Yin come l'abbiamo vista prima, un pivot e' quasi certo".
Conto (qmdj_lavoro/sr_fanyin.js; segue il trend, prima del 2024 · dal 2024): fan yin da solo 47% (272) · 45% (300); fan yin + livello
davanti entro una giornata, ogni forza: 49% (192) · 45% (264), vicino al giro 16% · 16% (tutte le carte 20% · 17%): NON e' quasi certo.
Fan yin + livello DEBOLE (forza < 2, il caso di EURUSD 01/12): 33% (36) · 42% (67), contro il trend a 5 giorni 58% · 59%; ma fan yin +
livello forte (>= 2): 53% (156) · 46% (197), cioe' il contrario di quel che la logica chiede: 103 carte, Claude non si fida.
Fan yin SENZA livelli davanti: 43% (80) · 47% (36), giro 23% · 25%. Niente cablato; detto a Edu, in attesa della sua risposta.

## AGGIUNTA (01/12, ore 12:40) — LIVELLI SUI CORPI DELLE CANDELE MENSILI
Edu ha mandato il grafico MENSILE di EURUSD: "Vedo supporti forti qui fra gennaio e febbraio 2020" (le ombre dei mesi bucano sotto, i corpi
chiudono fra 1,09 e 1,10). Lui i livelli li legge sul mensile e sui corpi, non sui minimi giornalieri. Fatto e pushato (storico-trading):
supporti_resistenze.js ha livelliMese (fascia larga una giornata attorno alle chiusure di mese, forza = chiusure dentro, meta' ogni 36 mesi);
il registro scrive anche sr.mese e nel testo "sul mensile: ...", senza voto; bilancia invariata. EURUSD 01/12: prezzo DENTRO la fascia
mensile 1,0832-1,0890, forza 3,9, sette chiusure di mese. Conto dal 2021 (qmdj_lavoro/sr_mese_conto.js): niente di stabile, nemmeno col
fan yin (dettaglio negli ESITI). LIMITI DETTI A EDU: lo storico parte da febbraio 2020 (il 2019 del suo grafico manca; il Worker da' solo
barre orarie: per andare indietro serve o una modifica al Worker o un file esportato da MT4); il conto guarda la singola giornata 00-21.

## AGGIUNTA (01/12, ore 15:50) — STORIA MENSILE LUNGA DI EURUSD
Edu ha esportato da MT4 (F2, Archivio storico, MN, Esporta) il mensile di EURUSD: mensile/EURUSD.csv nel repo storico-trading, usato da
livelliMese dal 1999 (pushato). Gli altri otto cross NON ci sono ancora (gli e' stato detto: mensile, e se vuole settimanale W1).
EURUSD 01/12: prezzo dentro la fascia 1,0833-1,0890, forza 4,1, nove chiusure di mese. Conto solo EURUSD dal 2020 (613 carte): con la
storia lunga ogni carta ha una fascia mensile davanti (non distingue); fan yin + prezzo dentro la fascia: nella giornata segue
56% (18) · 60% (20), a 5 giorni contro il trend 61% · 75% (base 51% · 54%): 38 carte, indizio che il giro arriva nei giorni dopo.
PROSSIMO PASSO PROPOSTO A EDU: contare il giro su 3-5 giorni invece che sulla sola giornata, e avere gli altri otto cross per farlo su tutti.
