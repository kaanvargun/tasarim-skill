# Tasarım kuralları

## Yasaklar (AI slop desenleri — açıkça kaçın)
- Mor/pembe/mavi gradyan arka planlar, "aurora" bulanık lekeler, her yerde parlama (glow).
- Varsayılan font: Inter, Roboto, Arial, system-ui'ye bırakmak. Bilinçli bir font seç (Fontshare, Google Fonts; başlık + gövde eşleşmesi).
- Glassmorphism kart yığınları, her kartta aynı gölge + aynı radius.
- Kartın soluna renkli şerit (side-tab border), her başlığın yanında emoji, emoji'yi ikon yerine kullanmak.
- Her şeyi ortalamak; 3'lü eşit "özellik kartı" ızgarası; ikon + başlık + 2 satır metin tekrarı.
- Zıplayan (bounce/elastic) animasyonlar, her şeyin fade-up ile girmesi.
- Lorem ipsum, "Unlock your potential", "Seamless", "Revolutionize" gibi boş metinler. Gerçekçi içerik yaz.
- Tek tip gri metin hiyerarşisi; düşük kontrastlı soluk gri yazılar.
- Rastgele değerler: her boşluk/renk/radius DESIGN.md token'ından gelir.

## Temel ilkeler
- **Tek kimlik fikri.** Her karar ona hizmet eder. Bir vurgu rengi, az kullanılır.
- **Hiyerarşi:** her ekranda 1 birincil eylem. Göz önce neye gidecek, sonra neye — bilinçli.
- **Tipografi taşır:** boyut/ağırlık kontrastı ile hiyerarşi, renkle değil. Ölçek: 4-6 kademe.
- **Boşluk ritmi:** 4 veya 8 tabanlı ölçek. İlgili öğeler yakın, gruplar arası net boşluk.
- **Gerçek içerik:** gerçekçi isim, sayı, uzunluk. Uzun isim, boş liste, 0 ve 10.000 öğe durumlarını düşün.
- **Hareket anlam taşır:** 150-300ms, ease-out; durum değişimini açıklar, süs değil. `prefers-reduced-motion`'a uy.
- **Erişilebilirlik:** metin kontrastı ≥4.5:1, dokunma alanı ≥44pt (iOS) / 48dp (Android), odak halkası görünür, ekran okuyucu etiketleri.
- **Koyu tema:** saf siyah/beyaz değil; yüzey kademeleri (zemin < kart < açılır panel), koyu temada gölge yerine açık yüzey.

## Düzen sağlamlığı (taşma, üst üste binme, ortalama)
Hiçbir öğe başka öğenin üstüne binmez, hiçbir yazı kutusundan taşmaz. Tasarım en dar ekranda (360) ve en uzun metinle doğrulanır.
- **Buton içi:** `display:inline-flex; align-items:center; justify-content:center; gap`; yükseklik `min-height` ile (sabit `height` + dikey padding birlikte yok); `line-height:1` ya da yazının satır yüksekliğine uygun padding. İkon + yazı aynı eksende, ikon `flex-shrink:0`. RN'de `alignItems/justifyContent:'center'`, metne `numberOfLines`.
- **Yazı taşmasın:** buton yazısı kısa fiil (1-2 kelime). Sığmıyorsa sırayla: kısa metin → buton alt satıra iner (`flex-wrap`) → tam genişlik. Kırpma (`text-overflow:ellipsis`) sadece liste başlığı/dosya adı gibi yerlerde, butonda asla. Uzun kelime için `overflow-wrap:anywhere`.
- **Yan yana butonlar:** kapsayıcı `display:flex; flex-wrap:wrap; gap:…` (margin ile aralık yok). Dar ekranda 2'den fazla buton yan yana sığmıyorsa dikey yığ, birincil üstte/tam genişlik.
- **Flex/grid tuzağı:** metin içeren flex çocuğuna `min-width:0` (yoksa taşar); grid'de `minmax(0,1fr)`. Sabit genişlik (`width:320px`) yerine `max-width` + `%`/`fr`.
- **Mutlak konum az:** `position:absolute` yalnız rozet/ikon gibi küçük süslerde; düzen flex/grid ile. Sabit (fixed/sticky) çubuklar içeriği örtmesin: altına çubuk yüksekliği + safe-area kadar boşluk.
- **Türkçe uzunluk:** Türkçe metin İngilizceden ~%30 uzun; tasarımı en uzun gerçek metinle dene (örn. "Değişiklikleri kaydet", büyük harfte "İ").
- **Ölçek:** sistem yazı boyutu büyütülünce (iOS Dynamic Type, tarayıcı %200 yakınlaştırma) bozulmasın; yazı kutuları sabit yükseklikte olmasın.
- **Yatay kaydırma yok:** sayfa genişliği ekranı aşmaz (`document.documentElement.scrollWidth <= innerWidth`).

