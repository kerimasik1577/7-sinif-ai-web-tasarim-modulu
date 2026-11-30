/* Curated photographs, verified against their original Unsplash pages.
   Source and photographer credit travel with every generated gallery.
   Unsplash License: https://unsplash.com/license
   Images are optional network assets; site-engine.js supplies local illustrations
   when they cannot load. Uploaded student photos are embedded in exported HTML. */
(function (root) {
 'use strict';
 function photo(src, alt, caption, credit, sourceUrl) {
  const url = new URL(src);
  url.searchParams.set('w', '960');
  url.searchParams.set('q', '75');
  url.searchParams.set('auto', 'format');
  return { src: url.href, alt, caption, credit: credit + ' / Unsplash', sourceUrl };
 }
 const nebula = photo(
  'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Yıldızlarla çevrili renkli bir bulutsu', 'Yıldızların arasında', 'NASA',
  'https://unsplash.com/photos/nebula-rTZW4f02zY8');
 const hubble = photo(
  'https://images.unsplash.com/photo-1614726365952-510103b1bbb4?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Dünya atmosferinin üzerinde Hubble Uzay Teleskobu', 'Uzaya açılan pencere', 'NASA',
  'https://unsplash.com/pt-br/fotografias/telescopio-espacial-hubble-acima-da-atmosfera-terrestre-S3hQU-5_yjg');
 const earthrise = photo(
  'https://images.unsplash.com/photo-1614724723258-ba209d44bc06?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Ay yüzeyinin üzerinde görünen Dünya', 'Dünyamıza uzaktan bak', 'NASA',
  'https://unsplash.com/photos/earth-rises-above-lunar-surface-B7Q0Rv9jTkU');
 const forest = photo(
  'https://images.unsplash.com/photo-1614664868369-8beb346d090e?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Yosunlu kayaların arasından akan orman deresi', 'Doğanın su yolları', 'John Thomas',
  'https://unsplash.com/photos/green-and-brown-trees-beside-river-wf9PjVcbIlE');
 const river = photo(
  'https://images.unsplash.com/photo-1655175070838-829db889485f?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Yeşil ağaçların arasından akan nehir', 'Yeşili birlikte koruyalım', 'Theo Bickel',
  'https://unsplash.com/es/fotos/un-rio-que-fluye-a-traves-de-un-bosque-Iz3Q8r4YP5o');
 const pond = photo(
  'https://images.unsplash.com/photo-1597132690870-ea2cfbd20cc0?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Ağaçlarla çevrili sakin su yüzeyi ve yansımalar', 'Yaşam alanlarına saygı', 'Benjamin LECOMTE',
  'https://unsplash.com/photos/a-body-of-water-surrounded-by-lush-green-trees-TPlqTQ3nxw8');
 const droplet = photo(
  'https://images.unsplash.com/photo-1732074752862-71335f0fb1e0?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Mavi su yüzeyine düşen bir damlanın oluşturduğu halkalar', 'Her damla değerli', 'stephan de MARANTHI',
  'https://unsplash.com/photos/a-picture-of-a-drop-of-water-on-a-blue-background-OaWwbDVE_4U');
 const books = photo(
  'https://images.unsplash.com/photo-1568667256531-7d5ac92eaa7a?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Renkli kitaplarla dolu kütüphane rafları', 'Yeni bir hikâye keşfet', 'Emil Widlund',
  'https://unsplash.com/photos/assorted-books-ZtI4l8EvyUw');
 const robot = photo(
  'https://images.unsplash.com/photo-1685391896546-9abaf50bfc99?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Ekran taşıyan beyaz bir hizmet robotu', 'Bir fikri harekete geçir', 'Sieuwert Otterloo',
  'https://unsplash.com/photos/a-white-robot-holding-a-tablet-in-its-hand-nzVztZUZ3YI');
 const cat = photo(
  'https://images.unsplash.com/photo-1720719578230-a164214c5f01?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Bulanık arka planın önünde bir tekir kedi', 'Canlılara özen göster', 'Pourya Heydari',
  'https://unsplash.com/photos/a-close-up-of-a-cat-with-a-blurry-background-r8rK3C6ys-M');
 const pizza = photo(
  'https://images.unsplash.com/photo-1669895616443-5d21d5acc6e0?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Domates ve fesleğenle hazırlanmış bir pizza', 'Renkli lezzetler', 'amin ramezani',
  'https://unsplash.com/photos/a-pizza-with-tomatoes-and-basil-otZSAyb65_o');
 const controller = photo(
  'https://images.unsplash.com/photo-1691359006593-3481cc87c36a?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Sarı zemin üzerinde beyaz oyun kumandası', 'Oyun zamanı, keşif zamanı', 'Igor Karimov',
  'https://unsplash.com/photos/a-close-up-of-a-video-game-controller-MV4G_QfFVXM');
 const court = photo(
  'https://images.unsplash.com/photo-1525876902033-8da51fbe1e59?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Çizgileri ve renkli zemini yukarıdan görünen basketbol sahası', 'Takımını sahaya davet et', 'Martin Sanchez',
  'https://unsplash.com/photos/basketball-court-pX91vVDV6GQ');
 const art = photo(
  'https://images.unsplash.com/photo-1583519661468-4d35ac6af7ee?auto=format&fit=crop&fm=jpg&ixid=NHwxMjA3fDA%3D&ixlib=rb-4.1.0&q=60&w=3000',
  'Mavi boyalı bir fırçayla resim yapan el', 'Fikrini renklere dönüştür', 'Kit (formerly ConvertKit)',
  'https://unsplash.com/photos/person-holding-blue-and-white-paint-brush-pNELf-_3LhM');
 root.WebMimariMedia = {
  space:[nebula,earthrise,hubble],
  water:[droplet,forest,pond],
  nature:[forest,river,pond],
  books:[books], robots:[robot], animals:[cat], food:[pizza],
  game:[controller], sport:[court], art:[art], general:[art,books,robot]
 };
})(typeof window === 'object' ? window : globalThis);
