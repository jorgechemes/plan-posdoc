"""Sincroniza el esquema didáctico con la geometría pública de la versión 6."""
from pathlib import Path
import math,re
def actualizar(path,geo):
    s=path.read_text()
    a=s.index('<svg id="doughnut-guide"');b=s.index('</svg>',a)+len('</svg>')
    svg=s[a:b]
    x,y=500,480
    core,base,roof,outer,k=(geo[c] for c in ('radio_centro_indices','radio_base_comun','radio_techo_captura','radio_max_exterior','longitud_radial_por_punto'))
    def at(r,a):
        t=math.radians(a);return x+r*math.cos(t),y+r*math.sin(t)
    def pt(r,a):return ' '.join(f'{v:.3f}' for v in at(r,a))
    def path_sector(r0,r1,a0,a1):
        return f'M {pt(r1,a0)} A {r1} {r1} 0 0 1 {pt(r1,a1)} L {pt(r0,a1)} A {r0} {r0} 0 0 0 {pt(r0,a0)} Z'
    for code,ang in [(c,-90+i*45) for i,c in enumerate(geo['orden_comun'])]+list(geo['centros_angulo_captura'].items()):
        cap=code in geo['centros_angulo_captura']; r0,r1,half=(roof,outer,45) if cap else (base,roof,22.5)
        pattern=rf'(<g class="selectable" data-key="{code}"[^>]*><path class="region-fill" d=")[^"]+'
        svg,n=re.subn(pattern,lambda m:m[1]+path_sector(r0,r1,ang-half,ang+half),svg,count=1)
        assert n==1,code
        pat=rf'(<g class="selectable" data-key="{code}"[^>]*>.*?<g class="(?:common|capture)-name" transform="translate\()[^)]*(\) rotate\([^)]*\)")'
        svg,n=re.subn(pat,lambda m:m[1]+pt((r0+r1)/2,ang)+m[2],svg,count=1)
        assert n==1,code
    # Exactitud de las guías: la línea de techo cumple simultáneamente común=5 y captura=3.
    start=svg.index('<circle class="guide"');end=svg.index('<text x="500.00" y="350.00"',start)
    circles=''.join(f'<circle class="guide" cx="{x}" cy="{y}" r="{r}"/>' for r in [core,base-k,base+k,roof+k])
    circles+=f'<circle cx="{x}" cy="{y}" r="{base}" fill="none" class="boundary"/><circle cx="{x}" cy="{y}" r="{roof}" fill="none" class="boundary"/><circle cx="{x}" cy="{y}" r="{outer}" fill="none" stroke="#927c65" stroke-width="1" stroke-dasharray="3 5" pointer-events="none"/>'
    def arrow(kind,color,mark,angle,r0,r1):
        xa,ya=at(r0,angle);xb,yb=at(r1,angle)
        return f'<g class="direction" data-direction="{kind}" pointer-events="none"><line x1="{xa:.3f}" y1="{ya:.3f}" x2="{xb:.3f}" y2="{yb:.3f}" stroke="{color}" stroke-width="3.2" stroke-linecap="round" marker-end="url(#{mark}Arrow)"/></g>'
    def tick(angle,r,score,color,dx,dy,anchor='middle'):
        xx,yy=at(r,angle);aa=math.radians(angle);tx=-math.sin(aa);ty=math.cos(aa)
        return f'<line x1="{xx-4*tx:.3f}" y1="{yy-4*ty:.3f}" x2="{xx+4*tx:.3f}" y2="{yy+4*ty:.3f}" stroke="{color}" stroke-width="1.8" pointer-events="none"/><text x="{xx+dx:.2f}" y="{yy+dy:.2f}" class="tick" data-scale="{("capture" if color=="#a6531e" else "common")}" data-score="{score}" data-radius="{r}" text-anchor="{anchor}" fill="{color}">{score}</text>'
    red='#a83f40';green='#285d46';orange='#a6531e'
    arrows=arrow('deficit',red,'red',180,base-5,core+8)
    arrows+=''.join(tick(180,base-k*(3-v),v,red,-4,21) for v in [3,2,1])
    arrows+=arrow('margin',green,'green',67.5,base+3,roof-5)
    arrows+=''.join(tick(67.5,base+k*(v-3),v,green,-13,6,'end') for v in [3,4,5])
    arrows+=arrow('capture',orange,'orange',-90,roof+3,outer-5)
    arrows+=''.join(tick(-90,roof+k*(v-3),v,orange,15,-8 if v==3 else 4,'start') for v in [3,4,5])
    svg=svg[:start]+circles+arrows+svg[end:]
    # El rótulo sigue al techo exterior (base y techo son umbrales de variables distintas).
    svg=re.sub(r'<rect x="444.0" y="[^"]+" width="112"',f'<rect x="444.0" y="{y+roof-13}" width="112"',svg)
    svg=re.sub(r'(<text x="500.00" y=")[^"]+(" class="boundary-label" text-anchor="middle" fill="#a6531e">TECHO)',lambda m:m[1]+str(y+roof+5)+m[2],svg)
    s=s[:a]+svg+s[b:]
    path.write_text(s)
