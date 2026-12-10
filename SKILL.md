---
name: tasarim
description: Genel tasarım yönergesi. HER uygulama/site/ekran işinde (web, telefon veya ikisi) arayüz kodu yazmadan ÖNCE oku. Yeni proje, yeni ekran, yeniden tasarım, "güzel görünsün", "tasarım sığ kaldı", "AI yapmış gibi", "eksik var mı denetle", "tablette/iPad'de düzen bozuk", "sığmıyor/taşıyor/üst üste biniyor" denince kullan. Referans toplama (ücretsiz Mobbin + Lazyweb + alternatifler), DESIGN.md kurma, platform kuralları, eleştir-düzelt döngüsünü yönetir; impeccable ve design-taste-frontend skill'lerini doğru yerde çağırır.
---

# Tasarım yönergesi

Sık görülen dert: tasarımlar sığ, jenerik, "AI yaptı" gibi kalıyor. Hedef: her projede **özgün kimliği olan, gerçek ürün kalitesinde** arayüz.
Kural: "güzel yap" ile güzel olmaz. **Referans + yazılı tasarım sistemi + yasak listesi + ekran görüntüsüyle eleştiri** ile olur.

## Tasarım Stüdyosu
Kullanıcı seçimlerini çoğu zaman **Tasarım Stüdyosu**'nda yapıp çıktıyı yapıştırır (kimlik, renk, font, istiyorum/istemiyorum, önizlemede 👍/👎 işaretleri, referanslar).
- Dosya: `~/.claude/skills/tasarim/studio/index.html`
- Mesajda stüdyo çıktısı (DESIGN.md) varsa: 0. ve 3. adımı ATLA, onu proje köküne kaydet, "Önizleme geri bildirimi" maddelerini kesin kural say.
- Kimlik net değilse ve kullanıcı soru-cevapla uğraşmak istemiyorsa stüdyoyu öner.
- 12 kimlik yönü stüdyoda tanımlı: Kaset Stüdyo, Gece Radyosu, İsviçre Izgara, Kâğıt Defter, Yumuşak Mercan, Brütalist, Sakin Doğa, Lüks Minimal, Canlı Oyunsu, Teknik Konsol, Kurumsal Güven, Dergi/Editoryal. 0. adımda yön önerirken bunlardan ürüne uyan 3'ünü ver (veya yenisini türet).

## 0. Önce netleştir (tek soru turu, eksik olanları sor)
- **Platform:** sadece web / sadece telefon / ikisi. Söylenmediyse sor.
- **Ürün ne, kim kullanacak, ana iş akışı ne** (1 cümle).
- **Kimlik/his:** kullanıcı vermediyse 3 farklı yön öner (ad + 1 cümle + renk/tipo özeti), seçtir.
- Projede `DESIGN.md` varsa: oku, ona uy, bu adımları atla (sadece 4-5).

## 1. Teknik temel (kullanıcı başka demediyse)
| Platform | Yığın |
|---|---|
| Sadece web | Next.js veya Vite + React, Tailwind, shadcn/ui (+ Radix) |
| Sadece telefon | Expo (React Native) + Expo Router, `@expo/ui` (SwiftUI/Compose) veya React Native Reusables |
| İkisi | **Expo + Expo Router + web** tek kod tabanı. Platforma özel farklar `Platform.select` / `.web.tsx` ile |
Ayrıntılı kurallar: `references/kurallar.md` → "Platform".

## 2. Referans topla (ATLAMA — en büyük fark buradan gelir)
**Ücretsiz yol esastır.** Ücretli plan, kart veya deneme sürümü önerme/başlatma. Hedef: 2-3 kaynaktan toplam 6-10 iyi ekran.
Sırayla dene (bir kaynak tıkanınca/limite takılınca bekleme, sonrakine geç):
1. **Lazyweb MCP** (ücretsiz; `ToolSearch "lazyweb"` → `lazyweb_search` varsa): en az 2 arama yap — biri yapı ("onboarding checklist", "pricing three tiers"), biri his ("warm editorial music app"). Kurulu değilse kurulumu kullanıcıya öner (`references/kaynaklar.md`), beklemeden 2. adıma geç.
2. **Mobbin ücretsiz katmanı, tarayıcıdan**: yerleşik tarayıcıda (`mcp__Claude_Browser__*`; yoksa Claude in Chrome) https://mobbin.com aç. Platformu seç (iOS / Android / Web), ürün türünü ara, açılabilen uygulama/ekranları gez, işe yarayanların ekran görüntüsünü al. Ücretsiz katman sınırlı (son eklenen birkaç uygulama, kısıtlı arama ve akış): kilitli içerikte ısrar etme. Giriş istenirse kullanıcıdan pane'de **ücretsiz hesapla** giriş yapmasını iste; şifreyi sen girme. `mcp__mobbin__*` araçları zaten bağlıysa (kullanıcı ücretli plan almış) onları kullan, yoksa önerme.
3. **Ücretsiz alternatifler, tarayıcıdan** (`references/kaynaklar.md` → "Ücretsiz referans"): mobil için Refero, ScreensDesign, Screenlane, Collect UI; web için Land-book, Lapa Ninja, Godly, SaaS Pages, Saaspo, Nicely Done. En az birini mutlaka dene.
Pratik: sayfayı `get_page_text`/`read_page` ile oku, yalnız görsel kanıt gereken ekranlarda screenshot al; her kaynağa en çok ~5 dk.

