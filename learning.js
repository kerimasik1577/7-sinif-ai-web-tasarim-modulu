(() => {
'use strict';
const $ = id => document.getElementById(id);
const key = 'aiweb7-learning-v2';
const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const has = (object, property) => Object.prototype.hasOwnProperty.call(object, property);
const safeText = (value, max) => typeof value === 'string' ? value.slice(0, max) : '';
const questions = () => typeof quizQuestions !== 'undefined' && Array.isArray(quizQuestions) ? quizQuestions : [];
const validQuestion = q => Number.isInteger(q) && q >= 0 && q < questions().length;
const validAnswer = (q, answer) => validQuestion(q) && Number.isInteger(answer) && answer >= 0 && answer < questions()[q].opts.length;

function restoreData() {
 const restored = {notes:{}, drafts:{}, awards:{}, step:1, quiz:{}, firstQuiz:{}, studio:false, homework:'', free:'', badge:0};
 try {
  const saved = JSON.parse(sessionStorage.getItem(key) || 'null');
  if (!isRecord(saved)) return restored;
  for (let n = 1; n <= 8; n++) {
   const note = isRecord(saved.notes) ? safeText(saved.notes[n], 400).trim() : '';
   if (note) restored.notes[n] = note;
   if (isRecord(saved.drafts) && typeof saved.drafts[n] === 'string') restored.drafts[n] = safeText(saved.drafts[n], 400);
   else if (note) restored.drafts[n] = note;
  }
  if (isRecord(saved.awards)) Object.entries(saved.awards).slice(0, 100).forEach(([id, points]) => {
   if (/^[a-z][a-z0-9-]{0,50}$/.test(id) && !['constructor','prototype'].includes(id) && Number.isFinite(points) && points >= 0 && points <= 1000) restored.awards[id] = points;
  });
  questions().forEach((_, q) => {
   if (isRecord(saved.quiz) && validAnswer(q, saved.quiz[q])) restored.quiz[q] = saved.quiz[q];
   if (isRecord(saved.firstQuiz) && validAnswer(q, saved.firstQuiz[q])) restored.firstQuiz[q] = saved.firstQuiz[q];
   else if (has(restored.quiz, q)) restored.firstQuiz[q] = restored.quiz[q];
  });
  if (Number.isInteger(saved.step) && saved.step >= 1 && saved.step <= 8) restored.step = saved.step;
  restored.studio = saved.studio === true;
  restored.homework = safeText(saved.homework, 12000);
  restored.free = safeText(saved.free, 1200);
  restored.badge = saved.badge === 1 ? 1 : 0;
 } catch (e) { /* An unavailable or damaged record must not block the lesson. */ }
 return restored;
}

let data = restoreData();
function save() {
 try { sessionStorage.setItem(key, JSON.stringify(data)); return true; }
 catch (e) { return false; }
}
function noteConfirmed(n) {
 const note = data.notes[n] || '';
 return Boolean(note.trim()) && String(data.drafts[n] ?? note).trim() === note;
}
function completedCount() {
 return Array.from({length:8}, (_, i) => i + 1).filter(n => noteConfirmed(n) && (n !== 5 || data.studio)).length;
}
function quizStats(answers) {
 const entries = Object.entries(answers).filter(([q, answer]) => validAnswer(Number(q), answer));
 return {answered:entries.length, correct:entries.filter(([q, answer]) => questions()[q].ans === answer).length};
}
function updateQuizCounters() {
 const current = quizStats(data.quiz);
 state.quizAnswered = current.answered;
 state.quizCorrect = current.correct;
 if ($('modal-quiz')) $('modal-quiz').textContent = current.correct + ' / ' + questions().length;
 return current;
}
function paint() {
 const count = completedCount();
 const current = updateQuizCounters();
 const pct = Math.round(count / 8 * 100);
 if ($('level-bar')) $('level-bar').style.width = pct + '%';
 if ($('level-percent')) $('level-percent').textContent = '%' + pct;
 if ($('modal-steps')) $('modal-steps').textContent = count + ' / 8';
 if ($('learning-summary')) $('learning-summary').textContent = count + ' / 8 görev · ' + current.answered + ' / ' + questions().length + ' soru yanıtlandı · ' + current.correct + ' doğru';
 document.querySelectorAll('.nav-pill').forEach((button, i) => {
  button.setAttribute('aria-current', data.step === i + 1 ? 'step' : 'false');
  button.title = noteConfirmed(i + 1) && (i !== 4 || data.studio) ? 'Görev kaydedildi' : 'Görev henüz tamamlanmadı';
 });
}
function noteStatus(n, message) {
 const status = $('maarif-status-' + n);
 if (status && status.textContent !== message) status.textContent = message;
}
function draftStatus(n, persisted) {
 if (noteConfirmed(n)) {
  noteStatus(n, persisted ? 'Notun bu sekmede kaydedildi.' : 'Notun bu sayfada duruyor; tarayıcıya kayıt yapılamadı.');
 } else {
  const present = String(data.drafts[n] || '').trim();
  const next = present ? 'Görevi tamamlamak için Kaydet düğmesine bas.' : 'Görevi tamamlamak için düşünceni yaz ve Kaydet düğmesine bas.';
  noteStatus(n, (persisted ? 'Taslağın bu sekmede saklandı. ' : 'Taslağın yalnız açık sayfada duruyor; tarayıcıya kayıt yapılamadı. ') + next);
 }
}

window.awardOnce = (id, points) => {
 if (has(data.awards, id)) return false;
 data.awards[id] = points;
 addXP(points);
 save();
 return true;
};
window.saveMaarifNote = n => {
 const field = $('maarif-note-' + n);
 if (!Number.isInteger(n) || n < 1 || n > 8 || !field) return;
 data.drafts[n] = safeText(field.value, 400);
 const note = data.drafts[n].trim();
 if (!note) {
  delete data.notes[n];
  const persisted = save();
  noteStatus(n, persisted ? 'Not temizlendi. Görevi tamamlamak için düşünceni yazıp kaydet.' : 'Not bu sayfada temizlendi; tarayıcıya kayıt yapılamadı.');
 } else {
  data.notes[n] = note;
  const persisted = save();
  noteStatus(n, persisted ? 'Notun bu sekmede kaydedildi.' : 'Kayıt izni yok; notun bu sayfa açıkken korunur.');
 }
 paint();
};
window.learningReady = () => Array.from({length:8}, (_, i) => i + 1).every(noteConfirmed) && data.studio && questions().length > 0 && quizStats(data.quiz).correct === questions().length;
window.studioCompleted = () => { data.studio = true; awardOnce('studio', 30); save(); paint(); };
window.studioChanged = () => { data.studio = false; save(); paint(); };

function downloadReport() {
 const first = quizStats(data.firstQuiz);
 const current = quizStats(data.quiz);
 const total = questions().length;
 const report = [
  'AI Web Mimarı 7 - Öğrenme raporu',
  'Öğrenci öz değerlendirmesi — paylaşmadan önce kişisel bilgi içermediğini kontrol et.',
  'XP: ' + state.xp + ' (etkinlik puanı; başarı notu değildir)',
  'Tamamlanan görev: ' + completedCount() + ' / 8',
  'Stüdyo: ' + (data.studio ? 'Kontroller tamamlandı' : 'Kontrol bekliyor'),
  'İlk yanıtlar: ' + first.correct + ' doğru / ' + total + ' soru; ' + first.answered + ' soru yanıtlandı.',
  'Güncel yanıtlar: ' + current.correct + ' doğru / ' + total + ' soru; ' + current.answered + ' soru yanıtlandı.',
  'Yeniden denemeler ilk yanıtı değiştirmez; aynı soru tekrar XP kazandırmaz.',
  ''
 ];
 for (let n = 1; n <= 8; n++) {
  report.push('Görev ' + n + ' — ' + (noteConfirmed(n) ? 'Not onaylandı' : 'Not onay bekliyor'));
  report.push('Onaylı not: ' + (data.notes[n] || 'Henüz kaydedilmedi'));
  if (!noteConfirmed(n) && has(data.drafts, n)) report.push('Güncel taslak: ' + (data.drafts[n].trim() || '(boş)'));
  if (n === 5 && !data.studio) report.push('Stüdyo kontrol listesi henüz tamamlanmadı.');
  report.push('');
 }
 questions().forEach((question, q) => {
  const describe = answers => has(answers, q) ? question.opts[answers[q]] + (answers[q] === question.ans ? ' — doğru' : ' — tekrar gözden geçir') : 'Henüz yanıtlanmadı';
  report.push(question.q, 'İlk yanıt: ' + describe(data.firstQuiz), 'Güncel yanıt: ' + describe(data.quiz), 'Açıklama: ' + question.why, '');
 });
 report.push('Ev görevi taslağı: ' + (data.homework || 'Henüz yazılmadı'));
 const url = URL.createObjectURL(new Blob([report.join('\n')], {type:'text/plain;charset=utf-8'}));
 const link = document.createElement('a');
 link.href = url;
 link.download = 'ogrenme-raporum.txt';
 link.click();
 setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function installSortControls() {
 const list = $('prompt-sort-list');
 if (!list) return;
 const status = document.createElement('p');
 status.id = 'sort-move-status';
 status.className = 'text-sm text-slate-600';
 status.setAttribute('role', 'status');
 list.after(status);
 const controls = new Map();
 const items = () => Array.from(list.querySelectorAll('.prompt-sort-item'));
 function refresh() {
  const rows = items();
  rows.forEach((item, index) => {
   item.setAttribute('aria-posinset', String(index + 1));
   item.setAttribute('aria-setsize', String(rows.length));
   const buttons = controls.get(item);
   if (buttons) { buttons[0].disabled = index === 0; buttons[1].disabled = index === rows.length - 1; }
  });
 }
 window.refreshPromptSort = refresh;
 items().forEach(item => {
  const labels = item.querySelectorAll('span');
  const label = labels.length ? labels[labels.length - 1].textContent.trim() : 'İstem';
  const buttons = [-1, 1].map(direction => {
   const button = document.createElement('button');
   button.type = 'button';
   button.textContent = direction < 0 ? '↑' : '↓';
   button.className = 'bg-white border rounded p-2 ml-1';
   button.setAttribute('aria-label', label + ' bölümünü ' + (direction < 0 ? 'yukarı' : 'aşağı') + ' taşı');
   button.addEventListener('click', () => {
    const target = direction < 0 ? item.previousElementSibling : item.nextElementSibling;
    if (!target) return;
    if (direction < 0) target.before(item); else target.after(item);
    refresh();
    status.textContent = label + ' bölümü ' + (items().indexOf(item) + 1) + '. sırada.';
    (button.disabled ? controls.get(item).find(control => !control.disabled) : button)?.focus();
   });
   item.append(button);
   return button;
  });
  controls.set(item, buttons);
  item.addEventListener('dragend', () => { refresh(); status.textContent = label + ' bölümü ' + (items().indexOf(item) + 1) + '. sırada.'; });
 });
 refresh();
}

function init(event) {
 const summary = document.createElement('div');
 summary.className = 'bg-indigo-50 rounded-xl p-4 space-y-2';
 summary.innerHTML = '<p class="font-bold">Öğrenme yolculuğum</p><p id="learning-summary" role="status"></p><p class="text-sm">Etkinliği dene ve düşünceni yaz. Taslağın otomatik saklanır; notunu onaylamak için Kaydet düğmesine bas. Bir notu değiştirirsen yeniden kaydet. Kişisel bilgi yazma. Kayıtlar bu sekmenin oturumunda kalır; çalışmanı saklamak için raporunu ve tasarımını indir.</p><button id="learning-report" type="button" class="border rounded-lg px-3 py-2 bg-white">Raporumu indir</button> <button id="learning-reset" type="button" class="border rounded-lg px-3 py-2 bg-white">Yeni öğrenci / sıfırla</button>';
 document.querySelector('main').prepend(summary);
 $('learning-report').addEventListener('click', downloadReport);
 $('learning-reset').addEventListener('click', () => {
  if (confirm('Bu oturumdaki öğrenme kayıtları silinsin mi?')) {
   try { sessionStorage.removeItem(key); sessionStorage.removeItem('aiweb7-studio-v2'); sessionStorage.removeItem('aiweb7-free-v3'); } catch (e) {}
   location.reload();
  }
 });
 for (let n = 1; n <= 8; n++) {
  const field = $('maarif-note-' + n);
  if (!field) continue;
  field.value = data.drafts[n] ?? data.notes[n] ?? '';
  if (noteConfirmed(n)) noteStatus(n, 'Notun bu sekmeden geri yüklendi.');
  else if (has(data.drafts, n)) draftStatus(n, true);
  field.addEventListener('input', () => {
   data.drafts[n] = safeText(field.value, 400);
   draftStatus(n, save());
   paint();
  });
 }

 const originalGo = window.goToStep;
 window.goToStep = (n, options) => {
  if (!Number.isInteger(n) || n < 1 || n > 8) return;
  originalGo(n, options);
  data.step = n;
  save();
  paint();
 };
 const originalAnswer = window.answerFinalQuiz;
 const originalRetry = window.retryFinalQuiz;
 window.answerFinalQuiz = (q, answer, button) => {
  if (!validAnswer(q, answer) || has(data.quiz, q)) return false;
  const options = document.querySelectorAll('.q-opt-' + q);
  if (!button || options[answer] !== button || Array.from(options).some(option => option.disabled)) return false;
  if (originalAnswer(q, answer, button) === false) return false;
  if (!has(data.firstQuiz, q)) data.firstQuiz[q] = answer;
  data.quiz[q] = answer;
  save();
  paint();
  return true;
 };
 function restoreQuiz() {
  state.quizAnswered = 0;
  state.quizCorrect = 0;
  Object.entries(data.quiz).forEach(([q, answer]) => {
   const button = document.querySelectorAll('.q-opt-' + q)[answer];
   if (button) originalAnswer(Number(q), answer, button, {restoring:true});
  });
  updateQuizCounters();
 }
 window.retryFinalQuiz = q => {
  if (!validQuestion(q) || !has(data.quiz, q) || data.quiz[q] === questions()[q].ans) return false;
  delete data.quiz[q];
  if (typeof originalRetry === 'function') originalRetry(q);
  else { window.renderFinalQuiz(); restoreQuiz(); }
  save();
  paint();
  return true;
 };
 const originalHomework = window.submitHomeworkPrompt;
 window.submitHomeworkPrompt = () => {
  originalHomework();
  data.homework = safeText($('homework-prompt-input').value, 12000);
  data.badge = state.badges;
  save();
 };
 $('homework-prompt-input').value = data.homework;
 $('homework-prompt-input').addEventListener('input', () => { data.homework = safeText($('homework-prompt-input').value, 12000); save(); });
 $('free-prompt-input').value = data.free;
 $('free-prompt-input').addEventListener('input', () => { data.free = safeText($('free-prompt-input').value, 1200); save(); });
 installSortControls();
 document.querySelectorAll('[onclick^="flipPromptCard"]').forEach(element => {
  if (element.tagName === 'BUTTON') return;
  element.tabIndex = 0;
  element.setAttribute('role', 'button');
  element.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); element.click(); } });
 });

 state.xp = Object.values(data.awards).reduce((sum, points) => sum + Number(points), 0);
 addXP(0);
 state.badges = data.badge;
 $('user-badges-count').textContent = state.badges;
 $('modal-badges').textContent = state.badges;
 const resume = data.step;
 const restoreProgress = () => {
  restoreQuiz();
  if (data.free) analyzeFreePrompt();
  window.goToStep(resume, {focus:false});
  paint();
 };
 if (event?.type === 'DOMContentLoaded' || document.readyState === 'complete') restoreProgress();
 else document.addEventListener('DOMContentLoaded', restoreProgress, {once:true});
 paint();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
