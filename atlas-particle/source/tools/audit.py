import json,glob,os,re,unicodedata,collections
def strip(n):
    n=unicodedata.normalize('NFD',n);n=''.join(c for c in n if not unicodedata.combining(c)).lower()
    return n.replace('ł','l').replace('ø','o').replace('đ','d').replace('ß','ss')
def key(n):
    p=[x for x in re.split(r'[\s.\-]+',strip(n)) if x]; return (p[-1],p[0][0]) if p else ('','')
geo=json.load(open('countries.geojson',encoding='utf8'))
G={}
for f in geo['features']:
    G[f['properties'].get('ADM0_A3')]=f['geometry']
def inpoly(pt,geom):
    x,y=pt
    polys=geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']]
    for poly in polys:
        ring=poly[0];ins=False;j=len(ring)-1
        for i in range(len(ring)):
            xi,yi=ring[i][:2];xj,yj=ring[j][:2]
            if (yi>y)!=(yj>y) and x<(xj-xi)*(y-yi)/(yj-yi+1e-12)+xi: ins=not ins
            j=i
        if ins: return True
    return False
VN=re.compile(r'lỏng|máy dò|vật chất tối|sóng hấp dẫn|hạt Higgs|bức xạ|phổ kế|nhiệt lượng kế|buồng chiếu|gia tốc plasma|lượng tử sắc động|sắc động học|siêu đối xứng|lưới|hạt nhân nặng|ion nặng',re.I)
GLOB=collections.defaultdict(set);rows=[];issues=collections.defaultdict(list)
for fn in sorted(glob.glob('countries/*.json')):
    iso=os.path.basename(fn)[:3];d=json.load(open(fn,encoding='utf8'))
    ni=npeo=unk=0;cov=collections.Counter();names=collections.defaultdict(set)
    for c in d['cities']:
        g=G.get(iso)
        if g and not inpoly(c['coordinates'],g): issues[iso].append('city outside shape: %s %s'%(c['city'],c['coordinates']))
        for i in c['institutions']:
            ni+=1;cov[i.get('coverage','full')]+=1
            if not i.get('units'): issues[iso].append('no units: '+i['name'][:60])
            for t in [i.get('research','')]+[u.get('topics','') for u in i['units']]:
                m=VN.search(t or '')
                if m: issues[iso].append('VN term "%s": %s'%(m.group(0),i['name'][:40]))
            seen=set()
            for u in i['units']:
                ppl=u.get('researchers',{}).get('people',[])
                if not ppl: issues[iso].append('empty unit: %s / %s'%(i['name'][:40],u['name'][:40]))
                for p in ppl:
                    n=p['name'];npeo+=1
                    if re.search(r'Chưa rõ',p.get('role','')): unk+=1
                    if re.search(r'[0-9ˇ\[\]()@]|^\W|\W$',n): issues[iso].append('odd name: %r'%n)
                    names[key(n)].add(n);GLOB[key(n)].add(iso+':'+i['name'][:25])
    for k,v in names.items():
        if len(v)>1: issues[iso].append('variant spellings: '+' / '.join(sorted(v)))
    rows.append((iso,len(d['cities']),ni,npeo,unk,dict(cov)))
print('ISO cities inst people unknown% coverage')
for r in rows: print('%s %2d %3d %5d %3d%% %s'%(r[0],r[1],r[2],r[3],round(100*r[4]/max(r[3],1)),r[5]))
print('TOTAL',sum(r[2] for r in rows),'inst',sum(r[3] for r in rows),'people-entries')
print('\n== ISSUES')
for iso,L in issues.items():
    for l in L: print(iso,l)
print('\n== in >=4 institutions')
for k,v in GLOB.items():
    if len(v)>=4: print(k,len(v),sorted(v)[:5])
