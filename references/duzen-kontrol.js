// Düzen kontrolü: taşan yazı, üst üste binen tıklanabilirler, ortalanmamış buton yazısı, yatay kaydırma.
// Kullanım (Playwright): const sorunlar = await page.evaluate(fs.readFileSync('duzen-kontrol.js','utf8'));
// Yerleşik tarayıcıda: dosya içeriğini javascript_tool ile çalıştır. Sonuç: sorun listesi (boşsa temiz).
// İki kez çalıştır: sayfa başında ve en alta kaydırınca (sabit butonların son içeriği örtmesi ancak sonda görülür).
(async () => {
  if (document.fonts) await document.fonts.ready; // yazı tipi yüklenmeden ölçme
  const out = [];
  const vis = el => { const r = el.getBoundingClientRect(); if (!(r.width > 0 && r.height > 0)) return false;
    if (el.checkVisibility) return el.checkVisibility({ opacityProperty: true, visibilityProperty: true }) && !el.closest('[inert],[aria-hidden=true]');
    for (let e = el; e; e = e.parentElement) { const s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; }
    return true; };
  const ad = el => (el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + ' "' + (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 30) + '"');
  // 1) Yatay kaydırma
  if (document.documentElement.scrollWidth > innerWidth + 1)
    out.push(`Yatay kaydırma: sayfa ${document.documentElement.scrollWidth}px, ekran ${innerWidth}px`);
  // 2) Kutusundan taşan yazı (kaydırılabilir alanlar ve bilinçli kırpma hariç)
  for (const el of document.querySelectorAll('body *')) {
    if (!vis(el) || !el.childNodes.length) continue;
    const s = getComputedStyle(el);
    if (/(auto|scroll)/.test(s.overflowX + s.overflowY) || s.textOverflow === 'ellipsis') continue;
    const hasText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
    if (!hasText) continue;
    if (el.scrollWidth > el.clientWidth + 1 || el.scrollHeight > el.clientHeight + 2)
      out.push(`Taşan yazı: ${ad(el)} (${el.scrollWidth}x${el.scrollHeight} > ${el.clientWidth}x${el.clientHeight})`);
  }
  // 3) Üst üste binen tıklanabilirler + ekran dışına çıkanlar
  const sabit = el => { for (let e = el; e && e !== document.body; e = e.parentElement) if (/fixed|sticky/.test(getComputedStyle(e).position)) return true; return false; };
  const sonda = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const tik = [...document.querySelectorAll('button,a[href],input,select,textarea,[role=button],[onclick]')].filter(vis);
  const R = tik.map(e => e.getBoundingClientRect());
  for (let i = 0; i < tik.length; i++) {
    const a = R[i];
    if (a.left < -1 || a.right > innerWidth + 1) out.push(`Ekran dışına taşan: ${ad(tik[i])}`);
    for (let j = i + 1; j < tik.length; j++) {
      if (tik[i].contains(tik[j]) || tik[j].contains(tik[i])) continue;
      // Sabit/yapışkan öğe (FAB, alt çubuk) kaydırırken üste biner; ilk ekranda veya sayfa sonunda örtüyorsa sorun.
      if ((sabit(tik[i]) || sabit(tik[j])) && !(sonda || scrollY < 2)) continue;
      const b = R[j], w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (w > 2 && h > 2) out.push(`Üst üste binen: ${ad(tik[i])} ↔ ${ad(tik[j])} (${Math.round(w)}x${Math.round(h)}px)`);
    }
  }
  // 4) Buton yazısı ortada mı (dikey/yatay sapma > 3px)
  for (const el of document.querySelectorAll('button,[role=button],a.btn,.btn')) {
    if (!vis(el) || !el.innerText.trim()) continue;
    const r = el.getBoundingClientRect(), rg = document.createRange(); rg.selectNodeContents(el);
    const t = rg.getBoundingClientRect(); if (!t.width) continue;
    const dy = Math.abs((t.top + t.bottom) / 2 - (r.top + r.bottom) / 2);
    const dx = getComputedStyle(el).textAlign.match(/left|start/) ? 0 : Math.abs((t.left + t.right) / 2 - (r.left + r.right) / 2);
    if (dy > 3 || dx > 3) out.push(`Ortalanmamış buton yazısı: ${ad(el)} (dx ${Math.round(dx)}, dy ${Math.round(dy)})`);
  }
  // 5) Küçük dokunma alanı (telefon genişliğinde)
  if (innerWidth < 768) for (let i = 0; i < tik.length; i++)
    if (R[i].height < 40 || R[i].width < 40) if (!/^(a)$/i.test(tik[i].tagName) || tik[i].closest('nav'))
      out.push(`Küçük dokunma alanı: ${ad(tik[i])} (${Math.round(R[i].width)}x${Math.round(R[i].height)})`);
  return [...new Set(out)].slice(0, 60);
})();
