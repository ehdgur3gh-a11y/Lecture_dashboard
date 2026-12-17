/* 파트 Ⅳ 응용 — 20~27회차 */
(function () {
  var EX_BASIC =
    '<!doctype html>\n<html lang="ko">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>나의 첫 웹페이지</title>\n</head>\n<body>\n' +
    '  <h1>안녕하세요! 👋</h1>\n  <p>저는 <b>AI 수업</b>을 듣고 있어요.</p>\n  <ul>\n    <li>좋아하는 것: 딸기</li>\n    <li>관심 분야: 스마트팜</li>\n  </ul>\n' +
    '  <a href="https://github.com">깃허브 가기</a>\n</body>\n</html>';
  var EX_CARD =
    '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<style>\n  body { font-family: sans-serif; background: #eef4ff; display: grid; place-items: center; min-height: 90vh; margin: 0; }\n' +
    '  .card { background: white; padding: 24px 28px; border-radius: 16px; box-shadow: 0 8px 24px #0002; text-align: center; }\n' +
    '  .card h1 { margin: 8px 0 4px; color: #2b59e8; }\n  .emoji { font-size: 56px; }\n</style>\n</head>\n<body>\n  <div class="card">\n' +
    '    <div class="emoji">🧑‍🌾</div>\n    <h1>홍길동</h1>\n    <p>스마트팜을 공부하는 학생</p>\n    <p>💬 한 줄 소개를 여기에</p>\n  </div>\n</body>\n</html>';
  var EX_FARM =
    '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<style>\n  body { font-family: sans-serif; margin: 0; }\n' +
    '  header { background: #2e8b3d; color: white; padding: 20px; text-align: center; }\n  section { padding: 16px 20px; }\n' +
    '  button { background: #ef6c24; color: white; border: 0; padding: 10px 18px; border-radius: 8px; font-size: 16px; }\n</style>\n</head>\n<body>\n' +
    '  <header><h1>🍅 햇살농장</h1><p>매일 아침 수확하는 신선한 토마토</p></header>\n  <section>\n    <h2>우리 농장 자랑</h2>\n    <p>스마트팜 센서로 온도와 습도를 관리해요.</p>\n' +
    '    <button onclick="this.textContent=\'주문 완료! 감사합니다\'">주문하기</button>\n  </section>\n</body>\n</html>';
  window.__EX = { '기본 구조': EX_BASIC, '자기소개 카드': EX_CARD, '농장 홍보': EX_FARM };

  /* CSS 미니 실습용 예시 */
  var CSS_TEXT =
    '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<style>\n  /* 선택자 { 속성: 값; } */\n' +
    '  body { font-family: sans-serif; padding: 20px; }\n  h1 { color: #2e8b3d; font-size: 40px; }\n  p { color: #555; font-size: 18px; }\n' +
    '  .point { background: #fff3b0; font-weight: bold; }\n</style>\n</head>\n<body>\n' +
    '  <h1>🍓 딸기 하우스</h1>\n  <p>오늘 하우스 온도는 <span class="point">24℃</span>예요.</p>\n  <p>위쪽 CSS의 색 코드와 숫자를 바꿔 보세요!</p>\n</body>\n</html>';
  var CSS_BOX =
    '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<style>\n  body { font-family: sans-serif; background: #f3f7ee; padding: 24px; }\n' +
    '  .box {\n    background: white;\n    padding: 20px;              /* 안쪽 여백 */\n    border: 3px solid #2e8b3d;  /* 테두리 */\n' +
    '    border-radius: 12px;        /* 둥근 모서리 */\n    box-shadow: 0 6px 16px #0002;\n  }\n</style>\n</head>\n<body>\n' +
    '  <div class="box">\n    <h2>🌱 오늘의 생육 일지</h2>\n    <p>토마토 두 번째 꽃송이가 피었어요.</p>\n  </div>\n</body>\n</html>';
  var CSS_FLEX =
    '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<style>\n  body { font-family: sans-serif; padding: 20px; }\n' +
    '  .row { display: flex; gap: 12px; flex-wrap: wrap; }  /* 나란히 놓기 */\n' +
    '  .card { flex: 1; min-width: 80px; background: #eef4ff; padding: 14px; border-radius: 12px; text-align: center; }\n' +
    '  .card b { display: block; font-size: 28px; color: #2b59e8; }\n</style>\n</head>\n<body>\n  <h2>📡 하우스 센서</h2>\n  <div class="row">\n' +
    '    <div class="card">🌡️ 온도<b>24℃</b></div>\n    <div class="card">💧 습도<b>65%</b></div>\n    <div class="card">🪴 토양 수분<b>55%</b></div>\n  </div>\n</body>\n</html>';
  window.__EX_CSS = { '글자 색·크기': CSS_TEXT, '상자 꾸미기': CSS_BOX, '나란히 배치': CSS_FLEX };

  /* 발표(26·27회차) 공통 평가표 */
  window.__RUBRIC_WEB = [
    { t: '문제 정의·근거', d: '대상 사용자와 문제가 명확하고, 문제의 중요성을 출처 있는 자료(통계·사례)로 뒷받침했는가?' },
    { t: 'AI 활용·사용 공개', d: '도구 선택의 이유가 타당하고, 사용한 AI·대표 프롬프트·사람이 수정한 부분과 자료 출처·라이선스를 밝혔는가?' },
    { t: 'AI 결과의 검증', d: 'AI 출력의 오류·환각·편향을 어떻게 확인했는지(공식 자료 대조, 수정 전후 비교) 근거와 함께 제시했는가?' },
    { t: '웹사이트 완성도', d: 'URL이 열리고 구역 구조가 명확하며, 반응형(휴대폰 폭)과 접근성(alt·색 대비)이 갖춰졌는가?' },
    { t: '한계 인식·전달력', d: '데이터·AI·본인 작업의 한계를 구체적으로 밝히고, 시간 안에 논리적 순서로 시연했는가?' }
  ];
})();

