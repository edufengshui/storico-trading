import re
D='/home/claude/storico-trading/dlr_lavoro/'
m=open(D+'messaggio_controlla_campione.js',encoding='utf8').read().split('\n')
s=open(D+'metodo_s105.js',encoding='utf8').read().split('\n')
c=open(D+'combinazione_incrociata.js',encoding='utf8').read().split('\n')
# --- letture
i0=next(i for i,l in enumerate(m) if l.startswith("const P='Zi Chou"))
i1=next(i for i,l in enumerate(m) if l.startswith('module.exports'))
let='\n'.join(m[i0:i1])
old="function leggi(date,seed){const p=date.split('-').map(Number),hb=BR[(seed-1)%12];const c=A.buildChartFromForexSeed(Date.UTC(p[0],p[1]-1,p[2]),0,hb);if(!c||!c.fourLessons)return null;"
assert let.count(old)==1
let=let.replace(old,"function leggi(date,seed){const p=date.split('-').map(Number),hb=BR[(seed-1)%12];return leggiCarta(DLRAPI().buildChartFromForexSeed(Date.UTC(p[0],p[1]-1,p[2]),0,hb),hb);}\nfunction leggiCarta(c,hb){if(!c||!c.fourLessons)return null;")
assert 'process.env.GENMESE' in let
let=let.replace('process.env.','ENV.')
assert 'require' not in let and 'fs.' not in let
# --- metodo
j0=next(i for i,l in enumerate(s) if l.startswith("const P='Zi Chou"))
j1=next(i for i,l in enumerate(s) if l.startswith('module.exports'))
met='\n'.join(s[j0:j1])
old2="function metodo(d,seed){const z=leggi(d,seed);if(!z)return null;"
assert met.count(old2)==1
met=met.replace(old2,"function metodoZ(z){if(!z)return null;")
old3="require('./combinazione_incrociata.js').incroci(z)"
assert met.count(old3)==1
met=met.replace(old3,'incroci(z)').replace('process.env.','ENV.')
assert 'require' not in met and 'process' not in met
# --- incroci
k0=next(i for i,l in enumerate(c) if l.startswith('const PY='))
k1=next(i for i,l in enumerate(c) if l.startswith('module.exports'))
inc='\n'.join(c[k0:k1]); assert 'require' not in inc and 'process' not in inc
out='''// DLR NUOVO (S116, 29/12/2026) — il metodo Da Liu Ren "ospite = trend, casa = chi resiste" dettato da Edu il 15-16/12/2026
// (ospite = stelo del giorno, letture 1 e 2; casa = ramo del giorno, letture 3 e 4; campioni, flusso, Brothers-Wealth, tre messaggi,
// trigoni, generale del mese, combinazione incrociata, ritirata, ora del seme). EDU 29/12/2026: "sostituisci dentro Lio il vecchio DLR
// con il nuovo anche se al momento questo e' ancora incompleto". Questo file e' la copia per il software del codice di ricerca
// storico-trading/dlr_lavoro (messaggio_controlla_campione.js + metodo_s105.js + combinazione_incrociata.js), GENERATA da
// dlr_lavoro/genera_dlr_nuovo.py: le regole si cambiano la' e poi si rigenera. Salta (nessun verso): Fu Yin, Fan Yin, squadre identiche.
// Uso: DLRNuovo.metodoCarta(carta di daliuren.js, ramo dell'ora del seme) -> z, con z.esito = 'segue' | 'non' | 'salta' | 'pari';
//      DLRNuovo.dir(z, trend) -> 'LONG' | 'SHORT' | null;  DLRNuovo.metodo(data, seme) per le misure.
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory(root);
  else root.DLRNuovo = factory(root);
}(typeof self !== 'undefined' ? self : this, function (root) {
  var ENV = (typeof process !== 'undefined' && process.env) ? process.env : {};
  var DLRAPI = function () { return (root && root.XKDGDaLiuRen) || (typeof window !== 'undefined' && window.XKDGDaLiuRen) || (typeof global !== 'undefined' && global.XKDGDaLiuRen) || require('./daliuren.js'); };
  var BR = '子丑寅卯辰巳午未申酉戌亥';
  var LETTURE = (function () {
'''+let+'''
return { leggi: leggi, leggiCarta: leggiCarta };
  })();
  var incroci = (function () { const n=x=>x.replace('(V)','');
'''+inc+'''
return incroci;
  })();
  var METODO = (function () {
'''+met+'''
return metodoZ;
  })();
  function dir(z, trend) { if (!z || (trend !== 'LONG' && trend !== 'SHORT')) return null; return z.esito === 'segue' ? trend : z.esito === 'non' ? (trend === 'LONG' ? 'SHORT' : 'LONG') : null; }
  return { metodoCarta: function (c, hb) { return METODO(LETTURE.leggiCarta(c, hb)); }, metodo: function (d, seed) { return METODO(LETTURE.leggi(d, seed)); }, leggi: LETTURE.leggi, incroci: incroci, dir: dir };
}));
'''
open('/home/claude/trading/dlr_nuovo.js','w',encoding='utf8').write(out)
print('scritto',len(out))
