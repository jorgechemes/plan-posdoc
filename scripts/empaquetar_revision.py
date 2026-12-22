"""Empaqueta una copia HTML autocontenida del sitio. No modifica el árbol modular."""
import base64,mimetypes,re,sys
from pathlib import Path
R=Path(__file__).resolve().parents[1]
def data_url(p):
 mime=mimetypes.guess_type(p.name)[0] or 'application/octet-stream'
 if p.suffix=='.ttf':mime='font/ttf'
 return 'data:'+mime+';base64,'+base64.b64encode(p.read_bytes()).decode('ascii')
text=(R/'index.html').read_text()
def css(m):
 src=R/m.group(1)
 s=src.read_text()
 s=re.sub(r"url\(['\"]?([^)'\"]+)['\"]?\)",lambda x:'url("'+data_url((src.parent/x.group(1)).resolve())+'")',s)
 return '<style>\n'+s+'\n</style>'
text=re.sub(r'<link rel="stylesheet" href="([^"]+)">',css,text)
def script(m):
 src=(R/m.group(1)).read_text()
 src=re.sub(r'</script',lambda _:r'<\/script',src,flags=re.I)
 return '<script>\n'+src+'\n</script>'
# Inline at the end of body: same ordering as deferred scripts, DOM already parsed.
scripts=re.findall(r'<script defer src="([^"]+)"></script>',text)
text=re.sub(r'<script defer src="([^"]+)"></script>','',text)
text=text.replace('</body>',''.join(script(re.match(r'(.*)',src)) for src in scripts)+'</body>')
text=re.sub(r'src="(assets/images/[^"]+)"',lambda m:'src="'+data_url(R/m.group(1))+'"',text)
out=Path(sys.argv[1]) if len(sys.argv)>1 else R.parent/'Comunidades_energeticas_revision.html'
out.write_text(text,encoding='utf-8')
print(out, out.stat().st_size)