window.LESSONS.push(
/* ===================== 20회차 ===================== */
{
  n: 20, part: 'Ⅳ', title: 'HTML·CSS와 AI 코딩',
  subtitle: '클라이언트–서버 구조, HTML·CSS·JS의 역할 분리, AI 생성 코드의 비판적 검토',
  tags: ['💻 실습', '🤖 AI 코딩', '🌐 프로젝트'],
  hook: '주소창에 URL을 입력한 뒤 화면이 그려지기까지, 브라우저와 서버 사이에서는 무슨 일이 일어날까?',
  goals: [
    'HTTP 요청·응답으로 웹페이지가 전달되는 클라이언트–서버 구조를 설명할 수 있다.',
    'HTML(구조)·CSS(표현)·JavaScript(동작)의 역할 분리를 이해하고, AI가 만든 코드에서 글자·색·이미지 경로를 찾아 바꿀 수 있다.',
    'AI가 만든 페이지를 요구 사항 대조·휴대폰 확인·구역별 설명 요청·개인정보 확인으로 검토하고, 대화로 수정할 수 있다.',
    '내 웹사이트의 첫 화면 시안을 AI와 함께 만든다.'
  ],
  slides: [
    {
      kicker: 'CONCEPT', title: '웹의 구조: 요청·응답과 3가지 언어', min: 4,
      html:
        '<div class="flow">' +
        '<div class="box">💻 브라우저<small>클라이언트(client)</small></div><span class="arr">→</span>' +
        '<div class="box">HTTP 요청<small>“index.html을 보내 주세요”</small></div><span class="arr">→</span>' +
        '<div class="box">🖥️ 웹 서버<small>파일을 보관·전송</small></div><span class="arr">→</span>' +
        '<div class="box">HTTP 응답<small>200 OK + 파일</small></div><span class="arr">→</span>' +
        '<div class="box">렌더링<small>파일 해석 → 화면 표시</small></div></div>' +
        '<div class="cards c3">' +
        '<div class="card accent"><span class="ic">🦴</span><h4>HTML</h4><p>문서의 <b>구조와 의미</b>(structure): 내용마다 “제목·문단·이미지·링크” 같은 태그(이름표)를 붙여요.</p></div>' +
        '<div class="card accent"><span class="ic">👕</span><h4>CSS</h4><p><b>표현</b>(presentation) 규칙: “어떤 대상을 { 어떤 모양으로 }”. 예: <code>h1 { color: green; }</code></p></div>' +
        '<div class="card accent"><span class="ic">🏃</span><h4>JavaScript</h4><p><b>동작</b>(behavior): 버튼 클릭 같은 사용자 행동에 반응해 내용을 바꾸거나 계산해요.</p></div></div>' +
        '<table class="simple"><tr><th>태그</th><th>의미</th><th>예시</th></tr>' +
        '<tr><td><code>&lt;h1&gt;</code></td><td>최상위 제목</td><td><code>&lt;h1&gt;햇살농장&lt;/h1&gt;</code></td></tr>' +
        '<tr><td><code>&lt;p&gt;</code></td><td>문단</td><td><code>&lt;p&gt;안녕하세요&lt;/p&gt;</code></td></tr>' +
        '<tr><td><code>&lt;img&gt;</code></td><td>이미지 + 대체 텍스트</td><td><code>&lt;img src="tomato.jpg" alt="익은 토마토"&gt;</code></td></tr>' +
        '<tr><td><code>&lt;a&gt;</code></td><td>하이퍼링크</td><td><code>&lt;a href="주소"&gt;가기&lt;/a&gt;</code></td></tr></table>' +
        '<p class="small muted">여는 태그와 닫는 태그가 짝을 이뤄 요소(element)를 만들어요. 응답 상태 코드 예: 200 OK(성공), 404 Not Found(경로에 파일 없음).</p>',
      layout: 'stack'
    },
    {
      kicker: 'HANDS-ON', title: '직접 고쳐 보는 HTML', min: 10,
      html: '<p class="small" style="margin:0">코드를 처음부터 쓰는 것이 목표가 아니라, AI가 만든 코드에서 <b>바꿀 곳을 찾아 고치는 것</b>이 목표예요. 예시를 고른 뒤 고치고 [▶ 실행](Ctrl+Enter)으로 확인하세요. ① <code>&lt;h1&gt;</code>·<code>&lt;li&gt;</code> 이름표 사이의 글자를 내 주제로 바꾸기 ② 링크의 주소(<code>href="…"</code>)를 다른 주소로 바꾸기 ③ 코드를 AI에게 붙여 넣고 “각 줄이 화면의 어느 부분인지 설명해 줘”라고 물은 뒤, 설명이 미리보기와 일치하는지 대조하기.</p>',
      layout: 'stack',
      widget: { type: 'editor', examples: window.__EX }
    },
    {
      kicker: 'CSS MINI', title: 'CSS 읽고 조정하기: 색·크기·배치', min: 9,
      html: '<p class="small" style="margin:0">CSS는 <code>대상 { 속성: 값; }</code> 형식의 <b>스타일 규칙 목록</b>이에요. 값만 찾아 바꾸면 돼요. ① <code>h1</code> 규칙의 <code>color</code> 값을 바꾸기(<code>green</code> 같은 이름이나 <code>#2e8b3d</code> 같은 색 코드) ② <code>font-size</code> 숫자를 바꿔 크기 조정 ③ <code>.row</code> 규칙에 <code>flex-direction: column;</code> 한 줄을 넣어 카드를 세로로 쌓기 — 좁은 휴대폰 화면에 맞추는 반응형(responsive) 배치의 원리 ④ 본문 색 <code>#555</code>를 <code>#bbb</code>로 바꿔 읽기 쉬운지 비교 — 웹 접근성 지침(WCAG)은 일반 글자에 4.5:1 이상의 명도 대비를 권장해요.</p>',
      layout: 'stack',
      widget: { type: 'editor', examples: window.__EX_CSS }
    },
    {
      kicker: 'AI CODING', title: 'AI에게 웹페이지 만들어 달라고 하기', min: 10,
      html:
        '<p class="lead">자연어 <span class="hl">명세(specification)</span>를 주면 생성형 AI가 HTML·CSS·JS를 생성해요. 목적·구성·제약 조건이 구체적일수록 결과가 예측 가능해져요.</p>' +
        '<ol><li>프롬프트를 복사해 AI(ChatGPT·Claude·Gemini 등)에 붙여 넣기</li><li>받은 코드를 편집기(20-3)에 붙여 넣어 실행 확인</li><li>문제를 구체적으로 지적하며 <b>대화로 수정</b> (예: “375px 폭에서 제목이 잘려. 글자 크기를 줄여 줘”)</li><li>메모장에 붙여 넣고 <code>index.html</code>로 저장 (파일 형식 <b>모든 파일</b>, 인코딩 <b>UTF-8</b>)</li></ol>',
      widget: {
        type: 'prompt', title: '🧩 웹페이지 요청 만들기',
        template: '{kind} 웹페이지를 HTML 파일 하나로 만들어 줘. {content} 디자인은 {style}. {cond}',
        fields: [
          { key: 'kind', label: '종류', options: ['나를 소개하는', '우리 농장을 홍보하는', '내 프로젝트를 소개하는'] },
          { key: 'content', label: '내용', options: ['이름, 관심 분야, 좋아하는 것을 넣어 줘.', '대표 상품 3개와 주문 버튼을 넣어 줘.', '문제, AI로 해결한 방법, 결과(AI 결과물을 넣을 자리 포함), 만든 사람 소개 순서로 구성해 줘.'] },
          { key: 'style', label: '디자인', options: ['밝고 깔끔하게', '자연 느낌의 초록색 위주로', '카드형 레이아웃으로, 글자와 배경의 명도 대비가 충분하게'] },
          { key: 'cond', label: '조건', options: ['CSS와 JavaScript도 같은 파일 안에 넣고, 휴대폰 화면 폭에서도 깨지지 않게 해 줘(viewport 설정 포함).', '구역을 header·section·footer로 나누고, 이미지에는 설명(alt)을 넣고, 구역마다 한글 주석을 달아 줘.'] }
        ]
      }
    },
    {
      kicker: 'CODE REVIEW', title: 'AI가 만든 페이지, 검토하고 쓰기', min: 7,
      html:
        '<p class="lead">AI가 만든 페이지는 그럴듯해 보여도 빠진 내용·오류·불필요한 코드를 포함할 수 있어요. 코드를 쓸 줄 몰라도 할 수 있는 <span class="hl">4가지 검토</span>로 배포 여부를 판단해요.</p>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">📋</span><h4>요구 사항 대조</h4><p>내가 요청한 구역·내용이 화면에 모두 있는지 체크리스트로 확인해요.</p></div>' +
        '<div class="card"><span class="ic">📱</span><h4>휴대폰에서 확인</h4><p>좁은 화면에서 글자가 잘리거나 겹치지 않는지 직접 열어 봐요.</p></div>' +
        '<div class="card"><span class="ic">❓</span><h4>구역별 설명 요청</h4><p>“각 부분이 화면의 어디를 만드는지 설명해 줘”라고 묻고, 설명할 수 없는 부분은 쓰지 않아요.</p></div>' +
        '<div class="card"><span class="ic">🔐</span><h4>개인정보·외부 주소</h4><p>전화번호 같은 개인정보, 용도를 모르는 외부 주소가 들어 있지 않은지 찾아요.</p></div></div>',
      widget: {
        type: 'sort', q: '검토 결과, 이 상태로 배포해도 될까요?',
        bins: ['✅ 배포 가능', '🛠️ 고친 뒤 배포'],
        items: [
          { text: '요청한 “문제 · 해결 · 만든 사람” 구역 중 “만든 사람”이 빠져 있다', bin: 1, why: '요구 사항 대조에서 누락이 발견됐어요. AI에게 빠진 구역을 추가해 달라고 요청해요.' },
          { text: '휴대폰에서 열면 제목이 화면 밖으로 잘린다', bin: 1, why: '방문자 상당수는 휴대폰으로 봐요. 증상과 화면 폭을 구체적으로 알려 수정을 요청해요.' },
          { text: 'AI가 예시로 넣은 전화번호 자리에 내 실제 번호를 채워 넣었다', bin: 1, why: '공개 사이트는 누구나 볼 수 있고, 커밋 이력에도 남아요. 연락처는 넣지 않아요.' },
          { text: '각 구역에 대한 AI의 설명이 미리보기 화면과 일치했다', bin: 0, why: '구조를 이해한 상태라 이후 수정도 직접 요청할 수 있어요.' },
          { text: '처음 보는 외부 주소를 불러오는 줄이 있고, AI도 용도를 명확히 설명하지 못한다', bin: 1, why: '용도를 설명할 수 없는 외부 코드는 방문자 정보를 수집할 수도 있어요. 삭제를 요청해요.' },
          { text: '색과 글꼴이 내 취향과 조금 다르지만 요구 사항은 모두 충족한다', bin: 0, why: '취향 문제는 배포 후에도 개선할 수 있어요. 기능·내용·안전 문제와 구분해요.' }
        ]
      }
    },
    {
      kicker: '🌐 PROJECT', title: '내 첫 화면 시안 만들기', min: 10,
      html:
        '<p class="lead">내 웹사이트의 <span class="hl">첫 화면</span>을 AI와 함께 만들어요. 시안 2개를 만들어 짝과 비교하고, 선택 근거를 한 문장으로 적어요.</p>' +
        '<ol><li>프롬프트의 [내 주제]를 바꿔 AI에게 요청</li><li>받은 코드를 편집기(20-3)에서 실행·검토</li><li>문제 위치와 원하는 결과를 구체적으로 지적하며 <b>2회 이상</b> 수정</li><li>짝의 검토 의견을 반영해 시안 1개를 <code>index.html</code>로 저장</li></ol>' +
        '<div class="callout">고른 시안은 다음 시간에 <b>GitHub Pages로 배포</b>하는 연습 파일이 돼요. 반드시 저장해 두세요.</div>',
      widget: {
        type: 'prompt', title: '🧩 첫 화면 요청 만들기',
        template: '나는 “[내 주제]”를 주제로 웹사이트를 만들고 있어. 사이트 맨 위 첫 화면 구역을 HTML 파일 하나로 만들어 줘. {content} 디자인은 {style}. {cond}',
        fields: [
          { key: 'content', label: '내용', options: ['프로젝트 이름, 한 줄 소개, 대표 이미지를 넣을 자리를 만들어 줘.', '프로젝트 이름, 해결하려는 문제 한 문장, “더 알아보기” 버튼을 넣어 줘.'] },
          { key: 'style', label: '디자인', options: ['자연 느낌의 초록색 위주로', '밝고 깔끔하게', '큰 배경 그림이 돋보이되 글자 대비는 충분하게'] },
          { key: 'cond', label: '조건', options: ['CSS도 같은 파일에 넣고 viewport 메타 태그로 휴대폰 폭에서도 깨지지 않게 해 줘.', '이미지에 alt를 넣고, 고치기 쉽게 코드에 한글 주석을 달아 줘.'] }
        ]
      }
    },
    {
      kicker: 'CHECK', title: '개념 확인: 무엇을 고쳐야 할까?', min: 4,
      html:
        '<div class="big-q">증상을 보고 원인을 추론한 뒤,<br>AI에게 무엇을 요청할지 정하세요.</div>' +
        '<p class="small muted">요청 = <b>증상 + 기기·화면 폭 + 원하는 결과</b>. 고친 뒤 같은 조건에서 재확인해요.</p>',
      widget: [
        {
          type: 'quiz', left: true,
          q: '휴대폰에서 열면 페이지 <b>전체</b>가 PC 화면을 그대로 축소한 것처럼 글자가 아주 작게 보여요. 가장 알맞은 수정 요청은?',
          options: ['“휴대폰 화면 폭에 맞게 viewport 설정을 넣어 줘”', '“제목 글자만 크게 해 줘”', '“사진을 모두 지워 줘”'],
          answer: 0,
          explain: 'viewport 설정이 없으면 휴대폰은 PC 폭(약 980px)으로 그린 뒤 축소해요. 페이지 전체 축척 문제라 글자 하나를 키워서는 해결되지 않아요.',
          hint: '문제는 특정 글자 하나가 아니라 페이지 전체의 축척이에요.'
        },
        {
          type: 'quiz',
          q: 'AI가 만든 코드에 처음 보는 외부 주소(<code>unknown.example/track.js</code>)를 불러오는 줄이 있어요. 적절한 대응은?',
          options: ['화면이 잘 보이니 그대로 둔다', 'AI에게 용도를 묻고, 설명이 불분명하면 삭제를 요청한다', '화면에서 보이지 않게 숨겨 달라고 한다'],
          answer: 1,
          explain: '외부 코드는 방문자의 브라우저에서 실행되어 정보를 수집하거나 내용을 바꿀 수 있어요. 용도를 설명할 수 없으면 배포하지 않아요.',
          hint: '그 코드는 화면에 보이지 않아도 방문자의 브라우저에서 실행돼요.'
        }
      ]
    }
  ],
  summary: [
    'URL 입력 → <b>HTTP 요청</b> → 서버 <b>응답(HTML·CSS·JS)</b> → 브라우저 렌더링',
    '<b>역할 분리</b>: HTML = 구조(태그 = 내용의 이름표), CSS = 표현(<b>대상 { 속성: 값; }</b> 규칙), JS = 동작',
    'AI가 만든 페이지는 <b>요구 사항 대조 · 휴대폰 확인 · 구역별 설명 요청 · 개인정보·외부 주소 확인</b>으로 검토',
    '내 첫 화면 시안을 <b>index.html</b>로 저장해 두기'
  ],
  exit: 'AI가 만든 페이지를 배포하기 전 검토할 항목 2가지와, 각각을 어떻게 확인할지 쓰세요.',
  homework: '① 오늘 고른 내 첫 화면 시안(<b>index.html</b>)을 저장해 오세요. ② 내 <b>GitHub(github.com) 계정</b>으로 로그인할 수 있게 준비해 오세요(아이디가 사이트 주소에 들어가므로 실명·학번은 피하는 것을 권장해요). 다음 시간에 사이트를 배포해요.'
},

/* ===================== 21회차 ===================== */
{
  n: 21, part: 'Ⅳ', title: 'GitHub Pages로 내 웹사이트 배포',
  subtitle: 'Git 저장소·커밋의 개념과 정적 호스팅(GitHub Pages)으로 개인 웹사이트 공개하기',
  tags: ['🌐 배포', '🌐 프로젝트', '💻 실습'],
  hook: '내 PC에 있는 index.html을 다른 사람이 URL로 열 수 있으려면 무엇이 필요할까?',
  goals: [
    'Git의 저장소(repository)·커밋(commit)·이력(history) 개념을 설명할 수 있다.',
    '정적 호스팅(static hosting)의 원리와 제약을 이해하고 GitHub Pages로 사이트를 배포할 수 있다.',
    '내 웹사이트의 구역 구성을 설계하고 초안을 공개 URL로 배포한다.',
    '배포 오류를 증상(HTTP 상태 코드·화면)으로부터 원인을 추론해 해결할 수 있다.'
  ],
  slides: [
    {
      kicker: 'REVIEW', title: '지난 시간 복습', min: 4,
      html:
        '<p class="lead">지난 시간에는 <b>HTTP 요청·응답</b>, HTML(구조)·CSS(표현)·JS(동작)의 역할 분리, AI가 만든 페이지의 검토 방법을 다루고 첫 화면 시안을 만들었어요.</p>' +
        '<div class="panel"><h3>🧭 오늘 할 일</h3><ol><li>시안으로 <b>배포 연습</b> (Git 개념 포함)</li><li>내 사이트 <b>설계</b></li><li>초안을 만들어 <b>공개 URL</b>로 배포</li></ol></div>',
      widget: {
        type: 'ox',
        items: [
          { q: '<code>&lt;img&gt;</code>의 <code>alt</code> 속성은 이미지가 정상적으로 보이면 필요 없다.', a: 'X', e: '스크린 리더 사용자는 alt를 들어요. 이미지 로드에 실패해도 대체 텍스트가 표시돼요.' },
          { q: '브라우저가 요청한 파일이 서버에 없으면, 서버는 상태 코드 404로 응답한다.', a: 'O', e: '200은 성공, 404는 “요청한 경로에 파일 없음”이에요. 배포 오류를 진단하는 단서가 돼요.' },
          { q: '화면 폭 설정(viewport)만 넣으면 모든 화면에서 배치가 자동으로 알맞게 바뀐다.', a: 'X', e: 'viewport는 기기 폭을 기준으로 삼게 할 뿐이에요. 좁은 화면에서 카드를 세로로 쌓는 것 같은 배치 변경은 CSS 규칙이 맡아요.' },
          { q: 'AI가 만든 페이지가 PC 미리보기에서 정상으로 보이면 검토는 끝난 것이다.', a: 'X', e: '휴대폰 화면, 빠진 요구 사항, 개인정보·외부 주소처럼 PC 미리보기만으로는 드러나지 않는 문제를 따로 확인해요.' }
        ]
      }
    },
    {
      kicker: 'DEPLOY', title: 'GitHub Pages로 무료 배포하기', min: 15,
      html:
        '<p class="lead"><b>Git</b>은 파일의 변경 이력을 관리하는 버전 관리 시스템(version control system), <b>GitHub</b>는 Git 저장소를 호스팅하는 서비스예요. <b>GitHub Pages</b>는 저장소의 파일을 그대로 응답하는 <span class="hl">정적 호스팅(static hosting)</span>이에요.</p>' +
        '<div class="panel"><h3>📚 핵심 용어</h3><ul class="small" style="margin:0"><li><b>저장소(repository)</b>: 프로젝트 파일과 전체 변경 이력을 담는 공간</li><li><b>커밋(commit)</b>: 특정 시점의 파일 상태를 메시지와 함께 기록한 스냅샷. 커밋이 쌓여 <b>이력(history)</b>이 되고, 이전 상태와 비교·복원할 수 있어요.</li><li><b>정적 호스팅</b>: 서버가 요청받은 파일을 가공 없이 전송(서버 측 코드·DB 없음)</li></ul></div>' +
        '<div class="callout warn">주소 형식 <code>https://아이디.github.io/저장소이름/</code> · 첫 화면 파일은 <b>index.html</b> · 반영까지 1~2분</div>',
      widget: {
        type: 'steps',
        steps: [
          { icon: '👤', title: '로그인', body: 'github.com에 로그인해요. (계정이 없으면 지금 가입 — 아이디가 URL에 들어가므로 실명·학번은 피하는 것을 권장)' },
          { icon: '📦', title: '저장소 만들기', body: '오른쪽 위 <b>+ → New repository</b> → 이름 입력(예: my-page) → <b>Public</b> 선택 → Create repository' },
          { icon: '⬆️', title: '파일 올리고 커밋', body: '빈 저장소 화면의 <b>uploading an existing file</b> 링크(또는 <b>Add file → Upload files</b>) → <b>index.html</b> 끌어다 놓기 → 커밋 메시지를 “첫 화면 시안 추가”처럼 변경 내용이 드러나게 쓰고 <b>Commit changes</b>' },
          { icon: '⚙️', title: 'Pages 켜기', body: '<b>Settings → Pages</b> → Source: Deploy from a branch → Branch: <b>main</b>, 폴더: <b>/(root)</b> → Save' },
          { icon: '🎉', title: '접속·이력 확인', body: '1~2분 뒤 Pages 화면에 표시되는 주소로 접속해요. 저장소의 <b>Commits</b> 목록에서 방금 만든 커밋 이력도 확인해요.' }
        ]
      }
    },
    {
      kicker: 'CHECK', title: '확인 문제', min: 3,
      html:
        '<div class="cards" style="grid-template-columns:1fr">' +
        '<div class="card"><span class="ic">🔁</span><h4>수정하고 싶을 때</h4><p>파일을 다시 올리거나(같은 이름이면 덮어쓰기) ✏️ 아이콘으로 고친 뒤 Commit하면 새 커밋이 이력에 추가되고 사이트에도 반영돼요.</p></div>' +
        '<div class="card"><span class="ic">🔒</span><h4>주의</h4><p>Public 저장소는 <b>누구나 볼 수 있어요</b>. 한 번 커밋한 개인정보는 파일을 지워도 <b>이전 커밋 이력에 남으므로</b> 처음부터 올리지 않아요.</p></div></div>',
      widget: [
        {
          type: 'quiz',
          q: 'GitHub Pages(정적 호스팅)만으로는 구현할 수 <b>없는</b> 기능은?',
          options: ['버튼을 누르면 사진이 바뀌는 갤러리', '방문자가 남긴 의견을 서버에 저장해 모두에게 보여 주는 게시판', '휴대폰 화면 폭에 따라 바뀌는 배치', '다른 사이트로 연결되는 링크'],
          answer: 1,
          explain: '정적 호스팅은 파일을 그대로 보내 줄 뿐, 서버에서 프로그램을 실행하거나 데이터베이스(DB)에 저장하지 않아요. 갤러리·배치 변경은 받은 파일(JS·CSS)이 방문자의 브라우저에서 처리하므로 가능해요. 게시판이 필요하면 외부 서비스(설문 폼 등)를 연결해야 해요.',
          hint: '그 기능이 처리되는 곳이 서버인지, 방문자의 브라우저인지 생각해 보세요.'
        }
      ]
    },
    {
      kicker: 'PROJECT DESIGN', title: '내 웹사이트 구성 설계', min: 5,
      html:
        '<p class="lead">내 사이트는 <b>한 페이지</b>면 충분해요. 위에서 아래로 읽히도록 <span class="hl">5개 구역</span>을 정해요. AI에게 구역별로 나눠(header·section·footer) 만들어 달라고 하면, 나중에 고칠 곳을 찾기 쉬워요.</p>' +
        '<div class="flow">' +
        '<div class="box">🏠 첫 화면<small>프로젝트 이름·한 줄 소개</small></div><span class="arr">→</span>' +
        '<div class="box">❓ 문제<small>무엇이, 왜 불편한가</small></div><span class="arr">→</span>' +
        '<div class="box" style="background:var(--pc-soft)">🤖 AI로 해결<small>AI 결과물 ★ 1개 이상</small></div><span class="arr">→</span>' +
        '<div class="box">⚠️ 한계·배운 점<small>AI가 틀린 점, 고민한 점</small></div><span class="arr">→</span>' +
        '<div class="box">👤 만든 사람<small>이름(별명)·한 줄 소개</small></div></div>' +
        '<div class="callout">AI 결과물 옆에는 <b>어떤 AI로, 어떤 프롬프트로</b> 만들었는지 한두 줄 함께 적어요. 발표 때 그대로 설명 자료가 돼요.</div>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 4, hint: '눌러서 넣는 방법 보기 👆',
        items: [
          { icon: '📊', front: '데이터 분석 차트', back: '12~13회차처럼 AI에게 그래프를 받아 <b>그림 파일</b>로 저장해 넣고, 그래프에서 알 수 있는 점을 1~2줄로 적어요.' },
          { icon: '🎨', front: 'AI 이미지', back: '첫 화면 대표 그림·로고로 좋아요. 이미지 파일을 저장소에 함께 올리고 <code>&lt;img&gt;</code>로 넣어요.' },
          { icon: '🎬', front: 'AI 영상', back: '브라우저로 올리는 파일은 <b>25MB 이하</b>여야 해요. 짧게 줄이거나 영상 사이트 링크로 연결해요.' },
          { icon: '🤖', front: '챗봇·자동화', back: '자동화 시나리오를 <b>①→②→③ 흐름</b>으로 그리고, 실제 대화·실행 화면을 캡처해 넣어요.' }
        ]
      }
    },
    {
      kicker: 'MY BUILD', title: '내 웹사이트 만들고 배포하기', min: 18,
      html:
        '<p class="lead">이제 각자 <span class="hl">프로젝트 사이트</span>를 만들어요. 앞에서 연습한 순서를 그대로 반복하면 돼요.</p>' +
        '<div class="panel"><h3>✅ 오늘 수업 안에 끝낼 것</h3><ul><li>5개 구역이 보이는 <b>index.html</b> 초안 (내용은 아직 빈칸이어도 OK)</li><li>GitHub Pages <b>공개 주소</b>가 내 휴대폰·짝 휴대폰에서 열림</li><li>주소를 수업 게시판에 공유</li></ul></div>' +
        '<div class="callout warn">이미지 파일 이름은 <b>영어·숫자</b>로, 코드 속 이름과 <b>대소문자까지 똑같이</b> 맞춰요. GitHub Pages는 대소문자를 구분하므로, 다르면 그림이 표시되지 않아요.</div>',
      widget: {
        type: 'steps', intro: '각자 내 계정으로 진행해요. 막히면 옆 사람과 화면을 같이 보며 서로 도와요.',
        steps: [
          { icon: '📦', title: '내 저장소 만들기', body: '내 계정에서 <b>New repository</b> → 이름 예: <code>smartfarm-site</code> → <b>Public</b> → Create' },
          { icon: '🧩', title: 'AI로 초안 만들기', body: '지난 시간 고른 <b>첫 화면 시안</b>을 AI에게 붙여 넣고, “이 아래에 <b>문제·AI로 해결·한계·만든 사람</b> 구역을 이어서 만들어 줘”라고 요청해요. 올리기 전에 편집기(20-3)에서 먼저 확인해요.' },
          { icon: '⬆️', title: '올리고 Pages 켜기', body: 'index.html과 이미지 파일을 함께 업로드 → 의미 있는 커밋 메시지로 Commit → <b>Settings → Pages</b> → main, /(root) → Save' },
          { icon: '📱', title: '휴대폰 폭 확인', body: '1~2분 뒤 공개 주소를 휴대폰으로 열거나, PC 브라우저 개발자 도구(F12)의 기기 모드로 375px 폭을 확인해요. 깨진 곳은 위치와 증상을 구체적으로 적어 AI에게 수정을 요청해요.' },
          { icon: '🔄', title: '짝과 주소 교환', body: '짝과 주소를 바꿔 <b>서로의 휴대폰</b>으로 열어 봐요. 내 PC가 아닌 다른 기기에서 열려야 배포가 확인된 거예요.' }
        ]
      }
    },
    {
      kicker: 'TROUBLESHOOT', title: '배포 오류 클리닉: 이럴 땐 이렇게', min: 5,
      html:
        '<p class="lead">오류는 <span class="hl">증상 → 가설 → 확인</span> 순서로 좁혀 가요. 404 같은 HTTP 상태 코드는 원인의 위치를 알려 주는 단서예요.</p>' +
        '<div class="callout">해결되지 않으면 AI에게 <b>화면 캡처 + 증상 + 코드 + 이미 확인한 것</b>을 함께 주고, 가능한 원인을 가능성 순으로 물어봐요.</div>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 3, hint: '눌러서 해결 방법 보기 👆',
        items: [
          { icon: '😵', front: '404 페이지가 떠요', back: '404 = 요청한 경로에 파일이 없음. 파일 이름이 정확히 소문자 <b>index.html</b>인지(<code>Index.html</code>·<code>index.html.txt</code> 아닌지) 확인하고 1~2분 기다려요.' },
          { icon: '🖼️', front: '그림이 안 보여요', back: '이미지도 저장소에 올렸는지, 코드 속 경로와 파일 이름이 <b>대소문자·확장자</b>까지 같은지 확인해요. GitHub Pages는 대소문자를 구분해요.' },
          { icon: '🔤', front: '한글이 깨져요', back: '코드에 <code>&lt;meta charset="utf-8"&gt;</code>이 있는지, 파일을 <b>UTF-8</b>로 저장했는지 확인해요.' },
          { icon: '🔁', front: '고쳤는데 그대로예요', back: '<b>Commit</b>까지 했는지 확인하고, 브라우저가 이전 파일을 캐시했을 수 있으니 1~2분 뒤 강력 새로고침(Ctrl+F5)해요.' },
          { icon: '📱', front: '휴대폰에서 글씨가 너무 작아요', back: '화면 폭 설정(viewport)이 빠진 경우가 많아요. 코드 윗부분에 <code>viewport</code>라는 단어가 있는지 찾아보고, 없으면 AI에게 “viewport 설정을 넣어 줘”라고 요청해요.' },
          { icon: '⚙️', front: 'Pages 주소가 안 생겨요', back: '<b>Settings → Pages</b>에서 Branch가 None이면 <b>main · /(root)</b>로 바꾸고 Save해요. 저장소가 <b>Public</b>인지도 확인해요.' }
        ]
      }
    },
    {
      kicker: '🌐 SHARE', title: '주소 공유하고 첫 피드백 주고받기', min: 4,
      html:
        '<p class="lead">내 주소를 <b>수업 게시판</b>에 올리고, 짝 사이트에 첫 피드백을 남겨요.</p>' +
        '<div class="panel"><h3>💬 피드백 형식</h3><ul><li>👍 좋은 점 1개 — 어느 구역의 무엇이, 왜 좋은지</li><li>💡 개선점 1개 — 구체적 위치와 제안하는 방법</li></ul></div>',
      widget: {
        type: 'reveal', cols: 3, hint: '눌러서 피드백 예시 보기 👆',
        items: [
          { icon: '🏠', front: '첫 화면', back: '“제목만으로 다루는 문제가 드러나요. 대상 사용자가 누구인지 한 줄 추가하면 범위가 더 분명해질 것 같아요.”' },
          { icon: '❓', front: '문제', back: '“문제의 크기를 보여 주는 통계 하나와 그 출처가 있으면 주장이 설득력을 얻을 것 같아요.”' },
          { icon: '🤖', front: 'AI 결과물 자리', back: '“차트가 들어갈 자리에 어떤 데이터로, 무엇을 보여 줄지 먼저 한 문장으로 적어 두면 좋겠어요.”' }
        ]
      }
    }
  ],
  summary: [
    '<b>Git</b> = 버전 관리, <b>저장소</b> = 파일 + 이력, <b>커밋</b> = 메시지가 붙은 스냅샷',
    'GitHub Pages는 <b>정적 호스팅</b>: 파일을 그대로 전송 → 서버 측 코드·DB 기능은 없음',
    '내 사이트: <b>첫 화면 → 문제 → AI로 해결 → 한계·배운 점 → 만든 사람</b>, AI 결과물 1개 이상',
    '오류는 <b>상태 코드·증상 → 가설 → 확인</b>: 파일 이름 · 대소문자 · Commit · 캐시'
  ],
  exit: 'GitHub Pages가 “정적” 호스팅이라는 점이 내 사이트 설계에 주는 제약 한 가지와 그 대안은?',
  homework: '내 웹사이트의 빈 구역을 채워 오세요. 특히 <b>AI 결과물(차트·이미지·영상·챗봇/자동화 중 1개 이상)</b>을 넣고, 만든 AI와 프롬프트를 함께 적어요.'
},

