//+------------------------------------------------------------------+
//| LioEA.mq4 — S70 (17/11/2026), segno di vita S77 (24/11/2026),   |
//| seconda entrata S79 (27/11/2026), ore della carta S93 (02/12/2026)|
//| Entra alle 01:00 GMT sui segnali di Lio del giorno, esce alle    |
//| 21:00 GMT, manda i risultati al Worker. Stop solo da +50 pip (1.34).|
//| Lotto: 0,02 sui segnali forti, 0,01 su medi e deboli.            |
//| SECONDA ENTRATA (Edu 27/11/2026): sui segnali forti e medi, se   |
//| a un'ora piena fra le 02 e le 07 GMT il prezzo e' andato contro   |
//| Lio fino al livello mandato coi segnali (0,2 del campo medio      |
//| giornaliero sotto/sopra l'apertura delle 00:00), si entra una     |
//| seconda volta a 0,01. Esce alle 21:00 come la prima.              |
//| ORA D'INGRESSO (1.31, regola di Edu del 03/12/2026): le ore della |
//| carta non sono trade a se', scelgono QUANDO entra il trade del    |
//| giorno. Quinto campo della riga del trade = ora GMT d'ingresso    |
//| (HH); senza quinto campo si entra alle 01:00 GMT come sempre.     |
//| DATO USA (1.32, regola di Edu del 05/12/2026): se coi segnali     |
//| arriva la riga DATO;CROSS;HHMM;RIBALTA, a quell'ora GMT (un'ora   |
//| prima del dato) l'EA chiude i trade di Lio di quel cross e apre   |
//| il contrario con lo stesso lotto (commento "Giro"), fino alle 21. |
//| Senza quella riga non cambia niente.                              |
//| VOLUME (1.33, Edu 07/12/2026: "Fai leggere il volume all'EA da   |
//| MT4"): dopo l'uscita delle 21 l'EA manda al Worker il volume     |
//| (tick) ora per ora degli ultimi 3 giorni dei cross di            |
//| CrossVolumi; una volta sola manda anche tutto lo storico orario  |
//| che MT4 ha in memoria, un cross e un anno per volta. Solo dati:  |
//| non cambia nessun trade.                                         |
//| STOP CHE SEGUE (1.34, Edu 10/12/2026: "all'inizio lo stop non e' |
//| importante, lo diventa per assicurare un guadagno quando il trade |
//| ha preso una chiara direzione. E del tipo trailing"): quando un   |
//| trade dell'EA e' a +StopDaPip pip (50), lo stop va a              |
//| StopDistanzaPip pip (30) dal prezzo e poi lo segue, solo a favore.|
//| Prima dei 50 pip nessuno stop. Alle 21 GMT si esce come sempre.   |
//| 1.35 (Edu 16/12/2026): lo stop segue anche i trade aperti a mano   |
//| (numero magico 0); alle 21 GMT quelli a mano NON si chiudono.     |
//| Va messo su UN solo grafico (qualsiasi cross).                   |
//| Strumenti > Opzioni > Consiglieri esperti: permettere WebRequest |
//| per l'indirizzo del Worker.                                      |
//+------------------------------------------------------------------+
#property copyright "Edu - DLR trading"
#property version   "1.35"
#property strict

input string UrlWorker             = "https://trading-forex-seed.decumano16.workers.dev";
input string Chiave                = "";      // chiave dell'EA (EA_KEY del Worker)
input double LottoForte            = 0.02;    // lotto sui segnali forti
input double LottoAltri            = 0.01;    // lotto su medi e deboli
input int    OraEntrataGMT         = 1;       // ora di entrata (GMT)
input int    MinutiFinestraEntrata = 45;      // per quanti minuti si riprova a entrare
input int    OraUscitaGMT          = 21;      // ora di uscita (GMT)
input int    Magic                 = 70117;   // numero che marca gli ordini di Lio
input int    Slippage              = 30;      // scarto massimo (punti)
input string Suffisso              = "";      // suffisso dei simboli del broker (vuoto su ThinkMarkets)
input int    MinutiSegnoDiVita     = 30;      // ogni quanti minuti l'EA dice al Worker che e' vivo (0 = mai)
input bool   SecondaEntrata        = true;    // seconda entrata sul ritracciamento (forti e medi)
input double LottoSeconda          = 0.01;    // lotto della seconda entrata
input int    OraFineSecondaGMT     = 7;       // ultima ora (GMT) in cui si controlla la seconda entrata
input int    MinutiControlloSeconda = 3;      // si controlla nei primi minuti di ogni ora piena
input int    UltimaOraIngressoGMT  = 19;      // ultima ora (GMT) in cui un trade puo' entrare
input bool   RibaltaSulDato        = true;    // dato USA: esce e rientra al contrario quando lo dicono i segnali
input int    MinutiFinestraGiro    = 20;      // per quanti minuti si riprova a ribaltare
input bool   MandaVolumi           = false;   // S106: spento finche' il Worker su Cloudflare non ha la porta /volumi (poi true)
input string CrossVolumi           = "EURUSD,GBPUSD,USDJPY,USDCHF,AUDUSD,USDCAD,NZDUSD,EURJPY,EURGBP";
input int    AnnoInizioVolumi      = 2020;    // primo anno dello storico dei volumi
input int    RimandaStoricoVolumi  = 0;       // cambiare il numero per rimandare tutto lo storico
input bool   StopCheSegue          = true;    // stop che segue il prezzo dopo un guadagno (trailing)
input bool   StopAncheAMano        = true;    // lo stop segue anche i trade aperti a mano (magic 0)
input double StopDaPip             = 50;      // da quanti pip di guadagno parte lo stop
input double StopDistanzaPip       = 30;      // a quanti pip dal prezzo sta lo stop

