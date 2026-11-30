# AI Web Mimarı 7 — öğretmen rehberi

**Güncelleme ve kaynak kontrol tarihi: 30 Kasım 2026**

Bu rehber, 7. sınıf öğrencileriyle yaklaşık iki ders saatinde yürütülebilecek bir web tasarım etkinliği içindir. [README](../README.md) çalıştırma ve dosya yapısını; bu belge öğretim kararlarını, öğrenme kanıtlarını ve içerik doğrulama sınırlarını açıklar.

## 1. Kapsam ve beklenen öğrenme

Etkinlik sonunda öğrenci bir sitenin amacını ve kullanıcılarını belirler; temel sayfa alanlarını tanır; isteğini açık ve kişisel bilgi içermeden yazar; bir tasarımı oluşturup test eder; dönüte göre yaptığı değişikliğin nedenini açıklar. Tam bir HTML/CSS programlama kursu, model eğitimi veya genel yapay zekâ yetkinlik değerlendirmesi değildir.

Uygulama **yerel, kurallara dayalı bir tasarım simülasyonudur**. İlk bölümdeki iki görünüm hazır karşılaştırma örnekleridir. 5. bölüm seçimleri, 7. bölüm ise metindeki desteklenen konu ve tercihleri kullanarak şablon üretir. Bir büyük dil modeli çağrılmaz ve öğrenci girdileri AI API'sine gönderilmez. Dolayısıyla bu etkinlik, gerçek üretken AI'nin değişken veya hatalı çıktılar üretmesini doğrudan sınamaz; bu konu öğretmenin açıklaması ve bilgi kontrolü etkinliğiyle ele alınır.

Gagné'nin öğretim etkinlikleri; dikkat çekme, örnek sunma, rehberlik, uygulama, dönüt, değerlendirme ve yeni duruma aktarma için planlama referansıdır. Bu adlandırma, uygulamanın etkililiğinin deneysel olarak kanıtlandığı anlamına gelmez.

Türkiye Yüzyılı Maarif Modeli ile ilişki, süreç içindeki beceriler, sorumluluk, farklılaştırma ve çeşitli öğrenme kanıtları düzeyindedir. İncelenen [MEB Bilişim Teknolojileri ve Yazılım dersi sayfası][meb-program] 5. ve 6. sınıfı listeler. Bu materyal için resmî 7. sınıf kazanım kodu eşleştirmesi yapılmamıştır; resmî program onayı iddiası yoktur. Öğretmen kendi dersinin yürürlükteki programı ve öğrencilerinin ön bilgisiyle eşleştirmeyi ayrıca yapmalıdır.

## 2. Dersten önce

- Öğrenci veya öğrenci çifti için bir bilgisayar/tablet ve güncel tarayıcı hazırlayın. Klavye ve işaretleme aracı tasarım işini kolaylaştırır. Telefon önizlemesi bir ilk kontroldür; olanak varsa gerçek cihazda da örnek ürünü açın.
- Okul ağında canlı sayfayı, dosya indirmeyi ve örnek görselleri deneyin. Ana arayüzde dış stil, ikon ve yazı tipi kaynakları; galeride internetten gelen fotoğraflar vardır. Tam çevrimdışı çalışma varsaymayın.
- Çekirdek görev için fotoğraf hazırlamak gerekmez. Kullanılacaksa kişisel veri içermeyen ve kullanım hakkı uygun görselleri önceden seçin. En fazla üç dosya, dosya başına 3 MB; PNG, JPG veya WebP desteklenir.
- Bir örnek konu ve doğrulanmış iki veya üç kısa bilgi hazırlayın. İlk turda bütün seçenekleri açtırmayın.
- Ortak cihazda önceki öğrencinin oturumunu sıfırlayın. Ders sonunda HTML ürününü ve öğrenme raporunu indirmeye zaman ayırın.

## 3. Önerilen 80 dakikalık çekirdek plan

Süreler öğretmen planıdır; sınıf gözlemiyle doğrulanmış tamamlanma süreleri değildir. 40 + 40 dakikalık kullanımda ilk ders 5. bölümün içinde biter; ikinci derste aynı tasarımla devam edilir. Ara süresi tabloya dâhil değildir.

