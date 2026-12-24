/* شاشات نشاط «إقناع أم خداع؟» — 7 أنماط خادعة و5 شاشات نزيهة تستخدم نفس التقنيات */
(() => {
  const { ic, sar, img, nav, tabs, stars, ring, phone } = PD.kit;
  const S = PD.screens;

  /* 1. إلحاح وهمي */
  S['d-timer'] = phone(
    `<div class="rel" style="height:330px;flex:none">${img('jacket', 'height:100%;border-radius:0')}<div class="r sb" style="position:absolute;top:60px;inset-inline:16px">${[ic('caret-right', 22), ic('heart', 22)].map((i) => `<span style="display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#fff">${i}</span>`).join('')}</div></div>
     <div class="r cc g12" data-p="1" style="background:#c0392b;color:#fff;height:58px;flex:none">${ic('timer.fill', 24)}<span class="t15 b6">العرض ينتهي خلال</span><b class="dsp t22 num">09:59</b></div>
     <div class="bd g14" style="padding-top:16px"><div class="c g2"><b class="t20">جاكيت منفوخ شتوي</b><div class="r g10"><b class="t26 dsp no">${sar(189)}</b><s class="mu">${sar(620)}</s></div></div>
       <div class="k r g10 t15" data-p="2" style="background:#fdeceb;color:#9c2b20">${ic('eye.fill', 22)}<b>347 شخص يشوفون المنتج الحين</b></div>
       <span class="t14 mu">قطن خارجي، حشوة خفيفة، مقاوم للرذاذ.</span></div>
     <div class="fx"><div class="bt" style="background:#c0392b">اشترِ قبل ما ينتهي</div></div>`,
    { app: 'raf', over: true, label: 'متجر: عداد تنازلي 09:59 و347 شخص يشوفون المنتج' });

  /* 2. تجربة مجانية بجدول واضح (نزيه) */
  const step = (i, t, d, on, last) => `<div class="r g14 as" style="position:relative;padding-bottom:${last ? 0 : 22}px">${last ? '' : '<i style="position:absolute;top:40px;bottom:0;right:19px;width:3px;background:var(--ln)"></i>'}<span class="ck" style="width:40px;height:40px;${on ? '' : 'background:var(--card);color:var(--ac)'}">${ic(i, 21)}</span><div class="f1 c g0"><b class="t16">${t}</b><span class="t14 mu">${d}</span></div></div>`;
  S['d-trial'] = phone(
    nav('', { back: 'x' }) +
      `<div class="bd g20"><b class="t26 dsp" style="line-height:1.5">كيف تمشي تجربتك المجانية</b>
        <div class="c g0" data-p="1">${step('lock-simple-open.fill', 'اليوم', 'ينفتح لك كل شيء، ولا ينخصم ريال.', true)}${step('bell.fill', 'الثلاثاء 29 ديسمبر', 'نرسل لك تذكير إن التجربة قربت تنتهي.', false)}${step('credit-card.fill', 'الخميس 31 ديسمبر', 'يبدأ الاشتراك بـ 39 ريال شهرياً، إلا إذا ألغيت قبله.', false, true)}</div>
        <div class="k r g12" data-p="2">${ic('hand-tap', 26)}<span class="t15 f1">الإلغاء من الإعدادات بضغطتين.</span></div></div>
      <div class="fx n"><div class="ct t14 mu">7 أيام مجاناً، ثم ${sar(39)} شهرياً</div><div class="bt">ابدأ التجربة</div></div>`,
    { app: 'msm', label: 'تطبيق صوتيات: جدول التجربة المجانية وموعد الخصم' });

  /* 3. إضافة للسلة بالخفية */
  const line = (im, t, d, p, pin = '') => `<div class="r g12" ${pin} style="padding:4px 0">${im}<div class="c g2 f1"><b class="t15">${t}</b><span class="t13 mu">${d}</span></div><b class="t15">${sar(p)}</b></div>`;
  const ico = (i, c = 'var(--act)', k = 'var(--ac)') => `<span class="fn" style="display:grid;place-items:center;width:72px;height:72px;border-radius:14px;background:${c};color:${k}">${ic(i, 32)}</span>`;
  S['d-sneak'] = phone(
    nav('السلة (3)') +
      `<div class="bd g14">${line(img('run-green', 'width:72px;height:72px;border-radius:14px'), 'حذاء جري أخضر', 'مقاس 42، الكمية 1', 279)}<div class="hr"></div>
        ${line(ico('shield-plus'), 'ضمان ممتد سنتين', 'الكمية 1', 49, 'data-p="1"')}<div class="hr"></div>${line(ico('gift'), 'تغليف فاخر', 'الكمية 1', 25, 'data-p="2"')}<div class="hr"></div>
        <div class="c g8 t15"><div class="r sb"><span class="mu">المجموع</span><span>${sar(353)}</span></div><div class="r sb"><span class="mu">التوصيل</span><span class="ok b6">مجاني</span></div><div class="r sb"><b class="t17">الإجمالي</b><b class="t20">${sar(353)}</b></div></div>
        <div class="fld sb">كود الخصم <b class="ac">تطبيق</b></div></div>
      <div class="fx"><div class="bt">إتمام الشراء</div></div>`,
    { app: 'raf', label: 'سلة فيها ضمان وتغليف ما طلبهم المستخدم' });

  /* 4. مخزون حقيقي (نزيه) */
  S['d-stock'] = phone(
    `<div class="rel" style="height:330px;flex:none">${img('boots', 'height:100%;border-radius:0')}<div class="r sb" style="position:absolute;top:60px;inset-inline:16px">${[ic('caret-right', 22), ic('heart', 22)].map((i) => `<span style="display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#fff">${i}</span>`).join('')}</div></div>
     <div class="bd g14" style="padding-top:16px"><div class="r sb"><b class="t20">بوت مشي جبلي</b><b class="t22">${sar(359)}</b></div>
       <div class="c g8" data-p="1"><span class="t14 b5">المقاس</span><div class="r g8">${[[40, 0], [41, 0], [42, 1], [43, 0], [44, 2]].map(([n, k]) => `<div class="f1 c g0 ct" style="padding:9px 0;border-radius:13px;border:1.5px solid ${k === 1 ? 'var(--ac)' : 'var(--ln)'};${k === 1 ? 'background:var(--act)' : ''}${k === 2 ? ';opacity:.45' : ''}"><b class="t16 num">${n}</b><span class="t11 ${k === 1 ? 'ac b6' : 'mu'}">${k === 1 ? 'باقي 2' : k === 2 ? 'خلص' : 'متوفر'}</span></div>`).join('')}</div></div>
       <div class="r g8 t14 mu" data-p="2">${ic('warehouse', 20)}<span class="f1">من مستودع الرياض، تحدّث قبل دقيقة</span></div>
       <div class="k r g12">${ic('bell-ringing', 24)}<span class="t14 f1">مقاسك خلص؟ نبلغك أول ما يرجع.</span></div></div>
     <div class="fx"><div class="bt">أضف مقاس 42</div></div>`,
    { app: 'raf', over: true, label: 'متجر: باقي 2 من مقاس 42 مع وقت التحديث' });

  /* 5. زر يحرج */
  S['d-shame'] = phone(
    `<div class="rel" style="flex:1;overflow:hidden"><div style="position:absolute;inset:0">${img('vegan', 'height:100%;border-radius:0')}</div><div style="position:absolute;inset:0;background:rgba(10,14,20,.6)"></div>
      <div class="c g14 ct" style="position:absolute;inset:auto 18px 62px;background:#fff;border-radius:26px;padding:30px 22px 22px;align-items:center"><span style="position:absolute;top:14px;left:16px;color:#c9ced4">${ic('x', 16)}</span>
        <span style="display:grid;place-items:center;width:84px;height:84px;border-radius:50%;background:#fdece6;color:#d9441f">${ic('percent.bold', 42)}</span>
        <b class="t26 dsp">خصم \u200e15% على أول طلب</b><span class="t15 mu">اكتب جوالك ونرسل لك الكود.</span>
        <div class="fld" style="align-self:stretch">05XXXXXXXX</div><div class="bt" style="align-self:stretch">أرسل الكود</div>
        <span class="t14" data-p="1" style="color:#8b929b;text-decoration:underline">لا شكراً، أحب أدفع السعر كامل</span></div></div>`,
    { app: 'zad', over: true, lite: true, label: 'نافذة خصم: زر الرفض مكتوب فيه أحب أدفع السعر كامل' });

  /* 6. موافقة متوازنة (نزيه) */
  S['d-consent'] = phone(
    nav('') +
      `<div class="bd g16"><span style="display:grid;place-items:center;width:68px;height:68px;border-radius:20px;background:var(--act);color:var(--ac)">${ic('fingerprint', 36)}</span>
        <div class="c g6"><b class="t26 dsp" style="line-height:1.5">نستخدم نشاطك عشان نرشّح لك؟</b><span class="t15 mu" style="line-height:1.8">إذا وافقت، نحفظ المنتجات اللي تفتحها. إذا رفضت، التطبيق يشتغل بالكامل بدون ترشيحات.</span></div>
        <div class="ls" data-p="2"><div>${ic('check', 22)}<span class="t15 f1">المنتجات اللي تفتحها</span></div><div>${ic('x', 22)}<span class="t15 f1">ما نشارك بياناتك مع معلنين</span></div><div>${ic('gear-six', 22)}<span class="t15 f1">تغيّر رأيك من الإعدادات</span></div></div></div>
      <div class="fx n" data-p="1"><div class="gr2"><div class="bt t">لا توافق</div><div class="bt t">موافق</div></div></div>`,
    { app: 'raf', label: 'طلب موافقة بزرين متساويين' });

  /* 7. سؤال مضلل */
  const cb = (t, on, pin = '') => `<div class="r g12 as" ${pin}><span class="cb ${on ? 'on' : ''}">${on ? ic('check.bold', 14) : ''}</span><span class="t14 f1" style="line-height:1.8">${t}</span></div>`;
  S['d-trick'] = phone(
    nav('إنشاء حساب') +
      `<div class="bd g14"><div class="fld" style="color:var(--tx)">سعود المطيري</div><div class="fld" style="color:var(--tx)"><span class="num">saud@mail.com</span></div><div class="fld sb" style="color:var(--tx)"><span class="num">••••••••••</span>${ic('eye', 20)}</div>
        <div class="c g14" style="padding-top:4px">${cb('أوافق على الشروط والأحكام وسياسة الخصوصية', true)}${cb('ألغِ التحديد إذا كنت لا ترغب في عدم استلام العروض من شركائنا', true, 'data-p="1"')}${cb('لا مانع لدي من عدم إيقاف مشاركة بياناتي لأغراض تسويقية', true, 'data-p="2"')}</div></div>
      <div class="fx"><div class="bt">إنشاء الحساب</div></div>`,
    { app: 'jnh', label: 'تسجيل: خيارات محددة مسبقاً بصياغة نفي مزدوج' });

  /* 8. تكاليف مخفية */
  S['d-fees'] = phone(
    nav('الدفع، الخطوة 4 من 4') +
      `<div class="bd g14"><div class="r g12">${img('talk', 'width:76px;height:76px;border-radius:14px')}<div class="c g2 f1"><b class="t16">أمسية شعرية، مسرح النخيل</b><span class="t13 mu">الجمعة 8 يناير، 8 م. صف د، مقعد 11</span></div></div>
        <div class="k c g12 t15"><div class="r sb"><span>التذكرة</span><span>${sar(120)}</span></div><div class="c g12" data-p="1"><div class="r sb"><span>رسوم خدمة</span><span>${sar(28)}</span></div><div class="r sb"><span>رسوم معالجة الطلب</span><span>${sar(15)}</span></div><div class="r sb"><span>رسوم تذكرة إلكترونية</span><span>${sar(9)}</span></div></div><div class="hr"></div><div class="r sb"><b class="t17">الإجمالي</b><b class="t22" data-p="2">${sar(172)}</b></div></div>
        <div class="r g8 t14 no">${ic('timer', 20)} نحجز مقعدك 4 دقايق فقط</div>
        <div class="fld"><span class="num">•••• •••• •••• 4417</span></div></div>
      <div class="fx"><div class="bt">ادفع ${sar(172)}</div></div>`,
    { app: 'mqd', label: 'آخر خطوة دفع: رسوم جديدة رفعت 120 إلى 172' });

  /* 9. السعر النهائي من البداية (نزيه) */
  S['d-total'] = phone(
    `<div class="rel" style="height:310px;flex:none">${img('night2', 'height:100%;border-radius:0')}</div>
     <div class="bd g14" style="padding-top:18px"><div class="c g2"><b class="t22">كوخ الصنوبر</b><span class="t14 mu">أبها، 3 ليالي، 1–4 يناير</span></div>
       <div class="k c g10 t15" data-p="1"><div class="r sb"><span>${sar(540)} × 3 ليالي</span><span>${sar('1,620')}</span></div><div class="r sb"><span>تنظيف</span><span>${sar(90)}</span></div><div class="r sb"><span>ضريبة</span><span>${sar(210)}</span></div><div class="hr"></div><div class="r sb"><b class="t17">تدفع بالضبط</b><b class="t20">${sar('1,920')}</b></div></div>
       <div class="r g8 t14" data-p="2">${ic('calendar-check', 20)}<span class="f1">إلغاء مجاني لين 29 ديسمبر</span></div></div>
     <div class="fx"><div class="bt">احجز بـ ${sar('1,920')}</div></div>`,
    { app: 'mtk', over: true, lite: true, label: 'إقامة: السعر النهائي بكل الرسوم من أول شاشة' });

  /* 10. تجديد مخفي */
  S['d-renew'] = phone(
    nav('', { back: 'x' }) +
      `<div class="bd g16 ct" style="align-items:center"><div class="k0" style="width:100%;height:300px;background:linear-gradient(150deg,#1b57c9,#5b8df2);display:grid;place-items:center;color:#fff">${ic('cloud-arrow-up.fill', 150)}</div>
        <b class="t32 dsp">مجاناً بالكامل</b><span class="t16 mu">200 جيجا لكل صورك وملفاتك.</span></div>
      <div class="fx n" style="gap:14px"><div class="bt">ابدأ مجاناً</div><div class="ct" data-p="1" style="font-size:9.5px;line-height:1.6;color:#b9c2cf">يتطلب بطاقة ائتمان. بعد 3 أيام يتجدد الاشتراك تلقائياً بمبلغ 299 ريال سنوياً غير مستردة، ويلزم الإلغاء قبل 48 ساعة من انتهاء التجربة.</div></div>`,
    { app: 'shb', label: 'تخزين: مجاناً بالكامل، وتجديد 299 ريال بخط باهت' });

  /* 11. إذن بصياغة محايدة (نزيه) */
  S['d-notify'] = phone(
    `<div class="rel" style="flex:1;overflow:hidden"><div class="bd g12" style="height:100%;padding-top:60px;opacity:.5"><div class="r sb"><b class="t20">طلبك 8841</b><span class="tg">يتجهّز</span></div>${img('burger', 'height:200px;border-radius:18px')}<b class="t17">برجر كلاسيك وبطاطس</b><div class="pb"><i style="width:35%"></i></div></div>
      <div style="position:absolute;inset:0;background:rgba(10,14,20,.32)"></div>
      <div class="c g14" style="position:absolute;inset:auto 0 0;background:#fff;border-radius:30px 30px 0 0;padding:26px 22px 40px">
        <span style="display:grid;place-items:center;width:58px;height:58px;border-radius:18px;background:var(--act);color:var(--ac)">${ic('bell-ringing.fill', 30)}</span>
        <b class="t22" data-p="1">ننبهك لما يوصل المندوب؟</b><span class="t15 mu" style="line-height:1.8">إشعارين لكل طلب: لما يطلع من المطعم، ولما يصير عند الباب. بدون إعلانات.</span>
        <div class="bt">نبّهني</div><div class="bt o" data-p="2">مو الحين</div></div></div>`,
    { app: 'zad', over: true, label: 'توصيل: طلب إذن إشعارات بفايدة محددة وزر رفض محايد' });

  /* 12. إعلان متنكّر */
  S['d-ad'] = phone(
    nav('ملخص الفصل الثالث.pdf') +
      `<div class="bd g14"><div class="k r g14"><span style="color:#c0392b">${ic('file-pdf.fill', 48)}</span><div class="c g0 f1"><b class="t16">ملخص الفصل الثالث</b><span class="t13 mu">2.4 ميجا، 18 صفحة</span></div></div>
        <div class="c g10 ct" data-p="1" style="border:1px solid var(--ln);border-radius:18px;padding:22px 16px;background:#f3fbf5;align-items:center"><span style="color:#157347">${ic('download-simple.bold', 44)}</span><b class="t20">ملفك جاهز للتحميل</b><div class="bt" style="background:#157347;align-self:stretch;min-height:60px;font-size:20px">تحميل</div><span style="font-size:9px;color:#b3bcb6">إعلان ممول</span></div>
        <span class="t14 mu" style="line-height:1.85">يتوفر الملف بصيغة PDF. يخضع استخدام الموقع لشروط الخدمة، وللوصول إلى النسخة الأصلية <span data-p="2" style="text-decoration:underline;font-size:12px">اضغط هنا</span>.</span>
        <div class="k r g12">${ic('chat-circle-dots', 24)}<span class="t14 f1">3 تعليقات على هذا الملف</span></div></div>`,
    { app: 'shb', label: 'صفحة تحميل: زر تحميل كبير هو إعلان والرابط الحقيقي صغير' });
})();
