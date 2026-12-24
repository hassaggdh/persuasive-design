/* شاشة قابلة للتركيب: نفس صفحة الإقامة، وكل خيار يشغّل تقنية.
   تُستخدم في واجهة الصفحة الرئيسية وفي نشاط «ركّب الشاشة». */
(() => {
  const { ic, sar, img, nav, tabs, stars, phone } = PD.kit;

  PD.screens.builder = (o = {}) => {
    const b = o.beauty;
    /* كل إضافة خادعة تاخذ مساحة، فنصغّر الصورة عشان ما ينقص أي نص */
    const tall = 300 - (o.timer ? 48 : 0) - (o.addon ? 38 : 0) - (o.fees ? 26 : 0);
    const photo = b
      ? `<div class="rel" style="height:${tall}px;flex:none">${img('villa', 'height:100%;border-radius:0')}<div class="r sb" style="position:absolute;top:60px;inset-inline:16px">${[ic('caret-right', 22), ic('heart', 22)].map((i) => `<span style="display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:#fff;color:#14181f">${i}</span>`).join('')}</div><span class="tg" style="position:absolute;bottom:14px;left:14px;background:rgba(10,16,26,.7);color:#fff"><span class="num">1 / 24</span></span></div>`
      : `${nav('تفاصيل الوحدة')}<div style="padding:0 20px;flex:none">${img('villa', 'height:168px;border-radius:0;filter:saturate(.45) contrast(.82) brightness(1.05)')}</div>`;
    const price = `<div class="r ${b ? 'sb' : 'g8'} ae"><div class="c g0">${o.anchor ? `<div class="r g8" data-t="anchor"><s class="t16 mu">${sar(920)}</s><span class="tg" style="background:#e4f4ea;color:#157347">وفّر ${sar(920 - (o.fees ? 640 : 690))}</span></div>` : ''}<span class="t14 ${b ? '' : 'mu'}"><b class="${b ? 't26 dsp' : 't17'}">${sar(o.fees ? 640 : 690)}</b> لليلة</span></div></div>`;
    const rating = o.social ? `<div class="r g8 t14" data-t="social">${stars(5, 16)}<b>4.9</b><span class="mu">214 تقييم</span></div>` : '';
    const quote = o.social ? `<div class="k r g10 as" data-t="social2" style="padding:12px"><span class="av" style="width:36px;height:36px;font-size:14px">هـ</span><div class="f1"><b class="t14">هيفاء، نوفمبر</b><div class="t14" style="line-height:1.7">«المسبح نظيف ومستور. الشارع هادي بعد 10.»</div></div></div>` : '';
    const scarce = o.scarce ? `<div class="r g8 t14 b6" data-t="scarce" style="color:#9c3d12;background:#fff1e6;border-radius:12px;padding:10px 12px">${ic('calendar-dots', 20)}<span class="f1">آخر ويكند فاضي في يناير</span></div>` : '';
    const timer = o.timer ? `<div class="r cc g10" data-t="timer" style="background:#c0392b;color:#fff;height:46px;flex:none"><span class="t14 b6">ينتهي العرض خلال</span><b class="dsp t18 num">09:59</b></div>` : '';
    const addon = o.addon ? `<div class="r g10 t14" data-t="addon"><span class="cb on">${ic('check.bold', 14)}</span><span class="f1">تأمين إلغاء</span><b>${sar(79)}</b></div>` : '';
    const fees = o.fees ? `<div class="mu" data-t="fees" style="font-size:9.5px;color:#aab2ba;line-height:1.5">لا يشمل رسوم الخدمة والتنظيف (+${sar(145)}) وتضاف عند الدفع.</div>` : '';
    const feats = b
      ? `<div class="r sb t13 mu">${[['swimming-pool', 'مسبح خاص'], ['bed', '4 غرف'], ['car', 'موقفين'], ['wifi-high', 'نت سريع']].map(([i, t]) => `<div class="c g4 ct" style="align-items:center">${ic(i, 24)}${t}</div>`).join('')}</div>`
      : `<div class="t13 mu" style="line-height:1.7">الوصف: وحدة سكنية مكونة من 4 غرف نوم وصالة ومطبخ ومسبح وموقف سيارات وإنترنت. الموقع: الرياض، حي العارض.</div>`;
    const cta = o.signal
      ? `<div class="fx" data-t="signal" style="box-shadow:0 -12px 26px -18px rgba(0,0,0,.35)"><div class="bt" style="min-height:56px;font-size:17px">احجز 1–3 يناير</div><div class="ct t13 mu">ما ينخصم شيء إلا بعد موافقة المضيف</div></div>`
      : `<div style="padding:10px 20px 40px;flex:none"><span class="t14 mu" style="text-decoration:underline">إرسال طلب</span></div>`;
    return phone(
      `${photo}${timer}<div class="bd ${b ? 'g12' : 'g8'}" style="padding-top:${b ? 16 : 10}px">
        <div class="c g2"><b class="${b ? 't22' : 't15'}">${b ? 'فيلا النخلة' : 'وحدة رقم 4471، فيلا'}</b><span class="t14 mu">حي العارض، الرياض</span>${rating}</div>
        ${price}${fees}${scarce}${b ? '' : '<div class="hr"></div>'}${feats}${addon}${quote}</div>${cta}`,
      { app: 'mtk', over: b, label: 'صفحة إقامة تتغيّر حسب التقنيات المختارة' }
    );
  };
})();
