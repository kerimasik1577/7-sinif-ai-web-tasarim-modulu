const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path = require('node:path');
const repo = path.resolve(__dirname, '..');

// Exercise the real DOM event handlers and session restore for the review lifecycle.
function page(saved=null, priorCompletion=false){
 const elements=new Map(),values=new Map(saved?[['aiweb7-studio-v2',JSON.stringify(saved)]]:[]),listeners={};
 class Node{
  constructor(tag='div'){this.tagName=tag.toUpperCase();this.children=[];this.value='';this.style={};this.dataset={};this.attrs={};this.events={};this.options=[];this.maxLength=220;this.classList={add(){},remove(){}};}
  set id(value){this._id=value;elements.set(value,this);} get id(){return this._id;}
  get selectedOptions(){return this.options.filter(option=>option.value===this.value);}
  append(...children){for(const child of children){child.parentElement=this;this.children.push(child);}}
  replaceChildren(...children){this.children=[];this.append(...children);}
  querySelectorAll(selector){const all=this.children.flatMap(child=>[child,...(child.querySelectorAll?.('*')||[])]);return selector==='*'?all:all.filter(child=>child.tagName===selector.toUpperCase());}
  querySelector(selector){return this.querySelectorAll(selector.replace(':not(:disabled)','')).find(child=>!child.disabled)||null;}
  addEventListener(type,fn){(this.events[type]??=[]).push(fn);}
  dispatchEvent(event){event.target??=this;for(const fn of this.events[event.type]||[])fn(event);}
  click(){this.dispatchEvent({type:'click'});} focus(){}
  setAttribute(key,value){this.attrs[key]=value;} getAttribute(key){return this.attrs[key]??null;}
 }
 const source=fs.readFileSync(repo+'/studio.js','utf8');
 for(const [,id]of source.matchAll(/\$\('([^']+)'\)/g)){const node=new Node();node.id='lab-'+id;}
 for(const [id,options,initial]of [['topic',['water','space','books','custom'],'water'],['theme',['blue','green','purple','orange','space'],'blue'],['layout',['feature','simple','gallery'],'feature']]){
  const node=elements.get('lab-'+id);node.tagName='SELECT';node.value=initial;node.options=options.map(value=>({value,textContent:value}));
 }
 elements.get('lab-audience').value='Okul arkadaşlarım';elements.get('lab-button').value='Destekle';
 elements.get('lab-desktop').attrs['aria-pressed']='true';elements.get('lab-mobile').attrs['aria-pressed']='false';
 const ctx={URL,Blob,setTimeout,clearTimeout,Event:class{constructor(type){this.type=type;}},document:{readyState:'loading',body:new Node(),getElementById:id=>elements.get(id)||null,createElement:tag=>new Node(tag),createTextNode:text=>({textContent:text}),addEventListener:(name,fn)=>listeners[name]=fn},sessionStorage:{getItem:key=>values.get(key)||null,setItem:(key,value)=>values.set(key,value)},externalCompleted:priorCompletion,xp:priorCompletion?30:0,rewarded:priorCompletion,studioCompleted(){this.externalCompleted=true;if(!this.rewarded){this.xp+=30;this.rewarded=true;}},studioChanged(){this.externalCompleted=false;}};
 ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(repo+'/site-engine.js','utf8'),ctx);vm.runInContext(source,ctx);listeners.DOMContentLoaded();
 return {ctx,elements,read:()=>JSON.parse(values.get('aiweb7-studio-v2')),checks:()=>elements.get('lab-checks').querySelectorAll('input'),review(){elements.get('lab-desktop').click();elements.get('lab-mobile').click();for(const check of this.checks()){check.checked=true;check.dispatchEvent({type:'change'});}elements.get('lab-reflection').value='Telefon görünümünü denedim.';elements.get('lab-reflection').dispatchEvent({type:'input'});elements.get('lab-finish').click();}};
}

const a=page();a.review();assert.equal(a.ctx.externalCompleted,true);assert.equal(a.read().review.completed,true);assert.equal(a.ctx.xp,30);
a.checks()[0].checked=false;a.checks()[0].dispatchEvent({type:'change'});assert.equal(a.ctx.externalCompleted,false);assert.equal(a.read().review.completed,false);assert.equal(a.ctx.xp,30);
a.review();a.elements.get('lab-reflection').value=' ';a.elements.get('lab-reflection').dispatchEvent({type:'input'});assert.equal(a.ctx.externalCompleted,false);assert.equal(a.read().review.completed,false);assert.equal(a.ctx.xp,30);
a.review();const completed=a.read();const restored=page(completed,true);assert.equal(restored.ctx.externalCompleted,true);assert.equal(restored.read().review.completed,true);
a.elements.get('lab-build').click();assert.equal(a.ctx.externalCompleted,false);assert.equal(a.read().review.completed,false);assert.ok(a.checks().every(check=>!check.checked));assert.equal(a.ctx.xp,30);
for(const corrupt of [saved=>saved.fields.reflection='',saved=>saved.review.checks[0]=false,saved=>saved.review.mobileSeen=false,saved=>saved.fields.title='']){
 const saved=JSON.parse(JSON.stringify(completed));corrupt(saved);const b=page(saved,true);assert.equal(b.ctx.externalCompleted,false);assert.equal(b.read().review.completed,false);assert.equal(b.ctx.xp,30);
}
const failed=page(completed,true);failed.ctx.WebMimari.render=()=>{throw new Error('Site motoru yüklenemedi.');};failed.elements.get('lab-build').click();assert.equal(failed.ctx.externalCompleted,false);assert.equal(failed.read().review.completed,false);assert.equal(failed.read().review.dirty,true);assert.equal(failed.ctx.xp,30);
const c=page();const buttonRow=c.elements.get('lab-parts').children.find(row=>row.dataset.part==='button');const check=buttonRow.querySelector('input');check.checked=false;check.dispatchEvent({type:'change'});assert.match(c.elements.get('lab-prompt').textContent,/Etkileşim düğmesi olmasın/);assert.ok(!c.elements.get('lab-prompt').textContent.includes('yazan buton kullan'));
c.elements.get('lab-layout').value='gallery';c.elements.get('lab-layout').dispatchEvent({type:'input'});const parsed=c.ctx.WebMimari.fromPrompt(c.elements.get('lab-prompt').textContent);assert.equal(parsed.layout,'gallery');assert.ok(!parsed.order.includes('button'));
console.log('Studio review regression PASS: actual check/reflection/build events invalidate completion; XP retained; valid restore preserved; invalid completed snapshots rejected; generated prompt matches controls.');