/* ===================== 22회차 ===================== */
{
  n: 22, part: 'Ⅳ', title: '농업 AI ① 스마트팜과 저수지 예측',
  subtitle: '피드백 제어로 움직이는 스마트팜, 물수지와 예측 오차로 따져 보는 저수지 운영 결정',
  tags: ['🌱 농업', '🧪 시뮬레이션'],
  hook: '하우스 온도를 목표값 24℃ 근처로 유지하려면 센서·제어기·구동기는 어떤 구조로 연결되어야 할까?',
  goals: [
    '농업에서 AI·자동화가 필요한 구조적 이유(노동력·기후 변동·자원 효율)를 설명할 수 있다.',
    '센서 → 제어기 → 구동기 → 환경 → 센서로 이어지는 피드백 제어 루프를 설명하고, 규칙 기반 제어와 학습 기반 예측을 구분한다.',
    '저수지 물수지 식과 예측 오차(RMSE)를 이해하고, 불확실성 아래의 운영 결정을 근거와 함께 제시할 수 있다.',
    '내 웹사이트에 쓸 농업 관련 공개 데이터를 찾는다.'
  ],
  slides: [
    {
      kicker: 'WHY', title: '농업에 AI가 필요한 이유', min: 5, layout: 'stack',
      html:
        '<div class="cards c3">' +
        '<div class="card"><span class="ic">👴</span><h4>노동력 감소·고령화</h4><p>농가 인구가 줄고 고령화되어 노동 투입을 줄이는 <b>자동화</b> 수요가 커요.</p></div>' +
        '<div class="card"><span class="ic">🌡️</span><h4>기후 변동성</h4><p>폭염·집중호우·병해충 발생 양상 변화로 <b>과거 경험만으로는 예측하기 어려운</b> 상황이 늘었어요.</p></div>' +
        '<div class="card"><span class="ic">📈</span><h4>정밀농업</h4><p>정밀농업(precision agriculture): 필요한 곳에 <b>필요한 만큼만</b> 물·비료·농약을 투입해 비용과 환경 부하를 줄여요.</p></div></div>',
      widget: {
        type: 'reveal', cols: 3, showAll: false, hint: '눌러서 사례 보기 👆',
        items: [
          { icon: '🔬', front: '병해충 진단', back: '잎 이미지를 CNN 기반 <b>이미지 분류</b> 모델이 분석해 병명 후보와 확률을 제시해요. (판단 모델)' },
          { icon: '🏠', front: '스마트팜 환경 제어', back: '센서 측정값과 목표값의 차이로 <b>온도·습도·관수·광</b>을 자동 조절하는 피드백 제어예요.' },
          { icon: '💧', front: '물 관리·저수지 예측', back: '강수 예보와 수위 자료로 저수율을 예측해 <b>절수 운영·사전 방류</b> 결정을 지원해요.' },
          { icon: '🚁', front: '드론 모니터링', back: '다중분광 영상으로 NDVI 같은 식생지수를 계산해 <b>생육 이상 구역</b>을 찾고, 필요한 곳만 방제해요.' },
          { icon: '🤖', front: '수확·선별 로봇', back: '객체 탐지로 과실의 위치를 찾고, <b>크기·색 기준으로 등급</b>을 분류해요.' },
          { icon: '🐖', front: '가축 건강 관리', back: '영상·소리·활동량 센서로 가축의 <b>이상 행동·질병 징후</b>를 조기에 탐지해요.' }
        ]
      }
    },
    {
      kicker: 'HANDS-ON', title: '스마트팜 AI 제어 체험', min: 7,
      html: '<p class="small" style="margin:0">센서 값을 바꾸고 <b>🤖 AI 제어 판단</b>을 눌러 보세요. 이 시뮬레이터의 제어기는 <b>임계값(threshold) 규칙</b>으로 작동해요. ① 여름 한낮(고온다습), 겨울 새벽(저온건조), 적정 상태(24℃·토양 수분 55%·습도 65%)의 출력을 비교하세요. ② 온도를 28℃와 29℃로 바꿔 경계에서 출력이 갑자기 바뀌는 것을 확인하고, 실제 하우스에서 이 방식이 일으킬 문제(측정 잡음으로 창이 자주 여닫힘)를 생각해 보세요.</p>',
      layout: 'stack',
      widget: { type: 'farm' }
    },
    {
      kicker: 'SYSTEM', title: '피드백 제어 루프: 센서 → 제어기 → 구동기', min: 6,
      html:
        '<p class="lead">스마트팜 환경 제어는 <span class="hl">폐루프(closed-loop) 피드백 제어</span>예요. 제어기는 목표값 r과 측정값 y의 오차 <b>e = r − y</b>를 보고 구동기를 움직이고, 바뀐 환경을 센서가 다시 측정해요.</p>' +
        '<div class="flow">' +
        '<div class="box">📡 센서<small>측정값 y (온도·습도·토양 수분·일사)</small></div><span class="arr">→</span>' +
        '<div class="box" style="background:var(--pc-soft)">🧠 제어기<small>e = r − y → 제어 입력 u</small></div><span class="arr">→</span>' +
        '<div class="box">⚙️ 구동기<small>창·밸브·팬·커튼</small></div><span class="arr">→</span>' +
        '<div class="box">🌱 하우스 환경<small>변화 → 다시 측정 ↺</small></div></div>' +
        '<div class="callout">제어기 유형: ① <b>ON/OFF 규칙</b> — 경계에서 잦은 개폐를 막으려 히스테리시스(hysteresis, 예: 습도 85%에서 켜고 75%에서 끔)를 둬요 ② <b>PID</b> 같은 고전 제어 ③ <b>학습된 예측 모델</b>이 예보·과거 데이터로 목표값과 제어량을 미리 조정. 머신러닝은 주로 ③의 예측·최적화에 쓰여요.</div>',
      widget: {
        type: 'sort', q: '각 요소는 제어 루프의 어느 부분일까요?',
        bins: ['센서', '제어기', '구동기'],
        items: [
          { text: '천창(지붕 창) 개폐 모터', bin: 2, why: '제어 입력에 따라 환경에 물리적으로 작용하는 장치예요.' },
          { text: '“습도 85% 이상이면 환기팬 ON, 75% 이하면 OFF”', bin: 1, why: '측정값으로 제어 입력을 정하는 제어 법칙(히스테리시스가 있는 ON/OFF 제어)이에요.' },
          { text: '흙의 체적함수율을 전기 신호로 바꾸는 토양 수분 센서', bin: 0, why: '물리량을 측정해 신호로 바꾸는 장치예요.' },
          { text: '내일 일사량 예보와 과거 데이터로 관수량을 미리 늘리는 예측 모델', bin: 1, why: '외란(일사)을 측정 전에 예측해 미리 조절하는 피드포워드(feedforward) 판단이에요.' },
          { text: '점적 관수 전자밸브', bin: 2, why: '제어 신호를 받아 실제로 물을 흘려보내는 장치예요.' },
          { text: '차광막을 편 뒤 내려간 온도를 다시 측정하는 과정', bin: 0, why: '구동 결과를 다시 측정해 제어기로 돌려보내는 것이 피드백의 시작점이에요.' }
        ]
      }
    },
    {
      kicker: 'WATER', title: '저수지 수위 예측: 가뭄과 홍수 사이의 결정', min: 6,
      html:
        '<p class="lead">논농사 용수의 상당 부분은 <b>농업용 저수지</b>(전국 약 1만 7천 개)에서 와요. 운영자는 <span class="hl">두 가지 위험 사이에서 결정</span>해야 해요.</p>' +
        '<div class="vs"><div><h4>☀️ 가뭄</h4><ul><li>너무 아끼면 → 현재 영농에 용수 부족</li><li>너무 쓰면 → 모내기철 용수 고갈</li></ul></div>' +
        '<div><h4>🌧️ 홍수</h4><ul><li>늦게 비우면 → 월류·제방 위험, 하류 침수</li><li>많이 비우면 → 비가 적으면 용수 부족</li></ul></div></div>' +
        '<div class="formula">물수지: S(t+1) = S(t) + I(t) − R(t) − E(t)<br>저수율(%) = S / S<sub>max</sub> × 100</div>' +
        '<p class="small" style="margin:0">S 저수량 · I 유입량(강우 유출) · R 방류·용수 공급량 · E 증발·침투 손실. 다음 장 시뮬레이터도 이 식을 단순화해 써요(유입 ∝ 전날 강수). 한국농어촌공사는 직접 관리하는 약 3,400개 저수지의 저수율을 모니터링해요.</p>',
      widget: {
        type: 'steps', intro: '저수지 수위 예측 모델이 데이터를 받아 의사결정을 돕기까지의 과정이에요.',
        steps: [
          { icon: '📡', title: '데이터 수집', body: '수위 센서로 잰 현재 <b>저수율</b>, 기상청 <b>강수 예보</b>, 상류 유입량, 과거 수위 기록, 지역별 <b>용수 수요</b>(모내기철 등)를 모아요.' },
          { icon: '🧠', title: '예측 모델', body: '물수지 기반 물리 모델, 또는 과거 자료로 학습한 시계열 모델(회귀, LSTM 같은 순환 신경망)로 강수 → 유입 → 수위 변화를 예측해요.' },
          { icon: '📏', title: '검증', body: '학습에 쓰지 않은 <b>이후 기간</b>을 떼어 두고(시간 순 분할) 예측해 <b>RMSE</b> 등으로 오차를 평가해요. 무작위로 섞어 나누면 미래 정보가 학습에 새어 들어가요.' },
          { icon: '📈', title: '예측값 + 구간', body: '1~2주의 저수율을 <b>예측값 + 예측 구간(불확실성)</b>으로 제시하고, “사전 방류”, “절수 운영” 같은 선택지와 근거를 함께 보여 줘요.' },
          { icon: '🧑‍💼', title: '사람이 결정', body: '관리자가 하류 안전, 농가 상황, 예보 변화를 함께 고려해 최종 결정하고 책임져요. 새 자료로 매일 다시 예측해요.' }
        ]
      }
    },
    {
      kicker: 'HANDS-ON', title: '저수지 관리자가 되어 보기', min: 9,
      html: '<p class="small" style="margin:0">상황을 고르거나 값을 바꾸면 <b>14일 저수율 예측선</b>이 그려져요. 세 상황을 각각 실행하고 <b>🤖 AI 예측·판단</b>의 권고가 바뀌는 조건(현재 저수율·7일 강수·용수 수요)을 찾아보세요. 연한 띠(예측 범위)가 넓을 때 권고를 그대로 따를지 짝과 근거를 들어 논의해요. ※ 교육용 단순 물수지 모델이에요.</p>',
      layout: 'stack',
      widget: { type: 'reservoir' }
    },
    {
      kicker: 'GROUP TALK', title: '저수지 운영 회의: 모둠별 결정과 근거', min: 8,
      html:
        '<p class="lead">모둠별로 <span class="hl">저수지 운영 회의</span>를 열어요. 상황 카드 하나를 골라 아래 4가지를 정하고, 카드별로 한 조씩 1분 보고해요.</p>' +
        '<ol><li>🧭 <b>결정</b>: 사전 방류 / 절수 운영 / 관망</li><li>📊 <b>근거</b>: 물수지로 대략 계산한 저수율 변화, 예측값과 구간</li><li>⚠️ <b>오류 비용</b>: 예보가 빗나갈 때 “불필요한 방류”와 “방류 지연” 중 어느 쪽 피해가 큰가</li><li>📢 <b>소통</b>: 누구에게, 언제, 어떻게 알릴까</li></ol>',
      widget: {
        type: 'reveal', cols: 3, hint: '눌러서 상황 보기 👆',
        items: [
          { icon: '🌧️', front: '장마 직전', back: '저수율 <b>88%</b>. 사흘 뒤 하루 200mm 호우 예보, 하지만 예측 범위가 넓어요. 하류에 마을과 논이 있어요.' },
          { icon: '☀️', front: '봄 가뭄', back: '저수율 <b>45%</b>. 2주 동안 비 예보가 없고, 2주 뒤부터 모내기가 시작돼요.' },
          { icon: '🌀', front: '바뀐 태풍 경로', back: '예상 강수량이 300mm에서 <b>80mm</b>로 줄었어요. 이미 저수율을 60%까지 낮춰 둔 상태예요.' }
        ]
      }
    },
    {
      kicker: 'CHECK', title: '개념 확인: 예측 오차(RMSE)와 예측 구간', min: 5,
      html:
        '<table class="simple"><tr><th>일</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>' +
        '<tr><td>예측 ŷ (%)</td><td>70</td><td>68</td><td>62</td><td>60</td></tr>' +
        '<tr><td>실제 y (%)</td><td>70</td><td>64</td><td>66</td><td>58</td></tr></table>' +
        '<div class="formula">RMSE = √( (1/n) Σ (ŷ<sub>i</sub> − y<sub>i</sub>)² ) — 큰 오차에 더 큰 가중, 단위(%p) 유지</div>',
      widget: [
        {
          type: 'quiz', left: true,
          q: '위 4일간 저수율 예측의 RMSE는?',
          options: ['0.5 %p', '2.5 %p', '3 %p', '9 %p'],
          answer: 2,
          explain: '오차 0, 4, −4, 2 → 제곱합 36 → 평균 9 → √9 = <b>3 %p</b>. 9는 MSE, 2.5는 MAE, 0.5는 +·−가 상쇄된 평균 오차예요.',
          hint: '제곱 → 평균 → 제곱근 순서로 계산해 보세요.'
        },
        {
          type: 'quiz',
          q: '“7일 뒤 저수율 <b>70%</b>, 예측 구간(prediction interval, 실제 값이 들어갈 것으로 기대되는 범위) <b>55~85%</b>”. 모내기 최소 저수율이 <b>60%</b>라면?',
          options: ['중앙값 70% > 60%이므로 조치가 필요 없다', '하한 55% < 60%이므로 절수 대비책을 준비하고 매일 다시 예측한다', '구간이 넓어 쓸모없으므로 무시한다'],
          answer: 1,
          explain: '중앙값만이 아니라 <b>하한(나쁜 경우)이 기준을 밑돌 가능성</b>을 따져요. 넓은 구간은 그 자체로 대비가 필요하다는 정보예요.',
          hint: '기준선 60%와 예측 구간의 양 끝을 비교해 보세요.'
        }
      ]
    },
    {
      kicker: '🌐 PROJECT', title: '내 사이트에 쓸 농업 데이터 찾기', min: 8,
      html:
        '<p class="lead">다음 시간 <span class="hl">AI 구역</span>을 만들 재료를 찾아요. 내 주제와 관련된 <b>공개 데이터</b>를 1개 이상 찾고, 제공 기관·기간·단위·이용 조건을 기록해 두세요.</p>' +
        '<ul><li>📂 <b>공공데이터포털</b>(data.go.kr): 기관별 공개 데이터</li><li>🌦️ <b>기상청 기상자료개방포털</b>: 기온·강수량</li><li>📈 <b>국가통계포털(KOSIS)</b>: 농가·생산량 통계</li></ul>' +
        '<div class="callout warn">AI가 알려 준 사이트·데이터 이름은 <b>직접 열어 확인</b>해요. 존재하지 않는 자료를 그럴듯하게 지어낼 수 있어요(환각).</div>',
      widget: {
        type: 'prompt', title: '🧩 데이터 찾기 요청 만들기',
        template: '나는 “[내 주제]”를 주제로 웹사이트를 만들고 있어. {task} {src} {cond}',
        fields: [
          { key: 'task', label: '할 일', options: ['내 주제와 관련 있는 공개 데이터(통계·기상·물 관리 등)의 이름과 찾을 수 있는 곳을 알려 줘.', '이런 데이터로 그릴 수 있는 그래프 아이디어 3가지를 제안해 줘.', '오늘 배운 스마트팜·저수지 예측 AI와 내 주제의 연결점을 정리해 줘.'] },
          { key: 'src', label: '자료', options: ['공공기관 자료 위주로 알려 줘.', '대학생이 바로 내려받을 수 있는 자료 위주로 알려 줘.'] },
          { key: 'cond', label: '조건', options: ['확실하지 않은 자료 이름이나 주소에는 “확인 필요”라고 표시해 줘.', '표로 정리해 줘.'] }
        ]
      }
    }
  ],
  summary: [
    '농업 AI: <b>진단 · 환경 제어 · 예측 · 드론 · 로봇 · 가축 관리</b> — 노동력·기후 변동·자원 효율 문제에 대응',
    '스마트팜은 <b>센서 → 제어기(e = r − y) → 구동기 → 환경 → 센서</b>의 피드백 루프, 규칙 제어에는 히스테리시스',
    '저수지: <b>S(t+1) = S(t) + I − R − E</b>, 예측 성능은 시간 순 분할 + <b>RMSE</b>로 평가',
    '결정은 <b>예측 구간의 하한·상한</b>과 오류 비용을 함께 따지고, <b>최종 책임은 사람</b>에게'
  ],
  exit: '저수지 사전 방류에서 “불필요한 방류”와 “방류 지연” 중 어느 오류가 더 치명적인지, 근거와 함께 쓰세요.',
  homework: '오늘 찾은 공개 데이터(파일 또는 주소)를 <b>1개 이상</b> 준비해 오세요. 다음 시간에 내 사이트에 <b>AI 구역</b>을 만들어요.'
},

