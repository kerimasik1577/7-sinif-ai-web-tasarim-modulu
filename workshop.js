(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const key = 'aiweb7-free-v3';
  const choiceIds = ['gallery', 'game', 'quiz', 'layout'];
  const samples = {
    space: 'Sen bir web tasarımcısısın. Okul arkadaşlarım için "Yıldız Atlası" başlıklı lacivert bir uzay sitesi tasarla. Üç etkileşimli bilgi kartı, görsel galerisi, eşleştirme oyunu ve mini test ekle. Yazılar okunaklı, site telefon ekranına uyumlu olsun.',
    nature: 'Sen bir web tasarımcısısın. 7. sınıf öğrencileri için "Yeşil Gelecek" başlıklı yeşil bir doğa ve geri dönüşüm sitesi tasarla. Üç bilgi kartı, fotoğraf galerisi, eşleştirme oyunu ve mini test olsun.',
    robot: 'Sen bir web tasarımcısısın. Okul arkadaşlarım için "Robotik Atölyesi" başlıklı mavi bir robotik ve kodlama sitesi tasarla. Üç bilgi kartı, görsel galerisi, eşleştirme oyunu, mini test ve "Kulübü destekle" butonu ekle.',
    pizza: 'Sen yaratıcı bir web tasarımcısısın. "Pizza Köşesi" başlıklı turuncu bir pizza sitesi tasarla. Üç pizza kartı, fotoğraf galerisi, eşleştirme oyunu ve "Favorime ekle" butonu olsun. Gerçek sipariş alınmasın.',
    books: 'Sen bir web tasarımcısısın. Okul arkadaşlarım için "Kitap Kaşifleri" başlıklı mor bir kütüphane sitesi tasarla. Üç bilgi kartı, fotoğraf galerisi, eşleştirme oyunu ve mini test ekle. Sade bir düzen olsun.',
    game: 'Sen bir web tasarımcısısın. "Oyun Arenası" başlıklı mor bir oyun kulübü sitesi tasarla. Üç bilgi kartı, görsel galerisi, eşleştirme oyunu, mini test ve "Takımı destekle" butonu olsun.'
  };
  let built = '', lastPrompt = '', imported = null, initialized = false;
  let returnFocus = null;

  function status(message, kind = '') {
    const node = $('free-site-status');
    node.className = 'work-status' + (kind ? ' is-' + kind : '');
    node.textContent = message;
  }
  function choices() {
    return Object.fromEntries(choiceIds.map(id => [id, $('free-' + id).value]));
  }
  function save() {
    if (!initialized) return;
    try {
      sessionStorage.setItem(key, JSON.stringify({prompt: $('free-prompt-input').value, choices: choices(), lastPrompt, imported}));
    } catch (_) {
      $('free-save-status').textContent = 'Tarayıcı kaydı kullanılamıyor. Çalışmanı korumak için HTML dosyanı indir.';
    }
  }
  function copyDesign(design) {
    return {
      ...design,
      order: Array.isArray(design.order) ? [...design.order] : [],
      cards: Array.isArray(design.cards) ? design.cards.filter(Array.isArray).map(card => [...card]) : [],
      images: Array.isArray(design.images) ? design.images.filter(image => image && typeof image === 'object').map(image => ({...image, credit: image.credit === 'Kendi görselin' && String(image.src).startsWith('data:image/') ? 'Yüklediğin görsel' : image.credit})) : []
    };
  }
  function options() {
    if (!window.WebMimari) throw new Error('Site motoru yüklenemedi. Sayfayı yenileyip tekrar dene.');
    const raw = $('free-prompt-input').value.trim();
    const parsed = window.WebMimari.fromPrompt(raw);
    const baseline = imported ? window.WebMimari.fromPrompt(imported.sourcePrompt) : null;
    const changedTopic = baseline && parsed.topic && parsed.key === 'general' && parsed.topic.toLocaleLowerCase('tr-TR') !== baseline.topic.toLocaleLowerCase('tr-TR');
    let result = parsed;
    if (imported && raw === imported.sourcePrompt) {
      // The first handoff is the actual studio design, including its section order.
      result = copyDesign(imported);
    } else if (imported && !changedTopic && (imported.key === parsed.key || parsed.key === 'general')) {
      // Preserve original work while applying the preferences changed in the prompt.
      const original = copyDesign(imported);
      result = {...parsed, key: original.key, audience: original.audience, images: original.images};
      if (parsed.message === baseline.message) result.message = original.message;
      for (const id of ['title', 'theme', 'button']) {
        if (parsed[id] === baseline[id]) result[id] = original[id];
      }
      result.cards = parsed.cards.map((card, index) => [...(original.cards[index] || card)]);
      result.order = original.order;
      const canonical = ['nav', 'intro', 'cards', 'gallery', 'game', 'quiz', 'button', 'footer'];
      for (const id of canonical) {
        const before = baseline.order.includes(id), after = parsed.order.includes(id);
        if (before !== after) {
          if (!after) result.order = result.order.filter(part => part !== id);
          else if (!result.order.includes(id)) {
            const next = canonical.slice(canonical.indexOf(id) + 1).find(part => result.order.includes(part));
            result.order.splice(next ? result.order.indexOf(next) : result.order.length, 0, id);
          }
        }
      }
      for (const id of ['gallery', 'game', 'quiz']) result[id] = result.order.includes(id);
    }
    for (const id of ['gallery', 'game', 'quiz']) {
      const value = $('free-' + id).value;
      if (value !== 'auto') result[id] = value === 'yes';
    }
    const layout = $('free-layout').value;
    if (layout !== 'auto') result.layout = layout;
    return result;
  }
  function describe() {
    $('work-char-count').textContent = $('free-prompt-input').value.length + ' / 1200';
    const summary = $('free-design-summary');
    if (!$('free-prompt-input').value.trim()) {
      summary.textContent = 'Bir fikir seç veya kendi istemini yaz. Ek bileşenleri aşağıdan seçebilirsin.';
      return;
    }
    try {
      const design = options();
      const tags = [design.title];
      if (design.order?.includes('cards')) tags.push((design.cards?.length || 0) + ' bilgi kartı');
      for (const [id, label] of [['gallery', 'galeri'], ['game', 'eşleştirme oyunu'], ['quiz', 'mini test']]) {
        const active = typeof design[id] === 'boolean' ? design[id] : design.order?.includes(id);
        if (active) tags.push(label);
      }
      summary.textContent = tags.join(' · ');
    } catch (_) {
      summary.textContent = 'Tasarım seçenekleri site motoru yüklendiğinde hazır olacak.';
    }
  }
  function dirty() {
    lastPrompt = '';
    $('free-export').disabled = true;
    $('free-expand').disabled = true;
    if (built) status('İstemin değişti. Yeni sürümü görmek için tekrar oluştur.');
    describe();
    save();
  }
  function refresh() {
    $('free-prompt-input').dispatchEvent(new Event('input', {bubbles: true}));
  }
  function fillSample(type) {
    if (!samples[type]) return;
    imported = null;
    choiceIds.forEach(id => {$('free-' + id).value = 'auto';});
    $('free-prompt-input').value = samples[type];
    refresh();
    $('free-prompt-input').focus();
  }
  function build({restore = false} = {}) {
    const raw = $('free-prompt-input').value.trim();
    if (raw.length < 8) {
      status('Önce sitenin konusunu ve nasıl görünmesini istediğini yaz.', 'error');
      $('free-prompt-input').focus();
      return;
    }
    const button = $('build-free-site-btn');
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    try {
      const design = options();
      const html = window.WebMimari.render(design);
      if (typeof html !== 'string' || !html.includes('<html')) throw new Error('Önizleme oluşturulamadı. Tekrar dene.');
      built = html;
      lastPrompt = raw;
      $('free-site-iframe').srcdoc = html;
      $('free-site-iframe').classList.remove('hidden');
      $('free-site-placeholder').classList.add('hidden');
      $('free-site-loader').classList.add('hidden');
      $('free-export').disabled = false;
      $('free-expand').disabled = false;
      status(restore ? 'Son tasarımın geri yüklendi. Kaldığın yerden devam edebilirsin.' : 'Tasarımın hazır. Kartları aç, galeriyi gez ve seçtiğin oyunları dene.', 'success');
      if (!restore) {
        if (typeof window.awardOnce === 'function') window.awardOnce('free', 40);
        if (typeof playTone === 'function') playTone('success');
      }
      describe();
      save();
    } catch (error) {
      status(error.message || 'Önizleme oluşturulamadı. Sayfayı yenileyip tekrar dene.', 'error');
    } finally {
      button.disabled = false;
      button.removeAttribute('aria-busy');
    }
  }
  function view(mobile) {
    $('free-site-iframe').style.width = mobile ? 'min(100%, 360px)' : '100%';
    $('work-free-desktop').setAttribute('aria-pressed', String(!mobile));
    $('work-free-mobile').setAttribute('aria-pressed', String(mobile));
  }
  function download() {
    if (!built || !lastPrompt) return;
    const url = URL.createObjectURL(new Blob([built], {type: 'text/html;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'yaraticilik-atolyem.html';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function init() {
    const input = $('free-prompt-input');
    if (!input) return;
    let saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(key) || 'null'); } catch (_) {}
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
      if (typeof saved.prompt === 'string') input.value = saved.prompt.slice(0, 1200);
      choiceIds.forEach(id => {
        const value = saved.choices?.[id];
        if (Array.from($('free-' + id).options).some(option => option.value === value)) $('free-' + id).value = value;
      });
      if (saved.imported && typeof saved.imported === 'object' && Array.isArray(saved.imported.cards) && Array.isArray(saved.imported.images) && Array.isArray(saved.imported.order) && JSON.stringify(saved.imported).length < 950000) {
        imported = copyDesign(saved.imported);
        imported.sourcePrompt = typeof imported.sourcePrompt === 'string' ? imported.sourcePrompt.slice(0, 1200).trim() : input.value.trim();
      }
      if (typeof saved.lastPrompt === 'string' && saved.lastPrompt === input.value.trim()) lastPrompt = saved.lastPrompt;
    }
    initialized = true;
    input.addEventListener('input', dirty);
    choiceIds.forEach(id => $('free-' + id).addEventListener('change', dirty));
    $('free-add-all').addEventListener('click', () => {
      ['gallery', 'game', 'quiz'].forEach(id => {$('free-' + id).value = 'yes';});
      dirty();
    });
    document.querySelectorAll('[data-sample]').forEach(button => button.addEventListener('click', () => fillSample(button.dataset.sample)));
    $('work-use-studio').addEventListener('click', () => {
      input.value = $('lab-prompt').textContent.trim().slice(0, 1200);
      const studioDesign = window.WebStudio?.getDesign?.();
      imported = studioDesign ? {...copyDesign(studioDesign), sourcePrompt: input.value.trim()} : null;
      choiceIds.forEach(id => {$('free-' + id).value = 'auto';});
      if (imported) {
        for (const id of ['gallery', 'game', 'quiz']) $('free-' + id).value = imported.order.includes(id) ? 'yes' : 'no';
        $('free-layout').value = imported.layout || 'feature';
      }
      refresh();
      input.focus();
    });
    document.querySelectorAll('[data-tip]').forEach(button => button.addEventListener('click', () => {
      if (!input.value.includes(button.dataset.tip)) input.value = (input.value.trim() + ' ' + button.dataset.tip).trim().slice(0, 1200);
      if (button.dataset.tip === 'Sade bir düzen kullan.') $('free-layout').value = 'simple';
      refresh();
      input.focus();
    }));
    $('work-free-desktop').addEventListener('click', () => view(false));
    $('work-free-mobile').addEventListener('click', () => view(true));
    $('free-export').addEventListener('click', download);
    const dialog = $('work-site-dialog');
    $('free-expand').addEventListener('click', () => {
      if (!built || !lastPrompt) return;
      returnFocus = document.activeElement;
      $('work-full-preview').srcdoc = built;
      dialog.showModal();
      $('work-close-preview').focus();
    });
    $('work-close-preview').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => { $('work-full-preview').removeAttribute('srcdoc'); returnFocus?.focus(); });
    const theme = $('lab-theme');
    const sync = () => document.querySelectorAll('[data-theme]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.theme === theme.value)));
    document.querySelectorAll('[data-theme]').forEach(button => button.addEventListener('click', () => {
      theme.value = button.dataset.theme;
      theme.dispatchEvent(new Event('input', {bubbles: true}));
      sync();
    }));
    theme.addEventListener('input', sync);
    sync();
    describe();
    if (lastPrompt) build({restore: true});
    window.addEventListener('load', () => {describe();sync();if (typeof analyzeFreePrompt === 'function') analyzeFreePrompt();});
  }
  window.FreeWorkshop = {build, fillSample};
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
