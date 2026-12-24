/* =========================================================
   kit.js — قطع التركيب اللي تنبني منها كل الشاشات
   كل دالة ترجّع نص HTML، والشاشة الواحدة = دالة تجمعها.
   ========================================================= */
(() => {
  const PD = (window.PD = window.PD || {});

  /* أيقونة من icons.js — مثال: ic('house') أو ic('house.fill', 26) */
  const ic = (name, size = 22) =>
    `<svg class="ic" viewBox="0 0 256 256" width="${size}" height="${size}" aria-hidden="true"><path d="${PD.icons[name] || ''}"/></svg>`;

  /* رمز الريال الجديد: يسار الرقم دائماً */
  const RIYAL = '<svg viewBox="46 0 1132 1266" aria-hidden="true"><path d="M750 1119c-20 44-34 92-39 143l425-90c20-45 33-93 38-144l-424 91ZM1136 901c20-44 33-92 38-143l-331 70V693l293-62c20-44 33-93 38-143l-331 70V72c-50 28-95 66-132 111v403l-132 28V6c-51 28-96 66-132 111v525l-296 63c-20 45-34 93-39 144l335-72v171L88 1024c-20 44-33 93-38 143l375-79c31-7 57-25 74-50l69-102c7-10 11-23 11-37V749l132-28v271l425-91Z"/></svg>';
  const sar = (n) => `<span class="sar">${RIYAL}<span>${n}</span></span>`;

  const img = (name, style = '', cls = '') =>
    `<div class="ph ${cls}" style="${style}"><img src="assets/img/${name}.webp" alt="" loading="lazy" decoding="async"></div>`;

  /* شريط الحالة */
  const SIG = '<svg width="19" height="12" viewBox="0 0 19 12"><rect y="8" width="3.2" height="4" rx=".9"/><rect x="5" y="5.4" width="3.2" height="6.6" rx=".9"/><rect x="10" y="2.8" width="3.2" height="9.2" rx=".9"/><rect x="15" width="3.2" height="12" rx=".9"/></svg>';
  const WIFI = '<svg width="17" height="12" viewBox="0 0 17 12"><path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.3A10.9 10.9 0 0 0 8.5.5C5.6.5 3 1.6 1 3.5l1.2 1.3A9.1 9.1 0 0 1 8.5 2.3Zm0 4c1.3 0 2.5.5 3.4 1.3l1.3-1.3a6.8 6.8 0 0 0-9.4 0l1.3 1.3c.9-.8 2.1-1.3 3.4-1.3Zm2 2.9a2.9 2.9 0 0 0-4 0l2 2.2 2-2.2Z"/></svg>';
  const BAT = '<svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".4"/><path d="M25 4.2v4.6c.8-.3 1.5-1.2 1.5-2.3S25.8 4.5 25 4.2Z" opacity=".5"/><rect x="2" y="2" width="20" height="9" rx="2.5"/></svg>';
  const status = () => `<div class="st"><b class="num">9:41</b><i></i><span>${SIG}${WIFI}${BAT}</span></div>`;

  /* شريط العنوان: زر رجوع يمين (RTL) وأيقونة اختيارية يسار */
  const nav = (title = '', { back = 'caret-right', end = '' } = {}) =>
    `<div class="nb"><span>${back ? ic(back, 24) : ''}</span><b>${title}</b><span>${end ? ic(end, 24) : ''}</span></div>`;

  /* شريط التبويب السفلي: [[أيقونة, اسم], ...] والمفعّل بالفهرس */
  const tabs = (items, on = 0) =>
    `<div class="tb">${items.map(([i, t], k) => `<span class="${k === on ? 'on' : ''}">${ic(k === on ? i + '.fill' : i, 25)}${t}</span>`).join('')}</div>`;

  const stars = (n = 5, size = 13) => `<span class="strs">${Array.from({ length: 5 }, (_, k) => ic(k < n ? 'star.fill' : 'star', size)).join('')}</span>`;

  const keyboard = () => {
    const row = (s) => `<div>${[...s].map((c) => `<span>${c}</span>`).join('')}</div>`;
    return `<div class="kb">${row('ضصثقفغعهخحج')}${row('شسيبلاتنمكط')}<div>${[...'ذءؤرىةوزظد'].map((c) => `<span>${c}</span>`).join('')}<span class="a">${ic('backspace', 20)}</span></div><div><span class="a">١٢٣</span><span class="a">${ic('globe', 19)}</span><span class="sp">مسافة</span><span class="a" style="flex:2">التالي</span></div></div>`;
  };

  /* حلقة تقدّم */
  const ring = (pct, size, stroke, color, track, inner = '') => {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return `<div style="position:relative;width:${size}px;height:${size}px;flex:none"><svg width="${size}" height="${size}" style="transform:rotate(-90deg);display:block"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${track}" stroke-width="${stroke}"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${(c * pct) / 100} ${c}"/></svg><div style="position:absolute;inset:0;display:grid;place-content:center;text-align:center">${inner}</div></div>`;
  };

  /* الجوال كامل. app = كلاس ألوان التطبيق من apps.css
     over = المحتوى يبدأ من تحت شريط الحالة، lite = شريط الحالة أبيض فوق صورة غامقة */
  const phone = (inner, { app = '', label = 'شاشة تطبيق', over = false, lite = false } = {}) =>
    `<div class="dv" role="img" aria-label="${label}"><div class="dv-f"><div class="scr ${app}${over ? ' over' : ''}${lite ? ' lite' : ''}">${status()}${inner}<i class="hm"></i></div></div></div>`;

  /* داخل النص العربي تنقلب % والإشارة للجهة الثانية من الرقم. علامة LRM قبله (ما تنشاف) تثبّتها: 45% و+14% */
  PD.ltr = (s) => s.replace(/[±+−]\d[\d.,]*%?|\d[\d.,]*%/g, '\u200e$&');

  PD.kit = { ic, sar, img, nav, tabs, stars, keyboard, ring, phone };
  PD.screens = {}; // { 'goal': [قبل, بعد], ... } تتعبّى من js/screens
})();
