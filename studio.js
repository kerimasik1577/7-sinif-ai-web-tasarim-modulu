(() => {
'use strict';
const $ = id => document.getElementById('lab-' + id);
const storageKey = 'aiweb7-studio-v2';
const topicKeys = {water:'water',books:'books',animals:'animals',recycle:'nature',custom:'general',space:'space',robots:'robots',game:'game',sport:'sport',art:'art',food:'food'};
const examples = {
 water:['Her damla değerli','Suyu boşa harcamadan doğayı koruyabiliriz.',['Musluğu kapat','Diş fırçalarken suyu kapat.','Sızıntıları fark et','Bir yetişkine haber ver.','Suyu yeniden kullan','Uygun olduğunda bitkileri sula.']],
 books:['Kitaplarla keşfet','Okul kütüphanemizde yeni dünyalar keşfedelim.',['Kitap seç','İlgini çeken bir kitap bul.','Okuma zamanı','Her gün kısa bir okuma molası ver.','Kitabı koru','Kitabı zamanında ve temiz teslim et.']],
 animals:['Hayvan dostlarımız','Hayvanlara zarar vermeden yardımcı olalım.',['Su bırak','Güvenli bir yerde temiz su bulundur.','Mesafeni koru','Tanımadığın hayvana zorla yaklaşma.','Yardım iste','Yaralı hayvan için bir yetişkine haber ver.']],
 recycle:['Atık değil kaynak','Atıkları azaltarak çevremizi koruyalım.',['Azalt','İhtiyacın kadar tüket.','Yeniden kullan','Kullanılabilir eşyaları değerlendir.','Ayır','Atıkları yerel kurallara göre ayır.']],
 custom:['Benim web sitem','Buraya kendi düşünceni yaz.',['Başlık 1','Bir bilgi yaz.','Başlık 2','Bir bilgi yaz.','Başlık 3','Bir bilgi yaz.']]
};
const defaultParts = [
 {id:'nav',label:'Üst menü',on:true},
 {id:'intro',label:'Başlık ve giriş',on:true},
 {id:'cards',label:'Bilgi kartları',on:true},
 {id:'gallery',label:'Görsel galerisi',on:true},
 {id:'game',label:'Eşleştirme oyunu',on:false},
 {id:'quiz',label:'Mini test',on:false},
 {id:'button',label:'Etkileşim düğmesi',on:true},
 {id:'footer',label:'Alt bilgi',on:true}
];
let parts = defaultParts.map(p => ({...p}));
const checks = ['Başlık ve amaç anlaşılır.','Yazılar ve renkler okunaklı.','Telefon ve bilgisayar görünümünü denedim.','Eklediğim galeri, oyun, test ve düğmeleri denedim.','Kişisel bilgi paylaşmadım; bilgileri kontrol ettim.'];
const fieldIds = ['topic','title','audience','message','theme','button','reflection','layout',...Array.from({length:3},(_,i)=>['card-'+i+'-title','card-'+i+'-text']).flat()];
const imageBudget = 900000;
let hydrated=false, built='', dragId=null, rewarded=false, desktopSeen=false, mobileSeen=false, dirty=true;
let images=[], uploading=false, storageWarning=false, restoredReview=null, completed=false;

function invalidateCompletion(){
 completed=false;
 if(typeof window.studioChanged==='function')window.studioChanged();
}
function resetChecks(){
 $('checks').querySelectorAll('input').forEach(x => { x.checked=false; });
 $('feedback').textContent='';
 invalidateCompletion();
}
function reviewChanged(){
 if(completed&&(!$('reflection').value.trim()||!Array.from($('checks').querySelectorAll('input')).every(input=>input.checked))){
  invalidateCompletion();
  $('feedback').textContent='Kontrolün değişti. Listeni ve düşünceni tamamlayıp yeniden değerlendir.';
 }
 persist();
}
function markDirty(){
 if(!hydrated)return;
 dirty=true;
 $('export').disabled=true;
 desktopSeen=false;
 mobileSeen=false;
 resetChecks();
 $('status').textContent='Değişiklik var. Siteni güncelle.';
 prompt();
 persist();
}
function prompt(){
 const colors={blue:'mavi',green:'yeşil',purple:'mor',orange:'turuncu',space:'lacivert'};
 const topics={water:'su tasarrufu',books:'kütüphane ve kitaplar',animals:'hayvanları koruma',recycle:'geri dönüşüm',custom:'kendi projem',space:'uzay keşfi',robots:'robotik',game:'oyun kulübü',sport:'spor kulübü',art:'sanat atölyesi',food:'pizza'};
 const theme=colors[$('theme').value] || $('theme').value;
 const layout={feature:'Vitrin',simple:'Sade',gallery:'Galeri düzeni'}[$('layout')?.value] || 'Vitrin';
 const excluded=parts.filter(p=>!p.on).map(p=>p.label+' olmasın').join('. ');
 const buttonInstruction=parts.some(part=>part.id==='button'&&part.on)?'"'+$('button').value+'" yazan buton kullan. ':'';
 $('prompt').textContent=$('audience').value+' için "'+$('title').value+'" başlıklı bir web sitesi tasarla. Konu: '+topics[$('topic').value]+'. Amaç: '+$('message').value+' Renk: '+theme+'. Düzen: '+layout+'. Bölümler: '+parts.filter(p=>p.on).map(p=>p.label).join(', ')+'. '+(excluded?excluded+'. ':'')+buttonInstruction+'Küçük ekranlara uyumlu olsun.';
}
function move(from,to){
 if(from===to||from<0||to<0||to>=parts.length)return;
 const [part]=parts.splice(from,1);
 parts.splice(to,0,part);
 renderParts();
 markDirty();
 const row=$('parts').querySelector('[data-part="'+part.id+'"]');
 (row?.querySelector('button:not(:disabled)') || row?.querySelector('input'))?.focus();
}
function renderParts(){
 const root=$('parts');
 root.replaceChildren();
 parts.forEach((part,i)=>{
  const row=document.createElement('div');
  row.dataset.part=part.id;
  row.draggable=true;
  row.className='lab-part-row flex items-center gap-2 border rounded-xl p-2 bg-slate-50';
  const label=document.createElement('label');
  label.className='flex items-center gap-2 flex-1';
  const check=document.createElement('input');
  check.type='checkbox'; check.checked=part.on;
  check.addEventListener('change',()=>{part.on=check.checked;markDirty();});
  label.append(check,document.createTextNode(part.label));
  row.append(label);
  [-1,1].forEach(direction=>{
   const button=document.createElement('button');
   button.type='button';
   button.textContent=direction<0?'Yukarı':'Aşağı';
   button.className='lab-sort-action border rounded px-3 py-2 bg-white';
   button.setAttribute('aria-label',part.label+(direction<0?' yukarı taşı':' aşağı taşı'));
   button.disabled=i+direction<0||i+direction>=parts.length;
   button.addEventListener('click',()=>move(i,i+direction));
   row.append(button);
  });
  row.addEventListener('dragstart',event=>{
   if(event.target.closest('input,button')){event.preventDefault();return;}
   dragId=part.id;
   if(event.dataTransfer){event.dataTransfer.effectAllowed='move';event.dataTransfer.setData('text/plain',part.id);}
  });
  row.addEventListener('dragover',event=>event.preventDefault());
  row.addEventListener('drop',event=>{
   event.preventDefault();
   if(dragId){move(parts.findIndex(p=>p.id===dragId),parts.findIndex(p=>p.id===part.id));dragId=null;}
  });
  row.addEventListener('dragend',()=>{dragId=null;});
  root.append(row);
 });
}
function renderCards(){
 $('cards').replaceChildren();
 for(let i=0;i<3;i++){
  const box=document.createElement('div');
  box.className='space-y-1';
  for(const [kind,max] of [['title',60],['text',150]]){
   const id='lab-card-'+i+'-'+kind;
   const label=document.createElement('label');
   label.htmlFor=id;label.className='block text-sm font-bold';
   label.textContent='Kart '+(i+1)+(kind==='title'?' başlığı':' açıklaması');
   const input=document.createElement('input');
   input.id=id;input.maxLength=max;input.className='w-full border rounded-lg p-2';
   input.addEventListener('input',markDirty);
   box.append(label,input);
  }
  $('cards').append(box);
 }
}
function topicProfile(){
 const key=topicKeys[$('topic').value] || 'general';
 return {key,profile:window.WebMimari?.profiles?.[key] || window.WebMimari?.profiles?.general};
}
function loadTopicDefaults(){
 const {profile}=topicProfile();
 const example=examples[$('topic').value];
 const title=example?.[0] || profile?.name || 'Benim web sitem';
 const message=example?.[1] || profile?.intro || 'Konunu tanıtan kısa bir açıklama yaz.';
 $('title').value=title;$('message').value=message;
 for(let i=0;i<3;i++){
  $('card-'+i+'-title').value=example?.[2]?.[i*2] || profile?.cards?.[i]?.[1] || 'Bilgi '+(i+1);
  $('card-'+i+'-text').value=example?.[2]?.[i*2+1] || profile?.cards?.[i]?.[2] || 'Bir bilgi yaz.';
 }
}
function selectTopic(){loadTopicDefaults();markDirty();}
function getDesign(){
 const {key,profile}=topicProfile();
 return {
  key,title:$('title').value.trim(),message:$('message').value,
  audience:$('audience').value,theme:$('theme').value,button:$('button').value,
  layout:$('layout')?.value || 'feature',
  order:parts.filter(p=>p.on).map(p=>p.id),
  cards:Array.from({length:3},(_,i)=>[profile?.cards?.[i]?.[0] || profile?.icon || '✦',$('card-'+i+'-title').value,$('card-'+i+'-text').value]),
  images:images.map(image=>({...image}))
 };
}
function makeHTML(){
 if(typeof window.WebMimari?.render!=='function')throw new Error('Site motoru yüklenemedi. Sayfayı yenileyip tekrar dene.');
 return window.WebMimari.render(getDesign());
}
window.WebStudio={getDesign};
function view(mobile){
 $('preview').style.width=mobile?'min(100%, 360px)':'100%';
 $('mobile').setAttribute('aria-pressed',String(mobile));
 $('desktop').setAttribute('aria-pressed',String(!mobile));
 if(!dirty&&built){if(mobile)mobileSeen=true;else desktopSeen=true;}
 persist();
}
function build(preserveReview=false){
 if(uploading){$('status').textContent='Görseller hazırlanıyor. Birazdan siteni güncelleyebilirsin.';return;}
 if(!$('title').value.trim()||!$('message').value.trim()||!parts.some(p=>p.on)){
  dirty=true;$('export').disabled=true;invalidateCompletion();
  $('status').textContent='Başlık, amaç ve en az bir bölüm seç.';
  persist();
  return;
 }
 try{
  const html=makeHTML();
  if(typeof html!=='string'||!html.includes('<html'))throw new Error('Site oluşturulamadı. Tekrar dene.');
  built=html;dirty=false;
  $('preview').srcdoc=built;
  $('export').disabled=false;
  if(!preserveReview){resetChecks();desktopSeen=false;mobileSeen=false;}
  view($('mobile').getAttribute('aria-pressed')==='true');
  $('status').textContent='Siten hazır! Galeriyi, kartları ve seçtiğin etkileşimleri iki ekran görünümünde dene.';
  persist();
 }catch(error){
  dirty=true;$('export').disabled=true;invalidateCompletion();
  $('status').textContent=error.message || 'Site oluşturulamadı. Sayfayı yenileyip tekrar dene.';
  persist();
 }
}
function finish(){
 const reviewed=Array.from($('checks').querySelectorAll('input')).every(x=>x.checked);
 if(uploading||dirty||!built||!desktopSeen||!mobileSeen||!reviewed||!$('reflection').value.trim()){
  $('feedback').textContent='Siteni güncelle, iki görünümü dene, kontrol listesini tamamla ve düşünceni yaz.';
  return;
 }
 if(typeof window.studioCompleted==='function')window.studioCompleted();
 else if(!rewarded){rewarded=true;if(typeof addXP==='function')addXP(30);}
 completed=true;
 $('feedback').textContent='Tebrikler! Tasarladın, denedin ve değerlendirdin. Şimdi bir arkadaşından öneri al.';
 persist();
}
function validStoredImage(image){
 return image&&typeof image.src==='string'&&image.src.length<=320000&&/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/.test(image.src);
}
function setImageStatus(message){
 const node=$('images-status');
 if(!node)return;
 node.textContent=message+(storageWarning?' Tarayıcı kaydı dolu veya kullanılamıyor; son değişiklikleri kaybetmemek için HTML dosyanı indir.':'');
}
function renderImages(){
 const list=$('images-list');
 if(!list)return;
 list.replaceChildren();
 images.forEach((image,i)=>{
  const item=document.createElement('div');item.className='lab-upload-item';
  const img=document.createElement('img');img.src=image.src;img.alt=image.alt;img.width=80;img.height=60;
  const label=document.createElement('label');label.className='lab-upload-label';
  label.textContent='Görsel '+(i+1)+' açıklaması';
  const input=document.createElement('input');input.type='text';input.maxLength=100;input.value=image.caption;
  input.setAttribute('aria-label','Görsel '+(i+1)+' açıklaması');
  input.addEventListener('input',()=>{image.caption=input.value;image.alt=input.value.trim() || 'Projeye eklenen görsel '+(i+1);img.alt=image.alt;markDirty();});
  label.append(input);
  const remove=document.createElement('button');remove.type='button';remove.textContent='Kaldır';
  remove.setAttribute('aria-label','Görsel '+(i+1)+' kaldır');
  remove.addEventListener('click',()=>{images.splice(i,1);renderImages();markDirty();setImageStatus(images.length?images.length+'/3 görsel eklendi.':'Konuya uygun örnek görseller kullanılacak.');$('images')?.focus();});
  item.append(img,label,remove);list.append(item);
 });
 if($('images'))$('images').disabled=uploading||images.length>=3;
}
function fileSignature(bytes){
 if(bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff)return true;
 if(bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47&&bytes[4]===0x0d&&bytes[5]===0x0a&&bytes[6]===0x1a&&bytes[7]===0x0a)return true;
 return String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP';
}
async function prepareImage(file){
 if(!file||file.size>3*1024*1024)throw new Error('Her görsel en fazla 3 MB olabilir.');
 const header=new Uint8Array(await file.slice(0,12).arrayBuffer());
 if(!fileSignature(header))throw new Error('Yalnızca PNG, JPG veya WebP görseli ekleyebilirsin.');
 const objectURL=URL.createObjectURL(file);
 try{
  const img=new Image();
  await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=()=>reject(new Error('Görsel okunamadı. Başka bir dosya dene.'));img.src=objectURL;});
  if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>48000000)throw new Error('Bu görsel çok büyük. Daha küçük bir görsel seç.');
  const scale=Math.min(1,960/img.naturalWidth,720/img.naturalHeight);
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
  const context=canvas.getContext('2d');
  if(!context)throw new Error('Tarayıcı görseli hazırlayamadı.');
  context.fillStyle='#ffffff';context.fillRect(0,0,canvas.width,canvas.height);
  context.drawImage(img,0,0,canvas.width,canvas.height);
  let quality=.82,src=canvas.toDataURL('image/jpeg',quality);
  while(src.length>280000&&quality>.35){quality-=.12;src=canvas.toDataURL('image/jpeg',quality);}
  if(src.length>300000)throw new Error('Bu görsel yeterince küçültülemedi. Daha sade bir görsel seç.');
  return {src,alt:'Projeye eklenen görsel',caption:'Yüklediğim görsel',credit:'Yüklediğin görsel'};
 }finally{URL.revokeObjectURL(objectURL);}
}
async function uploadImages(event){
 const selected=Array.from(event.target.files || []);
 event.target.value='';
 if(!selected.length)return;
 if(uploading)return;
 const slots=3-images.length;
 if(selected.length>slots){setImageStatus('En fazla 3 görsel ekleyebilirsin. Önce bir görseli kaldır veya daha az dosya seç.');return;}
 uploading=true;
 $('build').disabled=true;$('export').disabled=true;
 renderImages();setImageStatus('Görseller hazırlanıyor…');
 try{
  const prepared=[];
  for(const file of selected)prepared.push(await prepareImage(file));
  if([...images,...prepared].reduce((total,image)=>total+image.src.length,0)>imageBudget)throw new Error('Görsellerin toplamı büyük. Daha küçük dosyalar seç.');
  images.push(...prepared);
  markDirty();
  setImageStatus(images.length+'/3 görsel eklendi. Açıklamalarını yazıp siteni güncelle. Görseller bu sekmede saklanır ve indirdiğin HTML dosyasına eklenir.');
 }catch(error){setImageStatus(error.message || 'Görseller eklenemedi. Başka bir dosya dene.');}
 finally{
  uploading=false;$('build').disabled=false;$('export').disabled=dirty||!built;
  renderImages();
 }
}
function persist(){
 if(!hydrated)return;
 const fields=Object.fromEntries(fieldIds.filter(id=>$(id)).map(id=>[id,$(id).value]));
 const review={dirty,desktopSeen,mobileSeen,completed,checks:Array.from($('checks').querySelectorAll('input'),input=>input.checked)};
 try{
  sessionStorage.setItem(storageKey,JSON.stringify({version:3,fields,parts:parts.map(({id,on})=>({id,on})),images,review}));
  if(storageWarning){storageWarning=false;setImageStatus(images.length+'/3 görsel. Değişikliklerin bu sekmede saklandı.');}
 }catch(error){
  const firstFailure=!storageWarning;storageWarning=true;
  if(firstFailure)setImageStatus('Değişikliklerin açık sekmede duruyor.');
 }
}
function restore(){
 try{
  const saved=JSON.parse(sessionStorage.getItem(storageKey)||'null');
  if(!saved||typeof saved!=='object')return;
  if(saved.fields&&typeof saved.fields==='object')for(const id of fieldIds){
   const element=$(id),value=saved.fields[id];
   if(!element||typeof value!=='string')continue;
   if(element.tagName==='SELECT'){
    if(Array.from(element.options).some(option=>option.value===value))element.value=value;
   }else element.value=value.slice(0,element.maxLength>0?element.maxLength:1500);
  }
  if(Array.isArray(saved.parts)){
   const known=new Map(defaultParts.map(part=>[part.id,part]));
   const seen=new Set();
   const restored=[];
   for(const part of saved.parts){
    if(!part||!known.has(part.id)||seen.has(part.id)||typeof part.on!=='boolean')continue;
    restored.push({...known.get(part.id),on:part.on});seen.add(part.id);
   }
   if(restored.length){
    const missing=defaultParts.filter(part=>!seen.has(part.id)).map(part=>({...part,on:false}));
    const position=restored.findIndex(part=>part.id==='button'||part.id==='footer');
    restored.splice(position<0?restored.length:position,0,...missing);
    parts=restored;
   }
  }
  if(Array.isArray(saved.images)){
   let size=0;
   images=saved.images.slice(0,3).filter(validStoredImage).filter(image=>{size+=image.src.length;return size<=imageBudget;}).map((image,i)=>({src:image.src,alt:typeof image.alt==='string'?image.alt.slice(0,100):'Projeye eklenen görsel '+(i+1),caption:typeof image.caption==='string'?image.caption.slice(0,100):'Yüklediğim görsel',credit:'Yüklediğin görsel'}));
  }
  if(saved.review&&typeof saved.review==='object'&&!saved.review.dirty){
   restoredReview=saved.review;
   desktopSeen=saved.review.desktopSeen===true;mobileSeen=saved.review.mobileSeen===true;
   if(Array.isArray(saved.review.checks))$('checks').querySelectorAll('input').forEach((input,i)=>{input.checked=saved.review.checks[i]===true;});
   completed=saved.review.completed===true&&desktopSeen&&mobileSeen&&Boolean($('reflection').value.trim())&&Array.from($('checks').querySelectorAll('input')).every(input=>input.checked);
  }
 }catch(error){/* An invalid or unavailable saved draft must not block the editor. */}
}
function download(){
 if(uploading||dirty||!built)return;
 const url=URL.createObjectURL(new Blob([built],{type:'text/html;charset=utf-8'}));
 const link=document.createElement('a');
 link.href=url;link.download='benim-web-sitem.html';
 document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
function init(){
 if(!$('parts'))return;
 renderCards();
 $('checks').replaceChildren();
 checks.forEach((text,i)=>{
  const label=document.createElement('label');label.className='flex gap-2 items-start';
  const input=document.createElement('input');input.type='checkbox';input.id='lab-check-'+i;
  input.addEventListener('change',reviewChanged);
  label.append(input,document.createTextNode(text));$('checks').append(label);
 });
 loadTopicDefaults();restore();renderParts();renderImages();prompt();
 $('topic').addEventListener('change',selectTopic);
 ['title','audience','message','theme','button','layout'].forEach(id=>$(id)?.addEventListener('input',markDirty));
 $('reflection').addEventListener('input',reviewChanged);
 $('images')?.addEventListener('change',uploadImages);
 $('build').addEventListener('click',()=>build());
 $('desktop').addEventListener('click',()=>view(false));
 $('mobile').addEventListener('click',()=>view(true));
 $('finish').addEventListener('click',finish);
 $('export').addEventListener('click',download);
 hydrated=true;
 build(Boolean(restoredReview));
 if(!completed)invalidateCompletion();
 if(completed)$('feedback').textContent='Tamamladığın tasarım bu sekmede saklandı. Yeni bir düzenleme yaparsan tekrar kontrol edebilirsin.';
 setImageStatus(images.length?images.length+'/3 görsel bu sekmeden geri yüklendi.':'Konuya uygun örnek görseller kullanılır. İstersen kendi fotoğraflarını ekleyebilirsin.');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
