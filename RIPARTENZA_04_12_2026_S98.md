# RIPARTENZA S98 — CHIAVE DELL'EA, ORA DING WEI, ORE DEL DATO USA, AUTOCLASH COMBINATO, ESCI E RIBALTA (chat 04/12/2026)

Frase per la chat nuova: "Trading - leggi ripartenza S98."

PRIMA COSA, SENZA CHIEDERE: come in S97 (add_repo di edufengshui/storico-trading e edufengshui/trading con push, clonarli, link
/home/claude/qm -> storico-trading/qmdj_lavoro, misura_vivo.js in primo piano con timeout lungo, poi cp /tmp/dumpc.json /tmp/dump.json).
Carte: copiare carte_ore/build_AUDUSD_2022-12-13.py; disegno node qmdj_lavoro/render.js data stelo ramo ju dun RAMO_DEL_GIORNO.
UNA CARTA = UN ARTEFATTO. Vuoti SOLO dal software. Leggere prima: questo file, poi S97, S96, S95. Push: in S98 passato da solo.

## EA SUL VPS — PROCEDURA (aggiunto in S98)
Come S97 (AutoTrading verde, Sincronizza esperti, AutoTrading rosso, diario Esperti del VPS) PIU': nel diario Esperti del VPS la riga
"LioEA ... inputs" deve avere "Chiave=" PIENA. Il 04/12 era vuota ("Chiave=;") -> "403 ERRORE chiave", l'EA non leggeva i segnali.
Edu l'ha rimessa (F7 sul grafico EURUSD M30, Parametri di input, valore di EA_KEY del Worker su Cloudflare) e risincronizzato alle 13:49
Vienna: EA avviato, nessun 403 dopo. Prossima entrata: lunedi' 07/12 01:00 GMT. Lunedi' mattina chiedere a Edu se e' entrato.

## FATTO IN S98
1. Carta EURUSD 04/12/2026 (artefatto d58c30ae-20df-4f29-be92-02346e3b6223, carte_ore/EURUSD_2026-12-04.html): trend SHORT, seme 108 Xin
   Hai, bilancia SHORT 6 a 3. Giorno Ren Zi, vuoti Yin Mao: TY in Zhen TUTTO VUOTO. ZF in Kun (Ren sopra Xin e Wu) untimely nel mese Hai.
   View in Dui (Ding sopra Bing). Gen: Gui sopra Ding. Con il trend fino alle 13 GMT, poi salita forte all'ora Ding Wei (13-15 GMT, dato
   USA lavoro); Wu Shen (15-17, compatta nello ZF) solo ritracciamento debole. NON HA SEGUITO. PIP ESATTI DA AGGIUNGERE (raccolta notte).
   Letture di Edu (con le sue parole):
   - "Ding Wei e' un autoclash piuttosto forte considerato che Ding sta in Gen e Wei in Kun".
   - "EURUSD ha solo ritracciato debolmente quindi di fatto ormai il trade non ha seguito. Se ne deduce che l'ora Ding Wei da sola ha
     fatto la differenza".
   - "C'e' il cavallo postale contro e l'ora Ding Wei crea problemi allo ZF con Ding che sopra combina/blocca Ren mentre sotto clasha Gui".
     (Ding-Ren: Ren e' lo stelo dello ZF nel cielo di Kun. Ding-Gui: in Gen Gui sta sopra Ding.)
   - Sul cavallo, dopo che gli ho detto che Yin e' vuoto: "Hai ragione, togli il cavallo postale perche' e' vuoto". Il cavallo col ramo
     nei vuoti del giorno NON agisce (regola S97 confermata).
2. qmdj.js (bilancia): voce "autoclash dello ZF nelle ore" (QMDJ_BIL_ORE_AUTOZF=true, forma 'ramo' = stelo nel palazzo di fronte, ramo
   dello ZF; eccita/deprime come l'ora del seme). SPENTA: sei anni sopra 10 pip spenta +4.231 · +4.692, accesa +3.045 · +3.859. Su
   EURUSD 04/12 accesa la bilancia diventa LONG 4 a 3. Misura: qmdj_lavoro/bil_autozf_ore_on_off.js.
3. Ore del dato USA (qmdj_lavoro/ore_dati_usa.js; ora cinese che contiene le 8:30 di New York, Wu con l'ora legale USA, Wei senza, TUTTI
   i giorni: il software NON ha il calendario dei dati). Sopra 40 pip: ore segnate 58% +458; autoclash dello ZF forma 'ramo' 15 ore 67%
   +442; ora compatta nel TY CON il trend 6 su 8. Su tutte le ore le stesse forme ~50%.
4. Carta AUDUSD 13/12/2022 (artefatto 2849f8a5-c00e-4b73-b7ff-5e889804fbd4): trend LONG, 102 con; Gui Wei (dato inflazione) 108 con,
   compatta nel TY in Kun. Edu: "Intanto ZF controlla TY eppoi Gui Wei fa autoclash da Gen perche' in Gen c'e' Wu che combina con Gui e Wei
   che sta all'opposto. Questo con il cavallo postale contro il TY che gia' fa solo ci dice che il movimento e' contro il TY".
   CABLATO: qmdj_ore.js autoTYcomb, in FOR_ORE della bilancia, ACCESA (prima 2024 +4.231 -> +4.118, dopo +4.692 -> +5.847). FUORI dagli
   ingressi delle ore (ora del dato 60% +219; tutte le ore 43% -438). QMDJ_ORE_AUTOTYCOMB=false spegne; QMDJ_ORE_INGRESSO_AUTOTYCOMB=true.
5. Edu (04/12): "devi istruire il software ad uscire dal trade almeno 1 ora prima dei dati e rientrare subito SE si prevede una forte
   inversione, altrimenti rimane nel trade"; posizione contraria con lo STESSO LOTTO. MISURATO, NON ANCORA NELL'EA
   (qmdj_lavoro/ribalta_dato.js, uscita barra 11 o 12 GMT, contraria fino alle 21): ora d'accordo col trade -> restare 57-68%; ora contro
   il trade di Lio -> ribaltare 36-39%, circa -800 · -900 pip; contro il trend EMA +356 · +686 (forma Ding Wei 62% dal 2024).
   Avvertenze: Lio nello storico e' giusto 62% da mezzogiorno (piu' che dal vivo); manca il calendario dei dati.
   LA MIA REGOLA PER L'INVERSIONE FORTE E' INCOMPLETA (segna ~190 giorni su 430).

## PUNTI APERTI (in ordine)
- CABLARE la lettura di Edu su EURUSD 04/12 (punto 1): lo stelo dell'ora che nel cielo si combina con lo stelo dello ZF (lo blocca) e
  nella terra clasha lo stelo che ha sopra, insieme all'autoclash sullo ZF. SENZA il cavallo (vuoto). Poi misurare.
- Condizione dell'inversione forte: oggi c'erano insieme autoclash sullo ZF untimely, TY tutto vuoto, View piena di fronte al TY,
  Ding-Ren che blocca lo ZF. Portare a Edu, una per volta, le carte dove il ribaltamento ha perso di piu'. Poi regola EA esci e ribalta.
- Mia lettura da validare: uno ZF untimely depresso dall'autoclash non si rialza con la sua ora compatta (Wu Shen oggi).
- Pip ora per ora di EURUSD 04/12 nella carta; esiti NZDUSD e GBPUSD 03/12 (da S97).
- Calendario dei dati USA nel software (proposta mia, non decisa).
- Misurare le voci S97 (seme vuoto, View vuota). Quelli di S97, S96, S95.
