# Kaynaklar (referans, ilham, araç)

## MCP'ler
- **Mobbin MCP** (resmi, ücretli Mobbin planı gerekir): `https://api.mobbin.com/mcp`. Kurulum: `claude mcp add mobbin --scope user --transport http https://api.mobbin.com/mcp` → Claude Code'da `/mcp` → mobbin → Authenticate. 600k+ ekran, akışlar, kaydedilen koleksiyonlar. Plan yoksa: tarayıcıda mobbin.com (ücretsiz katman sınırlı).
- **shadcn MCP** (ücretsiz, web projeleri): proje köküne `.mcp.json` → `{"mcpServers":{"shadcn":{"command":"npx","args":["shadcn@latest","mcp"]}}}`. shadcn uyumlu kayıtlarda bileşen arar/kurar.
- **21st MCP** (eski Magic MCP, 12k+ React bileşeni; kurulum için 21st hesabı/üyelik): `npx @21st-dev/cli@latest init --client claude`. Kullanıcı hesap açmadıysa önerme, sadece bahset.

## Referans siteleri
### Telefon
- mobbin.com — gerçek uygulama ekranları + akışlar (1. tercih)
- refero.design — AI aramalı, tam akışlar (web + mobil)
- screensdesign.com, uisources.com (akış videoları), pttrns.com (iOS; eski, güncel olmayabilir)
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
