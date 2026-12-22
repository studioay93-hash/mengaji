"""Bina data/ daripada sumber asal. Guna: python3 -I bina_data.py <folder-sumber> <folder-app>
Sumber: npm @quran.ws/text 0.1.0 (teks KFGQPC Hafs), react-native-quran-tajweed 0.1.3 (tag tajwid Quran.com),
quran-meta 7.1.0 (nama surah Melayu), terjemahan Basmeih (Tanzil.net)."""
import json,re,sys,difflib,unicodedata,collections,pathlib
S,OUT=map(pathlib.Path,sys.argv[1:3])
H=json.load(open(S/'x_quran.ws-text-0.1.0/package/data/hafs.json'))
ms={(v['chapter'],v['verse']):v['text'] for v in json.load(open(S/'ms.json'))['quran']}
names=re.findall(r'^\t\["(.+?)", "(.+?)"\]',next((S/'x_quran-meta-7.1.0/package/dist').glob('surah.ms*.js')).read_text(),re.M)
assert len(names)==114
W=H['words'][:]
for pos,t in H['marks']:
    m=H['mark_types'][t]
    W[pos]= m['sign']+' '+W[pos] if m['side']=='before' else W[pos]+m['sign']
def norm(c):
    if c in 'آأإٱاٲٳ': return 'ا'
    if c in 'ىيئ': return 'ي'
    if c in 'ؤو': return 'و'
    return c
def isbase(c): return unicodedata.category(c)=='Lo' and c!='ـ'
A=H['ayah_starts']+[len(W)]
stats=collections.Counter(); bad=[]
gi=0; index=[]; allr=collections.Counter()
for s in range(1,115):
    tj=json.load(open(S/f'x_react-native-quran-tajweed-0.1.3/package/src/data/surah_{s:03d}.json'))['ayahs']
    n=H['surahs'][s-1]['ayah_count']; assert len(tj)==n
    ay=[]
    for i in range(n):
        ws=W[A[gi]:A[gi+1]]; text=' '.join(ws)
        # kluster huruf dalam teks mushaf
        cl=[]
        for p,c in enumerate(text):
            if isbase(c): cl.append([p,p+1,norm(c)])
            elif cl and c not in ' ۞ۖۗۘۙۚۛۜ۩' and cl[-1][1]==p: cl[-1][1]=p+1
        # huruf asas dalam teks bertanda
        tb=[];seg=[]
        for t,rules in tj[i]['s']:
            st=len(tb); hits=set()
            for c in t:
                if isbase(c): tb.append(norm(c)); hits.add(len(tb)-1)
            if not hits and len(tb): hits={len(tb)-1}
            for r in rules:
                if r<17 and hits: seg.append((r,min(hits),max(hits)))
        a=[c[2] for c in cl]; mp={}
        if a==tb: mp={k:k for k in range(len(a))}; stats['sama']+=1
        else:
            for op in difflib.SequenceMatcher(None,tb,a,autojunk=False).get_matching_blocks():
                for k in range(op.size): mp[op.a+k]=op.b+k
            stats['beza']+=1; bad.append((s,i+1,len(a),len(tb),len(mp)))
        R=set()
        starts=[0]
        for w in ws: starts.append(starts[-1]+len(w)+1)
        for r,x,y in seg:
            if r==3: continue
            if x not in mp or y not in mp: stats['tag gugur']+=1; continue
            # kecilkan julat kepada huruf yang benar-benar menanggung hukum
            i0,i1=mp[x],mp[y]; span=range(i0,i1+1); T=lambda k:text[cl[k][0]:cl[k][1]]
            if r in(5,6):
                pick=[k for k in [*span,i1+1] if k<len(cl) and 'ٓ' in T(k)]
            elif r==4: pick=[k for k in span if cl[k][2] in 'اوي' or 'ٰ' in T(k)]
            elif r==14: pick=[k for k in [*span,i0-1] if k>=0 and 'ۢ' in T(k)]
            elif r in(9,12): pick=[k for k in [*span,i0-1] if k>=0 and (T(k)[0]=='ن' and 'ّ' not in T(k)) or re.search('[ًࣰٌࣱٍࣲ]',T(k))]
            else: pick=list(span)
            if not pick:
                stats[f'tag {r} tanpa huruf']+=1
                if r==4: continue
                pick=list(span)
            if r in(4,5,6,9,12,14): pick=pick[:1]
            b,e=cl[pick[0]][0],cl[pick[-1]][1]
            if r==5:   # asingkan wajib muttasil (5) daripada jaiz munfasil (20)
                wi=max(k for k in range(len(ws)) if starts[k]<=b); w=ws[wi].replace('۞ ','')
                off=b-starts[wi]
                tail=text[e:starts[wi+1]-1].replace('اْ','')
                if not any(isbase(c) or c in 'ٔٴ' for c in tail) or (off<=2 and re.match('^[وفأ]?َ?(يَٰٓ|هَٰٓ)',w)): r=20
            R.add((b,e,r)); allr[r]+=1
        key=(s,i+1); assert ms[key]
        ay.append({'t':text,'r':sorted(R),'m':ms[key].strip()}); gi+=1
    json.dump({'n':s,'a':ay},open(OUT/f'data/{s}.json','w'),ensure_ascii=False,separators=(',',':'))
    index.append([names[s-1][0],names[s-1][1],n,H['surahs'][s-1]['name_ar'],H['surahs'][s-1]['revelation']])
json.dump(index,open(OUT/'data/surah.json','w'),ensure_ascii=False,separators=(',',':'))
assert gi==6236
print(stats,allr); print(len(bad),bad[:15],[b for b in bad if b[4]<min(b[2],b[3])*.95][:20])
