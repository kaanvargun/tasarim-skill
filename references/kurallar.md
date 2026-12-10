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
- **Zenginlik ≠ yoksulluk, dekor ≠ zenginlik:** "sade" dendi diye çıplak bırakma (Ehliyet: "çok sade yapmışsın" diye kızdı; levha mavisi kahraman alanı, ikonlar, renkli plakalarla yayınlandı). Ama bayrak şeridi + silüet + kareli zemin + serif/italik karışımı da "eski halinden kötü" bulundu. Doğrusu: konunun kendi dünyasından az sayıda güçlü, kusursuz, birbirine uyumlu öğe; tek yazı tipi; menü/çubuk temaya uyumlu. Sadelik düzende olur, içerikte yoksulluk olmaz.
- **Kalite sessizce düşmez:** hız/boyut için görsel kalite (doku, logo, kapak) kayıpsız yollarla (önbellek, WebP, ön yükleme) kazanılır; görüntüyü etkileyen küçültme önce/sonra kanıtıyla ve kullanıcıya söyleyerek yapılır.
- **Hiyerarşi:** her ekranda 1 birincil eylem. Göz önce neye gidecek, sonra neye — bilinçli.
- **Tipografi taşır:** boyut/ağırlık kontrastı ile hiyerarşi, renkle değil. Ölçek: 4-6 kademe.
- **Boşluk ritmi:** 4 veya 8 tabanlı ölçek. İlgili öğeler yakın, gruplar arası net boşluk.
- **Gerçek içerik:** gerçekçi isim, sayı, uzunluk. Uzun isim, boş liste, 0 ve 10.000 öğe durumlarını düşün.
- **Hareket anlam taşır:** 150-300ms, ease-out; durum değişimini açıklar, süs değil. `prefers-reduced-motion`'a uy.
- **Erişilebilirlik:** metin kontrastı ≥4.5:1, dokunma alanı ≥44pt (iOS) / 48dp (Android), odak halkası görünür, ekran okuyucu etiketleri.
- **Koyu tema:** saf siyah/beyaz değil; yüzey kademeleri (zemin < kart < açılır panel), koyu temada gölge yerine açık yüzey.

