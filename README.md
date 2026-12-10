# tasarim — Claude Code tasarım skill'i

Claude'a (Opus) yaptırdığın web ve telefon uygulamalarının "AI yapmış gibi" jenerik görünmesini engelleyen tasarım yönergesi. Bir de **Tasarım Stüdyosu** var: kimlik seç, canlı önizlemede gör, beğendiğini/beğenmediğini işaretle, Claude'a hazır `DESIGN.md` al.

## Ne yapar
- Her arayüz işinde sırayla: kimlik yönü seçtirir → Mobbin'den referans toplar → `DESIGN.md` yazar ve onay alır → ekranları tek tek yapar → ekran görüntüsü alıp eleştirir, düzeltir.
- AI slop yasak listesi (mor gradyan, glassmorphism, emoji ikon, Inter/Roboto, her şeyi ortalamak…).
- Telefon (iOS/Android), web ve ikisi birden (Expo + web) için platform kuralları.
- Her ekran için kontrol listesi, referans siteleri, MCP'ler, `DESIGN.md` şablonu.
- "Gözden kaçanlar" listesi: dar ekran + büyük yazıda bölünen kelime/kesilen düğme, noktayla başlayan meta satırı, saydam alt çubuk, lekeye dönen dolu ikon, siyah boş durum, geri alınamayan silme…; yerel uygulama (adb) ve iPhone/iPad ölçü matrisiyle test.

## Kurulum
```bash
git clone https://github.com/kaanvargun/tasarim-skill ~/.claude/skills/tasarim
```
Windows (PowerShell):
```powershell
git clone https://github.com/kaanvargun/tasarim-skill "$env:USERPROFILE\.claude\skills\tasarim"
```
Claude Code'u yeniden başlat.

İstersen her arayüz işinde otomatik devreye girsin diye `~/.claude/CLAUDE.md` dosyasına ekle:
```
- tasarim (skill): web/telefon uygulaması, site, ekran, arayüz işinde UI kodu yazmadan ÖNCE yükle.
```

## Kullanım
```
/tasarim Kendi sesimle şarkı üreten uygulama, telefon + web. His: gece, samimi. Mor kullanma.
```
Claude 3 kimlik yönü önerir, sen seçersin, gerisini yürütür.

### Tasarım Stüdyosu
`studio/index.html` dosyasını tarayıcıda aç:
1. Proje: ad, açıklama, platform, ürün türü
2. Kimlik: 12 hazır yön (Kaset Stüdyo, Gece Radyosu, Brütalist, Lüks Minimal…)
3. İnce ayar: renk, font, köşe, yoğunluk, gölge, hareket, gezinme
4. İstiyorum / istemiyorum + önizlemede parçaya tıklayıp 👍/👎
5. Referanslar
6. **Hepsini kopyala** → Claude'a yapıştır

## İsteğe bağlı
- **Mobbin MCP** (ücretli Mobbin üyeliği gerekir):
  `claude mcp add mobbin --scope user --transport http https://api.mobbin.com/mcp` → Claude Code'da `/mcp` → mobbin → Authenticate.
- Şu skill'ler kuruluysa onları da kullanır, değilse yine çalışır:
  [impeccable](https://github.com/pbakaus/impeccable) · [taste-skill](https://github.com/Leonxlnx/taste-skill)

Kardeş skill'ler: [mobil-paketle-skill](https://github.com/kaanvargun/mobil-paketle-skill) (web → Android/iOS, Capacitor), [yerel-uygulama-skill](https://github.com/kaanvargun/yerel-uygulama-skill) (Kotlin/Compose, iOS'a taşıma, SwiftUI), [cihaz-test-skill](https://github.com/kaanvargun/cihaz-test-skill) (telefonda/emülatörde test).

## Dosyalar
```
SKILL.md                  iş akışı
references/kurallar.md    yasaklar, platform kuralları, kontrol listesi
references/kaynaklar.md   referans siteleri, MCP'ler, repolar
references/uygulamadan-cikarma.md  var olan uygulamadan tasarım çıkarma (adb + APK decode)
templates/DESIGN.md       DESIGN.md şablonu
studio/index.html         Tasarım Stüdyosu
```
