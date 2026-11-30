# AI Web Mimarı 7

7. sınıf öğrencileri (12–13 yaş) için iki ders saatlik (80 dakika) etkileşimli web tasarım modülü. Gagné'nin öğretim etkinlikleri korunur; Türkiye Yüzyılı Maarif Modeli'nin beceri, değer, farklılaştırma ve öğrenme kanıtı yaklaşımıyla ilişkilendirilir. Bu çalışma resmî program onayı veya doğrulanmış 7. sınıf kazanım eşleştirmesi iddiası taşımaz.

[Canlı uygulama](https://kerimasik1577.github.io/7-sinif-ai-web-tasarim-modulu/)

## Öğrenme akışı

| Süre | Görev | Öğrenme kanıtı |
|---|---|---|
| 0–10 dk | İki istemi karşılaştır | Gözlem ve gerekçe |
| 10–20 dk | Web bölümlerini keşfet | Bölümün işlevi |
| 20–35 dk | Açık ve güvenli istem yaz | Kişisel bilgi içermeyen istem |
| 35–45 dk | İstemi düzenle | Akran önerisi |
| 45–60 dk | Web tasarım stüdyosu | HTML ürünü, ekran testi ve öz değerlendirme |
| 60–65 dk | Hatayı bul | İyileştirme önerisi |
| 65–75 dk | Serbest istemi dene | İlk ve son tasarım farkı |
| 75–80 dk | Öğrenme kontrolü | Beş soru ve yansıtma |

## Yayınlama ve çalıştırma

Uygulama statik HTML, CSS ve JavaScript kullanır. Derleme, sunucu uygulaması veya API anahtarı gerekmez. GitHub Pages üzerinde aşağıdaki dosyaları aynı klasörde birlikte yayınlayın; `index.html` içindeki yükleme sırasını koruyun:

| Dosya | Görevi |
|---|---|
| `index.html` | Sekiz bölümlük öğrenme akışı ve atölye arayüzleri |
| `workshop.css` | 5. ve 7. bölümün uyarlanabilir tasarımı |
| `site-media.js` | Konulara uygun örnek fotoğraflar ve kaynak bilgileri |
| `site-engine.js` | Site üretimi, bilgi kartları, galeri, oyun ve mini test |
| `studio.js` | 5. bölümün düzenleme, fotoğraf yükleme ve indirme işlemleri |
| `learning.js` | Görev notları, ilerleme ve öğrenme raporu |
| `workshop.js` | 7. bölümün istem, seçenek, önizleme ve indirme işlemleri |

Ana arayüzün Tailwind, ikon ve yazı tipi CDN bağlantıları ile hazır fotoğraflar internet bağlantısı kullanır. Yerel inceleme için dosyalar aynı klasörde tutulabilir; oturum kaydını ve indirme davranışını yayınlanan GitHub Pages adresinde de kontrol edin.

## Atölyeler

Site üretimi **tarayıcıda çalışan, kurallara dayalı bir eğitim simülasyonudur**. Bir büyük dil modeli veya üretken yapay zekâ API'si çağrılmaz; serbest yazılan her isteğin sınırsız biçimde uygulanacağı anlamına gelmez. İstemden konu, renk, başlık, kart sayısı, düzen ve desteklenen bölümler seçilir. Öğrenci girdileri bir AI API'sine gönderilmez.

Hazır içerikler 11 konu profilini kapsar: uzay, robotik, su tasarrufu, kitaplar, hayvanlar, doğa ve geri dönüşüm, yemek, oyun, spor, sanat ve genel proje.

### 5. bölüm: Web tasarım stüdyosu

Öğrenci başlığı, amacı, hedef kitleyi, rengi ve bilgi kartlarını düzenler. Vitrin, sade veya galeri düzenini seçer. Üst menü, giriş, bilgi kartları, galeri, eşleştirme oyunu, mini test, etkileşim düğmesi ve alt bilgi bölümlerini açıp kapatabilir; sıralarını sürükleyerek veya taşıma düğmeleriyle değiştirebilir.

Yeni tasarımlarda galeri açıktır; oyun ve mini test isteğe bağlıdır. Eski oturum kayıtları taşınırken öğrencinin mevcut alanları ve bölüm sırası korunur; sonradan eklenen bölümler kendiliğinden açılmaz. Öğrenci ürünü telefon ve bilgisayar genişliğinde dener, kontrol listesini ve yansıtmasını tamamlar, HTML olarak indirir.

### 7. bölüm: Serbest istem atölyesi

Hazır örneklerden başlanabilir veya özgün bir istem yazılabilir. Galeri, eşleştirme oyunu ve mini test için **İsteme göre / Ekle / Kaldır** seçenekleri bulunur. Düzen de isteme bırakılabilir veya doğrudan seçilebilir. Stüdyodaki tasarım buraya taşınıp geliştirilebilir. Oluşturulan ürün telefon ve bilgisayar görünümünde, geniş önizlemede incelenebilir ve HTML olarak indirilebilir.

Örnek istem: `"Yıldız Atlası" başlıklı mor bir uzay sitesi tasarla. Galeri, üç bilgi kartı, eşleştirme oyunu ve mini test ekle. Yazılar okunaklı olsun.`

### Üretilen sitenin etkileşimleri

- Bilgi kartlarında ek ayrıntılar açılabilir.
- Görsel galerisi büyük görüntü, önceki/sonraki görsel ve klavyeyle kapatma sunar.
- Eşleştirme oyunu dört çift içerir; hamleler sayılır ve oyun yeniden başlatılabilir.
- Mini test yanıt geri bildirimi ve tekrar deneme sunar.
- Bölüm menüsü seçilen içeriğe gider. Örnek etkileşim düğmesi gerçek kayıt, sipariş veya ödeme oluşturmaz.

## Fotoğraflar ve kayıt

Hazır galerilerde [Unsplash lisansı](https://unsplash.com/license) altında sunulan fotoğraflar kullanılır. Her fotoğrafta fotoğrafçı kredisi ve orijinal kaynak sayfası bulunur. Fotoğraf yüklenemezse yerel çizim yedeği gösterilir. Hazır dış fotoğraflar, indirilen HTML dosyasında da internet gerektirir.

Stüdyoya en fazla **3 fotoğraf**, dosya başına en fazla **3 MB** olacak şekilde PNG, JPG veya WebP biçiminde eklenebilir. Görseller tarayıcıda boyut ve kalite sınırlarıyla JPEG'e dönüştürülür; açıklamaları düzenlenebilir ve tek tek kaldırılabilir. Yüklenen görseller indirdiğiniz HTML dosyasına gömülür. Kendi çektiğiniz veya kullanma izniniz olan görselleri seçin.

Görev notları, tasarım, seçilen seçenekler ve ilerleme yalnızca aynı tarayıcı sekmesinin oturumunda `sessionStorage` ile saklanır; kalıcı bir hesap veya bulut kaydı yoktur. Sekme kapanınca kayıt kaybolabilir. Ürünü ve öğrenme raporunu kalıcı olarak tutmak için indirin. Depolama kullanılamazsa veya kotası dolarsa arayüz bilgi verir. Ortak bilgisayarda yeni öğrenci için **sıfırlama** kullanılmalı; kişisel bilgi girilmemelidir.

## Kısa kontrol akışı

Değişikliklerden sonra yayınlanan sayfada şu akışları elle kontrol edin:

1. Sekiz bölüm arasında geçiş yapın; görev notlarının ve ilerleme göstergesinin çalıştığını doğrulayın.
2. 5. bölümde konu, metin, renk ve düzeni değiştirin; bir bölümü kapatıp sırasını değiştirin. Güncel ürünün bu seçimleri yansıttığını kontrol edin.
3. Galeriyi açıp klavyeyle kapatın; eşleştirme oyununu tamamlayıp yeniden başlatın; mini testte yanlış ve doğru yanıtları deneyin. Telefon ve bilgisayar genişliklerinde taşma olmadığını inceleyin.
4. Bir fotoğraf yükleyip açıklamasını değiştirin. Sayfayı yenileyince tasarımın aynı sekmede geri geldiğini, indirdiğiniz HTML'in ayrıca açıldığını kontrol edin.
5. 7. bölümde örnek ve serbest istemleri deneyin; **Ekle/Kaldır** seçimlerinin sonucu değiştirdiğini ve geniş önizleme/indirme işlemlerinin çalıştığını doğrulayın. Sıfırlama sonrasında önceki öğrencinin verilerinin kalmadığını kontrol edin.

Bu liste bir kontrol yönergesidir; her tarayıcıda yapılmış otomatik test iddiası değildir. XP, öğrenme kanıtının yerine geçmez. Öğretmen ürünün amacını, okunabilirliğini, doğruluğunu, güvenliğini ve iyileştirme gerekçesini ayrıca değerlendirir.

## Öğretmen için kısa değerlendirme

Her ölçüt için 0 (henüz yok), 1 (destekle), 2 (bağımsız) verilebilir: amaç ve hedef kitle; anlaşılır içerik; okunabilir ve uyarlanabilir tasarım; güvenli ve doğrulanmış bilgi; test ve iyileştirme gerekçesi. Toplam 10 puan. Bu rubrik öneridir, resmi notlandırma değildir.

