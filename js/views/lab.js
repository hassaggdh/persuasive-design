/* النشاطات: صفحة الاختيار + شاشة اللعب الموحّدة لكل نشاط */
(() => {
  const PD = window.PD, { ic } = PD.kit;
  PD.views = PD.views || {};
  const mix = (a) => { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
  const best = (id) => PD.store.get('best-' + id, null);

  /* ---------- صفحة النشاطات ---------- */
  PD.views.lab = {
    title: () => 'النشاطات',
    html: () => `<div class="wrap"><header class="lb-h"><h1>النشاطات</h1><p class="lead">خمس طرق تختبر فيها عينك. تنفع لك لوحدك، أو اعرض الشاشة على فريقك وخلّهم يصوتون قبل ما تضغط.</p></header>
      <div class="gms">${PD.gameList.map((g) => { const b = best(g.id); return `<a class="gc${g.w ? ' w' : ''}" style="--gb:${g.c}" href="#lab-${g.id}"><h2>${g.t}</h2><p>${g.d}</p><div class="mi"><span>${g.n}</span>${b ? `<span>أفضل نتيجة: ${b}</span>` : ''}</div><div class="ps" aria-hidden="true">${g.s.map(([s, k]) => PD.screen(s, s === 'builder' ? { beauty: 1, social: 1, anchor: 1, signal: 1 } : k)).join('')}</div></a>`; }).join('')}</div></div>`,
  };

  /* ---------- أدوات اللعب ---------- */
  const head = (g, rounds, i, log) => `<div class="pl-h"><a href="#lab">${ic('arrow-right', 20)} النشاطات</a><h1>${g.t}</h1>${rounds ? `<div class="rd" role="img" aria-label="الجولة ${i + 1} من ${rounds}">${Array.from({ length: rounds }, (_, k) => `<i class="${log[k] === true ? 'y' : log[k] === false ? 'x' : k === i ? 'c' : ''}"></i>`).join('')}</div>` : ''}</div>`;
  const ops = (list) => list.map(([t], i) => `<button class="op" data-i="${i}">${t}<span class="mk"></span></button>`).join('');
  const verdict = (ok, title, why, link, last) => `<div class="fb" role="status"><b class="${ok ? 'g' : 'r'}">${ok ? 'صح.' : 'مو هذي.'}</b> <b>${title}</b><p style="margin-top:4px">${why}</p><div class="acts"><button class="b p" id="nxt">${last ? 'شوف النتيجة' : 'الجولة الجاية'}</button>${link ? `<a class="b q" href="#p-${link}">درس ${PD.byId[link].ar}</a>` : ''}</div></div>`;

  function finish(el, g, log, review) {
    const n = log.filter(Boolean).length, t = log.length, r = n / t;
    const prev = PD.store.get('bestn-' + g.id, -1);
    if (r >= prev) { PD.store.set('bestn-' + g.id, r); PD.store.set('best-' + g.id, `${n} من ${t}`); }
    const miss = review.filter((_, i) => !log[i]);
    el.innerHTML = `<div class="wrap">${head(g)}<div class="end"><div class="bg">${n} من ${t}</div><h2>${r === 1 ? 'عينك دقيقة، ولا غلطة.' : r >= 0.7 ? 'ممتاز، وباقي شوي.' : r >= 0.4 ? 'بداية زينة. راجع اللي تحت وارجع.' : 'لسا بدري. مرّ على الدروس وبتفرق معك.'}</h2>
      ${miss.length ? `<ul>${[...new Map(miss.map((m) => [m[0] + m[1], m])).values()].map(([id, note]) => `<li><a href="#p-${id}">${ic('book-open-text', 22)}<span>${PD.byId[id].ar}</span><small>${note}</small></a></li>`).join('')}</ul>` : '<p class="lead" style="margin-block:var(--s5)">جرّب نشاط ثاني، أو ركّب شاشة من الصفر.</p>'}
      <div class="acts"><button class="b p" id="again">العب مرة ثانية</button><a class="b" href="#lab">نشاط ثاني</a></div></div></div>`;
    PD.$('#again', el).onclick = () => PLAY[g.id](el, g);
    scrollTo(0, 0);
  }

  /* إذا الشرح طلع تحت حافة النافذة نجيبه للعين */
  const reveal = (el) => {
    const f = PD.$('.fb', el), r = f?.getBoundingClientRect();
    if (r && (r.bottom > innerHeight - 8 || r.top < 72)) f.scrollIntoView({ block: r.height < innerHeight - 150 ? 'center' : 'start', behavior: PD.still() ? 'auto' : 'smooth' });
    PD.$('#nxt', el)?.focus({ preventScroll: true });
  };
  const holdPins = (hold, bad) => { hold.classList.toggle('badp', !!bad); document.fonts.ready.then(() => hold.isConnected && PD.pins(hold, 'right')); };

  /* جولات بشاشة واحدة وخيارات: تخدم «سمِّ التقنية» و«شخّص بفوغ» و«إقناع أم خداع» */
  function single(el, g, rounds, view, review) {
    let i = 0; const log = [], { $, $$ } = PD;
    const draw = () => {
      const r = rounds[i], v = view(r);
      el.innerHTML = `<div class="wrap">${head(g, rounds.length, i, log)}<div class="st-g"><div class="hold">${PD.screen(r.s, v.k)}</div><div class="ask">${v.ask}<div class="${v.duo ? 'duo' : ''}">${v.duo ? v.o.map(([t], j) => `<button class="b" data-i="${j}">${t}</button>`).join('') : ops(v.o)}</div><div id="fb"></div></div></div></div>`;
      const bs = $$('[data-i]', el);
      bs.forEach((b) => (b.onclick = () => {
        if (log[i] !== undefined) return;
        const j = +b.dataset.i, ok = v.o[j][1]; log[i] = ok; $('.ask', el).classList.add('ans');
        bs.forEach((x, n) => { x.disabled = true; if (v.o[n][1]) { x.classList.add('ok'); if ($('.mk', x)) $('.mk', x).innerHTML = ic('check.bold', 15); } });
        if (!ok) { b.classList.add('no'); if ($('.mk', b)) $('.mk', b).innerHTML = ic('x.bold', 15); }
        if (v.duo) $('.duo', el).remove();
        $('.pl-h', el).outerHTML = head(g, rounds.length, i, log);
        $('#fb', el).innerHTML = verdict(ok, v.title, v.why, v.link, i === rounds.length - 1);
        v.after?.($('.hold', el), $('#fb', el));
        if (!v.noPins) holdPins($('.hold', el), v.bad);
        $('#nxt', el).onclick = () => { if (++i < rounds.length) { draw(); scrollTo(0, 0); } else finish(el, g, log, review); };
        reveal(el);
      }));
    };
    draw();
  }

  const PLAY = {
    /* ------------------------------------------------ أي شاشة أقنع؟ */
    ab(el, g) {
      const all = PD.lessons.filter((l) => l.id !== 'ethics'), { $, $$ } = PD;
      el.innerHTML = `<div class="wrap">${head(g)}<div class="st-g ab2 st0"><div class="two" data-v="0" aria-hidden="true">${[0, 1].map((k) => `<div class="pk"><div class="hold">${PD.screen('social', k)}</div></div>`).join('')}</div>
        <div class="ask"><h2>في كل جولة شاشتين لنفس التطبيق</h2><p class="lead">اختر الأقوى، وبعدها تطلع لك النقاط على الشاشة نفسها. إذا تعرضها على فريقك، خلّ الكل يصوّت قبل ما تضغط.</p><div class="start"><button class="b p" data-n="6">6 جولات سريعة</button><button class="b" data-n="${all.length}">كل الدروس، ${all.length} جولة</button></div></div></div></div>`;
      $$('[data-n]', el).forEach((b) => (b.onclick = () => run(+b.dataset.n)));
      const run = (n) => {
        const rounds = mix(all).slice(0, n).map((l) => ({ l, flip: Math.random() < 0.5 })); let i = 0; const log = [];
        const draw = () => {
          const { l, flip } = rounds[i], order = flip ? [1, 0] : [0, 1], nm = ['أ', 'ب'], [app, aim] = PD.abGoals[l.id] || [l.ar, 'يكمّل الخطوة'];
          el.innerHTML = `<div class="wrap">${head(g, n, i, log)}<div class="flip two-tabs" role="group" aria-label="بدّل بين الشاشتين">${nm.map((t, k) => `<button data-t="${k}" aria-pressed="${!k}">الشاشة ${t}</button>`).join('')}</div>
            <div class="st-g ab2"><div class="two" data-v="0">${order.map((v, k) => `<div class="pk" data-v="${v}"><i class="lt">${nm[k]}</i><div class="hold">${PD.screen(l.id, v)}</div></div>`).join('')}</div>
            <div class="ask" id="ask"><h2>${app}</h2><p class="lead">الهدف: ${aim}. أي شاشة أقنع؟</p><div class="duo">${order.map((v, k) => `<button class="b" data-pick="${v}">${nm[k]} أقنع</button>`).join('')}</div></div></div></div>`;
          const tab = (k) => { $('.two', el).dataset.v = k; $$('.two-tabs button', el).forEach((b, j) => b.setAttribute('aria-pressed', j === k)); };
          const pinAll = () => $$('.pk', el).forEach((p) => { if (p.offsetWidth) { const h = $('.hold', p); h.classList.toggle('badp', p.dataset.v === '0'); PD.pins(h, 'right'); } });
          const pick = (v) => {
            if (log[i] !== undefined) return;
            const ok = v === '1'; log[i] = ok;
            $('.pl-h', el).outerHTML = head(g, n, i, log);
            $$('.pk', el).forEach((p) => { const w = p.dataset.v === '1'; p.classList.add(w ? 'win' : 'lose'); Object.assign($('.lt', p), { innerHTML: ic(w ? 'check.bold' : 'x.bold', 18) }).setAttribute('aria-label', w ? 'الأقنع' : 'الأضعف'); });
            $('#ask', el).innerHTML = verdict(ok, l.ar, l.lead, l.id, i === n - 1).replace('<div class="acts">', `<ul>${l.good.slice(0, 3).map(([t, s]) => `<li><b>${t}</b><span>${s}</span></li>`).join('')}</ul><div class="acts">`);
            tab(order.indexOf(1)); pinAll();
            $('#nxt', el).onclick = () => { if (++i < n) { draw(); scrollTo(0, 0); } else finish(el, g, log, rounds.map((r) => [r.l.id, r.l.en])); };
            reveal(el);
          };
          $$('.two-tabs button', el).forEach((b) => (b.onclick = () => { tab(+b.dataset.t); if (log[i] !== undefined) pinAll(); }));
          $$('[data-pick]', el).forEach((b) => (b.onclick = () => pick(b.dataset.pick)));
          /* بالماوس: الضغط على الشاشة نفسها اختيار. باللمس لا، عشان ما يختار بالغلط وهو يتفرج */
          if (matchMedia('(hover:hover)').matches) $$('.pk', el).forEach((p) => { p.classList.add('can'); $('.hold', p).onclick = () => pick(p.dataset.v); });
        };
        draw(); scrollTo(0, 0);
      };
    },

    /* ------------------------------------------------ سمِّ التقنية */
    name(el, g) {
      const rounds = mix(PD.nameGame);
      single(el, g, rounds, (r) => ({ ask: '<h2>وش التقنية الأوضح هنا؟</h2>', o: mix([[PD.byId[r.a].ar, true], ...r.o.map((x) => [PD.byId[x].ar, false])]), title: PD.byId[r.a].ar + '.', why: r.why, link: r.a }), rounds.map((r) => [r.a, PD.byId[r.a].en]));
    },

    /* ------------------------------------------------ إقناع أم خداع؟ */
    dark(el, g) {
      const rounds = mix(PD.darkGame);
      single(el, g, rounds, (r) => ({ ask: `<h2>إقناع نزيه، أو نمط خادع؟</h2><p class="ctx">${r.c}</p>`, duo: true, o: [['إقناع نزيه', !r.d], ['نمط خادع', r.d]], title: r.n + '.', why: r.why, link: r.l, bad: r.d }), rounds.map((r) => [r.l, r.n]));
    },

    /* ------------------------------------------------ شخّص بفوغ */
    fogg(el, g) {
      const rounds = mix(PD.foggGame), N = { spark: 'شرارة، ترفع دافعه', facilitator: 'مُيسِّر، يسهّل عليه', signal: 'إشارة، تذكّره وبس' }, { $, $$ } = PD;
      single(el, g, rounds, (r) => ({
        k: 0, noPins: true,
        ask: `<div class="ctx"><b>${r.t}</b>${r.c}</div><h2>أي محفّز يحتاج؟</h2>`,
        o: Object.keys(N).map((k) => [N[k], k === r.a]), title: PD.byId[r.a].ar + '.', why: r.why, link: r.a,
        after(hold, fb) {
          const f = document.createElement('div'); f.className = 'flip'; f.innerHTML = '<button aria-pressed="false">الشاشة الحالية</button><button aria-pressed="true">بعد الحل</button>';
          const show = (k) => { hold.innerHTML = PD.screen(r.s, k); hold.classList.toggle('badp', !k); PD.pins(hold, 'right'); $$('button', f).forEach((b, i) => b.setAttribute('aria-pressed', i === k)); };
          $('p', fb).after(f); $$('button', f).forEach((b, i) => (b.onclick = () => show(i))); show(1);
        },
      }), rounds.map((r) => [r.a, r.t]));
    },

    /* ------------------------------------------------ ركّب الشاشة */
    build(el, g) {
      const { $, $$ } = PD, st = {}, row = (b) => `<button class="tg-row${b.dark ? ' dk' : ''}" role="switch" aria-checked="false" data-k="${b.k}"><span class="k"></span>${b.n}</button>`;
      const list = mix(PD.build);
      el.innerHTML = `<div class="wrap">${head(g)}<div class="bld"><div class="hold">${PD.screen('builder')}</div>
        <div><h2>وصّله فوق خط الفعل، وخلّ ثقته عالية</h2><p class="sm" style="margin-bottom:var(--s3)">بعض المفاتيح نزيه وبعضها خادع. ما كتبنا لك أيّها.</p><div class="tgs">${list.map(row).join('')}</div></div>
        <div class="c2">${PD.plot.html()}<p class="verdict" id="vd" aria-live="polite" style="min-height:0"></p><div class="trust"><h2>ثقته فيك</h2><div role="img" id="tl"><i></i></div></div><div class="acts" style="margin-top:var(--s5)"><button class="b p" id="pub">انشر الشاشة</button><button class="b" id="rst">صفّر</button></div></div>
        <div class="rep" id="rep" hidden></div></div></div>`;
      const calc = () => PD.build.filter((b) => st[b.k]).reduce((x, b) => ({ m: x.m + b.m, a: x.a + b.a, p: x.p || b.p, t: x.t + b.t }), { m: 0.28, a: 0.35, p: false, t: 58 });
      let up = false, s;
      const paint = (k) => {
        $('.hold', el).innerHTML = PD.screen('builder', st);
        if (k) $$(`[data-t^="${k}"]`, el).forEach((x) => x.classList.add('fresh'));
        $$('.tg-row', el).forEach((b) => b.setAttribute('aria-checked', !!st[b.dataset.k]));
        s = calc(); up = PD.plot.set($('.plot', el), s);
        const t = Math.max(4, Math.min(100, s.t)), bar = $('.trust i', el);
        bar.style.width = t + '%'; bar.style.background = t < 35 ? 'var(--bad)' : ''; $('#tl', el).setAttribute('aria-label', t < 35 ? 'الثقة منخفضة' : t < 65 ? 'الثقة متوسطة' : 'الثقة عالية');
        $('#vd', el).innerHTML = up ? (s.p ? '<b>فوق الخط، ومعه إشارة.</b>' : '<b>فوق الخط، والزر ضايع.</b>') : '<b>تحت الخط.</b>';
        $('#rep', el).hidden = true;
      };
      $$('.tg-row', el).forEach((b) => (b.onclick = () => { st[b.dataset.k] = !st[b.dataset.k]; paint(st[b.dataset.k] ? b.dataset.k : ''); }));
      $('#rst', el).onclick = () => { Object.keys(st).forEach((k) => delete st[k]); paint(); };
      $('#pub', el).onclick = () => {
        const on = PD.build.filter((b) => st[b.k]), dk = on.filter((b) => b.dark), rep = $('#rep', el), win = up && s.p && !dk.length;
        const ttl = !on.length ? 'نشرتها مثل ما هي، ومحد حجز.' : win ? 'حجز، وبيرجع لك مرة ثانية.' : dk.length && up && s.p ? 'حجز اليوم، وما بيرجع بكرة.' : dk.length ? 'لا حجز، ولا ثقة.' : !s.p ? 'مقتنع، وما لقى الزر.' : 'الزر واضح، والسبب ناقص.';
        rep.hidden = false;
        rep.innerHTML = `<h2 tabindex="-1">${ttl}</h2><ul>${on.map((b) => `<li>${b.dark ? '<b style="color:var(--bad)">خادع:</b>' : '<b style="color:var(--good)">نزيه:</b>'} ${b.r} <a class="lnk" href="#p-${b.l}">درس ${PD.byId[b.l].ar}</a></li>`).join('') || '<li>شغّل تقنية وحدة على الأقل، وشوف المؤشر وين يروح.</li>'}</ul>${win ? '' : `<p>${dk.length ? 'طفّ المفاتيح الخادعة وعوّضها بتقنية نزيهة.' : !s.p ? 'شغّل «الإشارة» عشان يعرف وش يسوي.' : 'ارفع الدافع بتقنية أو تقنيتين.'}</p>`}`;
        if (win) { PD.store.set('best-build', `${on.length} تقنيات نزيهة`.replace(/^2 تقنيات/, 'تقنيتين').replace(/^1 تقنيات نزيهة/, 'تقنية وحدة')); }
        rep.scrollIntoView({ block: 'nearest', behavior: PD.still() ? 'auto' : 'smooth' }); $('h2', rep).focus({ preventScroll: true });
      };
      paint();
    },
  };

  PD.views.play = {
    title: (id) => PD.gameList.find((g) => g.id === id).t,
    html: () => '',
    mount(id, el) { PLAY[id](el, PD.gameList.find((g) => g.id === id)); },
  };
})();
