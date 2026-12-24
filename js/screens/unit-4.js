/* شاشات الوحدة 4: الدافع — تدرّج الهدف، المهمة الناقصة، الالتزام، التملّك، الخسارة، المعاملة بالمثل */
(() => {
  const { ic, sar, img, nav, tabs, stars, ring, phone } = PD.kit;
  const S = PD.screens;

  /* ------------------------------------------------ 8. تدرّج الهدف — مزاج */
  const CTABS = [['coffee', 'الطلب'], ['gift', 'المكافآت'], ['map-pin', 'الفروع'], ['user', 'حسابي']];
  const hist = (d, t, n) => `<div><div class="f1"><b class="t14">${t}</b><div class="t12 mu">${d}</div></div><span class="t14 b6 ok num">+${n}</span></div>`;
  S.goal = [
    phone(
      nav('المكافآت', { back: '' }) +
        `<div class="bd g16">
          <div class="k c g2" style="border:1px solid var(--ln)"><span class="t13 mu">رصيدك الحالي</span><b class="t26" data-p="1">210 نقطة</b></div>
          <div class="c g8 t14 mu" data-p="2"><b class="t15" style="color:var(--tx)">نظام النقاط</b>
            <span>كل ريال تصرفه يحتسب بنقطتين. كل 300 نقطة قابلة للاستبدال بمشروب واحد من الفئة أ، ولا يمكن الجمع بينها وبين العروض الأخرى. تطبق الشروط والأحكام.</span></div>
          <b class="t15" data-p="3">سجل النقاط</b>
          <div class="ls" style="border:1px solid var(--ln)">${hist('22 ديسمبر، 8:12 ص', 'فرع النرجس', 38)}${hist('20 ديسمبر، 7:55 ص', 'فرع النرجس', 38)}${hist('17 ديسمبر، 4:30 م', 'فرع الواحة', 52)}${hist('15 ديسمبر، 8:03 ص', 'فرع النرجس', 38)}${hist('12 ديسمبر، 9:20 ص', 'فرع النرجس', 44)}</div>
        </div>${tabs(CTABS, 1)}`,
      { app: 'mzj', label: 'قبل: رصيد نقاط وشروط بدون معنى واضح' }
    ),
    phone(
      `<div class="bd g16" style="padding-top:8px">
        <div class="r sb"><b class="t22 dsp">مكافآتك</b><span class="r g4 t14 b6">${ic('storefront', 20)} فرع النرجس</span></div>
        <div class="c g16" style="background:var(--ac);color:#fff;border-radius:22px;padding:20px 18px">
          <div class="c g2"><b class="t22" data-p="3">باقي 3 وقهوتك علينا</b><span class="t14" style="opacity:.85">تنضاف لك تلقائياً مع كل طلب.</span></div>
          <div data-p="1" style="display:grid;grid-template-columns:repeat(5,1fr);gap:11px 9px">${Array.from({ length: 10 }, (_, k) => {
            const gift = k < 2, done = k < 7, last = k === 9;
            if (last) return `<span data-p="4" style="aspect-ratio:1;border-radius:50%;overflow:hidden;box-shadow:0 0 0 2.5px #f3c98b">${img('coffee', 'height:100%;border-radius:50%')}</span>`;
            return `<span ${k === 0 ? 'data-p="2"' : ''} style="aspect-ratio:1;border-radius:50%;display:grid;place-items:center;${done ? `background:${gift ? '#f3c98b' : '#fff'};color:var(--ac)` : 'border:2px dashed rgba(255,255,255,.5)'}">${done ? ic(gift ? 'gift.fill' : 'coffee.fill', 26) : ''}</span>`;
          }).join('')}</div>
          <div class="r sb t13" style="opacity:.92"><span>ختمين هدية البداية</span><b>7 من 10</b></div>
        </div>
        <b class="t16">طلبك المعتاد</b>
        <div class="k r g12">${img('latte', 'width:78px;height:78px')}<div class="c g2 f1"><b class="t15">فلات وايت، وسط</b><span class="t13 mu">جاهز خلال 6 دقايق</span></div><span class="bt s">${sar(19)}</span></div>
        <div class="k r g12">${img('eclair', 'width:78px;height:78px')}<div class="c g2 f1"><b class="t15">إكلير فراولة</b><span class="t13 mu">يكمّل القهوة</span></div><span class="bt s t">${sar(16)}</span></div>
      </div>${tabs(CTABS, 1)}`,
      { app: 'mzj', label: 'بعد: بطاقة أختام 7 من 10 مع المكافأة في آخر الصف' }
    ),
  ];

  /* ------------------------------------------------ 9. المهمة الناقصة — مهنتي */
  const HTABS = [['house', 'الرئيسية'], ['briefcase', 'الوظائف'], ['chat-circle', 'الرسائل'], ['user', 'ملفي']];
  S.zeigarnik = [
    phone(
      nav('ملفي', { back: '', end: 'gear-six' }) +
        `<div class="bd g16">
          <div class="c g6" style="align-items:center;padding-top:6px"><span class="av" style="width:84px;height:84px;font-size:30px">ر</span><b class="t20">ريم الحربي</b><span class="t14 mu">مصممة واجهات · الرياض</span></div>
          <div class="r g8 t14 cc" data-p="1" style="background:#e8f6ee;color:#12633a;border-radius:12px;padding:10px">${ic('check-circle.fill', 20)} تم حفظ ملفك بنجاح</div>
          <div class="ls" data-p="2">${[['identification-card', 'المعلومات الشخصية'], ['briefcase', 'الخبرات'], ['graduation-cap', 'التعليم'], ['sparkle', 'المهارات'], ['translate', 'اللغات'], ['article', 'نبذة ونماذج أعمال']].map(([i, t]) => `<div>${ic(i, 22)}<span class="t15 f1">${t}</span>${ic('caret-left', 18)}</div>`).join('')}</div>
          <div class="bt o" data-p="3">تعديل الملف</div>
        </div>${tabs(HTABS, 3)}`,
      { app: 'mhn', label: 'قبل: ملف شخصي يقول تم الحفظ بدون ذكر النواقص' }
    ),
    phone(
      nav('ملفي', { back: '', end: 'gear-six' }) +
        `<div class="bd g14">
          <div class="r g14" style="padding-top:4px"><span data-p="1">${ring(80, 88, 6, '#3a3fae', '#e3e5ee', '<span class="av" style="width:68px;height:68px;font-size:25px">ر</span>')}</span><div class="c g2 f1"><b class="t20">ريم الحربي</b><span class="t14 mu">مصممة واجهات · الرياض</span><b class="t14 ac">الملف \u200e80%، باقي خطوتين</b></div></div>
          <div class="c g10" data-p="2">
            <div class="r g12" style="border:2px dashed #b4b8dc;border-radius:16px;padding:15px 14px"><span class="ck" style="width:40px;height:40px">${ic('plus.bold', 18)}</span><div class="f1"><b class="t16">نبذة عنك</b><div class="t13 mu">3 أسطر تكفي</div></div><span class="tg" data-p="3">دقيقتين</span></div>
            <div class="r g12" style="border:2px dashed #b4b8dc;border-radius:16px;padding:15px 14px"><span class="ck" style="width:40px;height:40px">${ic('plus.bold', 18)}</span><div class="f1"><b class="t16">نموذج من أعمالك</b><div class="t13 mu">رابط أو صورة وحدة</div></div><span class="tg">دقيقة</span></div>
          </div>
          <div class="ls">${['المعلومات الشخصية', 'الخبرات: 3 وظائف', 'التعليم', 'المهارات: 12 مهارة'].map((t) => `<div style="padding-block:10px"><span class="ck">${ic('check.bold', 13)}</span><span class="t15 f1 mu">${t}</span></div>`).join('')}</div>
          <div class="ka r g12" data-p="4">${ic('buildings', 26)}<span class="t14 f1">الشركات تفلتر بالملفات المكتملة أول.</span></div>
          <div class="bt">أكمل النبذة</div>
        </div>${tabs(HTABS, 3)}`,
      { app: 'mhn', label: 'بعد: الملف 80% وخانتين منقطتين باقية' }
    ),
  ];

  /* ------------------------------------------------ 10. الالتزام — لهجة */
  S.commit = [
    phone(
      nav('', { back: 'x' }) +
        `<div class="bd g14">
          <div class="c g2" data-p="1"><b class="t26 dsp">أنشئ حسابك</b><span class="t15 mu">سجّل عشان تبدأ تعلّم اللغات.</span></div>
          <div class="fld">الاسم الكامل</div><div class="fld">البريد الإلكتروني</div><div class="fld sb">كلمة المرور ${ic('eye', 20)}</div><div class="fld sb">تاريخ الميلاد ${ic('calendar-blank', 20)}</div>
          <div class="r g8 as t13 mu"><span class="cb"></span><span class="f1">أوافق على الشروط وسياسة الخصوصية واستقبال الرسائل</span></div>
          <div class="bt" data-p="2">إنشاء الحساب</div>
          <div class="r g10 t13 mu"><span class="hr f1"></span>أو<span class="hr f1"></span></div>
          <div class="bt o">${ic('envelope-simple', 20)} رابط دخول على البريد</div>
          <div class="k r g12 as t14" data-p="3">${ic('bell', 22)}<span class="f1">«لهجة» تبغى ترسل لك إشعارات<span class="r g16 ac b6" style="margin-top:6px"><span>لا تسمح</span><span>اسمح</span></span></span></div>
        </div>`,
      { app: 'lah', label: 'قبل: تسجيل وإذن إشعارات قبل أي فايدة' }
    ),
    phone(
      `<div class="r g14 px" style="height:48px;flex:none">${ic('caret-right', 24)}<div class="pb f1" style="height:12px;border-radius:6px"><i style="width:60%"></i></div></div>
        <div class="bd g14">
          <div class="r g14 ae" style="padding-top:8px">
            <svg width="92" height="100" viewBox="0 0 92 100" aria-hidden="true"><path d="M46 4c25 0 42 17 42 42v24c0 16-11 26-24 26-8 0-10-6-18-6s-10 6-18 6C15 96 4 86 4 70V46C4 21 21 4 46 4Z" fill="#ffb84d"/><path d="M22 14 14 0l20 9M70 14 78 0 58 9" fill="#ffb84d"/><circle cx="32" cy="44" r="10" fill="#fff"/><circle cx="60" cy="44" r="10" fill="#fff"/><circle cx="34" cy="45" r="5" fill="#1c1636"/><circle cx="58" cy="45" r="5" fill="#1c1636"/><path d="M36 63q10 9 20 0" fill="none" stroke="#1c1636" stroke-width="4" stroke-linecap="round"/><circle cx="20" cy="59" r="5" fill="#ff8f6b" opacity=".7"/><circle cx="72" cy="59" r="5" fill="#ff8f6b" opacity=".7"/></svg>
            <div class="f1" style="border:2px solid var(--ln);border-radius:18px 18px 4px 18px;padding:12px 14px"><b class="t17">كم وقت تعطي الإنجليزي كل يوم؟</b></div></div>
          <div class="c g10" data-p="1">${[['5 دقايق', 'خفيف'], ['10 دقايق', 'منتظم'], ['15 دقيقة', 'جاد'], ['20 دقيقة', 'مكثّف']].map(([a, b], k) => `<div class="r sb" style="padding:15px 16px;border-radius:16px;border:2px solid ${k === 1 ? 'var(--ac)' : 'var(--ln)'};border-bottom-width:4px;background:${k === 1 ? 'var(--act)' : '#fff'}"><b class="t17 ${k === 1 ? 'ac' : ''}">${a}</b><span class="t14 ${k === 1 ? 'ac b6' : 'mu'}">${b}</span></div>`).join('')}</div>
          <div class="k r g12">${ic('chart-line-up', 26)}<span class="t14 f1">بهذا المعدل تتعلم <b>50 كلمة</b> في أول أسبوع.</span></div>
        </div>
        <div class="fx n"><div class="bt" data-p="2" style="border-bottom:4px solid #3f25bd;min-height:56px">ألتزم بـ 10 دقايق كل يوم</div><div class="ct t13 mu" data-p="3">أول درس الحين، والتسجيل بعده</div></div>`,
      { app: 'lah', label: 'بعد: المستخدم يختار هدف 10 دقايق يومياً' }
    ),
  ];

  /* ------------------------------------------------ 11. أثر التملّك — رفّ */
  S.ikea = [
    phone(
      nav('', { end: 'share-network' }) +
        `<div class="bd g14">
          <div class="k0 rel" style="height:292px;background:#eceeed;display:grid;place-items:center" data-p="1">${img('shoe-street', 'width:300px;height:auto;background:none;border-radius:0')}<div class="r g6" style="position:absolute;bottom:14px">${[1, 0, 0, 0].map((v) => `<span style="width:7px;height:7px;border-radius:50%;background:${v ? '#14181f' : '#b9c0bd'}"></span>`).join('')}</div></div>
          <div class="c g2"><b class="t20">حذاء مشي يومي</b><span class="t14 mu">أسود ومرجاني</span></div>
          <b class="t22">${sar(349)}</b>
          <div class="c g8" data-p="2"><span class="t14 b5">المقاس</span><div class="r g8">${[39, 40, 41, 42, 43].map((n) => `<span class="f1 ct num" style="height:44px;line-height:42px;border:1.5px solid ${n === 41 ? 'var(--tx)' : 'var(--ln)'};border-radius:12px;font-weight:${n === 41 ? 600 : 400}">${n}</span>`).join('')}</div></div>
          <span class="t14 mu" data-p="3">نسيج مرن، نعل مطاطي، مناسب للاستخدام اليومي.</span>
        </div><div class="fx"><div class="bt">أضف إلى السلة</div></div>`,
      { app: 'raf', label: 'قبل: حذاء جاهز بلون واحد' }
    ),
    phone(
      nav('صمّم حذاءك', { back: 'x', end: 'arrow-counter-clockwise' }) +
        `<div class="bd g14">
          <div class="k0 rel" style="height:292px;background:linear-gradient(160deg,#f9e6e9,#f3d3d9);display:grid;place-items:center" data-p="1">${img('shoe-beach', 'width:318px;height:auto;background:none;border-radius:0')}
            <span class="dsp" data-p="2" style="position:absolute;top:163px;left:58px;color:#5b2f38;font-size:21px;transform:rotate(9deg);line-height:1">ريم</span>
            <span class="tg" style="position:absolute;bottom:14px;right:14px;background:#fff;color:#14181f">${ic('arrows-clockwise', 15)} لفّه 360</span></div>
          <div class="sg"><span class="on">الجسم</span><span>الخطوط</span><span>النعل</span><span>الأربطة</span></div>
          <div class="r sb">${['#d9a3ab', '#1f77ad', '#23262b', '#e7dfd2', '#6c8f5e', '#e8a33a'].map((c, k) => `<span style="width:44px;height:44px;border-radius:50%;background:${c};${k ? '' : 'box-shadow:0 0 0 3px #fff,0 0 0 5.5px var(--ac)'}"></span>`).join('')}</div>
          <div class="fld on"><span class="f1">ريم</span><span class="t13 mu">الاسم على الكعب</span></div>
          <div class="r g8 t14" data-p="3">${ic('floppy-disk.fill', 20)} <span class="f1">تصميمك محفوظ باسم «وردي ريم»</span></div>
          <div class="r sb"><span class="t14 mu">نفس سعر الجاهز</span><b class="t20">${sar(349)}</b></div>
        </div><div class="fx"><div class="bt" data-p="4">أضف تصميمي للسلة</div></div>`,
      { app: 'raf', label: 'بعد: شاشة تصميم الحذاء باللون والاسم' }
    ),
  ];

  /* ------------------------------------------------ 12. تجنّب الخسارة — رفّ */
  const RTABS = [['storefront', 'المتجر'], ['heart', 'المفضلة'], ['wallet', 'المحفظة'], ['user', 'حسابي']];
  S.loss = [
    phone(
      `<div class="lt">المحفظة</div><div class="bd g16">
        <div class="k c g2"><span class="t14 mu">نقاط الولاء</span><b class="t32 dsp" data-p="1">4,200</b><span class="t14 mu">نقطة</span></div>
        <div class="ls"><div>${ic('info', 22)}<span class="t15 f1">كيف أستخدم النقاط؟</span>${ic('caret-left', 18)}</div><div>${ic('clock-counter-clockwise', 22)}<span class="t15 f1">سجل العمليات</span>${ic('caret-left', 18)}</div></div>
        <b class="t15" data-p="3">آخر العمليات</b>
        <div class="ls">${[['كسبت نقاط، طلب 8841', '+620'], ['كسبت نقاط، طلب 8790', '+1,180'], ['كسبت نقاط، طلب 8522', '+2,400']].map(([a, b]) => `<div><span class="t14 f1">${a}</span><span class="t14 b6 ok num">${b}</span></div>`).join('')}</div>
        <span class="t12 mu" data-p="2">تنتهي صلاحية النقاط وفق سياسة البرنامج. للاطلاع على السياسة كاملة يرجى زيارة صفحة الشروط والأحكام.</span>
      </div>${tabs(RTABS, 2)}`,
      { app: 'raf', label: 'قبل: 4,200 نقطة وتاريخ الانتهاء مدفون' }
    ),
    phone(
      `<div class="lt">المحفظة</div><div class="bd g16">
        <div class="c g14" style="background:#fff4e0;border-radius:20px;padding:18px">
          <div class="c g0"><span class="t14 am b6" data-p="2">تنتهي الخميس 31 ديسمبر</span><b class="t44 dsp" data-p="1">${sar(42)}</b><span class="t14" style="color:#6b5430">رصيد جاهز للاستخدام</span></div>
          <div class="r g4">${['ج', 'س', 'ح', 'ن', 'ث', 'ر', 'خ'].map((d, k) => `<div class="c g4 ct f1"><span style="height:8px;border-radius:4px;background:${k === 6 ? '#c0392b' : '#e9b45c'}"></span><span class="t12 ${k === 6 ? 'no b7' : ''}" style="${k === 6 ? '' : 'color:#6b5430'}">${d}</span></div>`).join('')}</div>
        </div>
        <div class="c g10" data-p="3"><b class="t16">استخدمه على سلتك الحين</b>
          <div class="kl r g12">${img('duffel', 'width:92px;height:92px')}<div class="c g4 f1"><b class="t15">حقيبة سفر قماش</b><span class="t14 mu"><s>${sar(189)}</s></span><b class="t20 ok">${sar(147)}</b></div></div></div>
        <div class="bt">استخدم ${sar(42)} في السلة</div>
        <div class="r g8 t13 mu">${ic('bell', 18)} <span class="f1">ذكّرني قبل الانتهاء بيوم</span><span class="sw on"></span></div>
      </div>${tabs(RTABS, 2)}`,
      { app: 'raf', label: 'بعد: 42 ريال تنتهي الخميس مع طريقة استخدامها' }
    ),
  ];

  /* ------------------------------------------------ 13. المعاملة بالمثل — ورق */
  const book = (t, a, c, w = 120, extra = '') => `<div class="c sb fn" style="width:${w}px;height:${w * 1.46}px;border-radius:5px 9px 9px 5px;padding:${w * 0.11}px;background:${c};color:#fff;box-shadow:inset 6px 0 0 rgba(0,0,0,.14),0 12px 24px -12px rgba(0,0,0,.5);${extra}"><b class="dsp" style="font-size:${w * 0.145}px;line-height:1.45">${t}</b><span style="font-size:${w * 0.092}px;opacity:.88">${a}</span></div>`;
  PD.kit.book = book;
  S.reciprocity = [
    phone(
      nav('', { back: 'x' }) +
        `<div class="bd g16" style="align-items:center;text-align:center">
          <div class="r cc" style="padding:12px 0">${book('فن الملاحظة', 'هند السالم', '#2f5d50', 128)}</div>
          <div class="c g4" data-p="1"><b class="t22">اشترك لقراءة الكتاب</b><span class="t15 mu">هذا المحتوى متاح للمشتركين فقط.</span></div>
          <div class="c g8" data-p="2" style="align-self:stretch;text-align:start">
            ${['أكثر من 1,200 كتاب', 'قراءة بدون إعلانات', 'تحميل للقراءة بدون نت'].map((t) => `<div class="r g8 t15">${ic('check.bold', 16)} ${t}</div>`).join('')}</div>
        </div>
        <div class="fx n"><div class="ct"><b class="t22">${sar(39)}</b> <span class="mu">شهرياً</span></div><div class="bt" data-p="3">اشترك الآن</div><div class="ct t14 mu">عندي اشتراك</div></div>`,
      { app: 'wrq', label: 'قبل: جدار اشتراك قبل قراءة أي صفحة' }
    ),
    phone(
      `<div class="bd g16" style="padding-top:14px">
        <div class="c g6 ct" style="align-items:center">${book('فن الملاحظة', 'هند السالم', '#2f5d50', 116, 'text-align:start')}
          <b class="t22 dsp" style="margin-top:12px">خلّصت الكتاب</b><span class="t15 mu" data-p="1">142 صفحة، هدية منّا وبدون بطاقة.</span></div>
        <div class="k c g8" data-p="2"><span class="t13 mu">علّمت على 6 أسطر، أكثرها:</span><b class="t16" style="line-height:1.75">«اللي يشوف التفاصيل ما يحتاج أحد يشرح له الصورة.»</b><span class="r g6 t14 b6">${ic('download-simple', 18)} حمّل ملخصك، لك دايماً</span></div>
        <div class="c g10" data-p="3"><b class="t16">إذا عجبك، هذي بعده</b><div class="r g12">${book('مدن بلا ضجيج', 'ف. الدوسري', '#7a3e2b', 88)}${book('كيف نقرر؟', 'سامي نور', '#2c4a7c', 88)}${book('خط الأفق', 'ليان راشد', '#8a6a1f', 88)}</div></div>
      </div>
      <div class="fx"><div class="bt">كمّل بـ ${sar(39)} شهرياً</div><div class="ct t14 mu b5">لا شكراً، أرجع لكتبي</div></div>`,
      { app: 'wrq', label: 'بعد: كتاب كامل هدية ثم عرض الاشتراك' }
    ),
  ];
})();
