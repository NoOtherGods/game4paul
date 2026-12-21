import csv,json,re
S='/tmp/claude-0/s/654386611934/scratchpad/bibles/'
k={(r[0],r[1],r[2]):r[3] for r in csv.reader(open(S+'KJVA.csv'))}
w={m[1]:m[2] for m in (re.match(r'(\S+ \d+:\d+) (.*)',l.strip()) for l in open(S+'web/eng-web_vpl.txt',encoding='utf-8-sig')) if m}
R={'lev':('Leviticus','19','18','LEV'),'mat22':('Matthew','22','28','MAT'),'cor':('I Corinthians','3','7','1CO'),'num':('Numbers','27','16','NUM'),'mat5':('Matthew','5','44','MAT'),'acts':('Acts','2','13','ACT')}
o={}
for n,(b,c,v,a) in R.items():
  cl=lambda t:re.sub(r'\s+',' ',t).strip().strip('“”')
  o[n]={'ref':f"{b.replace('I C','1 C')} {c}:{v}",'kjv':cl(k[b,c,v]),'web':cl(w[f'{a} {c}:{v}'])}
print(json.dumps(o,indent=1,ensure_ascii=False))
p='/home/user/game4paul/mockup/eras.html';h=open(p).read();open(p,'w').write(h.replace('/*VERSES*/{}',json.dumps(o,ensure_ascii=False)))
