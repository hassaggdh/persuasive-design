/* plot.js — رسم نموذج فوغ: الدافع عمودي، القدرة أفقي، وخط الفعل بينهم.
   يُستخدم في الرئيسية ودرس فوغ ونشاط «ركّب الشاشة». */
(() => {
  const X = (a) => 44 + a * 274, Y = (m) => 214 - m * 200;
  const line = (a) => 0.2 + 0.12 / (a + 0.08);
  const pts = () => Array.from({ length: 47 }, (_, i) => 0.08 + (i / 46) * 0.92).map((a) => [X(a), Y(Math.min(0.99, line(a)))]);
  const PD = window.PD;

  PD.plot = {
    line,
    html() {
      const p = pts(), d = 'M' + p.map((q) => q.map((n) => n.toFixed(1)).join(' ')).join('L');
      return `<svg class="plot" viewBox="0 0 330 250" role="img" aria-label="رسم توضيحي: الدافع والقدرة وخط الفعل"><path class="up" d="${d}L318 14L${p[0][0].toFixed(1)} 14Z"/><path class="ax" d="M44 10V214H322"/><path class="ln" d="${d}"/>
        <text x="183" y="242" text-anchor="middle">القدرة</text><text x="46" y="242">صعب</text><text x="318" y="242" text-anchor="end">سهل</text><text transform="translate(26 112) rotate(-90)" text-anchor="middle">الدافع</text><text x="262" y="${(Y(line(0.8)) + 24).toFixed(0)}" text-anchor="middle">خط الفعل</text>
        <g class="cu"><circle class="rp" r="4"/><path d="M0 0V23L5.4 18L9.6 26.5L13.9 24.6L9.7 16.3H17.5Z"/></g></svg>`;
    },
    /* s: {m, a, p} بين 0 و1 — يرجّع هل النقطة فوق الخط */
    set(svg, s) {
      const g = svg.querySelector('.cu'), up = s.m > line(s.a);
      g.style.transform = `translate(${X(Math.min(1, s.a))}px,${Y(Math.min(0.97, s.m))}px)`;
      g.classList.toggle('ok', up);
      g.classList.toggle('go', up && !!s.p);
      return up;
    },
  };
})();
