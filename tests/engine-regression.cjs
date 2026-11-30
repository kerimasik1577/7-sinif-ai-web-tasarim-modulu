const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const repo = path.resolve(__dirname, '..');
const ctx = {URL, TextEncoder};
ctx.window=ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(repo+'/site-engine.js','utf8'),ctx);
const api=ctx.WebMimari;
let passed=0, failed=0;
const failures=[];
function test(name,fn) {try{fn();passed++;}catch(error){failed++;failures.push(name+': '+error.message);}}
function validate(html) {
  assert.match(html,/<!doctype html>/i);
  assert.match(html,/<html[^>]*lang=["']tr["']/i);
  assert.match(html,/<meta[^>]*name=["']viewport["']/i);
  const scripts=[...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)];
  assert.ok(scripts.length>=1);
  scripts.forEach(([,script])=>new vm.Script(script));
  const ids=[...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,'duplicate IDs in generated HTML');
  for (const [,target] of html.matchAll(/href=["']#([^"']+)["']/g)) assert.ok(ids.includes(target),'dangling section link: '+target);
  return scripts.map(m=>m[1]).join('\n');
}

for(const key of Object.keys(api.profiles))test('valid standalone '+key,()=>{
 const html=api.render({key,gallery:true,game:true,quiz:true});
 validate(html);
 assert.match(html,/id=["']gallery["']/);
 assert.match(html,/id=["']memory-game["']/);
});
test('single-quoted title and action',()=>{
 const p=api.fromPrompt("'Yıldız Atlası' başlıklı mor uzay sitesi, 'Keşfe Katıl' butonu ekle.");
 assert.equal(p.title,'Yıldız Atlası');assert.equal(p.button,'Keşfe Katıl');assert.equal(p.theme,'purple');assert.equal(p.key,'space');
});
test('feature negations',()=>{
 const p=api.fromPrompt('Mavi uzay sitesi yap. Galeri olmasın. Mini oyun ekleme. Mini test istemiyorum. Buton olmasın.');
 const html=api.render(p);validate(html);
 assert.ok(!/id=["'](?:gallery|memory-game|quiz|support)["']/.test(html));
});
test('topic is not overridden by mini game',()=>{
 assert.equal(api.fromPrompt('Spor kulübü sitesi, mini oyun ekle').key,'sport');
 assert.equal(api.fromPrompt('Resim ve sanat sitesi, eşleştirme oyunu ekle').key,'art');
});
test('requested game and quiz',()=>{
 const html=api.render(api.fromPrompt('Yeşil geri dönüşüm sitesi, mini oyun ve mini test ekle.'));
 assert.match(html,/id=["']memory-game["']/);assert.match(html,/id=["']quiz["']/);validate(html);
});
test('requested card count',()=>{
 assert.equal(api.fromPrompt('Yeşil geri dönüşüm sitesi, dört bilgi kartı olsun.').cards.length,4);
});
test('escaped student content',()=>{
 const attack='</script><img src=x onerror="window.__attack=1">';
 const html=api.render({key:'space',title:attack,message:attack,button:attack,audience:attack,cards:[['🪐',attack,attack,attack]],gallery:true,game:true,quiz:true,images:[{src:'javascript:window.__attack=1',alt:attack,caption:attack,credit:attack,sourceUrl:'javascript:window.__attack=1'}]});
 const scripts=validate(html);
 assert.ok(!html.includes('<img src=x'));
 assert.ok(!/href=["']javascript:/i.test(html));
 assert.ok(!/src=["']javascript:/i.test(html));
 assert.ok(!scripts.includes('window.__attack'));
});
test('unknown/prototype option keys',()=>{
 validate(api.render({key:'constructor',theme:'toString'}));
});
test('sparse student sections omit unavailable links',()=>{
 validate(api.render({key:'books',order:['nav','cards','footer'],gallery:false,game:false,quiz:false}));
});
test('studio component wording and taught card adjectives',()=>{
 const p=api.fromPrompt('Konu: uzay keşfi. Altı etkileşimli bilgi kartı ekle. Etkileşim düğmesi olmasın. Düzen: Galeri · görseller önde.');
 assert.equal(p.cards.length,6);assert.equal(p.layout,'gallery');assert.ok(!p.order.includes('button'));
 validate(api.render(p));
});
test('last explicit feature decision wins',()=>{
 for(const [name,id] of [['Galeri','gallery'],['Mini oyun','game'],['Mini test','quiz'],['Buton','button'],['Bilgi kartları','cards']]){
  const on=api.fromPrompt('Uzay sitesi. '+name+' olmasın. '+name+' ekle.');
  const off=api.fromPrompt('Uzay sitesi. '+name+' ekle. '+name+' istemiyorum.');
  assert.ok(on.order.includes(id),name+' was not re-enabled');assert.ok(!off.order.includes(id),name+' was not removed');
 }
 assert.equal(api.fromPrompt('Uzay sitesi. Basit olmasın, galeri düzeni kullan.').layout,'gallery');
 assert.equal(api.fromPrompt('Uzay sitesi. Galeri düzeni kullan. Sade bir düzen kullan.').layout,'simple');
});
test('explicit topics and rejected topics are not overwritten by decoration',()=>{
 assert.equal(api.fromPrompt('Konu: matematik. "Uzay" başlıklı olsun. Fotoğraf ekle.').key,'general');
 assert.equal(api.fromPrompt('Bir matematik sitesi yap. Resim galerisi ekle.').key,'general');
 assert.equal(api.fromPrompt('Uzay sitesi değil, kitap sitesi yap.').key,'books');
 assert.equal(api.fromPrompt('Hamburger restoranı sitesi yap.').key,'general');
 assert.equal(api.fromPrompt('Pizza restoranı sitesi yap.').key,'food');
});
test('structured purpose edits and colors in names',()=>{
 const p=api.fromPrompt('"Mavi Yarın" başlıklı kırmızı bir site. Konu: matematik. Amaç: Daireyi tanı. Üçgeni karşılaştır. Renk: kırmızı. "Mavi Başla" adlı buton kullan.');
 assert.equal(p.theme,'red');assert.equal(p.message,'Daireyi tanı. Üçgeni karşılaştır.');assert.equal(p.title,'Mavi Yarın');
});

console.log(JSON.stringify({passed,failed,failures},null,2));
process.exitCode=failed?1:0;
