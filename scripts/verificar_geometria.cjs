/* Pruebas automatizadas sin dependencias. El DOM mínimo comprueba lógica y estructura;
   la composición CSS y la descarga efectiva requieren además prueba en navegador. */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert/strict');
const root=path.join(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const errors=[],results=[];
const check=(name,fn)=>{try{fn();results.push('OK · '+name)}catch(e){errors.push('ERROR · '+name+' · '+e.stack)}};
function environment(html){
 let doc;const events={};const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
 class E {
  constructor(tag,attrs={}){this.tagOriginal=tag;this.tagName=tag.toUpperCase();this.attrs={...attrs};this.children=[];this.parentNode=null;this.style={};this.dataset={};this.listeners={};this.value=attrs.value??'';this.checked='checked'in attrs;this.hidden='hidden'in attrs;this._html='';this._text='';for(const [k,v]of Object.entries(attrs))if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase())]=v;
   this.classList={toggle:(c,on)=>{let a=(this.attrs.class??'').split(/\s+/).filter(Boolean).filter(x=>x!==c);if(on)a.push(c);this.attrs.class=a.join(' ')},remove:c=>this.classList.toggle(c,false)};
  }
  get id(){return this.attrs.id??''} get firstChild(){return this.children[0]??null}get lastElementChild(){return this.children.at(-1)??null}get childElementCount(){return this.children.length}
  get textContent(){return this._text+this.children.map(c=>c.textContent).join('')}set textContent(v){this._text=String(v);this.children=[];this._html=''}
  get innerHTML(){return this._html||this.children.map(x=>x.serialize()).join('')}set innerHTML(h){this._html=String(h);this._text='';this.children=[];parse(String(h),this)}
  appendChild(e){this.children.push(e);e.parentNode=this;if(this.tagName==='SELECT'&&!this.value&&e.value)this.value=e.value;return e}
  append(...e){e.forEach(x=>this.appendChild(x))}add(e){this.appendChild(e)}replaceChildren(...e){this.children=[];this._text='';this._html='';this.append(...e)}remove(){if(this.parentNode)this.parentNode.children=this.parentNode.children.filter(x=>x!==this)}
  setAttribute(k,v){this.attrs[k]=String(v);if(k.startsWith('data-'))this.dataset[k.slice(5).replace(/-([a-z])/g,(_,c)=>c.toUpperCase())]=String(v)}
  getAttribute(k){return this.attrs[k]??null}removeAttribute(k){delete this.attrs[k]}
  matches(s){if(s.startsWith('#'))return this.id===s.slice(1);if(s.startsWith('.'))return (this.attrs.class??'').split(/\s+/).includes(s.slice(1));if(s.startsWith('[')){const m=s.match(/^\[([^=\]]+)(?:=["']?([^"']+)["']?)?\]$/);return !!m&&m[1]in this.attrs&&(m[2]===undefined||this.attrs[m[1]]===m[2]);}return this.tagName===s.toUpperCase()}
  querySelectorAll(q){let out=[];const parts=q.split(' ');const search=(node)=>{for(const c of node.children){if(c.matches(parts.at(-1))&&(parts.length===1||c.parentNode?.closest(parts[0])))out.push(c);search(c)}};search(this);return out}
  querySelector(q){return this.querySelectorAll(q)[0]??null}closest(q){return this.matches(q)?this:this.parentNode?.closest(q)??null}
  addEventListener(k,f){(this.listeners[k]??=[]).push(f)}
  fire(k,extra={}){const e={target:this,preventDefault(){},...extra};this['on'+k]?.(e);for(const f of this.listeners[k]??[])f(e)}
  click(){this.fire('click')}scrollIntoView(){}focus(){}getBoundingClientRect(){return {height:900}}cloneNode(){return this}
  serialize(){return '<'+this.tagOriginal+Object.entries(this.attrs).map(([k,v])=>' '+k+'="'+esc(v)+'"').join('')+'>'+esc(this._text)+this.children.map(c=>c.serialize()).join('')+'</'+this.tagOriginal+'>'}
 }
 const voids=new Set(['meta','link','input','img','br','hr','source','area','base','col','embed','param','wbr']);
 function parse(raw,parent){let stack=[parent];let pre=raw.replace(/<!--[\s\S]*?-->/g,'').replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi,'');const re=/<(\/?)([\w-]+)([^<>]*?)>/g;let m;while(m=re.exec(pre)){const [_,end,tag,src]=m;if(end){let i=stack.findLastIndex(e=>e.tagName===tag.toUpperCase());if(i>0)stack.length=i;continue}const attrs={};const ar=/([\w:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;let a;while(a=ar.exec(src))attrs[a[1]]=a[2]??a[3]??a[4]??'';const el=new E(tag,attrs);stack.at(-1).appendChild(el);if(tag==='iframe')el.contentWindow={postMessage:()=>{}};if(!voids.has(tag)&&!src.endsWith('/'))stack.push(el)}}
 const container=new E('document');parse(html,container);
 doc={getElementById:id=>container.querySelector('#'+id),querySelectorAll:q=>container.querySelectorAll(q),querySelector:q=>container.querySelector(q),createElement:t=>new E(t),createElementNS:(n,t)=>new E(t),body:container.querySelector('body'),documentElement:container.querySelector('html'),title:''};
 const context={document:doc,console,location:{hash:''},addEventListener:(k,f)=>(events[k]??=[]).push(f),scrollTo:()=>{},Option:function(name,val){const o=new E('option',{value:val});o.textContent=name;return o},ResizeObserver:class{observe(){}},parent:{postMessage:()=>{}},setTimeout,clearTimeout,Blob,URL,XMLSerializer:class{serializeToString(x){return x.serialize()}},Image:class{},alert:()=>{}};
 context.window=context;context.globalThis=context;const env=vm.createContext(context);env.fireWindow=(key,params={})=>{for(const f of events[key]??[])f(params)};
 return {env,doc,run:(code,name='test')=>vm.runInContext(code,env,{filename:name}),E};
}

