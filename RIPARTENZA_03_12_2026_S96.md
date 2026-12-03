# RIPARTENZA S96 — CAVALLO, SEME, TRIGONO, ZHI SHI, PENALITA' E DEATH NELLO ZF (chat del 03/12/2026, pomeriggio)

Frase per la chat nuova: "Trading - leggi ripartenza S96."

PRIMA COSA, SENZA CHIEDERE: add_repo di edufengshui/storico-trading e edufengshui/trading (accesso push), clonarli, link
/home/claude/qm -> storico-trading/qmdj_lavoro, base dei conti misura_vivo.js (vedi S90: NODE_PATH=node_modules ORARIO=full1h.json
DUMPC=/tmp/dumpc.json node misura_vivo.js 2020-02-20 <oggi>, poi cp /tmp/dumpc.json /tmp/dump.json). Generatore delle carte:
storico-trading/carte_ore/build_EURJPY_2025-02-12.py (copiarlo, cambiare facts/bz/com/titolo; disegno: node qmdj_lavoro/render.js data stelo
ramo ju dun). UNA CARTA = UN ARTEFATTO. Leggere prima: questo file, poi S95, S94, S90.
Push: Edu ha detto "pushiamo alla fine"; se la sessione rifiuta il push, chiedergli "pusha" in una riga.

## COME LAVORARE (S95 vale ancora)
Guardare tutta la carta prima di concludere: 1) ZF e TY pesati uno contro l'altro nel mese; 2) Qi della data; 3) vuoti (giorno e ora, di
pan); 4) cavallo postale; 5) seme e ore. Leggere da soli le carte che sbagliano, cablare, portare a Edu solo quelle che non si chiudono.
Edu (03/12): "trova una carta che lo fa e avrai la risposta!" -> davanti a un dubbio su una regola si cerca la carta che lo mostra, non si
chiede. Ha apprezzato: "Hai trovato la risposta da solo, bravo".

## FATTO IN S96 (tutto in trading/qmdj.js e qmdj_ore.js, copiati in storico-trading; commit locali, push alla fine)
1. CAVALLO POSTALE in un terzo palazzo: Edu "Per il cavallo conta anche chi drena e chi controlla". Ora: clasha/genera/controlla/drena.
   Drena lo ZF (lo ZF genera il palazzo del cavallo) -> non segue; drena il TY -> segue (QMDJ_BIL_CAVALLO_DRENA). Controllo confermato.
2. CAVALLO VUOTO = vuoto il SUO RAMO (vuoti del giorno o dell'ora), non il palazzo. Carta USDJPY 23/10/2024 (155 con; Gen vuoto per Chou,
   cavallo Yin pieno sul ponte View: corre). CONFERMATA da Edu. QMDJ_BIL_CAVALLO_VUOTO='palazzo' rimette la regola S95. Artefatto
   2e9e97b9-80b5-419b-9240-27ae26ae7d31.
3. SEME, letture mie DA VALIDARE (accese): a) autoclash del seme col TY che pesa di piu' ma GENERA lo ZF -> l'eccitazione passa allo ZF,
   segue; non se il TY ha un clash interno (USDJPY 17/07/2024 220 con; USDJPY 07/08/2024 198 contro coi clash Xin-Yi in Kun)
   (QMDJ_BIL_SEME_GENERA). b) porta Death nel TY: il seme compatto nel TY e l'ora che vive nel TY (oraNelTY) non contano (QMDJ_SEME_DEATH).
4. USDJPY 27/11/2024 (184 con; artefatto 6a36525b-31b7-4101-825d-6fa0549f8123). Edu: "Il TY ha la porta Death con la combinazione Gui/Wu.
   Lo ZF invece ha un trigono di fuoco (Yin, Wu, Xu) nel suo stesso palazzo". Voci ACCESE: "Death e combinazione TY" (porta Death +
   combinazione cielo-terra anche col secondo stelo: segue, QMDJ_BIL_DEATH_COMBO); "trigono nello ZF" (rami di steli/porta/stella, elemento
   del palazzo o che lo genera, non in tomba, anche con un ramo vuoto: segue, QMDJ_BIL_TRIGONO). Lato TY del trigono mio, SPENTO (col
   mercato 43% su 138, QMDJ_BIL_TRIGONO_TY=true).
5. EURJPY 12/02/2025 (201 contro, giorno del dato USA; artefatto b025bc9a-c292-42bf-b495-ec7ce8be945f). Edu: "TY generato dal ZS con il
   seme compatto su Kan che clasha ZF"; "Giusta la tua interpretazione che Yi Wei e Bing Shen attivano Kun che drena il ZF"; "Geng sopra
   Ji e' una penalita' nel qimen e lo ZF ne e' affetto, anche nel caso che il cavallo postale riesca a trasferire il qi. Inoltre la porta
   Death tende a fermare e a seppellire". Voci ACCESE: "Zhi Shi genera TY" (non segue; lato ZF mio spento QMDJ_BIL_ZS_GENERA_ZF);
   seme compatto nel TY anche col ramo portato da stella/porta, TY di fronte allo ZF -> lo clasha, non segue, e l'autoclash dello ZF non
   lo eccita (QMDJ_BIL_SEME_OPPOSTO); ora drenaZFdata nelle ore della carta (ramo dell'ora nel palazzo che lo ZF genera, che ospita lo stelo
   del giorno o del mese; QMDJ_ORE_DRENA_DATA); "penalita ZF" (Ji/Geng nello ZF: non segue, QMDJ_BIL_PENA_ZF); "Death ZF" (porta Death
   nello ZF: non segue, QMDJ_BIL_DEATH_ZF). La carta ora LONG 6 a 4, giusta.
6. Controllo sui sei anni (bilancia, giornate sopra 10 pip, pip prima del 2024 · dal 2024): inizio sessione circa 7.318 · 3.568; con
   cavallo vuoto per ramo 6.972 · 2.669; con le voci di EURJPY 12/02 (ZS, seme opposto, drena data) 5.784 · 4.924; con penalita' e Death
   nello ZF 6.747 · 3.520. Solo controllo: le voci di Edu restano accese.
   Script: qmdj_lavoro/bil_*_on_off.js, cavallo_vuoto*.js, seme_qid_sbaglia.js (lista delle carte dove il seme sbaglia), seme_opposti.js.

## PUNTI APERTI
- Push di trading e storico-trading (commit locali S96) se non fatto.
- Worker su Cloudflare + LioEA 1.31 sul VPS (un passo per messaggio: prima il Worker).
- Esiti di oggi: NZDUSD 03/12 (Yi Wei 13-15 GMT) e GBPUSD 03/12 (Jia Wu 11-13 GMT); aggiornare le due carte.
- Continuare con le carte dove l'ora del seme sbaglia (node qmdj_lavoro/seme_qid_sbaglia.js 'ora del seme' 100): prossime USDJPY
  2024-02-13, USDJPY 2024-04-10, EURJPY 2025-07-03, USDJPY 2024-12-18, EURJPY 2026-01-13. Con ZF e TY opposti la voce "segue" del seme
  ha ragione il 40% (65 carte): guardare se la nuova regola del seme opposto basta.
- Letture mie da validare: seme col TY che genera lo ZF; Death nel TY sul seme e su oraNelTY.
- Quelli di S95 (ora del seme e Qi della data dal 2024, /stato-ea, trade dal vivo).
