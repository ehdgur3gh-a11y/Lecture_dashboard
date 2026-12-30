/* =========================================================
   AI 수업 대시보드 — 슬라이드 엔진 + 인터랙티브 위젯
   데이터: assets/data/*.js (window.COURSE, window.LESSONS)
   ========================================================= */
(function () {
  'use strict';

  var LESSONS = window.LESSONS || [];
  var COURSE = window.COURSE || { title: 'AI 수업', parts: [] };

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { } }
  };
  function rng(seed) { // 재현 가능한 난수
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  function dateOf(n) { var r = (COURSE.schedule || []).find(function (x) { return x[3] === n; }); return r ? r[1] + '(' + r[2] + ')' : ''; }
  function weekOf(n) { var r = (COURSE.schedule || []).find(function (x) { return x[3] === n; }); return r ? r[0] : 0; }
  function nextClass() { // 오늘 또는 그 이후 첫 수업 (학기 시작 2주 전부터 학기 끝까지)
    if (!COURSE.year || !COURSE.schedule) return null;
    var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var rows = COURSE.schedule.filter(function (r) { return typeof r[3] === 'number'; });
    var first = rows[0][1].split('/'), start = new Date(COURSE.year, first[0] - 1, first[1] - 14);
    if (today < start) return null;
    for (var i = 0; i < rows.length; i++) { var d = rows[i][1].split('/'); if (new Date(COURSE.year, d[0] - 1, d[1]) >= today) return rows[i]; }
    return null;
  }
  function partOf(id) { return (COURSE.parts || []).find(function (p) { return p.id === id; }) || {}; }

  /* =========================================================
     위젯
     ========================================================= */
  var W = {};

  /* --- 객관식 퀴즈 --- */
  W.quiz = function (w) {
    var box = el('div', 'w w-quiz');
    box.innerHTML = (w.q ? '<p class="q">Q. ' + w.q + '</p>' : '') +
      '<div class="opts" data-tap="' + (w.tap || '보기 고르기') + '">' +
      w.options.map(function (o, i) {
        return '<button class="opt" type="button" data-i="' + i + '"><span class="ol">' + 'ABCDE'[i] + '</span><span>' + o + '</span></button>';
      }).join('') + '</div><div class="fb" hidden></div>';
    var fb = box.querySelector('.fb');
    qsa('.opt', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var ok = +b.dataset.i === w.answer;
        qsa('.opt', box).forEach(function (x) { x.classList.remove('right', 'wrong'); });
        b.classList.add(ok ? 'right' : 'wrong');
        fb.hidden = false;
        fb.className = 'fb ' + (ok ? 'ok' : 'no');
        fb.innerHTML = ok ? '⭕ <b>정답!</b> ' + (w.explain || '') : '❌ <b>다시 생각해 볼까요?</b> ' + (w.hint || '다른 보기를 눌러 보세요.');
      });
    });
    return box;
  };

  /* --- OX 퀴즈 --- */
  W.ox = function (w) {
    var box = el('div', 'w w-ox');
    if (w.title) box.appendChild(el('div', 'w-title', w.title));
    w.items.forEach(function (it, i) {
      var row = el('div', 'ox-row');
      if (i === 0) row.setAttribute('data-tap', w.tap || 'O / X 누르기');
      row.innerHTML = '<p>' + it.q + '</p><div class="ox-btns"><button type="button" class="ox o" data-v="O" aria-label="O">O</button><button type="button" class="ox x" data-v="X" aria-label="X">X</button></div><div class="ox-fb" hidden></div>';
      var fb = row.querySelector('.ox-fb');
      qsa('.ox', row).forEach(function (b) {
        b.addEventListener('click', function () {
          var ok = b.dataset.v === it.a;
          qsa('.ox', row).forEach(function (x) { x.classList.remove('right', 'wrong'); });
          b.classList.add(ok ? 'right' : 'wrong');
          fb.hidden = false;
          fb.className = 'ox-fb ' + (ok ? 'ok' : 'no');
          fb.innerHTML = (ok ? '⭕ 정답' : '❌ 오답') + ' · 정답은 <b>' + it.a + '</b> — ' + it.e;
        });
      });
      box.appendChild(row);
    });
    return box;
  };

  /* --- 뒤집기 카드 --- */
  W.reveal = function (w) {
    var wrap = el('div', 'col');
    var cols = w.cols || Math.min(w.items.length, 3);
    var box = el('div', 'w-reveal cols-' + cols);
    box.setAttribute('data-tap', w.tap || '카드 눌러서 뒤집기');
    box.innerHTML = w.items.map(function (it) {
      return '<button type="button" class="flip"><span class="front">' + (it.icon ? '<span class="ic">' + it.icon + '</span>' : '') +
        '<b>' + it.front + '</b><small>' + (w.hint || '눌러서 확인 👆') + '</small></span><span class="back">' + it.back + '</span></button>';
    }).join('');
    qsa('.flip', box).forEach(function (b) { b.addEventListener('click', function () { b.classList.toggle('open'); }); });
    wrap.appendChild(box);
    if (w.showAll !== false) {
      var all = el('button', 'btn ghost sm reveal-all', '모두 펼치기 / 접기');
      all.type = 'button';
      all.addEventListener('click', function () {
        var flips = qsa('.flip', box), open = flips.every(function (f) { return f.classList.contains('open'); });
        flips.forEach(function (f) { f.classList.toggle('open', !open); });
      });
      wrap.appendChild(all);
    }
    return wrap;
  };

  /* --- 분류하기 --- */
  W.sort = function (w) {
    var box = el('div', 'w w-sort' + (w.bins.length > 3 ? ' c4' : ''));
    box.innerHTML = (w.q ? '<div class="w-title">' + w.q + '</div>' : '') +
      '<div class="sort-list" data-tap="' + (w.tap || '알맞은 쪽 고르기') + '">' +
      w.items.map(function (it, i) {
        return '<div class="sort-item" data-i="' + i + '"><span class="st">' + it.text + '</span><span class="sb">' +
          w.bins.map(function (b, j) { return '<button type="button" data-j="' + j + '">' + b + '</button>'; }).join('') +
          '</span>' + (it.why ? '<span class="why" hidden>💡 ' + it.why + '</span>' : '') + '</div>';
      }).join('') + '</div><div class="sort-score">맞힌 개수 <b>0</b> / ' + w.items.length + '</div>';
    var score = box.querySelector('.sort-score b');
    qsa('.sort-item', box).forEach(function (row) {
      var it = w.items[+row.dataset.i];
      qsa('button', row).forEach(function (b) {
        b.addEventListener('click', function () {
          var ok = +b.dataset.j === it.bin;
          qsa('button', row).forEach(function (x) { x.classList.remove('right', 'wrong'); });
          b.classList.add(ok ? 'right' : 'wrong');
          row.dataset.ok = ok ? '1' : '0';
          var why = row.querySelector('.why');
          if (why) why.hidden = !ok;
          score.textContent = qsa('.sort-item[data-ok="1"]', box).length;
        });
      });
    });
    return box;
  };

  /* --- 단계별 보기 --- */
  W.steps = function (w) {
    var box = el('div', 'w w-steps' + (w.flow ? ' flow' : ''));
    box.innerHTML = '<div class="st-track">' + w.steps.map(function (s, i) {
      return '<div class="st-box" data-i="' + i + '"><span class="st-no">' + (i + 1) + '</span>' +
        (s.icon ? '<span class="st-ic">' + s.icon + '</span>' : '') + '<b>' + s.title + '</b></div>';
    }).join(w.flow ? '<span class="st-arr">' + (w.arrow || '→') + '</span>' : '') +
      '</div><div class="st-detail"></div><div class="st-ctrl"><button class="btn" type="button" data-act="next" data-tap="' +
      (w.tap || '다음 단계') + '">' + (w.nextLabel || '다음 단계 ▶') + '</button><button class="btn ghost" type="button" data-act="reset">처음부터</button></div>';
    var cur = -1, boxes = qsa('.st-box', box), det = box.querySelector('.st-detail'), next = box.querySelector('[data-act=next]');
    function show(i) {
      cur = i;
      boxes.forEach(function (b, j) { b.classList.toggle('done', j < i); b.classList.toggle('on', j === i); });
      det.innerHTML = i < 0 ? '<p class="muted">' + (w.intro || '[다음 단계] 버튼을 눌러 순서대로 살펴보세요.') + '</p>'
        : '<b>' + (i + 1) + '. ' + w.steps[i].title + '</b><p>' + w.steps[i].body + '</p>';
      var last = i >= w.steps.length - 1;
      next.innerHTML = last ? (w.loop ? '🔁 다시 반복' : '✔ 완료') : (w.nextLabel || '다음 단계 ▶');
      next.disabled = last && !w.loop;
      box.dispatchEvent(new CustomEvent('ai-step', { bubbles: true, detail: i }));
    }
    next.addEventListener('click', function () { show(cur + 1 >= w.steps.length ? 0 : cur + 1); });
    box.querySelector('[data-act=reset]').addEventListener('click', function () { show(-1); });
    boxes.forEach(function (b, j) { b.addEventListener('click', function () { show(j); }); });
    show(-1);
    return box;
  };

  /* --- 타임라인 --- */
  W.timeline = function (w) {
    var box = el('div', 'w w-tl');
    box.innerHTML = '<div class="tl-line" data-tap="' + (w.tap || '점 누르기') + '">' + w.items.map(function (it, i) {
      return '<button type="button" class="tl-dot" data-i="' + i + '"><span class="yr">' + it.year + '</span><span class="tt">' + it.title + '</span></button>';
    }).join('') + '</div><div class="tl-detail"><p class="muted">' + (w.intro || '위의 점을 눌러 각 시기의 이야기를 확인하세요.') + '</p></div>';
    var det = box.querySelector('.tl-detail');
    qsa('.tl-dot', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var it = w.items[+b.dataset.i];
        qsa('.tl-dot', box).forEach(function (x) { x.classList.toggle('on', x === b); });
        det.innerHTML = '<h4>' + (it.icon || '') + ' ' + it.year + ' · ' + it.title + '</h4><p>' + it.body + '</p>';
      });
    });
    return box;
  };

  /* --- 포함 관계 (AI ⊃ ML ⊃ DL) --- */
  W.rings = function (w) {
    var box = el('div', 'w');
    function build(i) {
      if (i >= w.rings.length) return '';
      return '<div class="ring r' + i + '" data-i="' + i + '"><span class="rn">' + w.rings[i].name + '</span>' + build(i + 1) + '</div>';
    }
    box.innerHTML = '<div class="rings-wrap" data-tap="' + (w.tap || '영역 누르기') + '">' + build(0) +
      '</div><div class="ring-detail"><p class="muted">가장 바깥부터 안쪽까지, 영역을 하나씩 눌러 보세요.</p></div>';
    var det = box.querySelector('.ring-detail');
    qsa('.ring', box).forEach(function (r) {
      r.addEventListener('click', function (e) {
        e.stopPropagation();
        var it = w.rings[+r.dataset.i];
        qsa('.ring', box).forEach(function (x) { x.classList.toggle('sel', x === r); });
        det.innerHTML = '<b>' + it.name + '</b><p>' + it.desc + '</p>' + (it.eg ? '<p>📌 예: ' + it.eg + '</p>' : '');
      });
    });
    return box;
  };

  /* --- 인공 뉴런 학습 (순전파·손실·역전파) --- */
  W.neuron = function (w) {
    var s = { x1: 0.9, x2: 0.8, w1: 0.2, w2: -0.6, b: -0.3, t: 1, hist: [] };
    var box = el('div', 'w');
    box.innerHTML =
      '<div class="nn-grid"><div class="ctrl-list">' +
      '<div class="w-title">🍎 사과일까? (입력값 조절)</div>' +
      '<div class="ctrl-list" data-tap="입력값 바꾸기">' +
      '<div class="rng"><label>x₁ 빨간 정도</label><input type="range" min="0" max="1" step="0.05" data-k="x1"><output data-o="x1"></output></div>' +
      '<div class="rng"><label>x₂ 둥근 정도</label><input type="range" min="0" max="1" step="0.05" data-k="x2"><output data-o="x2"></output></div></div>' +
      '<div class="btn-row"><span class="small" style="font-weight:700">정답 t:</span><button type="button" class="chip-btn" data-t="1">🍎 사과(1)</button><button type="button" class="chip-btn" data-t="0">🍅 사과 아님(0)</button></div>' +
      '<div class="btn-row"><button class="btn" type="button" data-act="fwd" data-tap="순전파 계산">① 순전파</button>' +
      '<button class="btn" type="button" data-act="back" data-tap="역전파로 1번 학습">② 역전파 학습</button>' +
      '<button class="btn ghost" type="button" data-act="ten">10번 학습</button><button class="btn ghost" type="button" data-act="reset">초기화</button></div>' +
      '<div class="nn-read"><div class="formula" data-o="formula"></div>' +
      '<div><b>손실(오차)</b> <span data-o="loss"></span><div class="lossbar"><i data-o="lossbar"></i></div></div>' +
      '<div class="small muted">손실 기록 (반복할수록 감소하면 학습이 수렴하는 중)</div><div class="spark" data-o="spark"></div></div>' +
      '</div><div><svg class="nn-svg" viewBox="0 0 400 230" data-o="svg"></svg><div class="result" data-o="msg" style="margin-top:.6em"></div></div></div>';

    function sig(z) { return 1 / (1 + Math.exp(-z)); }
    function calc() { var z = s.w1 * s.x1 + s.w2 * s.x2 + s.b; var y = sig(z); return { z: z, y: y, L: (y - s.t) * (y - s.t) }; }
    function f2(v) { return (Math.round(v * 100) / 100).toFixed(2); }
    function edge(x1, y1, x2, y2, wt, label) {
      var col = wt >= 0 ? '#2b59e8' : '#e0434a', sw = 1.5 + Math.min(Math.abs(wt), 4) * 2.2;
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + col + '" stroke-width="' + sw + '" stroke-linecap="round" opacity=".75"/>' +
        '<text x="' + ((x1 + x2) / 2) + '" y="' + ((y1 + y2) / 2 - 10) + '" text-anchor="middle" font-size="14" font-weight="800" fill="' + col + '">' + label + '=' + f2(wt) + '</text>';
    }
    function draw(msg) {
      var r = calc();
      var svg = box.querySelector('[data-o=svg]');
      svg.innerHTML =
        edge(70, 60, 220, 115, s.w1, 'w₁') + edge(70, 170, 220, 115, s.w2, 'w₂') +
        '<line x1="250" y1="115" x2="330" y2="115" stroke="#7a8296" stroke-width="3"/>' +
        '<circle cx="60" cy="60" r="30" fill="#ffe3e3" stroke="#e0434a" stroke-width="2"/><text x="60" y="56" text-anchor="middle" font-size="13" font-weight="800">x₁</text><text x="60" y="73" text-anchor="middle" font-size="13">' + f2(s.x1) + '</text>' +
        '<circle cx="60" cy="170" r="30" fill="#e3f7ea" stroke="#0f9d58" stroke-width="2"/><text x="60" y="166" text-anchor="middle" font-size="13" font-weight="800">x₂</text><text x="60" y="183" text-anchor="middle" font-size="13">' + f2(s.x2) + '</text>' +
        '<circle cx="235" cy="115" r="34" fill="#efe9ff" stroke="#7a4dff" stroke-width="2.5"/><text x="235" y="110" text-anchor="middle" font-size="14" font-weight="800">합 → 0~1</text><text x="235" y="128" text-anchor="middle" font-size="11">b=' + f2(s.b) + '</text>' +
        '<circle cx="355" cy="115" r="32" fill="' + (r.y >= 0.5 ? '#ffe3e3' : '#eef1f8') + '" stroke="#172033" stroke-width="2"/><text x="355" y="111" text-anchor="middle" font-size="13" font-weight="800">y</text><text x="355" y="128" text-anchor="middle" font-size="14" font-weight="800">' + f2(r.y) + '</text>' +
        '<text x="355" y="168" text-anchor="middle" font-size="12" fill="#6a7389">' + (r.y >= 0.5 ? '🍎 사과' : '🤔 사과 아님') + '</text>' +
        '<text x="200" y="222" text-anchor="middle" font-size="11" fill="#6a7389">선 두께 = 가중치 크기 · 파랑(+) 빨강(−)</text>';
      box.querySelector('[data-o=formula]').innerHTML = 'z = ' + f2(s.w1) + '×' + f2(s.x1) + ' + ' + f2(s.w2) + '×' + f2(s.x2) + ' + (' + f2(s.b) + ') = ' + f2(r.z) + '<br>y = f(z) = ' + f2(r.y) + ' (0~1로 변환)' + '  (정답 t = ' + s.t + ')';
      box.querySelector('[data-o=loss]').textContent = '(y − t)² = ' + r.L.toFixed(3);
      box.querySelector('[data-o=lossbar]').style.width = Math.min(100, r.L * 100) + '%';
      box.querySelector('[data-o=spark]').innerHTML = s.hist.slice(-30).map(function (L) { return '<i style="height:' + Math.max(3, L * 100) + '%"></i>'; }).join('');
      ['x1', 'x2'].forEach(function (k) { box.querySelector('[data-o=' + k + ']').textContent = f2(s[k]); box.querySelector('[data-k=' + k + ']').value = s[k]; });
      qsa('[data-t]', box).forEach(function (b) { b.classList.toggle('on', +b.dataset.t === s.t); });
      if (msg) box.querySelector('[data-o=msg]').innerHTML = msg;
    }
    function step() {
      var r = calc(), g = 2 * (r.y - s.t) * r.y * (1 - r.y), lr = 2.5;
      s.w1 -= lr * g * s.x1; s.w2 -= lr * g * s.x2; s.b -= lr * g;
      s.hist.push(calc().L);
    }
    qsa('input[type=range]', box).forEach(function (inp) {
      inp.addEventListener('input', function () { s[inp.dataset.k] = +inp.value; draw('입력이 바뀌었어요. <b>① 순전파</b>로 다시 계산해 보세요.'); });
    });
    qsa('[data-t]', box).forEach(function (b) { b.addEventListener('click', function () { s.t = +b.dataset.t; draw('정답을 <b>' + (s.t ? '사과(1)' : '사과 아님(0)') + '</b>으로 바꿨어요. 손실이 어떻게 변했나요?'); }); });
    box.querySelector('[data-act=fwd]').addEventListener('click', function () {
      var r = calc(); s.hist.push(r.L);
      draw('➡️ <b>순전파</b>: 입력 × 가중치를 모두 더한 뒤(가중합) 0~1 사이 값으로 바꿨어요. 예측 y = <b>' + f2(r.y) + '</b>, 정답과의 차이(손실) = <b>' + r.L.toFixed(3) + '</b>');
    });
    box.querySelector('[data-act=back]').addEventListener('click', function () {
      var before = calc().L; step(); var after = calc().L;
      draw('⬅️ <b>역전파</b>: 손실을 줄이는 방향으로 w₁, w₂, b를 조금씩 고쳤어요. 손실 ' + before.toFixed(3) + ' → <b>' + after.toFixed(3) + '</b>');
    });
    box.querySelector('[data-act=ten]').addEventListener('click', function () {
      var before = calc().L; for (var i = 0; i < 10; i++) step();
      draw('🔁 10번 반복 학습: 손실 ' + before.toFixed(3) + ' → <b>' + calc().L.toFixed(3) + '</b> — 이것이 바로 “학습(training)”이에요.');
    });
    box.querySelector('[data-act=reset]').addEventListener('click', function () {
      s = { x1: 0.9, x2: 0.8, w1: 0.2, w2: -0.6, b: -0.3, t: 1, hist: [] }; draw('처음 상태로 돌아왔어요. 아직 학습 전이라 엉뚱한 예측을 해요.');
    });
    draw('아직 학습 전이에요. 빨갛고 둥근데도 사과라고 잘 못 맞혀요. <b>① 순전파</b>를 눌러 보세요.');
    return box;
  };

  /* --- 경사 하강법: 산골짜기에서 공 굴리기 (3D, 안 되는 기기는 단면 그림) --- */
  function slopeFlat(host) {
    var D = window.S3D ? S3D.SLOPE : null; if (!D) return null;
    var X = function (x) { return 200 + x * 52; }, Y = function (x) { return 185 - D.loss(x, 0) * 30; }, pts = [];
    for (var i = -33; i <= 33; i++) pts.push(X(i / 10).toFixed(1) + ',' + Y(i / 10).toFixed(1));
    host.classList.add('flat');
    host.innerHTML = '<svg viewBox="0 0 400 210" role="img" aria-label="골짜기 단면에서 공이 내려가는 그림"><polygon points="' + pts.join(' ') + ' ' + X(3.3) + ',210 ' + X(-3.3) + ',210" fill="#8fce62"/><polyline points="' + pts.join(' ') + '" fill="none" stroke="#4d8f3d" stroke-width="3"/><text x="200" y="203" text-anchor="middle" font-size="12" fill="#23421c">🚩 손실이 가장 작은 곳</text><g></g></svg>';
    var g = host.querySelector('g'), timer = null;
    function draw(tr) { g.innerHTML = tr.map(function (p, i) { var l = i === tr.length - 1; return '<circle cx="' + X(p[0]) + '" cy="' + (Y(p[0]) - (l ? 10 : 0)) + '" r="' + (l ? 10 : 3) + '" fill="' + (l ? '#ef3b4e' : '#fff') + '"/>'; }).join(''); }
    draw([D.start]);
    return {
      run: function (lr, step) {
        clearInterval(timer); var tr = [D.start], n = 0; draw(tr);
        timer = setInterval(function () {
          var p = D.next(tr[tr.length - 1], lr), out = Math.abs(p[0]) > D.edge; tr.push(p); n++; if (!out) draw(tr);
          var end = out || n >= D.steps; if (end) clearInterval(timer);
          step(n, D.loss(p[0], p[1]), end, out);
        }, 400);
      }
    };
  }
  W.slope = function (w) {
    var box = el('div', 'w w-slope');
    box.innerHTML = '<div class="w-title">🏔️ 산의 높이 = 손실 · 공의 위치 = 가중치</div><div class="s3d s3d-slope" data-o="view"></div>' +
      '<div class="lr-row" data-tap="' + (w.tap || '학습률 골라 공 굴리기') + '">' + w.items.map(function (it, i) {
        return '<button type="button" class="lr-btn" data-i="' + i + '"><span class="ic">' + it.icon + '</span><b>' + it.name + '</b><small>학습률 ' + it.lr + '</small></button>';
      }).join('') + '</div><div class="result" data-o="read" aria-live="polite">' + w.intro + '</div>';
    var host = box.querySelector('[data-o=view]'), read = box.querySelector('[data-o=read]'), btns = qsa('.lr-btn', box);
    var sc = (window.S3D && S3D.slope(host)) || slopeFlat(host);
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var it = w.items[+b.dataset.i];
        btns.forEach(function (x) { x.classList.toggle('on', x === b); });
        read.innerHTML = '출발! 발밑의 기울기를 재고 한 걸음씩 움직여요.';
        if (sc) sc.run(it.lr, function (n, l, end, out) {
          read.innerHTML = end ? '<b>' + it.icon + ' ' + (out ? n + '걸음 만에 산 밖으로 튕겨 나갔어요' : n + '걸음 뒤 손실 ' + l.toFixed(2)) + '</b> — ' + it.text : n + '걸음 · 손실 <b>' + l.toFixed(2) + '</b>';
          if (end) b.querySelector('small').innerHTML = out ? '산 밖으로!' : n + '걸음 뒤 ' + l.toFixed(2);
        });
      });
    });
    return box;
  };

  /* --- 합성곱: 커널을 한 칸씩 옮기기 --- */
  W.conv = function (w) {
    var P = [20, 20, 20, 220, 220, 220, 120, 120, 120], cur = 0, timer = null, box = el('div', 'w w-conv');
    box.innerHTML = '<div class="w-title">📊 뒷줄 = 픽셀 밝기 · 앞줄 = 계산 결과</div><div class="s3d s3d-conv" data-o="view"></div>' +
      '<div class="btn-row"><button type="button" class="btn" data-act="next" data-tap="커널 옮기기">커널 한 칸 옮기기 ▶</button><button type="button" class="btn ghost" data-act="auto">끝까지 자동</button><button type="button" class="btn ghost" data-act="reset">처음부터</button></div>' +
      '<div class="result" data-o="read" aria-live="polite"></div>';
    var host = box.querySelector('[data-o=view]'), read = box.querySelector('[data-o=read]'), next = box.querySelector('[data-act=next]'), auto = box.querySelector('[data-act=auto]'), sc = window.S3D && S3D.conv(host);
    function sg(v) { return v < 0 ? '−' + -v : '' + v; }
    function flat() { // 3D가 안 되는 기기: 평면 막대
      host.classList.add('flat');
      host.innerHTML = '<svg viewBox="0 0 400 210" role="img" aria-label="픽셀 밝기 막대와 합성곱 결과">' + P.map(function (v, i) { var h = 8 + v * .36; return '<rect x="' + (24 + i * 40) + '" y="' + (95 - h) + '" width="34" height="' + h + '" fill="rgb(' + v + ',' + v + ',' + v + ')" stroke="#6a7389"/><text x="' + (41 + i * 40) + '" y="108" font-size="11" text-anchor="middle">' + v + '</text>'; }).join('') +
        '<rect x="' + (20 + (Math.max(1, cur) - 1) * 40) + '" y="4" width="122" height="108" fill="none" stroke="#0b7f7c" stroke-width="3" rx="4"/><line x1="60" x2="340" y1="172" y2="172" stroke="#6a7389"/>' +
        P.map(function (_, c) { if (c < 1 || c > cur) return ''; var o = P[c + 1] - P[c - 1], h = Math.abs(o) * .2; return '<rect x="' + (24 + c * 40) + '" y="' + (o > 0 ? 172 - h : 172) + '" width="34" height="' + Math.max(2, h) + '" fill="' + (o < 0 ? '#e0265e' : '#0b7f7c') + '"/><text x="' + (41 + c * 40) + '" y="' + (o > 0 ? 168 - h : 168) + '" font-size="11" font-weight="700" text-anchor="middle">' + sg(o) + '</text>'; }).join('') + '</svg>';
    }
    function show(c) {
      cur = c; if (sc) sc.at(c); else flat();
      var a = P[c - 1], b = P[c], d = P[c + 1], o = d - a;
      read.innerHTML = !c ? w.intro : '(−1)×' + a + ' + 0×' + b + ' + 1×' + d + ' = <b>' + sg(o) + '</b><br>' + (o > 0 ? '👉 <b>경계예요.</b> 오른쪽이 더 밝아서 양수가 나와요.' : o < 0 ? '👉 <b>경계예요.</b> 왼쪽이 더 밝아서 음수가 나와요.' : '밝기가 고르면 서로 지워져서 0이에요. 경계가 없어요.') + (c === 7 ? ' <b>(끝)</b>' : '');
      next.textContent = c ? '커널 한 칸 옮기기 ▶' : '첫 자리 계산하기 ▶';
      next.disabled = auto.disabled = c >= 7; if (c >= 7) stop();
    }
    function stop() { clearInterval(timer); timer = null; auto.textContent = '끝까지 자동'; }
    next.addEventListener('click', function () { stop(); show(Math.min(7, cur + 1)); });
    auto.addEventListener('click', function () { if (timer) return stop(); auto.textContent = '⏸ 멈춤'; show(cur + 1); if (cur < 7) timer = setInterval(function () { show(cur + 1); }, 1500); });
    box.querySelector('[data-act=reset]').addEventListener('click', function () { stop(); show(0); });
    show(0);
    return box;
  };

  /* --- 데이터의 대표성: 사진을 찍은 위치 --- */
  W.shots = function (w) {
    var box = el('div', 'w w-shots'), cur = -1;
    box.innerHTML = '<div class="w-title">' + w.title + '</div><div class="s3d s3d-shots" data-o="view"></div><div class="btn-row" data-tap="사진 모으기">' + w.sets.map(function (s, i) { return '<button type="button" class="chip-btn" data-i="' + i + '">' + s.name + '</button>'; }).join('') +
      '</div><div class="btn-row"><button type="button" class="btn" data-act="test" data-tap="새 사진 시험" disabled>' + w.test + '</button></div><div class="result" data-o="read" aria-live="polite">' + w.intro + '</div>';
    var host = box.querySelector('[data-o=view]'), read = box.querySelector('[data-o=read]'), go = box.querySelector('[data-act=test]'), btns = qsa('[data-i]', box), sc = window.S3D && S3D.shots(host);
    function flat(t) { // 3D가 안 되는 기기: 위에서 내려다본 평면 그림
      host.classList.add('flat'); var d = '';
      for (var i = 0; cur >= 0 && i < 24; i++) { var a = cur ? i / 24 * 6.283 : 1.2 + i / 24 * .8, r = 74 + (i % 3) * 9; d += '<circle cx="' + (200 + Math.cos(a) * r) + '" cy="' + (105 + Math.sin(a) * r) + '" r="5" fill="' + (cur ? ['#e0a800', '#8f9bb3', '#7a5cf0'][i % 3] : '#e0a800') + '"/>'; }
      host.innerHTML = '<svg viewBox="0 0 400 210" role="img" aria-label="위에서 본 촬영 위치"><circle cx="200" cy="105" r="98" fill="none" stroke="#8aa0c8" stroke-dasharray="4 4"/><text x="200" y="118" font-size="38" text-anchor="middle">🍅</text>' + d + (t ? '<circle cx="306" cy="80" r="9" fill="#e0265e"/><text x="320" y="85" font-size="13" font-weight="700" fill="#c81e3c">새 사진</text>' : '') + '</svg>';
    }
    if (!sc) flat();
    btns.forEach(function (b, i) { b.addEventListener('click', function () { cur = i; go.disabled = false; btns.forEach(function (x) { x.classList.toggle('on', x === b); }); read.innerHTML = w.sets[i].text; if (sc) sc.set(i); else flat(); }); });
    go.addEventListener('click', function () { read.innerHTML = w.sets[cur].test; if (sc) sc.test(); else flat(true); });
    return box;
  };

  /* --- 영상 = 사진 묶음 --- */
  W.frames = function (w) {
    var box = el('div', 'w w-frames');
    box.innerHTML = '<div class="w-title">🎞️ 영상 = 시간 순서로 쌓은 사진</div><div class="s3d s3d-frames" data-o="view"></div><div class="lr-row c4" data-tap="사진 쌓아 보기">' + w.items.map(function (it, i) {
      return '<button type="button" class="lr-btn" data-i="' + i + '"><span class="ic">' + it.icon + '</span><b>' + it.name + '</b></button>';
    }).join('') + '</div><div class="result" data-o="read" aria-live="polite">' + w.intro + '</div>';
    var host = box.querySelector('[data-o=view]'), sc = window.S3D && S3D.frames(host), btns = qsa('.lr-btn', box);
    function flat(it) { host.classList.add('flat'); host.innerHTML = '<div class="gh">' + (it.pick ? '🎞️ → 🖼️' : it.n > 1 ? '🎞️' : '🖼️') + '<br><b>× ' + (it.pick || it.n) + '장</b></div>'; }
    if (!sc) flat({ n: 1 });
    btns.forEach(function (b) { b.addEventListener('click', function () { var it = w.items[+b.dataset.i]; btns.forEach(function (x) { x.classList.toggle('on', x === b); }); box.querySelector('[data-o=read]').innerHTML = it.text; if (sc) sc.show(it.n, !!it.pick); else flat(it); }); });
    return box;
  };

  /* --- 과적합 / 과소적합 --- */
  W.fit = function (w) {
    var R = rng(201), f = function (x) { return 0.5 + 0.32 * Math.sin(2 * Math.PI * x); };
    function pts(n, off) { var a = []; for (var i = 0; i < n; i++) { var x = (i + off + R() * 0.5) / n; a.push([x, f(x) + (R() - 0.5) * 0.22]); } return a; }
    var train = pts(11, 0.2).sort(function (a, b) { return a[0] - b[0]; }), test = pts(11, 0.45);
    function polyfit(P, d) {
      var n = d + 1, A = [], i, j, k;
      for (i = 0; i < n; i++) { A.push(new Array(n + 1).fill(0)); }
      P.forEach(function (p) { for (i = 0; i < n; i++) { for (j = 0; j < n; j++) A[i][j] += Math.pow(p[0], i + j); A[i][n] += p[1] * Math.pow(p[0], i); } });
      for (i = 0; i < n; i++) {
        var m = i; for (k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[m][i])) m = k;
        var t = A[i]; A[i] = A[m]; A[m] = t;
        for (k = i + 1; k < n; k++) { var c = A[k][i] / A[i][i]; for (j = i; j <= n; j++) A[k][j] -= c * A[i][j]; }
      }
      var c2 = new Array(n).fill(0);
      for (i = n - 1; i >= 0; i--) { var sum = A[i][n]; for (j = i + 1; j < n; j++) sum -= A[i][j] * c2[j]; c2[i] = sum / A[i][i]; }
      return function (x) { var y = 0; for (var q = 0; q < n; q++) y += c2[q] * Math.pow(x, q); return y; };
    }
    function interp(x) {
      if (x <= train[0][0]) return train[0][1];
      for (var i = 1; i < train.length; i++) if (x <= train[i][0]) { var a = train[i - 1], b = train[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); }
      return train[train.length - 1][1];
    }
    var models = {
      under: { name: '📏 직선 (너무 단순)', fn: polyfit(train, 1), col: '#e98a00', v: '과소적합(underfitting) — 모델이 너무 단순해 학습 데이터조차 잘 맞히지 못해요.', vc: 'var(--warn-soft)' },
      good: { name: '〰️ 부드러운 곡선 (적당)', fn: polyfit(train, 3), col: '#0f9d58', v: '적정 — 학습·검증 오차가 모두 낮아요. 데이터의 일반적인 경향을 학습한 상태예요.', vc: 'var(--ok-soft)' },
      over: { name: '⚡ 모든 점 통과 (외우기)', fn: interp, col: '#e0434a', v: '과적합(overfitting) — 학습 오차는 거의 0이지만 새 데이터 오차가 커요. 잡음까지 외운 상태예요.', vc: 'var(--no-soft)' }
    };
    var cur = 'under', showTest = false;
    var box = el('div', 'w');
    box.innerHTML = '<div class="btn-row" data-tap="모델 고르기">' + Object.keys(models).map(function (k) { return '<button type="button" class="chip-btn" data-m="' + k + '">' + models[k].name + '</button>'; }).join('') + '</div>' +
      '<div class="nn-grid fit-grid"><svg class="fit-svg" viewBox="0 0 400 230"></svg><div class="ctrl-list">' +
      '<button type="button" class="btn" data-act="test" data-tap="새 데이터 보기">🧪 새 데이터(검증) 보기</button>' +
      '<div class="err-bars"><div class="err-row"><span>● 학습 오차</span><span class="bar"><i data-o="tr"></i></span><b data-o="trv"></b></div>' +
      '<div class="err-row"><span>◆ 새 데이터 오차</span><span class="bar"><i data-o="te"></i></span><b data-o="tev"></b></div></div>' +
      '<div class="verdict" data-o="v"></div></div></div>';
    var X = function (x) { return 20 + x * 360; }, Y = function (y) { return 215 - y * 200; };
    function mse(P, fn) { return P.reduce(function (s, p) { var d = fn(p[0]) - p[1]; return s + d * d; }, 0) / P.length * 1000; }
    function draw() {
      var m = models[cur], d = '';
      if (cur === 'over') d = train.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join(' ');
      else for (var i = 0; i <= 80; i++) { var x = i / 80; d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(Math.max(-0.05, Math.min(1.05, m.fn(x)))).toFixed(1) + ' '; }
      var svg = box.querySelector('svg');
      svg.innerHTML = '<line x1="20" y1="215" x2="385" y2="215" stroke="#c9d1e3"/><line x1="20" y1="10" x2="20" y2="215" stroke="#c9d1e3"/>' +
        '<path d="' + d + '" fill="none" stroke="' + m.col + '" stroke-width="3.5" stroke-linejoin="round"/>' +
        train.map(function (p) { return '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="5.5" fill="#2b59e8"/>'; }).join('') +
        (showTest ? test.map(function (p) { var x = X(p[0]), y = Y(p[1]); return '<rect x="' + (x - 5) + '" y="' + (y - 5) + '" width="10" height="10" transform="rotate(45 ' + x + ' ' + y + ')" fill="#ff3f74"/>'; }).join('') : '') +
        '<text x="30" y="24" font-size="12" fill="#6a7389">● 학습 데이터' + (showTest ? '  ◆ 새 데이터' : '') + '</text>';
      var tr = mse(train, m.fn), te = mse(test, m.fn), mx = 25;
      box.querySelector('[data-o=tr]').style.cssText = 'width:' + Math.min(100, tr / mx * 100) + '%;background:#2b59e8';
      box.querySelector('[data-o=trv]').textContent = tr.toFixed(1);
      box.querySelector('[data-o=te]').style.cssText = 'width:' + (showTest ? Math.min(100, te / mx * 100) : 0) + '%;background:#ff3f74';
      box.querySelector('[data-o=tev]').textContent = showTest ? te.toFixed(1) : '?';
      var v = box.querySelector('[data-o=v]');
      v.innerHTML = showTest ? m.v : '먼저 학습 오차를 보고, <b>🧪 새 데이터</b>를 눌러 새 데이터 오차도 확인하세요.';
      v.style.background = showTest ? m.vc : 'var(--surface)';
      qsa('[data-m]', box).forEach(function (b) { b.classList.toggle('on', b.dataset.m === cur); });
      box.querySelector('[data-act=test]').textContent = showTest ? '🙈 새 데이터 숨기기' : '🧪 새 데이터(검증) 보기';
    }
    qsa('[data-m]', box).forEach(function (b) { b.addEventListener('click', function () { cur = b.dataset.m; draw(); }); });
    box.querySelector('[data-act=test]').addEventListener('click', function () { showTest = !showTest; draw(); });
    draw();
    return box;
  };

  /* --- 토큰 나누기 --- */
  W.tokens = function (w) {
    var box = el('div', 'w');
    box.innerHTML = '<div class="w-title">✂️ 문장을 입력하면 토큰으로 잘라 봐요</div>' +
      '<div data-tap="문장 입력하기"><input class="tok-in" type="text" value="' + (w.text || '인공지능은 농업을 바꾸고 있습니다.') + '"></div>' +
      '<div class="tok-out"></div><div class="result" data-o="cnt"></div>' +
      '<div class="small muted">※ 실제 LLM 토크나이저를 단순하게 흉내 낸 예시예요. 실제로는 자주 나오는 글자 조각을 사전으로 만들어 씁니다.</div>';
    var inp = box.querySelector('input'), out = box.querySelector('.tok-out');
    function hash(t) { var h = 7; for (var i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) % 50000; return h; }
    function split(text) {
      var toks = [];
      (text.match(/[가-힣]+|[A-Za-z]+|[0-9]+|[^\s가-힣A-Za-z0-9]/g) || []).forEach(function (wd) {
        var size = /[가-힣]/.test(wd) ? 2 : /[A-Za-z]/.test(wd) ? 4 : 3;
        for (var i = 0; i < wd.length; i += size) toks.push(wd.slice(i, i + size));
      });
      return toks;
    }
    function run() {
      var t = split(inp.value);
      out.innerHTML = t.map(function (x, i) { return '<span class="tok c' + (i % 5) + '">' + x.replace(/</g, '&lt;') + '<small>#' + hash(x) + '</small></span>'; }).join('');
      box.querySelector('[data-o=cnt]').innerHTML = '글자 수 <b>' + inp.value.replace(/\s/g, '').length + '</b> → 토큰 수 <b>' + t.length + '</b>개. AI는 이 번호(#)들의 나열로 문장을 읽어요.';
    }
    inp.addEventListener('input', run);
    run();
    return box;
  };

  /* --- 어텐션 --- */
  W.attention = function (w) {
    var box = el('div', 'w');
    box.innerHTML = '<div class="btn-row" data-tap="문장 고르기">' + w.items.map(function (it, i) { return '<button type="button" class="chip-btn" data-i="' + i + '">문장 ' + (i + 1) + '</button>'; }).join('') +
      '</div><div class="att-words"></div><div class="result"></div>';
    function show(i) {
      var it = w.items[i];
      qsa('[data-i]', box).forEach(function (b) { b.classList.toggle('on', +b.dataset.i === i); });
      box.querySelector('.att-words').innerHTML = it.words.map(function (wd, j) {
        var a = it.att[j];
        return '<span class="att-w' + (j === it.focus ? ' focus' : '') + '" style="background:rgba(122,77,255,' + (j === it.focus ? 0 : a * 0.9).toFixed(2) + ');color:' + (a > 0.5 && j !== it.focus ? '#fff' : 'inherit') + '">' + wd + '</span>';
      }).join('');
      var maxJ = 0; it.att.forEach(function (a, j) { if (j !== it.focus && a > it.att[maxJ]) maxJ = j; });
      box.querySelector('.result').innerHTML = '빨간 테두리 단어 <b>“' + it.words[it.focus] + '”</b> → 가장 많이 참고한 단어: <b>“' + it.words[maxJ] + '”</b> → 의미: <b>' + it.meaning + '</b>';
    }
    qsa('[data-i]', box).forEach(function (b) { b.addEventListener('click', function () { show(+b.dataset.i); }); });
    show(0);
    return box;
  };

  /* --- 다음 단어 예측 --- */
  W.nextword = function (w) {
    var box = el('div', 'w');
    box.innerHTML = '<div class="w-title">🎲 LLM처럼 다음 단어 고르기</div><div class="nw-sent"></div><div class="nw-bars" data-tap="단어 막대 누르기"></div>' +
      '<div class="btn-row"><button type="button" class="btn" data-act="sample" data-tap="확률대로 뽑기">🎲 확률대로 뽑기</button><button type="button" class="btn ghost" data-act="reset">처음부터</button></div>';
    var sent, node, R = Math.random;
    function render(newWord) {
      box.querySelector('.nw-sent').innerHTML = sent.map(function (s, i) { return i === sent.length - 1 && newWord ? '<span class="new">' + s + '</span>' : s; }).join(' ') + (node && node.choices ? ' <span class="muted">___</span>' : ' ✅');
      var bars = box.querySelector('.nw-bars');
      if (!node || !node.choices) {
        bars.innerHTML = '<div class="result">문장 완성! 같은 시작이어도 뽑을 때마다 다른 문장이 나올 수 있어요. 이것이 생성형 AI의 답이 매번 조금씩 다른 이유예요.</div>';
        box.querySelector('[data-act=sample]').disabled = true; return;
      }
      box.querySelector('[data-act=sample]').disabled = false;
      bars.innerHTML = node.choices.map(function (c, i) {
        return '<button type="button" class="nw-bar" data-i="' + i + '"><span>' + c.w + '</span><span class="bar"><i style="width:' + (c.p * 100) + '%"></i></span><span>' + Math.round(c.p * 100) + '%</span></button>';
      }).join('');
      qsa('.nw-bar', bars).forEach(function (b) { b.addEventListener('click', function () { pick(+b.dataset.i); }); });
    }
    function pick(i) { if (!node || !node.choices || !node.choices[i]) return; var c = node.choices[i]; sent.push(c.w); node = c.next || null; render(true); }
    function reset() { sent = [w.start]; node = w.tree; render(false); }
    box.querySelector('[data-act=sample]').addEventListener('click', function () {
      if (!node || !node.choices) return;
      var r = R(), acc = 0;
      for (var i = 0; i < node.choices.length; i++) { acc += node.choices[i].p; if (r <= acc) return pick(i); }
      pick(node.choices.length - 1);
    });
    box.querySelector('[data-act=reset]').addEventListener('click', reset);
    reset();
    return box;
  };

  /* --- 데이터 분석 --- */
  W.data = function (w) {
    var D = w.rows, cols = w.cols, yk = w.y, xk = w.x;
    var box = el('div', 'w');
    box.innerHTML = '<div class="data-grid"><div class="col"><table class="simple data-tbl"><thead><tr>' + cols.map(function (c) { return '<th>' + c.label + '</th>'; }).join('') + '</tr></thead><tbody>' +
      D.map(function (r, i) { return '<tr data-r="' + i + '">' + cols.map(function (c) { return '<td>' + r[c.k] + '</td>'; }).join('') + '</tr>'; }).join('') +
      '</tbody></table></div><div class="col"><div class="btn-row" data-tap="분석 버튼 누르기">' +
      w.actions.map(function (a, i) { return '<button type="button" class="chip-btn" data-a="' + i + '">' + a.label + '</button>'; }).join('') +
      '</div><div class="chart-box"><span class="muted small">버튼을 눌러 분석해 보세요 📊</span></div><div class="result">어떤 질문에 답하고 싶은지 먼저 정하고 버튼을 누르세요.</div></div></div>';
    var chart = box.querySelector('.chart-box'), res = box.querySelector('.result');
    function hi(idx) { qsa('tr[data-r]', box).forEach(function (tr) { tr.classList.toggle('hi', idx.indexOf(+tr.dataset.r) >= 0); }); }
    function bar(k, color) {
      var mx = Math.max.apply(null, D.map(function (r) { return r[k]; })), bw = 340 / D.length;
      return '<svg viewBox="0 0 400 210">' + D.map(function (r, i) {
        var h = r[k] / mx * 160, x = 40 + i * bw;
        return '<rect x="' + (x + 6) + '" y="' + (180 - h) + '" width="' + (bw - 12) + '" height="' + h + '" rx="4" fill="' + color + '"/><text x="' + (x + bw / 2) + '" y="' + (174 - h) + '" text-anchor="middle" font-size="12" font-weight="700">' + r[k] + '</text><text x="' + (x + bw / 2) + '" y="198" text-anchor="middle" font-size="12" fill="#6a7389">' + r[cols[0].k] + cols[0].unit + '</text>';
      }).join('') + '<line x1="40" y1="180" x2="385" y2="180" stroke="#c9d1e3"/></svg>';
    }
    function line(k, color) {
      var vals = D.map(function (r) { return r[k]; }), mx = Math.max.apply(null, vals), mn = Math.min.apply(null, vals), bw = 340 / (D.length - 1);
      var P = D.map(function (r, i) { return [40 + i * bw, 170 - (r[k] - mn) / (mx - mn || 1) * 140]; });
      return '<svg viewBox="0 0 400 210"><polyline points="' + P.map(function (p) { return p.join(','); }).join(' ') + '" fill="none" stroke="' + color + '" stroke-width="3"/>' +
        P.map(function (p, i) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + color + '"/><text x="' + p[0] + '" y="' + (p[1] - 10) + '" text-anchor="middle" font-size="12" font-weight="700">' + D[i][k] + '</text><text x="' + p[0] + '" y="198" text-anchor="middle" font-size="12" fill="#6a7389">' + D[i][cols[0].k] + cols[0].unit + '</text>'; }).join('') + '</svg>';
    }
    function scatter() {
      var xs = D.map(function (r) { return r[xk]; }), ys = D.map(function (r) { return r[yk]; });
      var x0 = Math.min.apply(null, xs) - 2, x1 = Math.max.apply(null, xs) + 2, y1 = Math.max.apply(null, ys) * 1.1;
      var X = function (v) { return 50 + (v - x0) / (x1 - x0) * 330; }, Y = function (v) { return 180 - v / y1 * 165; };
      return '<svg viewBox="0 0 400 210"><line x1="50" y1="180" x2="385" y2="180" stroke="#c9d1e3"/><line x1="50" y1="10" x2="50" y2="180" stroke="#c9d1e3"/>' +
        D.map(function (r) { return '<circle cx="' + X(r[xk]) + '" cy="' + Y(r[yk]) + '" r="7" fill="#0b9e9b" opacity=".85"/><text x="' + (X(r[xk]) + 9) + '" y="' + (Y(r[yk]) + 4) + '" font-size="11" fill="#3b4458">' + r[cols[0].k] + cols[0].unit + '</text>'; }).join('') +
        '<text x="215" y="204" text-anchor="middle" font-size="12" fill="#6a7389">' + w.xLabel + ' →</text><text x="14" y="95" font-size="12" fill="#6a7389" transform="rotate(-90 14 95)" text-anchor="middle">' + w.yLabel + ' →</text></svg>';
    }
    var fns = {
      mean: function (a) { var v = D.map(function (r) { return r[a.k]; }); var m = v.reduce(function (s, x) { return s + x; }, 0) / v.length; hi([]); chart.innerHTML = bar(a.k, '#7aa0ff'); return a.text.replace('{v}', Math.round(m * 10) / 10); },
      max: function (a) { var i = 0; D.forEach(function (r, j) { if (r[a.k] > D[i][a.k]) i = j; }); hi([i]); chart.innerHTML = bar(a.k, '#0b9e9b'); return a.text.replace('{m}', D[i][cols[0].k]).replace('{v}', D[i][a.k]); },
      bar: function (a) { hi([]); chart.innerHTML = bar(a.k, '#2b59e8'); return a.text; },
      line: function (a) { hi([]); chart.innerHTML = line(a.k, '#ef6c24'); return a.text; },
      scatter: function (a) { hi([]); chart.innerHTML = scatter(); return a.text; },
      ai: function (a) { hi(a.rows || []); chart.innerHTML = scatter(); return a.text; }
    };
    qsa('[data-a]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var a = w.actions[+b.dataset.a];
        qsa('[data-a]', box).forEach(function (x) { x.classList.toggle('on', x === b); });
        res.innerHTML = fns[a.type](a);
      });
    });
    return box;
  };

  /* --- 픽셀 그리기 --- */
  function colorPart(box, C) {
    box.querySelector('.px-wrap').classList.add('has-color');
    var host = box.querySelector('[data-o=rgb]'), txt = box.querySelector('[data-o=rgbtxt]'), btn = box.querySelector('[data-act=split]'), chips = qsa('[data-c]', box), sc = window.S3D && S3D.rgb(host), on = false, cur = -1;
    function flat() { // 3D가 안 되는 기기: 평면으로 나란히
      if (!window.S3D) { host.style.display = 'none'; return; }
      host.classList.add('flat');
      host.innerHTML = '<svg viewBox="0 0 400 130" role="img" aria-label="토마토 사진과 빨강·초록·파랑 세 장">' + (on ? [-1, 0, 1, 2] : [-1]).map(function (k, j) {
        var x0 = on ? 8 + j * 98 : 155; return S3D.PIC.art.map(function (r, y) { return r.split('').map(function (_, x) { return '<rect x="' + (x0 + x * 7.5) + '" y="' + (8 + y * 7.5) + '" width="7.2" height="7.2" fill="rgb(' + S3D.PIC.tint(S3D.PIC.at(y, x), k).map(function (v) { return Math.round(v * 255); }) + ')"/>'; }).join(''); }).join('') +
          (cur >= 0 ? '<rect x="' + (x0 + C[cur].p[1] * 7.5 - 1) + '" y="' + (7 + C[cur].p[0] * 7.5) + '" width="9.2" height="9.2" fill="none" stroke="#fff" stroke-width="2"/>' : '') + '<text x="' + (x0 + 45) + '" y="116" font-size="13" font-weight="700" text-anchor="middle" fill="#172033">' + ['원본', '빨강', '초록', '파랑'][j] + '</text>'; }).join('') + '</svg>';
    }
    function show() {
      btn.textContent = on ? '다시 겹치기' : '세 장으로 나누기'; chips.forEach(function (b, i) { b.classList.toggle('on', i === cur); });
      if (sc) { sc.split(on); sc.pick(cur < 0 ? null : C[cur].p); } else flat();
      txt.innerHTML = cur >= 0 ? C[cur].t : on ? '밝은 칸일수록 그 색의 숫자가 커요. 점 하나를 골라 숫자 세 개를 확인해 보세요.' : '토마토 사진도 숫자예요. <b>세 장으로 나누기</b>를 눌러 보세요.';
    }
    btn.addEventListener('click', function () { on = !on; if (!on) cur = -1; show(); });
    chips.forEach(function (b, i) { b.addEventListener('click', function () { cur = i; on = true; show(); }); });
    show();
  }
  W.pixel = function (w) {
    var N = 12, T = w.templates || {};
    var grid = new Array(N * N).fill(0), showNums = true;
    var box = el('div', 'w');
    box.innerHTML = '<div class="px-wrap"><div class="col"><div class="px-grid" data-tap="칸 눌러 그리기">' + grid.map(function (_, i) { return '<i data-p="' + i + '"></i>'; }).join('') + '</div>' +
      '<div class="btn-row" data-tap="예시 불러오기">' + Object.keys(T).map(function (k) { return '<button type="button" class="chip-btn" data-tpl="' + k + '">' + k + '</button>'; }).join('') + '<button type="button" class="chip-btn" data-act="clear">🧽 지우기</button></div></div>' +
      '<div class="col"><div class="px-nums"></div><div class="guess"></div></div>' + (w.color ? '<div class="col px-color"><div class="w-title">🎨 컬러 사진 = 숫자 세 장</div><div class="s3d s3d-rgb" data-o="rgb"></div><div class="btn-row" data-tap="컬러 사진 나누기"><button type="button" class="btn" data-act="split"></button>' + w.color.map(function (c, i) { return '<button type="button" class="chip-btn" data-c="' + i + '">' + c.n + '</button>'; }).join('') + '</div><div class="result" data-o="rgbtxt" aria-live="polite"></div></div>' : '') + '</div>';
    if (w.color) colorPart(box, w.color);
    var cells = qsa('.px-grid i', box), drawing = false, val = 1;
    function sim(k) { var t = T[k].join(''), inter = 0, uni = 0; for (var i = 0; i < N * N; i++) { var a = grid[i], b = t[i] === '#' ? 1 : 0; if (a && b) inter++; if (a || b) uni++; } return uni ? inter / uni : 0; }
    function render() {
      cells.forEach(function (c, i) { c.classList.toggle('on', !!grid[i]); });
      var rows = []; for (var r = 0; r < N; r++) rows.push(grid.slice(r * N, r * N + N).map(function (v) { return v ? '<b>1</b>' : '0'; }).join(' '));
      box.querySelector('.px-nums').innerHTML = '컴퓨터가 보는 그림 (12×12 = 144개 숫자)\n\n' + rows.join('\n');
      var keys = Object.keys(T), on = grid.some(Boolean);
      box.querySelector('.guess').innerHTML = '<b>🤖 겹친 정도로 추측하기</b>' + (on ? keys.map(function (k) { var p = Math.round(sim(k) * 100); return '<div class="err-row"><span>' + k + '</span><span class="bar"><i style="width:' + p + '%;background:#0b9e9b"></i></span><b>' + p + '%</b></div>'; }).join('') : '<span class="muted small">그림을 그리면 어떤 모양과 비슷한지 숫자로 비교해요.</span>');
    }
    function paint(e) { var t = e.target.closest('[data-p]'); if (!t) return; grid[+t.dataset.p] = val; render(); }
    var gEl = box.querySelector('.px-grid');
    gEl.addEventListener('pointerdown', function (e) { var t = e.target.closest('[data-p]'); if (!t) return; drawing = true; val = grid[+t.dataset.p] ? 0 : 1; paint(e); e.preventDefault(); });
    gEl.addEventListener('pointerover', function (e) { if (drawing) paint(e); });
    window.addEventListener('pointerup', function () { drawing = false; });
    qsa('[data-tpl]', box).forEach(function (b) { b.addEventListener('click', function () { var t = T[b.dataset.tpl].join(''); grid = grid.map(function (_, i) { return t[i] === '#' ? 1 : 0; }); render(); }); });
    box.querySelector('[data-act=clear]').addEventListener('click', function () { grid = grid.map(function () { return 0; }); render(); });
    render();
    return box;
  };

  /* --- 확산 모델: 노이즈 → 그림 --- */
  W.diffusion = function (w) {
    var Wd = 96, Hd = 60, total = 8, stepN = 0;
    var box = el('div', 'w');
    box.innerHTML = '<div class="canvas-box"><canvas width="' + Wd + '" height="' + Hd + '"></canvas></div>' +
      '<div class="btn-row"><button class="btn" type="button" data-act="next" data-tap="노이즈 걷어내기">✨ 노이즈 한 단계 걷어내기</button><button class="btn ghost" type="button" data-act="reset">처음부터</button><span class="fps-read" data-o="st"></span></div>' +
      '<div class="result" data-o="msg"></div>';
    var cv = box.querySelector('canvas'), ctx = cv.getContext('2d');
    // 목표 그림 그리기 (하늘, 해, 밭, 나무)
    var off = document.createElement('canvas'); off.width = Wd; off.height = Hd;
    var o = off.getContext('2d');
    var g = o.createLinearGradient(0, 0, 0, Hd); g.addColorStop(0, '#7ec8ff'); g.addColorStop(1, '#d9f1ff'); o.fillStyle = g; o.fillRect(0, 0, Wd, Hd);
    o.fillStyle = '#ffcf33'; o.beginPath(); o.arc(76, 13, 8, 0, 7); o.fill();
    o.fillStyle = '#5bbf5a'; o.beginPath(); o.moveTo(0, 40); o.quadraticCurveTo(40, 30, 96, 38); o.lineTo(96, 60); o.lineTo(0, 60); o.fill();
    o.fillStyle = '#3c9a3f'; for (var i = 0; i < 6; i++) { o.fillRect(4 + i * 16, 46, 10, 3); o.fillRect(0 + i * 16, 53, 12, 3); }
    o.fillStyle = '#7a4a2a'; o.fillRect(24, 24, 4, 16);
    o.fillStyle = '#2e8b3d'; o.beginPath(); o.arc(26, 21, 10, 0, 7); o.fill();
    o.fillStyle = '#e0434a'; [[22, 18], [30, 22], [25, 25]].forEach(function (p) { o.beginPath(); o.arc(p[0], p[1], 1.8, 0, 7); o.fill(); });
    var target = o.getImageData(0, 0, Wd, Hd).data;
    var R = rng(11), noise = new Uint8ClampedArray(target.length);
    for (var k = 0; k < noise.length; k++) noise[k] = R() * 255;
    var msgs = w.msgs || [];
    function draw() {
      var a = 1 - stepN / total, img = ctx.createImageData(Wd, Hd);
      for (var p = 0; p < target.length; p += 4) { for (var c = 0; c < 3; c++) img.data[p + c] = target[p + c] * (1 - a) + noise[p + c] * a; img.data[p + 3] = 255; }
      ctx.putImageData(img, 0, 0);
      box.querySelector('[data-o=st]').textContent = '단계 ' + stepN + ' / ' + total;
      box.querySelector('[data-o=msg]').innerHTML = stepN === 0 ? '처음엔 무작위 점(노이즈)뿐이에요. 프롬프트: <b>“사과나무가 있는 맑은 날의 밭”</b>' : stepN >= total ? '🎉 완성! 확산 모델은 이렇게 <b>노이즈를 조금씩 걷어내며</b> 프롬프트에 맞는 그림을 만들어요.' : (msgs[stepN - 1] || 'AI가 “프롬프트와 어울리는 방향”으로 노이즈를 조금 더 제거했어요.');
      box.querySelector('[data-act=next]').disabled = stepN >= total;
    }
    box.querySelector('[data-act=next]').addEventListener('click', function () { stepN = Math.min(total, stepN + 1); draw(); });
    box.querySelector('[data-act=reset]').addEventListener('click', function () { stepN = 0; draw(); });
    draw();
    return box;
  };

  /* --- 플립북 (영상 = 사진의 연속) --- */
  W.flipbook = function (w) {
    var F = 12, cur = 0, fps = 2, timer = null;
    function frame(i) {
      var t = i / (F - 1), h = 18 + 70 * t, sx = 30 + 340 * t, leaves = Math.floor(t * 4.2), s = '';
      s += '<rect width="400" height="200" fill="#e6f4ff"/><circle cx="' + sx + '" cy="' + (45 - Math.sin(t * Math.PI) * 25) + '" r="16" fill="#ffcf33"/>';
      s += '<rect y="160" width="400" height="40" fill="#8b5a3c"/><rect y="160" width="400" height="6" fill="#6f452c"/>';
      s += '<path d="M200 160 L200 ' + (160 - h) + '" stroke="#2e8b3d" stroke-width="6" stroke-linecap="round"/>';
      for (var l = 0; l < leaves; l++) { var y = 150 - l * 18, d = l % 2 ? 1 : -1; s += '<ellipse cx="' + (200 + d * 16) + '" cy="' + y + '" rx="16" ry="7" fill="#4caf50" transform="rotate(' + (d * -25) + ' ' + (200 + d * 16) + ' ' + y + ')"/>'; }
      if (i >= F - 2) s += '<circle cx="200" cy="' + (160 - h) + '" r="11" fill="#e0434a"/><circle cx="196" cy="' + (156 - h) + '" r="3" fill="#ff9a9e"/>';
      return s;
    }
    var box = el('div', 'w');
    box.innerHTML = '<div class="canvas-box"><svg viewBox="0 0 400 200" data-o="main"></svg></div>' +
      '<div class="fb-strip" data-o="strip">' + Array.apply(null, Array(F)).map(function (_, i) { return '<svg viewBox="0 0 400 200" data-f="' + i + '">' + frame(i) + '</svg>'; }).join('') + '</div>' +
      '<div class="btn-row"><button class="btn" type="button" data-act="play" data-tap="재생하기">▶ 재생</button>' +
      '<span data-tap="속도 바꾸기" class="btn-row">' + [1, 2, 6, 12, 24].map(function (v) { return '<button type="button" class="chip-btn" data-fps="' + v + '">' + v + ' fps</button>'; }).join('') + '</span></div>' +
      '<div class="result"><span class="fps-read" data-o="read"></span></div>';
    function show() {
      box.querySelector('[data-o=main]').innerHTML = frame(cur);
      qsa('[data-f]', box).forEach(function (s) { s.classList.toggle('on', +s.dataset.f === cur); });
      qsa('[data-fps]', box).forEach(function (b) { b.classList.toggle('on', +b.dataset.fps === fps); });
      box.querySelector('[data-o=read]').innerHTML = '프레임 ' + (cur + 1) + ' / ' + F + ' · 1초에 <b>' + fps + '장</b> 넘기는 중 ' + (fps <= 2 ? '→ 뚝뚝 끊겨 보여요' : fps >= 12 ? '→ 충분히 빨라서 움직이는 것처럼 보여요' : '→ 조금씩 자연스러워져요');
    }
    function play() {
      clearInterval(timer);
      timer = setInterval(function () { if (!document.body.contains(box)) return clearInterval(timer); cur = (cur + 1) % F; show(); }, 1000 / fps);
      box.querySelector('[data-act=play]').textContent = '⏸ 멈춤';
    }
    function stop() { clearInterval(timer); timer = null; box.querySelector('[data-act=play]').textContent = '▶ 재생'; }
    box.querySelector('[data-act=play]').addEventListener('click', function () { timer ? stop() : play(); });
    qsa('[data-fps]', box).forEach(function (b) { b.addEventListener('click', function () { fps = +b.dataset.fps; show(); if (timer) play(); }); });
    qsa('[data-f]', box).forEach(function (s) { s.addEventListener('click', function () { stop(); cur = +s.dataset.f; show(); }); });
    show();
    return box;
  };

  /* --- 프롬프트 만들기 --- */
  W.prompt = function (w) {
    var sel = {};
    w.fields.forEach(function (f) { sel[f.key] = 0; });
    var box = el('div', 'w');
    box.innerHTML = (w.title ? '<div class="w-title">' + w.title + '</div>' : '') + '<div class="pf" data-tap="재료 고르기">' + w.fields.map(function (f) {
      return '<div class="pf-row"><span>' + f.label + '</span><div class="opts-chips">' + f.options.map(function (o, i) { return '<button type="button" class="chip-btn" data-k="' + f.key + '" data-i="' + i + '">' + o + '</button>'; }).join('') + '</div></div>';
    }).join('') + '</div><div class="pf-out"></div><div class="btn-row"><button class="btn" type="button" data-act="copy" data-tap="복사해서 AI에 붙여넣기">📋 프롬프트 복사</button><span class="small muted" data-o="msg"></span></div>';
    function render() {
      qsa('[data-k]', box).forEach(function (b) { b.classList.toggle('on', sel[b.dataset.k] === +b.dataset.i); });
      box.querySelector('.pf-out').innerHTML = w.template.replace(/\{(\w+)\}/g, function (_, k) {
        var f = w.fields.find(function (x) { return x.key === k; }); return f ? '<mark>' + f.options[sel[k]] + '</mark>' : '';
      });
    }
    qsa('[data-k]', box).forEach(function (b) { b.addEventListener('click', function () { sel[b.dataset.k] = +b.dataset.i; render(); box.dispatchEvent(new CustomEvent('ai-pick', { bubbles: true, detail: { key: b.dataset.k, i: +b.dataset.i } })); }); });
    box.querySelector('[data-act=copy]').addEventListener('click', function () {
      var txt = box.querySelector('.pf-out').textContent, msg = box.querySelector('[data-o=msg]');
      function done(ok) { msg.textContent = ok ? '복사 완료! AI 채팅창에 붙여 넣으세요.' : '복사가 막혀 있어요. 글자를 드래그해서 복사하세요.'; }
      try { navigator.clipboard.writeText(txt).then(function () { done(true); }, function () { done(false); }); } catch (e) { done(false); }
    });
    render();
    return box;
  };

  /* --- HTML 편집기 --- */
  W.editor = function (w) {
    var box = el('div', 'w');
    var keys = Object.keys(w.examples);
    box.innerHTML = '<div class="btn-row" data-tap="예시 고르기">' + keys.map(function (k, i) { return '<button type="button" class="chip-btn" data-ex="' + k + '">' + k + '</button>'; }).join('') +
      '<button type="button" class="btn sm" data-act="run" data-tap="고친 뒤 실행">▶ 실행</button></div>' +
      '<div class="ed-grid"><textarea spellcheck="false" aria-label="HTML 코드"></textarea><iframe title="미리보기" sandbox="allow-scripts allow-modals"></iframe></div>';
    var ta = box.querySelector('textarea'), fr = box.querySelector('iframe');
    function run() { fr.srcdoc = ta.value; }
    function load(k) { ta.value = w.examples[k]; qsa('[data-ex]', box).forEach(function (b) { b.classList.toggle('on', b.dataset.ex === k); }); run(); }
    qsa('[data-ex]', box).forEach(function (b) { b.addEventListener('click', function () { load(b.dataset.ex); }); });
    box.querySelector('[data-act=run]').addEventListener('click', run);
    ta.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') run(); });
    load(keys[0]);
    return box;
  };

  /* --- 스마트팜 제어 --- */
  W.farm = function () {
    var s = { temp: 33, soil: 25, hum: 88 };
    var box = el('div', 'w');
    box.innerHTML = '<div class="farm-grid"><div class="s3d s3d-farm" data-o="view"></div><div class="col"><div class="w-title">🌡️ 센서 값 (슬라이더로 바꿔 보기)</div><div class="ctrl-list" data-tap="센서 값 바꾸기">' +
      '<div class="rng"><label>온도</label><input type="range" min="0" max="45" step="1" data-k="temp"><output data-o="temp"></output></div>' +
      '<div class="rng"><label>토양 수분</label><input type="range" min="0" max="100" step="1" data-k="soil"><output data-o="soil"></output></div>' +
      '<div class="rng"><label>공기 습도</label><input type="range" min="10" max="100" step="1" data-k="hum"><output data-o="hum"></output></div></div>' +
      '<button class="btn" type="button" data-act="ai" data-tap="자동 제어 판단 실행">🤖 자동 제어 판단</button>' +
      '<div class="farm-acts" data-o="acts"><div class="result">센서 값을 확인하고 <b>자동 제어 판단</b>을 누르면 온실 장치가 움직여요.</div></div></div></div>';
    var host = box.querySelector('[data-o=view]'), sc = window.S3D && S3D.farm(host);
    if (!sc) { host.classList.add('flat'); host.innerHTML = '<div class="gh" data-o="gh">🏠</div>'; }
    function units(k) { return k === 'temp' ? '℃' : '%'; }
    function sync() { ['temp', 'soil', 'hum'].forEach(function (k) { box.querySelector('[data-k=' + k + ']').value = s[k]; box.querySelector('[data-o=' + k + ']').textContent = s[k] + units(k); }); if (sc) sc.env(s); }
    function decide() {
      var a = [], d = {};   // d = 3D 온실에서 움직일 장치
      if (s.temp >= 35) { d.fog = 1; d.shade = 1; } else if (s.temp > 28) { d.vent = 1; d.shade = 0.5; } else if (s.temp < 10) { d.therm = 1; d.heat = 1; }
      if (s.soil < 30) d.drip = 1; else if (s.soil > 80) d.drain = 1;
      if (s.hum > 85) d.fan = 1; else if (s.hum < 40) d.fog = 1;
      if (s.temp >= 35) a.push(['🚨', '고온 경고 · 포그(안개) 냉방 + 차광막', '35℃ 이상은 작물이 심한 스트레스를 받아요.', 'alert']);
      else if (s.temp > 28) a.push(['🏠', '천창(환기창) 열기 · 차광막 50%', '토마토 적정 온도(낮 20~28℃)보다 높아요.', '']);
      else if (s.temp < 10) a.push(['🔥', '보온 커튼 닫기 · 난방기 가동', '10℃ 미만이면 생육이 멈추고 냉해 위험이 있어요.', 'alert']);
      if (s.soil < 30) a.push(['💧', '점적 관수 ' + Math.round((40 - s.soil) / 2 + 5) + '분 실행', '토양 수분이 부족해요 (목표 40~70%).', '']);
      else if (s.soil > 80) a.push(['⛔', '관수 중지 · 배수 확인', '물이 너무 많으면 뿌리가 숨을 못 쉬어요.', 'alert']);
      if (s.hum > 85) a.push(['🌀', '환기팬 가동 · 제습', '습도가 높으면 잿빛곰팡이병 같은 병이 잘 생겨요.', '']);
      else if (s.hum < 40) a.push(['💨', '가습(포그) 짧게 가동', '너무 건조하면 잎이 시들고 기공이 닫혀요.', '']);
      if (!a.length) a.push(['✅', '현재 상태 유지', '장치를 움직일 기준을 넘은 값이 없어요. 계속 지켜봐요.', 'good']);
      if (sc) sc.dev(d); else box.querySelector('[data-o=gh]').textContent = a.some(function (x) { return x[3] === 'alert'; }) ? '🏠⚠️' : a[0][3] === 'good' ? '🏠🌱' : '🏠⚙️';
      box.querySelector('[data-o=acts]').innerHTML = a.map(function (x) { return '<div class="farm-act ' + x[3] + '"><span class="ic">' + x[0] + '</span><span><b>' + x[1] + '</b>' + x[2] + '</span></div>'; }).join('') +
        '<div class="small muted">※ 교육용 규칙 예시예요. 실제 스마트팜은 작물·생육 단계별 기준과 학습된 예측 모델을 함께 사용해요.</div>';
    }
    qsa('input[type=range]', box).forEach(function (i) { i.addEventListener('input', function () {
      s[i.dataset.k] = +i.value; sync();
      if (sc) sc.dev({});   // 값이 바뀌면 장치를 끄고, 작물이 어떻게 되는지 먼저 보여 줌
      box.querySelector('[data-o=acts]').innerHTML = '<div class="result">값이 바뀌었어요. 작물이 어떻게 변하는지 보고 <b>자동 제어 판단</b>을 눌러요.</div>';
    }); });
    box.querySelector('[data-act=ai]').addEventListener('click', decide);
    sync();
    return box;
  };

  /* --- 저수지 수위 예측 · 의사결정 --- */
  W.reservoir = function () {
    var s = { lvl: 62, rain: 40, dem: 1 }, shown = false;
    var SC = [
      { n: '🌧️ 장마철 집중호우 예보', lvl: 82, rain: 280, dem: 0 },
      { n: '☀️ 봄 가뭄 (모내기철)', lvl: 38, rain: 5, dem: 2 },
      { n: '🌤️ 평상시', lvl: 62, rain: 40, dem: 1 }
    ];
    var DEM = [{ n: '낮음', d: 0.3 }, { n: '보통', d: 0.8 }, { n: '높음(모내기)', d: 1.6 }];
    var RW = [0.05, 0.15, 0.3, 0.25, 0.15, 0.07, 0.03]; // 7일 예보 강수의 날짜별 배분
    var box = el('div', 'w');
    box.classList.add('w-res');
    box.innerHTML =
      '<div class="btn-row" data-tap="상황 고르기">' + SC.map(function (c, i) { return '<button type="button" class="chip-btn" data-sc="' + i + '">' + c.n + '</button>'; }).join('') + '</div>' +
      '<div class="res-ctrl"><div class="res-vals" data-tap="값 직접 바꾸기">' +
      '<div class="rng"><label>현재 저수율</label><input type="range" min="5" max="100" step="1" data-k="lvl" aria-label="현재 저수율"><output data-o="lvl"></output></div>' +
      '<div class="rng"><label>7일 강수 예보</label><input type="range" min="0" max="400" step="5" data-k="rain" aria-label="7일 강수 예보"><output data-o="rain"></output></div>' +
      '<div class="res-dem"><span>용수 수요</span><span class="btn-row">' + DEM.map(function (d, i) { return '<button type="button" class="chip-btn" data-dem="' + i + '">' + d.n + '</button>'; }).join('') + '</span></div></div>' +
      '<button class="btn" type="button" data-act="ai" data-tap="AI 예측·판단">🤖 AI 예측·판단</button></div>' +
      '<div class="res-view"><div class="s3d s3d-res" data-o="view"></div><div class="col"><svg class="res-svg" viewBox="0 0 400 225" data-o="svg" role="img" aria-label="14일 저수율 예측 그래프"></svg>' +
      '<div class="small muted">실선 = 예측 저수율 · 연한 띠 = 예측 범위 · 파란 막대 = 예보 강수</div></div></div>' +
      '<div class="farm-acts res-acts" data-o="acts"></div>';
    var host = box.querySelector('[data-o=view]'), sc = window.S3D && S3D.reservoir(host);
    if (!sc) box.querySelector('.res-view').classList.add('solo');   // 3D가 안 되면 그래프만 크게
    function mark(d) { // 그래프 위에서 3D와 같은 날짜를 가리킴
      var c = box.querySelector('[data-o=cur]'), r = sim(), k = Math.min(13, Math.floor(d)), v = r.mid[k] + (r.mid[k + 1] - r.mid[k]) * (d - k);
      if (c) c.innerHTML = '<line x1="' + X(d) + '" x2="' + X(d) + '" y1="16" y2="205" stroke="#172033" stroke-width="1.2" opacity=".5"/><circle cx="' + X(d) + '" cy="' + Y(v) + '" r="6" fill="#e0265e" stroke="#fff" stroke-width="2"/>';
    }
    function sim() {
      var k = 0.12, out = DEM[s.dem].d + 0.2, mid = [s.lvl], lo = [s.lvl], hi = [s.lvl], cin = 0, cout = 0, v = s.lvl, rain = [], top = s.lvl;
      for (var d = 1; d <= 14; d++) {
        var r = d <= 7 ? s.rain * RW[d - 1] : 0; rain.push(r);
        var inflow = d >= 2 && d <= 8 ? s.rain * RW[d - 2] * k : 0; // 비가 온 다음 날 유입
        v = Math.max(0, v + inflow - out); cin += inflow; cout += out;
        top = Math.max(top, v + cin * 0.35 + cout * 0.2); mid.push(v); hi.push(Math.min(118, v + cin * 0.35 + cout * 0.2)); lo.push(Math.max(0, v - cin * 0.35 - cout * 0.2));
      }
      return { mid: mid, lo: lo, hi: hi, rain: rain, top: top };
    }
    var X = function (d) { return 40 + d * 24.5; }, Y = function (v) { return 205 - Math.min(v, 118) / 120 * 190; };
    function draw() {
      var r = sim(), svg = box.querySelector('[data-o=svg]'), g = '';
      g += '<rect x="40" y="' + Y(120) + '" width="343" height="' + (Y(90) - Y(120)) + '" fill="#dfe8ff"/>';
      g += '<rect x="40" y="' + Y(40) + '" width="343" height="' + (Y(20) - Y(40)) + '" fill="#fff1d6"/>';
      g += '<rect x="40" y="' + Y(20) + '" width="343" height="' + (Y(0) - Y(20)) + '" fill="#fde3e4"/>';
      [[100, '만수위 100%', '#2b59e8'], [90, '홍수 경계 90%', '#2b59e8'], [40, '가뭄 주의 40%', '#e98a00'], [20, '가뭄 심각 20%', '#e0434a']].forEach(function (t) {
        g += '<line x1="40" x2="383" y1="' + Y(t[0]) + '" y2="' + Y(t[0]) + '" stroke="' + t[2] + '" stroke-dasharray="4 3" stroke-width="1"/><text x="380" y="' + (Y(t[0]) - 3) + '" text-anchor="end" font-size="10" fill="' + t[2] + '">' + t[1] + '</text>';
      });
      var mx = Math.max.apply(null, r.rain.concat([1]));
      r.rain.forEach(function (v, i) { if (v > 0) { var h = v / Math.max(mx, 40) * 38; g += '<rect x="' + (X(i + 1) - 6) + '" y="16" width="12" height="' + h + '" fill="#4f8cff" opacity=".55" rx="2"/>'; } });
      g += '<polygon points="' + r.hi.map(function (v, d) { return X(d) + ',' + Y(v); }).join(' ') + ' ' + r.lo.slice().reverse().map(function (v, j) { return X(14 - j) + ',' + Y(v); }).join(' ') + '" fill="#7a4dff" opacity=".14"/>';
      g += '<polyline points="' + r.mid.map(function (v, d) { return X(d) + ',' + Y(v); }).join(' ') + '" fill="none" stroke="#7a4dff" stroke-width="3" stroke-linejoin="round"/>';
      g += '<circle cx="' + X(0) + '" cy="' + Y(s.lvl) + '" r="5" fill="#172033"/>';
      for (var d = 0; d <= 14; d += 2) g += '<text x="' + X(d) + '" y="220" text-anchor="middle" font-size="10" fill="#6a7389">' + (d === 0 ? '오늘' : d + '일') + '</text>';
      [0, 50, 100].forEach(function (v) { g += '<text x="34" y="' + (Y(v) + 3) + '" text-anchor="end" font-size="10" fill="#6a7389">' + v + '%</text>'; });
      svg.innerHTML = g + '<g data-o="cur"></g>';
      if (sc) sc.set({ lvl: s.lvl, rain: s.rain });
      box.querySelector('[data-o=lvl]').textContent = s.lvl + '%';
      box.querySelector('[data-o=rain]').textContent = s.rain + 'mm';
      box.querySelector('[data-k=lvl]').value = s.lvl; box.querySelector('[data-k=rain]').value = s.rain;
      qsa('[data-dem]', box).forEach(function (b) { b.classList.toggle('on', +b.dataset.dem === s.dem); });
      var acts = box.querySelector('[data-o=acts]');
      if (!shown) { acts.innerHTML = '<div class="result">상황을 고르거나 값을 바꾼 뒤 <b>🤖 AI 예측·판단</b>을 누르면 14일 동안의 물 높이를 미리 볼 수 있어요.</div>'; return; }
      var R = function (v) { return Math.round(v); };
      var peak = Math.max.apply(null, r.mid), hpk = Math.max.apply(null, r.hi), mn = Math.min.apply(null, r.mid), lmn = Math.min.apply(null, r.lo), a = [];
      if (hpk >= 100 && s.rain > 0) {
        var goal = Math.max(40, R(s.lvl - (r.top - 88)));
        a.push(['🚨', '홍수 대비 · 사전 방류 권고', '예측 최고 ' + R(Math.min(peak, 118)) + '% (최악 ' + R(hpk) + '%). ' + (goal < s.lvl ? '비가 오기 전에 저수율을 약 ' + goal + '%까지 미리 낮춰 빈 공간을 확보하세요.' : '지금은 저수율이 낮지만 비가 아주 많이 와요. 물 높이를 계속 보며 넘치기 전에 방류하세요.') + (goal < s.lvl && r.top - (s.lvl - goal) >= 100 ? ' 그래도 넘칠 수 있으니 비가 오는 동안에도 방류가 필요해요.' : ''), 'alert']);
        a.push(['📢', '하류 지역에 방류 사전 알림', '갑작스러운 방류는 하류 농경지·마을 침수 위험이 있어요.', '']);
      } else if (peak >= 90) a.push(['⚠️', '수위 상승 주의 · 방류 준비', '예측 최고 ' + R(peak) + '%. 제방과 물넘이(여수로)를 점검하고 예보를 계속 확인하세요.', '']);
      if (mn < 20 || lmn < 12) a.push(['🚨', '심각 가뭄 대비 · 비상 용수 확보', '예측 최저 ' + R(mn) + '% (최악 ' + R(lmn) + '%). 관정·하천 양수 등 대체 용수를 준비하고, 급수 순서(작물 우선순위)를 정하세요.', 'alert']);
      else if (mn < 40) a.push(['💧', '가뭄 주의 · 절수 운영', '예측 최저 ' + R(mn) + '%. 격일 급수, 물꼬 관리 등으로 사용량을 줄이세요.', '']);
      if (!a.length) a.push(['✅', '정상 운영', '14일 동안 저수율이 안정 범위(' + R(mn) + '~' + R(peak) + '%)예요. 예보가 바뀌면 매일 다시 예측해요.', 'good']);
      acts.innerHTML = a.map(function (x) { return '<div class="farm-act ' + x[3] + '"><span class="ic">' + x[0] + '</span><span><b>' + x[1] + '</b>' + x[2] + '</span></div>'; }).join('') +
        '<div class="small muted">※ 교육용 단순 모델이에요. AI는 예측과 근거를 제시하고, <b>최종 결정은 관리자</b>가 내려요.</div>';
    }
    qsa('[data-sc]', box).forEach(function (b) {
      b.addEventListener('click', function () { var c = SC[+b.dataset.sc]; s.lvl = c.lvl; s.rain = c.rain; s.dem = c.dem; qsa('[data-sc]', box).forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); });
    });
    qsa('input[type=range]', box).forEach(function (i) { i.addEventListener('input', function () { s[i.dataset.k] = +i.value; qsa('[data-sc]', box).forEach(function (x) { x.classList.remove('on'); }); draw(); }); });
    qsa('[data-dem]', box).forEach(function (b) { b.addEventListener('click', function () { s.dem = +b.dataset.dem; draw(); }); });
    box.querySelector('[data-act=ai]').addEventListener('click', function () { shown = true; draw(); if (sc) sc.play(sim(), mark); });
    draw();
    return box;
  };

  /* --- 실습 파일 내려받기 (CSV) --- */
  W.download = function (w) {
    var box = el('div', 'w');
    var btn = '<button class="btn" type="button" data-tap="' + (w.tap || '파일 내려받기') + '">📥 ' + w.filename + ' 내려받기</button>';
    box.innerHTML = w.compact ? '<div class="btn-row">' + btn + '<span class="small muted">' + (w.desc || '') + '</span></div>'
      : '<div class="w-title">' + (w.title || '📥 실습 파일') + '</div><div class="small">' + (w.desc || '') + '</div><div class="btn-row">' + btn + '</div>';
    box.querySelector('button').addEventListener('click', function () {
      var lines = [w.cols.map(function (c) { return c.label; }).join(',')].concat(w.rows.map(function (r) { return w.cols.map(function (c) { return r[c.k]; }).join(','); }));
      var blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = w.filename;
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    });
    return box;
  };

  /* 지우거나 덮어쓰는 버튼: 한 번 더 눌러야 실행 */
  function twice(btn, ask, fn) {
    var t = null, label;
    btn.addEventListener('click', function () {
      if (t) { clearTimeout(t); t = null; btn.innerHTML = label; fn(); return; }
      label = btn.innerHTML; btn.innerHTML = ask;
      t = setTimeout(function () { t = null; btn.innerHTML = label; }, 4000);
    });
  }
  function esc(x) { return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

  /* --- 발표 타이머 (작은 창으로 띄우기 + 알림음) --- */
  W.timer = function (w) {
    var mins = w.minutes || [3, 5, 7, 10], total = (w.def || mins[0]) * 60, left = total, endAt = 0, tick = null;
    var sound = store.get('ai-timer-sound', true), ac = null, tones = [], pop = null, views = [];
    function now() { return endAt ? Math.ceil((endAt - Date.now()) / 1000) || 0 : left; }   // 시각으로 계산 → 다른 창을 보고 있어도 정확함
    function fmt(s) { var m = Math.floor(Math.abs(s) / 60), x = Math.abs(s) % 60; return (s < 0 ? '+' : '') + (m < 10 ? '0' : '') + m + ':' + (x < 10 ? '0' : '') + x; }
    // 알림음은 시작할 때 미리 예약함 → 학생 사이트를 보는 동안에도 제때 울림
    function tone(after, freq, len) {
      var o = ac.createOscillator(), g = ac.createGain(), at = ac.currentTime + Math.max(0, after);
      o.frequency.value = freq; o.connect(g); g.connect(ac.destination);
      g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.35, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + len);
      o.start(at); o.stop(at + len + 0.05); tones.push(o);
    }
    function hush() { tones.forEach(function (o) { try { o.stop(); o.disconnect(); } catch (e) { } }); tones = []; }
    function ready() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!ac && AC) { try { ac = new AC(); } catch (e) { } }
      if (ac && ac.state === 'suspended') ac.resume().catch(function () { });
      return !!ac;
    }
    function plan() {
      hush();
      if (!sound || !endAt || !ready()) return;
      var r = (endAt - Date.now()) / 1000;
      if (total > 60 && r > 60) tone(r - 60, 660, 0.5);
      if (r > 0) [0, 0.45, 0.9].forEach(function (d) { tone(r + d, 880, 0.35); });
    }
    function stop() { left = now(); endAt = 0; clearInterval(tick); tick = null; hush(); }
    function act(name, m) {
      if (name === 'go') {
        if (endAt) stop();
        else { endAt = Date.now() + left * 1000; tick = setInterval(render, 250); plan(); }
      } else if (name === 'reset') { stop(); left = total; }
      else if (name === 'min') { stop(); total = left = m * 60; }
      else if (name === 'sound') { sound = !sound; store.set('ai-timer-sound', sound); if (sound) { plan(); if (ready()) tone(0, 660, 0.4); } else hush(); }
      else if (name === 'pop') return popup();
      render();
    }
    function render() {
      var s = now();
      views.forEach(function (v) {
        var f = v.querySelector('.timer-face'), txt = s <= 0 ? '시간 종료 ' + fmt(s) : fmt(s);
        if (f.textContent !== txt) f.textContent = txt;
        f.className = 'timer-face' + (s <= 0 ? ' end' : s <= 60 ? ' soon' : '');
        qsa('[data-m]', v).forEach(function (b) { b.classList.toggle('on', +b.dataset.m * 60 === total); });
        v.querySelector('[data-act=go]').textContent = endAt ? '⏸ 멈춤' : '▶ 시작';
        var so = v.querySelector('[data-act=sound]'), po = v.querySelector('[data-act=pop]');
        if (so) so.textContent = sound ? '🔔 소리 켜짐' : '🔕 소리 꺼짐';
        if (po) po.textContent = pop ? '🗗 작은 창 닫기' : '🗗 작은 창 띄우기';
      });
    }
    function wire(v) {
      v.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) act(b.dataset.m ? 'min' : b.dataset.act, +b.dataset.m); });
      views.push(v);
    }
    var chips = mins.map(function (m) { return '<button type="button" class="chip-btn" data-m="' + m + '">' + m + '분</button>'; }).join('');
    var box = el('div', 'w w-timer');
    box.innerHTML = '<div class="btn-row tm-top"><div class="btn-row" data-tap="발표 시간 고르기">' + chips + '</div><button class="btn ghost" type="button" data-act="pop" data-tap="작은 창 띄우기"></button></div>' +
      '<div class="timer-face">00:00</div><div class="btn-row"><button class="btn" type="button" data-act="go" data-tap="시작 / 멈춤">▶ 시작</button><button class="btn ghost" type="button" data-act="reset">↺ 처음부터</button><button class="btn ghost" type="button" data-act="sound"></button></div>' +
      '<p class="small muted timer-note">1분 남으면 주황색, 끝나면 빨간색으로 바뀌고 알림음이 울려요.</p>';
    wire(box);
    var note = box.querySelector('.timer-note');
    // 작은 창: 크롬·엣지는 다른 창 위에 계속 떠 있는 창, 그 밖의 브라우저는 일반 작은 창
    function mount(x, floating) {
      pop = x;
      x.document.title = '발표 타이머'; x.document.documentElement.lang = 'ko';
      x.document.head.appendChild(el('style', '', '*{box-sizing:border-box}body{margin:0;padding:10px;font-family:Pretendard,"Malgun Gothic","Apple SD Gothic Neo",sans-serif;color:#172033;background:#fff;height:100vh;overflow:hidden}' +
        '.mini{height:100%;display:flex;flex-direction:column;gap:8px}.timer-face{flex:1;min-height:0;display:grid;place-items:center;text-align:center;font-weight:900;font-size:min(24vw,40vh);line-height:1.1;font-variant-numeric:tabular-nums;border-radius:12px;background:#f6f8fd}' +
        '.timer-face.soon{color:#a85d00;background:#fff3dc}.timer-face.end{color:#fff;background:#c9333a;font-size:min(13vw,30vh)}.row{display:flex;gap:6px;justify-content:center}' +
        'button{font:inherit;font-weight:700;font-size:14px;min-height:34px;padding:4px 10px;border:1px solid #cfd6e4;border-radius:9px;background:#fff;color:inherit;cursor:pointer;white-space:nowrap}button.on{background:#172033;color:#fff;border-color:#172033}button.go{background:#c4500e;border-color:#c4500e;color:#fff}'));
      var v = el('div', 'mini', '<div class="timer-face"></div><div class="row">' + chips + '<button type="button" class="go" data-act="go"></button></div>');
      x.document.body.innerHTML = ''; x.document.body.appendChild(v); wire(v);
      x.setInterval(render, 250);
      x.addEventListener('pagehide', function () { pop = null; views = views.filter(function (k) { return k !== v; }); render(); });
      note.innerHTML = floating ? '작은 창은 학생 사이트를 띄워도 <b>계속 위에 떠 있어요</b>. 이 페이지는 닫지 말고 새 탭에서 사이트를 여세요.'
        : '이 브라우저에서는 작은 창이 다른 창 뒤로 가려질 수 있어요. 크롬이나 엣지에서는 계속 위에 떠 있어요.';
      render();
    }
    function popup() {
      if (pop) { pop.close(); return; }
      function plain() {
        var x = null; try { x = window.open('', 'ai-timer', 'popup,width=380,height=250'); } catch (e) { }
        if (x) mount(x, false); else note.textContent = '작은 창을 열지 못했어요. 크롬이나 엣지에서 열거나, 팝업 차단을 풀어 주세요. 알림음은 그대로 울려요.';
      }
      var P = window.documentPictureInPicture;
      if (P && P.requestWindow) P.requestWindow({ width: 380, height: 230 }).then(function (x) { mount(x, true); }, plain);
      else plain();
    }
    window.addEventListener('pagehide', function () { if (pop) pop.close(); });
    render();
    return box;
  };

  /* --- 발표 순서 뽑기 (이 기기에 저장, 26·27회차가 함께 씀) --- */
  W.picker = function (w) {
    var KEY = 'ai-order', s = store.get(KEY, null) || { names: null, order: [] };
    var box = el('div', 'w');
    box.innerHTML = '<div class="w-title">🎲 발표 순서 정하기 (한 줄에 한 명씩)</div><textarea class="pick-in" aria-label="발표자 목록"></textarea>' +
      '<div class="btn-row"><button class="btn" type="button" data-act="go" data-tap="' + (w.tap || '순서 섞기') + '">🔀 순서 섞기</button><button class="btn ghost sm" type="button" data-act="clear">🗑 저장 지우기</button><span class="small muted" data-o="st"></span></div><ol class="pick-list"></ol>';
    var ta = box.querySelector('textarea'), list = box.querySelector('.pick-list'), go = box.querySelector('[data-act=go]'), clr = box.querySelector('[data-act=clear]');
    var base = (w.names || ['1번', '2번', '3번', '4번', '5번', '6번']).join('\n');
    function save() { store.set(KEY, s); }
    function render(anim) {
      list.innerHTML = s.order.map(function (o, i) {
        return '<li' + (anim ? ' class="pop" style="animation-delay:' + Math.min(i * 0.12, 2) + 's"' : '') + '><button type="button" data-i="' + i + '" class="' + (o.d ? 'done' : '') + '" aria-pressed="' + !!o.d + '" title="발표가 끝나면 누르기"><span>' + (o.d ? '✓' : i + 1) + '</span>' + esc(o.n) + '</button></li>';
      }).join('');
      var n = s.order.filter(function (o) { return o.d; }).length;
      box.querySelector('[data-o=st]').textContent = s.order.length ? '끝난 사람은 이름을 눌러 ✓ · ' + n + ' / ' + s.order.length + '명 완료' : '';
      clr.hidden = !s.order.length && s.names === null;
    }
    function shuffle() {
      var a = ta.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
      // 이미 발표한 사람은 앞에 그대로 두고 나머지만 섞음
      var done = s.order.filter(function (o) { var k = o.d ? a.indexOf(o.n) : -1; if (k >= 0) a.splice(k, 1); return k >= 0; });
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
      s.names = ta.value; s.order = done.concat(a.map(function (n) { return { n: n, d: 0 }; })); save(); render(true);
    }
    ta.value = s.names === null ? base : s.names;
    ta.addEventListener('input', function () { s.names = ta.value; save(); clr.hidden = false; });
    // 순서가 이미 있으면 실수로 바뀌지 않게 한 번 더 물어봄
    var sure = null;
    go.addEventListener('click', function () {
      if (s.order.length && !sure) { go.textContent = '한 번 더 누르면 다시 섞어요'; sure = setTimeout(function () { sure = null; go.textContent = '🔀 순서 섞기'; }, 4000); return; }
      clearTimeout(sure); sure = null; go.textContent = '🔀 순서 섞기'; shuffle();
    });
    twice(clr, '한 번 더 누르면 지워요', function () { try { localStorage.removeItem(KEY); } catch (e) { } s = { names: null, order: [] }; ta.value = base; render(); });
    list.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var o = s.order[+b.dataset.i]; o.d = o.d ? 0 : 1; save(); render(); });
    render();
    return box;
  };

  /* --- 동료 평가표 / 스스로 점검표 (이 기기에 저장) --- */
  W.rubric = function (w) {
    var KEY = w.self ? 'ai-self' : 'ai-peer', zero = function () { return w.items.map(function () { return 0; }); };
    var s = store.get(KEY, null) || { t: '', sc: zero(), log: [] };
    if (!s.sc || s.sc.length !== w.items.length) s.sc = zero();
    var box = el('div', 'w'), sum = function (a) { return a.reduce(function (x, y) { return x + y; }, 0); }, full = w.items.length * 5;
    box.innerHTML = (w.self ? '' : '<div class="btn-row"><b>발표자</b><input class="team-in" type="text" placeholder="예: 7번 또는 이름" aria-label="평가할 발표자"></div>') + '<div class="col" style="gap:.4em">' +
      w.items.map(function (it, i) {
        return '<div class="rub-row"' + (i === 0 ? ' data-tap="별 눌러 점수 주기"' : '') + '><p>' + it.t + (it.d ? '<small>' + it.d + '</small>' : '') + '</p><div class="stars" data-i="' + i + '">' +
          [1, 2, 3, 4, 5].map(function (v) { return '<button type="button" data-v="' + v + '" aria-label="' + v + '점">★</button>'; }).join('') + '</div></div>';
      }).join('') + '</div><div class="rub-total"><span>총점</span><span><b data-o="sum">0</b> / ' + full + '</span></div>' +
      '<div class="btn-row">' + (w.self ? '<button class="btn ghost sm" type="button" data-act="reset">다시 점검하기 (초기화)</button>'
        : '<button class="btn sm" type="button" data-act="save" data-tap="저장하고 다음 사람">💾 저장하고 다음 발표자</button><button class="btn ghost sm" type="button" data-act="clear">🗑 기록 지우기</button>') + '<span class="small muted" data-o="msg"></span></div>' +
      (w.self ? '' : '<div class="rub-log" aria-label="저장한 평가"></div>');
    var team = box.querySelector('.team-in'), log = box.querySelector('.rub-log'), msg = box.querySelector('[data-o=msg]');
    function save() { store.set(KEY, s); }
    function render() {
      qsa('.stars', box).forEach(function (r) { var i = +r.dataset.i; qsa('button', r).forEach(function (b) { b.classList.toggle('on', +b.dataset.v <= s.sc[i]); }); });
      box.querySelector('[data-o=sum]').textContent = sum(s.sc);
      if (!log) return;
      log.innerHTML = s.log.map(function (r, i) { return '<button type="button" data-i="' + i + '" title="눌러서 다시 보기">' + esc(r.t) + ' <b>' + sum(r.sc) + '</b></button>'; }).join('');
      box.querySelector('[data-act=clear]').hidden = !s.log.length;
    }
    if (team) { team.value = s.t; team.addEventListener('input', function () { s.t = team.value; save(); }); }
    qsa('.stars button', box).forEach(function (b) { b.addEventListener('click', function () { s.sc[+b.parentNode.dataset.i] = +b.dataset.v; msg.textContent = ''; save(); render(); }); });
    if (w.self) box.querySelector('[data-act=reset]').addEventListener('click', function () { s.sc = zero(); save(); render(); });
    else {
      box.querySelector('[data-act=save]').addEventListener('click', function () {
        if (!sum(s.sc)) { msg.textContent = '별을 먼저 눌러 주세요.'; return; }
        var name = s.t.trim() || (s.log.length + 1) + '번째 발표', old = s.log.findIndex(function (r) { return r.t === name; });
        var rec = { t: name, sc: s.sc };
        if (old >= 0) s.log[old] = rec; else s.log.push(rec);
        s.t = ''; team.value = ''; s.sc = zero(); msg.textContent = name + ' 저장했어요.'; save(); render();
      });
      log.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var r = s.log[+b.dataset.i]; s.t = team.value = r.t; s.sc = r.sc.slice(); msg.textContent = '고친 뒤 저장하면 바뀌어요.'; save(); render(); });
      twice(box.querySelector('[data-act=clear]'), '한 번 더 누르면 지워요', function () { s.log = []; msg.textContent = ''; save(); render(); });
    }
    render();
    return box;
  };

  /* --- 동영상 --- */
  W.video = function (w) {
    var box = el('div', 'col');
    var id = w.id;
    if (!id && w.url) { var m = String(w.url).match(/(?:youtu\.be\/|v=|embed\/)([\w-]{11})/); if (m) id = m[1]; }
    var v = el('div', 'video-box');
    if (id) {
      v.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?enablejsapi=1' + (w.start ? '&start=' + w.start : '') + (w.end ? '&end=' + w.end : '') + '" title="' + (w.title || '수업 영상') + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    } else {
      v.innerHTML = '<div class="video-ph"><span class="ic">🎬</span><b>' + (w.title || '수업 영상') + '</b><span class="small">영상 링크를 넣으면 여기에서 바로 재생돼요.<br><code>assets/data/' + (w.file || 'partX.js') + '</code> 의 <code>video.url</code> 에 유튜브 주소를 입력하세요.</span></div>';
    }
    box.appendChild(v);
    if (id) {
      var a = el('div', 'btn-row', '<a class="btn ghost sm" href="https://youtu.be/' + id + (w.start ? '?t=' + w.start : '') + '" target="_blank" rel="noopener" data-tap="영상 보기 (안 나오면 이 버튼)">↗ 유튜브에서 크게 보기</a>');
      box.appendChild(a);
    }
    return box;
  };

  window.AIW = W;

  /* =========================================================
     레슨 페이지 렌더링
     ========================================================= */
  function renderLesson() {
    var params = new URLSearchParams(location.search);
    var n = parseInt(params.get('n') || '1', 10);
    var L = LESSONS.find(function (l) { return l.n === n; });
    var root = document.getElementById('app');
    if (!L) { root.innerHTML = '<div class="hero"><h1>회차를 찾을 수 없어요</h1><p><a href="index.html">← 전체 회차로 돌아가기</a></p></div>'; return; }
    var part = partOf(L.part);
    var idx = LESSONS.indexOf(L), prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
    document.title = L.n + '회차 · ' + L.title + ' | ' + COURSE.title;
    document.body.dataset.part = part.num || 1;

    var guideOn = store.get('ai-guide', true);
    document.body.classList.toggle('guide', guideOn);

    // 상단 바
    var top = el('header', 'topbar');
    top.innerHTML = '<a class="tb-btn" href="index.html" title="전체 회차">🏠<span class="t"> 전체 회차</span></a><div class="brand"><span class="pill-no">' + L.n + '회차' + (dateOf(L.n) ? ' · ' + dateOf(L.n) : '') + '</span><b>' + L.title + '</b></div>' +
      '<button type="button" class="tb-btn' + (guideOn ? ' on' : '') + '" data-act="guide" title="누르는 곳에 번호 표시 (단축키 G)">' + guideLabel(guideOn) + '</button>' +
      '<button type="button" class="tb-btn primary" data-act="present" title="한 장씩 크게 보기 (단축키 P)">▶ 수업 모드</button>' +
      '<a class="tb-btn" title="이전 회차" ' + (prev ? 'href="lesson.html?n=' + prev.n + '"' : 'aria-disabled="true"') + '>‹<span class="t"> 이전 회차</span></a>' +
      '<a class="tb-btn" title="다음 회차" ' + (next ? 'href="lesson.html?n=' + next.n + '"' : 'aria-disabled="true"') + '><span class="t">다음 회차 </span>›</a>';
    root.appendChild(top);

    // 슬라이드 목록 (표지 + 본문 + 정리)
    var slides = [{ type: 'cover' }].concat(L.slides, [{ type: 'end' }]);
    var deck = el('main', 'deck');
    root.appendChild(deck);
    var total = slides.length;
    slides.forEach(function (s, i) { deck.appendChild(renderSlide(s, i, L, part, slides, next)); });

    // 수업 모드 컨트롤
    var pctl = el('div', 'pctl');
    pctl.innerHTML = '<button type="button" data-act="prev" aria-label="이전">◀</button><span class="cnt"></span><button type="button" data-act="next" aria-label="다음">▶</button>' +
      '<button type="button" data-act="guide" aria-label="클릭 안내">👆<span class="t"> 안내</span></button>' +
      (document.fullscreenEnabled ? '<button type="button" data-act="fs" aria-label="전체화면">⛶<span class="t"> 전체화면</span></button>' : '') +
      '<button type="button" data-act="exit" aria-label="나가기">✕<span class="t"> 나가기</span></button>';
    root.appendChild(pctl);

    var wraps = qsa('.slide-wrap', deck), cur = 0;
    // 16:9 화면에서 내용이 적으면 글자를 키우고(최대 24%), 넘치면 줄여(최대 22%) 한 화면에 맞추기.
    // 키운 크기는 카드를 모두 펼친 상태에서 재고, 퀴즈 해설이 나올 자리도 남겨 둠 → 누를 때마다 글자 크기가 바뀌지 않음
    function growStep(sec, body) {
      if (sec.dataset.grow) return +sec.dataset.grow;
      var step = 50;
      if (!body.classList.contains('has-video') && !body.querySelector('.cover-l')) {
        var flips = qsa('.flip:not(.open)', body);
        flips.forEach(function (f) { f.classList.add('open'); });
        var keep = body.querySelector('.w-quiz, .w-ox, .w-sort') ? 0.74 : body.querySelector('.w') ? 0.86 : 0.97;
        for (var k = 51; k <= 62; k++) {
          sec.style.setProperty('--fit', (k / 50).toFixed(2));
          var top = body.getBoundingClientRect().top, bottom = 0;
          [].forEach.call(body.children, function (x) { bottom = Math.max(bottom, x.getBoundingClientRect().bottom); });
          if (bottom - top > body.clientHeight * keep || body.scrollWidth > body.clientWidth + 1) break;
          step = k;
        }
        flips.forEach(function (f) { f.classList.remove('open'); });
        sec.style.removeProperty('--fit');
      }
      sec.dataset.grow = step;
      return step;
    }
    function fitSlide(sec, floor) {
      var body = sec.querySelector('.slide-body'); if (!body || !sec.offsetWidth) return;   // 숨은 슬라이드는 넘길 때(go) 맞춤
      sec.style.removeProperty('--fit'); body.style.overflowY = '';
      if (getComputedStyle(sec).aspectRatio === 'auto') return;
      body.style.overflowY = 'hidden';   // 재는 동안 스크롤 막대가 폭을 줄이지 않게
      var step = growStep(sec, body), min = Math.round((floor || 0.82) * 50);   // 2%씩 줄이기
      if (step > 50) sec.style.setProperty('--fit', (step / 50).toFixed(2));
      while (step > min && body.scrollHeight > body.clientHeight + 1) { step--; sec.style.setProperty('--fit', (step / 50).toFixed(2)); }
      if (body.scrollHeight > body.clientHeight + 2) body.style.overflowY = '';   // 정말 넘칠 때만 스크롤
    }
    function fitAll() { qsa('.slide', deck).forEach(function (s) { fitSlide(s, 0.78); }); }
    fitAll();
    var fitT;
    function refit() { qsa('.slide', deck).forEach(function (s) { delete s.dataset.grow; }); fitAll(); }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refit);
      // 한글 글꼴은 여러 조각으로 나뉘어 늦게 도착하기도 함 → 도착할 때마다 다시 맞춤
      if (document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', function () { clearTimeout(fitT); fitT = setTimeout(refit, 60); });
    }
    if (window.ResizeObserver) {
      var late = new ResizeObserver(function (es) {
        es.forEach(function (e) { var b = e.target.parentNode, sec = b && b.closest && b.closest('.slide'); if (sec && sec.offsetWidth && b.scrollHeight > b.clientHeight + 1) requestAnimationFrame(function () { fitSlide(sec, 0.78); }); });
      });
      qsa('.slide-body', deck).forEach(function (b) { [].forEach.call(b.children, function (c) { late.observe(c); }); });
    }
    window.addEventListener('resize', function () { clearTimeout(fitT); fitT = setTimeout(refit, 150); });
    deck.addEventListener('click', function (e) { var sec = e.target.closest('.slide'); if (sec) setTimeout(function () { fitSlide(sec, 0.78); }, 30); });
    // 다른 슬라이드로 넘어가면 재생 중인 영상을 멈춤
    function ytSend(f, msg) { try { f.contentWindow.postMessage(JSON.stringify(msg), '*'); } catch (e) { } }
    function pauseVideos(except) {
      qsa('.video-box iframe', deck).forEach(function (f) { if (!except || !except.contains(f)) ytSend(f, { event: 'command', func: 'pauseVideo', args: [] }); });
    }
    // 영상이 끝나면 키보드(←/→)로 바로 넘길 수 있게 초점을 되찾음
    qsa('.video-box iframe', deck).forEach(function (f) { f.addEventListener('load', function () { ytSend(f, { event: 'listening', id: 1 }); }); });
    window.addEventListener('message', function (e) {
      if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin) || typeof e.data !== 'string') return;
      var d; try { d = JSON.parse(e.data); } catch (err) { return; }
      if (d && d.info && d.info.playerState === 0 && document.activeElement && document.activeElement.tagName === 'IFRAME') { document.activeElement.blur(); window.focus(); }
    });
    function go(i) {
      cur = Math.max(0, Math.min(total - 1, i));
      pauseVideos(wraps[cur]);
      wraps.forEach(function (w, j) { w.classList.toggle('active', j === cur); });
      fitSlide(wraps[cur].querySelector('.slide'), 0.78);
      pctl.querySelector('.cnt').textContent = (cur + 1) + ' / ' + total;
      if (document.body.classList.contains('present')) window.scrollTo(0, 0);
      try { history.replaceState(null, '', location.pathname + location.search + '#s' + (cur + 1)); } catch (e) { }
    }
    function setPresent(on) {
      document.body.classList.toggle('present', on);
      if (on) go(cur);
      else { fitAll(); wraps[cur].scrollIntoView({ block: 'start' }); if (document.fullscreenElement) document.exitFullscreen().catch(function () { }); }
    }
    function toggleGuide() {
      var on = !document.body.classList.contains('guide');
      document.body.classList.toggle('guide', on);
      store.set('ai-guide', on);
      var b = top.querySelector('[data-act=guide]');
      b.classList.toggle('on', on); b.innerHTML = guideLabel(on);
      pctl.querySelector('[data-act=guide]').classList.toggle('on', on);
    }
    pctl.querySelector('[data-act=guide]').classList.toggle('on', guideOn);
    top.querySelector('[data-act=guide]').addEventListener('click', toggleGuide);
    top.querySelector('[data-act=present]').addEventListener('click', function () { setPresent(true); });
    pctl.addEventListener('click', function (e) {
      var a = e.target.closest('[data-act]'); if (!a) return;
      var act = a.dataset.act;
      if (act === 'prev') go(cur - 1);
      else if (act === 'next') go(cur + 1);
      else if (act === 'guide') toggleGuide();
      else if (act === 'exit') setPresent(false);
      else if (act === 'fs') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () { }); }
    });
    // 목차 링크
    deck.addEventListener('click', function (e) {
      var a = e.target.closest('[data-goto]'); if (!a) return;
      e.preventDefault();
      var i = +a.dataset.goto;
      if (document.body.classList.contains('present')) go(i); else { cur = i; wraps[i].scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
      var pres = document.body.classList.contains('present');
      if (e.key === 'g' || e.key === 'G' || e.key === 'ㅎ') toggleGuide();
      else if (e.key === 'p' || e.key === 'P' || e.key === 'ㅔ') setPresent(!pres);
      else if (!pres) return;
      else if (e.key === 'ArrowRight' || e.key === 'PageDown') { go(cur + 1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { go(cur - 1); e.preventDefault(); }
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(total - 1);
      else if (e.key === 'Escape' && !document.fullscreenElement) setPresent(false);
      else if (e.key === 'f' || e.key === 'F' || e.key === 'ㄹ') { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () { }); }
    });
    // 터치: 수업 모드에서 좌우로 밀어 넘기기 (그리기·슬라이더 위에서는 무시)
    var tx = null, ty = 0;
    document.addEventListener('touchstart', function (e) {
      if (!document.body.classList.contains('present') || e.touches.length !== 1) { tx = null; return; }
      if (e.target.closest('input, textarea, .px-grid, iframe, .tok-in, .s3d canvas')) { tx = null; return; }
      tx = e.touches[0].clientX; ty = e.touches[0].clientY;
    }, { passive: true });
    document.addEventListener('touchend', function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
      tx = null;
      if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.8) go(cur + (dx < 0 ? 1 : -1));
    }, { passive: true });
    // 마우스가 멈추면 수업 모드 컨트롤 숨기기
    var idleT;
    function wake() {
      document.body.classList.remove('idle'); clearTimeout(idleT);
      idleT = setTimeout(function () { if (document.body.classList.contains('present')) document.body.classList.add('idle'); }, 2500);
    }
    document.addEventListener('mousemove', wake);
    wake();
    // 읽기 모드에서 현재 보이는 슬라이드 추적
    if ('IntersectionObserver' in window) {
      // 화면 위에서 30% 높이의 선에 걸린 슬라이드 = 지금 보는 슬라이드 (휴대폰의 긴 슬라이드도 잡힘)
      var io = new IntersectionObserver(function (ents) {
        if (document.body.classList.contains('present')) return;
        ents.forEach(function (en) { if (en.isIntersecting) cur = wraps.indexOf(en.target); });
      }, { rootMargin: '-30% 0px -69% 0px' });
      wraps.forEach(function (w) { io.observe(w); });
    }
    // 주소의 #s번호를 바꾸거나 링크로 들어와도 그 슬라이드로 이동
    window.addEventListener('hashchange', function () {
      var m = location.hash.match(/^#s(\d+)$/); if (!m) return;
      if (document.body.classList.contains('present')) go(+m[1] - 1);
    });
    toTop(function () {
      cur = 0;
      try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { }
    });
    // 시작 위치
    var h = location.hash.match(/^#s(\d+)/);
    if (h) cur = Math.min(total, +h[1]) - 1;
    if (params.get('mode') === 'present') setPresent(true);
    else if (h) setTimeout(function () { wraps[cur].scrollIntoView({ behavior: 'instant', block: 'start' }); }, 50);
  }

  /* 휴대폰·태블릿 읽기 화면: 조금 내려가면 나타나는 '맨 위로' 버튼 (수업 모드·인쇄에서는 숨김) */
  function toTop(onTop) {
    var b = el('button', 'to-top', '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 19V6M6 12l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');
    b.type = 'button'; b.title = '맨 위로'; b.setAttribute('aria-label', '맨 위로 올라가기');
    document.body.appendChild(b);
    function show() { b.classList.toggle('show', window.pageYOffset > window.innerHeight * 0.8); }
    window.addEventListener('scroll', show, { passive: true });
    window.addEventListener('resize', show);
    b.addEventListener('click', function () {
      var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (onTop) onTop();
      b.blur();
      window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    });
    show();
  }

  function guideLabel(on) { return '👆<span class="t"> 클릭 안내</span> ' + (on ? 'ON' : 'OFF'); }

  /* 수업 시간: 슬라이드의 min(분) 합계. 표지 = L.coverMin(기본 2), 정리 = L.endMin(기본 3), optional 슬라이드는 제외 */
  function slideMin(x, L) { return x.type === 'cover' ? (L.coverMin || 2) : x.type === 'end' ? (L.endMin || 3) : (x.min || 0); }
  function minText(x, L) { var m = slideMin(x, L); return x.minText || (m ? m + '분' : ''); }
  function lessonMinutes(L) {
    return (L.coverMin || 2) + (L.endMin || 3) + L.slides.reduce(function (a, x) { return a + (x.optional ? 0 : (x.min || 0)); }, 0);
  }
  window.AIW_lessonMinutes = lessonMinutes;

  function renderSlide(s, i, L, part, slides, next) {
    var total = slides.length;
    var wrap = el('div', 'slide-wrap'); wrap.id = 's' + (i + 1);
    var sec = el('section', 'slide');
    var body;
    if (s.type === 'cover') {
      sec.innerHTML = '<div class="slide-body split-l center" style="flex:1">' +
        '<div class="cover-l"><div class="tags"><span class="tag">파트 ' + part.id + ' · ' + part.name + '</span>' + (L.tags || []).map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') + '</div>' +
        '<div class="cover-no">' + COURSE.title + ' · ' + L.n + '회차' + (dateOf(L.n) ? ' · ' + weekOf(L.n) + '주차 ' + dateOf(L.n) : '') + '</div><h1 class="cover-title">' + L.title + '</h1>' + (L.subtitle ? '<p class="cover-sub">' + L.subtitle + '</p>' : '') +
        (L.hook ? '<div class="big-q">💭 ' + L.hook + '</div>' : '') + '</div>' +
        '<div class="col"><div class="panel"><h3>🎯 오늘의 학습 목표</h3><ol>' + (L.goals || []).map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ol></div>' +
        '<div class="panel"><h3>🧭 오늘의 흐름 <span class="agenda-total">⏱ 총 약 ' + lessonMinutes(L) + '분' + (COURSE.classMin ? ' / 수업 ' + COURSE.classMin + '분' : '') + '</span></h3><ul class="agenda">' + slides.slice(1).map(function (x, j) {
          return '<li><span class="an">' + L.n + '-' + (j + 2) + '</span><a href="#s' + (j + 2) + '" data-goto="' + (j + 1) + '">' + (x.type === 'end' ? '오늘의 정리' : x.title) + '</a>' +
            (x.optional ? '<span class="opt-tag">선택</span>' : '') + '<span class="am">' + minText(x, L) + '</span></li>';
        }).join('') + '</ul>' + (slides.some(function (x) { return x.optional; }) ? '<p class="small muted" style="margin:.4em 0 0">‘선택’ 슬라이드는 시간이 부족하면 건너뛰어도 돼요. (총 시간에서 제외)</p>' : '') + '</div></div></div>';
      wrap.appendChild(sec);
      return wrap;
    }
    if (s.type === 'end') {
      s = {
        type: 'end', kicker: 'WRAP-UP', title: '오늘의 정리',
        html: '<div class="panel"><h3>✅ 꼭 기억할 것</h3><ol>' + (L.summary || []).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol></div>' +
          (L.exit ? '<div class="big-q">✍️ 한 줄 정리: ' + L.exit + '</div>' : ''),
        side: (next ? '<div class="panel"><h3>⏭️ 다음 시간 예고</h3><p style="margin:0"><b>' + next.n + '회차 · ' + next.title + '</b></p><p class="muted" style="margin:.2em 0 0">' + (next.subtitle || '') + '</p></div>' : '<div class="panel"><h3>🎓 한 학기 동안 수고 많았습니다!</h3><p style="margin:0">배운 AI를 내 공부와 일에 꾸준히 활용해 보세요.</p></div>') +
          (L.homework ? '<div class="callout warn"><b>📌 과제 / 준비물</b><br>' + L.homework + '</div>' : '') +
          '<a class="btn ghost" href="index.html">🏠 전체 회차 보기</a>'
      };
    }
    sec.innerHTML = '<header class="slide-head"><span class="sno">' + L.n + '-' + (i + 1) + '</span><div class="ht">' + (s.kicker ? '<p class="kicker">' + s.kicker + '</p>' : '') +
      '<h2>' + s.title + '</h2></div>' + (s.optional ? '<span class="opt-tag head">⏭ 선택</span>' : '') +
      (minText(s, L) ? '<span class="min-tag">⏱ ' + minText(s, L) + '</span>' : '') + '<span class="pgn">' + (i + 1) + ' / ' + total + '</span></header>';
    var widgets = s.widget ? (Array.isArray(s.widget) ? s.widget : [s.widget]) : [];
    var leftW = s.html ? widgets.filter(function (w) { return w.left; }) : [];   // left: true → 왼쪽 열에 배치
    widgets = widgets.filter(function (w) { return leftW.indexOf(w) < 0; });
    var hasRight = widgets.length || s.side;
    var wide = widgets.some(function (w) { return w.type === 'prompt' || w.type === 'rubric'; });
    var layout = s.layout || (s.html && hasRight ? (wide ? 'split-r' : 'split') : 'stack');
    body = el('div', 'slide-body ' + layout);
    if (s.html) {
      var lcol = body.appendChild(el('div', 'col prose', s.html));
      leftW.forEach(function (w) { if (W[w.type]) lcol.appendChild(W[w.type](w)); });
    }
    if (hasRight) {
      var col = el('div', 'col');
      if (s.side) col.appendChild(el('div', 'col prose', s.side));
      widgets.forEach(function (w) {
        if (!W[w.type]) { col.appendChild(el('div', 'callout warn', '알 수 없는 위젯: ' + w.type)); return; }
        try { col.appendChild(W[w.type](w)); } catch (err) { col.appendChild(el('div', 'callout warn', '위젯 오류: ' + w.type)); if (window.console) console.error(err); }
      });
      body.appendChild(col);
    }
    sec.appendChild(body);
    // html 안의 3D 칸(data-scene): 같은 슬라이드의 단계 버튼에 맞춰 움직임. 3D가 안 되면 안에 든 평면 그림을 그대로 둠
    qsa('[data-scene]', body).forEach(function (h) {
      var sc = window.S3D && S3D[h.dataset.scene] && S3D[h.dataset.scene](h);
      if (!sc) { h.classList.add('flat'); return; }
      qsa('svg, .fb', h).forEach(function (x) { x.remove(); });
      if (sc.step) body.addEventListener('ai-step', function (e) { sc.step(e.detail); });
      if (sc.pick) body.addEventListener('ai-pick', function (e) { sc.pick(e.detail.key, e.detail.i); });
    });
    // 누르는 곳 번호 + 따라 해보기 바
    var taps = qsa('[data-tap]', sec);
    // 영상 슬라이드는 ‘영상 보기 → 볼 것 확인’ 순서로 번호를 매김
    if (widgets.some(function (w) { return w.type === 'video'; })) {
      body.classList.add('has-video');
      var isV = function (t) { return /youtu/.test(t.getAttribute('href') || ''); };
      taps = taps.filter(isV).concat(taps.filter(function (t) { return !isV(t); }));
    }
    // after: true → 왼쪽 열에 있어도 오른쪽 활동을 마친 뒤에 하는 활동 (번호와 휴대폰 순서가 뒤로 감)
    if (leftW.some(function (w) { return w.after; })) {
      body.classList.add('left-last');
      var isL = function (t) { return !!t.closest('.col.prose'); };
      taps = taps.filter(function (t) { return !isL(t); }).concat(taps.filter(isL));
    }
    if (taps.length || s.activity) {
      taps.forEach(function (t, j) { t.setAttribute('data-tapn', j + 1); });
      var bar = el('div', 'activity');
      bar.innerHTML = '<span class="act-l">👉 따라 해보기</span>' + (s.activity ? '<span class="act-tx">' + s.activity + '</span>' + (taps.length ? '<span class="act-arr">·</span>' : '') : '') +
        taps.map(function (t, j) { return '<span class="act-i"><span class="tapn">' + (j + 1) + '</span>' + t.getAttribute('data-tap') + '</span>'; }).join('<span class="act-arr">›</span>');
      sec.appendChild(bar);
    }
    wrap.appendChild(sec);
    return wrap;
  }

  /* =========================================================
     대시보드(index) 렌더링
     ========================================================= */
  function renderIndex() {
    var root = document.getElementById('app');
    document.title = COURSE.title;
    var hero = el('header', 'hero');
    hero.innerHTML = '<span class="tag" style="justify-self:start;background:#fff;color:var(--primary)">' + (COURSE.badge || '15회차 강의') + '</span><h1>' + COURSE.title + '</h1><p>' + (COURSE.subtitle || '') + '</p>' +
      (COURSE.info ? '<dl class="class-info">' + COURSE.info.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd></div>'; }).join('') + '</dl>' : '') +
      '<div class="how"><span>📖 카드를 누르면 수업 페이지가 열려요</span><span>▶ 수업 모드: 한 장씩 크게 (←/→ 키)</span><span>👆 분홍 번호 = 직접 눌러 볼 곳</span></div>';
    root.appendChild(hero);
    if (COURSE.schedule) {
      var weeks = [];
      COURSE.schedule.forEach(function (r) { (weeks[r[0]] = weeks[r[0]] || []).push(r); });
      var nx = nextClass();
      var sch = el('section', 'sched');
      sch.innerHTML = '<details' + (window.innerWidth >= 860 ? ' open' : '') + '><summary>📅 학기 일정 (' + LESSONS.length + '회차 · 화·목)' + (nx ? ' <a class="nx-link" href="lesson.html?n=' + nx[3] + '">다음 수업: ' + nx[1] + '(' + nx[2] + ') ' + nx[3] + '회차 →</a>' : '') + '</summary><div class="sched-grid">' +
        weeks.filter(Boolean).map(function (rows) {
          return '<div class="sw"><span class="wk">' + rows[0][0] + '주</span>' + rows.map(function (r) {
            if (typeof r[3] !== 'number') return '<span class="sd off"><b>' + r[1] + '(' + r[2] + ')</b> ' + r[3] + '</span>';
            var l = LESSONS.find(function (x) { return x.n === r[3]; });
            return '<a class="sd' + (nx && nx[3] === r[3] ? ' next' : '') + '" href="lesson.html?n=' + r[3] + '" style="--c:var(--p' + (l ? partOf(l.part).num : 1) + ')"><b>' + r[1] + '(' + r[2] + ')</b> <i>' + r[3] + '회차</i> ' + (l ? l.title : '') + '</a>';
          }).join('') + '</div>';
        }).join('') + '</div></details>';
      root.appendChild(sch);
    }
    root.appendChild(todoSection());
    var wrap = el('main', 'parts');
    (COURSE.parts || []).forEach(function (p) {
      var sec = el('section', 'part-sec');
      sec.style.setProperty('--c', 'var(--p' + p.num + ')');
      var ls = LESSONS.filter(function (l) { return l.part === p.id; });
      sec.innerHTML = '<div class="part-h"><span class="pn">파트 ' + p.id + '</span><h2>' + p.name + '</h2><p>' + (p.desc || '') + '</p></div><div class="l-grid">' +
        ls.map(function (l) {
          return '<article class="l-card"><a class="stretch" href="lesson.html?n=' + l.n + '" aria-label="' + l.n + '회차 ' + l.title + ' 열기"></a><span class="no">' + l.n + '회차' + (dateOf(l.n) ? ' <small>· ' + dateOf(l.n) + '</small>' : '') + '</span><h3>' + l.title + '</h3><p>' + (l.subtitle || '') + '</p>' +
            '<div class="tags">' + (l.tags || []).map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') + '<span class="tag">⏱ 약 ' + lessonMinutes(l) + '분</span></div>' +
            '<div class="go"><span class="main">📖 수업 열기</span><a href="lesson.html?n=' + l.n + '&mode=present">▶ 수업 모드</a></div></article>';
        }).join('') + '</div>';
      wrap.appendChild(sec);
    });
    root.appendChild(wrap);
    root.appendChild(el('footer', 'footer', COURSE.footer || '')); toTop();
  }

  /* 첫 화면: 과제·준비물 모아보기 + 웹사이트 준비 체크리스트 (체크 표시는 이 기기에만 저장) */
  function todoSection() {
    var sec = el('section', 'todo'), nx = nextClass(), hw = LESSONS.filter(function (l) { return l.homework; });
    function due(l) { var i = LESSONS.indexOf(l), n = LESSONS[i + 1]; return n ? dateOf(n.n) : ''; }
    var now = nx && hw.find(function (l) { var n = LESSONS[LESSONS.indexOf(l) + 1]; return n && n.n === nx[3]; });
    function row(key, id, on, head, body, link) {
      return '<li class="' + (on ? 'done' : '') + '"><label><input type="checkbox" data-k="' + key + '" data-id="' + id + '"' + (on ? ' checked' : '') + '><span>' + head + body + '</span></label>' + link + '</li>';
    }
    var a = store.get('ai-hw', {}), c = store.get('ai-ready', {}), ready = COURSE.checklist || [];
    sec.innerHTML = '<details><summary>📌 과제·준비물 모아보기 <span class="cnt" data-c="ai-hw"></span>' + (now ? '<span class="nx-link">다음 수업(' + nx[1] + ')까지: ' + now.n + '회차 과제</span>' : '') + '</summary><ul class="todo-list">' +
      hw.map(function (l) {
        return row('ai-hw', l.n, a[l.n], '<b class="th">' + l.n + '회차 과제' + (due(l) ? ' <small>' + due(l) + ' 수업까지</small>' : '') + (l === now ? ' <em>지금 할 일</em>' : '') + '</b>', '<span class="tb">' + l.homework + '</span>',
          '<a href="lesson.html?n=' + l.n + '" aria-label="' + l.n + '회차 수업 열기">수업 보기</a>');
      }).join('') + '</ul></details>' +
      '<details><summary>🎒 내 웹사이트 준비 체크리스트 <span class="cnt" data-c="ai-ready"></span></summary>' +
      '<div class="todo-top"><a class="btn sm" href="' + COURSE.example + '" target="_blank" rel="noopener">🌐 선생님이 만든 사이트 보기</a><a class="btn ghost sm" href="starter/index.html" download="index.html">📥 시작 파일 내려받기</a></div>' +
      '<ul class="todo-list">' + ready.map(function (r) {
        return row('ai-ready', r.id, c[r.id], '<b class="th">' + r.t + (r.opt ? ' <em class="sel">선택</em>' : '') + '</b>', '<span class="tb">' + r.d + '</span>', '<a href="lesson.html?n=' + r.n + '#s' + r.s + '" aria-label="' + r.n + '-' + r.s + ' 슬라이드 열기">' + r.n + '-' + r.s + ' 보기</a>');
      }).join('') + '</ul></details><p class="todo-note">체크 표시는 지금 쓰는 기기에만 저장돼요. 학생마다 자기 노트북이나 휴대폰에서 쓰세요.</p>';
    function count() {
      qsa('.cnt', sec).forEach(function (x) { var b = qsa('input[data-k="' + x.dataset.c + '"]', sec); x.textContent = b.filter(function (i) { return i.checked; }).length + ' / ' + b.length; });
    }
    sec.addEventListener('change', function (e) {
      var i = e.target, m = store.get(i.dataset.k, {});
      if (i.checked) m[i.dataset.id] = 1; else delete m[i.dataset.id];
      store.set(i.dataset.k, m); i.closest('li').classList.toggle('done', i.checked); count();
    });
    count();
    return sec;
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (document.body.dataset.page === 'index') renderIndex(); else renderLesson();
  });
})();
