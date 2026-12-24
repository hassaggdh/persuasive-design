/* شاشات نشاط «سمِّ التقنية» — كل شاشة فيها تقنية وحدة واضحة، وكلها جديدة غير شاشات الدروس */
(() => {
  const { ic, sar, img, nav, tabs, stars, ring, phone } = PD.kit;
  const S = PD.screens;

  /* خريطة مرسومة لتطبيق المشاوير */
  const map = `<svg viewBox="0 0 390 470" width="390" height="470" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="390" height="470" fill="#eef0ec"/><path d="M-10 70 130 40l40 120-160 50ZM210 20l170-30 20 120-150 40ZM30 250l140-40 40 130-150 40ZM250 190l150-40v150l-110 30ZM-20 400l110-30 30 120H-20ZM170 380l130-40 40 130H190Z" fill="#e2e6df"/><path d="M262 34l96-18 12 66-90 24Z" fill="#cfe6c6"/><path d="M-20 455C60 430 120 452 200 430s130-30 210-14v70H-20Z" fill="#bcdcec"/><g fill="none" stroke="#fff" stroke-linecap="round"><path d="M-10 230 400 110" stroke-width="20"/><path d="M190-10 250 480" stroke-width="18"/><path d="M-10 90 120 480M330-10l40 490M-10 350 400 310" stroke-width="11"/><path d="M60-10 90 60M150 170l-120 40M290 210l100-30M210 180l70-20M100 280l110-26M260 400l130-20" stroke-width="7"/></g><path d="M86 344 196 330 222 206 338 172" fill="none" stroke="#111418" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="86" cy="344" r="22" fill="#2460d8" opacity=".18"/><circle cx="86" cy="344" r="9" fill="#2460d8" stroke="#fff" stroke-width="4"/><path d="M338 126c14 0 25 11 25 25 0 17-25 38-25 38s-25-21-25-38c0-14 11-25 25-25Z" fill="#111418"/><circle cx="338" cy="151" r="8" fill="#ffc928"/><g transform="rotate(-8 208 268)"><rect x="196" y="246" width="24" height="44" rx="9" fill="#ffc928" stroke="#111418" stroke-width="2"/><rect x="199" y="256" width="18" height="10" rx="3" fill="#111418"/></g></svg>`;
  const car = (n, d, p, on) => `<div class="r g12" style="padding:12px 14px;border-radius:16px;${on ? 'background:var(--act);box-shadow:0 0 0 2px var(--ac)' : ''}" ${on ? 'data-p="1"' : ''}><svg viewBox="0 0 80 40" width="66" aria-hidden="true"><path d="M6 28c0-7 4-9 12-10l10-9c3-2 6-3 10-3h10c5 0 8 1 11 4l8 8c6 1 9 4 9 10v2a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3Z" fill="${on ? '#ffc928' : '#cfd4d9'}" stroke="#111418" stroke-width="2"/><path d="M31 11h8v8H23Zm11 0h6c3 0 5 1 7 3l5 5H42Z" fill="#fff"/><circle cx="22" cy="32" r="6" fill="#111418"/><circle cx="60" cy="32" r="6" fill="#111418"/></svg><div class="f1"><b class="t16">${n}</b><div class="t13 mu">${d}</div></div><b class="t17">${sar(p)}</b></div>`;

  /* 1. تجنّب الخسارة */
  S['n-loss'] = phone(
    `<div class="bd g16 ct" style="align-items:center;padding-top:16px">
      <span class="tg" style="background:#ffe9e2;color:#b5371a">${ic('clock-countdown', 16)} باقي ساعتين و19 دقيقة</span>
      <div class="rel" style="width:210px;height:220px" data-p="1"><svg viewBox="0 0 120 130" width="210" height="220" aria-hidden="true"><path d="M60 6c6 22 34 32 34 66 0 26-16 46-36 46S24 100 24 76c0-14 7-24 14-32 1 9 5 14 10 16 0-20 4-38 12-54Z" fill="#ff8a3d"/><path d="M61 62c3 12 16 17 16 33 0 13-8 22-18 22s-18-9-18-21c0-8 4-13 8-17 1 5 3 8 6 9 0-10 2-18 6-26Z" fill="#ffd166"/></svg><b class="dsp num" style="position:absolute;inset:128px 0 auto;font-size:50px;color:#5b2408;line-height:1">48</b></div>
      <div class="c g6"><b class="t26 dsp" data-p="2">سلسلة 48 يوم تنكسر الليلة</b><span class="t15 mu">درس واحد من 3 دقايق ويبقى كل اللي بنيته.</span></div>
      <div class="k r g12" style="align-self:stretch;text-align:start"><span style="display:grid;place-items:center;width:46px;height:46px;border-radius:14px;background:#dff0ff;color:#1573b8">${ic('snowflake.bold', 24)}</span><div class="f1"><b class="t15">عندك تجميد واحد</b><div class="t13 mu">يحمي السلسلة ليلة وحدة</div></div><span class="bt s t">استخدمه</span></div>
    </div><div class="fx n"><div class="bt" style="border-bottom:4px solid #3f25bd;min-height:56px">أنقذ السلسلة</div></div>`,
    { app: 'lah', label: 'تطبيق لغات: سلسلة 48 يوم تنكسر الليلة' });

  /* 2. الخيار الافتراضي */
  S['n-default'] = phone(
    `<div class="rel" style="height:402px;flex:none;overflow:hidden">${map}</div>
     <div class="c g10" style="position:relative;z-index:2;margin-top:-26px;border-radius:26px 26px 0 0;background:#fff;padding:14px 16px 0;flex:1">
       <i style="width:42px;height:5px;border-radius:3px;background:var(--ln);align-self:center"></i>
       <div class="r g8 t14" data-p="3">${ic('map-pin.fill', 20)}<b class="f1">من موقعك الحالي إلى البيت</b><span class="mu">18 دقيقة</span></div>
       <div class="c g2">${car('اقتصادية', 'تصلك بعد 3 دقايق', 21, true)}${car('عائلية', '6 أشخاص، بعد 7 دقايق', 34, false)}${car('فاخرة', 'بعد 9 دقايق', 52, false)}</div></div>
     <div class="fx"><div class="r sb t14" data-p="2"><span class="r g6">${ic('contactless-payment', 20)} Apple Pay</span><b class="ac">تغيير</b></div><div class="bt">اطلب الاقتصادية</div></div>`,
    { app: 'nql', over: true, label: 'تطبيق مشاوير: السيارة الاقتصادية محددة مسبقاً' });

  /* 3. الإرساء */
  const stay = (im, n, d, was, now, pin = '') => `<div class="c g8"><div class="rel">${img(im, 'height:162px;border-radius:18px')}<span style="position:absolute;top:12px;left:12px;color:#fff">${ic('heart.bold', 24)}</span></div><div class="r sb as"><div class="c g0"><b class="t16">${n}</b><span class="t13 mu">${d}</span></div><div class="c g0 ae" ${pin}><s class="t15 mu">${sar(was)}</s><b class="t20">${sar(now)}</b></div></div></div>`;
  const STAB = [['magnifying-glass', 'استكشف'], ['heart', 'المفضلة'], ['suitcase', 'رحلاتي'], ['user', 'حسابي']];
  S['n-anchoring'] = phone(
    `<div class="bd g14" style="padding-top:8px"><div class="fld g" style="min-height:48px;border-radius:24px">${ic('magnifying-glass', 20)}<span class="f1"><b style="color:var(--tx)">أبها</b>، 1–4 يناير، شخصين</span>${ic('sliders-horizontal', 20)}</div>
      ${stay('villa', 'فيلا السحاب', 'مسبح خاص، 4 غرف', '1,150', 780, 'data-p="1"')}${stay('night', 'بيت الصنوبر', 'إطلالة جبلية، غرفتين', 890, 610)}
      <div class="r g8 t13" data-p="2" style="background:var(--act);color:var(--ac);border-radius:12px;padding:10px 12px">${ic('tag.fill', 18)} السعر المشطوب هو سعر نفس الليالي الأسبوع الماضي</div>
    </div>${tabs(STAB, 0)}`,
    { app: 'mtk', label: 'تطبيق إقامات: أسعار مشطوبة بجنب السعر الحالي' });

  /* 4. المعاملة بالمثل */
  S['n-reciprocity'] = phone(
    `<div class="rel" style="height:380px;flex:none">${img('cupcake', 'height:100%;border-radius:0')}</div>
     <div class="bd g14 ct" style="padding-top:26px;align-items:center"><b class="t26 dsp">كل عام وأنت بخير يا سعود</b>
       <span class="t16 mu" data-p="1" style="line-height:1.8">كب كيك عيد ميلادك علينا. مرّ أي فرع هذا الأسبوع، وما يلزمك تشتري شيء.</span>
       <div class="r g12" data-p="2" style="border:2px dashed #cdb9a8;border-radius:18px;padding:14px 18px;align-self:stretch">${ic('qr-code', 44)}<div class="c g0 f1" style="text-align:start"><b class="t16">هدية بدون شروط</b><span class="t13 mu">تنتهي 31 ديسمبر</span></div></div></div>
     <div class="fx n"><div class="bt">وين أقرب فرع؟</div></div>`,
    { app: 'mzj', over: true, label: 'تطبيق قهوة: كب كيك هدية بدون شراء' });

  /* 5. السلطة */
  S['n-authority'] = phone(
    nav('', { end: 'shopping-bag' }) +
      `<div class="bd g14"><div class="k0" style="height:250px;background:linear-gradient(160deg,#fbeef2,#efd3dd);display:grid;place-items:center"><svg viewBox="0 0 120 200" height="226" aria-hidden="true"><rect x="44" y="6" width="32" height="34" rx="6" fill="#d8b7a0"/><rect x="50" y="38" width="20" height="14" fill="#c9a48c"/><rect x="26" y="50" width="68" height="142" rx="16" fill="#fff"/><rect x="26" y="50" width="68" height="142" rx="16" fill="#a8476a" opacity=".12"/><rect x="38" y="92" width="44" height="58" rx="4" fill="#a8476a"/><path d="M46 106h28M46 116h28M46 126h18" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg></div>
        <div class="r sb"><b class="t20">سيروم النياسيناميد \u200e10%</b><b class="t20">${sar(118)}</b></div>
        <div class="ka r g12 as" data-p="1">${ic('stethoscope', 26)}<div class="f1"><b class="t15">طوّرته د. لمى القحطاني</b><div class="t14 mu">استشارية جلدية، رئيسة قسم الأبحاث</div></div></div>
        <div class="ka r g12 as" data-p="2">${ic('flask', 26)}<div class="f1"><b class="t15">مختبر على 120 شخص، 8 أسابيع</b><div class="t14 mu">الدراسة كاملة منشورة في صفحة المنتج</div></div></div>
        <span class="t14 mu">يناسب البشرة المختلطة والدهنية.</span></div>
      <div class="fx"><div class="bt">أضف إلى السلة</div></div>`,
    { app: 'ndr', label: 'تطبيق عناية: سيروم طورته استشارية جلدية' });

  /* 6. الندرة */
  const fl = (a, b, d, p, left, pin = '') => `<div class="kl c g10" ${pin ? 'style="box-shadow:0 0 0 2px var(--ac)"' : ''}><div class="r sb"><div class="ct"><b class="t20 num">${a}</b><div class="t12 mu">الرياض</div></div><div class="f1 c g2 ct"><span class="t12 mu">${d}</span><div class="r g4"><span class="hr f1"></span><span class="ac" style="transform:rotate(-90deg)">${ic('airplane.fill', 18)}</span><span class="hr f1"></span></div><span class="t12 mu">مباشر</span></div><div class="ct"><b class="t20 num">${b}</b><div class="t12 mu">جدة</div></div></div><div class="r sb">${left ? `<span class="tg" ${pin} style="background:#fdeceb;color:#b3261e">${ic('armchair.fill', 15)} باقي ${left} بهذا السعر</span>` : '<span class="t13 mu">مقاعد كافية</span>'}<b class="t18">${sar(p)}</b></div></div>`;
  S['n-scarcity'] = phone(
    nav('الخميس 7 يناير') +
      `<div class="bd g12"><div class="r g8"><span class="ch on">الأرخص</span><span class="ch o">الأسرع</span><span class="ch o">صباحي</span><span class="ch o">مسائي</span></div>
        ${fl('7:10', '8:55', '1 س 45 د', 249, 'مقعدين', 'data-p="1"')}${fl('10:30', '12:15', '1 س 45 د', 289, 0)}${fl('14:05', '15:50', '1 س 45 د', 319, 0)}
        <div class="r g8 t13 mu" data-p="2">${ic('info', 18)}<span class="f1">العدد من نظام الحجز، ويتحدّث كل دقيقة.</span></div></div>
      <div class="fx"><div class="bt">اختر رحلة 7:10 بـ ${sar(249)}</div></div>`,
    { app: 'jnh', label: 'تطبيق طيران: باقي مقعدين بهذا السعر' });

  /* 7. تدرّج الهدف */
  S['n-goal'] = phone(
    nav('أساسيات الطباعة') +
      `<div class="bd g16"><div class="k0 rel" style="height:206px;background:#231a4a;display:grid;place-items:center" data-p="2"><div class="c g4 ct" style="width:252px;height:162px;background:#fffdf6;border-radius:8px;padding:18px;color:#2a2050;align-items:center;filter:blur(2.2px) saturate(.9);opacity:.8;box-shadow:0 0 0 1px #d9c48a,0 0 0 6px #fffdf6,0 0 0 7px #d9c48a"><span class="t12">شهادة إتمام</span><b class="t20 dsp">ريم الحربي</b><span class="t12">أساسيات الطباعة العربية</span><span style="color:#b7811c;margin-top:4px">${ic('seal-check.fill', 34)}</span></div><span class="tg" style="position:absolute;background:#fff;color:#231a4a;font-size:14px;padding:7px 14px">${ic('lock-simple.fill', 16)} تنفتح بعد درس واحد</span></div>
        <div class="c g8" data-p="1"><div class="r sb"><b class="t20">7 من 8 دروس</b><b class="ac t16">88%</b></div><div class="pb" style="height:12px;border-radius:6px"><i style="width:88%"></i></div></div>
        <div class="ls">${[['5', 'المسافات بين السطور', 1], ['6', 'التشكيل والارتفاع', 1], ['7', 'العناوين العربية', 1]].map(([n, t]) => `<div><span class="ck">${ic('check.bold', 13)}</span><span class="t15 f1 mu">${t}</span></div>`).join('')}<div><span class="ck e"></span><b class="t15 f1">الدرس الأخير: اختبر عينك</b><span class="t13 mu">6 د</span></div></div></div>
      <div class="fx"><div class="bt">افتح الدرس الأخير</div></div>`,
    { app: 'lah', label: 'تطبيق دورات: 7 من 8 دروس والشهادة بعد درس واحد' });

  /* 8. المهمة الناقصة */
  S['n-zeigarnik'] = phone(
    `<div class="lt">الوظائف</div><div class="bd g16">
      <div class="c g14" data-p="1" style="border:2px dashed #b4b8dc;border-radius:20px;padding:18px"><div class="r g12"><span class="av" style="border-radius:14px;width:52px;height:52px">${ic('pencil-ruler', 26)}</span><div class="f1"><b class="t17">مصمم واجهات أول</b><div class="t14 mu">شركة نسق، الرياض</div></div></div>
        <div class="c g10">${[['بياناتك', 1], ['نماذج الأعمال', 1], ['ليش تبغى تنضم لنا؟', 0]].map(([t, d]) => `<div class="r g10"><span class="ck ${d ? '' : 'e'}">${d ? ic('check.bold', 13) : ''}</span><span class="t15 ${d ? 'mu' : 'b6'}">${t}</span></div>`).join('')}</div>
        <span class="t14 mu" data-p="2">وقفت عند السؤال الأخير أمس 11:20 م. كل شيء محفوظ.</span><div class="bt">كمّل طلبك</div></div>
      <b class="t16">وظائف جديدة</b>
      <div class="ls">${[['باحث تجربة مستخدم', 'منصة دار، عن بعد'], ['مصمم منتج', 'تطبيق وِجهة، جدة'], ['مصمم تفاعل', 'استديو خط، الدمام']].map(([a, b]) => `<div>${ic('briefcase', 22)}<div class="f1"><b class="t15">${a}</b><div class="t13 mu">${b}</div></div>${ic('bookmark-simple', 20)}</div>`).join('')}</div>
    </div>${tabs([['house', 'الرئيسية'], ['briefcase', 'الوظائف'], ['chat-circle', 'الرسائل'], ['user', 'ملفي']], 1)}`,
    { app: 'mhn', label: 'تطبيق وظائف: طلب توظيف ناقص سؤال واحد' });

  /* 9. الدليل الاجتماعي */
  const face = (l, c, k) => `<span class="av" style="width:46px;height:46px;background:${c};color:#fff;border:3px solid #fff;margin-inline-start:${k ? '-14px' : 0}">${l}</span>`;
  S['n-social'] = phone(
    `<div class="rel" style="height:300px;flex:none">${img('workshop', 'height:100%;border-radius:0')}</div>
     <div class="bd g16" style="padding-top:18px"><div class="c g4"><span class="t14 ac b6">السبت 9 يناير، 5 م</span><b class="t22">ورشة كولاج للمبتدئين</b><span class="t14 mu">مساحة ورق، حي الملقا</span></div>
       <div class="k c g12" data-p="1"><div class="r">${[['خ', '#2c4a7c'], ['ن', '#a8476a'], ['ف', '#0f6a50'], ['س', '#b5651d']].map(([l, c], k) => face(l, c, k)).join('')}<b class="t15" style="margin-inline-start:12px">\u200e+8</b></div><b class="t17" style="line-height:1.6">خالد ونوف و10 من أصدقائك مسجّلين</b></div>
       <div class="r g10 as" data-p="2">${face('ن', '#a8476a', 0)}<div class="f1"><b class="t14">نوف العمري</b><div class="t15">«حضرت الورشة الأولى، وطلعت بلوحتين.»</div></div></div></div>
     <div class="fx"><div class="bt">انضم لهم بـ ${sar(85)}</div></div>`,
    { app: 'mqd', over: true, label: 'تطبيق فعاليات: 12 من أصدقائك مسجلين' });

  /* 10. التخصيص */
  const meal = (d, im, t, m, on) => `<div class="r g12" style="padding:10px;border-radius:18px;background:${on ? 'var(--act)' : 'var(--card)'}">${img(im, 'width:74px;height:74px;border-radius:14px')}<div class="c g2 f1"><span class="t12 b6 ${on ? 'ac' : 'mu'}">${d}</span><b class="t15">${t}</b><span class="t13 mu">${m}</span></div>${ic('arrows-clockwise', 20)}</div>`;
  S['n-personal'] = phone(
    nav('خطة أسبوعك', { back: '', end: 'calendar-blank' }) +
      `<div class="bd g12"><div class="c g6"><b class="t20" style="line-height:1.55" data-p="1">رتبناها لأنك نباتية، وتتمرنين الأحد والثلاثاء</b><div class="r g6"><span class="tg">بدون لحوم</span><span class="tg">بروتين أعلى يومين</span><span class="tg">أقل من 40 د</span></div></div>
        <div class="c g8" data-p="2">${meal('الأحد، بعد التمرين', 'vegan', 'بول الحمص والأفوكادو', '28 غ بروتين', true)}${meal('الاثنين', 'salad', 'سلطة الجزر والفجل', '15 دقيقة', false)}${meal('الثلاثاء، بعد التمرين', 'breakfast', 'بيض وتوست وتوت', '24 غ بروتين', true)}${meal('الأربعاء', 'smoothie', 'سموذي فراولة ونعناع', '5 دقايق', false)}</div></div>
      <div class="fx"><div class="bt">أضف المقادير للسلة</div></div>`,
    { app: 'zad', label: 'تطبيق وجبات: خطة أسبوع مبنية على تفضيلات المستخدمة' });

  /* 11. التأطير */
  S['n-framing'] = phone(
    nav('ألبان وأجبان', { end: 'shopping-bag' }) +
      `<div class="bd g14"><div class="k0" style="height:290px;background:linear-gradient(#e7f3fb,#cfe5f3);display:grid;place-items:center" data-p="1"><svg viewBox="0 0 160 190" height="262" aria-hidden="true"><path d="M22 40h116l-12 134a12 12 0 0 1-12 11H46a12 12 0 0 1-12-11Z" fill="#fff"/><rect x="14" y="22" width="132" height="22" rx="8" fill="#2b7fb8"/><path d="M27 92h106l-5 56H32Z" fill="#2b7fb8"/><text x="80" y="122" text-anchor="middle" font-family="Readex Pro" font-weight="700" font-size="30" fill="#fff">97%</text><text x="80" y="140" text-anchor="middle" font-family="IBM Plex Sans Arabic" font-weight="600" font-size="13" fill="#fff">خالي من الدسم</text><text x="80" y="76" text-anchor="middle" font-family="Readex Pro" font-weight="700" font-size="20" fill="#1d5f8d">زبادي</text></svg></div>
        <div class="r sb"><b class="t20">زبادي طبيعي 400 غ</b><b class="t20">${sar(7)}</b></div>
        <div class="gr3">${[['97%', 'خالي من الدسم'], ['12 غ', 'بروتين'], ['0', 'سكر مضاف']].map(([a, b], k) => `<div class="k ct" style="padding:12px 4px" ${k ? '' : 'data-p="2"'}><b class="t18">${a}</b><div class="t12 mu">${b}</div></div>`).join('')}</div>
        <span class="t13 mu">القيم الغذائية لكل 100 غ: دسم 3 غ، كربوهيدرات 4 غ، بروتين 3 غ.</span></div>
      <div class="fx"><div class="bt">أضف للسلة</div></div>`,
    { app: 'zad', label: 'تطبيق مقاضي: زبادي 97% خالي من الدسم' });

  /* 12. الالتزام */
  S['n-commit'] = phone(
    nav('تحدي 21 يوم', { back: 'x' }) +
      `<div class="bd g16"><div class="c g4"><b class="t26 dsp" style="line-height:1.5">أمشي 20 دقيقة كل يوم</b><span class="t15 mu">أنت كتبت الهدف. وقّعه عشان تبدأ.</span></div>
        <div class="k c g8" data-p="1" style="background:#f7f4ea;color:#1b2230;border-radius:20px;padding:18px"><span class="t15" style="line-height:1.9">أنا <b>سعود المطيري</b> ألتزم أمشي 20 دقيقة يومياً، من السبت 26 ديسمبر إلى الجمعة 15 يناير.</span>
          <svg viewBox="0 0 300 120" width="100%" aria-hidden="true"><path d="M20 98h260" stroke="#c9c2ad" stroke-width="2" stroke-dasharray="5 6"/><path d="M258 62c-16-26-34-10-26 8s30 4 18-14-40-2-44 14 14 14 18-2-18-26-34-6-10 30 4 24 20-34 6-44-36 8-44 28-26 12-20-4 26-10 18 6-34 22-50 4" fill="none" stroke="#1f3f8f" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="t13" style="color:#6d6650">وقّع بإصبعك</span></div>
        <div class="c g8" data-p="2"><span class="t15 b6">مين يشوف التزامك؟</span><div class="r g8"><span class="ch on">أخوي فهد</span><span class="ch o">محد</span><span class="ch o">${ic('plus', 15)} شخص ثاني</span></div></div></div>
      <div class="fx"><div class="bt">وقّعت، ابدأ التحدي</div></div>`,
    { app: 'wat', label: 'تطبيق رياضة: توقيع التزام بالمشي 21 يوم' });
})();