## Formlar, metin, yerel ayar
- Etiket alanın üstünde (placeholder etiket değildir). Hata alanın altında, ne yapılacağını söyler ("En az 8 karakter"), alan terk edilince doğrula, yazarken değil.
- Gönder butonu işlem sırasında yükleniyor durumuna geçer, çift tıklama engellenir; başarı/hata geri bildirimi görünür.
- Yıkıcı eylem (sil) ikincil konumda, onay ister veya geri alınabilir (toast + Geri al).
- Türkçe biçimler: `Intl.NumberFormat('tr-TR')` → 1.234,56; para ₺ sayıdan önce (₺1.249); tarih 8 Ara 2026; saat 24 saat.
- Boş durum metni: ne olduğunu + neden boş olduğunu + tek eylem söyler ("Henüz şarkın yok. İlk şarkını oluştur").

## Platform
### Telefon (iOS + Android)
- Gezinme: alt sekme çubuğu (3-5 sekme) veya yığın gezinme. Hamburger menü yok.
- Ana eylem başparmak bölgesinde (ekranın alt yarısı). Güvenli alanlara (notch, home indicator) uy.
- Platform hissi: iOS'ta büyük başlık, swipe-back, bottom sheet; Android'de Material 3 davranışları. Expo'da `@expo/ui` gerçek yerel bileşen verir.
- Klavye ekranı kapatmasın (KeyboardAvoiding), form alanları doğru klavye tipiyle.
- Haptik: önemli onaylarda hafif titreşim, her dokunuşta değil.
- Liste performansı: FlashList/FlatList, görsel önbellek.
- Yükleniyor: iskelet (skeleton), tam ekran spinner değil. Çekip yenileme.

### Web
- Duyarlı: 360 / 768 / 1024 / 1440 kırılımları. Mobil web'de telefon kurallarına yaklaş.
- Gezinme: üst çubuk veya sol kenar çubuğu (uygulama ise). Klavye ile tam kullanılabilir.
- Hover durumu her tıklanabilirde; ama bilgi sadece hover'da gizlenmesin (dokunmatik).
- İçerik genişliği sınırlı (metin ~65-75 karakter satır).
- Landing sayfası: her bölüm tek mesaj, gerçek ürün görüntüsü, net tek CTA. → `design-taste-frontend`.

### İkisi birden (Expo + web)
- Ortak token (DESIGN.md) ve ortak bileşenler; düzen platforma göre değişir: telefonda alt sekme, geniş web'de kenar çubuğu.
- Web'de mouse/klavye, telefonda jest. `Platform.select` ve `.web.tsx` dosyaları.
- Her ekranı iki boyutta da test et.

## Kontrol listesi (her ekran görüntüsünde)
1. 3 saniyede ekranın ne işe yaradığı ve birincil eylem anlaşılıyor mu?
2. Yasaklardan biri var mı?
3. Tüm değerler token'dan mı (renk, boşluk, radius, font)?
4. Hizalar tutarlı mı, kenar boşlukları eşit mi? Taşan yazı, üst üste binen öğe, ortalanmamış buton yazısı, yatay kaydırma var mı? (`references/duzen-kontrol.js` 0 sorun vermeli)
5. Boş / yükleniyor / hata / uzun içerik durumları yapıldı mı?
6. Kontrast ve dokunma alanı yeterli mi?
7. Referanslardaki ilke (hiyerarşi/ritim) uygulandı mı, yoksa jenerik mi kaldı?
8. Bunu bir tasarımcı "AI yaptı" der mi? Derse neden — onu düzelt.