string GV_E, GV_R, GV_P;
string statoEntrata = "in attesa";
string statoUscita  = "in attesa";
string statoSeconda = "nessuna";
string statoOre     = "nessuna";   // ingressi dopo l'01:00
string statoGiro    = "nessuno";   // ribaltamenti sul dato USA
string statoVolumi  = "in attesa"; // volume orario mandato al Worker
string statoStop    = "nessuno";   // stop che segue il prezzo (1.34)
datetime ultimoSegnali = 0, ultimoEsiti = 0, ultimoVivo = 0, ultimoVolumi = 0;

int OnInit()
  {
   string p = "LioEA_" + IntegerToString(AccountNumber()) + "_";
   GV_E = p + "entrata";
   GV_R = p + "risultati";
   GV_P = p;
   EventSetTimer(20);
   Print("LioEA 1.35 avviato. Entrata ", OraEntrataGMT, ":00 GMT, uscita ", OraUscitaGMT, ":00 GMT.");
   Mostra();
   return(INIT_SUCCEEDED);
  }

void OnDeinit(const int reason)
  {
   EventKillTimer();
   Comment("");
  }

void OnTick() { StopSegue(); }

// 1.34 (Edu 10/12/2026): stop che segue il prezzo. Parte quando il trade e' a +StopDaPip pip,
// sta a StopDistanzaPip pip dal prezzo e si sposta solo a favore (almeno 1 pip per volta).
void StopSegue()
  {
   if(!StopCheSegue || StopDistanzaPip <= 0) return;
   if(!IsTradeAllowed()) return;                         // AutoTrading spento (portatile): niente tentativi a vuoto
   int conStop = 0;
   for(int i = OrdersTotal() - 1; i >= 0; i--)
     {
      if(!OrderSelect(i, SELECT_BY_POS, MODE_TRADES)) continue;
      if(!E_Nostro() && !(StopAncheAMano && E_AMano())) continue;
      string sym = OrderSymbol();
      int cifre = (int)MarketInfo(sym, MODE_DIGITS);
      double punto = MarketInfo(sym, MODE_POINT);
      double pip = (cifre == 3 || cifre == 5) ? punto * 10 : punto;
      if(pip <= 0) continue;
      double minimo = MarketInfo(sym, MODE_STOPLEVEL) * punto;
      double sl = OrderStopLoss(), nuovo = 0;
      if(OrderType() == OP_BUY)
        {
         double bid = MarketInfo(sym, MODE_BID);
         if(sl > 0 && sl >= OrderOpenPrice()) conStop++;
         if((bid - OrderOpenPrice()) / pip < StopDaPip) continue;
         nuovo = NormalizeDouble(bid - StopDistanzaPip * pip, cifre);
         if(bid - nuovo < minimo) continue;
         if(sl > 0 && nuovo < sl + pip) continue;
        }
      else
        {
         double ask = MarketInfo(sym, MODE_ASK);
         if(sl > 0 && sl <= OrderOpenPrice()) conStop++;
         if((OrderOpenPrice() - ask) / pip < StopDaPip) continue;
         nuovo = NormalizeDouble(ask + StopDistanzaPip * pip, cifre);
         if(nuovo - ask < minimo) continue;
         if(sl > 0 && nuovo > sl - pip) continue;
        }
      ResetLastError();
      if(OrderModify(OrderTicket(), OrderOpenPrice(), nuovo, OrderTakeProfit(), 0, clrNONE))
         Print("LioEA: stop di ", sym, " spostato a ", DoubleToString(nuovo, cifre));
      else
         Print("LioEA: stop di ", sym, " non spostato, errore ", GetLastError());
     }
   statoStop = (conStop > 0) ? IntegerToString(conStop) + " trade col guadagno protetto" : "nessuno (parte a +" + DoubleToString(StopDaPip, 0) + " pip)";
  }

int GiornoNum(datetime t) { return(TimeYear(t) * 10000 + TimeMonth(t) * 100 + TimeDay(t)); }
string GiornoTxt(datetime t) { return(StringFormat("%04d-%02d-%02d", TimeYear(t), TimeMonth(t), TimeDay(t))); }
string OraTxt(datetime t) { return(StringFormat("%02d:%02d", TimeHour(t), TimeMinute(t))); }

// scarto fra l'ora del server e il GMT, in secondi (arrotondato all'ora)
int ScartoServer()
  {
   double ore = MathRound((double)(TimeCurrent() - TimeGMT()) / 3600.0);
   return((int)ore * 3600);
  }

