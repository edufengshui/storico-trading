# ESITI — i giorni delle grandi banche e istituzioni, e il loro riflesso nelle carte (30/11/2026)

Edu: "Stiamo provando ad individuare l'azione delle grandi banche e istituzioni finanziarie nelle carte, quindi dovresti identificare i giorni in
cui la loro azione e' stata particolarmente sentita sui trade e vedere se c'e' un riflesso di cio' nelle carte."

Strumenti (qmdj_lavoro, NON ancora nel repo: mancava chiave.txt): giorni_istituzioni.js (passo 1, scrive /tmp/giorni_ist.json),
giorni_istituzioni_data.js (passo 2), giorni_istituzioni_controllo.js (controlli per anno e per mese).

## Passo 1 — i giorni
Colpo = barra oraria almeno 4 volte la mediana del cross e almeno 25 pip (come in OAP_S69). Giorno delle istituzioni = nella stessa ora il colpo
c'e' su almeno 3 cross dei 9. Dati: full1h.json, 2142 giorni dal 2020 al 16/10/2026.
- 809 giorni con il colpo su 3 o piu' cross; 390 su 5 o piu'; 175 su 7 o piu'.
- Ore: quasi tutti fra le 12 e le 15 GMT (442 su 809), poi 07-08 GMT. Valuta: dollaro 710, euro 86, sterlina 13. Anno piu' carico: 2022 (202).
- I piu' forti sono giorni noti: 10/11/2022 h13 (inflazione USA), 21/10/2022 h15 (intervento della Banca del Giappone), 13/09/2022 h12
  (inflazione USA), 26/09/2022 h0 (sterlina), 09/04/2025 h17 (dazi sospesi), 15/03/2020 h21 (taglio d'emergenza della Fed), 30/07/2026 h13,
  13/12/2022 h13, 13/12/2023 h19 e 18/12/2024 h19 (Fed), 04/05/2022 h18 (Fed). Il metodo prende quindi i giorni giusti.

## Passo 2 — la data (uguale per tutti i cross, non dipende dal seme)
22 rapporti del pilastro del giorno con l'anno (stelo e ramo: uguale, clash, combinazione, trigono, penalita', controllo, generazione, ramo
dell'anno nel vuoto del giorno) e col mese; 10 rapporti del pilastro dell'ora del colpo con anno, giorno e mese. Confronto con tutti i giorni.
- Nessun rapporto distingue i giorni delle istituzioni dagli altri.
- "Ramo del giorno controlla lo stelo dell'anno" 25,7% contro 21,5%: SPARISCE contando anno per anno (atteso 23,6%): il 2022 e il 2023, anni
  molto mossi, hanno lo stelo d'acqua che quattro rami di terra controllano.
- "Ramo dell'ora del colpo clasha il ramo del mese" 10,8% contro 7,9%: e' l'ORA SOLARE. Sta tutto nei mesi Chou e Yin (gennaio e febbraio), quando
  i dati americani escono alle 13:30 e 15:00 GMT, ore Wei e Shen. Non e' la carta.
- Resta solo "stelo del giorno controlla il ramo dell'anno" nei 175 giorni piu' forti: 26,9% contro 20%. Da solo, su 32 rapporti provati, non basta.
- Stelo dell'ora del colpo uguale allo stelo dell'anno: 8,5% contro 10% del caso. Niente.

## Giudizio e strada
La data da sola non porta il segno. Non ancora guardato: la carta qimen del giorno e dell'ora del colpo, palazzo per palazzo (cosa tocca l'ora,
dove sta il Tai Sui in quel momento, View, ZS). Strada concordata da proporre a Edu: le carte dei giorni piu' forti, una alla volta, lette da lui.
Prima candidata: 30/07/2026, colpo alle 13 GMT su 8 cross.