**Birebir referans uygulama varsa** ("X gibi olsun", "X ile aynı"): galerileri atla, `references/uygulamadan-cikarma.md`'yi uygula. Telefon bağlıysa adb ile ekran + arayüz ağacı (kesin dp ölçüleri), açık kaynak karşılığının tema dosyası, APK decode (aapt2 kaynakları, font dosyaları, çatı tespiti; JADX varsa kod), piksel örneğiyle doğrulama. Kullanıcı istemese de bu yolu kullan: tahmin değil ölçü verir. Bu durumda renk/düzen alınır; ad, logo, maskot, ikon dosyası alınmaz.

Her referans için 1 satır not çıkar: **ne alınacak** (hiyerarşi, boşluk ritmi, akış adımı, etkileşim) ve **ne alınmayacak** (renk, logo, marka öğesi). Kopyalama yok, ilke çıkar.
Kullanıcı kendi görsel yapıştırdıysa o en yüksek öncelikli referans.

## 3. DESIGN.md yaz (kod yok, onay al)
`templates/DESIGN.md` şablonunu proje köküne kopyala, doldur. İlham için getdesign.md (VoltAgent/awesome-design-md) dosyalarından kimliğe en yakını oku; mobil için awesome-ios-design-md.
Zorunlu bölümler: kimlik cümlesi, renk token'ları (açık+koyu), tipografi ölçeği, boşluk ölçeği, köşe/gölge, hareket, bileşen kuralları, platform farkları, yasaklar, referans notları.
Kullanıcıya kısaca göster (renk paleti + tipo + 1 örnek ekran tarifi), **onay almadan ekran koduna geçme.**

## 3b. Token'ları koda dök (ekranlardan önce, tek kaynak)
- Web: CSS değişkenleri (`:root` + `[data-theme=dark]` / `light-dark()`), Tailwind kullanılıyorsa `theme.extend` bunlara bağlanır.
- Expo/RN: `theme/tokens.ts` (renk açık/koyu, boşluk, radius, tipografi) + `useColorScheme` ile tema; bileşenler sadece buradan okur.
- Fontlar: web'de `next/font` veya Google Fonts; Expo'da `expo-font` / `@expo-google-fonts/*`. Font yüklenene kadar splash/yer tutucu, metin zıplamasın.
- Koddaki her renk/boşluk/radius token'dan gelir. Sabit hex veya rastgele px görürsen düzelt.

## 4. Ekranları tek tek yap
- Ekran listesi çıkar, kritik akıştan başla (ürünün ana işi). Hepsini tek seferde yapma.
- Görseller: gri kutu bırakma. Ürüne uygun gerçek görsel (Unsplash/Pexels lisanslı fotoğraf, ya da kimliğe uygun soyut kapak/illüstrasyon üret: SVG/CSS) kullan; ikonlar tek set (lucide / phosphor / SF Symbols), karışık set yok.
- Metinler ürünün dilinde ve gerçekçi. Türkçe arayüzde: `lang="tr"` (büyük harf dönüşümü i→İ doğru olsun), font Türkçe karakterleri (ğ ş ı İ ç ö ü) desteklemeli, uzun Türkçe kelimelere göre buton/sekme genişliği test edilmeli.
- Her ekranda tüm durumlar: dolu, boş, yükleniyor (iskelet), hata, uzun içerik, çok kısa içerik.
- Web/landing işi → `design-taste-frontend` skill'i; uygulama ekranları/ürün arayüzü → `impeccable` skill'i. İkisi de DESIGN.md'ye uyar, çelişirse DESIGN.md kazanır.
- Bu skill'ler kurulu değilse: `references/kurallar.md` tek başına yeter, aynı akışla devam et.

