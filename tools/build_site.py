"""Pack game/ into one script that serves it, for Cloudflare Pages. Usage: python3 tools/build_site.py <output _worker.js>
Then send it with one API call (see the end of this file)."""
import re,sys,json,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','game')
rd=lambda p:open(os.path.join(R,p),encoding='utf-8').read()
h=rd('index.html')
h=h.replace('<link rel="stylesheet" href="style.css">','<style>\n'+rd('style.css')+'</style>')
def js(m):
 t=rd(m[1]);assert '</script' not in t.lower();return '<script>\n'+t+'\n</script>'
h=re.sub(r'<script src="([^"]+)"></script>',js,h)
assert 'src="js/' not in h
v=h.replace('<script>boot()</script>','<script>\n'+open(os.path.join(R,'..','tools','viewer.js'),encoding='utf-8').read()+'\nviewer()</script>')
assert v!=h
open(sys.argv[1],'w',encoding='utf-8').write('const PAGE='+json.dumps(h)+',VIEW='+json.dumps(v)+';\n'+open(os.path.join(R,'..','tools','server.js'),encoding='utf-8').read())
# curl -X POST https://api.cloudflare.com/client/v4/accounts/$ACCOUNT/pages/projects/thy-will-be-done/deployments \
#   -F 'manifest={}' -F branch=main -F '_worker.js=@_worker.js;type=application/javascript+module'
