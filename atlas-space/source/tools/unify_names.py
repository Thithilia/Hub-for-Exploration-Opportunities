# usage: unify_names.py ISO "short=>long" ...
import sys,glob,re
iso=sys.argv[1];pairs=[a.split('=>') for a in sys.argv[2:]]
for f in glob.glob('countries/%s/*.txt'%iso):
    s=open(f,encoding='utf-8').read();o=s;out=[]
    for line in s.split('\n'):
        if line.startswith('pp:') or line.startswith('p:'):
            for a,b in pairs:
                line=re.sub(r'(?<=[|;:] )'+re.escape(a)+r'(?=;|$| \|)',b,line)
            if line.startswith('pp:'):
                r,n=line.split(' | ',1);L=[];[L.append(x.strip()) for x in n.split(';') if x.strip() not in L];line=r+' | '+'; '.join(L)
        out.append(line)
    s='\n'.join(out)
    if s!=o: open(f,'w',encoding='utf-8').write(s);print('fixed',f)
