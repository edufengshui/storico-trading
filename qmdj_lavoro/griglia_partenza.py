# 30/11/2026 (Edu: "ad ogni apertura diamo per scontato che tutti i corridori partano da zero... un meccanismo simile alla formula 1:
# chi vince di piu' le prove libere guadagna le prime posizioni alla partenza"). Prove libere = gli ultimi N giorni dello stesso cross.
# 1) il trend: se negli ultimi N giorni il mercato ha seguito il trend, oggi segue di piu'?  2) Lio: se negli ultimi N trade ha vinto, oggi vince di piu'?
# 3) tutti i cross insieme: se IERI il trend ha vinto sulla maggioranza dei cross, oggi segue di piu'?
# Base /tmp/dump.json (misura_vivo). Uso: python3 qmdj_lavoro/griglia_partenza.py
import json
D=sorted([x for x in json.load(open('/tmp/dump.json')) if x.get('trend') and x.get('real')],key=lambda x:x['date'])
R={}
def add(k,x,ok):
    g=R.setdefault(k,[[0,0],[0,0]])[0 if x['date']<'2024' else 1]; g[0]+=1; g[1]+=ok
byc={}; byd={}
for x in D: byc.setdefault(x['cross'],[]).append(x); byd.setdefault(x['date'],[]).append(x)
for c,L in byc.items():
    for i,x in enumerate(L):
        ok=int(x['real']==x['trend'])
        for N in (3,5):
            if i<N: continue
            P=L[i-N:i]
            if any(p['trend']!=x['trend'] for p in P): add('1 trend, ultimi %d giorni: trend appena girato'%N,x,ok); continue
            n=sum(p['real']==p['trend'] for p in P)
            add('1 trend, ultimi %d giorni: seguito %s'%(N,'%d volte'%n),x,ok)
    LL=[x for x in L if x.get('liv')=='LI' and x.get('liDir')]
    for i,x in enumerate(LL):
        w=int(x['liDir']==x['real'])
        for N in (3,5):
            if i<N: continue
            n=sum(p['liDir']==p['real'] for p in LL[i-N:i]); add('2 Lio, ultimi %d trade sul cross: vinti %d'%(N,n),x,w)
ds=sorted(byd)
for i in range(1,len(ds)):
    P=byd[ds[i-1]]
    if len(P)<4: continue
    q=sum(p['real']==p['trend'] for p in P)/len(P); lab='3 ieri il trend ha vinto su '+('meno di un terzo dei cross' if q<1/3 else 'oltre due terzi dei cross' if q>2/3 else 'circa meta\' dei cross')
    for x in byd[ds[i]]: add(lab,x,int(x['real']==x['trend']))
    PL=[p for p in P if p.get('liv')=='LI' and p.get('liDir')]
    if len(PL)>=3:
        ql=sum(p['liDir']==p['real'] for p in PL)/len(PL); lab='4 ieri Lio ha vinto '+('meno di un terzo dei trade' if ql<1/3 else 'oltre due terzi dei trade' if ql>2/3 else 'circa meta\' dei trade')
        for x in byd[ds[i]]:
            if x.get('liv')=='LI' and x.get('liDir'): add(lab,x,int(x['liDir']==x['real']))
f=lambda g:(('%.1f'%(100*g[1]/g[0])) if g[0] else '-').rjust(5)+'% ('+str(g[0]).rjust(4)+')'
for k in sorted(R): print(k.ljust(58),f(R[k][0]),'·',f(R[k][1]))
