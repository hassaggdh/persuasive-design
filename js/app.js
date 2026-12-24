/* =========================================================
   app.js — التشغيل: التنقل، القائمة، الوضع الليلي، حفظ التقدم
   كل صفحة عبارة عن view يسجّل نفسه في PD.views ويرجّع HTML وبعدها mount()
   ========================================================= */
(() => {
  const PD = window.PD, { ic } = PD.kit;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  PD.$ = $; PD.$$ = $$;

  /* ---------- تخزين محلي ---------- */
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem('pd:' + k)); return v ?? d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem('pd:' + k, JSON.stringify(v)); } catch { /* التصفح الخاص يمنع التخزين */ } },
  };
  PD.store = store;
  let done = store.get('done', []).filter((id) => PD.byId[id]);
  PD.isDone = (id) => done.includes(id);
  PD.finish = (id) => { if (!done.includes(id)) { done.push(id); store.set('done', done); drawProgress(); drawMenu(); } };
  PD.nextLesson = () => PD.lessons.find((l) => !done.includes(l.id)) || PD.lessons[0];

  /* ارتفاع النافذة كنسبة من ارتفاع الجوال (866)، تستخدمه CSS عشان الشاشة تدخل كاملة بدون تمرير */
  const fit = () => root.style.setProperty('--vh', (innerHeight / 866).toFixed(3));
  fit(); addEventListener('resize', fit);

  /* ---------- أدوات مشتركة ---------- */
  PD.still = () => root.classList.contains('still') || matchMedia('(prefers-reduced-motion: reduce)').matches;
  PD.map = (on) => on.length ? `<span class="map" role="img" aria-label="ترفع: ${on.map((x) => ({ M: 'الدافع', A: 'القدرة', P: 'المحفّز' })[x]).join(' و')}">${['M', 'A', 'P'].map((x) => `<i class="${on.includes(x) ? 'on' : ''}">${x}</i>`).join('')}</span>` : '';
  PD.mapText = (on) => ({ M: 'ترفع الدافع', A: 'ترفع القدرة', P: 'محفّز', PM: 'محفّز يرفع الدافع', PA: 'محفّز يرفع القدرة', AM: 'ترفع القدرة والدافع', MA: 'ترفع الدافع والقدرة', MP: 'ترفع الدافع وتحفّز', MAP: 'المعادلة كاملة' })[on.join('')] || '';
  PD.screen = (id, k) => { const s = PD.screens[id]; return typeof s === 'function' ? s(k || {}) : Array.isArray(s) ? s[k || 0] : s; };
  /* يشغّل الدالة أول ما يظهر العنصر */
  PD.seen = (el, fn, t = 0.35) => { if (!el) return; const o = new IntersectionObserver((e) => { if (e[0].isIntersecting) { o.disconnect(); fn(); } }, { threshold: t }); o.observe(el); PD.clean(() => o.disconnect()); };
  let cleaners = [];
  PD.clean = (fn) => cleaners.push(fn);

  /* ---------- النقاط المرقمة ----------
     تقرأ data-p من داخل الشاشة، وتحط نقطة على حافة الجوال بمستوى العنصر.
     الترقيم من فوق لتحت، فالأرقام دايماً مرتبة للعين. */
  PD.pins = (hold, edge) => {
    $$('.pin', hold).forEach((p) => p.remove());
    const dv = $('.dv', hold), scr = $('.scr', dv).getBoundingClientRect(), box = hold.getBoundingClientRect(), d = dv.getBoundingClientRect();
    const list = $$('[data-p]', dv).map((el) => { const r = el.getBoundingClientRect(); return { k: +el.dataset.p, el, x0: r.right, y: (Math.max(r.top, scr.top + 14) + Math.min(r.bottom, scr.bottom - 14)) / 2 - box.top }; }).sort((a, b) => a.y - b.y);
    /* عنصرين على نفس السطر: اليمين يُقرأ أول */
    for (let i = 0; i < list.length - 1; i++) if (list[i + 1].y - list[i].y < 9 && list[i + 1].x0 > list[i].x0 + 4) [list[i], list[i + 1]] = [list[i + 1], list[i]];
    list.forEach((it, i) => {
      if (i && it.y - list[i - 1].y < 34) it.y = list[i - 1].y + 34;
      const p = document.createElement('i');
      p.className = 'pin'; p.textContent = i + 1; p.style.top = it.y + 'px'; p.style.left = (edge === 'right' ? d.right : d.left) - box.left + 'px';
      hold.append(p); it.pin = p; it.n = i + 1; it.x = (edge === 'right' ? d.right : d.left) - box.left;
    });
    return list;
  };
  /* يضيء عنصر داخل الشاشة ويعتّم الباقي */
  PD.spot = (hold, el) => {
    const scr = $('.scr', hold); let v = $('.veil', scr);
    if (!v) { v = document.createElement('i'); v.className = 'veil'; scr.append(v); }
    if (!el) return v.classList.remove('on');
    const s = scr.getBoundingClientRect(), k = s.width / 390, r = el.getBoundingClientRect(), pad = 5;
    Object.assign(v.style, { left: (r.left - s.left) / k - pad + 'px', top: (r.top - s.top) / k - pad + 'px', width: r.width / k + pad * 2 + 'px', height: r.height / k + pad * 2 + 'px' });
    v.classList.add('on');
  };

  /* ---------- الترويسة والقائمة ---------- */
  function drawProgress() {
    const n = done.length, c = 2 * Math.PI * 11, nx = PD.nextLesson();
    const p = $('#prog');
    p.href = '#p-' + nx.id;
    p.setAttribute('aria-label', `أنجزت ${n} من ${PD.lessons.length}. تابع: ${nx.ar}`);
    p.title = 'تابع: ' + nx.ar;
    p.innerHTML = `<svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="11" fill="none" stroke="var(--line)" stroke-width="4"/><circle cx="13" cy="13" r="11" fill="none" stroke="var(--good)" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(c * n) / PD.lessons.length} ${c}" ${n ? '' : 'opacity="0"'}/></svg><span>${n}<b> من ${PD.lessons.length}</b></span>`;
  }
  function drawMenu() {
    const cur = location.hash.slice(3);
    $('#menu .wrap').innerHTML = `<div class="mob"><a href="#home">الرئيسية</a><a href="#lab">النشاطات</a><a href="#about">المصادر</a></div><div class="cols">${PD.units.map((u) => `<section><h2>${u.t}</h2>${u.l.map((id) => { const l = PD.byId[id]; return `<a href="#p-${id}" ${cur === id && location.hash.startsWith('#p-') ? 'aria-current="page"' : ''}><span>${l.n}</span><span>${l.ar}</span>${done.includes(id) ? ic('check-circle.fill', 20) : ''}</a>`; }).join('')}</section>`).join('')}</div>`;
  }
  const menu = $('#menu'), btns = $$('[data-menu]');
  function setMenu(open) {
    menu.hidden = !open;
    btns.forEach((b) => b.setAttribute('aria-expanded', open));
    $('#burger').innerHTML = ic(open ? 'x' : 'list', 26);
    document.body.style.overflow = open && innerWidth <= 900 ? 'hidden' : '';
  }
  btns.forEach((b) => (b.onclick = () => setMenu(menu.hidden)));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); btns.find((b) => b.offsetParent)?.focus(); } });
  document.addEventListener('pointerdown', (e) => { if (!menu.hidden && !e.target.closest('#menu,[data-menu]')) setMenu(false); });

  /* ---------- الوضع الليلي وتقليل الحركة ---------- */
  const isDark = () => (root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches);
  function drawTheme() { const b = $('#theme'); b.innerHTML = ic(isDark() ? 'sun' : 'moon', 24); b.setAttribute('aria-label', isDark() ? 'الوضع الفاتح' : 'الوضع الليلي'); }
  $('#theme').onclick = () => { root.dataset.theme = isDark() ? 'light' : 'dark'; store.set('theme', root.dataset.theme); drawTheme(); };
  PD.setStill = (on) => { root.classList.toggle('still', on); store.set('still', on); };
  if (store.get('still', false)) root.classList.add('still');

  /* ---------- التنقل ---------- */
  const ALIAS = { value: 'framing' }; // روابط الموقع القديم تبقى شغّالة
  function route() {
    const h = decodeURIComponent(location.hash.slice(1)) || 'home';
    if (h.startsWith('p-')) { const id = ALIAS[h.slice(2)] || h.slice(2); if (PD.byId[id]) return ['lesson', id]; }
    if (h === 'lab') return ['lab'];
    if (h.startsWith('lab-') && PD.gameList.some((g) => g.id === h.slice(4))) return ['play', h.slice(4)];
    if (['about', 'contact', 'sources'].includes(h)) return ['about'];
    return ['home'];
  }
  let first = true;
  function render() {
    const [name, arg] = route(), v = PD.views[name];
    const draw = () => {
      cleaners.forEach((f) => f()); cleaners = [];
      const el = $('#view');
      el.innerHTML = v.html(arg);
      document.title = (v.title ? v.title(arg) + ' · ' : '') + 'التصميم الإقناعي';
      $$('.hd .n').forEach((a) => a.classList.toggle('on', a.dataset.v === (name === 'play' ? 'lab' : name)));
      drawMenu();
      scrollTo(0, 0);
      v.mount?.(arg, el);
      if (!first) { const t = $('h1', el); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } }
      first = false;
    };
    if (!first && document.startViewTransition && !PD.still()) {
      // المتصفح قد يلغي الحركة (التبويب بالخلفية مثلاً)، والصفحة تتحدّث على أي حال
      const vt = document.startViewTransition(draw);
      vt.ready.catch(() => {}); vt.finished.catch(() => {});
    } else draw();
  }
  addEventListener('hashchange', render);
  PD.go = render;
  drawTheme(); drawProgress(); setMenu(false);
  document.fonts.ready.then(() => { dispatchEvent(new Event('resize')); });
  render();
})();