bool E_Nostro() { return(OrderMagicNumber() == Magic && (OrderType() == OP_BUY || OrderType() == OP_SELL)); }
// 1.35: trade aperti a mano da Edu (senza numero magico)
bool E_AMano() { return(OrderMagicNumber() == 0 && (OrderType() == OP_BUY || OrderType() == OP_SELL)); }
// S93: i trade di Lio (prima e seconda entrata) separati da quelli delle ore (commento "Ore ...")
bool E_Lio() { return(E_Nostro() && StringFind(OrderComment(), "Ore") != 0); }
string Etichetta() { string c = OrderComment(); int sp = StringFind(c, " "); return(sp > 0 ? StringSubstr(c, 0, sp) : (StringLen(c) > 0 ? c : "Lio")); }

int ContaAperti()
  {
   int n = 0;
   for(int i = OrdersTotal() - 1; i >= 0; i--)
      if(OrderSelect(i, SELECT_BY_POS, MODE_TRADES) && E_Nostro()) n++;
   return(n);
  }

void Mostra()
  {
   datetime g = TimeGMT();
   Comment("LioEA 1.35  |  GMT " + GiornoTxt(g) + " " + OraTxt(g) +
           "\nEntrata " + IntegerToString(OraEntrataGMT) + ":00 GMT: " + statoEntrata +
           "\nUscita " + IntegerToString(OraUscitaGMT) + ":00 GMT: " + statoUscita +
           (SecondaEntrata ? "\nSeconda entrata (02-" + IntegerToString(OraFineSecondaGMT) + " GMT): " + statoSeconda : "") +
           "\nIngressi dopo l'01:00: " + statoOre +
           (RibaltaSulDato ? "\nRibaltamento sul dato USA: " + statoGiro : "") +
           (MandaVolumi ? "\nVolumi: " + statoVolumi : "") +
           (StopCheSegue ? "\nStop che segue: " + statoStop : "") +
           "\nTrade aperti: " + IntegerToString(ContaAperti()) +
           (IsTradeAllowed() ? "" : "\nATTENZIONE: AutoTrading spento"));
  }

bool Http(string metodo, string url, string corpo, string &risposta)
  {
   char dati[], ris[];
   string intest = "";
   if(StringLen(corpo) > 0)
     {
      int n = StringToCharArray(corpo, dati, 0, WHOLE_ARRAY, CP_UTF8);
      if(n > 0) ArrayResize(dati, n - 1);   // via lo zero finale
     }
   ResetLastError();
   int codice = WebRequest(metodo, url, "Content-Type: text/plain\r\n", 15000, dati, ris, intest);
   if(codice == -1)
     {
      int err = GetLastError();
      risposta = "errore " + IntegerToString(err) + (err == 4060 ? " (indirizzo non permesso: Strumenti > Opzioni > Consiglieri esperti)" : "");
      return(false);
     }
   risposta = CharArrayToString(ris, 0, WHOLE_ARRAY, CP_UTF8);
   if(codice != 200) { risposta = "risposta " + IntegerToString(codice) + " " + risposta; return(false); }
   return(true);
  }

// il trade di oggi su questo simbolo c'e' gia' (aperto o gia' chiuso)?
bool GiaFatto(string sym, int oggi)
  {
   int i;
   for(i = OrdersTotal() - 1; i >= 0; i--)
      if(OrderSelect(i, SELECT_BY_POS, MODE_TRADES) && E_Lio() && OrderSymbol() == sym) return(true);
   int sc = ScartoServer();
   for(i = OrdersHistoryTotal() - 1; i >= 0; i--)
      if(OrderSelect(i, SELECT_BY_POS, MODE_HISTORY) && E_Lio() && OrderSymbol() == sym &&
         GiornoNum(OrderOpenTime() - sc) == oggi) return(true);
   return(false);
  }

bool Apri(string sym, string verso, double lotti, string etichetta)
  {
   if(!SymbolSelect(sym, true)) { Print("LioEA: simbolo sconosciuto ", sym); return(false); }
   int tipo = (verso == "LONG") ? OP_BUY : OP_SELL;
   double passo = MarketInfo(sym, MODE_LOTSTEP), minimo = MarketInfo(sym, MODE_MINLOT);
   if(passo > 0) lotti = MathRound(lotti / passo) * passo;
   if(lotti < minimo) lotti = minimo;
   lotti = NormalizeDouble(lotti, 2);
   int cifre = (int)MarketInfo(sym, MODE_DIGITS);
   for(int k = 0; k < 5; k++)
     {
      RefreshRates();
      double prezzo = (tipo == OP_BUY) ? MarketInfo(sym, MODE_ASK) : MarketInfo(sym, MODE_BID);
      if(prezzo <= 0) { Sleep(2000); continue; }
      if(AccountFreeMarginCheck(sym, tipo, lotti) <= 0)
        { Print("LioEA: margine insufficiente per ", sym, " ", DoubleToString(lotti, 2)); return(false); }
      ResetLastError();
      int tk = OrderSend(sym, tipo, lotti, NormalizeDouble(prezzo, cifre), Slippage, 0, 0, etichetta + " " + verso, Magic, 0, clrNONE);
      if(tk > 0) { Print("LioEA: aperto (", etichetta, ") ", sym, " ", verso, " ", DoubleToString(lotti, 2), " a ", DoubleToString(prezzo, cifre)); return(true); }
      Print("LioEA: ordine ", sym, " non passato, errore ", GetLastError(), " (tentativo ", k + 1, ")");
      Sleep(3000);
     }
   return(false);
  }

