# DESIGN.md — <Proje adı>

> Bu dosya projenin görsel kimliğidir. Arayüz koduna dokunan her iş önce bunu okur. Burada olmayan değer kullanılmaz; gerekiyorsa önce buraya eklenir.

## Kimlik
- **Ürün:** <1 cümle: ne yapar, kimin için>
- **Platform:** <web | telefon | ikisi (Expo + web)>
- **His (3 kelime):** <ör. sıcak, analog, samimi>
- **Kimlik fikri:** <1 cümle; her karar buna hizmet eder>
- **Kaçınılacak his:** <ör. kurumsal, soğuk, "AI startup">

## Renk (açık / koyu)
| Token | Açık | Koyu | Kullanım |
|---|---|---|---|
| bg | | | zemin |
| surface | | | kart |
| surface-raised | | | açılır panel, sheet |
| text | | | ana metin |
| text-muted | | | ikincil metin (kontrast ≥4.5:1) |
| border | | | ayraç |
| accent | | | birincil eylem — az kullan |
| accent-fg | | | accent üstü metin |
| success / warning / danger | | | durumlar |

## Tipografi
- Başlık fontu: <ad> — neden: <>
- Gövde fontu: <ad>
- Ölçek: display <>, h1 <>, h2 <>, body <>, small <>, caption <> (boyut / satır yüksekliği / ağırlık)

## Boşluk, köşe, gölge
- Boşluk ölçeği: 4, 8, 12, 16, 24, 32, 48, 64
- Ekran kenar boşluğu: telefon <16/20>, web <24/48>
- Radius: sm <>, md <>, lg <>, full
- Gölge/derinlik: <kural; koyu temada yüzey kademesi>

## Hareket
- Süreler: hızlı 150ms, normal 250ms, yavaş 400ms; easing: <ease-out / spring ayarı>
- Ne zaman: <durum değişimi, gezinme geçişi>. `prefers-reduced-motion`'da süs animasyonu kapanır.

## Bileşen kuralları
- Buton: <birincil/ikincil/metin; yükseklik; ne zaman hangisi>
- Kart/liste satırı: <>
- Form alanı: <etiket konumu, hata gösterimi>
- Gezinme: <telefon: alt sekmeler …; web: …>
- Boş / yükleniyor / hata durumu: <stil>
- <Ürüne özel bileşenler: ör. oynatıcı, grafik, sohbet balonu>

## Görseller ve ikonlar
- İkon seti: <lucide | phosphor | SF Symbols> — tek set, çizgi kalınlığı <1.5/2>
- Görsel dili: <gerçek fotoğraf | illüstrasyon | soyut kapak> — kaynak: <>
- Yer tutucu gri kutu yok.

## Dil
- Arayüz dili: <Türkçe>; `lang` ayarlı, fontlar bu dilin karakterlerini destekliyor.
- Ses tonu: <samimi "sen" | resmi "siz">; buton metinleri fiil ile (Kaydet, Dinle).

## Platform farkları
- Telefon: <>
- Web: <>

## Yasaklar (bu projeye özel + genel)
- Mor gradyan, Inter/Roboto, glassmorphism kartlar, emoji ikon, her şeyi ortalamak
- <projeye özel>

## Referanslar
| Kaynak (uygulama/ekran) | Alınan ilke | Alınmayan |
|---|---|---|
| | | |
