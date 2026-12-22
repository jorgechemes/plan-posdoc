/* Catálogo y método: generación directa desde el sistema de indicadores aprobado. */
(() => {
const {meta,M,codes,common,capture,fmt}=CE;
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const names={definicion_operativa:"Definición operativa",alcance:"Alcance",incluye:"Incluye",unidad_de_observacion:"Unidad de observación",evidencias_principales:"Evidencias principales",precaucion_codificacion:"Precaución de codificación"};
const table=(heads,rows)=>'<div class="table-scroll"><table class="datatable"><thead><tr>'+heads.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((v,i)=>i===0?'<th scope="row">'+esc(v)+'</th>':'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
let chosen="PAR";
function renderCatalog(){
 const q=norm($("catalogSearch").value.trim()),g=$("catalogGroup").value;
 const list=codes.filter(c=>{const d=meta.dimensiones[c];return(g==="all"||d.grupo===g)&&(!q||norm(JSON.stringify(d)).includes(q))});
 $("catalogCount").textContent=list.length+" de 12 dimensiones";
 if(!list.includes(chosen))chosen=list[0]??null;
 $("catalogNav").innerHTML=list.map(c=>'<button type="button" data-dimension="'+c+'" aria-current="'+(chosen===c)+'"><span>'+c+'</span>'+esc(meta.dimensiones[c].nombre_metodologico)+'</button>').join('');
 if(!chosen){$("catalogDetail").innerHTML="<p>No se encontraron dimensiones con esos criterios.</p>";return;}
 const d=meta.dimensiones[chosen];
 $("catalogDetail").innerHTML='<p class="eyebrow">'+esc(d.grupo==="comun"?"Espacio común energético":"Captura de transición corporativa")+' · '+d.codigo+'</p><h2>'+esc(d.nombre_metodologico)+'</h2><p class="fine">Etiqueta gráfica: '+esc(d.etiqueta_grafica.texto)+(d.codigo_fuente?' · Código de origen: '+esc(d.codigo_fuente):'')+' · Escala 1–5 · '+(d.grupo==="comun"?"Valores altos = mayor desempeño":"Valores altos = mayor riesgo")+'</p>'+
 (d.macro_dimension_nombre_fuente?'<p><strong>Macro-dimensión:</strong> '+esc(d.macro_dimension_nombre_fuente)+'</p>':'')+
 (d.definicion_sintetica?'<p>'+esc(d.definicion_sintetica)+'</p>':'')+
 '<dl class="field-list">'+Object.entries(d.ficha_metodologica).map(([k,v])=>'<dt>'+esc(names[k]??k.replaceAll("_"," "))+'</dt><dd>'+esc(v)+'</dd>').join('')+'</dl><h3>Subindicadores</h3>'+
 table(["Código / indicador","Qué observar","Evidencias preferentes"],d.subindicadores.map(s=>[s.id+" · "+s.nombre,s.que_observar,s.evidencias_preferentes]))+
 '<h3>Rúbrica de valoración</h3>'+table(["Puntaje","Criterio de asignación","Regla de decisión"],d.rubrica.map(r=>[r.puntaje,r.criterio_asignacion,r.regla_decision]))+
 '<h3>Preguntas guía</h3><ul>'+d.preguntas_guia.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ul>'+
 '<p class="annotation">'+esc(d.agregacion_subindicadores.nota??"Puntaje consolidado: promedio simple de subindicadores válidos; no se imputan faltantes.")+'</p><p class="fine">Fuente: manual de operacionalización, tablas '+d.fuente.ficha.tabla_ordinal+', '+d.fuente.subindicadores.tabla_ordinal+' y '+d.fuente.rubrica.tabla_ordinal+'. Estado preliminar, sujeto a validación.</p>';
}
$("catalogSearch").oninput=renderCatalog;$("catalogGroup").onchange=renderCatalog;
$("catalogNav").onclick=e=>{const b=e.target.closest("[data-dimension]");if(b){chosen=b.dataset.dimension;renderCatalog();$("catalogDetail").scrollIntoView({block:"nearest"})}};
window.selectDimension=c=>{if(codes.includes(c)){chosen=c;$("catalogSearch").value="";$("catalogGroup").value="all";renderCatalog()}};
$("sintesis-modelo").textContent=meta.sintesis.texto;
$("macro-list").innerHTML='<h2>Ejes del espacio común</h2>'+meta.macro_dimensiones.map(m=>'<div class="macro"><h3>'+esc(m.nombre)+'</h3><p>'+esc(m.pregunta_analitica)+'</p><p>'+m.ejes.map(c=>'<a href="#modelo/catalogo/'+c+'">'+c+' · '+esc(meta.dimensiones[c].etiqueta_grafica.texto)+'</a>').join(' · ')+'</p></div>').join('');
$("capture-list").innerHTML=capture.map(c=>'<div class="macro"><h3><a href="#modelo/catalogo/'+c+'">'+c+' · '+esc(meta.dimensiones[c].nombre_metodologico)+'</a></h3><p>'+esc(meta.dimensiones[c].definicion_sintetica)+'</p></div>').join('');
$("indices-def").innerHTML=Object.values(meta.indices_sinteticos).map(d=>'<div class="index-def"><h3>'+d.codigo+' · '+esc(d.nombre_metodologico)+'</h3><p>'+esc(d.uso_fuente)+'</p><p class="formula">'+esc(d.formula.expresion)+'</p><p class="fine">Rango: '+d.escala.min+' a '+d.escala.max+(d.alias_codigo?.length?' · Alias del manual: '+d.alias_codigo.join(', '):'')+'</p></div>').join('');
const pending=M.revision.decisiones_metodologicas_pendientes;
$("methodContent").innerHTML='<h2>Escalas y reglas de valoración</h2><p>Las dimensiones y los índices IEC e ITC se expresan en una escala de 1 a 5. El BCC varía de −4 a +4. Los cálculos se efectúan antes del redondeo de presentación.</p>'+
 Object.entries(meta.escalas).map(([k,v])=>'<h3>'+ (k==="comun"?"Espacio común energético":"Captura de transición corporativa")+'</h3>'+table(["Nivel","Descripción","Regla de decisión"],v.niveles_de_rubrica.map(r=>[r.puntaje,r.descripcion,r.regla_decision]))).join('')+
 '<h2>Reglas de cálculo</h2>'+table(["Campo","Definición operativa"],meta.reglas_calculo.texto_fuente.map(r=>[r.campo,r.definicion_operativa]))+
 '<p class="annotation">La visualización distingue los umbrales de referencia (3) de las alertas críticas (PAR, COM, JUS o VIA por debajo de 2,5; cualquier captura por encima de 4). La forma institucional es una variable contextual.</p><h2>Alertas</h2>'+table(["Alerta","Condición","Interpretación"],meta.alertas.map(a=>[a.nombre_fuente,a.condicion_fuente,a.interpretacion]))+
 '<h2>Variables contextuales</h2><p>'+esc(meta.variables_contextuales.fundamento)+'</p>'+table(["Variable","Definición / opciones"],meta.variables_contextuales.campos.map(c=>[c.nombre??c.campo??c.id,[c.categorias_o_datos_fuente,c.uso_interpretativo].filter(Boolean).join(" · ")]))+
 '<h2>Protocolo de evidencia y validación</h2><p>'+esc(meta.protocolo.fundamento)+'</p>'+table(["Campo","Definición"],meta.protocolo.ficha_minima.map(x=>[x.campo,x.definicion]))+
 '<h3>Confianza de la evidencia</h3>'+table(["Nivel","Criterio"],meta.protocolo.niveles_confianza.map(x=>[x.nivel,x.definicion_operativa]))+
 '<h3>Evaluación por múltiples evaluadores</h3><ul>'+meta.protocolo.multiples_evaluadores.reglas_fuente.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
 '<h3>Secuencia de evaluación</h3><ol>'+meta.secuencia_evaluacion.map(x=>'<li>'+esc(x.accion)+'</li>').join('')+'</ol>'+
 '<h2>Aspectos metodológicos por desarrollar y validar</h2><p><strong>Agregación intrafamilia de captura.</strong> se desarrollarán y validarán criterios de agregación de subindicadores. Las evaluaciones preliminares utilizan puntajes consolidados.</p><p><strong>Dimensiones faltantes.</strong> los gráficos dejan sin calcular el índice correspondiente y BCC cuando faltan operandos. Se estudiarán los criterios de cálculo de índices parciales.</p><p><strong>Confianza de la evidencia.</strong> criterio de más del 40 % sin evidencia; se estudiará la incidencia de los subindicadores no aplicables en el cálculo de este porcentaje.</p><h2>Glosario metodológico</h2>'+table(["Concepto","Definición"],meta.glosario.map(x=>[x.concepto,x.definicion_operativa]));
renderCatalog();
})();
