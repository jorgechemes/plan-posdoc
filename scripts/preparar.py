"""Regenera los recursos de datos y los componentes integrados; no requiere red."""
from pathlib import Path
import re,json,csv,shutil
ROOT=Path(__file__).resolve().parents[1]
D=ROOT/'data'; J=ROOT/'assets/js'; C=ROOT/'componentes'
model=json.loads((D/'Sistema_indicadores_CE_v1.json').read_text())
sim=json.loads((D/'Casos_simulados_CE_v1.json').read_text())
def js(obj): return json.dumps(obj,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
# Proyección editorial para el sitio y las exportaciones. Los archivos originales
# de datos se mantienen intactos para conservar la trazabilidad metodológica.
from copy import deepcopy
from edicion_publica import aplicar, componentes
public_model=deepcopy(model)
public_sim=deepcopy(sim)
public_model['metadatos'].pop('nota_integracion',None)
public_model['metadatos'].pop('verificacion',None)
for item in public_model['datos_demostrativos']['casos_preliminares_metadata'].values():
 item['fuente']='Valoración preliminar por dimensión. Sistematización de evidencias y validación previstas en el plan posdoctoral.'
for d in public_model['metodologia']['dimensiones'].values():
 a=d.get('agregacion_subindicadores',{})
 if 'nota' in a and 'suministrado' in a['nota']:
  a['nota']='Cada familia comprende cinco subindicadores y una rúbrica específica. Las valoraciones preliminares utilizan un puntaje consolidado por familia; la regla de agregación de subindicadores será objeto de desarrollo y validación.'
public_model['modelo_registro']['descripcion']='Esquema de registro de valoraciones, evidencias, criterios de confianza y métodos de cálculo.'
public_model['modelo_registro']['ejemplo_registro']['observaciones']='Ejemplo de registro con puntajes consolidados de carácter preliminar.'
public_model['modelo_registro']['validaciones_adicionales']=[v.replace('suministrado sin subvaloraciones','sin subvaloraciones') for v in public_model['modelo_registro']['validaciones_adicionales']]
# Los metadatos de maquetación y el historial de integración permanecen en
# la documentación técnica, no forman parte del catálogo de consulta.
for v in public_model['visualizacion'].values():
 if isinstance(v,dict):
  v.pop('artefacto',None)
  if 'nota_tamano' in v:
   v['nota_tamano']='El tamaño de los puntos es constante y carece de significado evaluativo.'
# Ajuste geométrico aprobado para V6; los datos originales conservan trazabilidad.
geo=public_model['visualizacion']['doughnut']['geometria']
geo['radio_techo_captura']=geo['radio_base_comun']+geo['longitud_radial_por_punto']*geo['desviacion_max']
geo['radio_max_exterior']=geo['radio_techo_captura']+geo['longitud_radial_por_punto']*geo['desviacion_max']
geo['lectura']='Puntaje original 1–5 y desviación firmada respecto de 3; escala de captura exterior 3–5.'
from actualizar_guia_radial import actualizar
actualizar(ROOT/'index.html',geo)
if 'margen_positivo_propuesto' in public_model['visualizacion']['doughnut']:
 public_model['visualizacion']['doughnut']['margen_positivo_propuesto']['nota']='Representa el margen positivo dentro del anillo, manteniendo la escala, los indicadores, los umbrales y las fórmulas.'
public_model['revision'].pop('ajustes_realizados',None)
public_model['revision'].pop('no_modificaciones_sustantivas_aplicadas',None)
public_sim['estado']='simulación_de_configuraciones_socio_tecnicas'
for c in public_sim['casos']:
 c['procedencia']='Caso hipotético con puntajes simulados.'
aplicar(public_model,public_sim)
(J/'datos.js').write_text('window.CE_DATA='+js({'modelo':public_model,'simulados':public_sim})+';\n')
# Componentes: preservar los originales; envolverlos sin tocar la geometría o codificación cromática.
matrix=(C/'Matriz_CE_multiproyecto_v1.html').read_text()
matrix=re.sub(r'const demo=\{.*?\n\};\nconst cases=',r'const demo={...CE.S,casos:CE.simulados};\nconst cases=',matrix,count=1,flags=re.S)
assert 'const demo={...CE.S' in matrix
matrix=matrix.replace('const profileRenderer=(()=>{','const oldProfileRenderer=(()=>{',1)
# Se sustituye exclusivamente el perfil plano por el mismo renderizador del margen aprobado.
start=matrix.index('const oldProfileRenderer=')
end=matrix.index('renderMatrix();renderDetail();renderHeat();',start)
matrix=matrix[:start]+'''const profileRenderer={render(){
 const selected=[byId[E("profileA").value],byId[E("profileB").value]];
 CE_DRAW(E("profilesSvg"),selected,{detail:E("profileDetail")});
 E("profileDetail").textContent="Seleccioná una dimensión para consultar sus valores, margen, déficit o exceso.";
}};
E("profileSvgExport").onclick=()=>dl(svgBlob(E("profilesSvg")),"Perfiles_simulados_CE.svg");
addEventListener("message",e=>{if(e.source===parent&&e.data?.ceTab&&["matrix","heat","profiles"].includes(e.data.ceTab))showTab(e.data.ceTab)});
''' +matrix[end:]
matrix=matrix.replace('<button id="downloadData">','<button id="heatSvgExport">Exportar SVG</button><button id="heatPngExport">Exportar PNG</button><button id="downloadData">')
matrix=matrix.replace('function showTab(tab){',"""function heatExport(){
 const rows=E("heatScope").value==="filtered"?visible():cases.slice();
 if(heatSort)rows.sort((a,b)=>heatDir*(vals(a)[heatSort]-vals(b)[heatSort])||a.id.localeCompare(b.id));
 const w=1720,h=170+rows.length*44+73, out=document.createElementNS(NS,"svg");
 out.setAttribute("xmlns",NS);out.setAttribute("width",w);out.setAttribute("height",h);out.setAttribute("viewBox",`0 0 ${w} ${h}`);
 rect(0,0,w,h,"#fff",{},out);t(24,34,"Heatmap comparativo · casos simulados",{"font-size":27,"font-weight":700},out);
 t(24,59,"Puntajes consolidados ficticios · Escala 1–5; BCC −4 a +4 · ! = alerta crítica",{"font-size":15,fill:P.muted},out);
 const x0=260,cw=80,head=79;
 for(const [x,ww,lab,fill] of [[x0,8*cw,"Espacio común energético",P.green],[x0+8*cw,4*cw,"Captura de transición corporativa",P.orange],[x0+12*cw,3*cw,"Índices sintéticos","#344a59"]]){
 rect(x,head,ww-1,28,fill,{},out);t(x+ww/2,head+19,lab,{"text-anchor":"middle",fill:"#fff","font-size":15,"font-weight":700},out)}
 t(24,131,"Caso simulado",{"font-weight":700},out);cols.forEach((c,i)=>{const x=x0+i*cw;rect(x,109,cw-1,31,"#edf0ed",{},out);t(x+cw/2,130,c,{"text-anchor":"middle","font-weight":700},out)});
 rows.forEach((p,i)=>{const y=143+i*44,v=vals(p);rect(24,y,232,43,"#f4f6f3",{},out);t(30,y+18,p.id+" · "+p.name,{"font-size":14,"font-weight":700},out);t(30,y+34,p.forma_institucional,{"font-size":11,fill:P.muted},out);cols.forEach((c,j)=>{const x=x0+j*cw,fill=color(v[c],kind(c));rect(x,y,cw-1,43,fill,{},out);t(x+cw/2,y+26,(c==="BCC"?fs(v[c]):fmt(v[c]))+(p.alertas.includes(c)?" !":""),{"font-size":15,"font-weight":700,"text-anchor":"middle",fill:fg(fill)},out)});const z=getZone(p);rect(x0+15*cw,y,235,43,z.color_fondo,{},out);z.etiqueta_grafica.forEach((l,j)=>t(x0+15*cw+8,y+16+j*16,l,{"font-size":12,"font-weight":700,fill:z.color_punto},out))});
 const ly=160+rows.length*44;for(const [i,k,lab] of [[0,"common","Común / IEC · 1 a 5"],[1,"capture","Captura / ITC · 1 a 5"],[2,"balance","BCC · −4 a +4"]]){const x=24+i*540;t(x,ly+16,lab,{"font-size":14,"font-weight":700},out);pal[k].forEach((c,j)=>rect(x+j*65,ly+24,65,15,c,{},out))}
 t(24,h-12,"Los índices se calculan sin redondeo intermedio. Los resultados simulados no corresponden a proyectos reales.",{"font-size":13,fill:P.muted},out);return out;
}
E("heatSvgExport").onclick=()=>dl(svgBlob(heatExport()),"Heatmap_CE_simulados.svg");
E("heatPngExport").onclick=()=>png(heatExport(),"Heatmap_CE_simulados.png");
function showTab(tab){""")
matrix=matrix.replace('<button id="profileExport">','<button id="profileSvgExport">Exportar SVG</button><button id="profileExport">')
matrix=matrix.replace('<button class="primary" id="openProfile">Comparar perfil doughnut</button>','<div><button class="primary" id="openIndividual">Evaluación individual</button> <button id="openProfile">Comparar perfil doughnut</button></div>')
matrix=matrix.replace('E("openProfile").onclick=()=>showTab("profiles");','E("openProfile").onclick=()=>{if(parent===window)showTab("profiles");else parent.postMessage({ceCompare:[E("profileA").value,E("profileB").value]},"*")};E("openIndividual").onclick=()=>parent.postMessage({ceIndividual:p.id},"*");')
matrix=matrix.replace('<p id="heatSelected" class="note"></p>', '<p id="heatSelected" class="note"></p><button type="button" id="heatIndividual">Consultar evaluación individual</button>')
matrix=matrix.replace('E("downloadData").onclick=', 'E("heatIndividual").onclick=()=>{if(selected)parent.postMessage({ceIndividual:selected},"*")};E("downloadData").onclick=')
matrix=matrix.replace('Prototipo para aprobación. Los 16','Prototipo de investigación. Los 16')
matrix=matrix.replace('Geometría y referencias del doughnut aprobado. Seleccioná dos casos para contrastar déficits y excesos.','Misma escala y referencias para todos los perfiles. Seleccioná dos casos para contrastar déficits, márgenes y excesos.')
matrix=matrix.replace('Balance común-captura','Balance común-captura')
# Semántica original de matriz; leyenda y detalle de perfil
matrix=matrix.replace('<div id="profileDetail"','<p class="note">Bordó: déficit · Verde claro: espacio de referencia · Verde más intenso: margen del común · Naranja: exceso de captura. Cada guía = 1 punto. Puntaje original y desviación entre paréntesis. La captura exterior representa únicamente el exceso sobre 3.</p><div id="profileDetail"')
matrix=matrix.replace('id="profileDetail" class="detail"','id="profileDetail" class="detail"')
# Revisar que los valores y la clasificación sean recalculados con un solo algoritmo.
# Datos PRIER: el contenido aprobado se conserva; la entrada procede del mismo modelo JSON.
prier=(C/'Matriz_PRIER_v1.html').read_text()
heat=(C/'Heatmap_PRIER_v1.html').read_text()
for name,src in [('trayectoria',prier),('heatprier',heat)]:
 src,n=re.subn(r'const inputs=\{[^\n]*\};',r'const inputs=CE.M;',src,count=1)
 assert n, name
 if name=='trayectoria':
  src=src.replace('const iec=avg(p.common),itc=avg(Object.values(p.capture)),bcc=iec==null||itc==null?null:iec-itc;', 'const {IEC:iec,ITC:itc,BCC:bcc}=CE.calculate(p).indices;')
 if name=='heatprier':
  src=src.replace('v.IEC=avg(inputs.common.map(d=>v[d.code]));v.ITC=avg(capOrder.map(c=>v[c]));v.BCC=v.IEC==null||v.ITC==null?null:v.IEC-v.ITC;', 'Object.assign(v,CE.calculate(p).indices);')

 # Las valoraciones importadas por el componente original se guardan solo en memoria;
 # evitar que datos externos se presenten como preliminares PRIER dentro de esta demostración.
 if name=='heatprier':
  src=src.replace('id="load"','id="load" hidden').replace('id="file"','id="file" hidden')
 src=src.replace('// Datos extraídos íntegramente del ZIP aprobado del doughnut.','// Valoraciones preliminares de PRIER Armstrong.').replace('// Copia íntegra de los datos de referencia del ZIP del doughnut aprobado.','// Valoraciones preliminares de PRIER Armstrong.')
 src=src.replace('<body>','<body>')
 if name=='trayectoria': prier=src
 else: heat=src
# Inyectar el JS de datos y las funciones en el srcdoc desde el documento padre.
# Los archivos HTML originales no se cambian. Los recursos integrados son explícitos.
bridge='''<script>
const resize=()=>parent.postMessage({ceHeight:Math.ceil(document.querySelector("main").getBoundingClientRect().height)},"*");
new ResizeObserver(resize).observe(document.querySelector("main"));addEventListener("load",resize);
</script>'''
style='''<style>html,body{background:white!important}main{max-width:none!important;padding:0!important}.tools,.detail,.tabhead{border-radius:0!important}svg .code-active[data-kind="ring"]{stroke:#233b32;stroke-width:4}.chartscroll,.heatwrap{max-width:100%}button,select{border-radius:2px!important}</style>'''
out={}
for name,src in [('simulados',matrix),('trayectoria',prier),('heatprier',heat)]:
 src=componentes(name,src)
 src=src.replace('</head>',style+'</head>').replace('</body>',bridge+'</body>')
 out[name]=src
 (C/('integrado_'+name+'.html')).write_text(src.replace('<script>', '<script src="../assets/js/datos.js"></script><script src="../assets/js/calculos.js"></script><script src="../assets/js/doughnut.js"></script><script>',1))
(J/'runtime.js').write_text('window.CE_FRAME_RUNTIME='+js('\n'.join((J/x).read_text() for x in ['calculos.js','doughnut.js']))+';\n')
(J/'componentes.js').write_text('window.CE_COMPONENTS='+js(out)+';\n')
# Archivos interoperables: conservar datos originales y emitir valores consolidados con procedencia.
cols=model['metodologia']['orden_comun']+model['metodologia']['orden_captura']
from decimal import Decimal
def rows():
 for year,p in model['data'].items():yield {'id':'P'+year,'name':p['name'],'year':year,'origen':'suministrado_preliminar',**p}
 yield from sim['casos']
with (D/'valoraciones_consolidadas.csv').open('w',newline='',encoding='utf-8-sig') as f:
 writer=csv.writer(f);writer.writerow(['id','proyecto','periodo','origen','forma_institucional']+cols+['IEC','ITC','BCC'])
 for p in rows():
  a=[Decimal(str(v)) for v in p['common']];b=[Decimal(str(p['capture'][c])) for c in cols[8:]]; i=sum(a)/8;t=sum(b)/4
  writer.writerow([p['id'],p['name'],p.get('year',''),p['origen'],p.get('forma_institucional','')]+a+b+[i,t,i-t])
(D/'esquema_registro.json').write_text(json.dumps(model['modelo_registro']['esquema_json'],ensure_ascii=False,indent=2))
with (D/'catalogo_subindicadores.csv').open('w',newline='',encoding='utf-8-sig') as f:
 writer=csv.writer(f);writer.writerow(['codigo','dimension','grupo','nombre','que_observar','evidencias_preferentes'])
 for c in cols:
  d=model['metodologia']['dimensiones'][c]
  for s in d['subindicadores']:writer.writerow([s['id'],d['nombre_metodologico'],d['grupo'],s['nombre'],s['que_observar'],s['evidencias_preferentes']])