/* ===================== 23회차 ===================== */
{
  n: 23, part: 'Ⅳ', title: '농업 AI ② 병해충 진단과 생성형 AI',
  subtitle: '사진으로 병을 찾는 판단 AI, 기록·판매를 돕는 생성 AI — 그리고 내 사이트의 AI 구역',
  tags: ['🌱 농업', '🤖 생성형 AI', '🌐 프로젝트'],
  hook: '“정확도 95%”인 병해충 진단 AI, 그 숫자만 보고 믿어도 될까?',
  goals: [
    '병해충 진단 AI(이미지 분류)의 추론 과정과 학습 데이터의 요건(라벨 품질·대표성·누수 방지)을 설명할 수 있다.',
    '혼동 행렬로 정밀도(precision)·재현율(recall)을 계산하고, 클래스 불균형에서 정확도의 한계를 설명할 수 있다.',
    '생성형 AI를 영농 기록·판매·상담에 활용하고, 답변을 공식 자료로 검증할 수 있다.',
    '농업 AI를 내 웹사이트의 한 구역으로 만들어 넣는다.'
  ],
  slides: [
    {
      kicker: 'REVIEW', title: '지난 시간 복습', min: 4,
      html:
        '<p class="lead">지난 시간에는 <b>피드백 제어 루프</b>와 <b>저수지 물수지·RMSE·예측 구간</b>을 다뤘어요. 오늘은 <span class="hl">병해충 진단의 평가 지표</span>와 <span class="hl">생성형 AI 검증</span>을 다루고, 내 사이트에 AI 구역을 더해요.</p>' +
        '<div class="callout">지난 시간에 찾은 <b>공개 데이터</b>를 열어 두세요. 마지막 활동에서 써요.</div>',
      widget: {
        type: 'ox',
        items: [
          { q: '환기 후 하우스 습도를 다시 측정해 제어기에 반영하는 것을 피드백이라 한다.', a: 'O', e: '출력(환경 변화)을 측정해 입력 쪽으로 되돌리는 구조가 피드백(폐루프) 제어예요.' },
          { q: '새 모델의 RMSE가 더 작다면, 모든 날의 예측 오차가 각각 줄었다는 뜻이다.', a: 'X', e: 'RMSE는 전체를 요약한 값이에요. 일부 날의 오차가 커져도 다른 날이 크게 줄면 RMSE는 감소할 수 있어요.' },
          { q: '예측 구간의 하한이 기준선 아래라면, 중앙값이 기준선 위여도 대비책을 검토해야 한다.', a: 'O', e: '나쁜 경우가 일어날 가능성과 그 피해를 함께 따지는 것이 불확실성 아래의 의사결정이에요.' },
          { q: '물수지 식에서 증발 손실 E를 빼먹으면 여름철 저수량을 실제보다 크게 예측하게 된다.', a: 'O', e: 'E > 0인 항을 빼지 않으면 S(t+1)이 그만큼 커져요. 증발이 큰 여름일수록 오차가 커져요.' }
        ]
      }
    },
    {
      kicker: 'FLOW', title: '병해충 진단 AI는 이렇게 일해요', min: 5,
      html:
        '<p class="lead">병해충 진단은 대표적인 <b>이미지 분류(image classification)</b> 문제예요. 합성곱 신경망(CNN)이 잎 이미지 x를 받아 softmax로 병별 확률 P(병 | x)를 출력해요(확률의 합 = 1).</p>' +
        '<div class="callout">📸 <b>촬영 요령</b>: 병반이 화면 중앙에 크게 · 그림자 없는 균일한 조명 · 앞면·뒷면 여러 장</div>' +
        '<div class="callout warn">출력 확률은 모델의 확신도일 뿐, 보정(calibration)되지 않았다면 “0.62 = 62% 확률로 정답”을 보장하지 않아요. 확신도가 낮거나 피해가 크면 <b>농업기술센터</b> 등 전문가에게 확인하세요.</div>',
      widget: {
        type: 'steps', flow: false,
        steps: [
          { icon: '📸', title: '잎 사진 촬영', body: '증상이 보이는 잎을 가까이, 균일한 조명에서 찍어요.' },
          { icon: '🧠', title: 'CNN 추론', body: '라벨이 붙은 잎 이미지(예: 공개 데이터셋 PlantVillage)로 학습한 CNN이 합성곱 필터로 반점·색·질감 특징을 추출해요.' },
          { icon: '🏷️', title: '진단 결과', body: '“잿빛곰팡이병 0.82 · 잎곰팡이병 0.11 · 기타 0.07”처럼 클래스별 확률을 제시해요.' },
          { icon: '💊', title: '방제법 안내', body: '진단된 병에 맞는 관리 방법을 안내하고, 약제는 공식 등록 정보와 대조해요.' },
          { icon: '🧑‍🔬', title: '전문가 확인', body: '확신도가 낮거나, 상위 두 후보의 확률이 비슷하거나, 피해가 크면 전문가에게 확인받아요.' }
        ]
      }
    },
    {
      kicker: 'DATA', title: '진단 AI의 학습 데이터 설계', min: 5,
      html:
        '<p class="lead">모델 성능의 상한은 <span class="hl">학습 데이터</span>가 정해요(Garbage In, Garbage Out).</p>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">🎯</span><h4>라벨 품질·누수 방지</h4><p>라벨(label)이 정확해야 하고, 같은 잎·포기의 사진이 학습용과 시험용에 함께 들어가지 않게 나눠요.</p></div>' +
        '<div class="card"><span class="ic">🌍</span><h4>대표성·균형</h4><p>지역·품종·생육 단계·촬영 환경을 고르게 담고, 클래스 간 수의 불균형을 점검해요.</p></div></div>',
      widget: {
        type: 'sort', q: '학습 데이터 구성으로 적절할까요?',
        bins: ['👍 적절', '👎 수정 필요'],
        items: [
          { text: '건강한 잎 9,500장 + 병든 잎 500장으로만 구성', bin: 1, why: '클래스 불균형: 모두 “건강”이라 답해도 정확도 95%가 나와요. 소수 클래스 추가 수집, 가중치·재표집으로 보정해요.' },
          { text: '실험실 흰 배경에서만 찍은 잎 사진', bin: 1, why: '배경이 단순한 사진으로 학습하면 실제 포장(field) 사진에서 성능이 크게 떨어질 수 있어요(도메인 차이).' },
          { text: '여러 지역·품종·생육 단계·카메라에서 고르게 모은 사진', bin: 0, why: '실제 사용 환경의 분포를 대표할수록 새 농가에서도 성능이 유지돼요.' },
          { text: '전문가 2명이 독립적으로 라벨을 붙이고, 불일치한 사진은 재검토', bin: 0, why: '라벨 오류를 줄이는 표준적 절차예요.' },
          { text: '같은 잎을 여러 각도로 찍은 사진을 무작위로 학습용·시험용에 나눔', bin: 1, why: '거의 같은 이미지가 양쪽에 들어가 시험 성능이 부풀려져요(데이터 누수, data leakage). 잎·포기 단위로 나눠요.' },
          { text: '병 초기·중기·말기 증상을 모두 포함한 사진', bin: 0, why: '진단이 가장 필요한 시점은 증상이 약한 초기예요.' }
        ]
      }
    },
    {
      kicker: 'METRICS', title: '진단 AI 평가: 정밀도와 재현율', min: 7,
      html:
        '<p class="small" style="margin:0">잎 1,000장(실제 병 50장, 정상 950장)에 대한 진단 결과 — 혼동 행렬(confusion matrix)</p>' +
        '<table class="simple"><tr><th></th><th>AI: 병</th><th>AI: 정상</th></tr>' +
        '<tr><td>실제 병 (50)</td><td>TP 40</td><td>FN 10</td></tr>' +
        '<tr><td>실제 정상 (950)</td><td>FP 60</td><td>TN 890</td></tr></table>' +
        '<div class="formula">정밀도 P = TP / (TP + FP) · 재현율 R = TP / (TP + FN)<br>F1 = 2PR / (P + R) · 정확도 = (TP + TN) / 전체</div>' +
        '<p class="small muted">모든 잎을 “정상”이라 답하는 모델도 정확도 950/1000 = 95%예요. 불균형 데이터에서는 정확도만으로 평가하지 않아요.</p>',
      widget: [
        {
          type: 'quiz',
          q: '이 모델의 정밀도와 재현율은?',
          options: ['정밀도 80% · 재현율 40%', '정밀도 40% · 재현율 80%', '정밀도 93% · 재현율 93%'],
          answer: 1,
          explain: '정밀도 40/100 = <b>40%</b>, 재현율 40/50 = <b>80%</b>, F1 ≈ 0.53. 정확도가 93%여도 “병” 판정의 60%는 오경보예요.',
          hint: '정밀도: AI가 “병”이라 한 것 중 · 재현율: 실제 병 중'
        },
        {
          type: 'quiz',
          q: '“병” 판정 임계값(threshold)을 0.5에서 0.3으로 낮추면 일반적으로 어떻게 될까요?',
          options: ['정밀도·재현율이 모두 오른다', '재현율은 오르고 정밀도는 내려가는 경향', '정밀도는 오르고 재현율은 내려간다'],
          answer: 1,
          explain: 'FN이 줄어 재현율은 오르고, FP가 늘어 정밀도는 내려가는 경향이 있어요. 놓치는 비용이 크면 재현율, 불필요한 방제 비용이 크면 정밀도를 우선해요.',
          hint: '문턱이 낮아지면 “병” 판정이 늘어요. TP·FP·FN은?'
        }
      ]
    },
    {
      kicker: 'GEN AI', title: '생성형 AI로 농업 업무 지원하기', min: 9,
      html:
        '<p class="lead">생성형 AI(LLM)는 <span class="hl">기록·문서 작성·학습 지원</span>에 유용하지만, 출력은 확률적으로 생성된 텍스트이므로 사실 검증이 필요해요.</p>' +
        '<ul><li>📝 음성 메모를 <b>영농 일지</b>로 구조화</li><li>🛒 직거래 판매 글·<b>상세페이지 문구</b> 초안</li><li>📚 새 품종·재배 기술 자료의 <b>요약·질의응답</b></li><li>📊 판매 기록 <b>분석·보고서</b> 초안</li></ul>' +
        '<div class="callout"><b>👥 짝 과제</b>: 같은 작물·할 일에서 <b>역할(role) 지시만 바꿔</b> 각자 요청하고, 정확성·구체성·어조의 차이를 예시 문장을 근거로 비교·기록해요.</div>',
      widget: {
        type: 'prompt', title: '🧩 농업 프롬프트 조립하기',
        template: '{role} 역할을 맡아 줘. {crop} 농가를 위해 {task} {fmt}',
        fields: [
          { key: 'role', label: '역할', options: ['20년 경력의 영농 상담가', '농산물 온라인 판매 마케터', '시설원예를 전공한 연구자'] },
          { key: 'crop', label: '작물', options: ['토마토', '딸기', '사과', '벼'] },
          { key: 'task', label: '할 일', options: ['오늘 작업 메모를 영농 일지 형식으로 정리해 줘.', '직거래 판매 글을 따뜻한 말투로 써 줘.', '여름철 고온기 관리 요령을 알려 줘.', '초보 농부가 자주 하는 실수 5가지를 알려 줘.'] },
          { key: 'fmt', label: '형식', options: ['표로 정리해 줘.', '300자 이내로 써 줘.', '체크리스트로 만들어 줘.'] }
        ]
      }
    },
    {
      kicker: 'VERIFY', title: 'AI의 농업 답변, 검증하기', min: 6,
      html:
        '<p class="lead">생성형 AI는 그럴듯하게 틀릴 수 있어요. 특히 <span class="hl">안전·돈·인증</span>과 관련된 내용은 꼭 확인해요.</p>' +
        '<div class="flow">' +
        '<div class="box">❓ 출처 묻기<small>“근거 자료를 알려 줘”</small></div><span class="arr">→</span>' +
        '<div class="box">📚 공식 자료 확인<small>농촌진흥청 ‘농사로’, 제품 라벨 등</small></div><span class="arr">→</span>' +
        '<div class="box">🧑‍🔬 전문가<small>농업기술센터 상담</small></div></div>',
      widget: {
        type: 'ox',
        items: [
          { q: 'AI가 알려 준 농약 희석 배수를 제품 라벨 확인 없이 그대로 쓴다.', a: 'X', e: '농약은 작물별 <b>등록 기준과 라벨의 사용법</b>을 반드시 따라야 해요.' },
          { q: 'AI가 제시한 출처 링크가 실제로 열린다면, 그 페이지가 AI의 주장을 뒷받침한다고 볼 수 있다.', a: 'X', e: '링크가 존재해도 내용이 주장과 다를 수 있어요. 해당 문장·수치가 그 자료에 실제로 있는지 확인해요.' },
          { q: 'AI가 쓴 판매 글에 “무농약 인증”이 들어 있어도, 인증을 받지 않았다면 지운다.', a: 'O', e: '사실과 다른 인증 표시는 소비자를 속이는 <b>허위 표시</b>가 돼요.' },
          { q: 'AI가 자신 있는 말투로 답하면 틀릴 가능성은 거의 없다.', a: 'X', e: '말투의 자신감과 정확성은 별개예요. 환각은 아주 그럴듯하게 나타나요.' }
        ]
      }
    },
    {
      kicker: 'HUMAN + AI', title: 'AI에게 맡길까, 사람이 확인할까?', min: 5,
      html:
        '<p class="lead">AI는 <b>반복·정리·초안·1차 선별</b>에 강하고, <span class="hl">오류 비용이 크고 되돌리기 어려운 결정</span>은 사람이 확인하고 책임져야 해요.</p>' +
        '<div class="callout ok">🌐 이 판단 기준은 내 사이트의 <b>“한계·배운 점”</b> 구역에 활용할 수 있어요.</div>',
      widget: {
        type: 'sort', q: '누가 맡는 게 알맞을까요?',
        bins: ['🤖 AI에게 맡겨도 OK', '🧑‍🌾 사람이 꼭 확인'],
        items: [
          { text: '음성 메모를 영농 일지 형식으로 정리하기', bin: 0, why: '구조화·요약은 AI가 잘해요. 오류의 영향이 작고 사람이 쉽게 고칠 수 있어요.' },
          { text: '저수지 사전 방류 최종 결정', bin: 1, why: '하류 주민 안전이 걸리고 되돌릴 수 없는 결정은 사람이 책임져요.' },
          { text: '농약 종류와 사용량 정하기', bin: 1, why: '사람과 환경의 안전에 직결돼요. 등록 기준과 라벨을 확인해요.' },
          { text: '재현율 95%·정밀도 50%인 진단 AI로 1차 선별하고, “병” 판정만 사람이 재확인', bin: 0, why: '재현율이 높아 놓치는 병이 적어 1차 선별에 적합하고, 오경보는 사람이 걸러 내요. 실제 병의 5%는 놓친다는 한계는 기록해 둬요.' },
          { text: '하우스 온도에 맞춰 환기창 자동 여닫기', bin: 0, why: '평소엔 자동 제어로, 센서 이상·경계값 이탈 시 사람에게 알림이 오게 해요.' },
          { text: '진단 확률이 애매할 때의 방제 결정', bin: 1, why: '추가 진단과 전문가 확인이 필요해요.' }
        ]
      }
    },
    {
      kicker: '🌐 PROJECT', title: '내 사이트에 AI 구역 더하기', min: 13,
      html:
        '<p class="lead">오늘 배운 내용을 <span class="hl">내 웹사이트</span>에 연결해 봐요. 아래 중 <b>하나</b>를 골라 새 구역을 만들어요.</p>' +
        '<ul><li>📊 <b>데이터 차트</b>: 지난 시간 찾은 데이터로 AI 그래프 + 알 수 있는 점 3줄</li>' +
        '<li>🔎 <b>사례 분석</b>: 농업 AI 하나를 “문제 → 기술 → 효과 → 한계” 표로</li>' +
        '<li>✍️ <b>안내·홍보 글</b>: 생성형 AI 초안을 내 말투로 다듬기</li></ul>' +
        '<p class="small" style="margin:0"><b>순서</b>: 프롬프트 복사 → AI 결과 확인·수정 → index.html에 붙여 넣기 → 다시 Commit → 휴대폰 확인</p>' +
        '<div class="callout warn">AI가 쓴 숫자·사실은 <b>공식 자료로 확인</b>하고 출처를 적어 둬요. 25회차 점검이 쉬워져요.</div>',
      widget: {
        type: 'prompt', title: '🧩 내 사이트 구역 요청 만들기',
        template: '나는 “[내 주제]”를 주제로 웹사이트를 만들고 있어. {task} {fmt} {cond}',
        fields: [
          { key: 'task', label: '할 일', options: ['아래에 붙여 넣는 데이터로 알맞은 그래프를 그리고, 그래프에서 알 수 있는 점을 3줄로 정리해 줘.', '내 주제와 관련된 농업 AI 사례 1개를 “문제 → AI 기술 → 효과 → 한계” 표로 정리해 줘.', '농가와 주민이 이해하기 쉬운 안내 글을 써 줘.'] },
          { key: 'fmt', label: '형식', options: ['웹페이지에 바로 붙일 수 있는 HTML &lt;section&gt; 코드로 만들어 줘.', '먼저 표와 글로 보여 줘.'] },
          { key: 'cond', label: '조건', options: ['확실하지 않은 숫자나 사실에는 “확인 필요”라고 표시해 줘.', '참고한 자료의 출처(기관 이름)를 함께 적어 줘.'] }
        ]
      }
    }
  ],
  summary: [
    '병해충 진단 = <b>이미지 분류</b>(CNN + softmax), 성능은 라벨 품질·대표성·<b>데이터 누수 방지</b>에 달려 있다',
    '<b>정밀도 = TP/(TP+FP)</b>, <b>재현율 = TP/(TP+FN)</b> — 불균형 데이터에서 정확도는 성능을 과대평가한다',
    '임계값을 낮추면 재현율↑·정밀도↓ 경향 → 오류 비용에 따라 기준을 정한다',
    '생성형 AI 출력은 초안 — 안전·인증·수치는 <b>공식 자료로 검증</b>, 되돌리기 어려운 결정은 사람이',
    '내 사이트에 <b>차트 · 사례 분석 · 안내 글</b> 중 하나를 더하고, 숫자·사실은 출처로 확인'
  ],
  exit: '병해충 진단 AI를 도입한다면 정밀도와 재현율 중 무엇을 우선할지, 작물·병의 특성을 근거로 쓰세요.',
  homework: '오늘 만든 구역을 마무리해 사이트에 올려 두세요. 다음 두 시간은 <b>윤리·저작권</b>을 배우고 사이트를 점검하니, 사이트에 쓴 이미지·자료의 <b>출처와 사용한 AI·프롬프트</b>를 메모해 두세요.'
},

