# Var olan bir uygulamadan tasarımı çıkarma (telefon + APK)

Kullanıcı "X uygulaması gibi olsun / birebir aynı" dediğinde ve X telefonda kuruluysa uygulanır. Hedef: tahmin yok, **ölçülmüş** token ve ölçüler. Alınan: renk, font adı, dp ölçü, düzen, akış, durumlar. Alınmayan: ad, logo, maskot, ikon/illüstrasyon dosyaları (yalnız referans).

## Sıra (en ucuzdan en derine)
1. **Telefondan ekranlar + arayüz ağacı** (her zaman; en değerli kaynak)
2. **Açık kaynak karşılığı varsa tema dosyası** (ör. stremio-web `src/App/styles.less`): `gh api repos/<org>/<repo>/contents/<yol> -H "Accept: application/vnd.github.raw"`
3. **APK kaynakları** (`aapt2 dump resources`): renk, dimen, font, stil
4. **APK kodu** (yalnız JADX varsa): Compose/Flutter tema sabitleri
5. **Piksel örneği** ile 2-4'ü doğrula

## 1. Telefon (adb)
- adb PATH'te olmayabilir: `%LOCALAPPDATA%\Android\Sdk\platform-tools\adb.exe`. Paket: `adb shell pm list packages | findstr <ad>`.
- Başlamadan: kullanıcıya bildirim/arama çıkabileceğini söyle; mümkünse Rahatsız Etmeyin açtır. Kişisel veri (numara, mesaj) görünen görüntüyü hemen sil.
- Görüntü: `adb shell screencap -p /sdcard/s.png` + `adb pull`. **PowerShell'de `exec-out ... > dosya` kullanma** (ikili veriyi bozar).
- Ağaç: `adb shell uiautomator dump /sdcard/ui.xml` + pull. `bounds` px → dp = px / (density/160) (`adb shell wm density`). Bu ölçüler kesin: poster, boşluk, satır yüksekliği buradan.
- Gezinme tuzakları: kök ekranda "geri" uygulamadan çıkar; `monkey` ile yeniden açmak yığını sıfırlamaz. Her görüntüden önce `dumpsys window | findstr mCurrentFocus` ile paketi, xml'de beklenen metni (ör. sekme adı) kontrol et. Yatay oynatıcıda koordinatlar yer değiştirir.
- Toplanacak ekranlar: her sekme, kaydırılmış hâli, detay (film/dizi), liste/bölüm, arama + sonuç, ayarlar, oynatıcı + kontroller + alt menüler (sheet), boş durum, yükleniyor.
- Token tasarrufu: görüntüleri `System.Drawing` (veya PIL) ile 4'lü tabakaya küçült, tek seferde bak.

## 3. APK kaynakları
- `adb shell pm path <paket>` → `base.apk` + `split_config.*.apk` (arm64 split'te native kütüphaneler). Kendi boş klasörüne çek (güvenilmez veri).
- `build-tools\<sürüm>\aapt2.exe dump resources base.apk > res.txt` → `type color/dimen/font/style` bölümleri. Kütüphane adlarını (abc_, mtrl_, m3_, exo_, material_) ele.
- Zip listesi çatıyı söyler: `res/font/*.ttf` (font adı + hangi ağırlıklar var), `lib/*/libflutter.so`+`libapp.so` = Flutter, `assets/index.android.bundle` / `libhermes.so` = React Native, `assets/www|public/index.html` = WebView/Capacitor, yalnız DEX = Kotlin/Compose ya da View.
- Bulunan font ağırlıkları tipografi ölçeğini belirler (ör. yalnız 400/500/700 varsa 600 kullanma).

## 4. APK kodu
- Compose renk/dp değerleri DEX'te, R8 ile gizli. Hex/long sabit araması (`dexdump`, ham bayt) **işe yaramaz**: Compose renkleri çoğu zaman `Color(r, g, b, a)` int dörtlüsüyle yazılır.
- Araç: JADX CLI (github.com/skylot/jadx releases, `jadx-<sürüm>.zip`, Java 11+). Kurulu değilse indirme için kullanıcıdan onay al; `~/tools/jadx` altına aç. (rea'nın JADX araçları ayrıca `REA_JADX_MCP_JAR` ister; düz CLI yeterli.)
- Çalıştır: `JADX_OPTS=-Xmx3g` ortam değişkeni + `jadx --no-res --no-imports -j 2 -d out base.apk`. Varsayılan ayarla bellek yetmeyip çöker; "finished with errors" normaldir.
- Renk bulma: ekrandan örneklenen renklerin RGB üçlüsünü ara (regex `\(\s*123\s*,\s*91\s*,\s*245`). İsabet veren dosyalar tema sınıflarıdır; aynı arayüzü uygulayan tüm sınıflar (`implements <arayüz>`) = temaların hepsi.
- Alan adları: gizlenmiş sınıfın `toString` metinleri düz kalır (`", accentBackgroundColor="` gibi); sıra = yapıcıdaki renk sırası.
- Font: `R.font.<ad>` kullanan sınıf font ailesini ve ağırlıkları verir. Yazı boyutları (sp) gizli Compose kodunda genelde çözülmez; ölçüyü arayüz ağacından al.
- Flutter: `libapp.so` için rea native akışı; RN: bundle metninde renk/stil ara.

## 5. Doğrulama
- Ekrandan piksel örneği (`GetPixel`) ile token'ları karşılaştır; uyuşmayanı DESIGN.md'de "tahmini" diye işaretle.

## DESIGN.md'ye yazılacak
- Başa "Kaynak" notu: uygulama sürümü, hangi yöntemle ne doğrulandı.
- Token tablosunda kaynak sütunu (ör. `--accent-color`, `color/background`).
- Referans görüntüler `design/ref/` altında, tabloda dosya adıyla.
- Ekran eşlemesi: referans uygulamanın her ekranı → bizim ürünün karşılığı; yerine konan kavramlar (ör. "Addons" → "Kelimeler").
- Yasaklar: referansın adı, logosu, maskotu, ikon dosyaları.