// ora d'ingresso della riga del trade: quinto campo HH, se manca l'ora di entrata di sempre (01)
int OraRiga(string &c[])
  {
   if(ArraySize(c) >= 5 && StringLen(c[4]) > 0) return((int)StringToInteger(c[4]));
   return(OraEntrataGMT);
  }

string GVh(int h) { return(h == OraEntrataGMT ? GV_E : GV_P + "entrata_" + IntegerToString(h)); }

// S95 (1.31): entra i trade la cui ora d'ingresso e' h (01 = entrata di sempre)
void Entra(datetime g, int h)
  {
   if(TimeLocal() - ultimoSegnali < 60) return;      // una richiesta al minuto
   ultimoSegnali = TimeLocal();
   string stato = "";
   if(!IsTradeAllowed()) { stato = "AutoTrading spento"; if(h == OraEntrataGMT) statoEntrata = stato; else statoOre = stato; return; }
   string testo;
   if(!Http("GET", UrlWorker + "/segnali?k=" + Chiave, "", testo))
     { stato = "segnali non letti: " + testo; Print("LioEA: ", stato); if(h == OraEntrataGMT) statoEntrata = stato; else statoOre = stato; return; }
   StringReplace(testo, "\r", "");
   string righe[];
   int n = StringSplit(testo, '\n', righe);
   string data = "";
   bool fine = false;
   int i;
   for(i = 0; i < n; i++)
     {
      if(StringFind(righe[i], "DATA=") == 0) data = StringSubstr(righe[i], 5);
      if(righe[i] == "FINE") fine = true;
     }
   if(!fine || data != GiornoTxt(g))
     { stato = "segnali non ancora di oggi (" + data + ")"; Print("LioEA: ", stato); if(h == OraEntrataGMT) statoEntrata = stato; else statoOre = stato; return; }
   int oggi = GiornoNum(g), aperti = 0, previsti = 0;
   bool tuttiOk = true;
   // S99 (1.32): righe DATO;CROSS;HHMM;RIBALTA -> l'ora del ribaltamento di oggi per quel cross
   for(i = 0; i < n; i++)
     {
      string d[];
      if(StringSplit(righe[i], ';', d) < 4 || d[0] != "DATO" || d[3] != "RIBALTA" || StringLen(d[2]) != 4) continue;
      int md = (int)StringToInteger(StringSubstr(d[2], 0, 2)) * 60 + (int)StringToInteger(StringSubstr(d[2], 2, 2));
      string sd = d[1] + Suffisso;
      if((int)GlobalVariableGet(GV2(sd, "gd")) != oggi)
        {
         GlobalVariableSet(GV2(sd, "md"), md);
         GlobalVariableSet(GV2(sd, "gd"), oggi);
         Print("LioEA: dato USA, ", sd, " si ribalta alle ", StringSubstr(d[2], 0, 2), ":", StringSubstr(d[2], 2, 2), " GMT");
        }
     }
   for(i = 0; i < n; i++)
     {
      string c[];
      if(StringSplit(righe[i], ';', c) < 3) continue;
      if(c[1] != "LONG" && c[1] != "SHORT") continue;
      if(OraRiga(c) != h) continue;                   // S95: non e' la sua ora
      previsti++;
      string sym = c[0] + Suffisso;
      bool fatto = GiaFatto(sym, oggi);
      // S99: il trade entrerebbe dopo l'ora del ribaltamento sul dato: oggi non si apre
      if(!fatto && RibaltaSulDato && (int)GlobalVariableGet(GV2(sym, "gd")) == oggi && h * 60 >= (int)GlobalVariableGet(GV2(sym, "md")))
        { Print("LioEA: ", sym, " non aperto, la sua ora viene dopo il ribaltamento sul dato"); aperti++; continue; }
      if(!fatto)
        {
         double lotti = (c[2] == "forte") ? LottoForte : LottoAltri;
         fatto = Apri(sym, c[1], lotti, "Lio");
        }
      if(!fatto) { tuttiOk = false; continue; }
      aperti++;
      // S79: il livello della seconda entrata (quarto campo della riga), solo forti e medi
      if(ArraySize(c) >= 4 && c[2] != "debole" && (int)GlobalVariableGet(GV2(sym, "g2")) != oggi)
        {
         double liv = StringToDouble(c[3]);
         if(liv > 0)
           {
            GlobalVariableSet(GV2(sym, "l2"), liv);
            GlobalVariableSet(GV2(sym, "v2"), (c[1] == "LONG") ? 1 : -1);
            GlobalVariableSet(GV2(sym, "g2"), oggi);
           }
        }
     }
   stato = IntegerToString(aperti) + " trade su " + IntegerToString(previsti) + (tuttiOk ? " (fatto)" : " (riprovo)");
   if(h == OraEntrataGMT) statoEntrata = stato;
   else if(previsti > 0 || StringFind(statoOre, "ora") != 0) statoOre = "ora " + IntegerToString(h) + ":00 GMT, " + stato;
   if(tuttiOk) GlobalVariableSet(GVh(h), oggi);
  }

