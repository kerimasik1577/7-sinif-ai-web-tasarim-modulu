# AI Web Mimarı 7

7. sınıf öğrencileri (yaklaşık 12–13 yaş) için, önerilen süresi iki ders saati olan etkileşimli web tasarım etkinliği. Öğrenci bir ihtiyacı tanımlar, istemini ve tasarımını geliştirir, ürünü farklı ekranlarda dener ve kararlarını açıklar.

**Bu uygulama, tarayıcıda çalışan kurallı bir eğitim simülasyonudur.** Gerçek bir üretken yapay zekâ servisi çağırmaz; API anahtarı veya AI hesabı gerekmez. İlk bölümdeki karşılaştırmalar hazır örneklerdir. Serbest istem atölyesi, desteklediği konu ve tercihleri hazır tasarımlara dönüştürür; her isteği anlayan genel amaçlı bir AI değildir.

[Canlı uygulama](https://kerimasik1577.github.io/7-sinif-ai-web-tasarim-modulu/) · [Öğretmen rehberi, rubrik ve kaynaklar](docs/OGRETMEN_REHBERI.md)

Güncelleme: **30 Kasım 2026**. Gagné'nin öğretim etkinliklerinden bir planlama çerçevesi olarak yararlanılır. Türkiye Yüzyılı Maarif Modeli'nin beceri, değer, farklılaştırma ve öğrenme kanıtı yaklaşımıyla ilişki kurulur; resmî program onayı veya doğrulanmış 7. sınıf kazanım eşleştirmesi iddiası taşınmaz.

## Önerilen 80 dakikalık çekirdek akış

| Bölüm | Zaman / süre | Çekirdek görev | Öğrenme kanıtı |
|---|---|---|---|
| 1 | 0–7 dk / 7 dk | İki hazır istem ve tasarım örneğini karşılaştır | Bir fark ve gerekçesi |
| 2 | 7–15 dk / 8 dk | Üst bilgi, menü, giriş, kart ve alt bilgi alanlarını ayırt et | Bir alanın işlevini açıklama |
| 3 | 15–25 dk / 10 dk | Amaç, konu ve kitle, görünüm, bölümler hakkında düşün | Kişisel bilgi içermeyen tasarım açıklaması |
| 4 | 25–33 dk / 8 dk | Örnek istem parçalarını düzenle ve akran önerisi al | Açıklığı artıran bir değişiklik |
| 5 | 33–55 dk / 22 dk | Başlık, bilgi kartları ve bir etkileşimle site oluştur; iki ekran genişliğinde dene | HTML ürünü, kontrol listesi ve iyileştirme gerekçesi |
| 6 | 55–62 dk / 7 dk | Okunabilirlik ve telefonda taşma sorunlarına çözüm öner | Düzeltme isteği ve yeniden kontrol planı |
| 7 | 62–72 dk / 10 dk | Mevcut tasarımı aktar, istemle bir değişiklik yap ve karşılaştır | İlk ve son tasarım arasındaki fark |
| 8 | 72–80 dk / 8 dk | Beş soruyu yanıtla, dönütü incele ve sonraki tasarım için istem yaz | Öğrenme kontrolü, akran/öz değerlendirme ve öğrenme raporu |

Bu süreler sınıf uygulamasıyla doğrulanmış sonuçlar değil, öğretmenin uyarlayacağı bir plandır. Fotoğraf yükleme, galeri, eşleştirme oyunu ve mini testin hepsini kullanmak zorunlu değildir. Ayrıntılı görsel düzenlemeler ve yeni projeler ek çalışmadır. Ders arası 80 dakikaya dâhil değildir; ilk dersin sonunda 5. bölümdeki çalışma korunarak devam edilebilir. Ayrıntılı destekleme ve zenginleştirme seçenekleri öğretmen rehberindedir.

## Çalıştırma ve dosyalar

Uygulama statik HTML, CSS ve JavaScript kullanır. Derleme veya sunucu uygulaması gerekmez. GitHub Pages üzerinde aşağıdaki dosyalar aynı klasörde bulunmalı ve `index.html` içindeki yükleme sırası korunmalıdır.

| Dosya | Görevi |
|---|---|
| `index.html` | Sekiz bölüm, istem etkinlikleri ve atölye arayüzleri |
| `course.css` | Ders arayüzünün ortak düzeni ve erişilebilirlik iyileştirmeleri |
| `workshop.css` | 5. ve 7. bölümün uyarlanabilir görünümü |
| `site-media.js` | Örnek fotoğraflar ve kaynak bilgileri |
| `site-engine.js` | Site üretimi, bilgi kartları, galeri, oyun ve mini test |
| `studio.js` | 5. bölümde düzenleme, fotoğraf yükleme, test ve indirme |
| `learning.js` | Not taslakları, onaylanan görevler, quiz, ilerleme ve öğrenme raporu |
| `workshop.js` | 7. bölümde istem, seçimler, aktarım, önizleme ve indirme |
| `docs/OGRETMEN_REHBERI.md` | Ders uygulaması, değerlendirme ölçütleri, kaynaklar ve kapsam sınırları |

Yerel inceleme için proje klasöründe örneğin şu komut kullanılabilir:

    python -m http.server 8000

Ardından tarayıcıda [http://localhost:8000](http://localhost:8000) açılır. Dosyayı doğrudan açmak yerine HTTP üzerinden çalıştırmak, tarayıcı depolamasını daha tutarlı incelemeyi sağlar. Son kontrol yayınlanan GitHub Pages adresinde de yapılmalıdır.

Ana arayüzün Tailwind, Font Awesome ve Google Fonts bağlantıları ile hazır fotoğraflar internet kullanır. Bu nedenle uygulama bütünüyle çevrimdışı çalışma garantisi vermez. AI servisine istem gönderilmemesi, sayfanın hiç dış ağ isteği yapmadığı anlamına gelmez.

## İki tasarım atölyesi

**5. bölümde** başlık, amaç, hedef kitle, renk, kart metinleri ve düzen değiştirilebilir. Üst menü, giriş, bilgi kartları, galeri, eşleştirme oyunu, mini test, etkileşim düğmesi ve alt bilgi açılıp kapatılabilir; bölümler sürüklenerek veya taşıma düğmeleriyle sıralanabilir. Öğrenci ürünü bilgisayar ve telefon genişliğinde dener, kontrol listesini ve yansıtmasını tamamlar, HTML dosyasını indirir.

**7. bölümde** bir örnekten, özgün bir istemden veya 5. bölümdeki tasarımdan devam edilir. Galeri, oyun ve mini test için **İsteme göre / Ekle / Kaldır** seçenekleri vardır. Düzen de doğrudan seçilebilir. İstemin tek bir zorunlu sırası yoktur; rol vermek zorunlu değildir. **Bulunan ayrıntılar** göstergesi bazı sözcükleri tanır; istem kalitesini veya bilgi doğruluğunu ölçmez.

Örnek istem: “Ortaokul arkadaşlarım gezegenleri tanısın. Yıldız Atlası başlıklı, mor tonlarda bir uzay sitesi tasarla. Üç kısa bilgi kartı ve bir keşif düğmesi olsun. Yazılar telefonda da okunsun.”

Hazır içerikler uzay, robotik, su tasarrufu, kitaplar, hayvanlar, doğa/geri dönüşüm, pizza örnek menüsü, oyun, spor, sanat ve genel proje profillerini kapsar. Her konu veya talep için özgün araştırma yapılmaz. Öğrencinin eklediği bilgi, görsel açıklaması ve kaynak öğretmenle kontrol edilmelidir.

Üretilen sitelerde kart ayrıntıları, galeri gezinmesi, dört çiftlik eşleştirme oyunu ve tekrar denenebilen mini test bulunabilir. Menü sayfa içindeki bölümlere gider. Örnek etkileşim düğmeleri gerçek kayıt, sipariş, mesaj, ödeme veya başka bir sunucu işlemi oluşturmaz. HTML indirmek siteyi internette yayımlamaz.

## Notlar, öğrenme kontrolü ve tamamlama

Yazılan not bir **taslaktır**; görevin tamamlanması için notun arayüzde kaydedilip onaylanması gerekir. Onaylı bir not değiştirildiğinde güncel metnin yeniden onaylanması gerekir. Bu onay öğrencinin görevi işaretlemesidir; öğretmen tarafından verilmiş bir not veya içerik doğruluğu onayı değildir.

Beş soruluk öğrenme kontrolünde yanlış yanıttan sonra açıklama incelenip yeniden denenebilir. İlk denemenin sonucu ile tekrarlar sonunda ulaşılan doğru yanıtlar ayrı değerlendirilir. İlerleme, bir soruyu ilk seferde doğru yapmış gibi geriye dönük değiştirilmemelidir.

Tamamlama rozeti için sekiz görev notunun onaylanması, stüdyo kontrolünün tamamlanması, beş sorunun da doğru yanıtlanması ve en az 25 karakterlik ev görevi isteminin kaydedilmesi gerekir. Karakter sınırı yalnızca boş veya çok kısa girişleri sınırlar. **XP ve rozet, ürün kalitesini veya bağımsız yeterliği belgelemez.** Öğretmen amaç, içerik, okunabilirlik, güvenli kullanım ve iyileştirme gerekçesini ayrıca değerlendirir; ayrıntılı rubrik rehberdedir.

## Fotoğraflar, saklama ve paylaşma

Hazır galerilerdeki fotoğraflar için kaynak ve fotoğrafçı bilgileri bulunur. Kullanım koşulları [Unsplash lisansında](https://unsplash.com/license) açıklanır. Fotoğraf yüklenemezse yerel çizim yedeği gösterilir. Hazır dış fotoğraflar, indirilen HTML dosyasında da internet gerektirebilir.

Stüdyoya en fazla **3 fotoğraf**, dosya başına en fazla **3 MB** olacak şekilde PNG, JPG veya WebP biçiminde eklenebilir. Görseller tarayıcıda boyut ve kalite sınırlarıyla JPEG'e dönüştürülür; açıklamaları düzenlenebilir ve görseller kaldırılabilir. Yüklenen fotoğraflar indirilen HTML dosyasına gömülür. Kendi çektiğiniz veya uygun kullanım izni/lisansı bulunan görselleri kullanın; kaynak göstermek ve kullanma hakkına sahip olmak ayrı konulardır.

Notlar, tasarım ve ilerleme aynı tarayıcı sekmesinin oturumunda `sessionStorage` ile saklanır. Kalıcı öğrenci hesabı, öğretmene otomatik gönderim veya bulut yedeği yoktur. Sekme kapanınca kayıt kaybolabilir; tarayıcı ayarları ve depolama sınırı da kaydı etkileyebilir. HTML ürünü ve öğrenme raporu ayrıca indirilmelidir. Ortak bilgisayarda yeni öğrenci başlamadan önce oturum sıfırlanmalıdır.

Ad, ev adresi, telefon, parola veya tanınabilir öğrenci fotoğrafı gibi kişisel bilgileri etkinliğe eklemeyin. İndirilen dosyada metinlerin ve yüklenen fotoğrafların da bulunduğunu paylaşmadan önce kontrol edin. İstemler ve dosyalar bir AI API'sine gönderilmez; dış görsel, yazı tipi ve stil istekleri ise ilgili hizmetlere bağlanır.

## Yayın sonrası kısa kontrol

1. Sekiz bölüm arasında geçiş yapın. Not taslağının tek başına görevi tamamlamadığını, onaylama ve yeniden düzenleme davranışını kontrol edin.
2. Stüdyoda metin, renk, düzen ve bölüm sırası değiştirin. Telefon ve bilgisayar önizlemesinde taşma, okunabilirlik ve düğme davranışlarını inceleyin.
3. Galeriyi klavyeyle kullanın; oyunu ve mini testi yeniden başlatın. Bir fotoğraf ekleyip açıklamasını değiştirin ve indirdiğiniz HTML'i ayrıca açın.
4. 7. bölüme tasarım aktarın; istemi değiştirin ve Ekle/Kaldır seçimlerini deneyin. Geniş önizlemeyi ve indirmeyi kontrol edin.
5. Son öğrenme kontrolünde yanlış yanıt ve tekrar deneme yapın. İlk deneme sonucu, son doğrular ve tamamlama koşullarının birbirine karışmadığını kontrol edin.
6. Aynı sekmede yenileme, rapor indirme ve yeni öğrenci için sıfırlama akışlarını deneyin.

Bu liste uygulama yönergesidir; bütün cihazlarda yapılmış test, erişilebilirlik sertifikası veya sınıfta ölçülmüş başarı iddiası değildir.

## Geliştirici doğrulaması

Node.js yüklüyken proje klasöründe `node tests/run.cjs` komutunu çalıştırın; tarayıcı, paket kurulumu veya ağ bağlantısı gerekmez. Komut site üretimini, stüdyo aktarımını, not/quiz kayıtlarını ve stüdyo tamamlama durumunu dört regresyon paketiyle; sayfa betiklerini, yerel dosyaları ve erişilebilirlik referanslarını da kısa bir bütünlük kontrolüyle doğrular ve ilk hatada sıfırdan farklı çıkış kodu verir. Bu kontroller görsel düzen ve gerçek tarayıcı etkileşimleri için yukarıdaki yayın sonrası kontrolün yerini almaz.
