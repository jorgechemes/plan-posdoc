/* Catálogo completo: rúbricas del común conservadas y fichas individuales de captura V2. */
(()=>{
const {meta,M,codes,common,capture}=CE,$=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const norm=v=>String(v??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const fieldNames={definicion_conceptual:"Definición conceptual",definicion_operativa:"Definición operativa",alcance:"Alcance",incluye:"Incluye",unidad_de_observacion:"Unidad de observación",evidencias_principales:"Evidencias principales",precaucion_codificacion:"Precaución de codificación",objeto:"Objeto de captura",actores:"Actores",mecanismos:"Mecanismos",fundamentacion:"Fundamentación teórica",fronteras:"Relaciones y límites con otros ejes",limitaciones:"Limitaciones metodológicas",tipo:"Tipo de indicador",variable_observable:"Variable observable",unidad:"Unidad de medida",metodo:"Cálculo o procedimiento",fuentes:"Fuentes de información",evidencias_requeridas:"Evidencias requeridas",no_aplica:"Situaciones no aplicables (NA)",datos_faltantes:"Datos faltantes (s/d)",frontera_codificacion:"Frontera de codificación",normalizacion:"Normalización",agregacion:"Agregación",procedimiento_comun:"Procedimiento común",regla_1:"Regla de asignación del puntaje 1"};
const table=(heads,rows)=>'<div class="table-scroll"><table class="datatable"><thead><tr>'+heads.map(x=>'<th scope="col">'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map((v,i)=>i===0?'<th scope="row">'+esc(v)+'</th>':'<td>'+esc(v)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const list=s=>'<ul>'+s.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>';
const paras=s=>s.map(x=>'<p>'+esc(x)+'</p>').join('');
const fields=(o,keys=Object.keys(o))=>'<dl class="field-list">'+keys.filter(k=>o[k]!=null).map(k=>'<dt>'+esc(fieldNames[k]??k.replaceAll("_"," "))+'</dt><dd>'+esc(o[k])+'</dd>').join('')+'</dl>';
const name=c=>meta.dimensiones[c].nombre_metodologico;
let chosen="PAR";
function renderCatalog(){
 const q=norm($("catalogSearch").value.trim()),g=$("catalogGroup").value;
 const matches=codes.filter(c=>{const d=meta.dimensiones[c];return(g==="all"||d.grupo===g)&&(!q||norm(JSON.stringify(d)).includes(q))});
 $("catalogCount").textContent=matches.length+" de "+codes.length+" dimensiones";
 if(!matches.includes(chosen))chosen=matches[0]??null;
 $("catalogNav").innerHTML=matches.map(c=>'<button type="button" data-dimension="'+c+'" aria-current="'+(chosen===c)+'"><span>'+c+'</span>'+esc(name(c))+'</button>').join('');
 if(!chosen){$("catalogDetail").innerHTML="<p>La búsqueda arrojó cero dimensiones.</p>";return;}
 const d=meta.dimensiones[chosen],isCap=d.grupo==="captura";
 const header='<p class="eyebrow">'+(isCap?"Captura sociotécnica":"Espacio común energético")+' · '+d.codigo+'</p><h2>'+esc(d.nombre_metodologico)+'</h2><p class="fine">Etiqueta gráfica: '+esc(d.etiqueta_grafica.texto)+' · Escala 1–5 · '+(isCap?"Valores altos = mayor intensidad o exposición":"Valores altos = mayor desempeño")+'</p>'+
 (d.macro_dimension_nombre_fuente?'<p><strong>Macro-dimensión:</strong> '+esc(d.macro_dimension_nombre_fuente)+'</p>':'')+fields(d.ficha_metodologica);
 if(!isCap){$("catalogDetail").innerHTML=header+'<h3>Subindicadores</h3>'+table(["Código / indicador","Qué observar","Evidencias preferentes"],d.subindicadores.map(s=>[s.id+" · "+s.nombre,s.que_observar,s.evidencias_preferentes]))+'<h3>Rúbrica de valoración del eje</h3>'+table(["Puntaje","Criterio de asignación","Regla de decisión"],d.rubrica.map(r=>[r.puntaje,r.criterio_asignacion,r.regla_decision]))+'<h3>Preguntas guía</h3>'+list(d.preguntas_guia)+'<p class="annotation">'+esc(d.agregacion_subindicadores.nota??"Puntaje consolidado: promedio simple de subindicadores válidos. Los faltantes conservan su estado.")+'</p><p class="fine">Manual de operacionalización. Eje del común conservado; estado preliminar.</p>';return;}
 const keys=["definicion_conceptual","definicion_operativa","tipo","variable_observable","unidad","metodo","fuentes","evidencias_requeridas","frontera_codificacion","no_aplica","datos_faltantes","regla_1","procedimiento_comun","normalizacion","agregacion"];
 $("catalogDetail").innerHTML=header+'<h3>'+d.subindicadores.length+' indicadores específicos</h3><p>Seleccioná cada indicador para consultar su ficha, las variables observables y sus cinco niveles de valoración.</p>'+d.subindicadores.map((s,i)=>'<details class="indicator-ficha"'+(q&&norm(JSON.stringify(s)).includes(q)?" open":"")+'><summary><span class="indicator-code">'+esc(s.id)+'</span> '+esc(s.nombre)+' <span class="indicator-type">'+esc(s.tipo)+'</span></summary><div class="indicator-body">'+fields(s,keys)+'<h4>Rúbrica individual · 1 a 5</h4>'+table(["Puntaje ordinal","Condición observable"],s.rubrica.map(r=>[r.puntaje,r.criterio]))+(s.rubrica_bandas?'<p class="annotation">Bandas cuantitativas propuestas. Registrar numerador, denominador, referencia y evidencia; la banda asigna un puntaje ordinal.</p>':'')+'</div></details>').join('')+
 '<p class="annotation">El eje se calcula mediante la media de sus indicadores aplicables y valorados, con el requisito de cobertura previsto. Las hipótesis sin evidencia suficiente se registran como s/d. Las rúbricas son preliminares.</p>';
}
$("catalogSearch").oninput=renderCatalog;$("catalogGroup").onchange=renderCatalog;
$("catalogNav").onclick=e=>{const b=e.target.closest("[data-dimension]");if(b){chosen=b.dataset.dimension;renderCatalog();$("catalogDetail").scrollIntoView({block:"nearest"})}};
window.selectDimension=c=>{if(codes.includes(c)){chosen=c;$("catalogSearch").value="";$("catalogGroup").value="all";renderCatalog()}};
$("sintesis-modelo").textContent=meta.sintesis.texto;
$("macro-list").innerHTML='<h2>Ejes del espacio común</h2>'+meta.macro_dimensiones.map(m=>'<div class="macro"><h3>'+esc(m.nombre)+'</h3><p>'+esc(m.pregunta_analitica)+'</p><p>'+m.ejes.map(c=>'<a href="#modelo/catalogo/'+c+'">'+c+' · '+esc(meta.dimensiones[c].etiqueta_grafica.texto)+'</a>').join(' · ')+'</p></div>').join('');
$("capture-list").innerHTML=capture.map(c=>'<div class="macro"><h3><a href="#modelo/catalogo/'+c+'">'+c+' · '+esc(name(c))+'</a></h3><p>'+esc(meta.dimensiones[c].ficha_metodologica.definicion_conceptual)+'</p><p class="fine">'+meta.dimensiones[c].subindicadores.length+' indicadores específicos</p></div>').join('');
$("indices-def").innerHTML=Object.values(meta.indices_sinteticos).map(d=>'<div class="index-def"><h3>'+d.codigo+' · '+esc(d.nombre_metodologico)+'</h3><p>'+esc(d.codigo==="ITC"?"Promedio de los seis ejes de captura sociotécnica. Valores altos indican mayor intensidad o exposición.":d.codigo==="BCC"?"Diferencia entre el IEC y el ITC de la misma versión metodológica.":d.uso_fuente)+'</p><p class="formula">'+esc(d.formula.expresion)+'</p><p class="fine">Rango: '+d.escala.min+' a '+d.escala.max+'</p></div>').join('');
const sect=(title,body)=>'<details class="method-section"><summary>'+esc(title)+'</summary><div class="method-body">'+body+'</div></details>';
const protocol=meta.protocolo;
$("methodContent").innerHTML='<h2>Escalas y reglas de valoración</h2><p>Las dimensiones, el IEC y el ITC se expresan en una escala de 1 a 5. El BCC varía de −4 a +4. Los cálculos se efectúan con precisión completa y se redondean únicamente para presentar.</p>'+
 Object.entries(meta.escalas).map(([k,v])=>'<h3>'+(k==="comun"?"Espacio común energético":"Captura sociotécnica")+'</h3>'+table(["Nivel","Descripción","Regla de decisión"],v.niveles_de_rubrica.map(r=>[r.puntaje,r.descripcion,r.regla_decision??"Consultar la rúbrica específica del indicador."]))).join("")+
 '<h2>Agregación y comparabilidad</h2><div class="research-notice"><strong>Reglas propuestas para el posdoctorado</strong><p>IEC: media de ocho ejes. ITC: media de seis ejes, con peso igual. Cada eje de captura requiere al menos dos indicadores aplicables valorados y cobertura del 60 %. La clasificación comparativa con evidencia requiere cobertura completa y comparabilidad. Los perfiles de esta web son demostraciones consolidadas, no aplicaciones validadas de las rúbricas.</p></div>'+
 meta.reglas_calculo.documentacion.map(x=>sect(x.seccion,paras(x.parrafos))).join("")+
 '<h2>Alertas</h2>'+table(["Alerta","Condición","Interpretación"],meta.alertas.map(a=>[a.nombre_fuente??(a.id==="indicador_captura_5"?"Captura crítica específica":"Vulneración grave documentada"),a.condicion_fuente??a.condicion,a.interpretacion??a.efecto]))+
 '<p class="annotation">Las alertas por indicador igual a 5 requieren su valoración individual. Los perfiles consolidados de demostración permiten revisar alertas por eje; esta limitación se informa en cada caso.</p>'+
 '<h2>Fundamentación y diferenciación conceptual</h2>'+meta.sintesis.revision_conceptual.map(x=>sect(x.seccion,paras(x.parrafos.map(p=>p.replace("La web versión 6 y sus datos de origen permanecen intactos.","Los datos de origen se conservan en el registro histórico.").replace("La modificación terminológica requiere aprobación.","La denominación integra la propuesta en estudio."))))).join("")+
 sect("Independencia analítica de los ejes del común y de captura",table(["Eje","Distinción"],meta.sintesis.fronteras_comun.map(x=>[x.eje,x.distincion])))+
 '<h2>Protocolo de evidencia y validación</h2>'+sect("Atribución de los mecanismos de captura",paras(protocol.atribucion))+sect("Calidad, datos faltantes y comparabilidad",paras(protocol.procedimiento_calidad))+sect("Validación",paras(protocol.validacion))+
 '<h3>Ficha mínima de registro</h3>'+table(["Campo","Definición"],protocol.ficha_minima_original.map(x=>[x.campo,x.definicion]))+
 '<h3>Confianza de la evidencia</h3>'+table(["Nivel","Criterio"],protocol.niveles_confianza.map(x=>[x.nivel,x.definicion_operativa]))+
 '<h3>Secuencia de evaluación</h3><ol>'+meta.secuencia_evaluacion.map(x=>'<li>'+esc(x.accion)+'</li>').join('')+'</ol>'+
 '<h2>Variables contextuales</h2><p>'+esc(meta.variables_contextuales.fundamento)+'</p>'+table(["Variable","Definición / opciones"],meta.variables_contextuales.campos.map(c=>[c.nombre??c.campo??c.id,[c.categorias_o_datos_fuente,c.uso_interpretativo].filter(Boolean).join(" · ")]))+
 '<h2>Glosario metodológico</h2>'+table(["Concepto","Definición"],meta.glosario.map(x=>[x.concepto,x.definicion_operativa]))+
 '<h2>Referencias bibliográficas</h2><div class="bibliography">'+M.bibliografia.map(x=>'<p>'+esc(x.apa7)+'</p>').join('')+'</div>';
renderCatalog();
})();
