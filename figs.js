/* ══════════════════════════════════════════════════════════════
   ITQ 파워포인트 — 그림 모음 (보조04 · 2026-10-01)
   공용 그리기 도우미 links/fig.js 를 쓴다. index.html(배우기) · 수업 슬라이드가 함께 부른다.

   한 칸의 모양
     키: { cap:'캡션 한 줄', cards:['배우기 카드 제목'…], draw:function(){ … } }
       cards — index.html 의 LEARN 카드 제목(t)과 **똑같이**. 그 카드 본문 아래에 그림이 붙는다.
       슬라이드는 lesson.js 의 fig:'키' 로 부른다(figq:1 이면 정답 이름표를 ? 로 가린다).

   근거: 배우기 카드 본문 · 수업 슬라이드 요점(교재 『ITQ 2021 파워포인트』 목차·배점·문제지 쪽을 보고 정리한 것).
         슬라이드 안의 글자(공정 개요 · Smart Factory …)는 모양을 보이려는 예시다. 기출 ≪출력형태≫를 따라 그리지 않았다.
   flow 는 ITQ 한글 · axis2 는 ITQ 엑셀 figs.js 에서 복사한 것 — 한쪽을 고치면 다른 쪽도.
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C;
  var t = F.t, box = F.box, line = F.line, arrow = F.arrow, callout = F.callout;

  /* 작은 도우미 */
  function sl(x, y, w, h, o) { /* 슬라이드 한 장 */
    o = o || {};
    return box(x, y, w, h, { fill: o.fill || '#fff', c: o.c || C.line, w: o.w || 1.4, r: 3, dash: o.dash });
  }
  function tl(x1, x2, y, o) { o = o || {}; return line(x1, y, x2, y, { c: o.c || C.grayM, w: o.w || 5 }); }
  function file(x, y, lab, o) {
    o = o || {};
    return F.path('M' + x + ',' + y + ' H' + (x + 18) + ' L' + (x + 26) + ',' + (y + 8) + ' V' + (y + 32) + ' H' + x + ' Z',
      { fill: o.fill || '#fff', c: o.c || C.ink, w: 1.6, dash: o.dash }) +
      t(x + 13, y + 19, lab, { a: 'm', b: 1, size: 15, c: o.lc || C.ink, halo: false });
  }
  function checker(x, y, w, h, k) { /* 투명 = 바둑판 */
    var s = '';
    for (var i = 0; i * k < h; i++) for (var j = 0; j * k < w; j++)
      if ((i + j) % 2) s += '<rect x="' + (x + j * k) + '" y="' + (y + i * k) + '" width="' + Math.min(k, w - j * k) + '" height="' + Math.min(k, h - i * k) + '" fill="#e5e7eb"/>';
    return box(x, y, w, h, { fill: '#fff', c: C.line, w: 1, r: 0 }) + s;
  }
  function logo(cx, cy) { /* 예시 로고 */
    return '<circle cx="' + cx + '" cy="' + cy + '" r="13" fill="' + C.blue + '"/>' +
      t(cx + 18, cy, 'LOGO', { size: 13, b: 1, c: C.blue, halo: false });
  }
  function grad(x, y, w, h, c, n) { /* 그라데이션 흉내(선형 아래쪽) — id 참조 없이 띠를 쌓는다 */
    var s = '', k = n || 10;
    for (var i = 0; i < k; i++) s += '<rect x="' + x + '" y="' + (y + h * i / k) + '" width="' + w + '" height="' + (h / k + 0.5) + '" fill="' + c + '" opacity="' + (0.12 + 0.7 * i / (k - 1)).toFixed(2) + '"/>';
    return s + box(x, y, w, h, { fill: 'none', c: c, w: 1.2, r: 2 });
  }
  /* 마스터가 들어간 슬라이드 모양 (제목 도형 · 로고 · 번호) */
  function mastered(x, y, w, h, n, on) {
    var s = sl(x, y, w, h);
    if (on) {
      s += box(x + 6, y + 6, w - 12, h * 0.2, { fill: C.greenL, c: C.green, w: 1, r: 2 });
      s += '<circle cx="' + (x + 12) + '" cy="' + (y + h - 9) + '" r="4" fill="' + C.blue + '"/>';
      s += t(x + w - 6, y + h - 9, String(n), { a: 'e', size: 13, b: 1, c: C.sub, halo: false });
    }
    return s;
  }

  return {

  /* ─────────── 시험 개요 ─────────── */
  six: { cards: ['ITQ 파워포인트는 이렇게 생겼습니다'],
    cap: '슬라이드 여섯 장 + 전체구성 — 뒤로 갈수록 배점이 커진다',
    draw: function () {
      var s = box(14, 14, 452, 40, { fill: C.greenL, c: C.green, w: 1.4, label: '전체구성 60점 — A4 · 슬라이드 마스터 · 번호', size: 15 });
      var P = [['1', '표지', 40], ['2', '목차', 60], ['3', '텍스트/동영상', 60], ['4', '표', 80], ['5', '차트', 100], ['6', '도형', 100]];
      P.forEach(function (p, i) {
        var x = 14 + (i % 3) * 154, y = 68 + Math.floor(i / 3) * 96, big = p[2] >= 100;
        s += sl(x, y, 144, 84, { fill: big ? C.orangeL : '#fff', c: big ? C.orange : C.line, w: big ? 1.8 : 1.4 });
        s += t(x + 10, y + 16, '슬라이드 ' + p[0], { size: 13, b: 1, c: C.blue });
        s += t(x + 10, y + 40, p[1], { size: 15, b: 1 });
        s += t(x + 134, y + 68, p[2] + '점', { a: 'e', size: 17, b: 1, c: big ? C.orange : C.ink, ans: big });
        /* 작은 모양 */
        var gx = x + 86, gy = y + 30;
        if (i === 3) for (var r = 0; r < 3; r++) for (var c = 0; c < 3; c++) s += box(gx + c * 14, gy + r * 9, 14, 9, { fill: r ? '#fff' : C.blueL, c: C.sub, w: 0.8, r: 0 });
        if (i === 4) [18, 26, 14].forEach(function (h, k) { s += box(gx + k * 14, gy + 28 - h, 9, h, { fill: C.blue, c: C.blue, w: 0.5, r: 0 }); });
        if (i === 5) s += '<circle cx="' + (gx + 12) + '" cy="' + (gy + 14) + '" r="10" fill="' + C.purpleL + '" stroke="' + C.purple + '"/>' + box(gx + 22, gy + 4, 22, 20, { fill: C.greenL, c: C.green, w: 1, r: 2 });
      });
      return F.svg(480, 262, s);
    } },

  /* ─────────── 유형 01 · 전체구성 ─────────── */
  noExtra: { cards: ['답안 작성요령 — 파워포인트만의 규칙'],
    cap: '멋있게 꾸미는 시험이 아니다 — ≪출력형태≫에 없는 효과 · 세부조건 번호는 넣지 않는다',
    draw: function () {
      var s = '';
      s += t(118, 26, '≪출력형태≫', { a: 'm', b: 1, size: 16 });
      s += sl(18, 40, 200, 130);
      s += box(48, 70, 140, 60, { fill: C.blueL, c: C.blue, w: 1.4, r: 6, label: '공정 개요', size: 15 });
      s += t(356, 26, '내 답안', { a: 'm', b: 1, size: 16, c: C.red });
      s += sl(256, 40, 200, 130);
      s += box(292, 76, 140, 60, { fill: C.grayM, c: 'none', r: 6 });
      s += box(286, 70, 140, 60, { fill: C.blueL, c: C.red, w: 3.2, r: 6, label: '공정 개요', size: 15 });
      s += '<circle cx="276" cy="58" r="12" fill="none" stroke="' + C.red + '" stroke-width="1.6" stroke-dasharray="3 3"/>' +
        t(276, 58, '1', { a: 'm', size: 13, b: 1, c: C.red, halo: false });
      s += t(356, 190, '임의 그림자 · 외곽선 → 감점', { a: 'm', size: 14, b: 1, c: C.red });
      s += t(356, 212, '세부조건 번호(점선원) 입력 ✗', { a: 'm', size: 14, b: 1, c: C.red });
      s += t(18, 240, '크기 A4 Paper · 슬라이드 6개 · 파일 하나 (나누면 실격)', { size: 14, c: C.sub });
      return F.svg(480, 252, s);
    } },

  master: { cards: ['슬라이드 마스터가 왜 60점짜리인가', '제출 전 30초 점검'],
    cap: '슬라이드 마스터에 한 번 만들면 2~6번에 똑같이 들어간다 — 1번(표지)에는 없어야 한다',
    draw: function () {
      var s = '';
      s += t(90, 26, '슬라이드 마스터', { a: 'm', b: 1, size: 16, c: C.green, ans: true });
      s += sl(14, 40, 152, 112, { c: C.green, w: 2 });
      s += box(24, 50, 132, 26, { fill: C.greenL, c: C.green, w: 1.4, r: 3, label: '제목 도형', size: 14 });
      s += '<circle cx="34" cy="138" r="7" fill="' + C.blue + '"/>' + t(46, 138, '로고', { size: 13, b: 1, c: C.blue });
      s += t(156, 138, '번호', { a: 'e', size: 13, b: 1, c: C.sub });
      s += arrow(170, 96, 196, 96, { c: C.green, w: 2.4 });
      for (var i = 0; i < 6; i++) {
        var x = 204 + (i % 3) * 90, y = 34 + Math.floor(i / 3) * 76;
        s += mastered(x, y, 82, 60, i + 1, i > 0);
        s += t(x + 41, y + 38, i ? '' : '표지', { a: 'm', size: 13, c: C.sub });
      }
      s += line(206, 36, 284, 92, { c: C.red, w: 1.6 }) ;
      s += t(466, 186, '1번에는 제목 · 로고 · 번호 없음', { a: 'e', size: 14, b: 1, c: C.red, ans: true });
      s += t(18, 186, '[보기] → 슬라이드 마스터', { size: 13, c: C.sub, ans: true });
      s += t(18, 212, '번호 : 머리글/바닥글 → 「제목 슬라이드에는 표시 안 함」 체크', { size: 13, c: C.sub });
      return F.svg(480, 230, s);
    } },

  transparent: { cards: ['슬라이드 마스터가 왜 60점짜리인가', '표지 디자인 (40점)'],
    cap: '로고 그림의 회색 배경 — 투명한 색 설정으로 누른 색을 없앤다 (로고는 예시)',
    draw: function () {
      var s = '';
      s += box(24, 40, 150, 80, { fill: '#cbd5e1', c: C.line, w: 1, r: 0 }) + logo(62, 80);
      s += F.path('M150,98 l0,18 l5,-5 l4,9 l4,-2 l-4,-9 l7,0 z', { fill: '#fff', c: C.ink, w: 1.2 });
      s += t(99, 140, '회색 부분을 클릭', { a: 'm', size: 14 });
      s += arrow(186, 80, 290, 80, { c: C.blue, w: 2.2 });
      s += t(238, 56, '[그림 서식] → 색', { a: 'm', size: 13, c: C.sub });
      s += t(238, 104, '투명한 색 설정', { a: 'm', size: 15, b: 1, c: C.blue, ans: true });
      s += checker(302, 40, 150, 80, 10) + logo(340, 80);
      s += t(377, 140, '배경이 사라진다', { a: 'm', size: 14, b: 1, c: C.green });
      s += t(240, 180, '마스터의 하단 로고 · 표지의 로고 모두 같은 방법', { a: 'm', size: 14, c: C.sub });
      return F.svg(480, 198, s);
    } },

  /* ─────────── 유형 02 · 표지 ─────────── */
  cover: { cards: ['표지 디자인 (40점)'],
    cap: '슬라이드 1 표지 — 도형(그림 채우기) · 워드아트(변환 · 반사) · 로고 (글자는 예시)',
    draw: function () {
      var s = sl(14, 14, 300, 200);
      /* 도형 — 그림 채우기 + 부드러운 가장자리 */
      s += box(34, 30, 260, 104, { fill: '#e0ecff', c: '#bfd3f5', w: 4, r: 14 });
      s += F.path('M44,124 L96,70 L130,104 L170,58 L230,124 Z', { fill: '#a7c4ef', c: 'none' });
      s += '<circle cx="250" cy="58" r="12" fill="#fde68a"/>';
      /* 워드아트 — 삼각형 위로 */
      var word = 'Smart Factory', n = word.length, w = '', r = '';
      for (var i = 0; i < n; i++) {
        var x = 60 + i * 16, dy = -Math.min(i, n - 1 - i) * 3.4;
        w += t(x, 170 + dy, word[i], { a: 'm', size: 20, b: 1, c: C.purple, halo: false });
        r += t(x, 184 + dy, word[i], { a: 'm', size: 20, b: 1, c: C.purple, halo: false });
      }
      s += w + '<g opacity=".22" transform="translate(0 372) scale(1 -1)">' + r + '</g>';
      s += logo(252, 196);
      /* 이름표 */
      s += callout(290, 50, 326, 40, '도형', { a: 's', b: 1, size: 15 });
      s += t(326, 60, '그림 채우기 · 투명도', { size: 13, c: C.sub }) + t(326, 78, '부드러운 가장자리', { size: 13, c: C.sub });
      s += callout(214, 150, 326, 124, '워드아트', { a: 's', b: 1, size: 15, c: C.purple, tc: C.purple, ans: true });
      s += t(326, 144, '변환 · 텍스트 반사', { size: 13, c: C.sub, ans: true });
      s += callout(316, 196, 326, 190, '로고', { a: 's', b: 1, size: 15, c: C.blue, tc: C.blue });
      s += t(326, 210, '회색 → 투명한 색', { size: 13, c: C.sub });
      s += t(14, 238, '표지에는 마스터의 제목 · 로고 · 번호가 없어야 한다', { size: 14, c: C.red });
      return F.svg(480, 254, s);
    } },

  /* ─────────── 유형 03 · 목차 ─────────── */
  toc: { cards: ['목차 슬라이드 (60점)'],
    cap: '슬라이드 2 목차 — 항목 하나를 만들어 복사, 텍스트에 하이퍼링크, 그림은 자르기 (글자는 예시)',
    draw: function () {
      var s = sl(14, 14, 300, 206);
      s += box(24, 22, 280, 24, { fill: C.greenL, c: C.green, w: 1, r: 2 });
      var items = ['공정 개요', '설비 현황', '품질 관리', '안전 수칙'];
      items.forEach(function (v, i) {
        var y = 60 + i * 38, first = i === 0;
        s += box(30, y, 28, 28, { fill: C.orange, c: C.orange, w: 1, r: 4, label: 'ⅠⅡⅢⅣ'[i], size: 14, lc: '#fff' });
        s += box(62, y, 124, 28, { fill: first ? C.orangeL : '#fff', c: first ? C.orange : C.line, w: 1.2, r: 4, dash: first ? '' : '4 3' });
        s += t(72, y + 14, v, { size: 14, b: 1, halo: false, c: i === 3 ? C.blue : C.ink });
      });
      s += line(72, 60 + 3 * 38 + 22, 136, 60 + 3 * 38 + 22, { c: C.blue, w: 1.4 });
      s += F.route([[198, 30 + 45], [198, 175]], { c: C.sub, w: 1.4, head: 8, dash: '4 3' });
      s += t(204, 124, '복사', { size: 14, b: 1, c: C.sub, ans: true });
      /* 그림 자르기 */
      s += box(236, 70, 66, 90, { fill: C.grayL, c: C.line, w: 1, r: 0, dash: '3 3' });
      s += box(244, 82, 50, 60, { fill: '#cbd5e1', c: C.ink, w: 1.2, r: 0 });
      s += F.path('M244,92 v-10 h10 M284,82 h10 v10 M294,132 v10 h-10 M254,142 h-10 v-10', { c: C.ink, w: 3 });
      /* 이름표 */
      s += callout(186, 74, 326, 56, '항목 하나 → 복사', { a: 's', b: 1, size: 14 });
      s += t(326, 76, '도형 선 없음 · 맞춤', { size: 13, c: C.sub, ans: true });
      s += callout(136, 196, 326, 118, '텍스트에', { a: 's', b: 1, size: 14, c: C.blue, tc: C.blue });
      s += t(326, 138, '하이퍼링크 →', { size: 13, c: C.blue }) + t(326, 156, '슬라이드 6', { size: 13, c: C.blue, b: 1, ans: true });
      s += callout(302, 150, 326, 188, '그림 자르기', { a: 's', b: 1, size: 14 });
      s += t(326, 208, '필요한 부분만', { size: 13, c: C.sub });
      return F.svg(480, 234, s);
    } },

  /* ─────────── 유형 04 · 텍스트/동영상 ─────────── */
  text3: { cards: ['텍스트/동영상 슬라이드 (60점)'],
    cap: '슬라이드 3 — 글머리 기호 두 종류(문단마다 서식이 따로) + 동영상 재생 조건 (값은 카드의 예)',
    draw: function () {
      var s = sl(14, 14, 452, 190);
      s += box(22, 22, 436, 22, { fill: C.greenL, c: C.green, w: 1, r: 2 });
      s += t(30, 66, '◆', { size: 18, b: 1, c: C.blue }) + t(52, 66, 'Smart Factory', { size: 18, b: 1 });
      s += tl(52, 262, 88, { w: 6 }) + tl(52, 220, 104, { w: 6 });
      s += t(36, 132, '➢', { size: 15, c: C.orange }) + tl(56, 262, 132) + tl(56, 262, 146) + tl(56, 200, 160);
      /* 동영상 */
      s += box(290, 60, 160, 104, { fill: '#1f2937', c: C.ink, w: 1.4, r: 4 });
      s += F.poly([[356, 94], [356, 130], [386, 112]], { close: 1, fill: '#fff', c: '#fff', w: 1 });
      s += t(370, 150, '동영상', { a: 'm', size: 13, c: '#fff', halo: false });
      /* 이름표 */
      s += t(18, 226, '◆ 문단 — 영문 · 굴림 24pt 굵게 · 줄 간격 1.5', { size: 14, b: 1, c: C.blue });
      s += t(18, 248, '➢ 문단 — 한글 · 굴림 20pt · 줄 간격 1.5', { size: 14, b: 1, c: C.orange });
      s += t(370, 186, '[재생] 자동 실행 · 반복 재생', { a: 'm', size: 13, b: 1, c: C.green });
      s += t(18, 272, '기호는 글머리 기호 및 번호 매기기 → 사용자 지정(문자표)', { size: 13, c: C.sub, ans: true });
      return F.svg(480, 288, s);
    } },

  /* ─────────── 유형 05 · 표 ─────────── */
  table4: { cards: ['표 슬라이드 (80점)'],
    cap: '슬라이드 4 — 상단 도형(두 개 겹침) · 좌측 도형(그라데이션) · 표 스타일 (글자는 예시)',
    draw: function () {
      var s = sl(14, 14, 452, 214);
      s += box(22, 22, 436, 22, { fill: C.greenL, c: C.green, w: 1, r: 2 });
      /* 상단 도형 두 개 */
      s += box(120, 54, 330, 30, { fill: C.blueL, c: C.blue, w: 1.2, r: 15 });
      s += box(104, 50, 70, 38, { fill: C.blue, c: C.blue, w: 1, r: 4, label: '구분', size: 14, lc: '#fff' });
      /* 좌측 도형 그라데이션 */
      [0, 1].forEach(function (i) {
        var y = 96 + i * 62;
        s += grad(24, y, 72, 56, C.orange, 10) + t(60, y + 28, ['설비', '품질'][i], { a: 'm', size: 14, b: 1, halo: false });
      });
      /* 표 */
      for (var r = 0; r < 4; r++) for (var c = 0; c < 3; c++) {
        var y = 96 + r * 30, x = 104 + c * 116;
        s += box(x, y, 116, 30, { fill: r === 0 ? C.orangeL : (r % 2 ? '#fff' : C.grayL), c: C.line, w: 1, r: 0 });
        if (r === 0) s += t(x + 58, y + 15, ['항목', '기준', '비고'][c], { a: 'm', size: 13, b: 1, halo: false });
        else s += tl(x + 22, x + 94, y + 15, { w: 4 });
      }
      s += t(18, 250, '상단 도형 : 도형 두 개를 겹쳐 조합', { size: 14, b: 1, c: C.blue, ans: true });
      s += t(18, 272, '좌측 도형 : 그라데이션(선형 아래쪽)', { size: 14, b: 1, c: C.orange, ans: true });
      s += t(262, 250, '표 : 지정된 표 스타일 먼저', { size: 14, b: 1 });
      s += t(262, 272, '글자 : 세로 가운데 맞춤', { size: 14, b: 1, c: C.sub });
      return F.svg(480, 288, s);
    } },

  /* ─────────── 유형 06 · 차트 ─────────── */
  chartArea: { cards: ['차트 슬라이드 (100점)'],
    cap: '슬라이드 5 차트 — 영역 두 군데 채우기, 제목 네 겹, 한 계열만 꺾은선 · 보조 축 · 값 표시 (모양은 예시)',
    draw: function () {
      var s = '';
      s += box(12, 12, 316, 250, { fill: C.yellowL, c: C.ink, w: 1.4, r: 3 });
      s += box(48, 66, 230, 116, { fill: '#fff', c: C.line, w: 1, r: 0 });
      /* 제목 네 겹 */
      s += box(90, 26, 170, 30, { fill: C.grayM, c: 'none', r: 2 });
      s += box(86, 22, 170, 30, { fill: '#fff', c: C.ink, w: 1.6, r: 2, label: '월별 생산량', size: 15 });
      var bars = [80, 64, 92, 72], pts = [];
      bars.forEach(function (v, i) {
        var cx = 76 + i * 56;
        s += box(cx - 14, 182 - v, 28, v, { fill: C.blue, c: C.blue, w: 1, r: 0 });
        pts.push([cx, [140, 116, 100, 88][i]]);
      });
      s += F.poly(pts, { c: C.orange, w: 2.4 });
      pts.forEach(function (p, i) {
        s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + C.orange + '"/>';
        if (i < 3) s += t(p[0], p[1] - 12, ['2.1', '2.6', '3.0'][i], { a: 'm', size: 13, b: 1, c: C.orange });
      });
      s += line(278, 66, 278, 182, { c: C.orange, w: 2.4 });
      /* 데이터 표 */
      for (var r = 0; r < 2; r++) for (var c = 0; c < 5; c++) {
        var x = c ? 48 + (c - 1) * 57.5 : 16, w = c ? 57.5 : 32, y = 188 + r * 20;
        s += box(x, y, w, 20, { fill: '#fff', c: C.line, w: 0.8, r: 0 });
        if (!c) s += box(x + 8, y + 5, 16, 10, { fill: r ? C.orange : C.blue, c: 'none', r: 0 });
        else s += tl(x + 14, x + 44, y + 10, { w: 3 });
      }
      /* 도형 */
      s += box(210, 74, 62, 22, { fill: C.purpleL, c: C.purple, w: 1.2, r: 11, label: '증가', size: 13 });
      /* 이름표 */
      s += callout(256, 36, 340, 26, '차트 제목', { a: 's', b: 1, size: 14 });
      s += t(340, 44, '채우기 · 테두리 ·', { size: 13, c: C.sub }) + t(340, 60, '그림자', { size: 13, c: C.sub, ans: true });
      s += callout(272, 85, 340, 84, '도형', { a: 's', b: 1, size: 14, c: C.purple, tc: C.purple });
      s += callout(320, 110, 340, 110, '차트 영역', { a: 's', b: 1, size: 14, ans: true });
      s += callout(268, 170, 340, 134, '그림 영역', { a: 's', b: 1, size: 14, ans: true });
      s += t(340, 152, '(서로 다른 색)', { size: 13, c: C.sub });
      s += callout(278, 176, 340, 178, '보조 축 · 꺾은선', { a: 's', b: 1, size: 14, c: C.orange, tc: C.orange });
      s += t(340, 196, '값은 이 계열에만', { size: 13, c: C.orange });
      s += callout(318, 218, 340, 226, '데이터 표', { a: 's', b: 1, size: 14 });
      return F.svg(480, 276, s);
    } },

  axis2: { cards: ['보조 축이 무엇인지'],
    cap: '보조 축 — 단위가 아주 다른 두 자료를 한 차트에 담을 때 오른쪽에 눈금을 하나 더 세운다',
    draw: function () {
      var s = '';
      function chart(x, withAxis) {
        var r = '', ox = x + 30, oy = 186, w = 170;
        r += line(ox, oy, ox + w, oy, { c: C.ink, w: 1.6 }) + line(ox, oy, ox, 56, { c: C.ink, w: 1.6 });
        var bars = [110, 96, 120, 104], pts = [];
        bars.forEach(function (v, i) {
          var cx = ox + 24 + i * 40;
          r += box(cx - 12, oy - v, 24, v, { fill: C.blueL, c: C.blue, w: 1.2, r: 0 });
          pts.push([cx, withAxis ? [110, 76, 96, 64][i] : oy - [3, 2, 4, 3][i]]);
        });
        r += F.poly(pts, { c: C.orange, w: 2.4 });
        pts.forEach(function (p) { r += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + C.orange + '"/>'; });
        if (withAxis) {
          r += line(ox + w, oy, ox + w, 56, { c: C.orange, w: 2.4 });
          ['', '', ''].forEach(function (_, i) { r += line(ox + w, 80 + i * 36, ox + w + 6, 80 + i * 36, { c: C.orange, w: 1.6 }); });
        }
        return r;
      }
      s += t(120, 28, '보조 축이 없으면', { a: 'm', b: 1, size: 16, c: C.red });
      s += chart(10, false);
      s += t(120, 212, '작은 값(꺾은선)이', { a: 'm', size: 14, c: C.red }) + t(120, 232, '바닥에 붙어 안 보인다', { a: 'm', size: 14, c: C.red });
      s += line(240, 14, 240, 240, { c: C.grayM, w: 1.4, dash: '6 5' });
      s += t(356, 28, '보조 축을 세우면', { a: 'm', b: 1, size: 16, c: C.green });
      s += chart(246, true);
      s += t(438, 50, '보조 축', { a: 'm', size: 14, b: 1, c: C.orange, ans: true });
      s += t(356, 212, '한 계열만 꺾은선형으로 바꾸고', { a: 'm', size: 14 }) + t(356, 232, '오른쪽 눈금에 맞춘다', { a: 'm', size: 14 });
      return F.svg(480, 250, s);
    } },

  /* ─────────── 유형 07 · 도형 ─────────── */
  anim: { cards: ['도형 슬라이드 (100점)'],
    cap: '애니메이션 — 덩어리마다 묶은 뒤 효과, 순서는 애니메이션 창에서 ① ⇒ ② 로 맞춘다',
    draw: function () {
      var s = '';
      function lump(x, c, cL, n) {
        var r = box(x, 34, 138, 118, { fill: 'none', c: c, w: 1.6, r: 6, dash: '6 4' });
        r += box(x + 12, 48, 52, 40, { fill: cL, c: c, w: 1.2, r: 4 }) + box(x + 74, 48, 52, 40, { fill: cL, c: c, w: 1.2, r: 20 });
        r += box(x + 12, 98, 114, 40, { fill: cL, c: c, w: 1.2, r: 4 });
        r += F.num(x + 2, 34, n, { c: c });
        return r;
      }
      s += lump(16, C.blue, C.blueL, '1') + lump(170, C.orange, C.orangeL, '2');
      s += t(85, 172, '그룹', { a: 'm', size: 14, b: 1, c: C.blue, ans: true }) + t(239, 172, '그룹', { a: 'm', size: 14, b: 1, c: C.orange, ans: true });
      s += t(85, 192, '날아오기(왼쪽에서)', { a: 'm', size: 13, c: C.sub }) + t(239, 192, '바운드', { a: 'm', size: 13, c: C.sub });
      /* 애니메이션 창 */
      s += box(326, 34, 140, 118, { fill: '#fff', c: C.ink, w: 1.4, r: 4 });
      s += box(326, 34, 140, 24, { fill: C.grayL, c: C.ink, w: 1.4, r: 4 });
      s += t(334, 46, '애니메이션 창', { size: 13, b: 1, ans: true });
      s += box(334, 68, 124, 30, { fill: C.blueL, c: C.blue, w: 1, r: 3 }) + t(342, 83, '1  그룹 ①', { size: 14, b: 1, c: C.blue, halo: false });
      s += box(334, 106, 124, 30, { fill: C.orangeL, c: C.orange, w: 1, r: 3 }) + t(342, 121, '2  그룹 ②', { size: 14, b: 1, c: C.orange, halo: false });
      s += t(396, 172, '끌어서 순서를 바꾼다', { a: 'm', size: 13, c: C.sub });
      s += t(240, 218, '순서가 ① ⇒ ② 와 다르면 점수를 잃는다', { a: 'm', size: 15, b: 1, c: C.red });
      return F.svg(480, 236, s);
    } },

  smartart: { cards: ['도형 슬라이드 (100점)'],
    cap: '스마트아트 — 왼쪽 텍스트 창에 쓰면 도형에 들어간다 (Enter 같은 수준 · Tab 한 수준 아래, 글자는 예시)',
    draw: function () {
      var s = '';
      s += box(16, 20, 170, 150, { fill: '#fff', c: C.ink, w: 1.4, r: 4 });
      s += box(16, 20, 170, 24, { fill: C.grayL, c: C.ink, w: 1.4, r: 4 });
      s += t(24, 32, '텍스트 창', { size: 13, b: 1, ans: true });
      [['• 설계', 0], ['• 가공', 0], ['• 선반', 1], ['• 조립', 0]].forEach(function (v, i) {
        s += t(30 + v[1] * 22, 62 + i * 26, v[0], { size: 15, c: v[1] ? C.orange : C.ink, b: 1 });
      });
      s += t(118, 114, '← Tab', { size: 13, b: 1, c: C.orange, ans: true });
      s += arrow(196, 94, 226, 94, { c: C.ink, w: 2 });
      /* 3차원 경사 느낌 — 아래 · 오른쪽에 짙은 테두리 */
      [['설계', 0], ['가공', 1], ['조립', 2]].forEach(function (v, i) {
        var x = 238 + i * 78;
        s += box(x + 3, 60, 68, 50, { fill: '#93b4ee', c: 'none', r: 8 });
        s += box(x, 56, 68, 50, { fill: C.blueL, c: C.blue, w: 1.4, r: 8, label: v[0], size: 15 });
        if (i < 2) s += F.poly([[x + 70, 76], [x + 76, 81], [x + 70, 86]], { close: 1, fill: C.sub, c: C.sub, w: 1 });
      });
      s += box(316, 118, 68, 30, { fill: C.orangeL, c: C.orange, w: 1.2, r: 6, label: '선반', size: 14 });
      s += line(350, 110, 350, 118, { c: C.orange, w: 1.4 });
      s += t(240, 196, 'Enter = 같은 수준 항목 추가 · 빈 도형이 남으면 지운다', { a: 'm', size: 14 });
      s += t(240, 218, '디자인 : 지정된 스타일(3차원 경사 등) 그대로', { a: 'm', size: 14, c: C.sub });
      return F.svg(480, 236, s);
    } },

  /* ─────────── 슬라이드 전용 ─────────── */
  flow: { cards: [],
    cap: '온라인 답안 작성 절차 — 전송되는 것은 마지막으로 저장한 파일',
    draw: function () {
      var s = '', L = ['수험자\n등록', '시험\n시작', '답안파일\n저장', '답안\n전송', '시험\n종료'];
      L.forEach(function (v, i) {
        var x = 16 + i * 92, hi = i === 2 ? 'o' : (i === 3 ? 'b' : '');
        s += box(x, 22, 74, 58, { fill: hi === 'o' ? C.orangeL : (hi === 'b' ? C.blueL : C.grayL),
          c: hi === 'o' ? C.orange : (hi === 'b' ? C.blue : C.line), w: hi ? 2 : 1.4, label: v, size: 15 });
        if (i < 4) s += arrow(x + 76, 51, x + 90, 51, { c: C.sub, w: 2, head: 9 });
      });
      s += t(16, 118, '마지막 5분에 고친 뒤 바로 전송하면?', { b: 1, size: 16 });
      s += line(34, 196, 452, 196, { c: C.line, w: 2 });
      s += file(64, 142, 'A', { fill: C.orangeL, c: C.orange });
      s += line(77, 180, 77, 196, { c: C.line, w: 1.4 }) + t(77, 214, '저장', { a: 'm', size: 14, b: 1, ans: true });
      s += file(206, 142, 'B', { dash: '4 3', c: C.sub, lc: C.sub });
      s += line(219, 180, 219, 196, { c: C.line, w: 1.4 }) + t(219, 214, '고침 (화면에만)', { a: 'm', size: 14, c: C.sub, ans: true });
      s += box(330, 148, 104, 30, { fill: C.blueL, c: C.blue, w: 1.6, label: '답안 전송', size: 15 });
      s += line(382, 180, 382, 196, { c: C.line, w: 1.4 });
      s += F.route([[400, 180], [400, 228], [48, 228], [48, 170]], { c: C.red, w: 1.6, head: 8 });
      s += t(240, 248, '간 것은 마지막 저장본 A', { a: 'm', size: 15, b: 1, c: C.red, ans: true });
      return F.svg(480, 262, s);
    } }

  };
})();
