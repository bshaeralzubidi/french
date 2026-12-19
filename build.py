"""Rebuild index.html from the files next to this script. Run: python3 build.py"""
import os
here=os.path.dirname(os.path.abspath(__file__)); s=lambda f:open(os.path.join(here,f),encoding='utf8').read()
import base64,re
def css():
    c=s('style.css')
    def f(m):
        p=os.path.join(here,m.group(1))
        if not os.path.exists(p): p=os.path.join(here,os.path.basename(m.group(1)))  # fonts next to build.py also work
        b=open(p,'rb').read()
        return 'url(data:font/woff2;base64,'+base64.b64encode(b).decode()+')'
    return re.sub(r'url\((fonts/[^)]+)\)',f,c)
data=s('data.json').replace('</','<\\/')
js='\n'.join(s(f'app{i}.js') for i in range(1,5))
html=('<!DOCTYPE html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
 '<title>French 5000: study app</title><style>'+css()+'</style></head><body><div id="app"></div>\n<script>const D='+data+';</script>\n<script>'+js+'\n</script></body></html>')
open(os.path.join(here,'index.html'),'w',encoding='utf8').write(html); print('index.html',len(html),'bytes')