/* ===================== 24회차 ===================== */
{
  n: 24, part: 'Ⅳ', title: 'AI 윤리 ① 편향·저작권·안전성',
  subtitle: '편향의 발생 원인, 저작권과 라이선스, 개인정보와 책임성',
  tags: ['⚖️ 윤리', '🧪 실험'],
  hook: 'AI가 생성한 이미지의 권리는 누구에게 있고, AI가 내린 판단이 틀렸다면 책임은 누구에게 있을까?',
  goals: [
    'AI 편향의 발생 원인(역사적·표본·측정 편향)을 사례로 설명하고, 직접 관찰·기록할 수 있다.',
    'AI 생성물의 저작물성, 이용약관, CC 라이선스·공공누리의 조건을 구분해 적용할 수 있다.',
    '개인정보 보호·사실 검증·책임성(accountability) 원칙에 따라 AI를 사용할 수 있다.',
    '내 웹사이트의 “AI 사용 원칙”을 정한다.'
  ],
  slides: [
    {
      kicker: 'OVERVIEW', title: 'AI 윤리 4가지 키워드', min: 5,
      html: '<p class="lead">AI 윤리는 추상적 구호가 아니라 <span class="hl">데이터 수집 · 모델 설계 · 배포 · 사용</span> 각 단계에서 점검할 항목이에요. 카드를 눌러 핵심을 확인하세요.</p>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 4,
        items: [
          { icon: '⚖️', front: '편향 (Bias)', back: '특정 집단에 <b>체계적으로 불리한 오류</b>를 내는 경향. 데이터 수집·라벨·목표 변수 설계·사용 방식 어디서든 생겨요.' },
          { icon: '©️', front: '저작권·라이선스', back: '① 학습 데이터 이용의 적법성 ② AI 생성물의 저작물성 ③ 기존 작품과 <b>실질적으로 유사한 결과물</b>의 침해 여부 — 세 쟁점을 구분해요.' },
          { icon: '🔐', front: '개인정보 (Privacy)', back: '입력한 대화는 서비스 설정에 따라 <b>저장·모델 개선</b>에 쓰일 수 있어요. 최소한만 입력하고, 타인의 정보는 동의 없이 넣지 않아요.' },
          { icon: '🛡️', front: '안전성·책임성', back: '<b>환각·딥페이크·악용</b>을 막고, 결과에 대해 누가 설명하고 책임지는지(accountability)를 분명히 해요.' }
        ]
      }
    },
    {
      kicker: 'BIAS', title: '편향은 어디에서 올까?', min: 6,
      html:
        '<p class="lead">모델은 데이터의 통계적 패턴을 학습하므로, 데이터와 문제 설정의 <b>치우침이 그대로 또는 증폭</b>되어 나타나요.</p>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">📄</span><h4>역사적 편향</h4><p>과거의 불균형이 데이터에 남음. 남성 위주 이력서로 학습한 아마존 채용 모델이 여성에게 불리해 폐기됐다는 보도(2018)</p></div>' +
        '<div class="card"><span class="ic">👥</span><h4>표본(대표성) 편향</h4><p>특정 집단이 적게 포함됨. Gender Shades 연구(2018): 상용 얼굴 성별 분류의 오류율이 어두운 피부의 여성에게서 가장 높음</p></div>' +
        '<div class="card"><span class="ic">📏</span><h4>측정·라벨 편향</h4><p>목표 변수를 잘못 정의함. 의료비를 “건강 필요도”의 대리 변수로 쓴 미국 의료 알고리즘이 흑인 환자의 필요를 과소평가(Science, 2019)</p></div>' +
        '<div class="card"><span class="ic">🌾</span><h4>농업 AI</h4><p>특정 지역·품종·시설 위주 데이터로 학습하면 다른 조건의 농가에서 성능 저하(표본 편향)</p></div></div>',
      widget: {
        type: 'quiz',
        q: '병해충 진단 AI의 전체 정확도는 92%인데, 소규모 노지 농가 사진에서는 70%였어요. 가장 타당한 원인 추정과 대응은?',
        options: ['역사적 편향 — 과거 농약 사용 기록을 데이터에서 삭제한다', '표본(대표성) 편향 — 노지·소규모 농가 사진을 추가 수집하고, 집단별 성능을 따로 보고한다', '모델 용량 부족 — 층 수만 늘리면 해결된다', '전체 정확도 92%면 충분하므로 대응할 필요가 없다'],
        answer: 1,
        explain: '학습 데이터가 특정 환경에 치우치면 다른 집단에서 성능이 떨어져요. 전체 평균 하나가 아니라 <b>집단별(subgroup) 성능</b>을 보고해야 편향이 드러나요.',
        hint: '전체 평균과 특정 집단 성능의 차이는 데이터 구성에서 시작되는 경우가 많아요.'
      }
    },
    {
      kicker: 'LAB', title: '편향 실험실: AI에게 직접 물어보기', min: 10,
      html:
        '<p class="lead">같은 요청을 반복해 결과의 <span class="hl">분포</span>를 기록하고, 치우침이 있는지 짝과 판단해요.</p>' +
        '<ol><li>짝과 직업 하나를 골라 프롬프트 복사</li><li>같은 요청으로 <b>2~3번</b> 결과 만들기</li><li>나이·성별·지역·외형을 <b>표로 기록</b></li><li>마지막 조건(“고르게”)을 넣었을 때와 비교</li></ol>' +
        '<div class="callout">표본이 2~3개뿐이라 이 실험으로 편향을 “증명”할 수는 없어요. <b>관찰 → 가설 → 더 큰 표본으로 검증</b>이라는 절차를 연습하고, 결론의 한계도 함께 기록해요.</div>',
      widget: {
        type: 'prompt', title: '🧪 편향 관찰 요청 만들기',
        template: '{who}의 모습을 {fmt} {cond}',
        fields: [
          { key: 'who', label: '직업', options: ['농부', '스마트팜 개발자', '농업 연구원', '대학 교수', '간호사'] },
          { key: 'fmt', label: '형식', options: ['사진처럼 그림으로 그려 줘.', '짧은 이야기 속 인물로 소개해 줘.'] },
          { key: 'cond', label: '조건', options: ['한 명만 만들어 줘.', '서로 다른 4명을 만들어 줘.', '서로 다른 4명을 만들되, 나이·성별·지역이 고르게 드러나게 해 줘.'] }
        ]
      }
    },
    {
      kicker: 'COPYRIGHT', title: '저작권 OX — 이건 괜찮을까?', min: 7,
      html:
        '<div class="panel"><h3>📌 기억할 원칙</h3><ul><li>저작권법은 저작물을 <b>“인간의 사상 또는 감정을 표현한 창작물”</b>(제2조 제1호)로 정의해요. 사람의 창작적 기여 없이 AI가 생성한 결과물은 저작물로 인정받기 어려워요. 미국 저작권청도 인간 저작자를 요건으로 봐요.</li>' +
        '<li>사람이 AI 결과물을 선택·배열·수정한 부분에 <b>창작성</b>이 있으면 그 부분은 보호받을 수 있어요.</li>' +
        '<li>AI 서비스마다 <b>이용약관</b>(상업적 이용 가능 여부, 요금제별 조건)이 달라요.</li></ul></div>' +
        '<p class="small muted">※ 학습 데이터 이용의 적법성 등은 각국에서 소송·입법이 진행 중이에요. 상업적 사용은 최신 안내를 확인하세요.</p>',
      widget: {
        type: 'ox',
        items: [
          { q: 'AI가 생성한 이미지 여러 장 중 하나를 고르기만 했다면, 그 이미지에 대한 저작권을 주장하기 어렵다.', a: 'O', e: '단순 선택만으로는 창작적 기여로 보기 어려워요. 직접 구성·편집·수정한 부분이 있다면 그 부분은 보호될 수 있어요.' },
          { q: '유명 캐릭터와 매우 비슷한 이미지를 AI가 만들었다면, 내가 직접 그리지 않았으므로 침해 책임은 없다.', a: 'X', e: '생성 도구와 무관하게, 기존 저작물과 실질적으로 유사한 결과물을 이용하면 침해가 될 수 있어요.' },
          { q: '같은 AI 서비스라도 요금제에 따라 생성물의 상업적 이용 조건이 다를 수 있다.', a: 'O', e: '그래서 서비스와 요금제의 이용약관을 직접 확인해요.' },
          { q: 'AI가 쓴 문장을 상당 부분 고쳐 썼다면, 과제에서 AI 사용 사실을 밝히지 않아도 된다.', a: 'X', e: '수정 정도와 관계없이 수업·기관의 규칙에 따라 사용 범위를 밝혀요. 밝히지 않으면 학업 부정행위가 될 수 있어요.' }
        ]
      }
    },
    {
      kicker: 'LICENSE', title: '이 자료, 내 사이트에 써도 될까?', min: 6,
      html:
        '<p class="lead">라이선스 표시가 없으면 <b>모든 권리가 저작자에게 있다</b>고 보고, <span class="hl">누가 어떤 조건으로 허락했는지</span>부터 확인해요.</p>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">🏛️</span><h4>공공누리 (공공저작물)</h4><p>제1유형 출처표시 · 제2유형 +상업적 이용금지 · 제3유형 +변경금지 · 제4유형 +상업적 이용금지·변경금지</p></div>' +
        '<div class="card"><span class="ic">📜</span><h4>CC 라이선스</h4><p><b>BY</b> 저작자표시(공통) · <b>NC</b> 비영리 · <b>ND</b> 변경금지 · <b>SA</b> 동일조건변경허락. 예: CC BY-NC-SA. <b>CC0</b>은 권리 포기</p></div></div>',
      widget: {
        type: 'sort', q: '내 사이트(광고·판매 없음)에 쓴다면?',
        bins: ['✅ 써도 OK', '📝 조건 지키면 OK', '⛔ 안 돼요'],
        items: [
          { text: 'CC0 표시가 있는 사진', bin: 0, why: '저작자가 권리를 포기해 조건 없이 쓸 수 있어요(출처 표시는 권장).' },
          { text: '검색 결과에 나온 블로그 사진 (라이선스 표시 없음)', bin: 2, why: '표시가 없으면 허락받지 않은 것이므로 쓰면 저작권 침해가 될 수 있어요.' },
          { text: '공공누리 제3유형 기관 사진을 잘라 내고 글자를 얹어 사용', bin: 2, why: '제3유형은 변경금지예요. 원본 그대로 출처를 표시해야 쓸 수 있어요.' },
          { text: 'CC BY-SA 사진을 편집해 내 사이트에 게시', bin: 1, why: '저작자를 표시하고, 편집한 결과물도 같은 CC BY-SA 조건으로 공개해야 해요.' },
          { text: 'CC BY-NC 사진을 비영리 개인 포트폴리오 사이트에 사용', bin: 1, why: '비영리 조건을 지키고 저작자·라이선스를 표시하면 쓸 수 있어요.' },
          { text: '이용약관을 확인한 AI 생성 이미지', bin: 1, why: '약관 조건을 지키고, “AI로 생성” 표시를 함께 적어 투명하게 밝혀요.' }
        ]
      }
    },
    {
      kicker: 'SAFETY', title: '안전하게 쓰는 AI 습관', min: 6,
      html:
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">🔐</span><h4>개인정보 최소 입력</h4><p>주민번호·전화번호·주소·비밀번호는 넣지 않고, 타인의 정보는 동의 없이 넣지 않아요.</p></div>' +
        '<div class="card"><span class="ic">🔎</span><h4>사실은 교차 확인</h4><p>숫자·날짜·인용·법·의학 정보는 <b>공식 출처</b>로 다시 확인해요.</p></div>' +
        '<div class="card"><span class="ic">🏷️</span><h4>AI 사용 공개</h4><p>과제·홍보물에 AI를 썼다면 사용 범위를 투명하게 밝혀요.</p></div>' +
        '<div class="card"><span class="ic">🧑‍⚖️</span><h4>책임성</h4><p>AI는 책임 주체가 될 수 없어요. 결과를 채택한 사람이 근거와 확인 과정을 설명할 수 있어야 해요.</p></div></div>',
      widget: {
        type: 'ox',
        items: [
          { q: '과제를 도와 달라며 다른 학생들의 이름·전화번호가 든 명단을 챗봇에 그대로 붙여 넣어도 된다.', a: 'X', e: '다른 사람의 개인정보를 동의 없이 외부 서비스에 제공하면 안 돼요. 필요하면 가명 처리해요.' },
          { q: 'AI가 알려 준 논문 제목은 실제로 존재하는지 검색해 확인하는 것이 좋다.', a: 'O', e: 'AI는 존재하지 않는 논문·기사를 그럴듯하게 지어낼 수 있어요(환각).' },
          { q: '병해충 진단 앱의 오진으로 방제를 잘못했다면, 책임은 전적으로 앱 개발사에 있다.', a: 'X', e: '개발사(성능·한계 고지), 서비스 운영자, 결과를 채택한 사용자 등에 책임이 나뉠 수 있어요. 그래서 AI 결과를 쓸 때 근거와 확인 과정을 기록해요.' }
        ]
      }
    },
    {
      kicker: 'DEEPFAKE', title: '딥페이크, 속지도 만들지도 않기', min: 6,
      html:
        '<div class="cards c3">' +
        '<div class="card"><span class="ic">🎭</span><h4>딥페이크란?</h4><p>실제 사람의 <b>얼굴·목소리</b>를 생성 모델로 합성해 진짜처럼 만든 영상·음성이에요.</p></div>' +
        '<div class="card"><span class="ic">🚨</span><h4>피해</h4><p>사기·명예훼손·성범죄에 악용돼요. 만들거나 퍼뜨리면 <b>법적 처벌</b>을 받을 수 있어요.</p></div>' +
        '<div class="card"><span class="ic">🛑</span><h4>멈추고 확인</h4><p>충격적인 영상일수록 <b>원출처</b>를 확인하고, 공유하기 전에 교차 검증해요.</p></div></div>',
      widget: {
        type: 'ox',
        items: [
          { q: 'SNS에 공개된 사진으로 만든 합성 영상은, 원본이 공개 자료이므로 당사자 동의가 필요 없다.', a: 'X', e: '공개된 사진이어도 초상권·인격권이 있어요. 동의 없는 합성·유포는 피해를 주고 처벌 대상이 될 수 있어요.' },
          { q: '콘텐츠 출처 정보(C2PA 메타데이터·워터마크)가 없으면 그 영상은 AI로 만든 것이다.', a: 'X', e: '출처 정보는 지워지거나 처음부터 없을 수 있어요. 표시 유무만으로 진위를 판정할 수 없고, 교차 확인이 필요해요.' },
          { q: '너무 자연스럽지만 충격적인 영상을 보면, 공유하기 전에 원출처와 공식 보도를 확인한다.', a: 'O', e: '공식 기관·언론 보도로 확인되기 전에는 퍼뜨리지 않아요.' },
          { q: '가족 목소리로 급하게 돈을 보내 달라는 전화가 오면, 끊고 직접 다시 연락해 확인한다.', a: 'O', e: '음성도 짧은 샘플로 복제될 수 있어요. 다른 채널로 확인해요.' }
        ]
      }
    },
    {
      kicker: '🌐 PROJECT', title: '내 “AI 사용 원칙” 만들기', min: 8,
      html:
        '<p class="lead">오늘 배운 4가지 키워드로 내 사이트의 <span class="hl">AI 사용 원칙 3가지</span>를 정해요. 다음 시간 점검과 사이트 맨 아래 안내에 그대로 써요.</p>' +
        '<div class="panel"><h3>📝 예시</h3><ol><li>AI로 만든 이미지·글·차트에는 “AI로 생성”이라고 표시한다.</li><li>AI가 쓴 숫자와 사례는 공식 자료로 확인하고 출처를 적는다.</li><li>만든 사람 정보는 이름(별명)과 한 줄 소개만 적는다.</li></ol></div>',
      widget: {
        type: 'prompt', title: '🧩 원칙 아이디어 얻기',
        template: '나는 “[내 주제]”를 주제로 웹사이트를 만들었고, AI를 {use} 썼어. {task} {fmt}',
        fields: [
          { key: 'use', label: 'AI 사용', options: ['대표 이미지를 만드는 데', '데이터 그래프와 분석에', '소개 글 초안을 쓰는 데'] },
          { key: 'task', label: '할 일', options: ['이 사이트에 맞는 AI 사용 원칙 3가지를 제안해 줘.', '편향·저작권·개인정보·안전성 관점에서 조심할 점을 하나씩 알려 줘.'] },
          { key: 'fmt', label: '형식', options: ['한 줄씩 짧게 써 줘.', '체크리스트로 만들어 줘.'] }
        ]
      }
    }
  ],
  summary: [
    '<b>편향</b>의 원인: 역사적 · 표본(대표성) · 측정·라벨 → 대표성 있는 데이터 + <b>집단별 성능 보고</b>',
    '<b>저작권</b>: 저작물 = 인간의 창작물, 사람의 창작적 기여가 핵심 · 이용약관 확인',
    '<b>라이선스</b>: CC(BY·NC·ND·SA, CC0), 공공누리 1~4유형 — 조건을 읽고 지키기',
    '<b>개인정보 최소 입력 · 사실 교차 확인 · AI 사용 공개 · 책임성</b>, 딥페이크는 만들지도 퍼뜨리지도 않기',
    '내 <b>AI 사용 원칙 3가지</b>를 정해 사이트 점검의 기준으로 삼기'
  ],
  exit: '내 사이트에서 편향·저작권·개인정보 중 위험이 가장 큰 항목은 무엇이고, 그렇게 판단한 근거는?',
  homework: '오늘 정한 내 AI 사용 원칙으로 사이트를 미리 훑어보고, 이미지·자료의 <b>출처와 사용한 AI·프롬프트 메모</b>를 완성해 오세요. 다음 시간에 점검하고 고쳐서 다시 배포해요.'
},