const main=environment('<svg id="fig"></svg><div id="detalle"></div>');
for(const f of ['datos','calculos','doughnut'])main.run(read('assets/js/'+f+'.js'),f+'.js');
const CE=main.env.CE,svg=main.doc.getElementById('fig');
const g={base:190,roof:303,core:77,outer:416,k:56.5};
const eq=(a,b,label)=>assert(Math.abs(a-b)<1e-8,label+': '+a+' ≠ '+b);
function radii(e){const a=[...e.getAttribute('d').matchAll(/ A ([\d.eE+-]+) ([\d.eE+-]+) /g)].map(m=>+m[1]);assert.equal(a.length,2);return [a[1],a[0]]}
const rows=[];
function auditPanel(panel,p,context){
 for(const [i,c] of CE.common.entries()){
  const v=p.common[i],d=CE.valid(v)?v-3:null,parts=panel.querySelectorAll('[data-code="'+c+'"]');
  const ring=parts.find(e=>e.getAttribute('data-kind')==='ring');assert(ring);
  const [ri,ro]=radii(ring);eq(ri,g.base,c+' base');eq(ro,g.roof,c+' outer ring');
  const def=parts.find(e=>e.getAttribute('data-kind')==='deficit'),mar=parts.find(e=>e.getAttribute('data-kind')==='common-margin');
  if(d===null){assert(def);const [a,b]=radii(def);eq(a,g.core,c);eq(b,g.base,c);assert(!mar);}
  else if(d<0){assert(def&&!mar);const [a,b]=radii(def);eq(b,g.base,c);eq(b-a,-d*g.k,c+' deficit');rows.push([context,p.id,c,v,d,b-a,a,b]);}
  else if(d>0){assert(mar&&!def);const [a,b]=radii(mar);eq(a,g.base,c);eq(b-a,d*g.k,c+' margin');rows.push([context,p.id,c,v,d,b-a,a,b]);}
  else{assert(!def&&!mar);rows.push([context,p.id,c,v,d,0,g.base,g.base]);}
 }
 for(const c of CE.capture){
  const v=p.capture[c],d=CE.valid(v)?v-3:null,parts=panel.querySelectorAll('[data-code="'+c+'"]');
  const excess=parts.find(e=>e.getAttribute('data-kind')==='excess');
  if(d===null){assert(excess);const [a,b]=radii(excess);eq(a,g.roof,c);eq(b,g.outer,c);}
  else if(d>0){assert(excess);const [a,b]=radii(excess);eq(a,g.roof,c);eq(b-a,d*g.k,c+' excess');rows.push([context,p.id,c,v,d,b-a,a,b]);}
  else{assert(!excess);rows.push([context,p.id,c,v,d,0,g.roof,g.roof]);}
 }
 for(const [scale,lo,hi,r0] of [['common',1,5,g.core],['capture',3,5,g.roof]]){
  const ticks=panel.querySelectorAll('[data-scale="'+scale+'"]');assert.equal(ticks.length,hi-lo+1);
  for(const e of ticks){const v=+e.getAttribute('data-score');eq(+e.getAttribute('data-radius'),r0+(v-lo)*g.k,scale+' tick '+v);assert.equal(e.textContent,String(v));}
 }
 const circles=panel.querySelectorAll('circle').map(c=>+c.getAttribute('r'));
 for(const r of [g.core,g.base-56.5,g.base,g.base+56.5,g.base+113,g.roof,g.roof+56.5,g.outer])assert(circles.some(x=>Math.abs(x-r)<1e-8),'Guide '+r+' absent');
}
function draw(records,context,showTitle=true){
 main.env.CE_DRAW(svg,records,{showTitle,detail:main.doc.getElementById('detalle')});
 let panels=svg.querySelectorAll('[data-profile]');assert.equal(panels.length,records.length);
 panels.forEach((p,i)=>auditPanel(p,records[i],context));
}
for(const p of CE.cases)draw([p],'individual',false);
const all=rows.length;
draw([CE.byId.P2016,CE.byId.P2026],'comparacion');
draw([CE.byId.P2016,CE.byId.P2026,CE.byId.S01,CE.byId.S05],'comparacion4');
draw([CE.byId.P2016],'portada_modelo',false);
for(const v of [1,1.2,2,2.8,3,3.2,4,4.6,5,null]){
 const p={...CE.byId.P2016,id:'test-'+v,name:'Test',year:String(v),common:CE.common.map(()=>v),capture:Object.fromEntries(CE.capture.map(c=>[c,v]))};draw([p],'extremos');
}
{
 main.run(read('assets/js/runtime.js'));
 const runtime=main.env.CE_FRAME_RUNTIME;
 assert(runtime.includes(read('assets/js/doughnut.js').trim()),'Runtime integrado difiere del renderer');
 // El runtime de iframe usa el mismo renderizador y datos.
 main.run(runtime,'runtime');
 draw([CE.byId.S01,CE.byId.S05],'iframe');
}
draw([CE.byId.P2016],'visualizacion_PR2016');

