/* شاشات الوحدات 1–3: فوغ، المحفّزات، القدرة
   كل درس: [قبل, بعد]. وسم data-p="1" يربط العنصر بالنقطة المرقمة في الشرح. */
(() => {
  const { ic, sar, img, nav, tabs, stars, keyboard, ring, phone } = PD.kit;
  const S = PD.screens;

  /* ------------------------------------------------ 1. نموذج فوغ — غيث */
  S.fogg = [
    phone(
      nav('تفاصيل الحملة') +
        `<div class="bd g12">
          <div class="t13 mu">حملة رقم 1182 / 1448هـ</div>
          <div class="t17 b6">مشروع إفطار الصائمين الموسمي</div>
          <p class="t14 mu" data-p="1">يهدف المشروع إلى توفير وجبات الإفطار للفئات المستهدفة وفق الضوابط والمعايير المعتمدة، بالتنسيق مع الجهات ذات العلاقة، وذلك ضمن خطة البرامج الموسمية للعام الحالي في عدد من المناطق.</p>
          <div class="hr"></div>
          <div class="c g12" data-p="2">
            <div class="c"><span class="t13 b5">مبلغ التبرع</span><div class="fld">أدخل المبلغ بالأرقام</div></div>
            <div class="c"><span class="t13 b5">طريقة الدفع</span><div class="fld sb">اختر من القائمة ${ic('caret-down', 18)}</div></div>
            <div class="c"><span class="t13 b5">رقم الهوية</span><div class="fld">10 أرقام</div></div>
          </div>
          <div class="r g8"><span class="cb"></span><span class="t13 mu">أقر بصحة البيانات المدخلة أعلاه</span></div>
          <div class="ct t14 mu" style="margin-top:4px"><span data-p="3" style="padding:6px 18px">إرسال</span></div>
        </div>`,
      { app: 'gth', label: 'قبل: صفحة تبرع فيها نص رسمي وحقول فاضية' }
    ),
    phone(
      `<div class="rel" style="height:318px;flex:none">${img('iftar', 'height:100%;border-radius:0')}<div class="shade"></div>
          <div class="c g6 wh" style="position:absolute;inset:auto 20px 18px" data-p="1">
            <span class="t26 dsp">وجبة إفطار بـ 15 ريال</span>
            <span class="t14">توصل سفرة الحي قبل أذان المغرب، ونرسل لك صورة التوزيع.</span>
          </div></div>
        <div class="bd g16" style="padding-top:18px">
          <div class="c g8">
            <div class="r sb t14"><b>8,420 وجبة</b><span class="mu">من 10,000</span></div>
            <div class="pb"><i style="width:84%"></i></div>
          </div>
          <div class="c g8" data-p="2">
            <b class="t15">كم وجبة؟</b>
            <div class="gr3">
              <div class="kl ct" style="padding:12px 6px"><div class="t17 b6">${sar(15)}</div><div class="t13 mu">وجبة</div></div>
              <div class="ka ct" style="padding:12px 6px;box-shadow:0 0 0 2px var(--ac)"><div class="t17 b6 ac">${sar(45)}</div><div class="t13 ac">3 وجبات</div></div>
              <div class="kl ct" style="padding:12px 6px"><div class="t17 b6">${sar(150)}</div><div class="t13 mu">10 وجبات</div></div>
            </div>
          </div>
          <div class="r g8 t13 mu">${ic('repeat', 18)} كررها كل جمعة <span class="sw" style="margin-inline-start:auto"></span></div>
          <div class="k r g0 as" style="padding:12px 6px">${[['cooking-pot', 'العصر', 'تنطبخ الوجبة'], ['moped', 'قبل المغرب', 'توصل السفرة'], ['image', 'العشاء', 'توصلك الصورة']].map((x) => `<div class="c g2 ct f1" style="align-items:center"><span class="ac">${ic(x[0], 24)}</span><b class="t13">${x[1]}</b><span class="t12 mu">${x[2]}</span></div>`).join('')}</div>
        </div>
        <div class="fx"><div class="bt" data-p="3">تبرّع بـ ${sar(45)}</div><div class="ct t13 mu">Apple Pay · بدون تسجيل</div></div>`,
      { app: 'gth', over: true, lite: true, label: 'بعد: وجبة إفطار بـ 15 ريال مع مبالغ جاهزة وزر واضح' }
    ),
  ];

  /* ------------------------------------------------ 2. الشرارة — وتيرة */
  const WTABS = [['house', 'اليوم'], ['barbell', 'التمارين'], ['chart-bar', 'تقدمي'], ['user', 'حسابي']];
  const wrow = (i, t, d) => `<div>${ic(i, 24)}<div class="f1"><b class="t15">${t}</b><div class="t13 mu">${d}</div></div>${ic('caret-left', 18)}</div>`;
  S.spark = [
    phone(
      `<div class="lt">اليوم</div><div class="bd">
        <div class="k" data-p="1"><b class="t16">لا تنسَ تمرينك</b><div class="t14 mu">حافظ على نشاطك ولياقتك.</div></div>
        <b class="t15" data-p="2">كل التمارين</b>
        <div class="ls" data-p="3">${[
          ['person-simple-run', 'جري خارجي', '30 دقيقة'], ['barbell', 'تمارين مقاومة', '45 دقيقة'], ['person-simple-bike', 'دراجة ثابتة', '40 دقيقة'],
          ['person-simple-swim', 'سباحة', '30 دقيقة'], ['person-simple-tai-chi', 'إطالة ومرونة', '20 دقيقة'], ['person-simple-walk', 'مشي سريع', '35 دقيقة']].map((a) => wrow(...a)).join('')}</div>
      </div>${tabs(WTABS, 0)}`,
      { app: 'wat', label: 'قبل: تذكير عام وقائمة تمارين متشابهة' }
    ),
    phone(
      `<div class="bd g16" style="padding-top:10px">
        <div class="r sb"><div class="c g0"><span class="t13 mu">الجمعة، 25 ديسمبر</span><b class="t20 dsp">هلا سعود</b></div><span class="av">س</span></div>
        <div class="r g16" data-p="1">${ring(86, 132, 13, '#ff7d1f', '#2a313c', '<div class="t44 dsp" style="line-height:1.1">6</div><div class="t12 mu">أيام متتالية</div>')}
          <div class="c g8 f1"><b class="t20" style="line-height:1.5">باقي اليوم ويكتمل أسبوعك</b>
          <div class="r g4">${['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'].map((d, k) => `<div class="c g4 ct" style="flex:1"><span class="t11 mu">${d}</span><span class="ck ${k > 5 ? 'e' : ''}" style="width:22px;height:22px;margin:auto">${k > 5 ? '' : ic('check.bold', 12)}</span></div>`).join('')}</div></div></div>
        <div class="k0 rel" style="height:296px" data-p="2">${img('run-grey', 'height:100%;border-radius:0')}<div class="shade"></div>
          <span class="tg" style="position:absolute;top:14px;right:14px;background:#fff;color:#14181f">${ic('timer.bold', 14)} 12 دقيقة بس</span>
          <div class="c g2 wh" style="position:absolute;inset:auto 16px 14px"><b class="t20">جري خفيف حول الحي</b><span class="t14">نفس مسار الثلاثاء، 1.6 كم</span></div></div>
        <div class="bt" data-p="3">${ic('play.fill', 18)} ابدأ الحين</div>
        <div class="ct t14 mu">ما عندك وقت؟ <b class="ac">سوّها 5 دقايق</b></div>
      </div>${tabs(WTABS, 0)}`,
      { app: 'wat', label: 'بعد: 6 أيام متتالية وتمرين 12 دقيقة بزر واحد' }
    ),
  ];

  /* ------------------------------------------------ 3. المُيسِّر — رفّ */
  S.facilitator = [
    phone(
      nav('إنشاء حساب') +
        `<div class="bd g12">
          <div class="r g4" data-p="2">${['الحساب', 'العنوان', 'الشحن', 'الدفع', 'التأكيد'].map((t, k) => `<div class="c g4 ct f1"><span class="t12 b6" style="width:24px;height:24px;line-height:24px;border-radius:50%;margin:auto;background:${k ? 'var(--card)' : 'var(--ac)'};color:${k ? 'var(--mu)' : '#fff'}">${k + 1}</span><span class="t11 ${k ? 'mu' : 'b6'}">${t}</span></div>`).join('')}</div>
          <div class="k t14" data-p="1">لإتمام الشراء لازم تنشئ حساب أول. <b class="ac">عندي حساب</b></div>
          <div class="gr2"><div class="fld">الاسم الأول</div><div class="fld">اسم العائلة</div></div>
          <div class="fld on" data-p="3">رقم الجوال<span style="width:2px;height:22px;background:var(--ac)"></span></div>
          <div class="fld">البريد الإلكتروني</div>
          <div class="fld sb">كلمة المرور ${ic('eye', 20)}</div>
          <div class="fld sb">تأكيد كلمة المرور ${ic('eye', 20)}</div>
        </div>${keyboard()}`,
      { app: 'raf', label: 'قبل: إنشاء حساب إجباري قبل الشراء' }
    ),
    phone(
      nav('إتمام الطلب') +
        `<div class="bd g12">
          <div class="r g12">${img('run-blue', 'width:72px;height:72px')}<div class="c g2 f1"><b class="t15">حذاء جري تريل</b><span class="t13 mu">مقاس 42 · أزرق</span></div><b>${sar(299)}</b></div>
          <div class="ls" data-p="2">
            <div>${ic('map-pin', 22)}<div class="f1"><b class="t15">البيت</b><div class="t13 mu">حي النرجس، شارع 14، الرياض</div></div><span class="t13 b6 ac">تغيير</span></div>
            <div>${ic('truck', 22)}<div class="f1"><b class="t15">السبت 26 ديسمبر</b><div class="t13 mu">بين 4 و8 مساءً</div></div><span class="t13 b6 ok">مجاني</span></div>
          </div>
          <b class="t15">الدفع</b>
          <div class="ls" data-p="3">
            <div>${ic('contactless-payment', 22)}<b class="t15 f1">Apple Pay</b><span class="rb on"></span></div>
            <div>${ic('credit-card', 22)}<span class="t15 f1">مدى تنتهي بـ <span class="num">4417</span></span><span class="rb"></span></div>
            <div>${ic('money', 22)}<span class="t15 f1">نقداً عند الاستلام</span><span class="rb"></span></div>
          </div>
          <div class="r sb" data-p="4"><span class="t14 mu">الإجمالي شامل الضريبة والتوصيل</span><b class="t18">${sar(299)}</b></div>
          <div class="r g8 t13 mu">${ic('arrow-counter-clockwise', 18)} إرجاع مجاني خلال 14 يوم من الاستلام</div>
        </div>
        <div class="fx"><div class="bt d">ادفع بـ Apple Pay</div><div class="ct t13 mu" data-p="1">تكمّل كزائر، والحساب اختياري بعد الطلب</div></div>`,
      { app: 'raf', label: 'بعد: صفحة دفع واحدة بعنوان جاهز وبدون حساب' }
    ),
  ];

  /* ------------------------------------------------ 4. الإشارة — رِفق (شاشة القفل) */
  const lock = (inner, label) =>
    phone(
      `<div class="lk">${img('city', 'width:100%;height:100%;border-radius:0')}</div>
       <div class="c g0 ct" style="position:relative;z-index:1;padding-top:16px"><span class="t18 b5">الخميس، 24 ديسمبر</span><span class="num dsp" style="font-size:88px;line-height:1.12;font-weight:600">9:41</span></div>
       <div class="c g8" style="position:relative;z-index:1;margin-top:auto;padding:0 12px 112px">${inner}</div>
       <div class="r sb" style="position:absolute;z-index:1;bottom:42px;inset-inline:46px">${[ic('flashlight.fill', 24), ic('camera.fill', 24)].map((i) => `<span style="display:grid;place-items:center;width:50px;height:50px;border-radius:50%;background:rgba(120,140,180,.32)">${i}</span>`).join('')}</div>`,
      { app: 'lock', label }
    );
  const rfqIcon = `<span class="ai" style="background:#0a7f88">${ic('heartbeat.bold', 22)}</span>`;
  const note = (t, b, time, p = '') => `<div class="nt" ${p}>${rfqIcon}<div class="f1 c g0"><div class="r sb"><b class="t15">${t}</b><span class="t12" style="color:#5b6472">${time}</span></div><span class="t14" style="color:#2f3744">${b}</span></div></div>`;
  S.signal = [
    lock(
      note('رِفق', 'عروض نهاية السنة على جلسات الليزر. خصم \u200e30%.', 'الآن', 'data-p="2"') +
        note('رِفق', 'لديك تحديث جديد في التطبيق. افتح التطبيق لعرض التفاصيل.', 'قبل ساعة', 'data-p="1"') +
        note('رِفق', 'يسعدنا تقييمك لتجربتك معنا.', 'أمس', 'data-p="3"'),
      'قبل: ثلاث إشعارات عامة من تطبيق العيادة'
    ),
    lock(
      `<div class="nt" style="flex-direction:column;gap:12px;padding:15px">
        <div class="r g12 as">${rfqIcon}<div class="f1 c g2"><div class="r sb"><b class="t17" data-p="1">موعدك بكرة 5:30 م</b><span class="t12" style="color:#5b6472">الآن</span></div>
        <span class="t14" style="color:#2f3744">د. نورة العتيبي، عيادة الجلدية.<br>فرع النرجس يبعد عنك 14 دقيقة.</span></div></div>
        <div class="gr2 g8" data-p="2"><div class="bt s" style="background:#0a7f88;color:#fff;min-height:44px">أكّد الحضور</div><div class="bt s" style="background:#dfe5ea;color:#14181f;min-height:44px">غيّر الموعد</div></div>
      </div>
      <div class="ct t13" data-p="3" style="opacity:.95">لا توجد إشعارات أقدم</div>`,
      'بعد: إشعار واحد بموعد بكرة وزرّين'
    ),
  ];

  /* ------------------------------------------------ 5. قانون هيك — زوّادة */
  const ZTABS = [['house', 'الرئيسية'], ['magnifying-glass', 'بحث'], ['receipt', 'طلباتي'], ['user', 'حسابي']];
  const loc = `<div class="r sb"><div class="c g0"><span class="t12 mu">التوصيل إلى</span><span class="r g4"><b class="t16">البيت، حي النرجس</b>${ic('caret-down.bold', 14)}</span></div><span class="rel">${ic('shopping-bag', 26)}</span></div>`;
  const sfield = `<div class="fld g" style="min-height:44px">${ic('magnifying-glass', 20)} مطعم أو طبق</div>`;
  const rest = (im, n, m) => `<div class="c g4">${img(im, 'height:104px')}<b class="t13">${n}</b><span class="t12 mu">${m}</span></div>`;
  S.hick = [
    phone(
      `<div class="bd g10">${loc}${sfield}
        <div class="r wr g6" data-p="1">${'الكل,برجر,بيتزا,شاورما,مشويات,سوشي,بحري,صحي,حلويات,قهوة,معجنات,فطور,هندي,إيطالي,عصائر,باستا,كبسة'.split(',').map((t) => `<span class="ch" style="height:31px;padding:0 11px;font-size:13px">${t}</span>`).join('')}</div>
        <div class="r wr g6" data-p="2">${'الأقرب,التقييم,السعر,وقت التوصيل,عروض,نوع المطبخ'.split(',').map((t) => `<span class="ch o" style="height:31px;padding:0 10px;font-size:13px">${t} ${ic('caret-down', 12)}</span>`).join('')}</div>
        <div class="r sb"><b class="t15">كل المطاعم</b><span class="t13 mu">248 مطعم</span></div>
        <div class="gr2" data-p="3" style="gap:10px 12px">${rest('burger', 'برجر الحارة', '4.6 · 25–35 د')}${rest('rice', 'مطبخ أم خالد', '4.5 · 30–40 د')}${rest('salad', 'ورقة خضراء', '4.4 · 20–30 د')}${rest('waffle', 'وافل كورنر', '4.3 · 25–35 د')}</div>
      </div>${tabs(ZTABS, 0)}`,
      { app: 'zad', label: 'قبل: تصنيفات وفلاتر كثيرة ومطاعم متشابهة' }
    ),
    phone(
      `<div class="bd g14">${loc}${sfield}
        <div class="ka r g12" data-p="1">${img('burger', 'width:76px;height:76px')}<div class="c g2 f1"><span class="t12 b6 ac">طلبك المعتاد</span><b class="t15">برجر كلاسيك وبطاطس</b><span class="t13 mu">يوصلك 10:10 تقريباً</span></div><span class="bt s">اطلبه</span></div>
        <div class="r sb" data-p="2">${[['burger', 'برجر'], ['vegan', 'صحي'], ['eclair', 'حلى'], ['coffee', 'قهوة']].map(([i, t]) => `<div class="c g6 ct" style="width:66px">${img(i, 'width:66px;height:66px;border-radius:50%')}<span class="t13 b5">${t}</span></div>`).join('')}<div class="c g6 ct" style="width:52px"><span style="display:grid;place-items:center;width:52px;height:66px;color:var(--ac)">${ic('squares-four', 26)}</span><span class="t13 b5 ac">الكل</span></div></div>
        <b class="t17">الأكثر طلباً حولك</b>
        <div class="c g8" data-p="3"><div class="rel">${img('vegan', 'height:226px;border-radius:16px')}<span class="tg" style="position:absolute;top:12px;right:12px;background:#fff;color:#14181f">اختيارنا اليوم</span></div>
          <div class="r sb"><b class="t16">بول الخضار والحمص</b><b>${sar(34)}</b></div><div class="r g6 t13 mu">${ic('star.fill', 14)} 4.8 · ورقة خضراء · 20 دقيقة</div></div>
      </div>${tabs(ZTABS, 0)}`,
      { app: 'zad', label: 'بعد: طلب معتاد وأربع تصنيفات واختيار مميز' }
    ),
  ];

  /* ------------------------------------------------ 6. الخيار الافتراضي — حصّالة */
  S.default = [
    phone(
      nav('خطة الادخار', { end: 'question' }) +
        `<div class="bd g16">
          <div class="c g2"><span class="t22 b6">جهّز خطتك</span><span class="t14 mu">عبّي كل الحقول عشان نفعّل الادخار التلقائي.</span></div>
          <div class="c g12" data-p="2">
            <div class="c g6" data-p="1"><span class="t14 b5">نسبة الادخار من الراتب</span><div class="fld sb">أدخل نسبة من 1 إلى 50<span>%</span></div></div>
            <div class="c g6"><span class="t14 b5">يوم الخصم</span><div class="fld sb">اختر يوم ${ic('calendar-blank', 20)}</div></div>
            <div class="c g6"><span class="t14 b5">نوع المحفظة</span><div class="fld sb">اختر نوع المحفظة ${ic('caret-down', 18)}</div></div>
            <div class="c g6"><span class="t14 b5">هدف الادخار</span><div class="fld sb">اختر الهدف ${ic('caret-down', 18)}</div></div>
          </div>
          <div class="r g8 t13 no">${ic('warning-circle', 18)} باقي 4 حقول مطلوبة</div>
        </div><div class="fx"><div class="bt x" data-p="3">متابعة</div></div>`,
      { app: 'has', label: 'قبل: خطة ادخار بحقول فاضية' }
    ),
    phone(
      nav('خطة الادخار', { end: 'question' }) +
        `<div class="bd g16">
          <div class="c g2"><span class="t22 b6">خطتك جاهزة</span><span class="t14 mu" data-p="4">عدّل أي شيء الآن، أو بعدين من الإعدادات.</span></div>
          <div class="c g8" data-p="1"><div class="r sb"><b class="t15">من كل راتب</b><span class="tg">موصى به للبداية</span></div>
            <div class="r g8">${['5%', '10%', '15%', '20%'].map((t, k) => `<span class="f1 ct b6 num" style="height:48px;line-height:48px;border-radius:13px;${k === 1 ? 'background:var(--ac);color:#fff' : 'background:var(--card)'}">${t}</span>`).join('')}</div></div>
          <div class="ls" data-p="2">
            <div>${ic('calendar-check', 22)}<div class="f1"><b class="t15">يوم 27</b><div class="t13 mu">مع نزول راتبك</div></div><span class="t13 b6 ac">تغيير</span></div>
            <div>${ic('scales', 22)}<div class="f1"><b class="t15">محفظة متوازنة</b><div class="t13 mu">مخاطرة متوسطة</div></div><span class="t13 b6 ac">تغيير</span></div>
          </div>
          <div class="ka c g8" data-p="3"><span class="t14 mu">بعد سنة يصير عندك تقريباً</span><b class="t32 dsp ac">${sar('9,600')}</b>
            <svg viewBox="0 0 320 74" width="100%" height="74" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<rect x="${298 - i * 27}" y="${66 - i * 5.2}" width="17" height="${8 + i * 5.2}" rx="5" fill="#16305c" opacity="${0.28 + i * 0.065}"/>`).join('')}</svg>
            <span class="t12 mu">800 شهرياً، بدون حساب الأرباح</span></div>
        </div><div class="fx"><div class="bt">ابدأ بهذي الخطة</div></div>`,
      { app: 'has', label: 'بعد: خطة ادخار معبّأة مسبقاً وقابلة للتغيير' }
    ),
  ];

  /* ------------------------------------------------ 7. التخصيص — مسمع */
  const MTABS = [['house', 'الرئيسية'], ['magnifying-glass', 'اكتشف'], ['books', 'مكتبتي'], ['user', 'حسابي']];
  const cover = (im, t, c, s = 104, f = 15) => `<div class="rel ov fn" style="width:${s}px;height:${s}px;border-radius:12px">${img(im, 'width:100%;height:100%;border-radius:0')}<div style="position:absolute;inset:0;background:${c};mix-blend-mode:multiply;opacity:.72"></div><b class="dsp wh" style="position:absolute;inset:auto 9px 8px;font-size:${f}px;line-height:1.35">${t}</b></div>`;
  const alpha = (im, t, c, d) => `<div>${cover(im, '', c, 52)}<div class="f1"><b class="t15">${t}</b><div class="t13 mu">${d}</div></div>${ic('plus-circle', 24)}</div>`;
  S.personal = [
    phone(
      `<div class="lt">الرئيسية</div><div class="bd">
        <div class="k r g12" data-p="2"><div class="f1"><b class="t16">جديد المنصة</b><div class="t13 mu">أكثر من 3,000 برنامج في مكان واحد.</div></div>${ic('megaphone', 26)}</div>
        <div class="r sb" data-p="3"><b class="t16">كل البرامج</b><span class="t13 mu">مرتبة أبجدياً</span></div>
        <div class="ls" data-p="1">${alpha('beach', 'أثر البحر', '#1f4e79', '64 حلقة')}${alpha('honey', 'أصل الحكاية', '#a86a12', '120 حلقة')}${alpha('desk', 'بداية مشروع', '#7a3b52', '38 حلقة')}${alpha('city', 'بعد العشاء', '#243a8f', '212 حلقة')}${alpha('swatch', 'تاريخ اللون', '#8b1e3f', '27 حلقة')}${alpha('palm', 'تنفّس', '#1d5b3a', '90 حلقة')}</div>
      </div>${tabs(MTABS, 0)}`,
      { app: 'msm', label: 'قبل: قائمة برامج أبجدية للجميع' }
    ),
    phone(
      `<div class="bd g16" style="padding-top:8px">
        <div class="r sb"><b class="t22 dsp">مساء الخير يا ريم</b>${ic('bell', 25)}</div>
        <div class="k c g12" data-p="1"><div class="r g12">${cover('coffee', 'فنجان تصميم', '#6b3410', 92, 14)}<div class="c g2 f1"><span class="t12 b6 ac">كمّلي آخر حلقة</span><b class="t15" style="line-height:1.5">كيف تقرأ العين زحمة الألوان؟</b><span class="t13 mu">باقي 22 دقيقة</span></div><span class="ck" style="width:46px;height:46px">${ic('play.fill', 20)}</span></div><div class="pb" style="height:5px"><i style="width:46%"></i></div></div>
        <div class="c g8" data-p="2"><b class="t16">لأنك تسمعين «فنجان تصميم»</b>
          <div class="r g10">${cover('swatch', 'تاريخ اللون', '#8b1e3f', 110)}${cover('booklights', 'حروف مضيئة', '#20305f', 110)}${cover('bike', 'مدن للناس', '#7a5a10', 110)}</div></div>
        <div class="c g8" data-p="3"><div class="r sb"><b class="t16">على قد مشوارك</b><span class="tg">${ic('car-simple.fill', 15)} 25 دقيقة</span></div>
          <div class="ls"><div>${cover('city', '', '#243a8f', 50)}<div class="f1"><b class="t15">ليش نحب العلامات القديمة؟</b><div class="t13 mu">بعد العشاء · 24 د</div></div>${ic('play-circle.fill', 32)}</div><div>${cover('sea', '', '#1f4e79', 50)}<div class="f1"><b class="t15">أول عميل قال لا</b><div class="t13 mu">بداية مشروع · 26 د</div></div>${ic('play-circle.fill', 32)}</div><div>${cover('swatch', '', '#8b1e3f', 50)}<div class="f1"><b class="t15">من اخترع الأزرق؟</b><div class="t13 mu">تاريخ اللون · 23 د</div></div>${ic('play-circle.fill', 32)}</div></div></div>
      </div>${tabs(MTABS, 0)}`,
      { app: 'msm', label: 'بعد: صفحة مخصصة تكمّل من آخر حلقة' }
    ),
  ];
})();
