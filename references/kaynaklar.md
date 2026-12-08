# Kaynaklar (referans, ilham, araç)

## MCP'ler
- **Lazyweb MCP** (ÜCRETSİZ, 250k+ gerçek uygulama ekranı; ağırlık iOS + pazarlama/landing sayfaları): uç nokta `https://www.lazyweb.com/mcp` (Streamable HTTP, bearer token). Ücretsiz token'ı lazyweb.com'dan al, sonra kullanıcı kendi terminalinde çalıştırır (token diske yazılır, sen otomatik çalıştırma):
  ```
  mkdir -p ~/.lazyweb && printf '%s' "<token>" > ~/.lazyweb/lazyweb_mcp_token
  claude plugin marketplace add https://github.com/aboul3ata/lazyweb-skill
  claude plugin install lazyweb@lazyweb
  ```
  Oturumu yeniden başlat; doğrulama: `ToolSearch "lazyweb"` → `lazyweb_search`, `lazyweb_health` (adlar sürüme göre değişebilir). Ücretsizde raporlar kısmi, arama açık.
- **Mobbin MCP** (resmi, yalnız ÜCRETLİ planla çalışır; ücretsiz katmanda MCP yok): `claude mcp add mobbin --scope user --transport http https://api.mobbin.com/mcp` → `/mcp` → Authenticate. Kullanıcı ücretli plan almadıkça önerme; varsayılan yol tarayıcıdan ücretsiz Mobbin.
- **shadcn MCP** (ücretsiz, web projeleri): proje köküne `.mcp.json` → `{"mcpServers":{"shadcn":{"command":"npx","args":["shadcn@latest","mcp"]}}}`. shadcn uyumlu kayıtlarda bileşen arar/kurar.
- **21st MCP** (eski Magic MCP, 12k+ React bileşeni; kurulum için 21st hesabı/üyelik): `npx @21st-dev/cli@latest init --client claude`. Kullanıcı hesap açmadıysa önerme, sadece bahset.

## Ücretsiz referans (tarayıcıdan aç; giriş/ödeme duvarında ısrar etme, sonrakine geç)
| Site | Ne var | Ücretsizde |
|---|---|---|
| mobbin.com | iOS/Android/Web ekran + akış | Son eklenen birkaç uygulama/site, kısıtlı arama ve akış, 3 koleksiyon |
| refero.design | Web + iOS ekran/akış, AI arama | Sınırlı gezinme |
| screensdesign.com | iOS ekranları + akış videoları | Kısmen açık |
| screenlane.com, collectui.com | Mobil/web ekran ve bileşen örnekleri | Açık |
| land-book.com, lapa.ninja, godly.website | Landing/web sayfaları | Açık |
| saaspages.xyz, saaspo.com, nicelydone.club | SaaS sayfaları, ürün içi ekranlar | Açık / kısmen |
| theuiindex.com, designdetails | Arayüz detayları | Açık |
Not: Ücretsiz limitler değişir; açılmayan siteyi atla, rapora "erişilemedi" yaz.

## Referans siteleri
### Telefon
- mobbin.com (ücretsiz katman, tarayıcıdan), refero.design, screensdesign.com
- uisources.com (akış videoları, çoğu ücretli), pttrns.com (iOS; eski)
- Apple HIG (developer.apple.com/design), Material 3 (m3.material.io) — platform davranış kuralları

### Web
- land-book.com, godly.website, lapa.ninja — landing sayfaları
- awwwards.com, siteinspire.com, httpster.net — özgün siteler
- saaspo.com / refero.design — SaaS arayüzleri
- dribbble.com, behance.net — görsel fikir (gerçekçiliği sınırlı, dikkatli kullan)

### Bileşen ve efekt
- ui.shadcn.com, 21st.dev, magicui.design, ui.aceternity.com, reactbits.dev
- React Native: React Native Reusables, Gluestack UI, `@expo/ui`

### Renk ve yazı tipi
- Renk: realtimecolors.com (paleti gerçek arayüzde dener), coolors.co, oklch.com
- Font: fontshare.com, fonts.google.com, typescale.com (ölçek)
- İkon: lucide.dev, phosphoricons.com, SF Symbols (iOS)

## Repolar (DESIGN.md örnekleri)
- github.com/VoltAgent/awesome-design-md — getdesign.md; Stripe/Linear/Vercel vb. tarz dosyaları. Dosyayı repodan/siteden kopyala (getdesign CLI de var; kullanmadan önce README'deki güncel komuta bak). Marka tarzını ilham olarak kullan, logo/marka öğesi kopyalama.
- github.com/meliwat/awesome-ios-design-md — mobil (SF Pro, bileşen ölçüleri, haptik)
- github.com/google-labs-code/design.md — DESIGN.md format tanımı
- github.com/VoltAgent/awesome-claude-design — tasarım sistemi ilhamları
- github.com/alexpate/awesome-design-systems — gerçek şirket tasarım sistemleri

## Skill'ler (kurulu)
- `impeccable` — ürün arayüzü: critique, polish, audit, harden, animate.
- `design-taste-frontend` — web/landing/şirket sitesi, son kontrol kapısı.