| Bölüm | Zaman / süre | Öğrenme hedefi ve çekirdek uygulama | Toplanacak kanıt |
|---|---|---|---|
| 1. Karşılaştır | 0–7 dk / 7 dk | Kısa ve ayrıntılı isteme eşlik eden iki hazır örneği incele. Ayrıntının amaca nasıl yardım ettiğini tartış; uzun istemin otomatik olarak iyi olmadığını belirt. | Bir farkı gerekçelendiren onaylı not |
| 2. Sayfayı tanı | 7–15 dk / 8 dk | Üst bilgi, gezinme menüsü, giriş, kart ve alt bilgi işlevlerini ayırt et. Okul kütüphanesi için bir örnek düşün. | Bir bölümün işlevini açıklayan not ve kısa kontrol yanıtı |
| 3. İsteği açıkla | 15–25 dk / 10 dk | Amaç, konu ve hedef kitle, görünüm, bölümler sorularını kullan. Örneği kişisel bilgi eklemeden yaz. | Amacı ve kullanıcıyı belirten güvenli açıklama |
| 4. Düzenle | 25–33 dk / 8 dk | Verilen örnek sıralamayı kur; akranla okuyup anlaşılmayan bir ayrıntıyı düzelt. Bu sıranın evrensel bir kural olmadığını hatırlat. | Akran önerisi ve yapılan bir değişiklik |
| 5. Tasarla ve dene | 33–55 dk / 22 dk | Bir konu, başlık, kısa bilgi kartları ve bir etkileşimle site oluştur. Bilgisayar/telefon önizlemesini ve ilgili kontrolleri dene; bir iyileştirme yap. | HTML ürünü, tamamlanan stüdyo kontrolü, gerekçeli yansıtma ve görev notu |
| 6. Sorunu çöz | 55–62 dk / 7 dk | Düşük kontrast ve dar ekranda taşma örneklerini incele. Sonucu tarif eden bir düzeltme isteği yaz ve yeniden neyi kontrol edeceğini söyle. | Sorun, çözüm isteği ve kontrol ölçütü |
| 7. Aktar ve geliştir | 62–72 dk / 10 dk | 5. bölümdeki tasarımı aktar veya hazır örnekten başla. İstemle bir değişiklik yap; önceki ve sonraki görünümü karşılaştır. | İki sürüm arasında açıklanmış fark |
| 8. Değerlendir | 72–80 dk / 8 dk | Beş soruluk kontrolü tamamla; yanlış yanıtta dönütü okuyup tekrar dene. Akran önerisini kaydet, sonraki tasarım için istem yaz ve raporu indir. | İlk deneme ve son öğrenme durumu, öz/akran değerlendirme, ev görevi istemi |

Notları uzun kompozisyonlara dönüştürmeyin: soruyu yanıtlayan bir veya iki gerekçeli cümle yeterlidir. Öğrencinin metni yazması taslak oluşturur; görevi kaydedip onaylaması ayrıca gerekir. Onay, öğrencinin tamamladığını bildirmesidir; öğretmenin doğruluk onayı değildir.

Galeri, fotoğraf yükleme, oyun ve mini testin tamamını kullanmak çekirdek görev değildir. Bu özellikleri denemek isteyen öğrenci önce temel sitenin amacını, içeriğini, okunabilirliğini ve bir etkileşimin çalışmasını tamamlasın. Süre yetmezse ev görevinin ayrıntılı geliştirmesi ve görsel düzenleme sonraki çalışma olabilir; uygulamanın rozet şartlarını bir ders süresi içinde zorunlu başarı ölçütüne dönüştürmeyin.

## 4. Açıklamalarda kullanılacak ayrımlar

### İstem bir formül ezberi değildir