// S79 (27/11/2026, Edu: "Procedi"): SECONDA ENTRATA. Misura sullo storico (forti e medi, controllo a ogni ora piena dalle 02 alle
// 07 GMT, livello = apertura delle 00:00 meno/piu' 0,2 del campo medio giornaliero): 73,1% (572 trade) e 63,8% (538), circa 28 e
// 20 pip a trade; dal vivo 23/10-26/11: 14 trade, 13 vinti. Il livello lo calcola la raccolta notturna e arriva coi segnali.
string GV2(string sym, string cosa) { return(GV_P + cosa + "_" + sym); }

// quanti trade di Lio ha oggi questo simbolo (aperti o gia' chiusi)
int ContaOggi(string sym, int oggi)
  {
   int n = 0, i, sc = ScartoServer();
   for(i = OrdersTotal() - 1; i >= 0; i--)
      if(OrderSelect(i, SELECT_BY_POS, MODE_TRADES) && E_Lio() && OrderSymbol() == sym &&
         GiornoNum(OrderOpenTime() - sc) == oggi) n++;
   for(i = OrdersHistoryTotal() - 1; i >= 0; i--)
      if(OrderSelect(i, SELECT_BY_POS, MODE_HISTORY) && E_Lio() && OrderSymbol() == sym &&
         GiornoNum(OrderOpenTime() - sc) == oggi) n++;
   return(n);
  }

void Seconda(datetime g, int oggi)
  {
   if(!SecondaEntrata) return;
   int h = TimeHour(g);
   if(h < OraEntrataGMT + 1 || h > OraFineSecondaGMT || TimeMinute(g) >= MinutiControlloSeconda) return;
   if(!IsTradeAllowed()) return;
   string sim[];
   int n = 0, i, k, sc = ScartoServer();
   for(i = OrdersTotal() - 1; i >= 0; i--)
     {
      if(!OrderSelect(i, SELECT_BY_POS, MODE_TRADES) || !E_Lio()) continue;
      if(GiornoNum(OrderOpenTime() - sc) != oggi) continue;
      string s0 = OrderSymbol();
      bool gia = false;
      for(k = 0; k < n; k++) if(sim[k] == s0) gia = true;
      if(gia) continue;
      ArrayResize(sim, n + 1);
      sim[n] = s0;
      n++;
     }
   for(k = 0; k < n; k++)
     {
      string sym = sim[k];
      if((int)GlobalVariableGet(GV2(sym, "g2")) != oggi) continue;      // nessun livello per oggi
      if((int)GlobalVariableGet(GV2(sym, "f2")) == oggi) continue;      // seconda entrata gia' fatta
      if(ContaOggi(sym, oggi) >= 2) { GlobalVariableSet(GV2(sym, "f2"), oggi); continue; }
      double liv = GlobalVariableGet(GV2(sym, "l2"));
      double v = GlobalVariableGet(GV2(sym, "v2"));
      RefreshRates();
      double bid = MarketInfo(sym, MODE_BID);
      if(bid <= 0 || liv <= 0) continue;
      bool arrivato = (v > 0) ? (bid <= liv) : (bid >= liv);
      if(!arrivato) continue;
      string verso = (v > 0) ? "LONG" : "SHORT";
      if(Apri(sym, verso, LottoSeconda, "Lio2"))
        {
         GlobalVariableSet(GV2(sym, "f2"), oggi);
         statoSeconda = "ultima " + sym + " " + verso + " alle " + OraTxt(g) + " GMT";
         Print("LioEA: seconda entrata ", sym, " ", verso, " (livello ", DoubleToString(liv, (int)MarketInfo(sym, MODE_DIGITS)), ")");
        }
     }
  }

