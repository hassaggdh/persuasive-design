/* المصادر: الدراسات + رخص الصور + الإعدادات */
(() => {
  const PD = window.PD;
  PD.views = PD.views || {};
  const link = (t, u) => `<a class="ref" href="${u}" target="_blank" rel="noopener" lang="en">${t}</a>`;
  PD.views.about = {
    title: () => 'المصادر',
    html: () => `<div class="wrap"><div class="ab" style="padding-block:clamp(28px,4vw,56px) var(--sec)">
      <h1>المصادر</h1><p class="lead">كل رقم في الدروس من دراسة أو جهة نشرته. إذا كانت النتيجة محل خلاف، كتبنا هذا تحت الرسم.</p>
      <h2>الدراسات</h2><ul>${PD.lessons.map((l) => `<li><b>${l.ar}:</b> ${l.src.map(([t, u]) => link(t, u)).join('، ')}</li>`).join('')}</ul>
      <h2>الشاشات والصور</h2>
      <p>كل التطبيقات والأسماء والأسعار في الشاشات خيالية ومصنوعة للشرح. أسماء التطبيقات الحقيقية مذكورة نصاً كأمثلة فقط.</p>
      <ul style="margin-top:var(--s4)">
        <li>صور الأكل: Unsplash عبر ${link('Jetsnack', 'https://github.com/android/compose-samples')}، و${link('Material UI', 'https://github.com/mui/material-ui')}، و${link('Wagtail Bakery Demo', 'https://github.com/wagtail/bakerydemo')}.</li>
        <li>صور البيوت: Unsplash عبر ${link('Angular', 'https://github.com/angular/angular')}. وصور الأماكن والناس: ${link('Tabler', 'https://github.com/tabler/tabler')}.</li>
        <li>صور المنتجات: ${link('.NET eShop', 'https://github.com/dotnet/eShop')} و${link('Online Boutique', 'https://github.com/GoogleCloudPlatform/microservices-demo')}.</li>
        <li>الحذاء القابل للتلوين: نموذج ثلاثي الأبعاد من Shopify، برخصة ${link('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/')}، عبر ${link('Khronos glTF Sample Assets', 'https://github.com/KhronosGroup/glTF-Sample-Assets')}.</li>
        <li>الأيقونات: ${link('Phosphor', 'https://phosphoricons.com')}. الخطوط: Readex Pro وIBM Plex Sans Arabic. رمز الريال: ${link('saudi-riyal-font', 'https://www.npmjs.com/package/@emran-alhaddad/saudi-riyal-font')}.</li>
      </ul>
      <h2>الإعدادات</h2>
      <button class="tg-row row" role="switch" id="still" aria-checked="false" style="border-bottom:1px solid var(--line)"><span>تقليل الحركة</span><span class="k"></span></button>
      <button class="tg-row row" id="wipe" style="border-top:0">مسح تقدمي في الدروس والنشاطات</button>
      <p class="sm" style="margin-top:var(--s4)">الموقع ما يجمع أي بيانات. تقدمك وإعداداتك محفوظة في متصفحك فقط.</p>
    </div></div>`,
    mount(_, el) {
      const s = PD.$('#still', el), w = PD.$('#wipe', el);
      s.setAttribute('aria-checked', document.documentElement.classList.contains('still'));
      s.onclick = () => { const on = s.getAttribute('aria-checked') !== 'true'; s.setAttribute('aria-checked', on); PD.setStill(on); };
      let armed = false;
      w.onclick = () => {
        if (!armed) { armed = true; w.textContent = 'اضغط مرة ثانية للتأكيد. ما فيه تراجع.'; w.style.color = 'var(--bad)'; return; }
        try { Object.keys(localStorage).filter((k) => k.startsWith('pd:') && !/theme|still/.test(k)).forEach((k) => localStorage.removeItem(k)); } catch { /* ما فيه تخزين */ }
        location.hash = '#home'; location.reload();
      };
    },
  };
})();
