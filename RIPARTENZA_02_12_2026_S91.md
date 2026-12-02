# RIPARTENZA S91 — CARTE CHE SMENTISCONO LE FORME DELLE ORE (chat del 02/12/2026, pomeriggio)

Frase per la chat nuova: "Trading - leggi ripartenza S91. Aggiungi alla sessione i repo storico-trading e trading per poter pushare. Poi andiamo
avanti con le carte che smentiscono le forme delle ore."

Leggere prima: questo file, poi RIPARTENZA_02_12_2026_S90.md (avvio, comandi, formato delle carte: UNA CARTA = UN ARTEFATTO, modello
qmdj_lavoro/carta_ore_build.py; i generatori di oggi sono in carte_ore/build_<CROSS_data>.py, le pagine in carte_ore/).
Avvio come S90: add_repo dei due repo con accesso push (il push passa da solo), clone, link /home/claude/qm, base dei conti misura_vivo.js (3 min).

## REGOLE DI EDU DI OGGI (tutte nel software, repo trading e copia in storico-trading)
1. EURJPY 30/10/2025: "Il TY e' vuoto e Ren Yin e' compatto con lo ZF". La mia eccezione "TY vuoto ma molto timely non conta come vuoto" rovesciava
   questa carta: SPENTA nelle forme del Commander compatto (QMDJ_ORE_TYTIMELY=true la riaccende).
2. EURJPY 09/12/2025 (seme 181, trend LONG, 99 con; stessa carta di GBPUSD 09/12/2025 che ha fatto 28 contro): "Il TY e' vuoto e ha una penalita'
   interna. Bing Wu su Li comunque fa da ponte, l'ora Shen rafforza ulteriormente. Ji You invece drena lo ZF perche' Ji sta su Qian e You clasha
   Aggressor che sta li' attivando il palazzo". qmdj_ore.js: tyVuotoPena (TY vuoto coi vuoti del giorno + penalita' Ji-Geng o Ren con
   Assistant/Delusion: in bilancia non agiscono le forme che fanno vincere il TY), rafforzaZF (+1; nelle due ore con il trend 60% · 56%),
   drenaZFauto (-1; stelo nel cielo del palazzo che lo ZF genera, ramo che clasha il ramo della stella o porta: ancora neutro, da restringere).
   Poi: "Il commander che sta sopra Geng non e' un problema perche' Geng e' combinato da Yi nello stesso palazzo" (bilancia "ZF sopra Geng" e
   ZFTY "giorno/ora sopra Geng" cadono con Yi nel palazzo, QMDJ_BIL_GENG_YI) e "Injury non puo' stare in tomba quando il Legno e' forte" (porta di
   legno non in tomba in mese di legno o d'acqua, QMDJ_BIL_TOMBA_FORTE). Bilancia della carta: LONG 2 a 1, giusta (GBPUSD: sbagliata, stessa carta).
   CONFLITTO DETTO A EDU, senza risposta: su GBPUSD Bing Wu letta "ZF legato, non segue", su EURJPY "ponte, segue".
3. EURJPY 18/09/2026 (seme 179, trend SHORT, 100 contro): "Ding Chou attacca/clasha lo ZF e assorbe anche le energie del TY su Li per farlo. Questo
   e' il primo colpo. Il blocco totale dello ZF arriva con l'ora Geng Chen. Geng e' con il Commander ma Chen si combina con You dentro Shocking e
   Pillar (doppia combinazione) e rimane bloccato. E' solo con Gui Wei e Jia Shen che torna un po' di liberta' per lo ZF ma il danno era ormai fatto".
   qmdj_ore.js: attaccaZF (ora completa di fronte allo ZF in un palazzo che il TY genera: non segue; prende il posto di stimolaZF), bloccaZF (stelo
   del Commander nell'ora, ramo che si combina col ramo portato da porta E stella dello ZF: solo la doppia; la semplice e' prova mia,
   QMDJ_ORE_BLOCCA_SEMPLICE), liberaZF (dopo il colpo le ore col ramo nello ZF: con il trend, non votano). La mia regola della tomba
   (QMDJ_ORE_TOMBA) e' SPENTA. Bilancia della carta: 2 a 2, nessun verdetto.
4. DsHs (Edu, ripetuto e arrabbiato): "si usa SOLO quando ZFTY sono sullo stesso palazzo o su palazzi dello stesso elemento e non si riesce a
   decidere". La bilancia lo prendeva su tutte le carte (mia lettura sbagliata di S79): ora solo coi paralleli o ZFTY muto (QMDJ_BIL_DSHS_SEMPRE
   per le prove); tolta anche la voce "DsHs conferma". E NON NOMINARE IL DsHs nelle carte dove ZF e TY non sono paralleli ("togli HsDs" voleva dire
   questo: toglierlo dalla discussione, NON dal software).

## MISURE (qmdj_lavoro/bil_ore_on_off.js, giornate sopra 10 pip, prima del 2024 · dal 2024)
Bilancia con le ore: 53,0% · 52,3% giusti, 7.697 · 4.015 pip (S90: 52,8% · 52,9%, 7.419 · 6.888; il calo dei pip dal 2024 viene dal DsHs tolto
dalle carte non parallele, che e' regola di Edu).
Coppie di cross con la stessa carta, lo stesso trend, sopra 10 pip: 247 nei sei anni, in 4 su 10 un cross segue e l'altro no
(qmdj_lavoro/stessa_carta.js).

## PUNTI APERTI
- DOMANDA A EDU SENZA RISPOSTA: nella bilancia lo ZFTY conta come voti separati il primo passo ("l'ora genera il giorno: segue") e la correzione
  ("Geng sopra Bing: non segue"). Contare solo la conclusione finale? Su EURJPY 18/09/2026 la bilancia passerebbe a "non segue". Non misurato.
- Conflitto Bing Wu EURJPY/GBPUSD 09/12/2025 (stessa carta): cosa distingue i due cross.
- drenaZFauto e bloccaZF neutri sui sei anni: restringere con altre carte.
- Prossime carte dalla lista (NODE_PATH=node_modules node qmdj_lavoro/fallite.js 2025-06-01 45; le forme di un giorno: node qmdj_lavoro/ore_flag.js CROSS:AAAA-MM-GG): EURGBP 01/08/2025 (colpiscePonteTY), EURJPY 08/12/2025
  (attivaCmdGeneraTY), EURJPY 14/10/2026 (oraNelTY), USDJPY 11/06/2026 (stimolaZF), EURJPY 18/02/2026 (colpiscePonteTY), e quelle di S90.
- Quelli di S90 (trade di prova nelle ore, ore nell'app, nemico tre volte, attivaCmdTYdebole come ingresso) e prima.

## ARTEFATTI DI OGGI
EURJPY 09/12/2025 94718db6-999b-4e0f-9d43-c5e0cea3a8e6 · EURJPY 18/09/2026 0bedf17f-1e19-437c-9a02-0ca6ae22fa56 (file in carte_ore/).
