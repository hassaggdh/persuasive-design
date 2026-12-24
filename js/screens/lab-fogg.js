/* شاشات نشاط «شخّص بفوغ» — كل حالة: [الشاشة الحالية, الشاشة بعد إضافة المحفّز المناسب] */
(() => {
  const { ic, sar, img, nav, tabs, stars, ring, phone } = PD.kit;
  const S = PD.screens;
  const appIcon = (i, c) => `<span class="ai" style="background:${c}">${ic(i, 22)}</span>`;

  /* 1. مُيسِّر: فاتورة الكهرباء */
  S['f-bill'] = [
    phone(
      nav('سداد فاتورة') +
        `<div class="bd g14"><div class="c g6"><span class="t14 b5">الجهة</span><div class="fld sb">اختر من القائمة (184 جهة) ${ic('caret-down', 18)}</div></div>
          <div class="c g6"><span class="t14 b5">نوع الخدمة</span><div class="fld sb">اختر نوع الخدمة ${ic('caret-down', 18)}</div></div>
          <div class="c g6" data-p="1"><span class="t14 b5">رقم الحساب</span><div class="fld">أدخل 11 رقم كما في الفاتورة</div></div>
          <div class="c g6"><span class="t14 b5">رقم العداد</span><div class="fld">أدخل رقم العداد</div></div>
          <div class="c g6"><span class="t14 b5">المبلغ</span><div class="fld">0.00</div></div></div>
        <div class="fx"><div class="bt x">متابعة</div></div>`,
      { app: 'has', label: 'سداد فاتورة: خمس حقول منها رقم حساب من 11 خانة' }
    ),
    phone(
      nav('سداد فاتورة') +
        `<div class="bd g16"><div class="c g14" data-p="1" style="background:var(--ac);color:#fff;border-radius:24px;padding:20px"><div class="r g12"><span style="display:grid;place-items:center;width:48px;height:48px;border-radius:15px;background:rgba(255,255,255,.14)">${ic('lightning.fill', 26)}</span><div class="f1"><b class="t16">كهرباء البيت</b><div class="t13" style="opacity:.8">لقيناها برقم جوالك</div></div></div><b class="t44 dsp">${sar(318)}</b><span class="t14" style="opacity:.85">آخر موعد الجمعة 25 ديسمبر</span></div>
          <div class="ls"><div>${ic('repeat', 22)}<span class="t15 f1">سددها تلقائياً كل شهر</span><span class="sw"></span></div><div>${ic('scan', 22)}<span class="t15 f1">صوّر فاتورة ثانية</span>${ic('caret-left', 18)}</div></div></div>
        <div class="fx"><div class="bt">سدد ${sar(318)}</div></div>`,
      { app: 'has', label: 'سداد فاتورة: الفاتورة جاهزة بزر واحد' }
    ),
  ];

  /* 2. شرارة: التبرع بالدم */
  S['f-blood'] = [
    phone(
      `<div class="lt">التبرع بالدم</div><div class="bd g14"><div class="k r g12">${ic('info', 24)}<span class="t14 f1">التبرع بالدم عمل إنساني نبيل. يمكنك التبرع في أي وقت.</span></div>
        <b class="t16" data-p="1">المراكز القريبة</b><div class="ls">${[['مركز النرجس', '9 دقايق', 'مفتوح لين 11 م'], ['مستشفى الشمال', '14 دقيقة', 'مفتوح لين 10 م'], ['مركز الواحة', '17 دقيقة', 'مفتوح لين 9 م'], ['المدينة الطبية', '22 دقيقة', '24 ساعة'], ['مركز الربوة', '25 دقيقة', 'مفتوح لين 9 م']].map(([a, b, c]) => `<div>${ic('hospital', 24)}<div class="f1"><b class="t15">${a}</b><div class="t13 mu">${b}، ${c}</div></div>${ic('caret-left', 18)}</div>`).join('')}</div></div>
      ${tabs([['house', 'الرئيسية'], ['drop', 'التبرع'], ['calendar-blank', 'مواعيدي'], ['user', 'ملفي']], 1)}`,
      { app: 'rfq', label: 'تطبيق صحي: قائمة مراكز تبرع بالدم' }
    ),
    phone(
      `<div class="bd g16" style="padding-top:12px"><div class="c g12" data-p="1" style="background:#b3202c;color:#fff;border-radius:26px;padding:24px 20px"><div class="r sb"><span class="tg" style="background:rgba(255,255,255,.18);color:#fff">مطلوب الليلة</span>${ic('drop.fill', 34)}</div><b class="dsp num" style="font-size:72px;line-height:1.1;align-self:flex-end">O−</b><b class="t22" style="line-height:1.55">فصيلتك ناقصة في مستشفى الشمال</b><span class="t15" style="opacity:.9">كيس واحد يكفي لين 3 أشخاص.</span></div>
        <div class="k r g12"><span class="ac">${ic('map-pin.fill', 26)}</span><div class="f1"><b class="t15">يبعد عنك 14 دقيقة</b><div class="t13 mu">التبرع نفسه ياخذ 10 دقايق</div></div></div>
        <div class="r g10 t14 mu" style="padding:0 4px">${ic('clock-counter-clockwise', 20)} آخر تبرع لك قبل 5 شهور، تقدر تتبرع الآن.</div></div>
      <div class="fx"><div class="bt" style="background:#b3202c">رايح لهم الحين</div><div class="ct t14 mu">مو اليوم، ذكّرني السبت</div></div>`,
      { app: 'rfq', label: 'تطبيق صحي: فصيلتك مطلوبة الليلة' }
    ),
  ];

  /* 3. إشارة: تجديد الرخصة */
  S['f-license'] = [
    phone(
      `<div class="lt">خدماتي</div><div class="bd g14"><div class="fld g" style="min-height:44px">${ic('magnifying-glass', 20)} ابحث عن خدمة</div>
        <div class="ls">${[['identification-card', 'رخصة القيادة', '28/12/2026'], ['car', 'استمارة المركبة', '14/05/2027'], ['shield-check', 'تأمين المركبة', '02/09/2027'], ['heartbeat', 'التأمين الطبي', '30/06/2027'], ['house-line', 'عقد الإيجار', '01/03/2027'], ['airplane-tilt', 'جواز السفر', '11/11/2031']].map(([i, a, b], k) => `<div ${k ? '' : 'data-p="1"'}>${ic(i, 24)}<div class="f1"><b class="t15">${a}</b><div class="t13 mu">تاريخ الانتهاء <span class="num">${b}</span></div></div>${ic('caret-left', 18)}</div>`).join('')}</div></div>
      ${tabs([['house', 'الرئيسية'], ['files', 'خدماتي'], ['bell', 'الإشعارات'], ['user', 'حسابي']], 1)}`,
      { app: 'mhn', label: 'تطبيق خدمات: رخصة تنتهي قريب وسط قائمة وثائق' }
    ),
    phone(
      `<div class="lk">${img('beach', 'width:100%;height:100%;border-radius:0')}</div>
       <div class="c g0 ct" style="position:relative;z-index:1;padding-top:16px"><span class="t18 b5">الخميس، 24 ديسمبر</span><span class="num dsp" style="font-size:88px;line-height:1.12;font-weight:600">9:41</span></div>
       <div style="position:relative;z-index:1;margin-top:auto;padding:0 12px 120px"><div class="nt" data-p="1" style="flex-direction:column;gap:12px;padding:15px"><div class="r g12 as">${appIcon('identification-card.bold', '#3a3fae')}<div class="f1 c g2"><b class="t17">رخصتك تنتهي الاثنين</b><span class="t14" style="color:#2f3744">الفحص الطبي ساري، والتجديد ياخذ دقيقة.</span></div></div>
         <div class="gr2 g8"><div class="bt s" style="background:#3a3fae;color:#fff;min-height:44px">جدد بـ ${sar(80)}</div><div class="bt s" style="background:#dfe5ea;color:#14181f;min-height:44px">بكرة</div></div></div></div>`,
      { app: 'lock', label: 'إشعار: رخصتك تنتهي الاثنين مع زر تجديد' }
    ),
  ];

  /* 4. مُيسِّر: التطوع */
  S['f-volunteer'] = [
    phone(
      nav('التقديم على التطوع') +
        `<div class="bd g14"><div class="k t14">يرجى إرفاق المستندات التالية بصيغة PDF على ألا يتجاوز حجم الملف 1 ميجا.</div>
          ${['السيرة الذاتية', 'صورة الهوية', 'خطاب تعريف من جهة العمل', 'شهادة حسن سيرة'].map((t, k) => `<div class="c g6" ${k ? '' : 'data-p="1"'}><span class="t14 b5">${t}</span><div class="r cc g8 t14 mu" style="height:58px;border:2px dashed #c4cbb8;border-radius:14px">${ic('upload-simple', 20)} اختر ملف</div></div>`).join('')}
          <div class="c g6"><span class="t14 b5">لماذا ترغب بالتطوع؟</span><div class="fld as" style="min-height:74px;padding-top:12px">لا يقل عن 150 كلمة</div></div></div>
        <div class="fx"><div class="bt x">إرسال الطلب</div></div>`,
      { app: 'gth', label: 'تطوع: أربع ملفات مطلوبة و150 كلمة' }
    ),
    phone(
      `<div class="rel" style="height:250px;flex:none">${img('iftar', 'height:100%;border-radius:0')}</div>
       <div class="bd g16" style="padding-top:18px"><div class="c g2"><b class="t22">توزيع وجبات، حي السلام</b><span class="t14 mu">السبت 26 ديسمبر، 4 إلى 6 م</span></div>
         <div class="ka r g12" data-p="1"><span class="ck" style="width:40px;height:40px">${ic('check.bold', 20)}</span><div class="f1"><b class="t15">بياناتك جاهزة من ملفك</b><div class="t13 mu">الاسم والجوال والهوية الموثّقة</div></div></div>
         <div class="c g8"><b class="t15">وش تحب تسوي؟</b><div class="r wr g8"><span class="ch on">أوزّع</span><span class="ch">أرتّب</span><span class="ch">أسوق</span><span class="ch">أي شيء</span></div></div>
         <span class="r g8 t14 mu">${ic('users-three', 20)} باقي 5 متطوعين ويكتمل الفريق</span></div>
       <div class="fx"><div class="bt">سجّلني</div><div class="ct t13 mu">تقدر تعتذر لين الجمعة</div></div>`,
      { app: 'gth', over: true, lite: true, label: 'تطوع: البيانات جاهزة وزر سجّلني' }
    ),
  ];

  /* 5. شرارة: الادخار */
  S['f-saving'] = [
    phone(
      nav('حصّالتي', { back: '' }) +
        `<div class="bd g16"><div class="k c g2 ct" style="padding:26px"><span class="t14 mu">رصيد الحصّالة</span><b class="t44 dsp">${sar('2,100')}</b></div>
          <div class="ls" data-p="1"><div>${ic('plus-circle', 24)}<span class="t15 f1">إيداع مبلغ</span>${ic('caret-left', 18)}</div><div>${ic('minus-circle', 24)}<span class="t15 f1">سحب مبلغ</span>${ic('caret-left', 18)}</div><div>${ic('list-dashes', 24)}<span class="t15 f1">كشف العمليات</span>${ic('caret-left', 18)}</div><div>${ic('gear-six', 24)}<span class="t15 f1">الإعدادات</span>${ic('caret-left', 18)}</div></div>
          <span class="t14 mu">الادخار المنتظم يساعدك على تحقيق أهدافك المالية.</span></div>${tabs([['house', 'الرئيسية'], ['chart-pie-slice', 'المصروف'], ['piggy-bank', 'الادخار'], ['user', 'حسابي']], 2)}`,
      { app: 'has', label: 'حصالة: رصيد وقائمة عمليات' }
    ),
    phone(
      nav('حصّالتي', { back: '' }) +
        `<div class="bd g16"><div class="k0 rel" style="height:310px" data-p="1">${img('camera', 'height:100%;border-radius:0')}<div class="shade"></div><div class="c g8 wh" style="position:absolute;inset:auto 18px 18px"><b class="t26 dsp">كاميرا سارة</b><div class="pb" style="background:rgba(255,255,255,.28)"><i style="width:81%;background:#ffd166"></i></div><div class="r sb t14"><span>${sar('2,100')} من ${sar('2,600')}</span><b>باقي ${sar(500)}</b></div></div></div>
          <div class="ka c g4"><b class="t16">هذا الأسبوع صرفت أقل بـ ${sar(300)}</b><span class="t14 mu">لو حولتها الحين، تاخذ الكاميرا قبل رحلة يناير.</span></div></div>
        <div class="fx"><div class="bt">حوّل ${sar(300)} للكاميرا</div><div class="ct t14 mu">خلّها في الجاري</div></div>`,
      { app: 'has', label: 'حصالة: هدف كاميرا باقي عليه 500' }
    ),
  ];

  /* 6. إشارة: إتمام الطلب */
  const it = (im, t, d, p) => `<div class="r g12">${img(im, 'width:66px;height:66px')}<div class="c g2 f1"><b class="t15">${t}</b><span class="t13 mu">${d}</span></div><div class="r g10 t15 b6" style="background:var(--card);border-radius:12px;padding:6px 10px">${ic('minus', 15)}1${ic('plus', 15)}</div><b class="t15" style="width:44px;text-align:left">${sar(p)}</b></div>`;
  S['f-cart'] = [
    phone(
      nav('السلة') +
        `<div class="bd g14">${it('burger', 'برجر كلاسيك', 'بدون بصل', 29)}${it('salad', 'سلطة خضراء', 'صوص جانبي', 18)}${it('smoothie', 'سموذي فراولة', 'وسط', 16)}
          <b class="t16">يعجبك بعد؟</b><div class="r g10" data-p="1">${[['donut', 'دونات', 9], ['eclair', 'إكلير', 16], ['pie', 'تارت', 21]].map(([i, t, p]) => `<div class="c g4 fn" style="width:112px">${img(i, 'width:112px;height:100px')}<b class="t14">${t}</b><span class="t13">${sar(p)}</span></div>`).join('')}</div>
          <div class="fld sb">كود الخصم<b class="ac">تطبيق</b></div><div class="fld">ملاحظة للمطعم</div>
          <div class="r sb t14 mu"><span>المجموع الفرعي</span><span>${sar(63)}</span></div></div>
        ${tabs([['house', 'الرئيسية'], ['magnifying-glass', 'بحث'], ['receipt', 'طلباتي'], ['user', 'حسابي']], 0)}`,
      { app: 'zad', label: 'سلة أكل: ما يظهر زر إتمام الطلب' }
    ),
    phone(
      nav('السلة') +
        `<div class="bd g14">${it('burger', 'برجر كلاسيك', 'بدون بصل', 29)}${it('salad', 'سلطة خضراء', 'صوص جانبي', 18)}${it('smoothie', 'سموذي فراولة', 'وسط', 16)}
          <b class="t16">يعجبك بعد؟</b><div class="r g10">${[['donut', 'دونات', 9], ['eclair', 'إكلير', 16], ['pie', 'تارت', 21]].map(([i, t, p]) => `<div class="c g4 fn" style="width:112px">${img(i, 'width:112px;height:100px')}<b class="t14">${t}</b><span class="t13">${sar(p)}</span></div>`).join('')}</div>
          <div class="r g10 t14 mu">${ic('tag', 20)} عندك كود خصم؟</div></div>
        <div class="fx" data-p="1" style="box-shadow:0 -12px 26px -16px rgba(0,0,0,.3)"><div class="r sb t14"><span class="r g6">${ic('moped', 20)} يوصلك 10:10 م</span><span class="mu">شامل التوصيل</span></div><div class="bt sb" style="min-height:58px"><span>اطلب الآن</span><span>${sar(72)}</span></div></div>`,
      { app: 'zad', label: 'سلة أكل: زر اطلب الآن ثابت تحت' }
    ),
  ];
})();