Amaç → konu ve hedef kitle → görünüm → bölümler bu etkinlik için örnek düzendir. İstemlerin her model ve görev için tek doğru sırası yoktur. Rol vermek zorunlu değildir; uzunluk, “uzman” sözcüğü veya ayrıntı sayısı tek başına kaliteyi belirlemez. Öğrenci açık isteğini çıktı üzerinde sınar ve gerekirse değiştirir. [Google'ın resmî istem yineleme rehberi][google-istem] de değişiklik yapıp sonuçları karşılaştırmayı ve gerektiğinde bileşen sırasını denemeyi önerir.

7. bölümdeki “Bulunan ayrıntılar” göstergesi bazı anahtar sözcüklerin varlığını işaretler. Anlam, uygunluk, güvenlik ve doğruluk değerlendirmesi yapmaz. Dört ayrıntının bulunması ile iyi bir ürün elde edilmesi aynı şey değildir.

### AI çıktısı, hazır içerik ve öğrenci bilgisi kontrol gerektirir

Gerçek üretken AI çıktıları doğru görünüp hata içerebilir. Bu uygulamadaki hazır bilgiler ise önceden yazılmış içeriktir; kullanıcının eklediği her cümle otomatik doğrulanmaz. Bir iddiayı yazarı/kurumu ve tarihi belli bir kaynaktan kontrol ettirin. Kaynağın doğrudan o iddiayı desteklemesini isteyin. Öğrenci “doğru gibi göründüğü için” paylaşmak yerine neden güvendiğini açıklasın.

Basit uygulama: “Güneş bir yıldızdır” cümlesini bir [NASA kaynağıyla][nasa-sistem] karşılaştırın; “Her gezegen her tür ışık bakımından tamamen karanlıktır” gibi aşırı genellemeleri tartışın. NASA, [gezegenlerin kızılötesi ışık yaydığını][nasa-isik] açıklar; görünür ışık ile diğer dalga boylarını aynılaştırmayın.

[UNESCO öğrenci AI yeterlik çerçevesi][unesco-ogrenci], eleştirel değerlendirme ve insanın sorumluluğunu AI okuryazarlığının parçası olarak ele alır. Bu kısa modül çerçevenin tamamını öğretmez; açık istem, kontrol, güvenli kullanım ve gerekçeli iyileştirme için başlangıç çalışması sağlar.

### Sayfa kavramları

Üst bilgi (header) site adı ve logo içerebilir; menü de bu alanda bulunabilir. Menü/gezinme (nav), sayfa veya site içindeki bağlantıları sunar. Giriş/hero dikkat çeken tanıtım alanıdır; her sitede bulunması zorunlu değildir. Alt bilgi (footer) kapanış ve tamamlayıcı bilgileri taşır. Bu ayrımı yalnızca İngilizce terim ezberiyle değerlendirmeyin; öğrenci işlevi gösterebilsin. Header ve nav ayrımı [W3C'nin anlamsal HTML açıklamasına][w3c-alanlar] dayanır.

## 5. Farklılaştırma ve erişim

**Destekleme:** Hazır bir konuyla başlayın; başlık, bir ana mesaj ve kısa kart metinlerini birlikte belirleyin. İstem için “Bu site … için; ziyaretçi … öğrensin; sayfada … olsun” başlangıcını sunun. Bir öğrenci açıklarken diğeri uygulayabilir, sonra roller değişir. Sürükleme zor gelirse taşıma düğmelerini kullanın. Yazılı nota ek olarak sözlü açıklamayı öğretmen gözlemi olarak değerlendirin.

**Zenginleştirme:** Aynı hedef kitle için iki düzeni karşılaştırma, üçüncü bir bilgi kaynağı bulma, fotoğraf açıklamalarını iyileştirme, galeri veya oyun ekleme ve başka bir öğrencinin klavye/telefon kontrolünden gelen dönütle revizyon yapma önerilebilir. Bunlar temel ürünün önüne geçmesin.

**Gözlem:** Yazılar rahat okunuyor mu, düğmeler ayırt ediliyor mu, odak görünür mü, işlem yalnızca fareyle mi yapılabiliyor, dar ekranda bilgi kayboluyor mu? Bu sorular sınıf içi kontrol içindir; birkaç kontrolün yapılması WCAG uygunluğu veya bütün yardımcı teknolojilerle uyumluluk sertifikası değildir.

Destekleme ve zenginleştirme ayrımı, öğrencinin hızına ve gereksinimine göre düzenleme yapmayı öneren [MEB farklılaştırma yaklaşımıyla][meb-fark] ilişkilidir.

## 6. Öğrenme kanıtları, quiz ve rozet

[MEB'in öğrenme kanıtları yaklaşımı][meb-olcme], ürün, süreç, gözlem, öz/akran değerlendirme ve yansıtma gibi farklı kanıtların birlikte kullanılmasını destekler. Bu uygulamada sekiz kısa not, site ürünü, test listesi, değişiklik gerekçesi ve öğrenme kontrolü birlikte incelenmelidir.

Quiz beş sorudan oluşur. Yanlış yanıttan sonra dönüt okunup tekrar denenebilir. **İlk deneme sonucu** başlangıçtaki yanıtı; **son doğru yanıtlar** yeniden çalışma sonunda ulaşılan durumu gösterir. Tekrarla doğruya ulaşmak ilk denemeyi geriye dönük doğru yapmaz. Beş soruluk sonuç tek başına web tasarım becerisini ölçmez.

Rozet için gereken uygulama koşulları:

1. Sekiz görev notu kaydedilip onaylanmış olmalıdır.
2. Stüdyo kontrolü ve yansıtma tamamlanmalıdır.
3. Beş sorunun beşi de doğru yanıtlanmış olmalıdır; dönüt sonrası tekrar mümkündür.
4. En az 25 karakterlik ev görevi istemi kaydedilmelidir.

Karakter eşiği içerik kalitesi ölçütü değildir. Notun veya stüdyo ürününün sonradan değiştirilmesi güncel çalışmanın yeniden gözden geçirilmesini gerektirir. XP ve rozet katılım/tamamlama göstergeleridir; öğrenmenin bütün yönlerini, resmî başarıyı veya bağımsız yeterliği belgelemez.

### Öğretmenin kullanabileceği ürün rubriği

Bu rubrik öneridir; resmî notlandırma değildir. Her ölçüt 0–2 puan, toplam 10 puandır. Öğrencinin aldığı desteği ayrıca kaydedin; toplam puan kendi başına resmî kazanım eşleştirmesi oluşturmaz.

| Ölçüt | 0 — Henüz gösterilmedi | 1 — Kısmen / destekle | 2 — Açık ve gerekçeli |
|---|---|---|---|
| Amaç ve hedef kitle | Amaç veya kullanıcı belli değil | Biri belirgin, diğerinde destek gerekiyor | Amaç ve kullanıcı belli; bir tasarım kararı bunlarla açıklanıyor |
| İçerik ve bilgi kontrolü | İçerik anlaşılmıyor veya iddia kontrol edilmemiş | Metin anlaşılır; bilgi/kaynak kontrolü eksik | Kısa, tutarlı bilgi sunulmuş; kullanılan bilgi uygun kaynaktan kontrol edilmiş |
| Okunabilirlik ve uyum | Yazı/yerleşim kullanımı engelliyor | Bir görünüm uygun; diğerinde sorun veya destek ihtiyacı var | Bilgisayar ve telefon genişliği denenmiş; belirlenen sorun düzeltilmiş |
| Güvenli ve sorumlu kullanım | Kişisel veri veya kullanma hakkı belirsiz içerik var | Sorun fark edilmiş; açıklama/kontrol tamamlanmamış | Kişisel veri paylaşılmamış; görsellerin kullanım hakkı ve kaynak bilgisi kontrol edilmiş |
| Test ve iyileştirme | Test veya değişiklik gerekçesi yok | Bir kontrol/değişiklik var; gerekçe sınırlı | Bir sorun ya da akran önerisi, yapılan değişiklik ve son kontrol açıklanmış |

Akran dönütü için iki soru yeterlidir: “Amaca hizmet eden güçlü bir yön nedir?” ve “Hangi küçük değişiklik kullanımı kolaylaştırır?” Öğrenci her öneriyi otomatik uygulamak yerine seçimini gerekçelendirsin.

## 7. Kişisel bilgiler, görseller ve kayıt

### Veri ve hesaplar

Etkinlik gerçek AI hesabı açmayı gerektirmez. Öğrenciden ad-soyad, telefon, ev adresi, parola, kimlik bilgisi veya tanınabilir öğrenci fotoğrafı istemeyin. Kurgusal kulüp ve genel hedef kitle adları kullanılabilir. İndirilen HTML dosyasında öğrencinin yazıları ve eklediği fotoğraflar bulunur; paylaşmadan önce birlikte kontrol edin.

AI API'sine gönderim olmaması, hiç dış bağlantı olmadığı anlamına gelmez. Sayfa dış stil/ikon/yazı tipi kaynaklarını ve hazır fotoğrafları yükler; bu hizmetlerle normal ağ bağlantıları kurulur. Gerçek bir AI hizmeti sonradan derse eklenecekse yaş koşulları, okul politikası ve veri kullanımı ayrıca incelenmelidir. [UNESCO'nun üretken AI rehberi][unesco-rehber] yaşa uygun kullanım, insanın sorumluluğu ve veri gizliliği için birincil başvuru kaynağıdır.

### Kullanım hakkı ve kaynak gösterme

Bir eserin kimin olduğunu belirtmek, onu her koşulda kullanma izni vermez. Öğrenci kendi çalışmasını veya ilgili kullanım için izinli/lisanslı içeriği seçsin; gerekiyorsa lisansın koşullarına uysun ve kaynağı belirtsin. CC lisanslarının koşulları birbirinden farklıdır; hepsi her kullanıma aynı izni vermez. [Creative Commons açıklamaları][cc-faq] bu ayrımı doğrular.

Hazır fotoğrafların kaynak ve fotoğrafçı bilgileri uygulamada bulunur. [Unsplash lisansı][unsplash] bu hazır görseller için başvuru noktasıdır; CC lisansıyla aynı değildir. Kullanıcının yüklediği dosyanın lisansı uygulama tarafından otomatik denetlenmez. Fotoğraf lisansı, uygulamanın kodu için bir lisans anlamına da gelmez. Öğrenci başkasının izinli fotoğrafını kendi çekmiş gibi sunmamalıdır.

### Saklama ve dışa aktarma

Görevler ve tasarım aynı sekmenin oturumunda `sessionStorage` ile tutulur; kalıcı öğrenci hesabı veya öğretmene otomatik rapor gönderimi yoktur. Normal koşullarda yenileme sırasında oturum devam eder; sekmeyi kapatma, tarayıcı ayarı veya depolama sorunu veriyi kaybettirebilir. [MDN sessionStorage açıklaması][mdn-oturum] bu tarayıcı davranışını açıklar.

Öğrenci HTML ürününü ve öğrenme raporunu indirerek saklamalıdır. İndirilen ürün uygulamaya geri yüklenebilen bir proje yedeği değildir; kendi başına açılabilen çıktıdır. Yüklenen fotoğraflar HTML'e gömülür; dış örnek fotoğraflar internet gerektirebilir. Dosyayı indirmek yayımlamak değildir. Ortak cihazda yeni öğrenciye geçerken uygulama oturumunu sıfırlayın; önceden indirilmiş dosyalar bu işlemle silinmez.

## 8. İçerik denetimi ve doğrulama sınırları

30 Kasım 2026 incelemesi sekiz bölümün öğretim metnini, iki atölyenin açıklamalarını, 11 konu profilinin kart/mini test bilgilerini ve proje belgelerini kapsar. Aşağıdaki ayrımlar güncel belgelerde esas alınmıştır:

| Alan | Sonuç / sınır |
|---|---|
| AI tanıtımı | Hazır örnek ve yerel şablon açıkça belirtilir; gerçek AI veya kusursuz sonuç iddiası kurulmaz. |
| İstem bilgisi | Amaç, kitle ve gerekli ayrıntılar öne çıkar; rol ve tek evrensel sıra zorunluluğu kurulmaz. |
| Gösterge ve değerlendirme | Anahtar sözcük kapsaması kalite puanı sayılmaz; ilk deneme ile son öğrenme durumu ayrılır. |
| Uzay | Sekiz gezegen, Mars'ın demir oksitle ilişkili kızıl görünümü ve Güneş'in yıldız olması NASA kaynaklarıyla karşılaştırılmıştır. Görünür ışık/kızılötesi ayrımı korunur. |
| Diğer konu örnekleri | Su, robotik, kitap, hayvanlar, geri dönüşüm, pizza, oyun, spor, sanat ve genel proje metinleri kısa örnek içeriktir; her konuya ait kapsamlı ders veya uzman tavsiyesi değildir. |
| Görseller | Kullanım izni/lisans ve kaynak bilgisi farklı kontrollerdir; öğrenci yüklemelerinde otomatik hak sahipliği doğrulaması yapılmaz. |
| Program ve süre | 7. sınıf için resmî kazanım eşleştirmesi ve 80 dakikada bitirme garantisi yoktur. |

Bu inceleme sınıf içi deney, öğrenme etkililiği araştırması, hukuk değerlendirmesi veya bütün tarayıcı/yardımcı teknoloji birleşimlerinde uygunluk belgesi değildir. Öğretmen süreyi ve destek düzeyini gözlemle uyarlamalı; öğrencinin sonradan eklediği iddiaları ayrıca kontrol etmelidir. Kod davranışı için [README'deki kontrol akışı](../README.md#yayın-sonrası-kısa-kontrol) kullanılabilir.

## 9. Kaynaklar

Aşağıdaki kaynaklar 30 Kasım 2026 tarihinde erişilen birincil kurum veya resmî teknik belgelerdir. Kaynakların desteklediği konular belirtilmiştir; bir kaynağın burada bulunması uygulamanın o kurum tarafından onaylandığı anlamına gelmez.

1. [MEB — Bilişim Teknolojileri ve Yazılım dersi][meb-program]: incelenen TYMM sayfasındaki sınıf kapsamı.
2. [MEB — Öğrenme Kanıtları][meb-olcme]: süreç, ürün, farklı kanıtlar ve geliştirici değerlendirme.
3. [MEB — Farklılaştırma][meb-fark]: destekleme ve zenginleştirme.
4. [UNESCO — AI competency framework for students][unesco-ogrenci]: eleştirel değerlendirme ve insanın sorumluluğu.
5. [UNESCO — Guidance for generative AI in education and research][unesco-rehber]: yaşa uygun kullanım ve veri gizliliği.
6. [Google — Prompt iteration strategies][google-istem]: istemleri deneme, değiştirme ve sıralamayı sınama.
7. [W3C — H101: Semantic HTML regions][w3c-alanlar]: header/nav ve anlamlı sayfa bölgeleri.
8. [NASA — About the Planets][nasa-gezegen]: Güneş Sistemi'nin sekiz gezegeni.
9. [NASA — Mars Facts][nasa-mars]: Mars'ın kızıl görünümü ve demir oksit.
10. [NASA — Solar System Facts][nasa-sistem]: Güneş ve Güneş Sistemi'nin temel bileşenleri.
11. [NASA — Invisible Spectroscopy][nasa-isik]: gezegenlerin görünür ve kızılötesi ışığı.
12. [Creative Commons — Frequently Asked Questions][cc-faq]: lisans koşulları, kullanım izni ve kaynak gösterme.
13. [Unsplash — License][unsplash]: hazır fotoğrafların kullanım koşulları.
14. [MDN — Window: sessionStorage][mdn-oturum]: sekmeye bağlı oturum saklama.

[meb-program]: https://tymm.meb.gov.tr/ogretim-programlari/ders/bilisim-teknolojileri-ve-yazilim-dersi
[meb-olcme]: https://tymm.meb.gov.tr/olcme-degerlendirme
[meb-fark]: https://tymm.meb.gov.tr/farklilastirilmis-egitim
[unesco-ogrenci]: https://www.unesco.org/en/articles/ai-competency-framework-students?hub=66973
[unesco-rehber]: https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research
[google-istem]: https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/prompts/prompt-iteration?hl=en
[w3c-alanlar]: https://www.w3.org/WAI/WCAG22/Techniques/html/H101
[nasa-gezegen]: https://science.nasa.gov/solar-system/planets/
[nasa-mars]: https://science.nasa.gov/mars/facts/
[nasa-sistem]: https://science.nasa.gov/solar-system/solar-system-facts/
[nasa-isik]: https://science.nasa.gov/mission/webb/science-overview/science-explainers/spectroscopy-101-invisible-spectroscopy/
[cc-faq]: https://creativecommons.org/faq/
[unsplash]: https://unsplash.com/license
[mdn-oturum]: https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage
