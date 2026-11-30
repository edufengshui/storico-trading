# 30/11/2026 (Edu, EURUSD in forte discesa: "un trend ribassista cosi' forte non aumenta il punteggio dello ZF verso lo short?").
# Forza del trend alla vigilia: pendenza dell'EMA 12 dei prezzi di chiusura (ultimi 5 giorni) e eta' del trend (giorni dall'ultimo giro
# dell'EMA), in unita' di escursione giornaliera mediana (60 giorni). Il mercato segue di piu' quando il trend e' forte?
# E Lio quando va CONTRO un trend forte? Base /tmp/dump.json (misura_vivo). Uso: python3 qmdj_lavoro/forza_trend.py
import json,statistics as S
H=json.load(open('full1h.json'))['crosses']; D=[x for x in json.load(open('/tmp/dump.json')) if x.get('trend') and x.get('real')]
F={}
for c,B in H.items():
    days={}
    for b in B: days.setdefault(b['t'][:10],[]).append(b)
    ds=sorted(days); cl=[days[d][-1]['c'] for d in ds]; rg=[max(max(b['o'],b['c']) for b in days[d])-min(min(b['o'],b['c']) for b in days[d]) for d in ds]
    k=2/13; e=[cl[0]]
    for v in cl[1:]: e.append(e[-1]+k*(v-e[-1]))
    for i in range(61,len(ds)):
        u=S.median(rg[i-60:i]); sl=(e[i-1]-e[i-6])/u; j=i-1; sg=1 if e[i-1]>e[i-2] else -1; age=0
        while j>1 and (1 if e[j]>e[j-1] else -1)==sg: age+=1; j-=1
        F[c+ds[i]]=(sl,age,(cl[i-1]-e[i-1])/u)
R={}
def add(k,x,ok):
    g=R.setdefault(k,[[0,0],[0,0]])[0 if x['date']<'2024' else 1]; g[0]+=1; g[1]+=ok
for x in D:
    f=F.get(x['cross']+x['date'])
    if not f: continue
    s=1 if x['trend']=='LONG' else -1; sl=f[0]*s; age=f[1]; ok=int(x['real']==x['trend'])
    if sl<=0: fs='0 EMA non ancora girata col trend'
    else: fs='1 debole (<0,5)' if sl<.5 else '2 media (0,5-1)' if sl<1 else '3 forte (1-1,5)' if sl<1.5 else '4 molto forte (>1,5)'
    add('A pendenza '+fs,x,ok)
    add('B eta\' '+('1 fino a 3 giorni' if age<=3 else '2 da 4 a 8' if age<=8 else '3 da 9 a 15' if age<=15 else '4 oltre 15'),x,ok)
    if sl>=1 and age>=9: add('C forte E vecchio (pendenza >=1, eta\' >=9)',x,ok)
    if x.get('liv')=='LI' and x.get('liDir'):
        w=int(x['liDir']==x['real']); contro=x['liDir']!=x['trend']
        add('D Lio '+('CONTRO' if contro else 'CON')+' il trend | '+('forte (>=1)' if sl>=1 else 'non forte'),x,w)
        if contro: add('E Lio CONTRO, '+x.get('liForza','?')+' | '+('trend forte' if sl>=1 else 'trend non forte'),x,w)
f=lambda g:(('%.1f'%(100*g[1]/g[0])) if g[0] else '-').rjust(5)+'% ('+str(g[0]).rjust(4)+')'
for k in sorted(R): print(k.ljust(52),f(R[k][0]),'·',f(R[k][1]))
print('EURUSD oggi:',F.get('EURUSD2026-10-16'), 'ultimo giorno coi dati')