## 5. Gör, eleştir, düzelt (her ekranda)
- Ekran görüntüsü al: telefon 390×844 (ve 360 genişlik dar test), web 1440 ve 768. Platform neyse onlar.
- Expo projesinde: `npx expo start --web` ile web çıktısını 390×844'te görüntüle. Yerel bileşenler (`@expo/ui`, SwiftUI/Compose) web'de farklı görünür; onları ayrıca emülatör/cihazda kullanıcıya kontrol ettir, "web'de böyle göründü" diye not düş.
- **Düzen kontrolü (her boyutta, görüntüden önce):** `references/duzen-kontrol.js`'i sayfada çalıştır (Playwright `page.evaluate` / yerleşik tarayıcı `javascript_tool`). Taşan yazı, üst üste binen buton, ortalanmamış buton yazısı, yatay kaydırma, küçük dokunma alanı listeler. Liste boşalana kadar düzelt (kurallar: `references/kurallar.md` → "Düzen sağlamlığı"). Uzun Türkçe metin ve 360 genişlikte de çalıştır.
- `impeccable` critique ile eleştir + `references/kurallar.md` → "Kontrol listesi"ni uygula.
- En kötü 3 sorunu düzelt, tekrar görüntü al. Görsel kanıt olmadan "bitti" deme.
- Tarayıcı testinde CLAUDE.md'deki test kurallarına uy (headless shell, tek betik, bitince kapat).
- **Yerel telefon uygulaması (Compose/Kotlin, Swift) ve iPhone/iPad ölçüleri:** test yöntemi (adb screencap, uiautomator dump, görüntüleri birleştirme, gerçek veriyle deneme, emülatörde iPhone/iPad ölçü matrisi) [cihaz-test](https://github.com/kaanvargun/cihaz-test-skill) skill'inde: onu yükle.
- Denetimde `references/kurallar.md` → "Gözden kaçanlar" listesini madde madde kontrol et.
- Tasarruf: ekran görüntülerini tek betikte toplu al, düşük ölçekle bak; aynı ekranı 3 turdan fazla döndürme, kalan sorunları kullanıcıya listele.

## 5b. Alt ajanlara devir
- Arayüz yapan alt ajanın brief'ine bu skill'i tam akışla yaz: kimlik yönü, referans, DESIGN.md (kullanıcıya gösterilmeden ekran kodu YOK), `references/duzen-kontrol.js`, ekran görüntüsüyle eleştir-düzelt; ayrıca CLAUDE.md'deki test kuralları (headless shell, tek betik, bitince kapat). Aksi hâlde alt ajan sığ sonuç verir (bir oyun arayüzünde 30 tur sığ kaldı, tasarım baştan yapıldı).
- Kullanıcı "tasarım konusunda her zaman" derse bu kural o proje için kalıcıdır.

## 6. Bitirirken
- Tüm ekranlarda tutarlılık turu (`impeccable` polish).
- DESIGN.md'yi son hâliyle güncelle (yeni bileşen kuralları eklendiyse).

## Kullanıcıyla konuşma
- Seçenek sunarken görsel tarif ver, jargon değil ("koyu zemin, tek turuncu vurgu, büyük serif başlık").
- Kullanıcı "beğenmedim" derse neyi beğenmediğini 2-3 seçenekle sor (boşluk mu, renk mi, yoğunluk mu).

## Skill'i geliştir (her işte geçerli)
Bu skill'le çalışırken aşağıdakilerden biri olursa işi bitirmeden önce:
- **Yeni kritik bilgi:** uğraşarak bulunan bir çözüm, tuzak ya da yöntem (birkaç deneme gerektirdiyse, bir dahaki sefere zaman kazandıracaksa).
- **Çelişki ya da eskime:** skill'deki bir kural gerçekte yanlış çıktı, araç/sürüm değişti, iki skill birbirini tutmuyor, kullanıcı tersini istedi.
Yap:
1. Kullanıcıya tek cümleyle bildir: ne bulundu, skill'in neresi değişecek.
2. Bu SKILL.md'ye (uzunsa `references/` altına) kısa madde olarak yaz: doğru bölüme, tekrar etmeden; çelişkide eski maddeyi düzelt, yanına iki madde bırakma. Başka bir skill'in konusuysa onu güncelle.
3. Projeye özel ayrıntı (dosya adı, tek seferlik durum) skill'e girmez; genel ders girer.
