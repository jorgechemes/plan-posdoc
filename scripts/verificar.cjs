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
const scripts=['datos','calculos','doughnut','componentes','runtime','catalogo','app','guia-doughnut'];
const html=process.argv[2]?fs.readFileSync(process.argv[2],'utf8'):read('index.html');
const main=environment(html);
const inline=process.argv[2]?[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]):null;
check('Inicialización de sitio y catálogo completo',()=>{for(const [i,f] of scripts.entries())main.run(inline?inline[i]:read('assets/js/'+f+'.js'),f+'.js');assert(main.doc.getElementById('heroDoughnut').children.length>=3);assert.match(main.doc.getElementById('catalogDetail').innerHTML,/PAR.05/);assert.match(main.doc.getElementById('methodContent').innerHTML,/Forma institucional/)});
const C=main.env.CE;
check('16 casos: igualdad exacta índices, posición y alertas con JSON aprobado',()=>{assert.equal(C.simulados.length,16);for(const p of C.simulados){const src=C.S.casos.find(c=>c.id===p.id);for(const c of ['IEC','ITC','BCC'])assert.equal(p.indices[c],src.indices[c]);assert.equal(p.zona,src.zona);assert.equal(p.alertas.join(),src.alertas.join())}});
check('PRIER: índices exactos y BCC sin redondeo intermedio',()=>{assert.equal(C.byId.P2016.indices.IEC,3.3);assert.equal(C.byId.P2016.indices.ITC,2.1);assert.equal(C.byId.P2016.indices.BCC,1.2);assert.equal(C.byId.P2026.indices.IEC,2.225);assert.equal(C.byId.P2026.indices.ITC,3.15);assert.equal(C.byId.P2026.indices.BCC,-.925);assert.equal(C.fmt(-.925),'−0,9')});
check('Casos extremos, faltantes y límites estrictos',()=>{let p={common:Array(8).fill(5),capture:{MER:1,INS:1,TEC:1,DIS:1}};assert.equal(C.calculate(p).indices.BCC,4);p.common=Array(8).fill(1);p.capture={MER:5,INS:5,TEC:5,DIS:5};assert.equal(C.calculate(p).indices.BCC,-4);p.common[0]=null;assert.equal(C.calculate(p).indices.IEC,null);assert.equal(C.calculate(p).indices.BCC,null);assert.equal(C.calculate(p).zona,null);assert.equal(C.byId.S04.indices.BCC,0);assert.equal(C.byId.S04.zona,C.S.zonas[0].id);p.common=Array(8).fill(2.5);p.capture={MER:4,INS:4,TEC:4,DIS:4};assert.equal(C.calculate(p).alertas.length,0)});
const goto=hash=>{main.env.location.hash='#'+hash;main.env.fireWindow('hashchange')};
check('Navegación de las cinco secciones y subpáginas',()=>{for(const p of ['inicio','proyecto','modelo','aplicaciones','apoyos']){goto(p);assert.equal(main.doc.getElementById(p).hidden,false);for(const o of ['inicio','proyecto','modelo','aplicaciones','apoyos'].filter(a=>a!==p))assert.equal(main.doc.getElementById(o).hidden,true)}goto('modelo/catalogo/MER');assert.match(main.doc.getElementById('catalogDetail').innerHTML,/MER.05/);goto('modelo/metodologia');assert(!main.doc.getElementById('model-metodologia').hidden)});
check('Búsqueda, filtro y 12 fichas / 60 subindicadores / 60 rúbricas',()=>{let n=0,r=0;for(const c of C.codes){goto('modelo/catalogo/'+c);const d=C.meta.dimensiones[c];n+=d.subindicadores.length;r+=d.rubrica.length;assert.match(main.doc.getElementById('catalogDetail').innerHTML,new RegExp(c+'\\.05'))}assert.equal(n,60);assert.equal(r,60);const input=main.doc.getElementById('catalogSearch');input.value='diagnóstico participativo';input.fire('input');assert.match(main.doc.getElementById('catalogCount').textContent,/1 de 12|[2-9] de 12/);input.value='ZZZZZZZZ';input.fire('input');assert.match(main.doc.getElementById('catalogCount').textContent,/0 de 12/)});
check('18 evaluaciones individuales, perfil, datos y alertas',()=>{for(const p of C.cases){goto('aplicaciones/individual/'+p.id);assert.match(main.doc.getElementById('individualHeading').innerHTML,new RegExp(p.origen==='simulado'?'CASO SIMULADO':'VALORACIÓN PRELIMINAR'));assert.match(main.doc.getElementById('individualMetrics').innerHTML,/IEC/);assert(main.doc.getElementById('individualDoughnut').children.length>=3)}});
check('Redacción pública y datos institucionales',()=>{goto('proyecto');const html=read('index.html');assert.match(html,/<h3>Lugar de trabajo propuesto<\/h3><p>CITECDE \(UNRN\/CONICET\)<\/p><h3>Dirección propuesta<\/h3><p>Dr\. Santiago Garrido<br>Dr\. Diego Aguiar \(codirección\)<\/p>/);for(const p of C.cases){goto('aplicaciones/individual/'+p.id);assert.doesNotMatch(main.doc.getElementById('individualEvidence').innerHTML,/ZIP|aprobado|suministrado|preexistente|sin evidencia desagregada/i)}assert.doesNotMatch(JSON.stringify(C.M.datos_demostrativos),/ZIP aprobado/i)});
check('Comparación 2–4 perfiles y duplicados',()=>{goto('aplicaciones/perfiles');assert.equal(main.doc.getElementById('compareDoughnut').querySelectorAll('[data-profile]').length,2);main.doc.getElementById('profile3').value='S01';main.doc.getElementById('profile4').value='S05';main.doc.getElementById('profile4').fire('change');assert.equal(main.doc.getElementById('compareDoughnut').querySelectorAll('[data-profile]').length,4);assert.match(main.doc.getElementById('compareValues').innerHTML,/simulado/);main.doc.getElementById('profile4').value='S01';main.doc.getElementById('profile4').fire('change');assert.equal(main.doc.getElementById('compareDoughnut').querySelectorAll('[data-profile]').length,3)});
check('Doughnut: escala interna, márgenes, valores faltantes',()=>{const svg=main.doc.createElementNS('', 'svg');C.byId.P2026.id='P2026';main.env.CE_DRAW(svg,[C.byId.P2026],{showTitle:false});assert.equal(svg.querySelectorAll('[data-kind="common-margin"]').length,3);assert.equal(svg.querySelectorAll('[data-kind="deficit"]').length,5);const q={...C.byId.P2026,common:[null,...C.byId.P2026.common.slice(1)]};main.env.CE_DRAW(svg,[q]);assert(svg.serialize().includes('url(#missing-'));fs.writeFileSync('/tmp/ce_doughnut_test.svg',main.doc.getElementById('heroDoughnut').serialize())});
for(const [tab,id,key] of [['matriz','multiFrame','simulados'],['trayectoria','trajectoryFrame','trayectoria'],['trayectoria','heatFrame','heatprier']]){
 check('Componente integrado '+key,()=>{goto('aplicaciones/'+tab);const src=main.doc.getElementById(id).srcdoc;assert(src&&src.includes('window.CE_DATA'));const fr=environment(src);const code=[...src.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);for(const [i,c]of code.entries())fr.run(c,key+'-'+i+'.js');if(key==='simulados'){const svg=fr.doc.getElementById('matrixSvg');assert.equal(svg.querySelectorAll('[data-case]').length,32);fr.run('E("formFilter").value="2";filterChange();');assert(svg.querySelectorAll('[data-case]').length<32);fr.run('E("formFilter").value="all";E("zoneFilter").value="0";filterChange();');assert.equal(svg.querySelectorAll('[data-case]').length,8);fr.run('showTab("heat")');assert.match(fr.doc.getElementById('heatTable').innerHTML,/S16/);assert(fr.run('heatExport().children.length')>500);fr.run('showTab("profiles")');assert.equal(fr.doc.getElementById('profilesSvg').querySelectorAll('[data-profile]').length,2);fr.run('selectCase("S05")');assert.match(fr.doc.getElementById('caseDetail').innerHTML,/Escenario B/);fr.run('E("formFilter").value="all";E("zoneFilter").value="all";filterChange();');fr.run('highlight(null)');fs.writeFileSync('/tmp/ce_matrix_test.svg',svg.serialize())}else assert(fr.doc.getElementById('figure').children.length>10);});
}
check('Guía didáctica: rótulo del anillo, veinte controles, doce dimensiones, teclado y restablecimiento',()=>{
 goto('modelo/sistema');
 const g=main.doc.getElementById('guia-doughnut'),readTitle=()=>main.doc.getElementById('detail-title').textContent;
 assert(g);assert.equal(main.doc.getElementById('model-sistema').hidden,false);
 assert.equal(readTitle(),'Dos sentidos de evaluación');
 const controls=g.querySelectorAll('[data-key]');
 assert.equal(controls.length,20);
 assert(html.includes('ESPACIO COMÚN, JUSTO Y VIABLE'));
 assert(html.includes('Seleccioná una zona o dimensión.'));
 for(const el of controls){el.click();assert.equal(el.getAttribute('aria-pressed'),'true');assert(readTitle().length>3);assert(main.doc.getElementById('detail-rule').textContent.length>5)}
 const common=controls.find(e=>e.dataset.key==='common');
 common.click();assert.equal(readTitle(),'Espacio común, justo y viable');assert.equal(g.querySelectorAll('.zone-emphasis').length,8);
 controls.find(e=>e.dataset.key==='capture').click();assert.equal(g.querySelectorAll('.capture-emphasis').length,4);
 const par=controls.find(e=>e.dataset.key==='PAR');par.fire('keydown',{key:'Enter'});assert.equal(par.getAttribute('aria-pressed'),'true');
 const pick=main.doc.getElementById('dimension-selector');assert.equal(pick.querySelectorAll('option').length,13);pick.value='GOB';pick.fire('change');assert.equal(pick.value,'GOB');assert.equal(controls.find(e=>e.dataset.key==='GOB').getAttribute('aria-pressed'),'true');
 main.doc.getElementById('reset').click();assert.equal(readTitle(),'Dos sentidos de evaluación');
 goto('modelo/catalogo/PAR');assert.equal(main.doc.getElementById('model-sistema').hidden,true);
 goto('aplicaciones/individual/P2016');assert.equal(main.doc.getElementById('app-individual').hidden,false);assert.equal(main.doc.getElementById('modelo').hidden,true);
});
check('Acceso directo desde el doughnut de Inicio a la guía del modelo',()=>{
 goto('inicio');
 const link=main.doc.getElementById('home-guide-link');assert(link);
 const href=link.getAttribute('href');assert.equal(href,'#modelo/sistema');
 goto(href.slice(1));assert.equal(main.doc.getElementById('inicio').hidden,true);
 assert.equal(main.doc.getElementById('modelo').hidden,false);
 assert.equal(main.doc.getElementById('model-sistema').hidden,false);
 assert(main.doc.getElementById('guia-doughnut'));
});
check('Procedencia explícita, cuatro etiquetas orientativas y apoyos documentados',()=>{
 assert.match(html,/Las 16 configuraciones son ficticias/);
 assert.match(html,/Construcción del modelo durante el posdoctorado/);
 assert.match(html,/con fines didácticos, una primera configuración exploratoria/);
 assert.match(html,/Apoyos institucionales/);
 const expected=['Comunidad energética robusta','Desempeño alto con tensiones de captura','Desarrollo incipiente','Captura alta y baja comunidad'];
 assert.deepEqual(Array.from(C.S.zonas,z=>z.etiqueta_grafica.join(' ')),expected);
 goto('apoyos');assert.equal(main.doc.getElementById('apoyos').hidden,false);assert.equal(main.doc.getElementById('apoyos').querySelectorAll('article').length,6);
 goto('aplicaciones/individual/S01');assert.match(main.doc.getElementById('individualOrigin').innerHTML,/Configuración ficticia/);
 assert.equal(main.doc.getElementById('individualOrigin').className,'simulation-notice');
 goto('aplicaciones/individual/P2026');assert.match(main.doc.getElementById('individualOrigin').innerHTML,/Valoración preliminar de un caso real/);
 goto('aplicaciones/perfiles');main.doc.getElementById('profile1').value='S01';main.doc.getElementById('profile2').value='P2026';main.doc.getElementById('profile1').fire('change');
 assert.match(main.doc.getElementById('comparisonOrigin').innerHTML,/1 de 2 perfiles corresponden a configuraciones ficticias/);
 assert(main.doc.getElementById('compareDoughnut').serialize().includes('CASO FICTICIO · PUNTAJES SIMULADOS'));
});
check('Alcance de investigación separado de la portada y selección exploratoria',()=>{
 const scope=main.doc.getElementById('alcance-investigacion');assert(scope);
 assert.match(html,/junto con otras alternativas, a partir de la revisión conceptual y la evidencia empírica/);
 assert.match(html,/Se definirá y validará qué indicadores resultan pertinentes/);
 assert.match(html,/Catálogo exploratorio de indicadores/);
 assert.match(html,/Configuración exploratoria del modelo/);
});
console.log([...results,...errors].join('\n'));console.log(results.length+' pruebas correctas; '+errors.length+' fallos');if(errors.length)process.exit(1);