// S99 (1.32, Edu 05/12/2026: "si esce un'ora prima se si prevede un pivot... si rientra subito andando al contrario"; stesso lotto).
// All'ora scritta nella riga DATO chiude i trade di Lio di quel cross aperti oggi e apre il contrario con la somma dei lotti.
void Giro(datetime g, int oggi)
  {
   if(!RibaltaSulDato || !IsTradeAllowed()) return;
   int minuti = TimeHour(g) * 60 + TimeMinute(g), sc = ScartoServer(), i, k, n = 0;
   string sim[];
   for(i = OrdersTotal() - 1; i >= 0; i--)
     {
      if(!OrderSelect(i, SELECT_BY_POS, MODE_TRADES) || !E_Lio()) continue;
      if(GiornoNum(OrderOpenTime() - sc) != oggi) continue;
      string s0 = OrderSymbol();
      bool gia = false;
      for(k = 0; k < n; k++) if(sim[k] == s0) gia = true;
      if(gia) continue;
      ArrayResize(sim, n + 1);
      sim[n] = s0;
      n++;
     }
   for(k = 0; k < n; k++)
     {
      string sym = sim[k];
      if((int)GlobalVariableGet(GV2(sym, "gd")) != oggi) continue;      // oggi nessun ribaltamento per questo cross
      if((int)GlobalVariableGet(GV2(sym, "fd")) == oggi) continue;      // gia' fatto
      int md = (int)GlobalVariableGet(GV2(sym, "md"));
      if(minuti < md || minuti >= md + MinutiFinestraGiro) continue;
      double lotti = 0;
      int verso = 0;
      bool chiusi = true;
      for(i = OrdersTotal() - 1; i >= 0; i--)
        {
         if(!OrderSelect(i, SELECT_BY_POS, MODE_TRADES) || !E_Lio() || OrderSymbol() != sym) continue;
         if(GiornoNum(OrderOpenTime() - sc) != oggi) continue;
         double l = OrderLots();
         int tp = OrderType();
         RefreshRates();
         double prezzo = (tp == OP_BUY) ? MarketInfo(sym, MODE_BID) : MarketInfo(sym, MODE_ASK);
         ResetLastError();
         if(!OrderClose(OrderTicket(), l, NormalizeDouble(prezzo, (int)MarketInfo(sym, MODE_DIGITS)), Slippage, clrNONE))
           { Print("LioEA: giro, chiusura ", sym, " non passata, errore ", GetLastError()); chiusi = false; continue; }
         lotti += l;
         verso = (tp == OP_BUY) ? 1 : -1;
        }
      // i lotti gia' chiusi restano scritti, cosi' al tentativo dopo il contrario si apre col lotto intero
      double prima = ((int)GlobalVariableGet(GV2(sym, "gl")) == oggi) ? GlobalVariableGet(GV2(sym, "ld")) : 0;
      lotti += prima;
      if(verso != 0) GlobalVariableSet(GV2(sym, "vd"), verso);
      GlobalVariableSet(GV2(sym, "ld"), lotti);
      GlobalVariableSet(GV2(sym, "gl"), oggi);
      if(!chiusi) continue;                                             // si riprova al prossimo giro del timer
     }
   // apre i contrari dei cross gia' chiusi (anche se la chiusura e' riuscita a un tentativo precedente)
   for(i = GlobalVariablesTotal() - 1; i >= 0; i--)
     {
      string nome = GlobalVariableName(i);
      if(StringFind(nome, GV_P + "gl_") != 0 || (int)GlobalVariableGet(nome) != oggi) continue;
      string sy = StringSubstr(nome, StringLen(GV_P + "gl_"));
      if((int)GlobalVariableGet(GV2(sy, "fd")) == oggi) continue;
      int m2 = (int)GlobalVariableGet(GV2(sy, "md"));
      if(minuti < m2 || minuti >= m2 + MinutiFinestraGiro) continue;
      bool ancora = false;
      for(k = OrdersTotal() - 1; k >= 0; k--)
         if(OrderSelect(k, SELECT_BY_POS, MODE_TRADES) && E_Lio() && OrderSymbol() == sy && StringFind(OrderComment(), "Giro") != 0) ancora = true;
      if(ancora) continue;                                              // c'e' ancora un trade di Lio da chiudere
      double lt = GlobalVariableGet(GV2(sy, "ld"));
      double vd = GlobalVariableGet(GV2(sy, "vd"));
      if(lt <= 0 || vd == 0) continue;
      string contrario = (vd > 0) ? "SHORT" : "LONG";
      if(Apri(sy, contrario, lt, "Giro"))
        {
         GlobalVariableSet(GV2(sy, "fd"), oggi);
         statoGiro = "ultimo " + sy + " " + contrario + " alle " + OraTxt(g) + " GMT";
         Print("LioEA: ribaltato sul dato USA ", sy, " ora ", contrario, " ", DoubleToString(lt, 2));
        }
     }
  }

// chiude i trade di Lio; se soloVecchi, soltanto quelli aperti in un giorno GMT precedente
void Chiudi(bool soloVecchi, int oggi)
  {
   int sc = ScartoServer();
   for(int i = OrdersTotal() - 1; i >= 0; i--)
     {
      if(!OrderSelect(i, SELECT_BY_POS, MODE_TRADES) || !E_Nostro()) continue;
      if(soloVecchi && GiornoNum(OrderOpenTime() - sc) >= oggi) continue;
      string sym = OrderSymbol();
      RefreshRates();
      double prezzo = (OrderType() == OP_BUY) ? MarketInfo(sym, MODE_BID) : MarketInfo(sym, MODE_ASK);
      ResetLastError();
      if(!OrderClose(OrderTicket(), OrderLots(), NormalizeDouble(prezzo, (int)MarketInfo(sym, MODE_DIGITS)), Slippage, clrNONE))
         Print("LioEA: chiusura ", sym, " non passata, errore ", GetLastError());
      else
         Print("LioEA: chiuso ", sym);
     }
  }