## Düzen sağlamlığı (taşma, üst üste binme, ortalama)
- Bileşen kütüphanesi (CSS sınıfları) önizleme sayfasından başka bir sayfaya taşınınca orada da düzen kontrolü yap: önizlemedeki global `*{box-sizing:border-box}` ve `span` yerine `div` gibi örtük varsayımlar hedef sayfada yoktur. Genişlik verilen bileşen kendi `display:block/inline-flex` ve `box-sizing` değerini taşısın (satır içi `span` genişliği yok sayar, içindeki 128px görsel taşar).
Hiçbir öğe başka öğenin üstüne binmez, hiçbir yazı kutusundan taşmaz. Tasarım en dar ekranda (360) ve en uzun metinle doğrulanır.
- **Buton içi:** `display:inline-flex; align-items:center; justify-content:center; gap`; yükseklik `min-height` ile (sabit `height` + dikey padding birlikte yok); `line-height:1` ya da yazının satır yüksekliğine uygun padding. İkon + yazı aynı eksende, ikon `flex-shrink:0`. RN'de `alignItems/justifyContent:'center'`, metne `numberOfLines`.
- **Yapışkan (sticky) başlıklar:** tek düz listede her tarih/bölüm etiketi `sticky top-0` olursa kaydırınca üst üste biner. Her bölümü kendi kabına (`<section>`) koy; etiket yalnız kendi bölümü boyunca yapışsın.
- **Dar başlıkta değişken alt yazı** (son görülme, yazıyor…, kişi durumu): en uzun gerçekçi metinle 360 px'de dene ("son görülme dün 23:54"). Önce kısalt ("bugün"ü at), yine sığmazsa kesme: gidip gelen kayan yazı (marquee, reduced-motion'da kapalı); tam metin detay ekranında.
- **Yazı taşmasın:** buton yazısı kısa fiil (1-2 kelime). Sığmıyorsa sırayla: kısa metin → buton alt satıra iner (`flex-wrap`) → tam genişlik. Kırpma (`text-overflow:ellipsis`) sadece liste başlığı/dosya adı gibi yerlerde, butonda asla. Uzun kelime için `overflow-wrap:anywhere`.
- **Yan yana butonlar:** kapsayıcı `display:flex; flex-wrap:wrap; gap:…` (margin ile aralık yok). Dar ekranda 2'den fazla buton yan yana sığmıyorsa dikey yığ, birincil üstte/tam genişlik.
- **Flex/grid tuzağı:** metin içeren flex çocuğuna `min-width:0` (yoksa taşar); grid'de `minmax(0,1fr)`. Sabit genişlik (`width:320px`) yerine `max-width` + `%`/`fr`.
- **Yüzen/sürüklenebilir düğmeler:** alt şerit ve açık kısayol çubuğunun üstüne inmez (çubuk açılınca otomatik yukarı kayar); menü, sohbet ya da oyun paneli açıkken gizlenir; aynı köşeyi paylaşan iki panelden biri açılınca öteki kapanır; her panelin kendi kapat (X) düğmesi var. Ortalanmış panel `transform` ile değil `margin-inline:auto` ile ortalanır (sheet animasyonu kaydırmasın). Kontrol: 4 boyutta tüm senaryolarda dikdörtgen çakışması sayan betik, sonuç 0.
- **İçerikten genişleyen öğe sayfayı açmaz:** kayan (marquee, `width:max-content`) başlık, uzun URL, geniş tablo kendi kabında kırpılır/kaydırılır; ızgara `minmax(0,1fr)`, kap `overflow-x:hidden`. Testte 363 ve 360 px'te uzun başlıkla bak; masaüstü ya da kısa başlık sorunu yakalamaz.
- **Mutlak konum az:** `position:absolute` yalnız rozet/ikon gibi küçük süslerde; düzen flex/grid ile. Sabit (fixed/sticky) çubuklar içeriği örtmesin: altına çubuk yüksekliği + safe-area kadar boşluk.
- **Türkçe uzunluk:** Türkçe metin İngilizceden ~%30 uzun; tasarımı en uzun gerçek metinle dene (örn. "Değişiklikleri kaydet", büyük harfte "İ").
- **Ölçek:** sistem yazı boyutu büyütülünce (iOS Dynamic Type, tarayıcı %200 yakınlaştırma) bozulmasın; yazı kutuları sabit yükseklikte olmasın.
- **Yatay kaydırma yok:** sayfa genişliği ekranı aşmaz (`document.documentElement.scrollWidth <= innerWidth`).

