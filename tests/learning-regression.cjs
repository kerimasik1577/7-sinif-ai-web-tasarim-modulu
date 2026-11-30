const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const repo = path.resolve(__dirname, '..');
const source = fs.readFileSync(repo + '/learning.js', 'utf8');
const html = fs.readFileSync(repo + '/index.html', 'utf8');
const quizLiteral = html.match(/const quizQuestions\s*=\s*(\[[\s\S]*?\]);/)[1];
const quizQuestions = vm.runInNewContext('(' + quizLiteral + ')');
const correct = Object.fromEntries(quizQuestions.map((question, index) => [index, question.ans]));
const wrong = Object.fromEntries(quizQuestions.map((question, index) => [index, (question.ans + 1) % question.opts.length]));
const allNotes = Object.fromEntries(Array.from({length:8}, (_, i) => [i + 1, 'Görev ' + (i + 1) + ' için düşüncem.']));

function open(saved, denied = false, beforeInit) {
 const values = new Map(saved === undefined ? [] : [['aiweb7-learning-v2', typeof saved === 'string' ? saved : JSON.stringify(saved)]]);
 const elements = new Map(), options = new Map(), domEvents = new Map();
 const downloads = [], reports = [], navigation = [], retries = [], replay = [];
 let reloads = 0, lastFocus = null;
 function element(id) {
  return {id, value:'', textContent:'', style:{}, events:{}, attributes:{}, disabled:false,
   addEventListener(name, fn) { this.events[name] = fn; },
   setAttribute(name, value) { this.attributes[name] = value; },
   append(){}, prepend(){}, focus(){lastFocus=this;},
   click(){ if (this.events.click) this.events.click(); else if (this.download) downloads.push({name:this.download,href:this.href}); },
   set innerHTML(value) { for (const [,childId] of value.matchAll(/id="([^"]+)"/g)) elements.set(childId, element(childId)); }
  };
 }
 const ids = ['level-bar','level-percent','modal-steps','modal-quiz','homework-prompt-input','free-prompt-input','user-badges-count','modal-badges',...Array.from({length:8},(_,i)=>'maarif-note-'+(i+1)),...Array.from({length:8},(_,i)=>'maarif-status-'+(i+1))];
 for (const id of ids) elements.set(id,element(id));
 const nav = Array.from({length:8},(_,i)=>element('nav-btn-'+(i+1)));
 const makeOptions = q => options.set(q,quizQuestions[q].opts.map((_,i)=>element('q-'+q+'-'+i)));
 quizQuestions.forEach((_,q)=>makeOptions(q));
 const state = {xp:0,badges:0,quizAnswered:0,quizCorrect:0};
 const ctx = {
  quizQuestions,
  document:{readyState:'loading',getElementById:id=>elements.get(id)||null,
   createElement:tag=>element(tag),querySelector:()=>element('main'),
   querySelectorAll(selector) { const q=selector.match(/^\.q-opt-(\d+)$/); return q ? options.get(Number(q[1]))||[] : selector==='.nav-pill'?nav:[]; },
   addEventListener(event, fn) { if(!domEvents.has(event))domEvents.set(event,[]);domEvents.get(event).push(fn); }
  },
  sessionStorage:{getItem:key=>{if(denied)throw Error('denied');return values.get(key)||null;},setItem:(key,value)=>{if(denied)throw Error('quota');values.set(key,value);},removeItem:key=>values.delete(key)},
  state,addXP:points=>{state.xp+=points;},analyzeFreePrompt(){},confirm:()=>true,
  location:{reload(){reloads++;}},Blob,
  URL:{createObjectURL(blob){reports.push(blob);return 'test:report-'+reports.length;},revokeObjectURL(){}},
  setTimeout(fn){fn();},
  goToStep(n,options){navigation.push({n,options});},
  answerFinalQuiz(q,answer,button,meta={}) {
   if(ctx.rejectAnswer || options.get(q).some(x=>x.disabled)) return false;
   options.get(q).forEach(x=>x.disabled=true);
   state.quizAnswered++;
   if(quizQuestions[q].ans===answer){state.quizCorrect++;ctx.awardOnce('quiz-'+q,15);}
   replay.push({q,answer,restoring:meta.restoring===true});
   return true;
  },
  retryFinalQuiz(q){retries.push(q);makeOptions(q);options.get(q)[0].focus();},
  renderFinalQuiz(){quizQuestions.forEach((_,q)=>makeOptions(q));},
  submitHomeworkPrompt(){if(ctx.learningReady()&&elements.get('homework-prompt-input').value.trim().length>=25){ctx.awardOnce('homework',40);state.badges=1;}}
 };
 ctx.window=ctx;
 vm.createContext(ctx);vm.runInContext(source,ctx);
 if(beforeInit)beforeInit(ctx);
 ctx.document.readyState='interactive';
 for(const handler of domEvents.get('DOMContentLoaded')||[])handler({type:'DOMContentLoaded'});
 return {
  ctx,state,values,elements,options,nav,downloads,reports,navigation,retries,replay,
  reloads:()=>reloads,focus:()=>lastFocus,read:()=>JSON.parse(values.get('aiweb7-learning-v2')||'{}'),
  edit(n,text){const field=elements.get('maarif-note-'+n);field.value=text;field.events.input();},
  answer(q,choice){return ctx.answerFinalQuiz(q,choice,options.get(q)[choice]);}
 };
}

(async()=>{
 for (const saved of [undefined,'{broken',null,[],{notes:null,drafts:null,awards:null,quiz:null,firstQuiz:null,step:99,free:[]},{notes:{1:7,9:'outside'},drafts:{1:22},awards:{demo:'15',constructor:1,free:-1},quiz:{0:9,7:1},badge:9}]) {
  const page=open(saved);
  assert.equal(page.state.xp,0);
  assert.equal(page.ctx.learningReady(),false);
  assert.equal(page.elements.get('learning-summary').textContent,'0 / 8 görev · 0 / 5 soru yanıtlandı · 0 doğru');
  assert.equal(page.ctx.awardOnce('demo',15),true);
  assert.equal(page.ctx.awardOnce('demo',15),false);
  assert.equal(page.state.xp,15);
 }
 const preinit=open(undefined,false,ctx=>{assert.doesNotThrow(()=>ctx.studioChanged());assert.doesNotThrow(()=>ctx.studioCompleted());});
 assert.equal(preinit.state.xp,30);

 const page=open({notes:{1:'Bir gözlem',5:'Bir tasarım'},awards:{demo:15,'quiz-0':15},quiz:{0:quizQuestions[0].ans},step:5,homework:'Önceden yazdığım istem',free:'Uzay sitesi',badge:1});
 assert.equal(page.state.xp,30);
 assert.equal(page.elements.get('maarif-note-1').value,'Bir gözlem');
 assert.equal(page.read().drafts[1],'Bir gözlem');
 assert.equal(page.read().firstQuiz[0],quizQuestions[0].ans);
 assert.equal(page.state.quizCorrect,1);
 assert.equal(page.state.quizAnswered,1);
 assert.equal(page.elements.get('modal-quiz').textContent,'1 / 5');
 assert.ok(page.replay.every(answer=>answer.restoring));
 assert.equal(page.navigation.at(-1).n,5);
 assert.equal(page.navigation.at(-1).options.focus,false);
 page.ctx.goToStep(2,{focus:false});
 assert.equal(page.navigation.at(-1).options.focus,false);
 const homework=page.elements.get('homework-prompt-input');
 homework.value='Kaydetmeden sayfayı yenilediğimde korunacak';homework.events.input();
 assert.equal(page.read().homework,homework.value);

 page.edit(1,'Düzelttiğim son düşüncem.');
 assert.equal(page.read().notes[1],'Bir gözlem');
 assert.equal(page.read().drafts[1],'Düzelttiğim son düşüncem.');
 assert.match(page.elements.get('maarif-status-1').textContent,/Taslağın bu sekmede saklandı/);
 assert.equal(page.elements.get('modal-steps').textContent,'0 / 8');
 assert.equal(page.nav[0].title,'Görev henüz tamamlanmadı');
 const draftReload=open(page.read());
 assert.equal(draftReload.elements.get('maarif-note-1').value,'Düzelttiğim son düşüncem.');
 assert.equal(draftReload.elements.get('modal-steps').textContent,'0 / 8');
 draftReload.ctx.saveMaarifNote(1);
 assert.equal(draftReload.read().notes[1],'Düzelttiğim son düşüncem.');
 assert.equal(draftReload.elements.get('modal-steps').textContent,'1 / 8');
 draftReload.edit(1,'');
 assert.equal(draftReload.elements.get('modal-steps').textContent,'0 / 8');
 assert.equal(open(draftReload.read()).elements.get('maarif-note-1').value,'');
 draftReload.ctx.saveMaarifNote(1);
 assert.ok(!Object.hasOwn(draftReload.read().notes,'1'));
 assert.match(draftReload.elements.get('maarif-status-1').textContent,/Not temizlendi/);
 assert.doesNotThrow(()=>draftReload.ctx.saveMaarifNote(9));

 const quiz=open();
 assert.equal(quiz.answer(0,wrong[0]),true);
 assert.equal(quiz.read().quiz[0],wrong[0]);
 assert.equal(quiz.read().firstQuiz[0],wrong[0]);
 assert.equal(quiz.state.quizAnswered,1);
 assert.equal(quiz.state.quizCorrect,0);
 assert.equal(quiz.state.xp,0);
 assert.equal(quiz.answer(0,correct[0]),false);
 assert.equal(quiz.ctx.retryFinalQuiz(0),true);
 assert.equal(quiz.state.quizAnswered,0);
 assert.equal(quiz.state.quizCorrect,0);
 assert.equal(quiz.read().firstQuiz[0],wrong[0]);
 assert.ok(!Object.hasOwn(quiz.read().quiz,'0'));
 assert.equal(quiz.retries.length,1);
 assert.equal(quiz.focus(),quiz.options.get(0)[0]);
 assert.equal(quiz.ctx.retryFinalQuiz(0),false);
 assert.equal(quiz.answer(0,correct[0]),true);
 assert.equal(quiz.state.quizCorrect,1);
 assert.equal(quiz.state.quizAnswered,1);
 assert.equal(quiz.state.xp,15);
 assert.equal(quiz.read().firstQuiz[0],wrong[0]);
 assert.equal(quiz.ctx.retryFinalQuiz(0),false);
 assert.equal(quiz.answer(0,correct[0]),false);
 const quizReload=open(quiz.read());
 assert.equal(quizReload.state.xp,15);
 assert.equal(quizReload.state.quizCorrect,1);
 assert.equal(quizReload.read().firstQuiz[0],wrong[0]);
 assert.equal(quizReload.ctx.retryFinalQuiz(0),false);
 assert.equal(quizReload.ctx.answerFinalQuiz(99,0,{}),false);
 quizReload.ctx.rejectAnswer=true;
 assert.equal(quizReload.answer(1,correct[1]),false);
 assert.ok(!Object.hasOwn(quizReload.read().quiz,'1'));
 assert.ok(!Object.hasOwn(quizReload.read().firstQuiz,'1'));

 const ready=open({notes:allNotes,quiz:correct,studio:true});
 assert.equal(ready.ctx.learningReady(),true);
 assert.equal(ready.elements.get('modal-steps').textContent,'8 / 8');
 ready.edit(2,'Farklı taslak');
 assert.equal(ready.ctx.learningReady(),false);
 assert.equal(ready.elements.get('modal-steps').textContent,'7 / 8');
 ready.ctx.saveMaarifNote(2);
 assert.equal(ready.ctx.learningReady(),true);
 ready.ctx.studioChanged();
 assert.equal(ready.ctx.learningReady(),false);
 ready.ctx.studioCompleted();
 assert.equal(ready.ctx.learningReady(),true);
 const allWrong=open({notes:allNotes,quiz:wrong,studio:true});
 assert.equal(allWrong.ctx.learningReady(),false);
 assert.equal(allWrong.state.quizAnswered,5);
 assert.equal(allWrong.state.quizCorrect,0);

 quiz.edit(1,'Henüz onaylanmayan düşüncem.');
 quiz.elements.get('learning-report').click();
 assert.equal(quiz.downloads[0].name,'ogrenme-raporum.txt');
 const report=await quiz.reports[0].text();
 assert.match(report,/İlk yanıtlar: 0 doğru \/ 5 soru; 1 soru yanıtlandı/);
 assert.match(report,/Güncel yanıtlar: 1 doğru \/ 5 soru; 1 soru yanıtlandı/);
 assert.match(report,/Güncel taslak: Henüz onaylanmayan düşüncem/);
 assert.match(report,/etkinlik puanı; başarı notu değildir/);

 page.values.set('aiweb7-studio-v2','{}');page.values.set('aiweb7-free-v3','{}');
 page.elements.get('learning-reset').click();
 assert.equal(page.values.size,0);assert.equal(page.reloads(),1);
 const denied=open(undefined,true);
 denied.edit(1,'Kaydedilecek düşünce');
 assert.match(denied.elements.get('maarif-status-1').textContent,/yalnız açık sayfada/);
 denied.ctx.saveMaarifNote(1);
 assert.match(denied.elements.get('maarif-status-1').textContent,/Kayıt izni yok/);
 assert.equal(denied.elements.get('modal-steps').textContent,'1 / 8');
 denied.answer(0,wrong[0]);denied.ctx.retryFinalQuiz(0);denied.answer(0,correct[0]);
 assert.equal(denied.state.xp,15);
 assert.equal(denied.state.quizCorrect,1);

 console.log('Learning regression PASS: malformed and legacy records; pre-init hooks; draft autosave/reload/approval/deletion; wrong-answer retry; first/current results; one-time XP; mastery gate; report contents; navigation options; reset; denied storage.');
})().catch(error=>{console.error(error);process.exitCode=1;});