bool MandaRisultati(datetime g)
  {
   int oggi = GiornoNum(g), sc = ScartoServer(), righe = 0;
   string corpo = "";
   for(int i = OrdersHistoryTotal() - 1; i >= 0; i--)
     {
      if(!OrderSelect(i, SELECT_BY_POS, MODE_HISTORY) || !E_Nostro()) continue;
      if(GiornoNum(OrderOpenTime() - sc) != oggi) continue;
      string sym = OrderSymbol();
      int cifre = (int)MarketInfo(sym, MODE_DIGITS);
      double punto = MarketInfo(sym, MODE_POINT);
      double pip = (cifre == 3 || cifre == 5) ? punto * 10 : punto;
      double verso = (OrderType() == OP_BUY) ? 1.0 : -1.0;
      double pips = (pip > 0) ? verso * (OrderClosePrice() - OrderOpenPrice()) / pip : 0;
      string cross = sym;
      if(StringLen(Suffisso) > 0) StringReplace(cross, Suffisso, "");
      corpo += cross + ";" + (OrderType() == OP_BUY ? "LONG" : "SHORT") + ";" + DoubleToString(OrderLots(), 2) + ";" +
               OraTxt(OrderOpenTime() - sc) + ";" + DoubleToString(OrderOpenPrice(), cifre) + ";" +
               OraTxt(OrderCloseTime() - sc) + ";" + DoubleToString(OrderClosePrice(), cifre) + ";" +
               DoubleToString(pips, 1) + ";" + DoubleToString(OrderProfit(), 2) + ";" + DoubleToString(OrderSwap(), 2) + ";" +
               DoubleToString(OrderCommission(), 2) + ";" + AccountCurrency() + ";" + Etichetta() + "\n";   // S93: 13a colonna Lio/Lio2/Ore
      righe++;
     }
   if(righe == 0) { statoUscita = "nessun trade oggi"; return(true); }
   if(TimeLocal() - ultimoEsiti < 60) return(false);
   ultimoEsiti = TimeLocal();
   string risposta;
   if(!Http("POST", UrlWorker + "/esiti?k=" + Chiave + "&date=" + GiornoTxt(g), corpo, risposta))
     { statoUscita = "risultati non mandati: " + risposta; Print("LioEA: ", statoUscita); return(false); }
   statoUscita = IntegerToString(righe) + " trade chiusi, risultati mandati";
   Print("LioEA: ", statoUscita);
   return(true);
  }

// S77 (24/11/2026): il 23/11 il VPS si e' riavviato da solo e l'EA e' rimasto fermo senza che nessuno
// lo sapesse. Ogni MinutiSegnoDiVita minuti l'EA chiama il Worker; se il Worker non lo sente, avvisa Edu.
void SegnoDiVita(datetime g)
  {
   if(MinutiSegnoDiVita <= 0 || g - ultimoVivo < MinutiSegnoDiVita * 60) return;
   ultimoVivo = g;
   string risposta = "";
   if(!Http("GET", UrlWorker + "/vivo?k=" + Chiave + "&aperti=" + IntegerToString(ContaAperti()), "", risposta))
      Print("LioEA: segno di vita non mandato: ", risposta);
  }

// S102 (1.33): VOLUME ORARIO. Righe "CROSS;AAAAMMGG;v0,v1,...,v23" (giorno e ore DEL SERVER; in testa SCARTO=secondi fra server e GMT).
// Le barre H1 di [da, a) del simbolo; stringa vuota se MT4 non ha barre in quel periodo.
string RigheVolumi(string sym, string cross, datetime da, datetime a)
  {
   string out = "";
   if(!SymbolSelect(sym, true)) return(out);
   ResetLastError();
   int n = iBars(sym, PERIOD_H1);
   if(n <= 0) return(out);
   int i = iBarShift(sym, PERIOD_H1, da, false);
   if(i < 0 || i >= n) i = n - 1;
   long v[24];
   int giorno = 0, k;
   bool pieno = false;
   for(; i >= 0; i--)
     {
      datetime t = iTime(sym, PERIOD_H1, i);
      if(t < da) continue;
      if(t >= a) break;
      int gn = GiornoNum(t);
      if(gn != giorno)
        {
         if(pieno)
           {
            out += cross + ";" + IntegerToString(giorno) + ";";
            for(k = 0; k < 24; k++) out += IntegerToString(v[k]) + (k < 23 ? "," : "\n");
           }
         for(k = 0; k < 24; k++) v[k] = 0;
         giorno = gn;
         pieno = false;
        }
      v[TimeHour(t)] = iVolume(sym, PERIOD_H1, i);
      pieno = true;
     }
   if(pieno)
     {
      out += cross + ";" + IntegerToString(giorno) + ";";
      for(k = 0; k < 24; k++) out += IntegerToString(v[k]) + (k < 23 ? "," : "\n");
     }
   return(out);
  }

