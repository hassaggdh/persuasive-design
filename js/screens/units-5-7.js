/* شاشات الوحدات 5–7: القيمة (تأطير، إرساء، طُعم، تباين) والثقة (دليل، سلطة، ندرة، جمالية) والخط الأحمر */
(() => {
  const { ic, sar, img, nav, tabs, stars, ring, phone } = PD.kit;
  const S = PD.screens;

  /* ------------------------------------------------ 14. التأطير — وتيرة */
  const fact = (i, t, cls = '') => `<div>${ic(i, 24)}<span class="t15 f1 ${cls}">${t}</span></div>`;
  S.framing = [
    phone(
      nav('نادي الدراجات', { back: 'x' }) +
        `<div class="bd g16">
          ${img('bike', 'height:214px;border-radius:18px')}
          <div class="c g4" data-p="1"><span class="t14 mu">الاشتراك السنوي</span><b class="t32 dsp">${sar('1,095')}</b><span class="t14 mu">يُدفع المبلغ كاملاً مرة واحدة.</span></div>
          <div class="ls"><div data-p="2">${ic('prohibit', 24)}<span class="t15 f1">لا يُسترد المبلغ بعد 14 يوم</span></div><div data-p="3">${ic('hourglass-medium', 24)}<span class="t15 f1">يحتاج التفعيل 3 أيام</span></div><div>${ic('user-minus', 24)}<span class="t15 f1">12% ما كمّلوا أول شهر</span></div></div>
        </div><div class="fx"><div class="bt">ادفع ${sar('1,095')}</div><div class="ct t13 mu">يتجدد كل سنة، وتقدر توقفه</div></div>`,
      { app: 'wat', label: 'قبل: سعر سنوي كامل وصياغة سلبية' }
    ),
    phone(
      nav('نادي الدراجات', { back: 'x' }) +
        `<div class="bd g16">
          ${img('bike', 'height:214px;border-radius:18px')}
          <div class="c g4" data-p="1"><span class="t14 ac b6">أقل من سعر قهوة</span><b class="t32 dsp">${sar(3)} في اليوم</b><span class="t14 mu" data-p="4">${sar('1,095')} للسنة، تُدفع مرة واحدة.</span></div>
          <div class="ls"><div data-p="2">${ic('shield-check.fill', 24)}<span class="t15 f1">تسترد مبلغك كامل خلال 14 يوم</span></div><div data-p="3">${ic('calendar-check.fill', 24)}<span class="t15 f1">أول طلعة لك يوم الأحد</span></div><div>${ic('trophy.fill', 24)}<span class="t15 f1">88% كمّلوا أول شهر</span></div></div>
        </div><div class="fx"><div class="bt">ابدأ بـ ${sar(3)} في اليوم</div><div class="ct t13 mu">يُخصم ${sar('1,095')} اليوم، ويتجدد كل سنة</div></div>`,
      { app: 'wat', label: 'بعد: 3 ريال في اليوم ونفس الحقائق بصياغة إيجابية' }
    ),
  ];

  /* ------------------------------------------------ 15. الإرساء — رفّ */
  const pdp = (im, body, foot, label, h = 330, bg = '') =>
    phone(
      `<div class="rel" style="height:${h}px;flex:none">${img(im, `height:100%;border-radius:0;${bg}`)}
        <div class="r sb" style="position:absolute;top:60px;inset-inline:16px">${[ic('caret-right', 22), ic('heart', 22)].map((i) => `<span style="display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,.12)">${i}</span>`).join('')}</div></div>
       <div class="bd g14" style="padding-top:16px">${body}</div>${foot}`,
      { app: 'raf', over: true, label }
    );
  const sizes = `<div class="r g8">${['#23262b', '#4d5a48', '#8b6f4e'].map((c, k) => `<span style="width:36px;height:36px;border-radius:50%;background:${c};${k ? '' : 'box-shadow:0 0 0 3px #fff,0 0 0 5px var(--ac)'}"></span>`).join('')}</div>`;
  S.anchoring = [
    pdp('watch',
      `<div class="c g2"><b class="t20">ساعة رياضية GPS</b><span class="t14 mu">بطارية 12 يوم، مقاومة للماء</span></div>
       <b class="t32 dsp" data-p="1">${sar(299)}</b>
       <div class="c g8"><span class="t14 b5">اللون</span>${sizes}</div>
       <div class="ls"><div data-p="2">${ic('truck', 22)}<span class="t14 f1">التوصيل خلال يومين</span></div><div>${ic('arrow-counter-clockwise', 22)}<span class="t14 f1">إرجاع خلال 14 يوم</span></div></div>`,
      `<div class="fx"><div class="bt">أضف إلى السلة</div></div>`, 'قبل: ساعة بسعر 299 بدون مرجع'),
    pdp('watch',
      `<div class="c g2"><b class="t20">ساعة رياضية GPS</b><span class="t14 mu">بطارية 12 يوم، مقاومة للماء</span></div>
       <div class="c g4"><div class="r g10"><s class="t18 mu" data-p="1">${sar(449)}</s><span class="tg" style="background:#c0392b;color:#fff" data-p="2">وفّرت ${sar(150)}</span></div>
       <b class="t32 dsp no">${sar(299)}</b><span class="t13 mu" data-p="3">أقل سعر خلال آخر 30 يوم كان ${sar(389)}</span></div>
       <div class="c g8"><span class="t14 b5">اللون</span>${sizes}</div>
       <div class="ls"><div>${ic('truck', 22)}<span class="t14 f1">التوصيل خلال يومين</span></div><div>${ic('arrow-counter-clockwise', 22)}<span class="t14 f1">إرجاع خلال 14 يوم</span></div></div>`,
      `<div class="fx"><div class="bt">أضف إلى السلة</div></div>`, 'بعد: السعر السابق 449 مشطوب قبل 299', 300),
  ];

  /* ------------------------------------------------ 16. الخيار الطُّعم — مزاج */
  const cup = (h, c = '#5a3825') => `<svg viewBox="0 0 60 80" height="${h}" aria-hidden="true"><path d="M10 14h40l-5 60a5 5 0 0 1-5 4H20a5 5 0 0 1-5-4L10 14Z" fill="#fff" stroke="${c}" stroke-width="2.5"/><path d="M12.5 32h35l-2.2 26h-30.6z" fill="${c}"/><rect x="6" y="5" width="48" height="10" rx="4" fill="${c}"/></svg>`;
  const size = (h, n, ml, p, per, on, pin = '') => `<div class="c g6 ct f1 sb" ${pin} style="align-items:center;padding:14px 6px 12px;border-radius:18px;background:${on ? 'var(--act)' : 'var(--card)'};box-shadow:0 0 0 ${on ? '2.5px var(--ac)' : '1px var(--ln)'}"><div style="height:104px;display:flex;align-items:flex-end">${cup(h)}</div><b class="t16">${n}</b><span class="t13 mu">${ml} مل</span><b class="t18">${sar(p)}</b><span class="t12 mu">${per} لكل 100 مل</span></div>`;
  const milk = `<div class="c g8"><b class="t16">الحليب</b><div class="r g8"><span class="ch on">كامل الدسم</span><span class="ch o">قليل الدسم</span><span class="ch o">شوفان</span></div></div>`;
  S.decoy = [
    phone(
      `<div class="rel" style="height:246px;flex:none">${img('latte', 'height:100%;border-radius:0')}</div>
       <div class="bd g16" style="padding-top:18px"><div class="c g2"><b class="t22 dsp">لاتيه ساخن</b><span class="t14 mu">إسبريسو مزدوج وحليب مبخّر</span></div>
         <div class="c g8"><b class="t16">الحجم</b><div class="r g12" style="align-items:stretch" data-p="1">${size(64, 'صغير', 240, 12, '5.0', true)}${size(100, 'كبير', 470, 19, '4.0', false, 'data-p="2"')}</div></div>${milk}
       </div><div class="fx"><div class="bt">أضف ${sar(12)}</div></div>`,
      { app: 'mzj', over: true, lite: true, label: 'قبل: حجمين فقط، صغير 12 وكبير 19' }
    ),
    phone(
      `<div class="rel" style="height:246px;flex:none">${img('latte', 'height:100%;border-radius:0')}</div>
       <div class="bd g16" style="padding-top:18px"><div class="c g2"><b class="t22 dsp">لاتيه ساخن</b><span class="t14 mu">إسبريسو مزدوج وحليب مبخّر</span></div>
         <div class="c g8"><b class="t16">الحجم</b><div class="r g8" style="align-items:stretch">${size(64, 'صغير', 240, 12, '5.0', false)}${size(82, 'وسط', 350, 18, '5.1', false, 'data-p="1"')}${size(100, 'كبير', 470, 19, '4.0', true, 'data-p="2"')}</div></div>${milk}
       </div><div class="fx"><div class="bt" data-p="3">أضف ${sar(19)}</div></div>`,
      { app: 'mzj', over: true, lite: true, label: 'بعد: حجم وسط بـ 18 يخلي الكبير بـ 19 يبان صفقة' }
    ),
  ];

  /* ------------------------------------------------ 17. التباين — سحابة */
  const plan = (n, gb, p, on, pins = {}) => `<div ${pins.card ? `data-p="${pins.card}"` : ''} style="border-radius:20px;padding:${on ? '20px 18px' : '18px 18px'};${on ? 'background:#101a33;color:#fff' : 'border:1.5px solid var(--ln)'}">
      <div class="r sb"><b class="t18">${n}</b>${on ? `<span class="tg" data-p="${pins.tag}" style="background:#ffd24a;color:#2b1f00">الأنسب لصورك</span>` : ''}</div>
      <div class="r sb" style="margin-top:6px"><span class="t15" style="opacity:.82">${gb}</span><span class="t14"><b class="t20">${sar(p)}</b> شهرياً</span></div>
      ${on ? `<div class="t14" style="opacity:.82;margin-top:6px">عندك 38 جيجا، تكفيك 3 سنوات.</div><div class="bt" data-p="${pins.btn}" style="margin-top:14px">اختر 200 جيجا</div>` : ''}</div>`;
  const plan0 = (n, gb, p, pin = '') => `<div class="kl c g10" ${pin}><div class="r sb"><b class="t17">${n}</b><span class="t14"><b class="t18">${sar(p)}</b> شهرياً</span></div><span class="t14 mu">${gb}</span><div class="bt s t" ${n === 'الموسّعة' ? 'data-p="2"' : ''}>اختر الخطة</div></div>`;
  S.contrast = [
    phone(
      nav('مساحة التخزين', { back: 'x' }) +
        `<div class="bd g14"><div class="c g8"><div class="r sb t14"><span>مستخدم 14.6 من 15 جيجا</span><b class="no">ممتلئة تقريباً</b></div><div class="pb"><i style="width:97%;background:#c0392b"></i></div></div>
          <div class="c g12" data-p="1">${plan0('الأساسية', '100 جيجا', 8)}${plan0('الموسّعة', '200 جيجا', 12)}${plan0('العائلية', '1 تيرا، 5 أشخاص', 29)}${plan0('الكبيرة', '2 تيرا', 39)}</div></div>`,
      { app: 'shb', label: 'قبل: أربع خطط بنفس الوزن البصري' }
    ),
    phone(
      nav('مساحة التخزين', { back: 'x' }) +
        `<div class="bd g14"><div class="c g8"><div class="r sb t14"><span>مستخدم 14.6 من 15 جيجا</span><b class="no">ممتلئة تقريباً</b></div><div class="pb"><i style="width:97%;background:#c0392b"></i></div></div>
          <div class="c g12">${plan('الأساسية', '100 جيجا', 8, false)}${plan('الموسّعة', '200 جيجا', 12, true, { card: 1, tag: 2, btn: 3 })}${plan('العائلية', '1 تيرا، 5 أشخاص', 29, false)}${plan('الكبيرة', '2 تيرا', 39, false)}</div>
          <span class="ct t13 mu">تقدر تغيّر أو تلغي أي وقت.</span></div>`,
      { app: 'shb', label: 'بعد: خطة وحدة داكنة بزر واضح' }
    ),
  ];

  /* ------------------------------------------------ 18. الدليل الاجتماعي — رفّ */
  S.social = [
    pdp('pack-green',
      `<div class="c g2" data-p="1"><b class="t20">حقيبة ظهر 28 لتر</b><b class="t26 dsp">${sar(229)}</b></div>
       <div class="c g6" data-p="2"><b class="t15">وصف المنتج</b><span class="t14 mu" style="line-height:1.8">حقيبة عالية الجودة بتصميم عصري أنيق، مصنوعة من أفضل الخامات لتمنحك تجربة استثنائية في كل رحلاتك.</span></div>
       <div class="ls"><div>${ic('ruler', 22)}<span class="t14 f1">المقاسات والمواصفات</span>${ic('caret-left', 18)}</div><div>${ic('truck', 22)}<span class="t14 f1">الشحن والإرجاع</span>${ic('caret-left', 18)}</div></div>`,
      `<div class="fx"><div class="bt">أضف إلى السلة</div></div>`, 'قبل: صفحة منتج بدون أي تقييم'),
    pdp('pack-green',
      `<div class="c g4"><b class="t20">حقيبة ظهر 28 لتر</b><div class="r g6 t14" data-p="1">${stars(5, 16)}<b>4.8</b><span class="mu">1,324 تقييم</span></div><b class="t26 dsp">${sar(229)}</b></div>
       <div class="k r g16" data-p="2"><div class="ct"><b class="t32 dsp">4.8</b><div class="t12 mu">من 5</div></div><div class="c g4 f1">${[[5, 84], [4, 11], [3, 3], [2, 1], [1, 1]].map(([n, w]) => `<div class="r g6 t11"><span class="num" style="width:8px">${n}</span><div class="pb f1" style="height:6px"><i style="width:${w}%;background:#e39a12"></i></div></div>`).join('')}</div></div>
       <div class="c g6" data-p="3"><div class="r g8"><span class="av" style="width:34px;height:34px;font-size:14px">م</span><b class="t14">منى، تستخدمها للجامعة</b><span class="t12 b6 ok" style="margin-inline-start:auto">مشترية موثّقة</span></div><span class="t14" style="line-height:1.75">«تشيل لابتوب 15 وملابس يومين. بس جيب القارورة ضيّق شوي.»</span></div>`,
      `<div class="fx"><div class="r sb t13" data-p="4"><span class="r g6">${ic('shopping-bag.fill', 16)} انباعت 210 مرة هذا الشهر</span></div><div class="bt">أضف إلى السلة</div></div>`, 'بعد: تقييم 4.8 وتوزيع النجوم ورأي مشترية', 262),
  ];

  /* ------------------------------------------------ 19. السلطة والخبرة — رِفق */
  const slot = (t, on) => `<span class="ct t14 b5 num f1" style="height:44px;line-height:44px;border-radius:12px;background:${on ? 'var(--ac)' : 'var(--card)'};color:${on ? '#fff' : 'inherit'}">${t}</span>`;
  const days = `<div class="r g8">${[['سبت', 26], ['أحد', 27], ['اثنين', 28], ['ثلاثاء', 29], ['أربعاء', 30]].map(([d, n], k) => `<div class="c g0 ct f1" style="padding:8px 0;border-radius:14px;${k === 1 ? 'background:var(--ac);color:#fff' : 'background:var(--card)'}"><span class="t12">${d}</span><b class="t17 num">${n}</b></div>`).join('')}</div>`;
  const docPic = (s) => `<span class="fn" style="width:${s}px;height:${s}px;border-radius:${s * 0.28}px;overflow:hidden;background:#cfe8ea"><svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true"><path d="M20 100c0-20 13-30 30-30s30 10 30 30Z" fill="#fff"/><path d="M42 70h16l-8 14z" fill="#0a7f88"/><path d="M28 44c0-17 9-27 22-27s22 10 22 27c0 9 2 20 6 26-8 3-16 4-28 4s-20-1-28-4c4-6 6-17 6-26Z" fill="#35424f"/><ellipse cx="50" cy="45" rx="14.5" ry="17.5" fill="#e8bd98"/><path d="M35 40c2-11 8-15 15-15s13 4 15 15c-6-5-10-7-15-7s-9 2-15 7Z" fill="#35424f"/></svg></span>`;
  S.authority = [
    phone(
      nav('حجز موعد') +
        `<div class="bd g16"><div class="k r g14" data-p="1">${docPic(68)}<div class="c g2"><b class="t18">د. نورة العتيبي</b><span class="t14 mu" data-p="2">طبيبة جلدية</span></div></div>
          <b class="t16">اختر اليوم</b>${days}<b class="t16">اختر الوقت</b><div class="r g8">${slot('4:30')}${slot('5:00')}${slot('5:30', 1)}${slot('6:00')}</div>
          <div class="k r sb"><span class="t15">سعر الكشف</span><b class="t18">${sar(250)}</b></div>
          <span class="t14 mu" data-p="3">خدماتنا الطبية على أعلى مستوى من الجودة.</span></div>
        <div class="fx"><div class="bt">احجز الموعد</div></div>`,
      { app: 'rfq', label: 'قبل: اسم الطبيبة بدون أي مؤهلات' }
    ),
    phone(
      nav('حجز موعد') +
        `<div class="bd g14"><div class="r g14 as">${docPic(86)}<div class="c g4 f1"><b class="t20">د. نورة العتيبي</b><span class="t14" data-p="1"><b>استشارية جلدية</b>، 14 سنة خبرة</span><span class="r g4 t13 ac b6" data-p="2">${ic('seal-check.fill', 18)} ترخيص رقم <span class="num">1182-409</span></span></div></div>
          <div class="ls"><div>${ic('graduation-cap', 22)}<span class="t14 f1">زمالة أمراض الجلد، البورد السعودي</span></div><div data-p="3">${ic('first-aid-kit', 22)}<span class="t14 f1">تعالج أكثر: حب الشباب، الإكزيما، التصبغات</span></div></div>
          ${days}<div class="r g8">${slot('4:30')}${slot('5:00')}${slot('5:30', 1)}${slot('6:00')}</div>
          <div class="ka c g4" data-p="4"><b class="t15">قبل موعدك</b><span class="t14">«لا تحط كريم على المنطقة من الليلة، عشان أشوفها على طبيعتها.»</span><span class="t13 mu">كتبتها د. نورة، نوفمبر 2026</span></div>
          <div class="r sb t14"><span class="mu">سعر الكشف شامل المتابعة الأولى</span><b class="t16">${sar(250)}</b></div></div>
        <div class="fx"><div class="bt">احجز الأحد 5:30 م</div></div>`,
      { app: 'rfq', label: 'بعد: استشارية، 14 سنة خبرة، ترخيص ونصيحة طبية' }
    ),
  ];

  /* ------------------------------------------------ 20. الندرة — مقعد */
  const seats = (() => {
    let o = ''; const free = new Set(['2-3', '2-4', '3-9', '4-1', '4-2', '4-10', '5-5', '1-9', '5-7', '6-0', '6-11', '6-12', '7-3', '7-8']);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 13; c++) { if (c === 6 && r < 7 && r > 4) continue; const f = free.has(`${r}-${c}`); o += `<rect x="${12 + c * 24 + (c > 6 ? 6 : 0)}" y="${34 + r * 20 - Math.sin((c / 12) * Math.PI) * -8}" width="17" height="14" rx="4" fill="${f ? '#b3215a' : '#e2d7dc'}"/>`; }
    return `<svg viewBox="0 0 342 206" width="100%" aria-hidden="true"><path d="M70 16q101 18 202 0" fill="none" stroke="#b9a7af" stroke-width="5" stroke-linecap="round"/>${o}</svg>`;
  })();
  const ev = (b, foot, label) => phone(`<div class="rel" style="height:232px;flex:none">${img('talk', 'height:100%;border-radius:0')}<div class="shade" style="background:linear-gradient(rgba(8,12,20,.45),transparent 40%)"></div></div><div class="bd g14" style="padding-top:16px">${b}</div>${foot}`, { app: 'mqd', over: true, lite: true, label });
  S.scarcity = [
    ev(`<div class="c g4"><b class="t22">ملتقى مصممي الواجهات</b><span class="t14 mu">واجهة الرياض، الأحد 3 يناير، 6:30 م</span></div>
        <div class="ls"><div data-p="1">${ic('ticket', 22)}<span class="t15 f1">التذاكر</span><b class="t15 ok">متوفرة</b></div><div data-p="2">${ic('calendar-blank', 22)}<span class="t15 f1">التسجيل</span><span class="t15 mu">مفتوح</span></div><div>${ic('users-three', 22)}<span class="t15 f1">المتحدثون</span><span class="t15 mu">6</span></div></div>
        <span class="t14 mu" style="line-height:1.85">لقاء سنوي يجمع مصممي الواجهات وتجربة المستخدم في جلسات قصيرة وورش عملية ومساحة للتعارف.</span>`,
      `<div class="fx"><div class="r sb"><span class="mu">السعر</span><b class="t18">${sar(120)}</b></div><div class="bt" data-p="3">سجّل</div></div>`, 'قبل: التذاكر متوفرة بدون عدد أو موعد إغلاق'),
    ev(`<div class="c g4"><b class="t22">ملتقى مصممي الواجهات</b><span class="t14 mu">واجهة الرياض، الأحد 3 يناير، 6:30 م</span></div>
        <div class="r sb" data-p="1"><b class="t17 ac">باقي 14 مقعد من 320</b><span class="t12 mu" data-p="4">تحدّث قبل دقيقة</span></div>
        <div class="kl c g8" style="padding:10px 10px 12px" data-p="2">${seats}<div class="r g16 cc t12 mu"><span class="r g6"><i style="width:13px;height:11px;border-radius:3px;background:#b3215a"></i>متاح</span><span class="r g6"><i style="width:13px;height:11px;border-radius:3px;background:#e2d7dc"></i>محجوز</span></div></div>
        <div class="r g8 t14">${ic('clock-countdown', 20)} <span data-p="3">التسجيل يقفل <b>الخميس 31 ديسمبر، 11:59 م</b></span></div>`,
      `<div class="fx"><div class="bt">احجز مقعدك بـ ${sar(120)}</div><div class="ct t13 mu">إذا خلصت المقاعد ننبهك لو أحد ألغى</div></div>`, 'بعد: باقي 14 مقعد من 320 مع خريطة المقاعد'),
  ];

  /* ------------------------------------------------ 21. الجمالية — حصّالة */
  const tx = (i, t, d, a, c) => `<div><span style="display:grid;place-items:center;width:42px;height:42px;border-radius:13px;background:${c}1f;color:${c}">${ic(i, 22)}</span><div class="f1"><b class="t15">${t}</b><div class="t13 mu">${d}</div></div><b class="t15">${sar(a)}</b></div>`;
  S.aesthetic = [
    phone(
      `<div style="background:#1c7ed6;color:#fff;padding:7px 12px;display:flex;justify-content:space-between;align-items:center;font-family:Tahoma,sans-serif"><b style="font-size:19px;font-weight:700">حسابي</b><span style="font-size:12px;text-decoration:underline">تسجيل خروج</span></div>
       <div class="bd" style="padding:8px 7px;gap:7px;font-family:Tahoma,sans-serif;background:#f0f0f0">
         <div data-p="1" style="background:#ffe066;border:2px solid #f08c00;padding:6px;font-size:13px;color:#5c2d00">مرحباً ريم الحربي !! رصيدك هو <b style="font-size:16px;color:#c92a2a">14250.75 ريال</b> بتاريخ 24/12/2026</div>
         <div style="display:flex;gap:4px">${[['تحويل', '#2f9e44'], ['سداد', '#e8590c'], ['كشف حساب', '#7048e8'], ['بطاقات', '#c2255c']].map(([t, c]) => `<span style="flex:1;background:${c};color:#fff;text-align:center;font-size:12.5px;padding:9px 2px;border-radius:3px">${t}</span>`).join('')}</div>
         <table data-p="2" style="width:100%;border-collapse:collapse;font-size:11.5px;background:#fff">${[['العملية', 'التاريخ', 'المبلغ', 'الرصيد'], ['شراء 8841 POS', '24/12/26', '-86.50', '14250.75'], ['شراء 1170 POS', '23/12/26', '-212.00', '14337.25'], ['سداد فاتورة كهرباء', '22/12/26', '-318.40', '14549.25'], ['تحويل وارد', '21/12/26', '+1200.00', '14867.65'], ['شراء 5521 POS', '20/12/26', '-19.00', '13667.65'], ['شراء 7730 POS', '19/12/26', '-64.25', '13686.65'], ['سحب نقدي', '18/12/26', '-500.00', '13750.90'], ['شراء 9012 POS', '17/12/26', '-41.00', '14250.90']].map((r, i) => `<tr>${r.map((c) => `<td style="border:1px solid #999;padding:6px 3px;${i ? '' : 'background:#d0ebff;font-weight:700'}">${c.replace(/^[+-]/, '\u200e$&')}</td>`).join('')}</tr>`).join('')}</table>
         <div data-p="3" style="background:#d3f9d8;border:1px dashed #2f9e44;padding:7px;font-size:12px;text-align:center;color:#1b5e20">تم سحب 6231.15 هذا الشهر من أصل 9000</div>
         <div style="font-size:11px;color:#777;text-align:center">جميع الحقوق محفوظة | الشروط | اتصل بنا</div></div>`,
      { app: 'has', label: 'قبل: شاشة حساب بنكي بألوان ومسافات عشوائية' }
    ),
    phone(
      `<div class="bd g16" style="padding-top:8px"><div class="r sb"><div class="r g10"><span class="av">ر</span><div class="c g0"><span class="t13 mu">مساء الخير</span><b class="t16">ريم الحربي</b></div></div>${ic('bell', 25)}</div>
        <div class="c g16" style="background:var(--ac);color:#fff;border-radius:24px;padding:20px"><div class="c g0" data-p="1"><span class="t14" style="opacity:.78">رصيدك</span><b class="t44 dsp">${sar('14,250')}</b></div>
          <div class="r sb">${[['paper-plane-tilt', 'تحويل'], ['receipt', 'سداد'], ['file-text', 'كشف'], ['credit-card', 'بطاقات']].map(([i, t]) => `<div class="c g6 ct" style="align-items:center"><span style="display:grid;place-items:center;width:50px;height:50px;border-radius:17px;background:rgba(255,255,255,.14)">${ic(i, 23)}</span><span class="t13">${t}</span></div>`).join('')}</div></div>
        <div class="kl c g8" data-p="3"><div class="r sb"><b class="t15">صرف ديسمبر</b><span class="t14"><b>${sar('6,231')}</b> <span class="mu">من 9,000</span></span></div><div class="pb"><i style="width:69%;background:#1f8a5b"></i></div><span class="t13 mu">على المسار، باقي 7 أيام</span></div>
        <div class="c g4" data-p="2"><b class="t16">آخر العمليات</b><div class="ls" style="background:none">${tx('shopping-cart', 'بقالة الحي', 'اليوم', '86', '#0f6a50')}${tx('hamburger', 'برجر الحارة', 'أمس', '212', '#d9441f')}${tx('lightning', 'فاتورة الكهرباء', 'الثلاثاء', '318', '#8f6400')}</div></div>
      </div>${tabs([['house', 'الرئيسية'], ['chart-pie-slice', 'المصروف'], ['piggy-bank', 'الادخار'], ['user', 'حسابي']], 0)}`,
      { app: 'has', label: 'بعد: نفس البيانات بتسلسل بصري ومسافات ثابتة' }
    ),
  ];

  /* ------------------------------------------------ 22. الخط الأحمر — مسمع */
  S.ethics = [
    phone(
      nav('', { back: 'x' }) +
        `<div class="bd g14 ct" style="align-items:center">
          <div style="display:grid;place-items:center;width:96px;height:96px;border-radius:50%;background:#3a1726;color:#ff8ba0;margin-top:14px">${ic('heart-break.fill', 48)}</div>
          <b class="t26 dsp" data-p="1">لا تتركنا!</b>
          <span class="t15 mu">بتخسر 3,000 برنامج وكل قوائمك وذكرياتك معنا. متأكد إنك تبغى تضيّع كل هذا؟</span>
          <div class="k t14" style="align-self:stretch" data-p="3">لإلغاء الاشتراك اتصل بخدمة العملاء، من الأحد إلى الخميس، 9 صباحاً إلى 12 ظهراً.</div>
        </div>
        <div class="fx n" style="gap:14px"><div class="bt">أبغى أكمل وأستمتع</div><div class="ct" data-p="2" style="font-size:12px;color:#6d5f7d">لا، ما يهمني أطوّر نفسي</div></div>`,
      { app: 'msm', label: 'خادع: شاشة إلغاء تحرج المستخدم وتخفي المخرج' }
    ),
    phone(
      nav('إلغاء الاشتراك') +
        `<div class="bd g16">
          <div class="c g4"><b class="t22">تبغى تلغي «مسمع بلس»؟</b><span class="t15 mu" data-p="2">يستمر اشتراكك لين 12 يناير 2027، وبعدها ما ينخصم شيء.</span></div>
          <div class="ls"><div>${ic('check-circle', 22)}<span class="t15 f1">قوائمك ومكتبتك تبقى عندك</span></div><div>${ic('check-circle', 22)}<span class="t15 f1">تسمع مجاناً مع إعلانات</span></div><div>${ic('minus-circle', 22)}<span class="t15 f1">يوقف التحميل بدون نت</span></div></div>
          <div class="k r g12" data-p="3">${ic('pause-circle', 28)}<div class="f1"><b class="t15">أو وقّفه شهرين</b><div class="t13 mu">يرجع تلقائياً، ونذكّرك قبلها بأسبوع</div></div><span class="bt s t">أوقف</span></div>
          <div class="c g8"><span class="t14 mu">ليش تلغي؟ (اختياري)</span><div class="r wr g8">${['السعر', 'ما أستخدمه', 'مشكلة تقنية', 'سبب ثاني'].map((t) => `<span class="ch">${t}</span>`).join('')}</div></div>
        </div><div class="fx n" data-p="1"><div class="bt">ألغِ الاشتراك</div><div class="bt o">خلّه مثل ما هو</div></div>`,
      { app: 'msm', label: 'نزيه: إلغاء واضح من نفس المكان' }
    ),
  ];
})();
