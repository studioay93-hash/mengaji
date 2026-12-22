"""Pilih perkataan latihan & contoh tajwid sebenar daripada data/ -> data/latihan.json"""
import json,re,sys,pathlib,collections
D=pathlib.Path(sys.argv[1])/'data'
SR=[1]+list(range(114,77,-1))
Q={s:json.load(open(D/f'{s}.json'))['a'] for s in SR}
M=dict(zip('ءأإؤئبتثجحخدذرزسشصضطظعغفقكلمنهويةى',"' ' ' ' ' b t ts j ḥ kh d dz r z s sy ṣ ḍ ṭ ẓ ʿ gh f q k l m n h w y t y".split()))
V={'َ':'a','ِ':'i','ُ':'u'}; T={'ً':'an','ٌ':'un','ٍ':'in','ࣰ':'an','ࣱ':'un','ࣲ':'in'}
def rumi(w):
    o='';i=0
    while i<len(w):
        c=w[i]
        if c=='ا':
            if o.endswith('an'): pass
            elif o.endswith('a'): o+='a'
            else: return None
            i+=1; continue
        if c=='ٰ':
            if not o.endswith('a'): return None
            o+='a'; i+=1; continue
        if c not in M: return None
        j=i+1; m=''
        while j<len(w) and w[j] in 'ّۡ' or j<len(w) and (w[j] in V or w[j] in T): m+=w[j]; j+=1
        k=M[c]
        if m=='' :
            if c=='و' and o.endswith('u'): o+='u'
            elif c=='ي' and o.endswith('i'): o+='i'
            elif c=='ى' and o.endswith('a') and w[j:j+1]=='ٰ': pass
            elif c=='ى' and o.endswith('an'): pass
            else: return None
        else:
            if 'ّ' in m: k=k+k
            o+=k+''.join(V.get(x,T.get(x,'')) for x in m)
        i=j
    return o[1:] if o[0] in "'" else o
B='[ءأإؤئبتثجحخدذرزسشصضطظعغفقكلمنهوية]'; v='[َُِ]'; tn='[ًࣰٌࣱٍࣲ]'
pat={'baris':f'^({B}{v}){{3}}$','tanwin':f'^({B}{v}){{1,3}}{B}{tn}ا?$','sukun':f'^({B}{v}{B}ۡ({B}{v}){{1,2}}|{B}{v}{B}{v}{B}ۡ{B}{v}|{B}{v}{B}ۡ)$',
 'sabdu':f'^({B}{v}){{1,2}}{B}ّ{v}({B}{v}|{B}ۡ)?$','mad':f'^({B}{v}|{B}َا|{B}َٰ|{B}ِي|{B}ُو){{2,4}}$'}
words=collections.defaultdict(list);seen=set()
allw=[]
for s in SR:
    for ai,a in enumerate(Q[s]):
        toks=a['t'].replace('۞ ','').split(' ')
        for wi,w in enumerate(toks):
            c=re.sub('[ۖۗۘۙۚۛۜ۩]','',w); allw.append((c,s,ai+1,wi+1,w))
            if c in seen or 'لِلَّهِ' in c or c=='هِيَ' or c.endswith(('يَ','وَ')) and 'َا' not in c and 'َٰ' not in c: continue
            for k,p in pat.items():
                if re.match(p,c):
                    if k=='mad' and not re.search('َا|َٰ|ِي|ُو$|ُو'+B,c): continue
                    r=rumi(c)
                    if r: words[k].append([c,r,s,ai+1,wi+1]); seen.add(c)
                    break
out={}
for k,l in words.items():
    u=[];rs=set()
    for x in l:
        if x[1] not in rs: rs.add(x[1]);u.append(x)
    out[k]=u[:40]; print(k,len(l),[(x[0],x[1]) for x in u[:40]])
