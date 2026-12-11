'use strict';
/* ITQ 파워포인트 — 주차 시범 장과 주차 확인 연습을 수업 화면(talk-outline·process-flow)에 잇는다.
   ip-weeks.js 다음, lesson-nav.js 앞에 defer 로 둔다(이동 띠의 ?w=N 이 이 장들까지 보고 넘긴다).
   - 그 주의 기존 장 바로 뒤에 「N주 · 시범」 장(유인물 예제와 같은 표·그림)을 끼운다. 17주처럼 기존 장이 없는 주는 끝에 붙는다.
   - 수업 안 코드는 처음 장 목록만 알므로, 이전·다음 장 단추를 새로 잇고 위치 표시를 모든 장으로 다시 센다.
   - #practice 아래에 주마다 두 문항. 한 번 고르면 바로 채점하고 다시 고를 수 없다. 정답 자리는 원고에서 섞었다. */
(() => {
  const W = window.ipWeeks;
  if (!W) return;
  const MOD = {'talk-outline.html': [1, 1, 8], 'process-flow.html': [2, 9, 17]}[location.pathname.split('/').pop()];
  if (!MOD) return;
  const [m, a, b] = MOD, weeks = [];
  for (let w = a; w <= b; w++) weeks.push(w);
  const pad = w => String(w).padStart(2, '0');
  const range = t => { const r = String(t).match(/^(\d+)(?:\s*~\s*(\d+))?주/); return r ? [+r[1], +(r[2] || r[1])] : null; };
  const el = id => document.getElementById(id);
  const groups = {};
  let list = null;
  const head = s => ((s.querySelector('small') || {}).textContent || '').trim();
  const links = w => `<a href="handout/w${pad(w)}.html">${w}주 유인물</a><a href="#practice">${w}주 확인 연습</a><a href="handout/m${m}-plus.html">보충지 ${m}</a><a href="#assignment">파일 과제</a>`;

  const css = document.createElement('style');
  css.textContent = '.wk-fig{margin:10px 0;overflow-x:auto}.wk-fig svg{display:block;max-width:100%;height:auto;margin:6px auto;background:#fff}.wk-fig figure{margin:0 auto}'
    + '.wk-fig table{border-collapse:collapse;width:100%;min-width:420px;margin:8px 0;font-size:15px;background:#fff}.wk-fig th,.wk-fig td{border:1px solid #a7b4b8;padding:5px 7px;vertical-align:top}.wk-fig th{background:#eef3f4}.wk-fig .c{text-align:center}'
    + '.wk-fig .hd-two{display:grid;gap:10px;align-items:center}@media (max-width:820px){.wk-fig .hd-two{grid-template-columns:1fr!important}}'
    + '.wk-links{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px}.wk-links a{display:inline-flex;align-items:center;min-height:40px;padding:6px 14px;border:1px solid #9cafb5;border-radius:999px;background:#fff;color:#194d64;font-weight:650;text-decoration:none}'
    + '#practice .wk-q{border:1px solid #c3cfd1;border-radius:10px;padding:10px 14px;margin:12px 0;background:#fff}#practice .wk-q.now{border-color:#194d64;box-shadow:0 0 0 2px rgba(25,77,100,.2)}'
    + '#practice .wk-q h3{margin:4px 0}#practice .wk-row{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0}'
    + '#practice .wk-row button{min-height:44px;padding:8px 14px;text-align:left;max-width:100%}#practice .wk-row button:disabled{opacity:1;cursor:default}'
    + '#practice .wk-row button.ok{background:#e3f6e8;border-color:#2e8b57;font-weight:700}#practice .wk-row button.no{background:#fde8e8;border-color:#c0392b}'
    + '.wk-sheets{margin:8px 0;line-height:2}.wk-sheets a{margin:0 2px}@media print{#practice,.wk-links,.wk-sheets{display:none!important}}';
  document.head.append(css);

  /* 1. 시범 장 */
  const slides = el('slides');
  const all = () => Array.from(slides.querySelectorAll('article.slide'));
  if (slides) {
    const arts = all(), lastOf = {};
    for (const s of arts) { const r = range(head(s)); if (r) for (let w = r[0]; w <= r[1]; w++) lastOf[w] = s; }
    let tail = arts[arts.length - 1];
    for (const w of weeks) {
      for (const x of W.slides[w] || []) {
        const art = document.createElement('article'); art.className = 'slide'; art.hidden = true;
        const cut = x.h.indexOf(' — '), h1 = cut < 0 ? x.h : x.h.slice(0, cut), h2 = cut < 0 ? '' : x.h.slice(cut + 3);
        art.innerHTML = `<small>${h1}</small><h3>${h2 || h1}</h3><p></p><div class="wk-fig">${x.x || ''}</div><p><b></b></p><nav class="wk-links" aria-label="이번 주 자료">${links(w)}</nav>`;
        art.querySelector('p').textContent = x.t; art.querySelector('p b').textContent = x.a;
        const after = lastOf[w] || tail; after.after(art); lastOf[w] = art; if (after === tail) tail = art;
      }
    }
    const old = [el('prev'), el('next')];
    if (old[0] && old[1]) {                       // 수업 코드가 잡고 있는 단추를 새 단추로 바꿔 모든 장을 넘긴다
      const [prev, next] = old.map(x => { const y = x.cloneNode(true); x.replaceWith(y); return y; });
      let cur = Math.max(0, all().findIndex(s => !s.hidden));
      const show = i => {
        const list = all(); cur = Math.max(0, Math.min(i, list.length - 1));
        list.forEach((s, k) => { s.hidden = k !== cur; });
        const pos = el('position'); if (pos) pos.textContent = (cur + 1) + ' / ' + list.length;
        prev.disabled = cur === 0; next.disabled = cur === list.length - 1;
        const r = range(head(list[cur])); if (r) setWeek(Math.min(Math.max(r[0], a), b));
      };
      prev.addEventListener('click', () => show(cur - 1));
      next.addEventListener('click', () => show(cur + 1));
      show(cur);
    }
  }

  /* 2. 주차 확인 연습 — 수업의 #practice 칸 아래에 붙인다 */
  let sec = el('practice');
  if (!sec) { sec = document.createElement('section'); sec.id = 'practice'; (el('worksheet') || el('assignment')).before(sec); }
  const box = document.createElement('div');
  box.innerHTML = '<h3>주차별 확인 연습 · 주마다 두 문항</h3><p>한 번 고르면 바로 채점되고 다시 고를 수 없습니다. 틀린 문항은 해설을 읽고 그 주 유인물로 돌아가세요.</p><div class="wk-list"></div>';
  sec.append(box);
  list = box.querySelector('.wk-list');
  for (const w of weeks) {
    const g = document.createElement('div'); g.className = 'wk-q'; groups[w] = g;
    const h = document.createElement('h3'); h.textContent = w + '주 확인 연습'; g.append(h);
    const go = document.createElement('p');
    go.innerHTML = `<a href="handout/w${pad(w)}.html">${w}주 유인물</a> · <a href="handout/m${m}-plus.html">보충지 ${m}</a>`; g.append(go);
    (W.practice[w] || []).forEach((p, i) => {
      const item = document.createElement('div'); item.className = 'wk-item';
      const q = document.createElement('p'); const qb = document.createElement('b'); qb.textContent = (i + 1) + '. ' + p.q; q.append(qb); item.append(q);
      const row = document.createElement('div'); row.className = 'wk-row'; item.append(row);
      const out = document.createElement('p'); out.setAttribute('role', 'status');
      p.o.forEach((o, k) => {
        const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = o;
        btn.addEventListener('click', () => {
          row.querySelectorAll('button').forEach((x, j) => { x.disabled = true; if (j === p.k) x.classList.add('ok'); });
          if (k !== p.k) btn.classList.add('no');
          out.textContent = (k === p.k ? '맞았습니다. ' : '아쉬워요. 정답은 「' + p.o[p.k] + '」. ') + p.why;
        });
        row.append(btn);
      });
      item.append(out); g.append(item);
    });
    list.append(g);
  }
  const nav = document.querySelector('header nav');
  if (nav) {
    const hw = document.createElement('p'); hw.className = 'wk-sheets';
    hw.innerHTML = '주차 유인물(A4) ' + weeks.map(w => `<a href="handout/w${pad(w)}.html">${w}주</a>`).join(' · ') + ` · <a href="handout/m${m}-plus.html">보충지 ${m}</a>`;
    nav.after(hw);
  }
  function setWeek(w) {
    for (const k in groups) groups[k].classList.toggle('now', +k === w);
    if (list && groups[w] && list.firstElementChild !== groups[w]) list.prepend(groups[w]);
  }
  const qw = parseInt(new URLSearchParams(location.search).get('w'), 10);
  setWeek(qw >= a && qw <= b ? qw : a);
})();
