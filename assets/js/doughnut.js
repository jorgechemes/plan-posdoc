/* Propuesta de escala: derivada del renderizador v5. Los datos y cálculos permanecen intactos. */
window.CE_DRAW = (()=>{let counter=0;return function(svg,records,{showTitle=true,detail=null}={}){
const CE=window.CE,common=CE.M.common,capture=CE.M.capture,thresholds=CE.M.thresholds;
const data=Object.fromEntries(records.map(p=>[CE.label(p),p]));
const NS="http://www.w3.org/2000/svg", uid=++counter;
let root=svg;
const geo=CE.M.visualizacion.doughnut.geometria;
const C={x:660,y:540,Ri:geo.radio_base_comun,Ro:geo.radio_techo_captura,core:geo.radio_centro_indices,outer:geo.radio_max_exterior};
const palette={ink:"#233b32",muted:"#52675b",green:"#dcece0",greenDark:"#2b654b",greenText:"#183e2c",inner:"#a83f40",innerLine:"#913133",outer:"#d97e38",outerLine:"#a6531e",guide:"#7d9084",white:"#ffffff",grey:"#b9c2bc"};
const marginGreen="#96c1a0";
const deltaMax=Math.max(...common.map(d=>thresholds[d.code]-1),...capture.map(d=>5-thresholds[d.code]));
const k=(C.Ri-C.core)/Math.max(1,deltaMax);
// Los tres recorridos radiales tienen idéntica extensión por punto.
C.Ro=C.Ri+k*deltaMax; C.outer=C.Ro+k*deltaMax;
const fmt=x=>CE.fmt(x);
const signed=x=>CE.fmt(x,1,true);
const valid=v=>Number.isFinite(v)&&v>=1&&v<=5;
const avg=CE.mean;
const diff=(code,v,isCapture)=>valid(v)?Math.max(0,isCapture?v-thresholds[code]:thresholds[code]-v):null;
const dimName=d=>d.label.join(" ").replace(/- /g,"-");
function el(tag,attrs={},parent=root){let e=document.createElementNS(NS,tag);for(const [q,v] of Object.entries(attrs))e.setAttribute(q,v);parent.appendChild(e);return e}
function t(x,y,s,opts={},parent=root){let e=el("text",{x,y,fill:palette.ink,"font-family":"Arial, Helvetica, sans-serif","font-size":15,...opts},parent);e.textContent=s;return e}
function at(r,a){let q=a*Math.PI/180;return [C.x+r*Math.cos(q),C.y+r*Math.sin(q)]}
function sector(r0,r1,a0,a1){let a=at(r1,a0),b=at(r1,a1),c=at(r0,a1),d=at(r0,a0);let large=a1-a0>180?1:0;return `M ${a.join(" ")} A ${r1} ${r1} 0 ${large} 1 ${b.join(" ")} L ${c.join(" ")} A ${r0} ${r0} 0 ${large} 0 ${d.join(" ")} Z`}
function wedge(r0,r1,a0,a1,fill,attrs={}){if(r1-r0<0.01)return;return el("path",{d:sector(r0,r1,a0,a1),fill,...attrs})}
function circle(r,attrs){return el("circle",{cx:C.x,cy:C.y,r,...attrs})}
function line(x1,y1,x2,y2,attrs={}){return el("line",{x1,y1,x2,y2,stroke:palette.guide,"stroke-width":1,...attrs})}
function multiline(x,y,lines,opts={},step=17){for(let i=0;i<lines.length;i++)t(x,y+i*step,lines[i],opts)}
function tangent(a){let r=a+90;if(r>90&&r<270)r+=180;return r}
function group(code){return el("g",{"data-code":code,class:"dim-part"})}
function dataAttrs(code,kind){return {"data-code":code,"data-kind":kind,class:"dim-shape","data-stroke":"none","data-width":"0"}}
function markText(code,g){g.setAttribute("data-code",code);g.setAttribute("class","dim-label")}
function scoreLabel(x,y,v,threshold,opts,parent){
 const a=t(x,y,fmt(valid(v)?v:null),opts,parent);
 if(valid(v)){
  const b=el("tspan",{"font-size":15,"font-weight":600,fill:palette.ink},a);
  b.textContent="\u00a0("+signed(v-threshold)+")";
 }
 return a;
}
function endArc(r,a0,a1,color){
 const a=at(r,a0),b=at(r,a1);
 el("path",{d:`M ${a.join(" ")} A ${r} ${r} 0 0 1 ${b.join(" ")}`,fill:"none",stroke:color,"stroke-width":1.7,"pointer-events":"none"});
}
function guide(r){circle(r,{fill:"none",stroke:"#fff","stroke-width":3.0,"stroke-dasharray":"5 5","pointer-events":"none"});circle(r,{fill:"none",stroke:palette.guide,"stroke-width":1.6,"stroke-dasharray":"5 5","pointer-events":"none"})}
function ruler(a,base,first,last,color,note){
 const r=v=>base+k*(v-first), [x1,y1]=at(r(first),a),[x2,y2]=at(r(last),a);
 const aa=a*Math.PI/180, tx=-Math.sin(aa),ty=Math.cos(aa);
 line(x1,y1,x2,y2,{stroke:color,"stroke-width":1.5,"pointer-events":"none"});
 for(let v=first;v<=last;v++){
  const [x,y]=at(r(v),a);
  line(x-5*tx,y-5*ty,x+5*tx,y+5*ty,{stroke:color,"stroke-width":1.6,"pointer-events":"none"});
  t(x+11,y+4,String(v),{"data-scale":a<0?"capture":"common","data-score":v,"data-radius":r(v),"font-size":16,"font-weight":700,fill:color,stroke:"#fff","stroke-width":4,"paint-order":"stroke","pointer-events":"none"});
 }
 const [x,y]=at(r(last)+18,a);
 t(a<0?x2+32:x+11,a<0?y2+4:y+12,note,{"font-size":14,"font-weight":700,fill:color,stroke:"#fff","stroke-width":4,"paint-order":"stroke","pointer-events":"none"});
}
function renderPanel(year,dx){
 const p=data[year];root=el("g",{transform:`translate(${dx} 0)`},svg);
 if(showTitle){t(C.x,62,p.origen==="simulado"?"CASO FICTICIO · PUNTAJES SIMULADOS":"PRIER · ESTIMACIÓN ORIENTATIVA",{"font-size":24,"font-weight":700,"text-anchor":"middle",fill:p.origen==="simulado"?"#a6531e":"#285d46"});t(C.x,100,year,{"font-size":32,"font-weight":700,"text-anchor":"middle"});}
 // Geometría: déficits radiales hacia dentro y excesos hacia fuera.
 for(let i=0;i<common.length;i++){
  const e=common[i],v=p.common[i],a=-90+i*45,d=diff(e.code,v,false);
  if(d==null)wedge(C.core,C.Ri,a-21.8,a+21.8,`url(#missing-${uid})`,dataAttrs(e.code,"deficit"));
  else if(d>0)wedge(C.Ri-k*d,C.Ri,a-21.8,a+21.8,palette.inner,dataAttrs(e.code,"deficit"));
 }
 for(const e of capture){
  const v=p.capture[e.code],d=diff(e.code,v,true);
  if(d==null)wedge(C.Ro,C.outer,e.a-(180/capture.length-1.2),e.a+(180/capture.length-1.2),`url(#missing-${uid})`,dataAttrs(e.code,"excess"));
  else if(d>0)wedge(C.Ro,C.Ro+k*d,e.a-(180/capture.length-1.2),e.a+(180/capture.length-1.2),palette.outer,dataAttrs(e.code,"excess"));
 }
 // Sectores exteriores independientes; delimitadores y área de selección sin puntaje.
 for(const e of capture){
  const b=e.a+180/capture.length,[x1,y1]=at(C.Ro,b),[x2,y2]=at(C.outer,b);
  line(x1,y1,x2,y2,{stroke:"#b2bfb4","stroke-dasharray":"3 6","stroke-width":1.1,"pointer-events":"none"});
  wedge(C.Ro+1,C.outer,e.a-180/capture.length+1.2,e.a+180/capture.length-1.2,"#fff",{"fill-opacity":"0","pointer-events":"all","data-code":e.code,"data-kind":"exterior-hit","class":"dim-hit","aria-hidden":"true"});
 }
 // Guías por encima de las barras, con contraste visible también dentro de los sectores.
 for(let d=1;d<=deltaMax;d++){guide(C.Ri-k*d);guide(C.Ro+k*d)}
 for(let i=0;i<common.length;i++){
  const e=common[i],a=-90+i*45;
  wedge(C.Ri,C.Ro,a-22.5,a+22.5,palette.green,{"data-code":e.code,"data-kind":"ring",class:"dim-shape",stroke:"#fff","stroke-width":2,"data-stroke":"#fff","data-width":"2",tabindex:"0",role:"button","aria-label":year+" "+dimName(e)+", "+fmt(p.common[i])});
 }
 // Propuesta experimental: margen del espacio común por encima de la base.
 // Se emplea la misma constante k aprobada (56,5 unidades SVG por punto).
 for(let i=0;i<common.length;i++){
  const e=common[i],v=p.common[i],a=-90+i*45,m=valid(v)?Math.max(0,v-thresholds[e.code]):0;
  if(m>0)wedge(C.Ri,C.Ri+k*m,a-21.8,a+21.8,marginGreen,dataAttrs(e.code,"common-margin"));
 }
 // Las guías del margen están dentro del anillo; no representan la captura.
 for(let d=1;d<deltaMax;d++){
  circle(C.Ri+k*d,{fill:"none",stroke:"#fff","stroke-width":2.2,"stroke-dasharray":"4 5","pointer-events":"none"});
  circle(C.Ri+k*d,{fill:"none",stroke:"#789a80","stroke-width":1.0,"stroke-dasharray":"4 5","pointer-events":"none"});
 }
 // Arcos terminales: señalan el radio calculado sin rellenar una superficie adicional.
 for(let i=0;i<common.length;i++){
  const e=common[i],v=p.common[i],a=-90+i*45;
  if(!valid(v))continue;
  const m=v-thresholds[e.code];
  if(m!==0)endArc(C.Ri+k*m,a-21.8,a+21.8,m<0?palette.innerLine:palette.greenDark);
 }
 for(const e of capture){
  const v=p.capture[e.code],d=diff(e.code,v,true);
  if(d>0)endArc(C.Ro+k*d,e.a-(180/capture.length-1.2),e.a+(180/capture.length-1.2),palette.outerLine);
 }
 circle(C.Ri,{fill:"none",stroke:palette.greenDark,"stroke-width":2.5,"pointer-events":"none"});
 circle(C.Ro,{fill:"none",stroke:palette.greenDark,"stroke-width":2.5,"pointer-events":"none"});
 for(let i=0;i<common.length;i++){
  const e=common[i],v=p.common[i],a=-90+i*45,d=diff(e.code,v,false);
  const [x,y]=at((C.Ri+C.Ro)/2,a);
  const g=el("g",{transform:`translate(${x} ${y}) rotate(${tangent(a)})`});markText(e.code,g);
  for(let j=0;j<e.label.length;j++)t(0,-15+j*17,e.label[j],{"text-anchor":"middle","font-size":16,"font-weight":600,fill:palette.greenText,stroke:"#eaf3e9","stroke-width":1.4,"paint-order":"stroke"},g);
  scoreLabel(0,30,v,thresholds[e.code],{"text-anchor":"middle","font-size":25,"font-weight":700,fill:palette.greenDark,stroke:"#eaf3e9","stroke-width":2,"paint-order":"stroke"},g);
 }
 for(const e of capture){
  const v=p.capture[e.code],d=diff(e.code,v,true),rr=d==null?C.outer:C.Ro+k*d;
  const [x1,y1]=at(rr+4,e.a),[x2,y2]=at(427,e.a),right=Math.cos(e.a*Math.PI/180)>0,x3=x2+(right?1:-1)*(Math.abs(Math.cos(e.a*Math.PI/180))<0.9?62:20);
  const g=group(e.code);g.setAttribute("tabindex","0");g.setAttribute("role","button");g.setAttribute("aria-label",year+" "+dimName(e)+", "+fmt(v));
  const anchor=right?"start":"end",tx=x3+(right?8:-8);
  const labelRect=el("rect",{x:right?tx-4:tx-176,y:y2-30,width:180,height:74,rx:3,fill:"#fff",opacity:0,"data-kind":"labelbox"},g);
  el("line",{x1,y1,x2,y2,stroke:"#879b8e","stroke-width":1.4},g);el("line",{x1:x2,y1:y2,x2:x3,y2,stroke:"#879b8e","stroke-width":1.4},g);
  el("circle",{cx:x1,cy:y1,r:2.6,fill:d>0?palette.outerLine:palette.muted},g);
  for(let j=0;j<e.label.length;j++)t(tx,y2-12+j*18,e.label[j],{"text-anchor":anchor,"font-size":15.2,"font-weight":600},g);
  scoreLabel(tx,y2+38,v,thresholds[e.code],{"text-anchor":anchor,"font-size":27,"font-weight":700,fill:d>0?palette.outerLine:palette.muted},g);
 }
 // Escala orientada: 0 en el límite de referencia; una unidad de puntuación por guía.
 
 // Síntesis central.
 circle(C.core,{fill:"#fff",stroke:"#788d7e","stroke-width":1.4,"pointer-events":"none"});
 const {IEC:iec,ITC:itc,BCC:bcc}=CE.calculate(p).indices;
 t(C.x,C.y-40,"ÍNDICES",{"font-size":14,"font-weight":700,"text-anchor":"middle","letter-spacing":.7});
 t(C.x-33,C.y-10,"IEC",{"font-size":12,"font-weight":700,"text-anchor":"middle",fill:palette.muted});
 t(C.x+33,C.y-10,"ITC",{"font-size":12,"font-weight":700,"text-anchor":"middle",fill:palette.muted});
 t(C.x-33,C.y+12,fmt(iec),{"font-size":24,"font-weight":700,"text-anchor":"middle",fill:palette.greenDark});
 t(C.x+33,C.y+12,fmt(itc),{"font-size":24,"font-weight":700,"text-anchor":"middle",fill:palette.outerLine});
 line(C.x-40,C.y+24,C.x+40,C.y+24,{stroke:"#c7d2c9"});
 t(C.x,C.y+43,"BCC "+signed(bcc),{"font-size":16,"font-weight":700,"text-anchor":"middle",fill:bcc<0?palette.innerLine:palette.greenDark});
 // Escalas originales, una por variable. El radio del límite común 5 coincide
 // geométricamente con el inicio del exceso de captura (puntaje 3).
 ruler(67.5,C.core,1,5,palette.greenDark,"Común");
 ruler(-90,C.Ro,3,5,palette.outerLine,"Captura");
 root=svg;
}


root=svg;svg.replaceChildren();const n=records.length, columns=Math.min(2,n), rows=Math.ceil(n/columns);
const w=1320*columns,h=showTitle?rows*990+100:880;
svg.setAttribute("xmlns",NS);svg.setAttribute("width",w);svg.setAttribute("height",h);
svg.setAttribute("viewBox",showTitle?`0 0 ${w} ${h}`:"0 105 1320 880");
svg.setAttribute("aria-label","Doughnut: "+records.map(CE.label).join("; "));
el("rect",{x:0,y:0,width:w,height:showTitle?h:980,fill:"#fff"});
const defs=el("defs"),pat=el("pattern",{id:"missing-"+uid,width:8,height:8,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},defs);
el("rect",{width:8,height:8,fill:"#edf0ed"},pat);el("line",{x1:0,y1:0,x2:0,y2:8,stroke:"#a6afa9","stroke-width":2},pat);
records.forEach((p,i)=>{
 const key=CE.label(p),dx=(i%columns)*1320,dy=Math.floor(i/columns)*990;
 renderPanel(key,dx);svg.lastElementChild.setAttribute("transform",`translate(${dx} ${dy})`);
 svg.lastElementChild.setAttribute("data-profile",p.id);
});
if(showTitle){
 const y=h-42;
 t(30,y,"Puntaje original · Desviación respecto de 3 entre paréntesis · Cada guía = 1 punto",{"font-size":18,fill:palette.muted});
 t(30,y+25,records.some(p=>p.origen==="simulado")?"Casos ficticios: puntajes simulados. PRIER: valoración preliminar.":"PRIER · Valoración preliminar.",{"font-size":16,fill:palette.muted});
}
const inspect=(target)=>{
 const g=target.closest?.("[data-code]");if(!g||!detail)return;
 const code=g.getAttribute("data-code"),isCap=CE.capture.includes(code),threshold=thresholds[code];
 for(const e of svg.querySelectorAll("[data-code]"))e.classList.toggle("code-active",e.getAttribute("data-code")===code);
 detail.innerHTML="<strong>"+CE.meta.dimensiones[code].nombre_metodologico+" ("+code+")</strong> · "+(isCap?"Techo":"Base")+" provisional "+CE.fmt(threshold)+"<br>"+records.map(p=>{
  const v=CE.calculate(p).vals[code], d=v==null?null:v-threshold;
  const radial=d==null?null:isCap?Math.max(0,d):Math.abs(d);
  const state=d===null?"Sin datos":isCap?(d>0?"Exceso de captura":"Captura dentro del techo"):d<0?"Déficit de comunalidad":d>0?"Margen positivo":"Base alcanzada";
  return (records.length>1?"<strong>"+CE.label(p)+"</strong> · ":"")+"Puntaje: <strong>"+CE.fmt(v)+" / 5</strong> · Desviación: <strong>"+signed(d)+"</strong> · "+state+
   (radial==null?"":" · Extensión radial: "+CE.fmt(radial)+" puntos")+
   (CE.calculate(p).alertas.includes(code)?" · Alerta crítica":"");

 }).join("<br>");
};
svg.onclick=e=>inspect(e.target);svg.onfocusin=e=>inspect(e.target);svg.onpointerover=e=>inspect(e.target);svg.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();inspect(e.target);}};
};})();
