/* Modelo de cálculo: precisión completa, sin imputación ni índices parciales. */
window.CE = (() => {
 const M = window.CE_DATA.modelo, S = window.CE_DATA.simulados, meta=M.metodologia;
 const common=meta.orden_comun, capture=meta.orden_captura, codes=[...common,...capture], valid=v=>typeof v==="number"&&Number.isFinite(v)&&v>=1&&v<=5;
 const inTenths=a=>a.every(v=>valid(v)&&Math.abs(v*10-Math.round(v*10))<1e-10);
 const tenths=a=>a.reduce((x,y)=>x+Math.round(y*10),0);
 const mean=a=>a.length&&a.every(valid)?(inTenths(a)?tenths(a)/(10*a.length):a.reduce((x,y)=>x+y,0)/a.length):null;
 // Agregación de futuras valoraciones ordinales. Los perfiles consolidados de demostración se guardan aparte.
 function aggregateCapture(code,records){
  const ids=meta.dimensiones[code].subindicadores.map(s=>s.id);
  const candidates=ids.map(id=>records?.[id]??{estado:"s/d"});
  const app=candidates.filter(r=>!(r.estado==="NA"&&typeof r.justificacion==="string"&&r.justificacion.trim()));
  const vals=app.filter(r=>r.estado==="valorado"&&Number.isInteger(r.puntaje)&&valid(r.puntaje)).map(r=>r.puntaje);
  const a=app.length,v=vals.length,q=a?v/a:null;
  const lo=a?(vals.reduce((x,y)=>x+y,0)+a-v)/a:null,hi=a?(vals.reduce((x,y)=>x+y,0)+5*(a-v))/a:null;
  return {valor:a>=2&&v>=Math.max(2,Math.ceil(.6*a))?mean(vals):null,aplicables:a,valorados:v,cobertura:q,limites:[lo,hi],estado:a>=2&&v>=Math.max(2,Math.ceil(.6*a))?(v===a?"completo":"provisional"):"s/d"};
 }
 const round=(x,n=1)=>x==null?"s/d":(Math.round((Math.abs(x)+1e-10)*10**n)/10**n).toFixed(n).replace(".",",");
 const fmt=(x,n=1,plus=false)=>x==null?"s/d":(x<0?"−":plus&&x>0?"+":"")+round(x,n);
 const exact=(x,plus=false)=>x==null?"s/d":(x<0?"−":plus&&x>0?"+":"")+Math.abs(x).toLocaleString("es-AR",{maximumFractionDigits:12,minimumFractionDigits:1,useGrouping:false});
 function calculate(p){
  const vals=Object.fromEntries(common.map((c,i)=>[c,valid(p.common?.[i])?p.common[i]:null]));
  const granular=p.valoraciones_captura_v2??null,agregacion=granular?Object.fromEntries(capture.map(c=>[c,aggregateCapture(c,granular)])):null;
  for(const c of capture) vals[c]=agregacion?agregacion[c].valor:valid(p.capture?.[c])?p.capture[c]:null;
  const cv=common.map(c=>vals[c]),tv=capture.map(c=>vals[c]);
  const IEC=mean(cv), ITC=mean(tv), BCC=IEC==null||ITC==null?null:inTenths(cv)&&inTenths(tv)?(tenths(cv)*capture.length-tenths(tv)*common.length)/(10*common.length*capture.length):IEC-ITC;
  const indices={IEC,ITC,BCC};
  const zone=IEC==null||ITC==null?null:S.zonas[IEC>=3?(ITC<=3?0:1):(ITC<=3?2:3)];
  const alertas=common.filter(c=>["PAR","COM","JUS","VIA"].includes(c)&&valid(vals[c])&&vals[c]<2.5).concat(capture.filter(c=>valid(vals[c])&&vals[c]>4));
  const alertas_indicadores=granular?Object.entries(granular).filter(([id,r])=>r.estado==="valorado"&&r.puntaje===5).map(([id])=>id):null;
  return {...p,common:cv,capture:Object.fromEntries(capture.map(c=>[c,vals[c]])),vals,indices,agregacion_captura:agregacion,alertas_indicadores,zona:zone?.id??null,zone,alertas,alerta_configuracion:IEC!=null&&ITC!=null&&IEC<3&&ITC>3,cobertura:codes.filter(c=>valid(vals[c])).length};
 }
 const preliminares=Object.entries(M.data).map(([year,p])=>calculate({...p,id:"P"+year,origen:"estimacion_preliminar",estado_validacion:"pendiente",procedencia:M.datos_demostrativos.casos_preliminares_metadata[year].fuente}));
 const simulados=S.casos.map(calculate), cases=[...preliminares,...simulados], byId=Object.fromEntries(cases.map(p=>[p.id,p]));
 const label=p=>p.origen==="simulado"?p.id+" · "+p.name+" (simulado)":p.name+" · "+p.year;
 function valuesCSV(records){const enc=v=>'"'+String(v??"").replaceAll('"','""')+'"';return [ ["id","proyecto","periodo","origen","forma_institucional",...codes,"IEC","ITC","BCC","zona","alertas"],...records.map(p=>[p.id,p.name,p.year,p.origen,p.forma_institucional,...codes.map(c=>p.vals[c]),...["IEC","ITC","BCC"].map(c=>p.indices[c]),p.zona,p.alertas.join(";")])].map(a=>a.map(enc).join(",")).join("\r\n");}
 return {M,S,meta,aggregateCapture,common,capture,codes,valid,mean,fmt,exact,calculate,preliminares,simulados,cases,byId,label,valuesCSV};
})();