console.log('Perfiles individuales:',CE.cases.length,'· dimensiones verificadas en los casos:',all,'· total de comprobaciones de valor y radio:',rows.length);
console.log('Guías verificadas y extremos; errores de proporcionalidad: 0.');

const guide=environment(read('index.html')).doc.getElementById('doughnut-guide');
for(const scale of ['common','capture'])for(const tick of guide.querySelectorAll('[data-scale="'+scale+'"]')){
 const score=+tick.getAttribute('data-score');eq(+tick.getAttribute('data-radius'),scale==='common'?g.core+(score-1)*g.k:g.roof+(score-3)*g.k,'didactic '+scale+' '+score);
 const raw=read('index.html');assert(new RegExp('data-scale="'+scale+'" data-score="'+score+'"[^>]*>'+score+'</text>').test(raw));
}
assert.equal(guide.querySelectorAll('[data-scale="common"]').length,6);
assert.equal(guide.querySelectorAll('[data-scale="capture"]').length,3);
const geo=CE.M.visualizacion.doughnut.geometria;
eq(geo.radio_base_comun,g.base,'public base');eq(geo.radio_techo_captura,g.roof,'public roof');eq(geo.radio_max_exterior,g.outer,'public outer');
console.log('Escalas de puntaje y guías didácticas verificadas; copia pública de geometría coherente.');
