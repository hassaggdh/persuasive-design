/* صفحة الدرس: التعريف + النتيجة، المشرحة، التطبيق، السؤال */
(() => {
  const PD = window.PD, { ic } = PD.kit;
  PD.views = PD.views || {};

  /* ---------- النتيجة ---------- */
  const jar = (n) => {
    const spots = [[34, 128], [58, 130], [82, 127], [46, 112], [70, 111], [36, 96], [60, 95], [84, 97], [48, 79], [73, 80]].slice(0, n);
    return `<svg viewBox="0 0 118 150" aria-hidden="true"><rect x="26" y="6" width="66" height="16" rx="6" fill="var(--teal)"/><path d="M22 26h74a8 8 0 0 1 8 8v98a12 12 0 0 1-12 12H26a12 12 0 0 1-12-12V34a8 8 0 0 1 8-8Z" fill="var(--surface)" stroke="var(--ink-2)" stroke-width="2.5"/>${spots.map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="11" fill="#c98d4f"/><circle cx="-4" cy="-3" r="2" fill="#5b3415"/><circle cx="4" cy="-1" r="2" fill="#5b3415"/><circle cx="-1" cy="5" r="2" fill="#5b3415"/></g>`).join('')}</svg>`;
  };
  function result(l) {
    if (!l.res) return '';
    const r = l.res;
    let g;
    if (r.k === 'jars') g = `<div class="jars">${r.rows.map(([t, n, s]) => `<div>${jar(n)}<b>${t}</b><small>${s}</small></div>`).join('')}</div>`;
    else if (r.k === 'scale') g = `<div class="scl"><div><i></i><b>${r.rows[0][2]}</b></div><p><span>0: ما فيه علاقة</span><span>1: تطابق كامل</span></p></div>`;
    else {
      const max = r.max || Math.max(...r.rows.map((x) => x[1])) * 1.25, last = r.rows.length - 1, cls = (x, i) => (x[3] === 3 ? 'no' : x[3] === 2 ? '' : x[3] === 1 || (i === last && !r.rows.some((y) => y[3] === 1)) ? 'hi' : '');
      /* 74% من العرض للشريط الأطول، والباقي للرقم */
      g = r.rows.map((x, i) => `<div class="bar ${cls(x, i)}" style="--w:${((x[1] / max) * 74).toFixed(1)};--k:${i}"><span>${x[0]}</span><div><i></i><b>${x[2]}</b></div></div>`).join('');
    }
    return `<figure class="res" id="res"><h2>${r.t}</h2>${g}<figcaption><p class="nt">${r.n}</p>${sources(l)}</figcaption></figure>`;
  }
  // الفاصلة تبقى مع المصدر اللي قبلها، وما تنزل لحالها أول السطر
  const sources = (l) => `<p class="sr">المصدر: ${l.src.map(([t, u], i) => `<span><a class="ref" href="${u}" target="_blank" rel="noopener" lang="en">${t}</a>${i < l.src.length - 1 ? '،' : ''}</span>`).join(' ')}</p>`;

  /* ---------- تجربة خط الفعل (درس فوغ) ---------- */
  const foggDemo = (l) => `<div class="res lab1"><h2>حرّك المؤشر، وشوف متى يصير السلوك</h2>${PD.plot.html()}
    <label class="rng">الدافع<input type="range" id="fm" min="0" max="100" value="32"></label><label class="rng">القدرة<input type="range" id="fa" min="0" max="100" value="38"></label>
    <button class="tg-row" role="switch" aria-checked="false" id="fp" style="border:0"><span class="k"></span>فيه محفّز</button><p class="verdict" id="fv" aria-live="polite"></p>${sources(l)}</div>`;
  function mountFogg(el) {
    const { $ } = PD, svg = $('.plot', el), m = $('#fm', el), a = $('#fa', el), p = $('#fp', el);
    const run = () => {
      const s = { m: m.value / 100, a: a.value / 100, p: p.getAttribute('aria-checked') === 'true' }, up = PD.plot.set(svg, s);
      const low = s.a < 0.45 && s.m >= 0.45 ? 'مقتنع، والطريق صعب: يحتاج <a class="lnk" href="#p-facilitator">مُيسِّر</a>.' : s.m < 0.45 && s.a >= 0.45 ? 'يقدر، وما له خلق: يحتاج <a class="lnk" href="#p-spark">شرارة</a>.' : 'الدافع والقدرة منخفضين: ابدأ بتسهيل الخطوة.';
      $('#fv', el).innerHTML = up ? (s.p ? '<b>صار السلوك.</b>الثلاثة اجتمعوا في لحظة وحدة.' : '<b>جاهز، وينتظر أحد يقول له.</b>يحتاج <a class="lnk" href="#p-signal">إشارة</a>.') : `<b>ما بيصير${s.p ? '، حتى مع المحفّز' : ''}.</b>${low}`;
    };
    m.oninput = a.oninput = run;
    p.onclick = () => { p.setAttribute('aria-checked', p.getAttribute('aria-checked') !== 'true'); run(); };
    run();
  }

  /* ---------- اختبار هيك: يقيس وقت المستخدم نفسه ---------- */
  const WORDS = 'برجر,بيتزا,شاورما,سوشي,كبسة,سلطة,باستا,فلافل,مندي,كشري,ستيك,روبيان,تاكو,فطاير,حمص,مشاوي'.split(',');
  const hickDemo = () => `<section class="hk"><div><h2>قِس وقت قرارك أنت</h2><p class="lead">بنطلب منك كلمة، وتضغطها بأسرع ما تقدر. أربع جولات: 2 ثم 4 ثم 8 ثم 16 خيار.</p></div><div class="bx" id="hk"><p>جهّز إصبعك. التوقيت يبدأ أول ما تظهر الخيارات.</p><button class="b p" id="hks">ابدأ القياس</button></div></section>`;
  function mountHick(el) {
    const { $, $$ } = PD, box = $('#hk', el), ns = [2, 4, 8, 16]; let i = 0, out = [], tm;
    const mix = (a) => [...a].sort(() => Math.random() - 0.5);
    const round = () => {
      const w = mix(WORDS).slice(0, ns[i]), t = w[Math.floor(Math.random() * w.length)];
      box.innerHTML = `<p>الجولة ${i + 1} من 4. اضغط على:</p><b style="font:700 2rem/1.5 var(--f-d)">${t}</b><div class="gd" style="min-height:208px;align-content:start;visibility:hidden">${w.map((x) => `<button>${x}</button>`).join('')}</div>`;
      tm = setTimeout(() => {
        const g = $('.gd', box); g.style.visibility = 'visible'; const t0 = performance.now();
        $$('button', g).forEach((b) => (b.onclick = () => { if (b.textContent !== t) { b.style.opacity = 0.35; return; } out.push(Math.round(performance.now() - t0)); ++i < 4 ? round() : end(); }));
      }, 900);
    };
    const end = () => {
      const mx = Math.max(...out), d = out[3] - out[0];
      box.innerHTML = `<div class="bars">${out.map((v, k) => `<div><b>${v}</b><i style="height:${(v / mx) * 66}%"></i><small>${ns[k]} خيار</small></div>`).join('')}</div><p>${d > 0 ? `مع 16 خيار أخذت <b>${d} ملي ثانية</b> زيادة عن خيارين. ونحن ما طلبنا منك تقارن، بس تلقى الكلمة.` : 'سريع! وقتك ما زاد هذي المرة. جرّب مرة ثانية، النتيجة تتذبذب مع محاولة وحدة.'}</p><button class="b" id="hks">أعد القياس</button>`;
      $('#hks', box).onclick = go;
    };
    const go = () => { i = 0; out = []; round(); };
    $('#hks', box).onclick = go;
    PD.clean(() => clearTimeout(tm));
  }

  /* ---------- المشرحة: الجوالين والنقاط والخطوط ---------- */
  const side = (l, k) => {
    const nm = (l.names || ['قبل', 'بعد'])[k], c = k ? 'good' : 'bad', notes = l[c];
    const N = `<div class="notes">${notes.map(([t, s], i) => `<button class="note" data-k="${i + 1}"><i class="nn"></i><b>${t}</b><span>${s}</span></button>`).join('')}</div>`;
    const H = `<div class="hold"><h3>${ic(k ? 'check-circle.fill' : 'x-circle.fill', 24)}${nm}</h3>${PD.screen(l.id, k)}</div>`;
    return `<div class="side ${c}">${k ? H + N : N + H}</div>`;
  };
  function mountCompare(l, el) {
    const { $, $$ } = PD, cmp = $('.cmp', el), wires = $('.wires', cmp);
    const wide = () => matchMedia('(min-width:941px)').matches;
    const layout = () => {
      wires.innerHTML = '';
      const cb = cmp.getBoundingClientRect();
      $$('.side', cmp).forEach((sd) => {
        const bad = sd.classList.contains('bad'), hold = $('.hold', sd), box = $('.notes', sd);
        if (!hold.offsetWidth) return;
        const list = PD.pins(hold, wide() && !bad ? 'left' : 'right');
        list.forEach((it) => { it.note = $(`.note[data-k="${it.k}"]`, sd); $('.nn', it.note).textContent = it.n; box.append(it.note); });
        $$('.note', sd).forEach((n) => { n.style.cssText = ''; });
        sd._list = list;
        if (!wide()) { box.style.height = ''; return; }
        /* كل ملاحظة تجلس بمستوى نقطتها، وإذا تزاحموا يتوزعون بدون تداخل */
        const dv = $('.dv', hold).getBoundingClientRect(), hb = hold.getBoundingClientRect(), H = dv.height, gap = 6;
        box.style.height = H + 'px';
        const bb = box.getBoundingClientRect(), hs = list.map((it) => it.note.offsetHeight);
        let y = list.map((it, i) => it.y + hb.top - bb.top - 27);
        for (let i = 0; i < y.length; i++) y[i] = Math.max(i ? y[i - 1] + hs[i - 1] + gap : 0, y[i]);
        let end = Math.max(H, hs.reduce((a, b) => a + b + gap, 0));
        for (let i = y.length - 1; i >= 0; i--) { y[i] = Math.min(y[i], end - hs[i]); end = y[i] - gap; }
        list.forEach((it, i) => {
          Object.assign(it.note.style, { position: 'absolute', top: y[i] + 'px', insetInline: 0 });
          const nx = bad ? bb.left - cb.left + 6 : bb.right - cb.left - 6, ny = bb.top - cb.top + y[i] + 27;
          const px = hb.left - cb.left + it.x + (bad ? 13 : -13), py = hb.top - cb.top + it.y, m = (px + nx) / 2;
          const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          p.setAttribute('d', `M${px} ${py}C${m} ${py} ${m} ${ny} ${nx} ${ny}`); p.setAttribute('class', bad ? 'bad' : 'good');
          wires.append(p); it.wire = p;
        });
      });
    };
    const act = (sd, k) => {
      $$('.side', cmp).forEach((s) => {
        const it = s === sd && k ? s._list?.find((x) => x.k === +k) : null;
        s._list?.forEach((x) => { const on = x === it; x.pin.classList.toggle('on', on); x.wire?.classList.toggle('on', on); x.note.classList.toggle('on', on); });
        if ($('.scr', s)) PD.spot($('.hold', s), it?.el);
      });
    };
    let held = null;
    $$('.note', cmp).forEach((n) => {
      const sd = n.closest('.side'), k = n.dataset.k;
      n.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') act(sd, k); });
      n.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') held ? act(...held) : act(); });
      n.addEventListener('click', () => {
        held = held && held[0] === sd && held[1] === k ? null : [sd, k];
        held ? act(sd, k) : act();
        if (held && !wide()) $('.dv', sd).scrollIntoView({ block: 'center', behavior: PD.still() ? 'auto' : 'smooth' });
      });
    });
    $$('.seg button', el).forEach((b) => (b.onclick = () => { cmp.dataset.v = b.dataset.v; $$('.seg button', el).forEach((x) => x.setAttribute('aria-pressed', x === b)); held = null; layout(); act(); }));
    const ro = new ResizeObserver(() => layout());
    ro.observe(cmp); PD.clean(() => ro.disconnect());
    document.fonts.ready.then(() => cmp.isConnected && layout());
  }

  /* ---------- السؤال ---------- */
  function mountQuiz(l, el) {
    const { $, $$ } = PD, z = $('.qz', el);
    $$('.op', z).forEach((b, i) => (b.onclick = () => {
      const ok = i === l.q.a;
      $$('.op', z).forEach((x, j) => { x.disabled = true; if (j === l.q.a) { x.classList.add('ok'); $('.mk', x).innerHTML = ic('check.bold', 15); } });
      if (!ok) { b.classList.add('no'); $('.mk', b).innerHTML = ic('x.bold', 15); }
      $('.fb', z).innerHTML = `<b class="${ok ? 'g' : 'r'}">${ok ? 'صح.' : 'مو هذي.'}</b> ${l.q.why}`;
      PD.finish(l.id);
    }));
  }

  PD.views.lesson = {
    title: (id) => PD.byId[id].ar,
    html(id) {
      const l = PD.byId[id], u = PD.units[l.unit], pv = PD.lessons[l.n - 2], nx = PD.lessons[l.n];
      const nm = l.names || ['قبل', 'بعد'];
      return `<div class="wrap">
        <div class="trail"><p>${u.t}، <b>الدرس ${l.n} من ${PD.lessons.length}</b></p>
          <nav class="segs" aria-label="كل الدروس">${PD.lessons.map((x, i) => `<a href="#p-${x.id}" title="${x.n}. ${x.ar}" aria-label="${x.n}. ${x.ar}" class="${PD.isDone(x.id) ? 'dn' : ''}${i && PD.lessons[i - 1].unit !== x.unit ? ' u' : ''}" ${x.id === id ? 'aria-current="page"' : ''}></a>`).join('')}</nav></div>
        <header class="lh"><div><h1>${l.ar}</h1><span class="en" lang="en">${l.en}</span><p class="lead">${l.lead}</p>${l.map.length ? `<div class="mt">${PD.map(l.map)}<span>${PD.mapText(l.map)}</span></div>` : ''}</div>
          ${l.demo === 'fogg' ? foggDemo(l) : result(l)}</header></div>

        <section class="cmp-sec sec"><div class="wrap">
          <div class="cmp-h"><div><h2>${l.names ? 'نفس الشاشة بطريقتين' : 'نفس الشاشة، قبل وبعد'}</h2><p>مرّر أو اضغط على أي ملاحظة، ويضيء مكانها في الشاشة.</p></div>
            <div class="seg" role="group" aria-label="اختر الشاشة"><button class="bad" data-v="bad" aria-pressed="true">${nm[0]}</button><button class="good" data-v="good" aria-pressed="false">${nm[1]}</button></div></div>
          <div class="cmp" data-v="bad"><svg class="wires" aria-hidden="true"></svg>${side(l, 0)}${side(l, 1)}</div>
        </div></section>

        <section class="sec"><div class="wrap">
          <div class="do"><div><h2>${l.twins ? 'ثلاث أسئلة قبل النشر' : 'طبّقها على شغلك'}</h2><ul class="st">${l.todo.map((t) => `<li>${ic(l.twins ? 'question' : 'check-circle', 24)}<span>${t}</span></li>`).join('')}</ul></div>
            <div><div class="red"><h3>${ic('hand-palm.fill', 24)}الخط الأحمر</h3><p>${l.red}</p></div>
              ${l.seen.length ? `<div class="seen"><h3>تلقاها في</h3><ul>${l.seen.map(([a, b]) => `<li><b><bdi>${a}</bdi></b><span>${b}</span></li>`).join('')}</ul></div>` : ''}</div></div>
          ${l.twins ? `<div class="twins"><h2>كل تقنية لها توأم خادع</h2><p class="lead">اضغط على التقنية وارجع لدرسها.</p><ul>${l.twins.map(([t, n, d]) => `<li><a href="#p-${t}"><b class="g">${PD.byId[t].ar}</b>${ic('arrow-left', 20)}<span><b class="r">${n}</b><small>${d}</small></span></a></li>`).join('')}</ul><div class="acts" style="margin-top:var(--s6)"><a class="b p" href="#lab-dark">تمرّن: إقناع أم خداع؟</a></div></div>` : ''}
          ${l.demo === 'hick' ? hickDemo() : ''}
        </div></section>

        <section class="wrap" style="padding-bottom:var(--s6)"><div class="qz"><h2>${l.q.s}</h2><div>${l.q.o.map((o) => `<button class="op">${o}<span class="mk"></span></button>`).join('')}<p class="fb" role="status"></p></div></div></section>
        <nav class="wrap nx" aria-label="التنقل بين الدروس">${pv ? `<a href="#p-${pv.id}">${ic('arrow-right', 24)}<span><small>السابق</small><b>${pv.ar}</b></span></a>` : `<a href="#home">${ic('arrow-right', 24)}<span><small>ارجع</small><b>كل الدروس</b></span></a>`}
          ${nx ? `<a class="p" href="#p-${nx.id}"><span><small>${nx.unit !== l.unit ? 'وحدة جديدة: ' + PD.units[nx.unit].t : 'التالي'}</small><b>${nx.ar}</b></span>${ic('arrow-left', 26)}</a>` : `<a class="p" href="#lab"><span><small>خلصت الدروس</small><b>اختبر عينك في النشاطات</b></span>${ic('arrow-left', 26)}</a>`}</nav>`;
    },
    mount(id, el) {
      const l = PD.byId[id];
      mountCompare(l, el); mountQuiz(l, el);
      if (l.demo === 'fogg') mountFogg(el);
      if (l.demo === 'hick') mountHick(el);
      const r = PD.$('#res', el);
      if (r) PD.seen(r, () => r.classList.add('go'));
    },
  };
})();
