"""Collect every scripture reference used in game/js/cases and write game/js/verses.js with the exact public-domain text.
Usage: python3 tools/build_verses.py <folder holding KJVA.csv and web/eng-web_vpl.txt>
References look like [[Exodus 32:14]], or [[Ref|part of King James|part of World English]] to quote part of a verse.
Parts must be exact substrings, or the build stops."""
import csv,json,re,sys,glob,os
S=sys.argv[1];ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..',sys.argv[2] if len(sys.argv)>2 else 'game','js')
K={(r[0],r[1],r[2]):r[3] for r in csv.reader(open(S+'/KJVA.csv'))}
Wb={m[1]:m[2] for m in (re.match(r'(\S+ \d+:\d+) (.*)',l.strip()) for l in open(S+'/web/eng-web_vpl.txt',encoding='utf-8-sig')) if m}
AB=dict(l.split('=') for l in '''Genesis=GEN
Exodus=EXO
Leviticus=LEV
Numbers=NUM
Deuteronomy=DEU
Joshua=JOS
Judges=JDG
Ruth=RUT
1 Samuel=1SA
2 Samuel=2SA
1 Kings=1KI
2 Kings=2KI
Job=JOB
Psalms=PSA
Proverbs=PRO
Ecclesiastes=ECC
Isaiah=ISA
Jeremiah=JER
Lamentations=LAM
Ezekiel=EZE
Daniel=DAN
Hosea=HOS
Joel=JOE
Amos=AMO
Jonah=JON
Micah=MIC
Malachi=MAL
Zechariah=ZEC
2 Maccabees=2MA
Wisdom=WIS
Sirach=SIR
Tobit=TOB
Matthew=MAT
Mark=MAR
Luke=LUK
John=JOH
Acts=ACT
Romans=ROM
1 Corinthians=1CO
2 Corinthians=2CO
Galatians=GAL
Ephesians=EPH
Philippians=PHI
Colossians=COL
1 Thessalonians=1TH
2 Thessalonians=2TH
1 Timothy=1TI
2 Timothy=2TI
Titus=TIT
Hebrews=HEB
James=JAM
1 Peter=1PE
2 Peter=2PE
1 John=1JO
Jude=JDE
Revelation=REV'''.split('\n'))
codes={k.split()[0] for k in Wb};names={k[0] for k in K}
alt={'EZE':'EZK','JOE':'JOL','PHI':'PHP','JAM':'JAS','JDE':'JUD','JOH':'JHN','MAR':'MRK','NAH':'NAM','1JO':'1JN','LUK':'LUK'}
def code(b):
 c=AB[b]
 for x in (c,alt.get(c,'?')):
  if x in codes:return x
 sys.exit('no WEB code for '+b+' '+str(sorted(codes)))
def kname(b):
 c=[b,re.sub('^1 ','I ',re.sub('^2 ','II ',b)),{'Wisdom':'Wisdom of Solomon','Revelation':'Revelation of John'}.get(b,b)]
 for x in c:
  if x in names:return x
 sys.exit('no KJV name for '+b+' '+str(sorted(names)))
def clean(t):
 t=re.sub(r'\s+',' ',t.replace('¶','')).strip()
 for o,c in ('“”','‘’'):
  # drop quote marks whose partner is in another verse (an apostrophe is not a quote)
  st=[];kill=set()
  for i,ch in enumerate(t):
   if ch==o:st.append(i)
   elif ch==c:
    if c=='’' and i and t[i-1].isalpha() and not st:continue
    if c=='’' and i and i+1<len(t) and t[i-1].isalpha() and t[i+1].isalpha():continue
    if st:st.pop()
    else:kill.add(i)
  kill|=set(st);t=''.join(ch for i,ch in enumerate(t) if i not in kill)
 if t.startswith('“') and t.endswith('”') and t.count('“')==1:t=t[1:-1]
 return t.strip()
out={};bad=0;EXTRA=['Job 38:4','Job 38:7']
for f in sorted(glob.glob(ROOT+'/cases/*.js')+glob.glob(ROOT+'/events/*.js')+(glob.glob(ROOT+'/../../game/js/cases/*.js') if 'alpha' in ROOT else [])):
 for ref,kp,wp in re.findall(r"\[\[([12A-Z][\w ]* \d+:[\d-]+)(?:\|([^\]|]*)\|([^\]|]*))?\]\]",open(f).read())+[(x,'','') for l in re.findall(r"v[sa]:\[([^\]]*)\]",open(f).read()) for x in re.findall(r"'([^']+)'",l)]:
  b,c,v=re.match(r'(.+) (\d+):([\d-]+)$',ref).groups();a,z=(v.split('-')+[v])[:2];ks=[];ws=[]
  for n in range(int(a),int(z)+1):ks.append(K[kname(b),c,str(n)]);ws.append(Wb[f'{code(b)} {c}:{n}'])
  k=clean(' '.join(ks));w=clean(' '.join(ws));out[ref]=[k,w]
  if kp and kp not in k:bad=1;print('KJV part not found:',ref,'|',kp,'|',k)
  if wp and wp not in w:bad=1;print('WEB part not found:',ref,'|',wp,'|',w)
for ref in EXTRA:
 b,c,v=re.match(r'(.+) (\d+):(\d+)$',ref).groups();out[ref]=[clean(K[kname(b),c,v]),clean(Wb[f'{code(b)} {c}:{v}'])]
if bad:sys.exit(1)
open(ROOT+'/verses.js','w').write('// Made by tools/build_verses.py. King James (with Apocrypha) and World English Bible, both public domain. Do not edit by hand.\nconst VERSES='+json.dumps(dict(sorted(out.items())),ensure_ascii=False,indent=0)+';\n')
print(len(out),'verses')
