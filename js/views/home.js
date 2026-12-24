/* الصفحة الرئيسية: الشاشة الحيّة، المعادلة، الوحدات، النشاطات */
(() => {
  const PD = window.PD, { ic } = PD.kit;
  PD.views = PD.views || {};

  /* لون خلفية كل بطاقة مأخوذ من لون التطبيق اللي داخلها */
  const TINT = { fogg: '#dbe7cd', spark: '#f3d9c3', facilitator: '#cfe6dc', signal: '#cbd8ea', hick: '#f6d8cd', default: '#d3ddec', personal: '#ddd0ea', goal: '#ead9c8', zeigarnik: '#dadcf3', commit: '#ddd6fb', ikea: '#f3d5db', loss: '#f5e2bd', reciprocity: '#e2ddcf', framing: '#f0dcb4', anchoring: '#d5dedb', decoy: '#e8d6c5', contrast: '#d0def7', social: '#d7e3cf', authority: '#cbe6e8', scarcity: '#f2d2de', aesthetic: '#cfdaec', ethics: '#dccfe6' };

  const tint = (id, c = TINT[id] || '#d9e6e2') => `--tb:light-dark(${c},color-mix(in srgb,${c} 26%,#131b2b))`;
  const mark = (l) => (PD.isDone(l.id) ? `<span class="dn" role="img" aria-label="مكتمل">${ic('check.bold', 16)}</span>` : '');
  const name = (l) => `<h4><span class="no">${l.n}</span>${l.ar}</h4><span class="en" lang="en">${l.en}</span>`;
  const tile = (l) => `<a class="tile" href="#p-${l.id}"><div class="pn" style="${tint(l.id)}${l.id === 'signal' ? ';--sh:-142px' : ''}">${mark(l)}${PD.screen(l.id, 1)}</div>${name(l)}</a>`;
  const wide = (l) => `<a class="tile wide" href="#p-${l.id}" style="${tint(l.id)}">${mark(l)}<div>${name(l)}<p>${l.lead.split('. ').slice(0, l.id === 'ethics' ? 2 : 1).join('. ').replace(/\.$/, '')}.</p></div><div class="two-p">${PD.screen(l.id, 0)}${PD.screen(l.id, 1)}</div></a>`;
  /* 3 أو 6 دروس = ثلاث أعمدة، 4 دروس = أربع أعمدة، درس واحد = بطاقة عريضة */
  const grid = (u) => (u.l.length === 1 ? wide(PD.byId[u.l[0]]) : `<div class="tiles${u.l.length % 3 ? ' n4' : ''}" style="--n:${u.l.length % 3 ? 4 : 3}">${u.l.map((id) => tile(PD.byId[id])).join('')}</div>`);

  PD.views.home = {
    html() {
      const nx = PD.nextLesson(), started = PD.lessons.some((l) => PD.isDone(l.id));
      const honest = PD.build.filter((b) => !b.dark);
      return `
      <section class="hero"><div class="wrap">
        <div class="tx"><h1>التصميم الإقناعي</h1>
          <p class="lead">تفاصيل صغيرة في الواجهة تغيّر قرار اللي يستخدمها. هنا ${PD.lessons.length} درس: نفس الشاشة قبل وبعد، ونتائج من دراسات وتجارب منشورة.</p>
          <div class="acts"><a class="b p" href="#p-${nx.id}">${started ? 'كمّل: ' + nx.ar : 'ابدأ أول درس'}</a><a class="b" href="#lab">جرّب النشاطات</a></div></div>
        <div class="hold" id="live">${PD.screen('builder')}</div>
        <div class="rig"><h2>شغّل تقنية وشوف الشاشة وين تروح</h2>
          <div class="tgs">${honest.map((b) => `<button class="tg-row" role="switch" aria-checked="false" data-k="${b.k}"><span class="k"></span>${b.n}</button>`).join('')}</div>
          <div>${PD.plot.html()}<p class="verdict" id="vd" aria-live="polite"></p></div></div>
      </div></section>

      <section class="sec" style="padding-top:0"><div class="wrap">
        <div class="eq"><div><h2>كل تقنية ترجع لمعادلة وحدة</h2><p class="lead">السلوك يصير لما يجتمع الدافع والقدرة والمحفّز. الحروف بجنب كل درس تقول أي واحد منها يرفع.</p></div>
          <dl><div><dt>M</dt><dd><b>الدافع</b>كم يبغى يسويها؟</dd></div><div><dt>A</dt><dd><b>القدرة</b>كم هي سهلة عليه؟</dd></div><div><dt>P</dt><dd><b>المحفّز</b>وش اللي قال له الحين؟</dd></div></dl></div>
        ${PD.units.map((u) => `<section class="unit" id="u-${u.id}"><header><h3>${u.t}</h3>${PD.map(u.map)}<p>${u.d}</p></header>${grid(u)}</section>`).join('')}
      </div></section>

      <section class="play sec"><div class="wrap">
        <div><h2>اختبر عينك</h2><p class="lead" style="margin-bottom:var(--s5)">خمس نشاطات، وفيها 36 شاشة ما مرّت عليك في الدروس. تنفع لك لوحدك، أو اعرضها على فريقك وخلّهم يصوتون.</p>
          ${PD.gameList.map((g) => `<a class="gm" href="#lab-${g.id}"><div><b>${g.t}</b><span>${g.d}</span></div><em>${g.n}</em></a>`).join('')}</div>
        <div class="fan" aria-hidden="true">${PD.screen('n-default')}${PD.screen('n-loss')}</div>
      </div></section>`;
    },
    mount(_, el) {
      const { $, $$ } = PD, live = $('#live', el), plot = $('.plot', el), vd = $('#vd', el), st = {};
      const paint = (k) => {
        live.innerHTML = PD.screen('builder', st);
        if (k) $$(`[data-t^="${k}"]`, live).forEach((x) => x.classList.add('fresh'));
        $$('.tg-row', el).forEach((b) => b.setAttribute('aria-checked', !!st[b.dataset.k]));
        const s = PD.build.filter((b) => st[b.k]).reduce((x, b) => ({ m: x.m + b.m, a: x.a + b.a, p: x.p || b.p }), { m: 0.28, a: 0.35, p: false });
        const up = PD.plot.set(plot, s);
        vd.innerHTML = up ? (s.p ? '<b>فوق الخط، ومعه إشارة.</b>الحين الحجز صار قريب.' : '<b>فوق الخط.</b>مقتنع، بس الزر ما يناديه.') : s.p ? '<b>الزر واضح، وهو تحت الخط.</b>الإشارة لوحدها ما تكفي.' : '<b>تحت الخط.</b>ما عنده سبب كافي يحجز.';
      };
      paint();
      let auto = !PD.still(), timers = [];
      const stop = () => { auto = false; timers.forEach(clearTimeout); };
      $$('.tg-row', el).forEach((b) => (b.onclick = () => { stop(); st[b.dataset.k] = !st[b.dataset.k]; paint(st[b.dataset.k] ? b.dataset.k : ''); }));
      if (auto) PD.build.filter((b) => !b.dark).forEach((b, i) => timers.push(setTimeout(() => { if (auto) { st[b.k] = true; paint(b.k); } }, 1100 + i * 1050)));
      PD.clean(stop);
    },
  };
})();