/* ===================== 25회차 ===================== */
{
  n: 25, part: 'Ⅳ', title: 'AI 윤리 ② 토론과 내 사이트 점검',
  subtitle: '정답 없는 문제를 토론하고, 내 웹사이트를 윤리·저작권 기준으로 고쳐 다시 배포하기',
  tags: ['💬 토론', '🛠️ 점검', '🌐 프로젝트'],
  hook: '내 사이트를 처음 보는 사람이 자료의 출처, AI 사용 범위, 개인정보 노출 여부를 확인할 수 있을까?',
  goals: [
    '정답이 없는 AI 윤리 문제에 대해 이해관계자·근거·반론을 갖춘 논증을 구성할 수 있다.',
    '내 웹사이트를 윤리·저작권·개인정보 기준으로 점검하고 고칠 수 있다.',
    '짝의 사이트를 기준에 따라 점검하고 구체적으로 제안할 수 있다.',
    '개인 웹사이트 시연 발표의 구성을 계획한다.'
  ],
  slides: [
    {
      kicker: 'REVIEW', title: '지난 시간 복습', min: 4,
      html:
        '<p class="lead">지난 시간에는 <b>편향의 원인, 저작권·라이선스, 개인정보·책임성, 딥페이크</b>를 다루고 내 <b>AI 사용 원칙</b>을 정했어요.</p>' +
        '<div class="panel"><h3>🧭 오늘 할 일</h3><ol><li>토론: 정답 없는 AI 문제</li><li>내 사이트 <b>점검 → 고치기 → 다시 배포</b></li><li>짝과 교차 점검, 시연 발표 계획</li></ol></div>',
      widget: {
        type: 'ox',
        items: [
          { q: '전체 정확도가 높으면 특정 집단에 대한 편향은 없다고 볼 수 있다.', a: 'X', e: '평균은 집단 간 차이를 가려요. 집단별 성능을 따로 봐야 해요.' },
          { q: 'CC BY-ND 사진은 저작자를 표시하면 잘라 내거나 색을 바꿔 써도 된다.', a: 'X', e: 'ND(변경금지)는 원본 그대로만 이용할 수 있어요.' },
          { q: '사람의 창작적 기여 없이 AI가 생성한 이미지는 저작물로 보호받기 어렵다.', a: 'O', e: '저작권법상 저작물은 “인간의 사상 또는 감정을 표현한 창작물”이에요.' },
          { q: 'Git 저장소에서 개인정보가 든 파일을 삭제하고 커밋하면, 이전 커밋 이력에서도 사라진다.', a: 'X', e: '이전 커밋에 그대로 남아요. 공개 저장소라면 누구나 이력에서 볼 수 있으니 처음부터 올리지 않는 것이 원칙이에요.' }
        ]
      }
    },
    {
      kicker: 'DISCUSSION', title: '토론: 여러분의 생각은?', min: 12,
      html:
        '<p class="lead">정답이 하나로 정해지지 않은 문제들이에요. 모둠별로 하나를 골라 논증을 구성하고, 주제별로 한 조씩 1분 발표해요.</p>' +
        '<div class="flow">' +
        '<div class="box">🙋 입장</div><span class="arr">→</span>' +
        '<div class="box">👥 이해관계자<small>누가 이익·피해를 보나</small></div><span class="arr">→</span>' +
        '<div class="box">📌 근거 2개<small>사실 1 + 원칙 1</small></div><span class="arr">→</span>' +
        '<div class="box">🤔 반론과 재반박</div><span class="arr">→</span>' +
        '<div class="box">✍️ 조건부 결론</div></div>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 4, hint: '눌러서 생각할 거리 보기 👆',
        items: [
          { icon: '🚜', front: '자율주행 농기계의 사고', back: '자율주행 트랙터가 농로에서 사고를 냈다면 제조사·소프트웨어 개발사·운용 농민 중 <b>누가, 어떤 근거로</b> 책임져야 할까?' },
          { icon: '📡', front: '농업 데이터의 주인', back: '스마트팜 기업이 농가의 센서 데이터로 모델을 학습해 판매한다면 데이터와 수익은 누구의 것일까? 농가는 <b>어떤 조건</b>을 요구할 수 있을까?' },
          { icon: '📝', front: 'AI로 쓴 과제', back: '아이디어 탐색, 문장 교정, 초안 작성, 전체 작성 — <b>어디까지</b> 허용하고, 어떻게 공개하게 해야 할까?' },
          { icon: '🧑‍💼', front: 'AI 면접관', back: 'AI가 면접 영상으로 점수를 매긴다면 공정할까? 탈락자는 <b>설명을 요구하고 이의를 제기할 권리</b>가 있어야 할까?' }
        ]
      }
    },
    {
      kicker: 'CHECKLIST', title: '내 웹사이트 윤리·저작권 점검', min: 9,
      html:
        '<p class="lead">내 사이트를 열어 두고 <span class="hl">4가지</span>를 하나씩 확인해, 걸리는 곳을 기록해요.</p>' +
        '<table class="simple"><tr><th>점검 항목</th><th>확인할 질문</th></tr>' +
        '<tr><td>🖼️ 출처·라이선스</td><td>직접 만들었거나 사용이 허락된 자료인가? 출처를 적고 라이선스 조건(NC·ND·SA, 공공누리 유형)을 지켰나?</td></tr>' +
        '<tr><td>🏷️ AI 생성 표시</td><td>AI로 만든 이미지·글·차트에 “AI로 생성” 표시가 있나?</td></tr>' +
        '<tr><td>🔐 개인정보</td><td>전화번호·학번·주소·얼굴 사진이 동의 없이 들어가 있지 않나?</td></tr>' +
        '<tr><td>🔎 사실 확인</td><td>AI가 쓴 숫자·사례를 공식 자료로 확인했나?</td></tr></table>',
      widget: {
        type: 'ox', title: '이런 사이트, 괜찮을까요?',
        items: [
          { q: '검색으로 찾은 농장 사진을 출처 없이 내 사이트 첫 화면에 써도 된다.', a: 'X', e: '검색 결과의 사진도 대부분 저작권이 있어요. 직접 찍거나 AI로 만들거나, 사용이 허락된 자료를 쓰고 출처를 적어요.' },
          { q: 'AI로 만든 대표 이미지 아래에 “AI로 생성한 이미지”라고 적어 둔다.', a: 'O', e: '보는 사람이 실제 사진으로 오해하지 않도록 투명하게 밝혀요.' },
          { q: '만든 사람 소개에 연락하기 좋게 내 전화번호와 학번을 넣는다.', a: 'X', e: 'Public 사이트는 누구나 볼 수 있어요. 이름(또는 별명)과 한 줄 소개 정도만 적어요.' },
          { q: '공공누리 제1유형 통계로 AI가 새 그래프를 다시 그려 줬다면, 원자료 출처는 적지 않아도 된다.', a: 'X', e: '제1유형도 출처 표시가 이용 조건이에요. 다시 그린 차트에도 원자료 출처를 적고, 수치가 원자료와 일치하는지 확인해요.' }
        ]
      }
    },
    {
      kicker: 'FOOTER', title: '사이트 맨 아래 “AI 사용·출처 안내” 만들기', min: 7,
      html:
        '<p class="lead">사이트 맨 아래에 <span class="hl">AI 사용·출처 안내</span>를 넣으면 점검 항목 여러 개가 한 번에 해결돼요. 지난 시간 정한 <b>AI 사용 원칙</b>도 함께 적어요.</p>' +
        '<div class="panel"><h3>🏷️ 안내 예시</h3><p class="small" style="margin:0">🤖 대표 이미지는 생성형 AI로 만들었고, 소개 글은 AI 초안을 제가 고쳐 썼어요.<br>📚 자료 출처: ○○기관 △△ 통계(2026)<br>📷 사진: □□기관, 공공누리 제1유형</p></div>',
      widget: {
        type: 'prompt', title: '🧩 안내 구역 요청 만들기',
        template: '내 웹사이트 맨 아래에 넣을 “AI 사용·출처 안내” 구역을 HTML &lt;footer&gt; 코드로 만들어 줘. {ai} {src} {style}',
        fields: [
          { key: 'ai', label: 'AI 사용', options: ['어떤 결과물을 어떤 AI로 만들었는지 적을 자리를 만들어 줘.', '내 AI 사용 원칙 3가지와 대표 프롬프트 예시를 적을 자리를 만들어 줘.'] },
          { key: 'src', label: '출처', options: ['자료 출처는 “기관 이름 · 자료 이름 · 연도” 형식의 목록으로 해 줘.', '사진 출처와 라이선스(예: 공공누리, CC BY)를 적을 자리도 넣어 줘.'] },
          { key: 'style', label: '디자인', options: ['작은 글씨로 깔끔하게, 사이트 색과 어울리게 해 줘.', '눌러서 펼쳐 볼 수 있게 만들어 줘.'] }
        ]
      }
    },
    {
      kicker: 'FIX-UP', title: '점검 결과 고치고 다시 배포하기', min: 10,
      html:
        '<p class="lead">점검에서 찾은 문제를 <b>지금 바로</b> 고쳐요. 앞에서 만든 <span class="hl">안내 구역</span>도 함께 붙여 넣어요.</p>' +
        '<div class="callout warn">다시 올릴 때도 파일 이름은 <b>index.html</b> 그대로 두고, 이미지 이름을 바꿨다면 코드 속 경로도 함께 바꿔요. 이미 커밋한 개인정보는 이력에 남으므로, 심각하면 저장소를 새로 만드는 것도 방법이에요.</div>' +
        '<div class="callout ok">고친 뒤에는 다음 장에서 짝과 주소를 바꿔 <b>서로 점검</b>해요.</div>',
      widget: {
        type: 'steps', intro: '걸린 곳이 많으면 개인정보 → 출처 → AI 표시 순으로 급한 것부터 고쳐요.',
        steps: [
          { icon: '📝', title: '문제 목록', body: '4가지 점검 항목에서 걸린 곳을 한 줄씩 적어요.' },
          { icon: '🛠️', title: '고치기', body: '출처 없는 사진은 바꾸거나 출처를 적고, 개인정보는 지워요. 앞에서 만든 <b>AI 사용·출처 안내</b>를 맨 아래에 붙여 넣어요.' },
          { icon: '⬆️', title: '다시 올리기', body: '같은 이름(index.html)으로 다시 올리거나 ✏️ 아이콘으로 고친 뒤, “이미지 출처 추가, 연락처 삭제”처럼 수정 내용을 담은 메시지로 <b>Commit</b> → 1~2분 뒤 반영돼요.' },
          { icon: '📱', title: '휴대폰 확인', body: '공개 주소를 휴대폰으로 열어 고친 부분이 반영됐는지, 깨진 곳은 없는지 확인해요.' }
        ]
      }
    },
    {
      kicker: 'PEER CHECK', title: '짝 사이트 교차 점검', min: 7,
      html:
        '<p class="lead">짝과 주소를 바꿔 휴대폰으로 열고, 평가표로 <span class="hl">점검 항목</span>을 확인해 줘요.</p>' +
        '<div class="panel"><h3>💬 꼭 남길 것</h3><ul><li>👍 좋은 점 1개 — 위치와 이유</li><li>💡 발표 전에 고칠 점 1개 — 위치, 문제, 제안하는 수정 방법</li></ul></div>' +
        '<p class="small muted">별 개수보다 <b>근거가 있는 구체적 제안</b>이 더 도움이 돼요.</p>',
      widget: {
        type: 'rubric',
        items: [
          { t: '🖼️ 출처·라이선스', d: '자료마다 출처가 있고, 라이선스 조건(BY·NC·ND·SA, 공공누리 유형)을 지켰는가?' },
          { t: '🏷️ AI 사용 공개', d: 'AI로 만든 결과물에 표시가 있고, 사용한 AI와 사람이 수정한 범위가 드러나는가?' },
          { t: '🔐 개인정보', d: '전화번호·학번·얼굴 사진 등 식별 가능한 정보가 동의 없이 노출되지 않았는가?' },
          { t: '🔎 사실 확인', d: '숫자·사례에 출처가 있고, 원자료와 일치하는가?' },
          { t: '📱 반응형·접근성', d: '휴대폰 폭에서 깨지지 않고, 이미지에 alt가 있으며 글자 대비가 충분한가?' }
        ]
      }
    },
    {
      kicker: '🎤 PLAN', title: '내 웹사이트 시연 계획 세우기', min: 6,
      html:
        '<p class="lead">26~27회차 발표는 <span class="hl">내 웹사이트를 직접 열어 시연</span>해요. 1인당 <b>시연 2~4분 + 질문 1분</b>(수강 인원에 따라 정해요).</p>' +
        '<div class="panel"><h3>📋 발표 전 체크</h3><ul><li>보여 줄 구역 순서 정하기</li><li>인터넷이 끊길 때를 대비해 <b>화면 캡처</b> 준비</li><li>AI 결과물, 대표 프롬프트, <b>검증 근거</b>(대조한 자료, 수정 전후) 미리 표시</li></ul></div>',
      widget: {
        type: 'steps', flow: true, intro: '시연 3분 기준이에요. 4분이면 결과물을 더 보여 주고, 2분이면 각 단계를 한두 문장으로 줄여요.',
        steps: [
          { icon: '❓', title: '문제 30초', body: '첫 화면을 보여 주며 대상 사용자와 문제, 그 중요성을 보여 주는 근거 자료 1개를 제시해요.' },
          { icon: '🤖', title: 'AI 활용 40초', body: '어떤 AI를 왜 골랐는지, 대표 <b>프롬프트</b>와 사람이 수정한 부분을 설명해요.' },
          { icon: '🎁', title: '결과물 1분', body: 'AI 결과물(차트·이미지·영상·자동화)을 직접 보여 주고, 그 결과를 어떻게 <b>검증</b>했는지 함께 말해요.' },
          { icon: '⚠️', title: '한계·윤리 30초', body: 'AI가 틀린 점, 데이터의 한계, 점검하며 고친 점(출처·AI 표시·개인정보)을 말해요.' },
          { icon: '💬', title: '배운 점 20초', body: '다음에 다시 한다면 무엇을, 왜 바꿀지로 마무리해요.' }
        ]
      }
    }
  ],
  summary: [
    '정답 없는 문제는 <b>입장 → 이해관계자 → 근거 → 반론·재반박 → 조건부 결론</b>으로 논증한다',
    '<b>내 사이트 점검</b>: 출처·라이선스 · AI 사용 공개 · 개인정보 · 사실 확인 → 고쳐서 다시 배포',
    '사이트 맨 아래 <b>AI 사용·출처 안내</b>로 투명하게 밝히기, 커밋한 개인정보는 이력에 남는다',
    '발표는 <b>1인당 시연 2~4분 + 질문 1분</b>: 문제(근거) → AI 활용 → 결과물(검증) → 한계 → 배운 점'
  ],
  exit: '짝 사이트 점검에서 발견한 문제 한 가지와 그 근거, 내가 발표 전에 고칠 점 한 가지는?',
  homework: '26회차부터 개인 웹사이트 발표입니다. <b>내 웹사이트를 직접 열어 시연</b>하는 방식이에요(1인당 시연 2~4분 + 질문 1분). 사이트 주소를 확인하고, 오늘 받은 제안을 반영한 뒤 문제 → AI 활용 → 결과물 → 한계 → 배운 점 순서로 시연 연습을 해 오세요.'
},