# contoh setiap huruf: permulaan, tengah, akhir
H='ابتثجحخدذرزسشصضطظعغفقكلمنوهءي'
bases=lambda w:[c for c in w if re.match('[ء-يٱ]',c)]
ex={}
for h in H:
    al={'ا':'ا','ء':'ءأإؤئ','ه':'ه','ت':'ت'}.get(h,h); r=[]
    for pos in (0,1,2):
        cand=[]
        for c,s,a,w,_ in allw:
            b=bases(c)
            if not 3<=len(b)<=5 or 'ٱ' in c or 'ٓ' in c: continue
            ok=(b[0] in al if pos==0 else b[-1] in al if pos==2 else any(x in al for x in b[1:-1]))
            if h=='ا' and pos==2: ok=c.endswith('َا')
            if ok and c not in [z[0] for z in r if z]: cand.append((len(c),SR.index(s),a,w,c,s))
        if cand: m=min(cand); r.append([m[4],m[5],m[2],m[3]])
        else: r.append(None)
    ex[h]=r; print(h,[x and x[0] for x in r])
# contoh hukum: frasa (perkataan terlibat + seterusnya)
LA=lambda ph,b,e: e-b>1 and ph[b]=='ل' and ph[e:e+1]=='ا'  # ligatur lam-alif sukar diwarnakan
def ctx(a,b,e,both):
    t=a['t']; st=t.rfind(' ',0,b)+1; en=t.find(' ',e); en=len(t) if en<0 else en
    if both=='prev' and st>0: st=t.rfind(' ',0,st-1)+1
    if both=='next' and en<len(t): n=t.find(' ',en+1); en=len(t) if n<0 else n
    return st,en
rules=collections.defaultdict(list)
N={9:'next',10:'next',14:'next',11:'prev',12:'prev',13:'prev',20:'next'}
for s in SR:
    for ai,a in enumerate(Q[s]):
        for b,e,r in a['r']:
            if r in(0,2,15,16): continue
            if r==4 and a['t'].find(' ',e)>=0: continue
            cl=a['t'][b:e]; mode=N.get(r)
            nun=cl[0]=='ن' and 'ّ' not in cl or re.search('[ًࣰٌࣱٍࣲۢ]',cl)
            if r in(11,12): mode='next' if nun and 'ّ' not in cl else 'prev'
            if mode=='next' and re.search('[ء-غف-هو]|ي',a['t'][e:].split(' ')[0].replace('اْ','').rstrip('اى')): mode=None
            st,en=ctx(a,b,e,mode)
            ph=a['t'][st:en]
            if '۞' in ph or 'جِاْيٓ' in ph: continue
            if r in(9,10,14) and ' ' not in a['t'][b:e] and e>=len(a['t'])-1: continue
            wi=len(a['t'][:st].replace('۞ ','').split(' '))
            nw=len(ph.split(' '))
            if not LA(ph,b-st,e-st) and ph not in [x[0] for x in rules[r]]: rules[r].append([ph,b-st,e-st,s,ai+1,wi,nw])
# izhar halqi: nun mati / tanwin sebelum huruf halqi; izhar syafawi; lam qamariyah
def add(k,ph,b,e,s,ai,st,t):
    wi=len(t[:st].replace('۞ ','').split(' '))
    if '۞' not in ph and not LA(ph,b,e) and ph not in [x[0] for x in rules[k]]: rules[k].append([ph,b,e,s,ai+1,wi,len(ph.split(' '))])
for s in SR:
    for ai,a in enumerate(Q[s]):
        t=a['t']
        for m in re.finditer(r'(نۡ)[ ]?[ءأإهعحغخ]|(\S[ًٌٍ])[اى]? [ءأإهعحغخ]',t):
            g=1 if m.group(1) else 2; b,e=m.span(g); st,_=ctx(a,b,e,None); _,en=ctx(a,b,m.end(),None); add('izhar',t[st:en],b-st,e-st,s,ai,st,t)
        for m in re.finditer(r'(مۡ) ?[^بم ۖۗۘۙۚۛۜ۩]',t):
            b,e=m.span(1); st,_=ctx(a,b,e,None); _,en=ctx(a,b,m.end(),None); add('izharsy',t[st:en],b-st,e-st,s,ai,st,t)
        for m in re.finditer(r'ٱ(لۡ)[ءأإبغحجكوخفعقيمه]',t):
            b,e=m.span(1); st,en=ctx(a,b,e,None); add('qamar',t[st:en],b-st,e-st,s,ai,st,t)
for k,l in rules.items(): print(k,len(l),[(x[0],x[0][x[1]:x[2]]) for x in l[:7]])
json.dump({'kata':out,'huruf':ex,'hukum':{str(k):l[:30] for k,l in rules.items()}},open(D/'latihan.json','w'),ensure_ascii=False,separators=(',',':'))