// una richiesta per volta: prima i volumi del giorno (ultimi 3 giorni, tutti i cross), poi lo storico un cross e un anno per volta
void Volumi(datetime g, int oggi, bool festivo)
  {
   if(!MandaVolumi) return;
   int minuti = TimeHour(g) * 60 + TimeMinute(g);
   if(!festivo && minuti < OraUscitaGMT * 60 + 10) { if(minuti < 60) statoVolumi = "in attesa"; return; }   // nei giorni di mercato solo dopo l'uscita
   if(TimeLocal() - ultimoVolumi < 40) return;
   string cr[];
   int nc = StringSplit(CrossVolumi, ',', cr), j;
   if(nc <= 0) return;
   string testa = "SCARTO=" + IntegerToString(ScartoServer()) + ";" + GiornoTxt(g) + "\n", corpo, risposta;
   if(!festivo && (int)GlobalVariableGet(GV_P + "volumi") != oggi)
     {
      ultimoVolumi = TimeLocal();
      corpo = testa;
      datetime ora = TimeCurrent();
      for(j = 0; j < nc; j++) corpo += RigheVolumi(cr[j] + Suffisso, cr[j], ora - 4 * 86400, ora + 86400);
      if(Http("POST", UrlWorker + "/volumi?k=" + Chiave + "&nome=" + GiornoTxt(g), corpo, risposta))
        { GlobalVariableSet(GV_P + "volumi", oggi); statoVolumi = "mandati quelli di oggi"; Print("LioEA: volumi di oggi mandati"); }
      else { statoVolumi = "non mandati: " + risposta; Print("LioEA: volumi ", statoVolumi); }
      return;
     }
   int annoOra = TimeYear(TimeCurrent());
   for(j = 0; j < nc; j++)
      for(int y = AnnoInizioVolumi; y <= annoOra; y++)
        {
         string gv = GV_P + "vs_" + cr[j] + "_" + IntegerToString(y);
         if((int)GlobalVariableGet(gv) == RimandaStoricoVolumi + 1) continue;
         string righe = RigheVolumi(cr[j] + Suffisso, cr[j], StringToTime(IntegerToString(y) + ".01.01 00:00"), StringToTime(IntegerToString(y + 1) + ".01.01 00:00"));
         if(StringLen(righe) == 0) continue;                         // MT4 non ha (ancora) barre di quell'anno: si riguarda al prossimo giro
         ultimoVolumi = TimeLocal();
         if(Http("POST", UrlWorker + "/volumi?k=" + Chiave + "&nome=storico_" + cr[j] + "_" + IntegerToString(y), testa + righe, risposta))
           { GlobalVariableSet(gv, RimandaStoricoVolumi + 1); statoVolumi = "storico " + cr[j] + " " + IntegerToString(y) + " mandato"; Print("LioEA: volumi, ", statoVolumi); }
         else { statoVolumi = "storico non mandato: " + risposta; Print("LioEA: volumi ", statoVolumi); }
         return;
        }
   if(StringFind(statoVolumi, "non mandat") < 0) statoVolumi = "fatto (oggi e lo storico che MT4 ha)";
  }

void OnTimer()
  {
   datetime g = TimeGMT();
   int gs = TimeDayOfWeek(g), oggi = GiornoNum(g), minuti = TimeHour(g) * 60 + TimeMinute(g);
   SegnoDiVita(g);                                       // S77: anche il sabato e la domenica
   if(gs == 0 || gs == 6) { statoEntrata = "fine settimana"; statoUscita = "fine settimana"; Volumi(g, oggi, true); Mostra(); return; }
   if((int)GlobalVariableGet(GV_E) != oggi && minuti < OraEntrataGMT * 60) statoEntrata = "in attesa";
   if((int)GlobalVariableGet(GV_R) != oggi && minuti < OraUscitaGMT * 60) statoUscita = "in attesa";
   if((int)GlobalVariableGet(GV_E) == oggi && statoEntrata == "in attesa") statoEntrata = "fatto";

   Chiudi(true, oggi);                                   // sicurezza: trade rimasti aperti da un giorno prima
   StopSegue();                                          // 1.34: anche dal timer (OnTick arriva solo dal cross del grafico)

   if(minuti >= OraUscitaGMT * 60)
     {
      if(ContaAperti() > 0) Chiudi(false, oggi);
      if(ContaAperti() == 0 && (int)GlobalVariableGet(GV_R) != oggi)
         if(MandaRisultati(g)) GlobalVariableSet(GV_R, oggi);
     }
   else if(minuti >= OraEntrataGMT * 60 && minuti < OraEntrataGMT * 60 + MinutiFinestraEntrata &&
           (int)GlobalVariableGet(GV_E) != oggi)
      Entra(g, OraEntrataGMT);
   else if(TimeHour(g) > OraEntrataGMT && TimeHour(g) <= UltimaOraIngressoGMT && TimeMinute(g) < MinutiFinestraEntrata &&
           (int)GlobalVariableGet(GVh(TimeHour(g))) != oggi)
      Entra(g, TimeHour(g));                             // S95: trade con l'ora d'ingresso dopo l'01
   else if(minuti >= OraEntrataGMT * 60 + MinutiFinestraEntrata && (int)GlobalVariableGet(GV_E) != oggi &&
           StringFind(statoEntrata, "finestra chiusa") < 0)
      statoEntrata = "finestra chiusa: oggi non si entra (" + statoEntrata + ")";
   if(minuti < OraEntrataGMT * 60) statoSeconda = "nessuna";
   if(minuti < OraUscitaGMT * 60) Seconda(g, oggi);      // S79: seconda entrata sul ritracciamento
   if(minuti < OraUscitaGMT * 60) Giro(g, oggi);         // S99: ribaltamento sul dato USA
   if(minuti < 60) statoGiro = "nessuno";
   if(minuti < 60) statoOre = "nessuna";
   if(ContaAperti() == 0 || minuti < OraUscitaGMT * 60) Volumi(g, oggi, false);   // S102: solo dati, dopo l'uscita
   Mostra();
  }
//+------------------------------------------------------------------+