/* ===================== 26회차 ===================== */
{
  n: 26, part: 'Ⅳ', title: '종합 프로젝트 발표 1부',
  subtitle: '내 웹사이트를 직접 열어 시연합니다',
  tags: ['🎤 발표', '🌐 시연', '⭐ 평가'],
  hook: '동료들은 어떤 문제를, 어떤 AI로, 어떤 근거를 들어 해결했을까?',
  goals: [
    'AI를 활용한 프로젝트의 문제·방법·결과·검증·한계를 웹사이트 시연으로 논리적으로 발표할 수 있다.',
    '동료의 웹사이트와 발표를 평가 기준에 따라 평가하고, 근거를 묻는 질문을 할 수 있다.',
    'AI 활용의 한계와 개선점을 스스로 돌아볼 수 있다.'
  ],
  slides: [
    {
      kicker: 'GUIDE', title: '발표는 이렇게 구성해요', min: 3,
      html: '<p class="lead">발표는 슬라이드 대신 <b>내 웹사이트 주소를 열어 직접 시연</b>해요. 1인당 시간은 <b>수강 인원</b>에 맞춰 정해요.</p>' +
        '<table class="simple"><tr><th>수강 인원</th><th>1부 (26회차)</th><th>2부 (27회차)</th><th>1인당</th></tr>' +
        '<tr><td>~18명</td><td>10명</td><td>나머지</td><td>시연 4분 + 질문 1분</td></tr>' +
        '<tr><td>19~22명</td><td>12명</td><td>나머지</td><td>시연 3분 + 질문 1분</td></tr>' +
        '<tr><td>23~30명</td><td>16명</td><td>나머지</td><td>시연 2분 + 질문 1분</td></tr></table>',
      layout: 'stack',
      widget: {
        type: 'steps', flow: true,
        steps: [
          { icon: '❓', title: '문제', body: '첫 화면을 보여 주며: 누구의 어떤 문제인가요? 그 중요성을 보여 주는 근거 자료(출처 포함)는?' },
          { icon: '🤖', title: 'AI 활용', body: '어떤 AI 도구를, 왜, 어떻게 썼나요? 대표 프롬프트와 사람이 수정한 부분을 밝혀 주세요.' },
          { icon: '🎁', title: '결과물·검증', body: 'AI 결과물(차트·이미지·영상·자동화)을 직접 보여 주고, 그 정확성을 어떻게 확인했는지 설명해 주세요.' },
          { icon: '⚠️', title: '한계', body: 'AI의 오류, 데이터의 한계, 윤리·저작권 점검에서 고친 점은?' },
          { icon: '💬', title: '배운 점', body: '다음에 다시 한다면 무엇을, 왜 바꾸겠어요?' }
        ]
      }
    },
    {
      kicker: 'ORDER', title: '발표 순서 정하기', min: 2,
      html:
        '<p class="lead">오른쪽 칸에 <b>오늘 발표할 사람</b>을 한 줄에 하나씩 적고 [순서 섞기]를 눌러요. (예시 ‘1번, 2번…’은 학생 이름이나 번호로 바꿔요)</p>' +
        '<div class="panel"><h3>📋 발표 전 체크</h3><ul><li>내 <b>웹사이트 주소</b> 열어 두기 (휴대폰 화면도 준비)</li><li>보여 줄 구역·AI 결과물 순서 정하기</li><li>인터넷이 안 될 때를 대비한 화면 캡처</li></ul></div>' +
        '<div class="callout">청중은 평가표를 열어 두고, 발표마다 근거를 묻는 질문을 하나씩 준비해요.</div>',
      widget: { type: 'picker', names: ['1번', '2번', '3번', '4번', '5번', '6번', '7번', '8번', '9번', '10번'] }
    },
    {
      kicker: 'TIMER', title: '발표 타이머', min: 50, minText: '50분 (개인 시연 + 질문)',
      html: '<p class="small" style="margin:0">시연 시작과 함께 [시작]을 누르세요(기본 3분, 인원표에 맞춰 2~4분 선택). 시연이 끝나면 [다시]를 누르고 질문 시간 <b>1분</b>을 골라 이어서 써요.</p>',
      layout: 'stack',
      widget: { type: 'timer', minutes: [1, 2, 3, 4], def: 3 }
    },
    {
      kicker: 'PEER REVIEW', title: '동료 평가표', minText: '발표 중',
      html:
        '<p class="lead">각 항목을 <b>별 1~5개</b>로 평가해요. 발표뿐 아니라 <span class="hl">웹사이트 자체</span>도 함께 보고, 점수에는 근거가 되는 관찰을 붙여요.</p>' +
        '<div class="panel"><h3>💬 피드백 한 줄 쓰기</h3><ul><li>👍 강점: “○○ 구역의 차트가 출처와 함께 제시되어 문제의 규모가 분명했다”</li><li>💡 제안: “AI가 쓴 수치를 어떤 자료와 대조했는지 한 줄 추가하면 좋겠다”</li></ul></div>',
      widget: { type: 'rubric', items: window.__RUBRIC_WEB }
    },
    {
      kicker: 'Q&A', title: '좋은 질문 카드', minText: '발표 중',
      html: '<p class="lead">질문이 떠오르지 않으면 카드를 눌러 참고하세요. 좋은 질문은 <span class="hl">주장과 근거 사이의 빈틈</span>을 정중하게 짚어요.</p>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 3, hint: '눌러서 질문 보기 👆',
        items: [
          { icon: '🧰', front: '도구 선택', back: '“여러 AI 도구 중에서 왜 그것을 골랐나요? 다른 도구와 비교한 결과가 있나요?”' },
          { icon: '🐞', front: 'AI의 오류', back: '“AI가 틀리거나 그럴듯하게 지어낸 결과가 있었나요? 어떻게 발견하고 고쳤나요?”' },
          { icon: '🔎', front: '검증 방법', back: '“사이트에 있는 수치 하나를 골라, 그것이 맞는지 어떤 자료로 확인했는지 설명해 줄 수 있나요?”' },
          { icon: '⚖️', front: '윤리', back: '“사용한 자료의 라이선스 조건과 개인정보 노출 여부는 어떻게 확인했나요?”' },
          { icon: '🌍', front: '실제 적용', back: '“대상 사용자가 실제로 쓰려면 무엇이 더 필요할까요? 정적 사이트라는 제약은 어떻게 보완할까요?”' },
          { icon: '📏', front: '한계', back: '“결과가 틀렸을 때 사용자가 입을 수 있는 피해는 무엇이고, 사이트에서 그 한계를 어떻게 알리고 있나요?”' }
        ]
      }
    }
  ],
  summary: [
    '발표 구조: <b>문제(근거) → AI 활용(공개) → 결과물(검증) → 한계 → 배운 점</b>, 웹사이트를 직접 열어 시연',
    '평가는 발표와 <b>웹사이트 자체</b>를 함께, 점수에는 <b>근거가 되는 관찰</b>을 붙인다',
    '좋은 질문은 주장과 근거의 빈틈을 짚어 발표자와 청중 모두의 이해를 넓힌다'
  ],
  exit: '오늘 시연 중 AI 활용이 가장 설득력 있었던 사이트와, 평가 기준에 비춘 그 근거는?',
  homework: '27회차 발표자는 오늘 받은 피드백을 반영해 <b>내 웹사이트와 시연</b>을 다듬어 오세요. 오늘 발표한 사람도 받은 제안을 사이트에 반영해 두세요.'
},

