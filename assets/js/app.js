/* Navegación, aplicaciones y exportaciones. No requiere servidor ni conexión. */
(() => {
const $=id=>document.getElementById(id), {M,S,meta,common,capture,codes,cases,byId,preliminares,simulados,fmt,exact,label}=CE;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const legend=[["#a83f40","Déficit del común"],["#dcece0","Espacio común, justo y viable"],["#96c1a0","Margen del común"],["#d97e38","Exceso de captura"]];
document.querySelectorAll(".radial-legend").forEach(el=>el.innerHTML=legend.map(([c,s])=>'<span><i style="background:'+c+'"></i>'+s+'</span>').join(""));
function download(data,name,type="application/json"){const b=data instanceof Blob?data:new Blob([data],{type});const u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500)}
function json(data,name){download(JSON.stringify(data,null,2),name)}
function svgBlob(svg){const clone=svg.cloneNode(true);clone.querySelectorAll(".code-active").forEach(e=>e.classList.remove("code-active"));return new Blob([new XMLSerializer().serializeToString(clone)],{type:"image/svg+xml;charset=utf-8"})}
function exportSVG(id,name){download(svgBlob(typeof id==="string"?$(id):id),name+".svg")}
function exportPNG(id,name){const svg=typeof id==="string"?$(id):id,u=URL.createObjectURL(svgBlob(svg)),im=new Image();im.onload=()=>{const c=document.createElement("canvas"),k=Math.min(2,5000/Math.max(im.width,im.height));c.width=Math.ceil(im.width*k);c.height=Math.ceil(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);c.toBlob(b=>{if(b)download(b,name+".png","image/png");URL.revokeObjectURL(u)},"image/png")};im.onerror=()=>{URL.revokeObjectURL(u);alert("No se pudo exportar el PNG. Probá el formato SVG.")};im.src=u}
function setOptions(el,optional=false){el.replaceChildren();if(optional)el.add(new Option("Ninguno",""));for(const [l,arr] of [["PRIER · preliminar",preliminares],["Casos simulados",simulados]]){const group=document.createElement("optgroup");group.label=l;for(const p of arr)group.append(new Option(label(p),p.id));el.append(group)}}
setOptions($("individualSelect"));for(let i=1;i<=4;i++)setOptions($("profile"+i),i>2);
$("profile1").value="P2016";$("profile2").value="P2026";$("profile3").value=$("profile4").value="";
let individual="P2026";
const names=Object.fromEntries(codes.map(c=>[c,meta.dimensiones[c].etiqueta_grafica.texto]));
const status=p=>p.origen==="simulado"?"CASO SIMULADO · FICTICIO":"VALORACIÓN PRELIMINAR";
function metric(c,p){return '<div><strong>'+c+'</strong><span class="metricvalue" '+(c==="ITC"?'style="color:#a6531e"':c==="BCC"&&p.indices.BCC<0?'style="color:#a83f40"':'')+'>'+fmt(p.indices[c],1,c==="BCC")+'</span><small>'+esc(meta.indices_sinteticos[c].nombre_metodologico)+' · '+(c==="BCC"?"−4 a +4":"1–5")+'</small><small>Valor exacto: '+exact(p.indices[c],c==="BCC")+'</small></div>'}
function valueRows(p){return '<div class="table-scroll"><table class="datatable"><thead><tr><th scope="col">Dimensión</th><th scope="col">Valor</th><th scope="col">Desviación</th></tr></thead><tbody>'+codes.map(c=>{const v=p.vals[c],cap=capture.includes(c),d=v==null?null:v-M.thresholds[c];return '<tr><td><a href="#modelo/catalogo/'+c+'" title="'+esc(names[c])+'">'+c+'</a> '+esc(names[c])+'</td><td class="number '+(p.alertas.includes(c)?"alert":"")+'">'+fmt(v)+(p.alertas.includes(c)?" !":"")+'<span class="bar-track" aria-hidden="true"><span class="bar-value '+(cap?"capture":"")+'" style="width:'+(v==null?0:(v-1)*25)+'%"></span></span></td><td>'+ (d===null?"s/d":cap?(d>0?"Exceso "+fmt(d,1,true):"Contenida · "+fmt(d,1,true)):(d<0?"Déficit "+fmt(d,1,true):"Margen "+fmt(d,1,true)))+'</td></tr>'}).join("")+'</tbody></table></div>'}
function renderIndividual(id){
 const p=byId[id]??byId.P2026;individual=p.id;$("individualSelect").value=p.id;
 $("individualHeading").innerHTML='<h2>'+esc(label(p).replace(" (simulado)",""))+'</h2><span class="status '+(p.origen==="simulado"?"sim":"")+'">'+status(p)+'</span>';
 const simulated=p.origen==="simulado";
 $("individualOrigin").className=simulated?"simulation-notice":"research-notice";
 $("individualOrigin").innerHTML=simulated?'<strong>Configuración ficticia</strong><p>Este caso utiliza puntajes simulados con fines didácticos. La evaluación de casos reales y la validación del modelo se realizarán durante el posdoctorado.</p>':'<strong>Valoración preliminar de un caso real</strong><p>PRIER Armstrong ilustra la aplicación del modelo prototípico. La sistematización de evidencias y la validación de las valoraciones forman parte de la investigación propuesta.</p>';
 $("individualMetrics").innerHTML=["IEC","ITC","BCC"].map(c=>metric(c,p)).join("");
 CE_DRAW($("individualDoughnut"),[p],{showTitle:false,detail:$("individualDetail")});
 $("individualDetail").textContent="Seleccioná una dimensión del doughnut para explorar su valor.";
 $("individualInterpretation").innerHTML='<p class="zone-label" style="color:'+(p.zone?.color_punto??"#586f61")+'">'+esc(p.zone?.etiqueta_grafica.join(" ")??"Sin datos suficientes")+'</p><p>'+esc(p.descripcion??"PRIER Armstrong, Santa Fe.")+'</p><p>'+(p.alertas.length?'<span class="alert">Alertas críticas: '+p.alertas.join(", ")+'</span>':'Los puntajes disponibles registran cero alertas críticas.')+'</p><p class="fine">Cobertura de dimensiones: '+p.cobertura+'/12. La evaluación de robustez requiere revisar las dimensiones, las alertas y las evidencias.</p>';
 $("individualValues").innerHTML=valueRows(p);
 $("individualEvidence").innerHTML='<p>'+(p.origen==="simulado"?'Caso hipotético con puntajes simulados. Forma institucional: '+esc(p.forma_institucional)+'.':'Valoraciones preliminares por dimensión. La sistematización de evidencias y la validación de los resultados forman parte del plan de investigación posdoctoral.')+'</p><p class="fine">Los datos faltantes se identifican como s/d. La valoración de cada subindicador requiere su propia evidencia.</p>';
}
$("individualSelect").onchange=()=>{location.hash="aplicaciones/individual/"+$("individualSelect").value};
const exportIndividual=()=>{const s=document.createElementNS("http://www.w3.org/2000/svg","svg");CE_DRAW(s,[byId[individual]]);return s};$("indSvg").onclick=()=>exportSVG(exportIndividual(),"Doughnut_"+individual);$("indPng").onclick=()=>exportPNG(exportIndividual(),"Doughnut_"+individual);
$("indData").onclick=()=>json(byId[individual],"Evaluacion_"+individual+".json");
function renderComparison(){
 const picks=Array.from({length:4},(_,i)=>$("profile"+(i+1)).value).filter(Boolean),records=[...new Set(picks)].map(id=>byId[id]).filter(Boolean);
 const fictitious=records.filter(p=>p.origen==="simulado").length;
 $("comparisonOrigin").className=fictitious?"simulation-notice":"research-notice";
 $("comparisonOrigin").innerHTML=fictitious?'<strong>'+fictitious+' de '+records.length+' perfiles corresponden a configuraciones ficticias</strong><p>Sus puntajes son simulados para explicar el modelo. Los perfiles PRIER, cuando se incluyen, son valoraciones preliminares sujetas a validación. La investigación desarrollará y validará el instrumento.</p>':'<strong>Valoraciones preliminares de PRIER</strong><p>La comparación tiene finalidad didáctica. La sistematización de evidencias y la validación del modelo forman parte del posdoctorado.</p>';
 if(records.length<2){$("compareMessage").textContent="Elegí al menos dos perfiles diferentes."; $("compareDoughnut").replaceChildren();$("compareValues").replaceChildren();$("compareDetail").textContent="Seleccioná dos perfiles diferentes para comparar.";$("compSvg").disabled=$("compPng").disabled=true;return;}$("compSvg").disabled=$("compPng").disabled=false;
 $("compareMessage").textContent=records.length+" perfiles"+(picks.length!==records.length?" · Se omitieron selecciones repetidas.":"");
 CE_DRAW($("compareDoughnut"),records,{detail:$("compareDetail")});
 $("compareDetail").textContent="Seleccioná una dimensión para comparar sus valores.";
 $("compareValues").innerHTML='<table class="datatable"><thead><tr><th scope="col">Dimensión / índice</th>'+records.map(p=>'<th scope="col">'+esc(label(p))+'</th>').join("")+'</tr></thead><tbody>'+[...codes,"IEC","ITC","BCC"].map(c=>'<tr><th scope="row">'+esc(c+" · "+(names[c]??meta.indices_sinteticos[c].nombre_metodologico))+'</th>'+records.map(p=>'<td class="number '+(p.alertas.includes(c)?"alert":"")+'">'+fmt(p.vals[c]??p.indices[c],1,c==="BCC")+(p.alertas.includes(c)?" !":"")+'</td>').join("")+'</tr>').join("")+'</tbody></table>';
}
for(let i=1;i<=4;i++)$("profile"+i).onchange=renderComparison;
$("compSvg").onclick=()=>exportSVG("compareDoughnut","Perfiles_CE");$("compPng").onclick=()=>exportPNG("compareDoughnut","Perfiles_CE");
$("simCsv").onclick=()=>download("\ufeff"+CE.valuesCSV(simulados),"Casos_simulados_CE.csv","text/csv;charset=utf-8");
$("downloadCatalog").onclick=()=>json(M,"Sistema_indicadores_CE_v1.json");
$("downloadSchema").onclick=()=>json(M.modelo_registro.esquema_json,"Esquema_registro_CE.json");
const frames={multiFrame:"simulados",trajectoryFrame:"trayectoria",heatFrame:"heatprier"};
let requestedTab="matrix";
function initFrame(id){
 const f=$(id);if(f.dataset.loaded)return;f.dataset.loaded="yes";
 const code="window.CE_DATA="+JSON.stringify(window.CE_DATA).replaceAll("</","<\\/")+";\n"+CE_FRAME_RUNTIME;
 f.srcdoc=CE_COMPONENTS[frames[id]].replace("</head>",id==="multiFrame"?"<style>.top nav.tabs{display:none!important}</style></head>":"</head>").replace("<script>","<script>"+code.replaceAll("</script","<\\/script")+"</script><script>");
 if(id==="multiFrame")f.addEventListener("load",()=>f.contentWindow.postMessage({ceTab:requestedTab},"*"));
}
window.addEventListener("message",e=>{
 for(const id of Object.keys(frames)){const f=$(id);if(e.source!==f.contentWindow)continue;
  if(Number.isFinite(e.data?.ceHeight))f.style.height=Math.max(250,Math.min(e.data.ceHeight+6,10000))+"px";
  if(id==="multiFrame"&&CE.byId[e.data?.ceIndividual])location.hash="aplicaciones/individual/"+e.data.ceIndividual;
  if(id==="multiFrame"&&Array.isArray(e.data?.ceCompare)&&e.data.ceCompare.length===2&&e.data.ceCompare.every(x=>byId[x])){ $("profile1").value=e.data.ceCompare[0];$("profile2").value=e.data.ceCompare[1];$("profile3").value=$("profile4").value="";location.hash="aplicaciones/perfiles"; }
 }
});
CE_DRAW($("heroDoughnut"),[byId.P2026],{showTitle:false});
CE_DRAW($("modeloDoughnut"),[byId.P2016],{showTitle:false});for(const id of ["heroDoughnut","modeloDoughnut"])for(const e of $(id).querySelectorAll("[tabindex]")){e.setAttribute("tabindex","-1");e.removeAttribute("role")}
$("trajectoryMetrics").innerHTML=["IEC","ITC","BCC"].map(c=>{const a=byId.P2016.indices[c],b=byId.P2026.indices[c];return '<div><strong>'+c+'</strong><span class="metricvalue">'+fmt(a,1,c==="BCC")+' → '+fmt(b,1,c==="BCC")+'</span><small>Variación: '+exact(b-a,true)+' puntos</small></div>'}).join("");
function route(){
 let [page,sub,arg]=location.hash.slice(1).split("/");
 if(!["inicio","proyecto","modelo","aplicaciones","apoyos"].includes(page))page="inicio";
 document.querySelectorAll(".page").forEach(p=>p.hidden=p.id!==page);
 document.querySelectorAll(".navlinks a").forEach(a=>a.getAttribute("href")==="#"+page?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 if(page==="modelo"){
  if(!["sistema","catalogo","metodologia"].includes(sub))sub="sistema";
  $("modelo").querySelectorAll(".subpage").forEach(p=>p.hidden=p.id!=="model-"+sub);
  if(sub==="catalogo"&&arg)window.selectDimension(arg);
 }
 if(page==="aplicaciones"){
  if(!["individual","matriz","heatmap","perfiles","trayectoria"].includes(sub))sub="individual";
  $("aplicaciones").querySelectorAll(".subpage").forEach(p=>p.hidden=p.id!=="app-"+(["matriz","heatmap"].includes(sub)?"multi":sub));
  if(sub==="individual")renderIndividual(arg&&byId[arg]?arg:individual);
  if(sub==="perfiles")renderComparison();
  if(sub==="trayectoria"){initFrame("trajectoryFrame");initFrame("heatFrame")}
  if(["matriz","heatmap"].includes(sub)){requestedTab=sub==="matriz"?"matrix":"heat";initFrame("multiFrame");$("multiFrame").contentWindow?.postMessage({ceTab:requestedTab},"*")}
 }
 document.querySelectorAll(".subnav a").forEach(a=>a.getAttribute("href")==="#"+page+"/"+sub?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 document.title=({"inicio":"Comunidades energéticas","proyecto":"Proyecto posdoctoral","modelo":"Modelo de evaluación","aplicaciones":"Aplicaciones demostrativas","apoyos":"Apoyos institucionales"}[page])+" · Jorge Chemes";
 window.scrollTo(0,0);
}
document.querySelector(".skip").onclick=e=>{e.preventDefault();$("contenido").focus()};window.addEventListener("hashchange",route);route();
})();
