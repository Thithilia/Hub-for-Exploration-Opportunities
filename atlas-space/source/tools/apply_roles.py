# usage: python3 apply_roles.py FILE ROLES.tsv "scope note" [srcURL]
# ROLES.tsv: name<TAB>role<TAB>unit-hint(optional, used for people not yet in file)
import sys,unicodedata,re
fn,rf,note=sys.argv[1:4];src=sys.argv[4] if len(sys.argv)>4 else ''
U='Chưa rõ chức danh (nguồn không phân loại)'
def key(n):
    n=unicodedata.normalize('NFD',n);n=''.join(c for c in n if not unicodedata.combining(c)).lower()
    n=n.replace('ł','l').replace('đ','d').replace('ø','o').replace('æ','ae').replace('ß','ss')
    p=[x for x in re.split(r'[\s.\-]+',n) if x]
    return (p[-1],p[0][0]) if p else ('','')
roles={};hints={}
for l in open(rf,encoding='utf-8'):
    l=l.rstrip('\n')
    if not l.strip(): continue
    f=l.split('\t');roles[key(f[0])]=(f[0],f[1]);hints[key(f[0])]=f[2] if len(f)>2 else ''
s=open(fn,encoding='utf-8').read()
blocks=s.split('\n\n');used=set();out=[]
for b in blocks:
    if not b.startswith('#unit'): out.append(b);continue
    lines=b.split('\n');head=[l for l in lines if not l.startswith('pp:')];pps=[l for l in lines if l.startswith('pp:')]
    order=[];R={}
    for l in pps:
        r,names=l[3:].split(' | ',1);r=r.strip()
        for n in [x.strip() for x in names.split(';') if x.strip()]:
            k=key(n)
            k2=key(' '.join(reversed(n.split())))
            if r==U and (k in roles or k2 in roles):
                k=k if k in roles else k2
                used.add(k);nm,rr=roles[k];n=nm
            else: rr=r
            if rr not in R: R[rr]=[];order.append(rr)
            if n not in R[rr]: R[rr].append(n)
    order=sorted(order,key=lambda x:x==U)
    if src: head=[h+' ; '+src if h.startswith('src:') and src not in h else h for h in head]
    out.append('\n'.join(head+['pp: %s | %s'%(r,'; '.join(R[r])) for r in order]))
# people in official list not in file -> grouped by hint unit
extra={}
for k,(nm,rr) in roles.items():
    if k in used: continue
    # skip if already present anywhere
    if key(nm) in [key(x) for x in re.findall(r'(?<=[|;] )([^;|\n]+)',s)]: continue
    extra.setdefault(hints[k] or 'Other members (official staff list)',{}).setdefault(rr,[]).append(nm)
parent=re.search(r'^parent: (.*)$',s,re.M).group(1)
url=re.search(r'^url: (.*)$',s,re.M).group(1)
for u,R in extra.items():
    # append to existing unit with same name if exists
    blk='#unit %s\nparent: %s\ntopics: %s\nurl: %s\nsrc: %s\n'%(u,parent,u,url,src or url)+'\n'.join('pp: %s | %s'%(r,'; '.join(v)) for r,v in R.items())
    idx=[i for i,b in enumerate(out) if b.startswith('#unit '+u+'\n')]
    if idx:
        b=out[idx[0]];L=b.split('\n');H=[l for l in L if not l.startswith('pp:')];P={}
        for l in L:
            if l.startswith('pp:'):
                r,n=l[3:].split(' | ',1);P.setdefault(r.strip(),[]).extend(x.strip() for x in n.split(';'))
        for r,v in R.items(): P.setdefault(r,[]).extend(v)
        out[idx[0]]='\n'.join(H+['pp: %s | %s'%(r,'; '.join(P[r])) for r in sorted(P,key=lambda x:x==U)])
    else: out.append(blk)
s='\n\n'.join(x for x in out if x.strip())+'\n'
s=re.sub(r'^coverage: limited$','coverage: partial',s,flags=re.M)
s=re.sub(r'^(scope: .*)$',lambda m:m.group(1)+' '+note,s,count=1,flags=re.M)
open(fn,'w',encoding='utf-8').write(s)
print('matched',len(used),'added',sum(len(v) for R in extra.values() for v in R.values()))
