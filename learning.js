(() => {
'use strict';
const $=id=>document.getElementById(id), key='aiweb7-learning-v2';
const isRecord=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
const safeText=(value,max)=>typeof value==='string'?value.slice(0,max):'';
function restoreData(){
 const restored={notes:{},awards:{},step:1,quiz:{},studio:false,homework:'',free:'',badge:0};
 try{
  const saved=JSON.parse(sessionStorage.getItem(key)||'null');
  if(!isRecord(saved))return restored;
  if(isRecord(saved.notes))for(let n=1;n<=8;n++){
   const note=safeText(saved.notes[n],400);
   if(note.trim())restored.notes[n]=note;
  }
  if(isRecord(saved.awards))Object.entries(saved.awards).slice(0,100).forEach(([id,points])=>{
   if(/^[a-z][a-z0-9-]{0,50}$/.test(id)&&!['constructor','prototype'].includes(id)&&Number.isFinite(points)&&points>=0&&points<=1000)restored.awards[id]=points;
  });
  if(isRecord(saved.quiz))for(let q=0;q<5;q++){
   const answer=saved.quiz[q];
   if(Number.isInteger(answer)&&answer>=0&&answer<3)restored.quiz[q]=answer;
  }
  if(Number.isInteger(saved.step)&&saved.step>=1&&saved.step<=8)restored.step=saved.step;
  restored.studio=saved.studio===true;
  restored.homework=safeText(saved.homework,12000);
  restored.free=safeText(saved.free,1200);
  restored.badge=saved.badge===1?1:0;
 }catch(e){}
 return restored;
}
let data=restoreData();
function save(){try{sessionStorage.setItem(key,JSON.stringify(data));return true;}catch(e){return false;}}
function paint(){const n=Object.keys(data.notes).filter(k=>data.notes[k].trim()).length;const count=n-(data.notes[5]&&!data.studio?1:0);const pct=Math.round(count/8*100);if($('level-bar'))$('level-bar').style.width=pct+'%';if($('level-percent'))$('level-percent').textContent='%'+pct;if($('modal-steps'))$('modal-steps').textContent=count+' / 8';if($('learning-summary'))$('learning-summary').textContent=count+' / 8 görev · '+Object.keys(data.quiz).length+' / 5 soru';document.querySelectorAll('.nav-pill').forEach((x,i)=>{x.setAttribute('aria-current',data.step===i+1?'step':'false');x.title=data.notes[i+1]&&(i!==4||data.studio)?'Görev kaydedildi':'Görev henüz tamamlanmadı';});}
window.awardOnce=(id,points)=>{if(Object.prototype.hasOwnProperty.call(data.awards,id))return;data.awards[id]=points;addXP(points);save();};
window.saveMaarifNote=n=>{const field=$('maarif-note-'+n),status=$('maarif-status-'+n);if(!field.value.trim()){status.textContent='Önce kendi düşünceni yaz.';return;}data.notes[n]=field.value.trim();status.textContent=save()?'Bu oturum için kaydedildi.':'Kayıt izni yok; bu sayfa açıkken ilerleyebilirsin.';paint();};
window.learningReady=()=>Array.from({length:8},(_,i)=>i+1).every(n=>String(data.notes[n]||'').trim())&&data.studio&&Object.keys(data.quiz).length===5;
window.studioCompleted=()=>{data.studio=true;awardOnce('studio',30);save();paint();};
window.studioChanged=()=>{data.studio=false;save();paint();};
function downloadReport(){const report=['AI Web Mimarı 7 - Öğrenme raporu','Öğrenci öz değerlendirmesi — paylaşmadan önce kişisel bilgi içermediğini kontrol et.','XP: '+state.xp,'Tamamlanan görev: '+$('modal-steps').textContent,'Stüdyo: '+(data.studio?'Tamamlandı':'Devam ediyor'),'Öğrenme kontrolü: '+state.quizCorrect+'/'+state.quizAnswered,'',...Array.from({length:8},(_,i)=>'Görev '+(i+1)+': '+(data.notes[i+1]||'Henüz kaydedilmedi')),'Ev görevi: '+data.homework].join('\n');const url=URL.createObjectURL(new Blob([report],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='ogrenme-raporum.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function init(event){
const summary=document.createElement('div');summary.className='bg-indigo-50 rounded-xl p-4 space-y-2';summary.innerHTML='<p class="font-bold">Öğrenme yolculuğum</p><p id="learning-summary" role="status"></p><p class="text-sm">Her adımda etkinliği dene, düşünceni yaz ve Kaydet düğmesine bas. İstediğin adıma geri dönebilirsin. Kişisel bilgi yazma; kayıtlar bu tarayıcı oturumunda kalır.</p><button id="learning-report" type="button" class="border rounded-lg px-3 py-2 bg-white">Raporumu indir</button> <button id="learning-reset" type="button" class="border rounded-lg px-3 py-2 bg-white">Yeni öğrenci / sıfırla</button>';document.querySelector('main').prepend(summary);
$('learning-report').addEventListener('click',downloadReport);$('learning-reset').addEventListener('click',()=>{if(confirm('Bu oturumdaki öğrenme kayıtları silinsin mi?')){try{sessionStorage.removeItem(key);sessionStorage.removeItem('aiweb7-studio-v2');sessionStorage.removeItem('aiweb7-free-v3');}catch(e){}location.reload();}});
for(let n=1;n<=8;n++){$('maarif-note-'+n).value=data.notes[n]||'';}
const originalGo=window.goToStep;window.goToStep=n=>{originalGo(n);data.step=n;save();paint();};
const originalAnswer=window.answerFinalQuiz;window.answerFinalQuiz=(q,o,btn)=>{if(data.quiz[q]!==undefined)return;originalAnswer(q,o,btn);data.quiz[q]=o;save();paint();};
const originalHomework=window.submitHomeworkPrompt;window.submitHomeworkPrompt=()=>{originalHomework();data.homework=$('homework-prompt-input').value;data.badge=state.badges;save();};
$('homework-prompt-input').value=data.homework||'';$('homework-prompt-input').addEventListener('input',()=>{data.homework=$('homework-prompt-input').value;save();});$('free-prompt-input').value=data.free||'';$('free-prompt-input').addEventListener('input',()=>{data.free=$('free-prompt-input').value;save();});
document.querySelectorAll('#prompt-sort-list .prompt-sort-item').forEach(item=>{[-1,1].forEach(d=>{const b=document.createElement('button');b.type='button';b.textContent=d<0?'↑':'↓';b.className='bg-white border rounded p-2 ml-1';b.setAttribute('aria-label',d<0?'Yukarı taşı':'Aşağı taşı');b.addEventListener('click',()=>{const target=d<0?item.previousElementSibling:item.nextElementSibling;if(target){if(d<0)target.before(item);else target.after(item);}b.focus();});item.append(b);});});
document.querySelectorAll('[onclick^="flipPromptCard"]').forEach(el=>{el.tabIndex=0;el.setAttribute('role','button');el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();el.click();}});});
state.xp=Object.values(data.awards).reduce((a,b)=>a+Number(b),0);addXP(0);state.badges=data.badge||0;$('user-badges-count').textContent=state.badges;$('modal-badges').textContent=state.badges;
const resume=data.step;const restoreProgress=()=>{state.quizAnswered=0;state.quizCorrect=0;Object.entries(data.quiz).forEach(([q,o])=>{const btn=document.querySelectorAll('.q-opt-'+q)[o];if(btn)originalAnswer(Number(q),o,btn);});if(data.free)analyzeFreePrompt();window.goToStep(resume);paint();};if(event?.type==='DOMContentLoaded'||document.readyState==='complete')restoreProgress();else document.addEventListener('DOMContentLoaded',restoreProgress,{once:true});paint();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