## Gözden kaçanlar (gerçek uygulama denetiminden; ilk sürümde yap)
- **Dar ekran + büyük yazı (360/320 genişlik, yazı 1.3):** uzun kelime ortasından bölünmesin: kutuya sığmayan en uzun kelimede yazı küçülür (en az %70), yine sığmazsa "…". Sekme etiketleri eşit genişlik + küçülme + aralarında boşluk ("KütüphaneKelimeler" bitişmesin). Açılır menü yazısı da önce küçülür.
- **Yan yana iki düğme:** yarım genişliğe sığmıyorsa alt alta tam genişlik, birincil üstte (ölçerek karar ver, sabit eşik değil). Düğme yazısı asla "…" ile kesilmez.
- **Ayraçlı meta satırı** ("3 dk · 2022 · kaynak · yapımcı"): alt satıra geçince satır noktayla başlamaz; nokta yalnız aynı satırdaki iki parça arasında.
- **Saydam alt çubuk:** üstte kısa söndürme bandı, etiketlerin arkası opak (alttan geçen kart yazısı etiketle çakışmasın). Liste sonu bu bandın da üstünde biter; en sona kaydırınca son satır soluk kalmaz.
- **Seçili = dolu ikon:** çizgi ikonu düz doldurunca iç çizgisi olanlar (pusula, ev, dişli) lekeye döner. Yolları birleştirip çift-tek (evenodd) dolgu kullan ya da dolu ikon setini al; seçili hâli ekran görüntüsünde gör.
- **Görsel üstündeki ikonlar** (detay kapağındaki geri/paylaş/sil): açık renkli görselde kaybolur; üstte koyu geçiş şeridi.
- **Boş/başlangıç durumları:** henüz bir şey yüklenmemiş gömülü tarayıcı/oynatıcı siyah boşluk bırakmasın (Android'de boş WebView çevresini de siyaha boyayabilir); yerine logo + tek cümle yönerge.
- **Hiçbir şey yapmayan düğme olmaz:** iş yokken pasif görünüm (soluk çerçeve/yazı, tıklanmaz) ya da hiç gösterme.
- **Silme:** liste öğesi silinince birkaç saniye "Silindi · Geri al" çubuğu (yerine geri koy). Toast değil, kendi bileşenin (ekran okuyucu için canlı bölge).
- **Ana eylem başparmak bölgesinde:** kart sorup cevap alan ekranlarda (tekrar, quiz) kart ortada, cevap düğmeleri altta.
- **Boş ad gösterme:** veriden gelen etiket boş/belirsizse ("und" dil kodu, adsız ses parçası) numaralı yedek ad ("Ses 1").
- **Kod taraması (ekran görüntüsünden önce, 1 dk):** bileşenlerde sabit renk/ölçü (`Color(0x`, `12.dp` tema dışı), koda gömülü metin, eksik çeviri anahtarı (dil dosyalarını karşılaştır) — hepsi grep ile.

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

### Tablet / iPad (telefon uygulamasında da baştan düşün)
- Telefon düzeni ortada dar sütun gibi kalmaz: ≥600dp yan gezinme şeridi (rail), ≥840dp iki bölme (liste + ayrıntı). Kırılma noktaları tek dosyada; pencere yüksekliği <480dp ise (yatay telefon) tablet düzeni yok.
- Okuma/form sütunu en çok ~640dp, ortalı; ızgara sabit sütun değil uyarlanır (en küçük kart genişliğiyle).
- iPad Split View / Slide Over: 320-678dp genişlikte de düzgün (telefon düzenine iner). Yatay ve dikey.
- Harici klavye/trackpad: kısayollar (oynatıcıda Space, ←/→, Esc), imleçle üstüne gelince vurgu.
- Kısa ekran (yükseklik ≤520, yatay telefon): tablet düzeni yok; avatar/halka/ipucu gibi süsler küçülür ya da gizlenir, içerik kaydırılabilir, birincil kontroller hep görünür.
- Dar ama geniş-yüksek kapta (liste kolonu <380): başlık/düğme için container query ("Davet" yalnız ikon, başlık küçülür).
- Video/oynatıcı: dikey ekranda altyazı/kontroller videonun hemen altında, ekranın dibinde değil; büyük ekranda altyazı yazısı video boyuyla büyür; yan panel açıkken içerik panelin solunda kalır.
- Ölçüler ve test yöntemi: mobil-paketle → "Tablet / iPad".

### Uygulama hissi (web kabuğu: Capacitor, PWA)
- "Web sayfası gibi" iz yok: dokunma vurgusu, kaydırma çubuğu, sayfa esnemesi, arayüz yazısında seçme/uzun basma menüsü, çift dokunma yakınlaştırma kapalı (içerik metni seçilebilir kalır).
- Durum çubuğu ve alt hareket çubuğunun arkası tema renginde, simgeleri temaya göre açık/koyu; içerik çentiğe/çubuklara girmez.
- Açılış ekranı ve WebView arka planı tema renginde (beyaz flaş yok). Klavye açılınca yazma alanı görünür, alt menü gizlenir.
- iOS'ta geri tuşu ve Toast yok: her alt ekranda görünür geri/kapat; bildirim/geri al için kendi çubuğun.
- Profil/ayarlar alt sekme çubuğunda (başparmak), üst köşede değil.
- Web'de "uygulamayı yükle" kartı birincil düğmeyi örtmez.
- Uygulamaya çevirme ayrıntıları: mobil-paketle.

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