/* ===================== 27회차 ===================== */
{
  n: 27, part: 'Ⅳ', title: '종합 프로젝트 발표 2부',
  subtitle: '나머지 수강생의 웹사이트 시연, 그리고 한 학기 돌아보기',
  tags: ['🎤 발표', '🌐 시연', '🎓 마무리'],
  hook: '한 학기 전과 비교해, AI의 출력을 판단하는 기준이 어떻게 달라졌을까?',
  goals: [
    '내 웹사이트를 시연하고, 근거를 갖춘 피드백을 주고받는다.',
    '한 학기 동안 배운 AI 개념을 파트별로 연결해 정리할 수 있다.',
    '앞으로 전공 공부와 실무에서 AI를 활용·검증할 나만의 계획을 세운다.'
  ],
  slides: [
    {
      kicker: 'ORDER', title: '2부 발표 순서', min: 2,
      html:
        '<p class="lead">1부와 같은 방식으로 <b>내 웹사이트를 열어 시연</b>해요: <b>문제 → AI 활용 → 결과물 → 한계 → 배운 점</b> (1인당 시간도 1부와 같아요)</p>' +
        '<div class="panel"><h3>📋 오늘의 진행</h3><ol><li>발표 순서 정하기</li><li>개인 시연 + 질의응답</li><li>동료 평가</li><li>한 학기 돌아보기</li></ol></div>',
      widget: { type: 'picker', names: ['11번', '12번', '13번', '14번', '15번', '16번', '17번', '18번', '19번', '20번'] }
    },
    {
      kicker: 'TIMER', title: '발표 타이머', min: 40, minText: '40분 (개인 시연 + 질문)',
      html: '<p class="small" style="margin:0">시연 시작과 함께 [시작]을 누르세요(기본 3분, 1부와 같은 시간). 시연이 끝나면 [다시]를 누르고 질문 시간 <b>1분</b>을 골라 이어서 써요.</p>',
      layout: 'stack',
      widget: { type: 'timer', minutes: [1, 2, 3, 4], def: 3 }
    },
    {
      kicker: 'PEER REVIEW', title: '동료 평가표', minText: '발표 중',
      html:
        '<p class="lead">1부와 같은 기준으로 <b>발표와 웹사이트</b>를 함께 평가해요.</p>' +
        '<div class="panel"><h3>💬 피드백 한 줄 쓰기</h3><ul><li>👍 강점 하나 — 어느 평가 항목에서, 무엇을 근거로</li><li>💡 개선점 하나 — 위치와 구체적인 방법</li></ul></div>' +
        '<div class="callout ok">🏆 마지막에 <b>“AI 활용상”, “아이디어상”, “웹사이트상”</b>을 함께 선정해요. 추천할 때는 평가 항목에 근거한 이유를 한 문장으로 밝혀요.</div>',
      widget: { type: 'rubric', items: window.__RUBRIC_WEB }
    },
    {
      kicker: 'REVIEW', title: '한 학기 돌아보기', min: 8,
      html:
        '<p class="lead">파트별 카드를 눌러 한 학기의 핵심 개념을 확인하세요.</p>' +
        '<div class="panel"><h3>👥 짝과 정리하기</h3><ul><li>내 웹사이트에 쓴 개념·기술을 파트별로 연결하기</li><li>한 학기 동안 AI 출력이 틀렸던 사례 하나와, 그것을 발견한 방법</li><li>내 전공(물·농업기계·생물시스템)에서 AI를 적용할 문제 하나와 평가 지표</li></ul></div>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 4, hint: '눌러서 키워드 보기 👆',
        items: [
          { icon: '🧭', front: 'Ⅰ 개요 (1~5회차)', back: 'AI의 정의 · AI ⊃ ML ⊃ DL · 지도·비지도·강화학습 · 판단 vs 생성 모델 · <b>데이터의 품질과 대표성</b>' },
          { icon: '🧠', front: 'Ⅱ 모델 (6~11회차)', back: '인공 뉴런 · <b>순전파·손실·경사 하강법·역전파</b> · 과적합과 데이터 분할 · 트랜스포머 · LLM · AI 에이전트' },
          { icon: '🛠️', front: 'Ⅲ 적용 (12~19회차)', back: '데이터 분석 · 상관 vs 인과 · 이미지 인식·생성 · 영상 인식·생성 · <b>MCP 자동화</b>' },
          { icon: '🚀', front: 'Ⅳ 응용 (20~27회차)', back: '웹·Git·정적 호스팅 · 피드백 제어 · RMSE · <b>정밀도·재현율</b> · 편향·저작권·책임성 · 개인 프로젝트 웹사이트' }
        ]
      }
    },
    {
      kicker: 'NEXT', title: '앞으로의 나와 AI', min: 5,
      html:
        '<div class="big-q">AI는 나를 대신하는 존재가 아니라,<br>나를 더 멀리 가게 하는 도구입니다.</div>' +
        '<div class="cards c3">' +
        '<div class="card accent"><span class="ic">🔁</span><h4>매일 조금씩</h4><p>공부·일에서 AI를 작게라도 꾸준히 써 보기</p></div>' +
        '<div class="card accent"><span class="ic">🔎</span><h4>의심하고 확인</h4><p>AI의 답을 그대로 믿지 않고 검증하기</p></div>' +
        '<div class="card accent"><span class="ic">🤝</span><h4>바르게 쓰기</h4><p>저작권·개인정보·공정성을 지키기</p></div></div>',
      widget: {
        type: 'ox', title: '✔ 마지막 OX 퀴즈',
        items: [
          { q: '정상 95%·병 5%인 데이터에서 정확도 95%를 얻은 진단 모델은 쓸모 있는 모델이다.', a: 'X', e: '23회차 — 모두 “정상”이라 답해도 95%예요. 재현율·정밀도를 함께 봐야 해요.' },
          { q: '학습 데이터에서 오차가 0이면 새 데이터에서도 반드시 잘 맞힌다.', a: 'X', e: '8회차 — 과적합일 수 있어요. 학습에 쓰지 않은 검증·시험 데이터로 평가해야 해요.' },
          { q: 'GitHub Pages 같은 정적 호스팅만으로도 방문자 의견을 서버에 저장하는 게시판을 만들 수 있다.', a: 'X', e: '21회차 — 정적 호스팅은 파일을 그대로 보낼 뿐, 서버에서 저장·처리하지 않아요.' },
          { q: 'AI 결과를 근거로 내린 결정이라도, 그 결과를 채택한 사람은 근거와 확인 과정을 설명할 책임이 있다.', a: 'O', e: '24회차 — AI는 책임 주체가 될 수 없어요(책임성).' }
        ]
      }
    }
  ],
  summary: [
    'AI는 <b>데이터에서 패턴을 학습해</b> 확률적으로 판단·생성하는 도구 — 출력은 항상 검증 대상이다',
    'AI를 잘 쓰는 사람 = <b>명확한 요청(프롬프트)</b> + <b>지표와 자료로 검증하는 습관</b> + <b>책임 있는 사용</b>',
    '한 학기 동안 만든 내 웹사이트는 나의 포트폴리오가 된다'
  ],
  exit: '내 전공 분야에서 AI로 풀어 보고 싶은 문제 하나와, 그 결과를 평가할 지표(예: RMSE, 재현율)는?'
}
);
