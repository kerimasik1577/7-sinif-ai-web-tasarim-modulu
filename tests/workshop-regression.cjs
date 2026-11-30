const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path = require('node:path');
const repo = path.resolve(__dirname, '..');
const source=fs.readFileSync(repo+'/workshop.js','utf8');
const engine=fs.readFileSync(repo+'/site-engine.js','utf8');
function page(studioDesign,studioPrompt,saved){
 const values=new Map(saved?[['aiweb7-free-v3',JSON.stringify(saved)]]:[]),elements=new Map(),events={};
 let lastDesign=null,htmlCounter=0;
 function node(id){return {id,value:'',textContent:'',style:{},dataset:{},options:[],listeners:{},disabled:false,attributes:{},classList:{add(){},remove(){}},addEventListener(name,fn){(this.listeners[name]??=[]).push(fn);},dispatchEvent(event){for(const fn of this.listeners[event.type]||[])fn(event);},focus(){},setAttribute(k,v){this.attributes[k]=v;},getAttribute(k){return this.attributes[k];},removeAttribute(k){delete this.attributes[k];},showModal(){},close(){this.dispatchEvent({type:'close'});},click(){this.dispatchEvent({type:'click'});}};}
 const ids=[...source.matchAll(/\$\('([^']+)'\)/g)].map(m=>m[1]);
 for(const id of ids)elements.set(id,node(id));
 const tip=node('tip-simple');tip.dataset.tip='Sade bir düzen kullan.';
 for(const id of ['gallery','game','quiz','layout']){
  const el=node('free-'+id);el.value='auto';el.options=(id==='layout'?['auto','feature','simple','gallery']:['auto','yes','no']).map(value=>({value}));elements.set(el.id,el);
 }
 elements.get('lab-prompt').textContent=studioPrompt;
 elements.get('lab-theme').value='blue';
 elements.get('free-export').disabled=true;elements.get('free-expand').disabled=true;
 const ctx={URL,Blob,setTimeout,Event:class{constructor(type){this.type=type;}},
  document:{readyState:'interactive',getElementById:id=>elements.get(id)||null,querySelectorAll:selector=>selector==='[data-tip]'?[tip]:[],createElement:tag=>node(tag)},
  sessionStorage:{getItem:key=>values.get(key)||null,setItem:(key,value)=>values.set(key,value)},
  addEventListener:(name,fn)=>{events[name]=fn;},awardOnce(){},playTone(){},analyzeFreePrompt(){},
  WebStudio:{getDesign:()=>studioDesign}
 };
 ctx.window=ctx;vm.createContext(ctx);vm.runInContext(engine,ctx);
 const realRender=ctx.WebMimari.render;
 ctx.WebMimari.render=design=>{lastDesign=JSON.parse(JSON.stringify(design));htmlCounter++;return realRender(design);};
 vm.runInContext(source,ctx);
 return {ctx,elements,values,read:()=>JSON.parse(values.get('aiweb7-free-v3')||'{}'),design:()=>lastDesign,renders:()=>htmlCounter,
  import(){elements.get('work-use-studio').click();ctx.FreeWorkshop.build();},
  edit(text){elements.get('free-prompt-input').value=text;elements.get('free-prompt-input').dispatchEvent({type:'input'});},
  choose(id,value){elements.get('free-'+id).value=value;elements.get('free-'+id).dispatchEvent({type:'change'});},
  build(){ctx.FreeWorkshop.build();},tip(){tip.click();}
 };
}
const design={key:'water',title:'Öğrencinin kendisinin hazırladığı çok uzun ama özgün tasarım başlığı 123',message:'Suyu birlikte koruyalım.',audience:'Benim sınıfım',theme:'purple',button:'Sözümü veriyorum',layout:'gallery',order:['nav','gallery','intro','cards','footer'],cards:[['💧','Özgün kart 1','Benim ilk bilgim'],['🚰','Özgün kart 2','Benim ikinci bilgim'],['🌊','Özgün kart 3','Benim üçüncü bilgim']],images:[{src:'data:image/png;base64,aA==',alt:'Benim fotoğrafım',caption:'Kendi görselim',credit:'Yüklediğin görsel'}]};
const prompt='Okul arkadaşlarım için "'+design.title+'" başlıklı bir web sitesi tasarla. Amaç: Suyu birlikte koruyalım. Renk: Mor. Bölümler: Üst menü, Görsel galerisi, Başlık ve giriş, Bilgi kartları, Alt bilgi.';
const a=page(design,prompt);a.import();
assert.equal(a.design().key,'water');assert.equal(a.design().title,design.title);assert.equal(a.design().button,design.button);
assert.deepEqual(a.design().order,design.order);assert.deepEqual(a.design().images,design.images);assert.deepEqual(a.design().cards,design.cards);
assert.equal(a.design().theme,'purple');assert.equal(a.design().gallery,true);assert.equal(a.design().game,false);
assert.equal(a.read().imported.sourcePrompt,prompt);
a.edit(prompt+' Altı bilgi kartı kullan.');
assert.equal(a.elements.get('free-export').disabled,true);assert.equal(a.read().lastPrompt,'');
a.build();assert.equal(a.design().cards.length,6);assert.deepEqual(a.design().cards.slice(0,3),design.cards);assert.deepEqual(a.design().images,design.images);
assert.equal(a.design().key,'water');assert.equal(a.design().title,design.title);assert.equal(a.design().button,design.button);
assert.deepEqual(design.order,['nav','gallery','intro','cards','footer']);assert.equal(design.cards.length,3);
a.choose('gallery','no');a.build();assert.equal(a.design().gallery,false);
a.choose('gallery','auto');a.edit(prompt+' Bilgi kartları olmasın.');a.build();
assert.ok(!a.design().order.includes('cards'));assert.ok(!a.elements.get('free-design-summary').textContent.includes('bilgi kartı'));
const b=page(design,prompt,a.read());assert.equal(b.renders(),1);assert.equal(b.design().key,'water');assert.equal(b.design().title,design.title);
b.edit('Mavi robotik sitesi, mini oyun ve mini test ekle.');b.build();
assert.equal(b.design().key,'robots');assert.equal(b.design().images,undefined);assert.notEqual(b.design().cards[0][1],design.cards[0][1]);
const old={prompt,choices:{gallery:'yes',game:'no',quiz:'no',layout:'gallery'},lastPrompt:prompt,imported:JSON.parse(JSON.stringify(design))};
const c=page(design,prompt,old);assert.equal(c.renders(),1);assert.equal(c.design().title,design.title);assert.equal(c.read().imported.sourcePrompt,prompt);
const explicit=prompt.replace('Amaç:', 'Konu: su tasarrufu. Amaç:');
const d=page(design,explicit);d.import();d.tip();d.build();assert.equal(d.design().layout,'simple');assert.equal(d.elements.get('free-layout').value,'simple');
d.edit(explicit.replace('Suyu birlikte koruyalım.','Muslukları kapatmayı öğrenelim.'));d.build();assert.equal(d.design().message,'Muslukları kapatmayı öğrenelim.');assert.deepEqual(d.design().cards,design.cards);
d.edit(explicit.replace('Konu: su tasarrufu.','Konu: SU TASARRUFU.'));d.build();assert.deepEqual(d.design().cards,design.cards);
d.edit(explicit.replace('Konu: su tasarrufu.','Konu: matematik.').replace('Suyu birlikte koruyalım.','Şekilleri karşılaştıralım.'));d.build();assert.equal(d.design().key,'general');assert.equal(d.design().images,undefined);assert.notEqual(d.design().cards[0][1],design.cards[0][1]);
const oldCredit=JSON.parse(JSON.stringify(old));oldCredit.imported.images[0].credit='Kendi görselin';const e=page(design,prompt,oldCredit);assert.equal(e.design().images[0].credit,'Yüklediğin görsel');assert.equal(oldCredit.imported.images[0].credit,'Kendi görselin');
for(const saved of [{imported:null,prompt:7}, {prompt:'Uzay sitesi',choices:null,imported:{cards:null}}, {prompt:'Uzay sitesi',choices:{gallery:'invalid'},lastPrompt:'different'}])assert.doesNotThrow(()=>page(design,prompt,saved));
console.log('Workshop regression PASS: exact studio handoff; six-card extension; custom text/photo retention; no snapshot mutation; choice overrides; omitted-card summary; clean restore; topic/purpose edits; working Sade tip; old state/credit migration; malformed state.');
