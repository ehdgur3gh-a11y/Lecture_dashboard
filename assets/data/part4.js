/* 파트 Ⅳ 응용 — 20~27회차 */
(function () {
  var EX_BASIC =
    '<!doctype html>\n<html lang="ko">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>나의 첫 웹페이지</title>\n</head>\n<body>\n' +
    '  <h1>안녕하세요! 👋</h1>\n  <p>저는 <b>AI 수업</b>을 듣고 있어요.</p>\n  <ul>\n    <li>좋아하는 것: 딸기</li>\n    <li>관심 분야: 스마트팜</li>\n  </ul>\n' +
    '  <a href="https://github.com">깃허브 가기</a>\n</body>\n</html>';
  var EX_CARD =
    '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<style>\n  body { font-family: sans-serif; background: #eef4ff; display: grid; place-items: center; min-height: 90vh; margin: 0; }\n' +
    '  .card { background: white; padding: 24px 28px; border-radius: 16px; box-shadow: 0 8px 24px #0002; text-align: center; }\n' +
    '  .card h1 { margin: 8px 0 4px; color: #2b59e8; }\n  .emoji { font-size: 56px; }\n</style>\n</head>\n<body>\n  <div class="card">\n' +
    '    <div class="emoji">🧑‍🌾</div>\n    <h1>홍길동</h1>\n    <p>스마트팜을 공부하는 학생</p>\n    <p>💬 한 줄 소개를 여기에</p>\n  </div>\n</body>\n</html>';
  var EX_FARM =
    '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<style>\n  body { font-family: sans-serif; margin: 0; }\n' +
    '  header { background: #2e8b3d; color: white; padding: 20px; text-align: center; }\n  section { padding: 16px 20px; }\n' +
    '  button { background: #ef6c24; color: white; border: 0; padding: 10px 18px; border-radius: 8px; font-size: 16px; }\n</style>\n</head>\n<body>\n' +
    '  <header><h1>🍅 햇살농장</h1><p>매일 아침 수확하는 신선한 토마토</p></header>\n  <section>\n    <h2>우리 농장 자랑</h2>\n    <p>스마트팜 센서로 온도와 습도를 관리해요.</p>\n' +
    '    <button onclick="this.textContent=\'주문 완료! 감사합니다\'">주문하기</button>\n  </section>\n</body>\n</html>';
  window.__EX = { '기본 구조': EX_BASIC, '자기소개 카드': EX_CARD, '농장 홍보': EX_FARM };

  /* CSS 미니 실습용 예시 */
  var CSS_TEXT =
    '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<style>\n  /* 대상 { 속성: 값; } */\n' +
    '  body { font-family: sans-serif; padding: 20px; }\n  h1 { color: #2e8b3d; font-size: 40px; }\n  p { color: #555; font-size: 18px; }\n' +
    '  .point { background: #fff3b0; font-weight: bold; }\n</style>\n</head>\n<body>\n' +
    '  <h1>🍓 딸기 하우스</h1>\n  <p>오늘 하우스 온도는 <span class="point">24℃</span>예요.</p>\n  <p>위쪽 CSS의 색 코드와 숫자를 바꿔 보세요!</p>\n</body>\n</html>';
  var CSS_BOX =
    '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<style>\n  body { font-family: sans-serif; background: #f3f7ee; padding: 24px; }\n' +
    '  .box {\n    background: white;\n    padding: 20px;              /* 안쪽 여백 */\n    border: 3px solid #2e8b3d;  /* 테두리 */\n' +
    '    border-radius: 12px;        /* 둥근 모서리 */\n    box-shadow: 0 6px 16px #0002;\n  }\n</style>\n</head>\n<body>\n' +
    '  <div class="box">\n    <h2>🌱 오늘의 생육 일지</h2>\n    <p>토마토 두 번째 꽃송이가 피었어요.</p>\n  </div>\n</body>\n</html>';
  var CSS_FLEX =
    '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<style>\n  body { font-family: sans-serif; padding: 20px; }\n' +
    '  .row { display: flex; gap: 12px; flex-wrap: wrap; }  /* 나란히 놓기 */\n' +
    '  .card { flex: 1; min-width: 80px; background: #eef4ff; padding: 14px; border-radius: 12px; text-align: center; }\n' +
    '  .card b { display: block; font-size: 28px; color: #2b59e8; }\n</style>\n</head>\n<body>\n  <h2>📡 하우스 센서</h2>\n  <div class="row">\n' +
    '    <div class="card">🌡️ 온도<b>24℃</b></div>\n    <div class="card">💧 습도<b>65%</b></div>\n    <div class="card">🌿 토양 수분<b>55%</b></div>\n  </div>\n</body>\n</html>';
  window.__EX_CSS = { '글자 색·크기': CSS_TEXT, '상자 꾸미기': CSS_BOX, '나란히 배치': CSS_FLEX };

  /* 발표(26·27회차) 공통 평가표 */
  window.__RUBRIC_WEB = [
    { t: '문제와 근거', d: '누구의 어떤 문제인지 분명하고, 출처가 있는 자료로 왜 중요한지 보여 줬나요?' },
    { t: 'AI 사용 공개', d: '어떤 AI를 왜 썼는지, 대표 프롬프트와 직접 고친 부분, 자료 출처를 밝혔나요?' },
    { t: 'AI 결과 확인', d: 'AI가 틀린 곳이 없는지 공식 자료와 비교하는 등 어떻게 확인했는지 보여 줬나요?' },
    { t: '웹사이트 완성도', d: '주소가 열리고, 구역이 잘 나뉘어 있고, 휴대폰에서도 잘 보이나요?' },
    { t: '한계와 전달', d: 'AI와 내 작업의 한계를 솔직히 말하고, 시간 안에 순서대로 시연했나요?' }
  ];
})();

window.LESSONS.push(
/* ===================== 20회차 ===================== */
{
  n: 20, part: 'Ⅳ', title: 'HTML·CSS와 AI 코딩',
  subtitle: '웹페이지가 전달되는 과정, HTML·CSS·JS의 역할, AI가 만든 코드 검토하기',
  tags: ['💻 실습', '🤖 AI 코딩', '🌐 프로젝트'],
  hook: '주소창에 주소를 입력하면, 화면이 뜨기까지 무슨 일이 일어날까?',
  goals: [
    '브라우저가 서버에 파일을 요청하고 받아서 화면에 보여 주는 과정을 설명할 수 있다.',
    'HTML(구조)·CSS(모양)·JavaScript(동작)의 역할을 구분하고, AI가 만든 코드에서 글자·색·링크 주소를 찾아 바꿀 수 있다.',
    'AI가 만든 페이지를 요구 사항 대조·휴대폰 확인·구역별 설명 요청·개인정보 확인으로 검토하고, 대화로 수정할 수 있다.',
    '내 웹사이트의 첫 화면 시안을 AI와 함께 만든다.'
  ],
  slides: [
    {
      kicker: 'VIDEO', title: '영상으로 만나는 코딩과 HTML', min: 6, minText: '약 6분 (영상)',
      html:
        '<p class="lead">화면이 둘로 나뉘어요. <b>사람이 하는 일</b>과 <b>기계가 하는 일</b>을 구분하며 보세요.</p>' +
        '<p class="muted small" style="margin:0">출처: 생활코딩 「WEB1」 · 5분 39초</p>',
      layout: 'split-r',
      widget: [
        { type: 'video', url: 'https://youtu.be/MLXlXCwA0T4', title: '생활코딩 WEB1: 코딩과 HTML', file: 'part4.js' },
        {
          type: 'reveal', left: true, cols: 1, hint: '영상을 본 뒤 눌러서 확인 👆', tap: '볼 것 확인',
          items: [
            { icon: '➡️', front: '코드와 웹페이지는 어떤 사이인가요?', back: '사람이 쓴 <b>코드가 원인</b>, 화면에 보이는 <b>웹페이지가 결과</b>예요. 코드를 고치면 화면이 바뀌어요.' },
            { icon: '🧱', front: '왜 HTML을 먼저 배우면 좋은가요?', back: '<b>쉽고</b>, 우리가 매일 보는 웹페이지를 만드는 <b>중요한</b> 언어라서예요. 함께 쓰는 CSS와 자바스크립트는 다음 화면에서 만나요.' }
          ]
        }
      ]
    },
    {
      kicker: 'CONCEPT', title: '웹의 구조: 요청·응답과 3가지 언어', min: 4,
      html:
        '<div class="flow">' +
        '<div class="box">💻 브라우저<small>내 컴퓨터·휴대폰</small></div><span class="arr">→</span>' +
        '<div class="box">요청<small>“index.html을 보내 주세요”</small></div><span class="arr">→</span>' +
        '<div class="box">🖥️ 웹 서버<small>파일을 보관·전송</small></div><span class="arr">→</span>' +
        '<div class="box">응답<small>파일을 보내 줌</small></div><span class="arr">→</span>' +
        '<div class="box">화면 표시<small>파일을 읽어 그림</small></div></div>' +
        '<div class="cards c3">' +
        '<div class="card accent"><span class="ic">🦴</span><h4>HTML</h4><p><b>구조</b>: 내용마다 “제목·문단·이미지·링크” 같은 태그(이름표)를 붙여요.</p></div>' +
        '<div class="card accent"><span class="ic">👕</span><h4>CSS</h4><p><b>모양</b>: “어떤 대상을 { 어떤 모양으로 }”. 예: <code>h1 { color: green; }</code></p></div>' +
        '<div class="card accent"><span class="ic">🏃</span><h4>JavaScript</h4><p><b>동작</b>: 버튼을 누르는 것 같은 행동에 반응해 내용을 바꿔요.</p></div></div>' +
        '<table class="simple"><tr><th>태그</th><th>의미</th><th>예시</th></tr>' +
        '<tr><td><code>&lt;h1&gt;</code></td><td>가장 큰 제목</td><td><code>&lt;h1&gt;햇살농장&lt;/h1&gt;</code></td></tr>' +
        '<tr><td><code>&lt;p&gt;</code></td><td>문단</td><td><code>&lt;p&gt;안녕하세요&lt;/p&gt;</code></td></tr>' +
        '<tr><td><code>&lt;img&gt;</code></td><td>이미지 + 설명(alt)</td><td><code>&lt;img src="tomato.jpg" alt="익은 토마토"&gt;</code></td></tr>' +
        '<tr><td><code>&lt;a&gt;</code></td><td>링크</td><td><code>&lt;a href="주소"&gt;가기&lt;/a&gt;</code></td></tr></table>' +
        '<p class="small muted">대부분 여는 태그와 닫는 태그(<code>/</code>가 붙은 것)가 짝을 이뤄요. <code>&lt;img&gt;</code>는 닫는 태그가 없어요. 파일이 없으면 “404” 오류 화면이 떠요.</p>',
      layout: 'stack'
    },
    {
      kicker: 'HANDS-ON', title: '직접 고쳐 보는 HTML', min: 10,
      html: '<p class="small" style="margin:0">코드를 처음부터 쓰는 것이 목표가 아니라, AI가 만든 코드에서 <b>바꿀 곳을 찾아 고치는 것</b>이 목표예요. 먼저 <b>‘기본 구조’</b> 예시를 고친 뒤 [▶ 실행](Ctrl+Enter)으로 확인하세요. ① <code>&lt;h1&gt;</code>·<code>&lt;li&gt;</code> 이름표 사이의 글자를 내 주제로 바꾸기 ② 링크의 주소(<code>href="…"</code>)를 다른 주소로 바꾸기(<code>https://</code>까지 모두 써요. 미리보기 안에서는 다른 사이트가 안 열릴 수 있어요. 정상이에요) ③ 코드를 AI에게 붙여 넣고 “각 줄이 화면의 어느 부분인지 설명해 줘”라고 물은 뒤, 설명이 미리보기와 일치하는지 대조하기.</p>',
      layout: 'stack',
      widget: { type: 'editor', examples: window.__EX }
    },
    {
      kicker: 'CSS MINI', title: 'CSS 읽고 조정하기: 색·크기·배치', min: 9,
      html: '<p class="small" style="margin:0">CSS는 <code>대상 { 속성: 값; }</code> 형식의 <b>모양 규칙 목록</b>이에요. 값만 찾아 바꾸면 돼요. ① ‘글자 색·크기’ 예시에서 <code>h1</code>의 <code>color</code> 값 바꾸기(<code>green</code> 같은 이름이나 <code>#2e8b3d</code> 같은 색 코드) ② <code>font-size</code> 숫자 바꾸기 ③ 본문 색 <code>#555</code>를 <code>#bbb</code>로 바꿔 보기 — 배경과 색 차이가 작으면 읽기 어려워요 ④ ‘나란히 배치’ 예시의 <code>.row</code>의 중괄호 { } 안에 <code>flex-direction: column;</code> 넣기 — 카드가 세로로 쌓여 휴대폰 화면에 맞아요.</p>',
      layout: 'stack',
      widget: { type: 'editor', examples: window.__EX_CSS }
    },
    {
      kicker: 'AI CODING', title: 'AI에게 웹페이지 만들어 달라고 하기', min: 10,
      html:
        '<p class="lead">만들고 싶은 페이지를 <span class="hl">말로 설명</span>하면 AI가 HTML·CSS·JS 코드를 만들어 줘요. 목적·구성·조건이 구체적일수록 원하는 결과에 가까워져요.</p>' +
        '<ol><li>프롬프트를 복사해 AI(ChatGPT·Claude·Gemini 등)에 붙여 넣기</li><li>받은 코드를 편집기(20-4)에 붙여 넣어 실행 확인</li><li>문제를 구체적으로 지적하며 <b>대화로 수정</b> (예: “휴대폰에서 제목이 잘려. 글자 크기를 줄여 줘”)</li><li>메모장에 붙여 넣고 <code>index.html</code>로 저장 (파일 형식 <b>모든 파일</b>, 인코딩 <b>UTF-8</b>). 맥·태블릿은 AI에게 “index.html 파일로 만들어 줘”라고 요청</li></ol>',
      widget: {
        type: 'prompt', title: '🧩 웹페이지 요청 만들기',
        template: '{kind} 웹페이지를 HTML 파일 하나로 만들어 줘. {content} 디자인은 {style}. {cond}',
        fields: [
          { key: 'kind', label: '종류', options: ['나를 소개하는', '우리 농장을 홍보하는', '내 프로젝트를 소개하는'] },
          { key: 'content', label: '내용', options: ['이름, 관심 분야, 좋아하는 것을 넣어 줘.', '대표 상품 3개와 주문 버튼을 넣어 줘.', '문제, AI로 해결한 방법, 결과(AI 결과물을 넣을 자리 포함), 만든 사람 소개 순서로 구성해 줘.'] },
          { key: 'style', label: '디자인', options: ['밝고 깔끔하게', '자연 느낌의 초록색 위주로', '카드형 레이아웃으로, 글자와 배경의 색 대비가 충분하게'] },
          { key: 'cond', label: '조건', options: ['CSS와 JavaScript도 같은 파일 안에 넣고, 휴대폰 화면 폭에서도 깨지지 않게 해 줘(화면 폭 설정인 viewport 포함).', '구역을 header·section·footer로 나누고, 이미지에는 설명(alt)을 넣고, 구역마다 한글 주석을 달아 줘.'] }
        ]
      }
    },
    {
      kicker: 'CODE REVIEW', title: 'AI가 만든 페이지, 검토하고 쓰기', min: 7,
      html:
        '<p class="lead">AI가 만든 페이지는 그럴듯해 보여도 빠진 내용·오류·불필요한 코드를 포함할 수 있어요. 코드를 쓸 줄 몰라도 할 수 있는 <span class="hl">4가지 검토</span>로 배포 여부를 판단해요.</p>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">📋</span><h4>요구 사항 대조</h4><p>내가 요청한 구역·내용이 화면에 모두 있는지 체크리스트로 확인해요.</p></div>' +
        '<div class="card"><span class="ic">📱</span><h4>좁은 화면에서 확인</h4><p>브라우저 창을 <b>좁게 줄여</b> 글자가 잘리거나 겹치지 않는지 봐요. 배포한 뒤에는 휴대폰으로도 열어 봐요.</p></div>' +
        '<div class="card"><span class="ic">❓</span><h4>구역별 설명 요청</h4><p>“각 부분이 화면의 어디를 만드는지 설명해 줘”라고 묻고, 설명할 수 없는 부분은 쓰지 않아요.</p></div>' +
        '<div class="card"><span class="ic">🔐</span><h4>개인정보·외부 주소</h4><p>전화번호 같은 개인정보, 용도를 모르는 외부 주소가 들어 있지 않은지 찾아요.</p></div></div>',
      widget: {
        type: 'sort', q: '검토 결과, 이 상태로 배포해도 될까요?',
        bins: ['✅ 배포 가능', '🛠️ 고친 뒤 배포'],
        items: [
          { text: '요청한 “문제 · 해결 · 만든 사람” 구역 중 “만든 사람”이 빠져 있다', bin: 1, why: '요구 사항 대조에서 누락이 발견됐어요. AI에게 빠진 구역을 추가해 달라고 요청해요.' },
          { text: '휴대폰에서 열면 제목이 화면 밖으로 잘린다', bin: 1, why: '방문자 상당수는 휴대폰으로 봐요. 증상과 화면 폭을 구체적으로 알려 수정을 요청해요.' },
          { text: 'AI가 예시로 넣은 전화번호 자리에 내 실제 번호를 채워 넣었다', bin: 1, why: '공개 사이트는 누구나 볼 수 있고, 한번 올리면 기록에 남아요. 연락처는 넣지 않아요.' },
          { text: '각 구역에 대한 AI의 설명이 미리보기 화면과 일치했다', bin: 0, why: '구조를 이해한 상태라 이후 수정도 직접 요청할 수 있어요.' },
          { text: '처음 보는 외부 주소를 불러오는 줄이 있고, AI도 용도를 명확히 설명하지 못한다', bin: 1, why: '용도를 설명할 수 없는 외부 코드는 방문자 정보를 수집할 수도 있어요. 삭제를 요청해요.' },
          { text: '색과 글꼴이 내 취향과 조금 다르지만 요구 사항은 모두 충족한다', bin: 0, why: '취향 문제는 배포 후에도 개선할 수 있어요. 기능·내용·안전 문제와 구분해요.' }
        ]
      }
    },
    {
      kicker: '🌐 PROJECT', title: '내 첫 화면 시안 만들기', min: 10,
      html:
        '<p class="lead">내 웹사이트의 <span class="hl">첫 화면</span>을 AI와 함께 만들어요. 시안 2개를 만들어 비교하고, 선택 근거를 한 문장으로 적어요.</p>' +
        '<ol><li>프롬프트의 [내 주제]를 바꿔 AI에게 요청</li><li>받은 코드를 편집기(20-4)에서 실행·검토</li><li>더 나은 시안 1개를 골라, 문제 위치와 원하는 결과를 구체적으로 지적하며 <b>1회 이상</b> 수정</li><li><code>index.html</code>로 저장</li></ol>' +
        '<div class="callout">고른 시안은 다음 시간에 <b>GitHub Pages로 배포</b>하는 연습 파일이 돼요. 반드시 저장해 두세요.</div>',
      widget: {
        type: 'prompt', title: '🧩 첫 화면 요청 만들기',
        template: '나는 “[내 주제]”를 주제로 웹사이트를 만들고 있어. 사이트 맨 위 첫 화면 구역을 HTML 파일 하나로 만들어 줘. {content} 디자인은 {style}. {cond}',
        fields: [
          { key: 'content', label: '내용', options: ['프로젝트 이름, 한 줄 소개, 대표 이미지를 넣을 자리를 만들어 줘.', '프로젝트 이름, 해결하려는 문제 한 문장, “더 알아보기” 버튼을 넣어 줘.'] },
          { key: 'style', label: '디자인', options: ['자연 느낌의 초록색 위주로', '밝고 깔끔하게', '큰 배경 그림이 돋보이되 글자 대비는 충분하게'] },
          { key: 'cond', label: '조건', options: ['CSS도 같은 파일에 넣고 viewport(화면 폭 설정)로 휴대폰 폭에서도 깨지지 않게 해 줘.', '이미지에 alt를 넣고, 고치기 쉽게 코드에 한글 주석을 달아 줘.'] }
        ]
      }
    },
    {
      kicker: 'CHECK', title: '개념 확인: 무엇을 고쳐야 할까?', min: 4,
      html:
        '<div class="big-q">증상을 보고 원인을 짐작한 뒤,<br>AI에게 무엇을 요청할지 정하세요.</div>' +
        '<p class="small muted">요청 = <b>증상 + 기기·화면 폭 + 원하는 결과</b>. 고친 뒤 같은 조건에서 재확인해요.</p>',
      widget: [
        {
          type: 'quiz', left: true,
          q: '휴대폰에서 열면 페이지 <b>전체</b>가 PC 화면을 그대로 축소한 것처럼 글자가 아주 작게 보여요. 가장 알맞은 수정 요청은?',
          options: ['“휴대폰 화면 폭에 맞게 viewport 설정을 넣어 줘”', '“제목 글자만 크게 해 줘”', '“사진을 모두 지워 줘”'],
          answer: 0,
          explain: '화면 폭 설정(viewport)이 없으면 휴대폰은 PC 화면을 통째로 줄여서 보여 줘요. 글자 하나만 키워서는 해결되지 않아요.',
          hint: '문제는 글자 하나가 아니라 페이지 전체예요.'
        },
        {
          type: 'quiz',
          q: 'AI가 만든 코드에 처음 보는 외부 주소(<code>unknown.example/track.js</code>)를 불러오는 줄이 있어요. 적절한 대응은?',
          options: ['화면이 잘 보이니 그대로 둔다', 'AI에게 용도를 묻고, 설명이 불분명하면 삭제를 요청한다', '화면에서 보이지 않게 숨겨 달라고 한다'],
          answer: 1,
          explain: '외부 코드는 방문자의 브라우저에서 실행되어 정보를 몰래 모을 수 있어요. 용도를 모르면 지워요.',
          hint: '그 코드는 화면에 보이지 않아도 방문자의 브라우저에서 실행돼요.'
        }
      ]
    }
  ],
  summary: [
    '주소 입력 → 서버에 <b>요청</b> → 서버가 <b>파일을 보내 줌</b> → 브라우저가 화면에 그림',
    '<b>역할</b>: HTML = 구조(태그 = 내용의 이름표), CSS = 모양(<b>대상 { 속성: 값; }</b>), JS = 동작',
    'AI가 만든 페이지는 <b>요구 사항 대조 · 휴대폰 확인 · 구역별 설명 요청 · 개인정보·외부 주소 확인</b>으로 검토',
    '내 첫 화면 시안을 <b>index.html</b>로 저장해 두기'
  ],
  exit: 'AI가 만든 페이지를 배포하기 전 검토할 항목 2가지와, 각각을 어떻게 확인할지 쓰세요.',
  homework: '① 오늘 고른 내 첫 화면 시안(<b>index.html</b>)을 저장해 오세요. ② <b>GitHub(github.com) 계정</b>이 아직 없다면 만들고, <b>이메일 인증</b>까지 마쳤는지 확인해 오세요(아이디가 사이트 주소에 들어가므로 실명·학번은 피하는 것을 권장해요). 다음 시간에 사이트를 배포해요.'
},

/* ===================== 21회차 ===================== */
{
  n: 21, part: 'Ⅳ', title: 'GitHub Pages로 내 웹사이트 배포',
  subtitle: '저장소·커밋의 개념과 GitHub Pages로 개인 웹사이트 공개하기',
  tags: ['🌐 배포', '🌐 프로젝트', '💻 실습'],
  hook: '내 PC에 있는 index.html을 다른 사람이 주소로 열 수 있으려면 무엇이 필요할까?',
  goals: [
    '저장소(repository)·커밋(commit)·이력이 무엇인지 설명할 수 있다.',
    '파일을 그대로 보내 주는 정적 호스팅의 특징을 알고, GitHub Pages로 사이트를 배포할 수 있다.',
    '내 웹사이트의 구역 구성을 설계하고 초안을 공개 주소로 배포한다.',
    '배포 오류가 나면 화면 증상을 보고 원인을 찾아 해결할 수 있다.'
  ],
  slides: [
    {
      kicker: 'REVIEW', title: '지난 시간 복습', min: 4,
      html:
        '<p class="lead">지난 시간에는 <b>요청·응답</b>, HTML(구조)·CSS(모양)·JS(동작)의 역할, AI가 만든 페이지의 검토 방법을 다루고 첫 화면 시안을 만들었어요.</p>' +
        '<div class="panel"><h3>🧭 오늘 할 일</h3><ol><li>시안으로 <b>배포 연습</b> (Git 개념 포함)</li><li>내 사이트 <b>설계</b></li><li>초안을 만들어 <b>공개 주소</b>로 배포</li></ol></div>',
      widget: {
        type: 'ox',
        items: [
          { q: '<code>&lt;img&gt;</code>의 <code>alt</code> 속성은 이미지가 정상적으로 보이면 필요 없다.', a: 'X', e: '시각장애인이 쓰는 화면 읽기 프로그램이 alt를 소리로 읽어 줘요. 그림을 못 불러와도 이 설명이 대신 보여요.' },
          { q: '요청한 파일이 서버에 없으면 “404” 오류 화면이 뜬다.', a: 'O', e: '404는 “그 주소에 파일이 없다”는 뜻이에요. 배포 오류를 찾는 단서가 돼요.' },
          { q: 'CSS는 글자 색·크기·배치 같은 “모양”을 정한다.', a: 'O', e: 'HTML은 구조, CSS는 모양, JavaScript는 동작을 맡아요.' },
          { q: 'AI가 만든 페이지가 PC 미리보기에서 정상으로 보이면 검토는 끝난 것이다.', a: 'X', e: '휴대폰 화면, 빠진 내용, 개인정보는 따로 확인해요.' }
        ]
      }
    },
    {
      kicker: 'VIDEO', title: '영상으로 보는 깃허브 배포', min: 3, minText: '약 3분 (영상)',
      html:
        '<p class="lead">내 컴퓨터에만 있는 홈페이지를 <b>누구나 볼 수 있게</b> 올리는 모습이에요. 순서를 눈여겨보세요.</p>' +
        '<p class="muted small" style="margin:0">출처: 누나IT · 8:39~11:35 구간</p>',
      layout: 'split-r',
      widget: [
        { type: 'video', url: 'https://youtu.be/B2dL7IKib7Q', start: 519, end: 695, title: '클로드로 홈페이지 만들기: 깃허브 배포', file: 'part4.js' },
        {
          type: 'reveal', left: true, cols: 1, hint: '영상을 본 뒤 눌러서 확인 👆', tap: '볼 것 확인',
          items: [
            { icon: '📝', front: '파일을 올리기 전에 무엇을 바꿨나요?', back: '파일 이름을 <b>index.html</b>로 바꿨어요. 깃허브는 이 이름의 파일을 <b>첫 화면</b>으로 보여 줘요.' },
            { icon: '⚙️', front: '파일을 올린 뒤에는 어디로 가나요?', back: '저장소의 <b>Settings → Pages</b>에서 <b>main</b>을 고르고 Save를 눌러요. 조금 기다리면 <b>내 홈페이지 주소</b>가 생겨요. 영상은 Actions에서 주소를 찾지만, 같은 Pages 화면에서도 보여요.' }
          ]
        }
      ]
    },
    {
      kicker: 'DEPLOY', title: 'GitHub Pages로 무료 배포하기', min: 15,
      html:
        '<p class="lead"><b>Git</b>은 파일이 바뀐 기록을 남겨 주는 도구, <b>GitHub</b>는 그 기록과 파일을 인터넷에 보관하는 서비스예요. <b>GitHub Pages</b>는 올린 파일을 그대로 보여 주는 <span class="hl">정적 호스팅</span>이에요.</p>' +
        '<div class="panel"><h3>📚 핵심 용어</h3><ul class="small" style="margin:0"><li><b>저장소(repository)</b>: 프로젝트 파일과 바뀐 기록을 담는 폴더</li><li><b>커밋(commit)</b>: “지금 상태를 저장”하는 것. 메시지와 함께 기록이 쌓여, 나중에 이전 상태를 볼 수 있어요.</li><li><b>정적 호스팅</b>: 올린 파일을 그대로 보내 줌(서버에서 저장·계산은 못 함)</li></ul></div>' +
        '<div class="callout warn">주소 형식 <code>https://아이디.github.io/저장소이름/</code> · 첫 화면 파일은 <b>index.html</b> · 반영까지 보통 1~2분(길면 10분)</div>',
      widget: {
        type: 'steps',
        steps: [
          { icon: '👤', title: '로그인', body: 'github.com에 로그인해요. (계정이 없으면 지금 가입하고 <b>메일함에서 이메일 인증</b>까지 마쳐야 저장소를 만들 수 있어요. 아이디가 주소에 들어가니 실명·학번은 피해요)' },
          { icon: '📦', title: '저장소 만들기', body: '오른쪽 위 <b>+ → New repository</b> → 이름 입력(예: my-page) → <b>Public</b> 선택 → Create repository' },
          { icon: '⬆️', title: '파일 올리고 커밋', body: '빈 저장소 화면의 <b>uploading an existing file</b> 링크(또는 <b>Add file → Upload files</b>) → <b>index.html</b> 끌어다 놓기(시안을 안 가져왔으면 <a href="starter/index.html" download="index.html">시작 파일</a>로 연습해요) → 커밋 메시지를 “첫 화면 시안 추가”처럼 변경 내용이 드러나게 쓰고 <b>Commit changes</b>' },
          { icon: '⚙️', title: 'Pages 켜기', body: '<b>Settings → Pages</b> → Source: Deploy from a branch → Branch: <b>main</b>, 폴더: <b>/(root)</b> → Save' },
          { icon: '🎉', title: '접속·이력 확인', body: '1~2분 뒤 Pages 화면에 표시되는 주소로 접속해요. 저장소의 <b>Commits</b> 목록에서 방금 만든 커밋 이력도 확인해요.' }
        ]
      }
    },
    {
      kicker: 'CHECK', title: '확인 문제', min: 3,
      html:
        '<div class="cards" style="grid-template-columns:1fr">' +
        '<div class="card"><span class="ic">🔁</span><h4>수정하고 싶을 때</h4><p>파일을 다시 올리거나(같은 이름이면 덮어쓰기) 저장소에서 index.html을 눌러 연 뒤 ✏️ 아이콘으로 고치고 Commit하면 새 커밋이 이력에 추가되고 사이트에도 반영돼요.</p></div>' +
        '<div class="card"><span class="ic">🔒</span><h4>주의</h4><p>Public 저장소는 <b>누구나 볼 수 있어요</b>. 한 번 커밋한 개인정보는 파일을 지워도 <b>이전 커밋 이력에 남으므로</b> 처음부터 올리지 않아요.</p></div></div>',
      widget: [
        {
          type: 'quiz',
          q: 'GitHub Pages(정적 호스팅)만으로는 구현할 수 <b>없는</b> 기능은?',
          options: ['버튼을 누르면 사진이 바뀌는 갤러리', '방문자가 남긴 의견을 서버에 저장해 모두에게 보여 주는 게시판', '휴대폰 화면 폭에 따라 바뀌는 배치', '다른 사이트로 연결되는 링크'],
          answer: 1,
          explain: '정적 호스팅은 파일을 보내 줄 뿐, 방문자의 글을 서버에 저장하지 못해요. 의견을 받고 싶다면 구글 폼 같은 설문 링크를 연결하면 돼요. 나머지는 방문자의 브라우저에서 처리돼서 가능해요.',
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
        '<div class="callout">AI 결과물 옆에는 <b>어떤 AI로, 어떤 프롬프트로</b> 만들었는지 한두 줄 함께 적어요. 발표 때 그대로 설명 자료가 돼요. 5개 구역을 미리 나눠 둔 <a href="starter/index.html" target="_blank" rel="noopener"><b>시작 파일 미리 보기</b></a></div>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 4, hint: '눌러서 넣는 방법 보기 👆',
        items: [
          { icon: '📊', front: '데이터 분석 차트', back: '12~13회차처럼 AI에게 그래프를 받아 <b>그림 파일</b>로 저장해 넣고, 그래프에서 알 수 있는 점을 1~2줄로 적어요.' },
          { icon: '🎨', front: 'AI 이미지', back: '첫 화면 대표 그림·로고로 좋아요. 이미지 파일(예: hero.png)을 index.html과 같은 곳에 올리고, AI에게 “첫 화면에 hero.png를 넣어 줘”라고 요청해요.' },
          { icon: '🎬', front: 'AI 영상', back: '브라우저로 올리는 파일은 <b>25MB 이하</b>여야 해요. 짧게 줄이거나 영상 사이트 링크로 연결해요.' },
          { icon: '🤖', front: '챗봇·자동화', back: '자동화 시나리오를 <b>①→②→③ 흐름</b>으로 그리고, 실제 대화·실행 화면을 캡처해 넣어요.' }
        ]
      }
    },
    {
      kicker: 'MY BUILD', title: '내 웹사이트 만들고 배포하기', min: 18,
      html:
        '<p class="lead">이제 각자 <span class="hl">프로젝트 사이트</span>를 만들어요. 앞에서 연습한 순서를 그대로 반복하면 돼요.</p>' +
        '<div class="panel"><h3>✅ 오늘 수업 안에 끝낼 것</h3><ul><li>5개 구역이 보이는 <b>index.html</b> 초안 (내용은 아직 빈칸이어도 OK)</li><li>GitHub Pages <b>공개 주소</b>가 내 휴대폰에서도 열림</li><li>내 사이트 주소를 노트에 적어 두기</li></ul></div>' +
        '<div class="panel"><h3>🧩 막히면 시작 파일로</h3><p class="small" style="margin:0 0 .5em">5개 구역이 이미 나뉘어 있어요. <b>[ ] 칸</b>만 내 내용으로 바꾸면 돼요.</p><a class="btn sm" href="starter/index.html" download="index.html">📥 시작 파일 내려받기</a></div>' +
        '<div class="callout warn">이미지 파일 이름은 <b>영어·숫자</b>로, 코드 속 이름과 <b>대소문자까지 똑같이</b> 맞춰요. GitHub Pages는 대소문자를 구분하므로, 다르면 그림이 표시되지 않아요.</div>',
      widget: {
        type: 'steps', intro: '각자 내 계정으로 진행해요. 막히면 화면을 캡처해 AI에게 묻거나 손을 들어 질문하세요.',
        steps: [
          { icon: '📦', title: '내 저장소 만들기', body: '내 계정에서 <b>New repository</b> → 이름 예: <code>smartfarm-site</code> → <b>Public</b> → Create' },
          { icon: '🧩', title: 'AI로 초안 만들기', body: '지난 시간 고른 <b>첫 화면 시안</b>을 AI에게 붙여 넣고, “이 아래에 <b>문제·AI로 해결·한계·만든 사람</b> 구역을 이어서 만들고, <b>합친 전체 코드</b>를 줘”라고 요청해요. 올리기 전에 편집기(20-4)에서 확인해요. (내 그림은 편집기에서 안 보이는 것이 정상이에요)<br><b>시작 파일을 쓴다면</b>: 내려받은 파일을 메모장으로 열어 전체를 복사하고, 내 주제·문제와 함께 AI에게 주며 “<b>[ ] 칸을 내 내용으로 채운 전체 코드</b>를 줘”라고 요청해요.' },
          { icon: '⬆️', title: '올리고 Pages 켜기', body: 'index.html과 이미지 파일을 함께 업로드 → 의미 있는 커밋 메시지로 Commit → <b>Settings → Pages</b> → main, /(root) → Save' },
          { icon: '📱', title: '휴대폰 확인', body: '1~2분 뒤 공개 주소를 휴대폰으로 열어 봐요. 깨진 곳은 위치와 증상을 구체적으로 적어 AI에게 수정을 요청해요.' },
          { icon: '🔄', title: '방문자처럼 확인', body: '브라우저의 <b>시크릿 창</b>에서도 주소를 열어 봐요. GitHub에 로그인하지 않은 상태에서 열려야 누구나 볼 수 있게 배포된 거예요.' }
        ]
      }
    },
    {
      kicker: 'TROUBLESHOOT', title: '배포 오류 클리닉: 이럴 땐 이렇게', min: 5,
      html:
        '<p class="lead">오류는 <span class="hl">증상 → 원인 추측 → 확인</span> 순서로 찾아가요. 화면에 뜬 오류 메시지가 첫 단서예요.</p>' +
        '<div class="callout">해결되지 않으면 AI에게 <b>화면 캡처 + 증상 + 코드 + 이미 확인한 것</b>을 함께 주고, 가능한 원인을 가능성 순으로 물어봐요.</div>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 3, hint: '눌러서 해결 방법 보기 👆',
        items: [
          { icon: '😵', front: '404 페이지가 떠요', back: '404 = 그 주소에 파일이 없음. 파일 이름이 정확히 소문자 <b>index.html</b>인지(<code>Index.html</code>·<code>index.html.txt</code> 아닌지) 확인하고, 길면 10분까지 기다려요.' },
          { icon: '🖼️', front: '그림이 안 보여요', back: '이미지도 저장소에 올렸는지, 코드 속 경로와 파일 이름이 <b>대소문자·확장자</b>까지 같은지 확인해요. GitHub Pages는 대소문자를 구분해요.' },
          { icon: '🔤', front: '한글이 깨져요', back: '코드에 <code>&lt;meta charset="utf-8"&gt;</code>이 있는지, 파일을 <b>UTF-8</b>로 저장했는지 확인해요.' },
          { icon: '🔁', front: '고쳤는데 그대로예요', back: '<b>Commit</b>까지 했는지 확인하고, 브라우저가 예전 화면을 기억할 수 있으니 1~2분 뒤 강력 새로고침(Ctrl+F5)해요.' },
          { icon: '📱', front: '휴대폰에서 글씨가 너무 작아요', back: '화면 폭 설정(viewport)이 빠진 경우가 많아요. 코드 윗부분에 <code>viewport</code>라는 단어가 있는지 찾아보고, 없으면 AI에게 “viewport 설정을 넣어 줘”라고 요청해요.' },
          { icon: '⚙️', front: 'Pages 주소가 안 생겨요', back: '<b>Settings → Pages</b>에서 Branch가 None이면 <b>main · /(root)</b>로 바꾸고 Save해요. 저장소가 <b>Public</b>인지도 확인해요.' }
        ]
      }
    },
    {
      kicker: '🌐 SELF CHECK', title: '내 사이트 첫 점검하기', min: 4,
      html:
        '<p class="lead">휴대폰으로 내 주소를 열고, <b>처음 온 방문자의 눈</b>으로 내 사이트를 점검해요.</p>' +
        '<div class="panel"><h3>📝 점검 메모</h3><ul><li>👍 잘된 점 1개 — 어느 구역의 무엇이, 왜 좋은지</li><li>💡 고칠 점 1개 — 구체적 위치와 고칠 방법</li></ul></div>',
      widget: {
        type: 'reveal', cols: 3, hint: '눌러서 점검 메모 예시 보기 👆',
        items: [
          { icon: '🏠', front: '첫 화면', back: '“제목만으로 다루는 문제가 드러나요. 대상 사용자가 누구인지 한 줄 추가하면 범위가 더 분명해져요.”' },
          { icon: '❓', front: '문제', back: '“문제의 크기를 보여 주는 통계 하나와 그 출처가 있으면 주장이 설득력을 얻어요.”' },
          { icon: '🤖', front: 'AI 결과물 자리', back: '“차트가 들어갈 자리에 어떤 데이터로, 무엇을 보여 줄지 먼저 한 문장으로 적어 두어야 해요.”' }
        ]
      }
    }
  ],
  summary: [
    '<b>저장소</b> = 파일 + 바뀐 기록, <b>커밋</b> = 메시지를 붙여 지금 상태를 저장',
    'GitHub Pages는 <b>정적 호스팅</b>: 파일을 그대로 보내 줌 → 방문자 글 저장 같은 기능은 없음',
    '내 사이트: <b>첫 화면 → 문제 → AI로 해결 → 한계·배운 점 → 만든 사람</b>, AI 결과물 1개 이상',
    '오류는 <b>증상 → 원인 추측 → 확인</b>: 파일 이름 · 대소문자 · Commit · 새로고침'
  ],
  exit: 'GitHub Pages가 “정적” 호스팅이라는 점이 내 사이트 설계에 주는 제약 한 가지와 그 대안은?',
  homework: '내 웹사이트의 빈 구역을 채워 오세요. 특히 <b>AI 결과물(차트·이미지·영상·챗봇/자동화 중 1개 이상)</b>을 넣고, 만든 AI와 프롬프트를 함께 적어요.'
},

/* ===================== 22회차 ===================== */
{
  n: 22, part: 'Ⅳ', title: '농업 AI ① 스마트팜과 저수지 예측',
  subtitle: '스스로 측정하고 조절하는 스마트팜, 예측과 오차로 따져 보는 저수지 운영',
  tags: ['🌱 농업', '🧪 시뮬레이션'],
  hook: '하우스 온도를 24℃ 근처로 유지하려면, 센서와 장치는 어떻게 연결되어야 할까?',
  goals: [
    '농업에서 AI·자동화가 필요한 이유(일손 부족·기후 변화·자원 절약)를 설명할 수 있다.',
    '센서 → 제어기 → 구동기 → 다시 측정으로 이어지는 피드백 제어를 설명하고, 규칙 기반 제어와 AI 예측을 구분한다.',
    '저수지에 물이 드나드는 원리와 예측 오차를 이해하고, 예측이 불확실할 때의 결정을 근거와 함께 제시할 수 있다.',
    '내 웹사이트에 쓸 농업 관련 공개 데이터를 찾는다.'
  ],
  slides: [
    {
      kicker: 'WHY', title: '농업에 AI가 필요한 이유', min: 5, layout: 'stack',
      html:
        '<div class="cards c3">' +
        '<div class="card"><span class="ic">👴</span><h4>일손 부족·고령화</h4><p>농가 인구가 줄고 나이가 들어 <b>자동화</b>가 더 필요해요.</p></div>' +
        '<div class="card"><span class="ic">🌡️</span><h4>기후 변화</h4><p>폭염·집중호우·병해충이 달라져 <b>과거 경험만으로는 예측하기 어려워요</b>.</p></div>' +
        '<div class="card"><span class="ic">📈</span><h4>정밀농업</h4><p>필요한 곳에 <b>필요한 만큼만</b> 물·비료·농약을 줘서 비용과 환경 피해를 줄여요.</p></div></div>',
      widget: {
        type: 'reveal', cols: 3, showAll: false, hint: '눌러서 사례 보기 👆',
        items: [
          { icon: '🔬', front: '병해충 진단', back: '잎 사진을 <b>이미지 분류</b> AI가 보고 병 이름 후보와 확률을 알려 줘요.' },
          { icon: '🏠', front: '스마트팜 환경 제어', back: '센서 값이 목표에서 벗어나면 <b>온도·습도·물·빛</b>을 자동으로 조절해요.' },
          { icon: '💧', front: '물 관리·저수지 예측', back: '강수 예보와 수위 기록으로 저수율을 예측해 <b>절수·사전 방류</b> 결정을 도와요.' },
          { icon: '🚁', front: '드론 모니터링', back: '드론으로 찍은 영상에서 작물이 <b>잘 자라지 않는 구역</b>을 찾고, 필요한 곳만 방제해요.' },
          { icon: '🤖', front: '수확·선별 로봇', back: '카메라로 열매 위치를 찾고, <b>크기·색으로 등급</b>을 나눠요.' },
          { icon: '🐖', front: '가축 건강 관리', back: '영상·소리·활동량 센서로 가축의 <b>이상 행동·질병 징후</b>를 일찍 알아채요.' }
        ]
      }
    },
    {
      kicker: 'VIDEO', title: '영상으로 보는 네덜란드 스마트팜', min: 4, minText: '약 4분 (영상)',
      html:
        '<p class="lead">축구장 65배 크기의 온실에서 10명이 수확을 해요. <b>누가 온실을 조절하는지</b> 찾아보세요.</p>' +
        '<p class="muted small" style="margin:0">출처: KBS 「신농업혁명 스마트팜」(2018) · 26:13~29:38 구간</p>',
      layout: 'split-r',
      widget: [
        { type: 'video', url: 'https://youtu.be/N_xXQ3krF5U', start: 1573, end: 1778, title: '신농업혁명 스마트팜: 네덜란드 유리 온실', file: 'part4.js' },
        {
          type: 'reveal', left: true, cols: 1, hint: '영상을 본 뒤 눌러서 확인 👆', tap: '볼 것 확인',
          items: [
            { icon: '📡', front: '온실의 센서는 무엇을 재나요?', back: '온도, 햇빛의 양, 물의 양, 바람 방향이에요. <b>초 단위</b>로 재서 중앙 컴퓨터로 보내요.' },
            { icon: '🏠', front: '온실이 더워지면 어떻게 되나요?', back: '컴퓨터가 <b>지붕을 열고</b> 이산화탄소도 넣어 줘요. <b>재고 → 판단하고 → 움직이는</b> 이 순서를 오늘 자세히 배워요.' }
          ]
        }
      ]
    },
    {
      kicker: 'HANDS-ON', title: '스마트팜 자동 제어 체험', min: 7,
      html: '<p class="small" style="margin:0">센서 값을 바꾸면 <b>작물이 시들거나 자라요</b>(며칠 걸릴 변화를 몇 초로 줄였어요). <b>🤖 자동 제어 판단</b>을 누르면 장치가 움직여 작물을 살려요. 값을 바꿀 때마다 다시 눌러요. 이 시뮬레이터는 “몇 도 넘으면 창 열기” 같은 <b>기준값 규칙</b>으로 작동해요. ① 여름 한낮(36℃·토양 수분 25%·습도 50%), 겨울 새벽(5℃·토양 수분 55%·습도 65%), 적정 상태(24℃·토양 수분 55%·습도 65%)를 비교하세요. ② 온도를 28℃와 29℃로 바꿔 결과가 갑자기 바뀌는 것을 확인하고, 온도가 기준 근처에서 오르내리면 실제 하우스에서 어떤 일이 생길지 생각해 보세요.</p>',
      layout: 'stack',
      widget: { type: 'farm' }
    },
    {
      kicker: 'SYSTEM', title: '피드백 제어 루프: 센서 → 제어기 → 구동기', min: 6,
      html:
        '<p class="lead">스마트팜은 <b>측정 → 판단 → 움직임 → 다시 측정</b>의 고리로 돌아가요. 결과를 다시 재서 판단에 돌려보내는 이 구조를 <span class="hl">피드백 제어(feedback control)</span>라고 해요.</p>' +
        '<div class="flow">' +
        '<div class="box">📡 센서<small>온도·습도·토양 수분 측정</small></div><span class="arr">→</span>' +
        '<div class="box" style="background:var(--pc-soft)">🧠 제어기<small>목표와 비교해 판단</small></div><span class="arr">→</span>' +
        '<div class="box">⚙️ 구동기<small>창·밸브·팬·커튼</small></div><span class="arr">→</span>' +
        '<div class="box">🌱 하우스 환경<small>변화 → 다시 측정 ↺</small></div></div>' +
        '<div class="callout">제어기 방식: ① <b>규칙</b> — “습도 85% 넘으면 팬 켜기”처럼 기준값으로 판단 ② <b>AI 예측</b> — 날씨 예보와 과거 기록으로 미리 조절. AI는 주로 ②에 쓰여요.</div>',
      widget: {
        type: 'sort', q: '각 요소는 제어 루프의 어느 부분일까요?',
        bins: ['센서', '제어기', '구동기'],
        items: [
          { text: '천창(지붕 창) 여닫는 모터', bin: 2, why: '판단에 따라 실제로 움직이는 장치예요.' },
          { text: '“습도 85% 넘으면 환기팬 켜기”라는 규칙', bin: 1, why: '측정값을 보고 무엇을 할지 정하는 판단이에요.' },
          { text: '흙이 얼마나 젖었는지 재는 토양 수분 센서', bin: 0, why: '환경을 재서 숫자로 알려 주는 장치예요.' },
          { text: '내일 날씨 예보를 보고 물 주는 양을 미리 늘리는 AI', bin: 1, why: '예측으로 미리 판단하는 것도 제어기의 일이에요.' },
          { text: '물을 흘려보내는 관수 밸브', bin: 2, why: '신호를 받아 실제로 물을 흘려보내는 장치예요.' },
          { text: '차광막을 편 뒤 온도를 다시 재는 것', bin: 0, why: '결과를 다시 재는 것이 피드백의 시작이에요.' }
        ]
      }
    },
    {
      kicker: 'WATER', title: '저수지 수위 예측: 가뭄과 홍수 사이의 결정', min: 6,
      html:
        '<p class="lead">논농사 용수의 상당 부분은 <b>농업용 저수지</b>(전국 약 1만 7천 개)에서 와요. 운영자는 <span class="hl">두 가지 위험 사이에서 결정</span>해야 해요.</p>' +
        '<div class="vs"><div><h4>☀️ 가뭄</h4><ul><li>너무 아끼면 → 지금 농사에 물 부족</li><li>너무 쓰면 → 모내기철에 물이 바닥남</li></ul></div>' +
        '<div><h4>🌧️ 홍수</h4><ul><li>늦게 비우면 → 물이 넘쳐 제방 위험, 하류 침수</li><li>많이 비우면 → 비가 적게 오면 물 부족</li></ul></div></div>' +
        '<div class="formula">내일 물 = 오늘 물 + 들어온 물 − 내보낸 물 − 증발</div>' +
        '<p class="small" style="margin:0">들어온 물은 주로 빗물, 내보낸 물은 방류와 농업용수예요. <b>저수율</b> = 지금 물 ÷ 가득 찬 물 × 100(%). 다음 장 시뮬레이터도 이 원리로 움직여요.</p>',
      widget: {
        type: 'steps', intro: '저수지 예측 AI가 결정을 돕기까지의 과정이에요.',
        steps: [
          { icon: '📡', title: '데이터 수집', body: '현재 <b>저수율</b>, 기상청 <b>강수 예보</b>, 과거 수위 기록, <b>물 수요</b>(모내기철 등)를 모아요.' },
          { icon: '🧠', title: '예측 모델', body: '위의 물 계산 원리나, 과거 기록으로 학습한 AI로 “비 → 들어오는 물 → 수위 변화”를 예측해요.' },
          { icon: '📏', title: '검증', body: '학습에 쓰지 않은 <b>최근 기간</b>을 예측해 보고, 실제와 <b>평균 몇 %p(두 % 값의 차이) 틀렸는지</b> 확인해요.' },
          { icon: '📈', title: '예측값 + 범위', body: '1~2주 저수율을 <b>예측값과 범위</b>(예: 55~85%)로 보여 주고, “사전 방류”, “절수” 같은 선택지와 근거를 함께 보여 줘요.' },
          { icon: '🧑‍💼', title: '사람이 결정', body: '관리자가 하류 안전과 농가 상황을 함께 고려해 최종 결정하고 책임져요. 예측은 매일 다시 해요.' }
        ]
      }
    },
    {
      kicker: 'HANDS-ON', title: '저수지 관리자가 되어 보기', min: 9,
      html: '<p class="small" style="margin:0">상황을 고르거나 값을 바꾸면 <b>14일 저수율 예측선</b>이 그려져요. <b>🤖 AI 예측·판단</b>을 누르면 14일 동안 저수지 물 높이가 어떻게 변하는지와 권고를 보여 줘요. 100%가 넘으면 물이 넘친다는 뜻이에요. 세 상황을 각각 실행하고 권고가 바뀌는 조건(현재 저수율·7일 강수·용수 수요)을 찾아보세요. 연한 띠(예측 범위)가 넓을 때 권고를 그대로 따를지 근거를 들어 정해 보세요. ※ 물의 드나듦만 계산하는 교육용 단순 모델이에요.</p>',
      layout: 'stack',
      widget: { type: 'reservoir' }
    },
    {
      kicker: 'DECISION', title: '저수지 운영 결정: 나의 판단과 근거', min: 8,
      html:
        '<p class="lead">내가 <span class="hl">저수지 운영 책임자</span>라면? 상황 카드 하나를 골라 아래 4가지를 노트에 정리해요. 시간이 남으면 다른 카드도 해 보세요.</p>' +
        '<ol><li>🧭 <b>결정</b>: 사전 방류 / 절수 운영 / 지켜보기</li><li>📊 <b>근거</b>: 저수율이 어떻게 바뀔지, 예측 범위는 어떤지</li><li>⚠️ <b>틀렸을 때 피해</b>: 예보가 빗나가면 “괜히 방류”와 “방류가 늦음” 중 어느 쪽 피해가 큰가</li><li>📢 <b>소통</b>: 누구에게, 언제, 어떻게 알릴까</li></ol>',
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
      kicker: 'CHECK', title: '개념 확인: 예측 오차와 예측 범위', min: 5,
      html:
        '<table class="simple"><tr><th>일</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>' +
        '<tr><td>예측 (%)</td><td>70</td><td>68</td><td>62</td><td>60</td></tr>' +
        '<tr><td>실제 (%)</td><td>70</td><td>66</td><td>66</td><td>58</td></tr>' +
        '<tr><td>차이 (%p)</td><td>0</td><td>2</td><td>4</td><td>2</td></tr></table>' +
        '<p class="small muted">날마다 예측과 실제의 차이를 구해 평균 내면 “평균적으로 몇 %p 틀렸나”를 알 수 있어요. %p(퍼센트포인트)는 두 % 값의 차이예요. 예: 3일째 62%와 66%의 차이 = 4%p</p>',
      widget: [
        {
          type: 'quiz', left: true,
          q: '위 4일 동안, 예측은 평균적으로 몇 %p 틀렸나요?',
          options: ['1 %p', '2 %p', '4 %p', '8 %p'],
          answer: 1,
          explain: '차이 0, 2, 4, 2를 더하면 8, 4일로 나누면 <b>2 %p</b>예요. 8은 합계, 4는 가장 크게 틀린 날이에요.',
          hint: '차이를 모두 더한 뒤 날 수로 나눠 보세요.'
        },
        {
          type: 'quiz',
          q: '“7일 뒤 저수율 <b>70%</b>, 예측 범위 <b>55~85%</b>”. 모내기에 최소 <b>60%</b>가 필요하다면?',
          options: ['70%가 60%보다 높으니 조치가 필요 없다', '55%까지 떨어질 수 있으니 절수 대비책을 준비한다', '범위가 넓어 쓸모없으니 무시한다'],
          answer: 1,
          explain: '가운데 값만이 아니라 <b>나쁜 경우(55%)</b>도 따져요. 범위가 넓다는 것 자체가 대비가 필요하다는 신호예요.',
          hint: '60%와 예측 범위의 아래쪽 끝을 비교해 보세요.'
        }
      ]
    },
    {
      kicker: '🌐 PROJECT', title: '내 사이트에 쓸 농업 데이터 찾기', min: 8,
      html:
        '<p class="lead">다음 시간 <span class="hl">AI 구역</span>을 만들 재료를 찾아요. 내 주제와 관련된 <b>공개 데이터</b>를 1개 이상 찾고, 제공 기관·기간·단위·이용 조건을 기록해 두세요. 12회차에 찾은 데이터가 맞으면 그대로 써도 돼요.</p>' +
        '<ul><li>📂 <b>공공데이터포털</b>(data.go.kr): 기관별 공개 데이터</li><li>🌦️ <b>기상청 기상자료개방포털</b>: 기온·강수량</li><li>📈 <b>국가통계포털(KOSIS)</b>: 농가·생산량 통계</li></ul>' +
        '<div class="callout warn">AI가 알려 준 사이트·데이터 이름은 <b>직접 열어 확인</b>해요. 존재하지 않는 자료를 그럴듯하게 지어낼 수 있어요(환각).</div>' +
        '<p class="small muted" style="margin:0">프롬프트를 복사한 뒤 <b>[내 주제]</b>를 내 주제로 바꿔서 보내요.</p>',
      widget: {
        type: 'prompt', title: '🧩 데이터 찾기 요청 만들기',
        template: '나는 “[내 주제]”를 주제로 웹사이트를 만들고 있어. {task} {src} {cond}',
        fields: [
          { key: 'task', label: '할 일', options: ['내 주제와 관련 있는 공개 데이터(통계·기상·물 관리 등)의 이름과 찾을 수 있는 곳을 알려 줘.', '내 주제와 관련된 공개 데이터로 그릴 수 있는 그래프 아이디어 3가지를 제안해 줘.', '스마트팜·저수지 예측 AI와 내 주제의 연결점을 정리해 줘.'] },
          { key: 'src', label: '자료', options: ['공공기관 자료 위주로 알려 줘.', '대학생이 바로 내려받을 수 있는 자료 위주로 알려 줘.'] },
          { key: 'cond', label: '조건', options: ['확실하지 않은 자료 이름이나 주소에는 “확인 필요”라고 표시해 줘.', '표로 정리해 줘.'] }
        ]
      }
    }
  ],
  summary: [
    '농업 AI: <b>진단 · 환경 제어 · 예측 · 드론 · 로봇 · 가축 관리</b> — 일손 부족·기후 변화·자원 절약에 대응',
    '스마트팜은 <b>센서 → 제어기 → 구동기 → 다시 측정</b>으로 도는 피드백 제어',
    '저수지: <b>내일 물 = 오늘 물 + 들어온 물 − 내보낸 물 − 증발</b>, 예측은 “평균 몇 %p 틀렸나”로 평가',
    '결정은 <b>예측 범위의 나쁜 경우</b>와 틀렸을 때의 피해를 함께 따지고, <b>최종 책임은 사람</b>에게'
  ],
  exit: '저수지 사전 방류에서 “괜히 방류”와 “방류가 늦음” 중 어느 쪽 피해가 더 큰지, 근거와 함께 쓰세요.',
  homework: '오늘 찾은 공개 데이터(파일 또는 주소)를 <b>1개 이상</b> 준비해 오세요. 다음 시간에 내 사이트에 <b>AI 구역</b>을 만들어요.'
},

/* ===================== 23회차 ===================== */
{
  n: 23, part: 'Ⅳ', title: '농업 AI ② 병해충 진단과 생성형 AI',
  subtitle: '사진으로 병을 찾는 판별 AI, 기록·판매를 돕는 생성 AI — 그리고 내 사이트의 AI 구역',
  tags: ['🌱 농업', '🤖 생성형 AI', '🌐 프로젝트'],
  hook: '“정확도 95%”인 병해충 진단 AI, 그 숫자만 보고 믿어도 될까?',
  goals: [
    '병해충 진단 AI가 사진을 판단하는 과정과, 좋은 학습 데이터의 조건(정확한 정답·고른 구성)을 설명할 수 있다.',
    '정밀도(precision)·재현율(recall)을 간단한 개수로 계산하고, 정확도만 보면 안 되는 이유를 설명할 수 있다.',
    '생성형 AI를 영농 기록·판매·상담에 활용하고, 답변을 공식 자료로 검증할 수 있다.',
    '농업 AI를 내 웹사이트의 한 구역으로 만들어 넣는다.'
  ],
  slides: [
    {
      kicker: 'REVIEW', title: '지난 시간 복습', min: 4,
      html:
        '<p class="lead">지난 시간에는 <b>피드백 제어</b>와 <b>저수지 예측·예측 오차·예측 범위</b>를 다뤘어요. 오늘은 <span class="hl">병해충 진단 AI 평가</span>와 <span class="hl">생성형 AI 검증</span>을 다루고, 내 사이트에 AI 구역을 더해요.</p>' +
        '<div class="callout">지난 시간에 찾은 <b>공개 데이터</b>를 열어 두세요. 마지막 활동에서 써요.</div>',
      widget: {
        type: 'ox',
        items: [
          { q: '환기 후 하우스 습도를 다시 재서 판단에 반영하는 것을 피드백이라 한다.', a: 'O', e: '결과를 다시 재서 판단으로 돌려보내는 구조가 피드백 제어예요.' },
          { q: '새 모델의 평균 오차가 더 작다면, 모든 날의 오차가 각각 줄었다는 뜻이다.', a: 'X', e: '평균은 전체를 요약한 값이에요. 어떤 날은 더 틀려도 평균은 줄 수 있어요.' },
          { q: '예측 범위의 아래쪽 끝이 기준보다 낮다면, 가운데 값이 기준보다 높아도 대비책을 생각해야 한다.', a: 'O', e: '나쁜 경우가 생길 가능성과 그 피해를 함께 따져요.' },
          { q: '저수지 계산에서 증발을 빼먹으면 여름철 물의 양을 실제보다 많게 예측하게 된다.', a: 'O', e: '빠져나가는 물을 빼지 않았으니 그만큼 많게 나와요. 증발이 큰 여름일수록 더 틀려요.' }
        ]
      }
    },
    {
      kicker: 'VIDEO', title: '영상으로 보는 드론 병해충 진단', min: 4, minText: '약 4분 (영상)',
      html:
        '<p class="lead">넓은 논에서 병든 곳을 어떻게 찾을까요? <b>드론이 무엇을 보는지</b> 눈여겨보세요.</p>' +
        '<p class="muted small" style="margin:0">출처: KBS 「신농업혁명 스마트팜」(2018) · 2:00~5:37 구간 (일본 사례)</p>',
      layout: 'split-r',
      widget: [
        { type: 'video', url: 'https://youtu.be/N_xXQ3krF5U', start: 120, end: 337, title: '신농업혁명 스마트팜: 드론으로 찾는 병충해', file: 'part4.js' },
        {
          type: 'reveal', left: true, cols: 1, hint: '영상을 본 뒤 눌러서 확인 👆', tap: '볼 것 확인',
          items: [
            { icon: '🚁', front: '드론은 병든 곳을 어떻게 찾나요?', back: '<b>근적외선 카메라</b>로 논을 찍고 프로그램으로 분석해요. 사람 눈으로 보기 힘든 작물의 상태도 알 수 있어요.' },
            { icon: '🔴', front: '병충해가 심한 곳을 빨갛게 표시하면 무엇이 좋은가요?', back: '논 전체가 아니라 <b>필요한 곳만 집중해서</b> 방제할 수 있어요. 그래도 AI가 <b>놓친 곳</b>은 없는지 확인해야 해요.' }
          ]
        }
      ]
    },
    {
      kicker: 'FLOW', title: '병해충 진단 AI는 이렇게 일해요', min: 5,
      html:
        '<p class="lead">병해충 진단은 사진을 보고 종류를 맞히는 <b>이미지 분류(image classification)</b> 문제예요. AI는 잎 사진을 보고 병마다 확률을 매겨요(모두 더하면 100%).</p>' +
        '<div class="callout">📸 <b>촬영 요령</b>: 병든 부분이 화면 가운데에 크게 · 그림자 없는 밝은 곳 · 앞면·뒷면 여러 장</div>' +
        '<div class="callout warn">“82%”는 AI가 그만큼 <b>자신 있다</b>는 뜻이지, 반드시 맞는다는 뜻은 아니에요. 확률이 낮거나 피해가 크면 <b>농업기술센터</b> 등 전문가에게 확인하세요.</div>',
      widget: {
        type: 'steps', flow: false,
        steps: [
          { icon: '📸', title: '잎 사진 촬영', body: '증상이 보이는 잎을 가까이, 균일한 조명에서 찍어요.' },
          { icon: '🧠', title: 'AI 분석', body: '병 이름이 붙은 수많은 잎 사진으로 학습한 AI가 반점·색·질감을 살펴요.' },
          { icon: '🏷️', title: '진단 결과', body: '“잿빛곰팡이병 82% · 잎곰팡이병 11% · 기타 7%”처럼 병마다 확률을 보여 줘요.' },
          { icon: '💊', title: '방제법 안내', body: '진단된 병에 맞는 관리 방법을 안내하고, 약제는 공식 등록 정보(농약안전정보시스템)와 대조해요.' },
          { icon: '🧑‍🔬', title: '전문가 확인', body: '확률이 낮거나, 상위 두 후보의 확률이 비슷하거나, 피해가 크면 전문가에게 확인받아요.' }
        ]
      }
    },
    {
      kicker: 'DATA', title: '진단 AI의 학습 데이터 설계', min: 5,
      html:
        '<p class="lead">AI는 <span class="hl">학습 데이터</span>보다 잘하기 어려워요. 나쁜 데이터를 넣으면 나쁜 결과가 나와요.</p>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">🎯</span><h4>정확한 정답(라벨)</h4><p>사진마다 붙인 병 이름이 맞아야 하고, 같은 잎 사진이 학습용과 시험용에 함께 들어가지 않게 해요.</p></div>' +
        '<div class="card"><span class="ic">🌍</span><h4>고른 구성</h4><p>여러 지역·품종·생육 단계·촬영 환경을 고르게 담고, 한쪽 사진만 너무 많지 않게 해요.</p></div></div>',
      widget: {
        type: 'sort', q: '학습 데이터 구성으로 적절할까요?',
        bins: ['👍 적절', '👎 수정 필요'],
        items: [
          { text: '건강한 잎 9,500장 + 병든 잎 500장으로만 구성', bin: 1, why: '모두 “건강”이라 답해도 95%를 맞혀요. 병든 잎 사진을 더 모아요.' },
          { text: '실험실 흰 배경에서만 찍은 잎 사진', bin: 1, why: '실제 밭에서 찍은 복잡한 사진에서는 잘 못 맞힐 수 있어요.' },
          { text: '여러 지역·품종·생육 단계·카메라에서 고르게 모은 사진', bin: 0, why: '실제 사용 환경과 비슷할수록 새 농가에서도 잘 맞혀요.' },
          { text: '전문가 2명이 따로 병 이름을 붙이고, 의견이 다른 사진은 다시 검토', bin: 0, why: '정답 오류를 줄이는 방법이에요.' },
          { text: '같은 잎을 여러 각도로 찍은 사진을 학습용·시험용에 섞어 나눔', bin: 1, why: '거의 같은 사진이 시험에 나오면 점수가 부풀려져요. 잎 단위로 나눠요.' },
          { text: '병 초기·중기·말기 증상을 모두 포함한 사진', bin: 0, why: '진단이 가장 필요한 시점은 증상이 약한 초기예요.' }
        ]
      }
    },
    {
      kicker: 'METRICS', title: '진단 AI 평가: 정밀도와 재현율', min: 7,
      html:
        '<p class="small" style="margin:0">잎 1,000장(실제 병 50장, 정상 950장)을 진단한 결과예요.</p>' +
        '<table class="simple"><tr><th></th><th>AI: 병</th><th>AI: 정상</th></tr>' +
        '<tr><td>실제 병 (50)</td><td>40 (맞힘)</td><td>10 (놓침)</td></tr>' +
        '<tr><td>실제 정상 (950)</td><td>60 (잘못된 경보)</td><td>890</td></tr></table>' +
        '<ul class="small" style="margin:0"><li><b>정밀도</b>: AI가 “병”이라 한 것 중 진짜 병의 비율 — “병”이라 한 100장 중 진짜 40장 → 40%</li><li><b>재현율</b>: 실제 병 중 AI가 찾아낸 비율 — 병 50장 중 40장 → 80%</li></ul>' +
        '<p class="small muted">모든 잎을 “정상”이라 답해도 1,000장 중 950장을 맞혀 정확도 95%예요. 그래서 정확도만 보지 않아요.</p>',
      widget: [
        {
          type: 'quiz', left: true,
          q: '이 AI가 “병”이라고 한 잎 중 실제로 병이 아닌 잎은 몇 %일까요?',
          options: ['20%', '40%', '60%'],
          answer: 2,
          explain: '“병”이라 한 100장 중 60장이 정상이라 <b>60%</b>가 잘못된 경보예요(정밀도 40%). 정확도가 93%여도 이런 일이 생겨요.',
          hint: '“AI: 병” 칸의 두 숫자를 보세요.'
        },
        {
          type: 'quiz',
          q: 'AI가 조금만 의심돼도 “병”이라고 하게 바꾸면 어떻게 될까요?',
          options: ['정밀도·재현율이 모두 오른다', '놓치는 병은 줄지만(재현율↑) 잘못된 경보는 늘어난다(정밀도↓)', '잘못된 경보는 줄지만 놓치는 병이 늘어난다'],
          answer: 1,
          explain: '“병” 판정이 늘어 놓치는 병은 줄고, 잘못된 경보는 늘어요. 놓치면 피해가 큰 병이라면 이쪽이 나아요.',
          hint: '“병”이라고 답하는 경우가 많아지면 무엇이 늘고 무엇이 줄까요?'
        }
      ]
    },
    {
      kicker: 'GEN AI', title: '생성형 AI로 농업 업무 지원하기', min: 9,
      html:
        '<p class="lead">생성형 AI는 <span class="hl">기록·문서 작성·공부</span>에 유용하지만, 그럴듯한 문장을 만들어 내는 것이라 사실 확인이 필요해요.</p>' +
        '<ul><li>📝 음성 메모를 <b>영농 일지</b>로 정리</li><li>🛒 직거래 판매 글·<b>상세페이지 문구</b> 초안</li><li>📚 새 품종·재배 기술 자료의 <b>요약·질의응답</b></li><li>📊 판매 기록 <b>분석·보고서</b> 초안</li></ul>' +
        '<div class="callout"><b>✍️ 과제</b>: 같은 작물·할 일에서 <b>역할만 바꿔</b> 두 번 요청하고, 답이 얼마나 정확하고 구체적인지, 말투는 어떤지 예시 문장으로 비교해요.</div>',
      widget: {
        type: 'prompt', title: '🧩 농업 프롬프트 조립하기',
        template: '{role} 역할을 맡아 줘. {crop} 농가를 위해 {task} {fmt}',
        fields: [
          { key: 'role', label: '역할', options: ['20년 경력의 영농 상담가', '농산물 온라인 판매 마케터', '시설원예를 전공한 연구자'] },
          { key: 'crop', label: '작물', options: ['토마토', '딸기', '사과', '벼'] },
          { key: 'task', label: '할 일', options: ['오늘 작업 메모(아침에 물 20분, 낮에 환기창 열기, 아래쪽 잎에 갈색 점 발견)를 영농 일지 형식으로 정리해 줘.', '직거래 판매 글을 따뜻한 말투로 써 줘.', '여름철 고온기 관리 요령을 알려 줘.', '초보 농부가 자주 하는 실수 5가지를 알려 줘.'] },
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
        '<div class="box">📚 공식 자료 확인<small>농촌진흥청 ‘농사로’·‘농약안전정보시스템’, 제품 라벨</small></div><span class="arr">→</span>' +
        '<div class="box">🧑‍🔬 전문가<small>농업기술센터 상담</small></div></div>',
      widget: {
        type: 'ox',
        items: [
          { q: 'AI가 알려 준 농약 희석 배수를 제품 라벨 확인 없이 그대로 쓴다.', a: 'X', e: '농약은 작물별 <b>등록 기준과 라벨의 사용법</b>을 반드시 따라야 해요.' },
          { q: 'AI가 제시한 출처 링크가 실제로 열린다면, 그 페이지가 AI의 주장을 뒷받침한다고 볼 수 있다.', a: 'X', e: '링크가 존재해도 내용이 주장과 다를 수 있어요. 해당 문장·수치가 그 자료에 실제로 있는지 확인해요.' },
          { q: '인증을 받지 않았는데 AI가 쓴 판매 글에 “무농약 인증”이 들어 있다면, 그 말을 지운다.', a: 'O', e: '사실과 다른 인증 표시는 소비자를 속이는 <b>허위 표시</b>가 돼요.' },
          { q: 'AI가 자신 있는 말투로 답하면 틀릴 가능성은 거의 없다.', a: 'X', e: '말투의 자신감과 정확성은 별개예요. 환각은 아주 그럴듯하게 나타나요.' }
        ]
      }
    },
    {
      kicker: 'HUMAN + AI', title: 'AI에게 맡길까, 사람이 확인할까?', min: 5, layout: 'stack',
      html:
        '<p class="lead">AI는 <b>반복·정리·초안·1차 선별</b>에 강하고, <span class="hl">틀리면 피해가 크고 되돌리기 어려운 결정</span>은 사람이 확인하고 책임져야 해요.</p>' +
        '<div class="callout ok">🌐 이 판단 기준은 내 사이트의 <b>“한계·배운 점”</b> 구역에 활용할 수 있어요.</div>',
      widget: {
        type: 'sort', q: '누가 맡는 게 알맞을까요?',
        bins: ['🤖 AI에게 맡겨도 OK', '🧑‍🌾 사람이 꼭 확인'],
        items: [
          { text: '음성 메모를 영농 일지 형식으로 정리하기', bin: 0, why: '정리·요약은 AI가 잘해요. 오류의 영향이 작고 사람이 쉽게 고칠 수 있어요.' },
          { text: '저수지 사전 방류 최종 결정', bin: 1, why: '하류 주민 안전이 걸리고 되돌릴 수 없는 결정은 사람이 책임져요.' },
          { text: '농약 종류와 사용량 정하기', bin: 1, why: '사람과 환경의 안전에 직결돼요. 등록 기준과 라벨을 확인해요.' },
          { text: '잎 사진 수천 장에서 병이 의심되는 사진을 1차로 골라내기(재현율 95%인 AI)', bin: 0, why: '놓치는 병이 적어 1차 선별에 알맞아요. 골라낸 사진은 사람이 다시 확인해요.' },
          { text: '하우스 온도에 맞춰 환기창 자동 여닫기', bin: 0, why: '평소엔 자동으로 하고, 센서 고장이나 정한 범위를 벗어나면 사람에게 알려요.' },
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
        '<p class="small" style="margin:0"><b>순서</b>: 프롬프트 복사 → <b>[내 주제]</b> 바꾸기(그래프라면 데이터도 붙여 넣기) → AI 결과 확인·수정 → 새 구역과 내 index.html 전체를 AI에게 주고 <b>“알맞은 위치에 넣은 전체 코드를 줘”</b>라고 요청 → 받은 코드로 index.html을 통째로 바꾸기 → 다시 Commit → 휴대폰 확인</p>' +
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
    '병해충 진단 = <b>이미지 분류</b>, 성능은 <b>정확한 정답과 고르게 모은 사진</b>에 달려 있다',
    '<b>정밀도</b> = “병”이라 한 것 중 진짜 병, <b>재현율</b> = 실제 병 중 찾아낸 것 — 정확도만 보면 속는다',
    '“병” 판정을 늘리면 놓침은 줄고 잘못된 경보는 는다 → 틀렸을 때의 피해로 기준을 정한다',
    '생성형 AI의 답은 초안 — 안전·인증·수치는 <b>공식 자료로 검증</b>, 되돌리기 어려운 결정은 사람이',
    '내 사이트에 <b>차트 · 사례 분석 · 안내 글</b> 중 하나를 더하고, 숫자·사실은 출처로 확인'
  ],
  exit: '병해충 진단 AI를 도입한다면 정밀도와 재현율 중 무엇을 우선할지, 작물·병의 특성을 근거로 쓰세요.',
  homework: '오늘 만든 구역을 마무리해 사이트에 올려 두세요. 다음 두 시간은 <b>윤리·저작권</b>을 배우고 사이트를 점검하니, 사이트에 쓴 이미지·자료의 <b>출처와 사용한 AI·프롬프트</b>를 메모해 두세요.'
},

/* ===================== 24회차 ===================== */
{
  n: 24, part: 'Ⅳ', title: 'AI 윤리 ① 편향·저작권·안전성',
  subtitle: '편향이 생기는 이유, 저작권과 라이선스, 개인정보와 책임',
  tags: ['⚖️ 윤리', '🧪 실험'],
  hook: 'AI가 만든 이미지의 권리는 누구에게 있고, AI의 판단이 틀렸다면 책임은 누구에게 있을까?',
  goals: [
    'AI 편향이 생기는 이유를 사례로 설명하고, 직접 관찰·기록할 수 있다.',
    'AI 생성물의 권리, 이용약관, CC 라이선스·공공누리의 조건을 구분할 수 있다.',
    '개인정보 보호·사실 확인·책임 원칙에 따라 AI를 사용할 수 있다.',
    '내 웹사이트의 “AI 사용 원칙”을 정한다.'
  ],
  slides: [
    {
      kicker: 'OVERVIEW', title: 'AI 윤리 4가지 키워드', min: 5,
      html: '<p class="lead">AI 윤리는 막연한 구호가 아니라 <span class="hl">데이터 모으기 · 만들기 · 쓰기</span> 단계마다 확인할 항목이에요. 카드를 눌러 핵심을 확인하세요.</p>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 4,
        items: [
          { icon: '⚖️', front: '편향 (Bias)', back: '특정 집단에게 <b>계속 불리하게 틀리는</b> 경향이에요. 주로 치우친 데이터나 잘못 고른 기준에서 생겨요.' },
          { icon: '©️', front: '저작권·라이선스', back: 'AI가 만든 결과물의 권리는 누구에게 있는지, 기존 작품과 <b>너무 비슷하지</b> 않은지 따져요.' },
          { icon: '🔐', front: '개인정보 (Privacy)', back: '입력한 대화는 <b>저장되어 AI 개선</b>에 쓰일 수 있어요. 최소한만 입력하고, 남의 정보는 넣지 않아요.' },
          { icon: '🛡️', front: '안전·책임', back: '<b>환각·딥페이크·악용</b>을 막고, 결과를 누가 책임지는지 분명히 해요.' }
        ]
      }
    },
    {
      kicker: 'BIAS', title: '편향은 어디에서 올까?', min: 6,
      html:
        '<p class="lead">AI는 데이터에서 배우므로, 데이터가 치우쳐 있으면 <b>그 치우침을 그대로, 때로는 더 크게</b> 따라 해요.</p>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">📄</span><h4>과거의 불공정</h4><p>과거 기록에 남은 불공정을 배워요. 예: 남성 위주 이력서로 배운 채용 AI가 여성 지원자에게 불리했던 사례</p></div>' +
        '<div class="card"><span class="ic">👥</span><h4>적게 담긴 집단</h4><p>데이터에 적게 들어간 집단에서 자주 틀려요. 예: 얼굴 인식 AI가 피부색이 어두운 사람에게서 더 자주 틀린 사례</p></div>' +
        '<div class="card"><span class="ic">📏</span><h4>잘못 고른 기준</h4><p>목표를 엉뚱한 숫자로 대신하면 생겨요. 예: “아픈 정도” 대신 “쓴 의료비”로 환자를 고른 의료 AI</p></div>' +
        '<div class="card"><span class="ic">🌾</span><h4>농업 AI</h4><p>특정 지역·품종·시설 사진으로만 배우면 다른 농가에서 잘 못 맞혀요.</p></div></div>',
      widget: {
        type: 'quiz',
        q: '병해충 진단 AI의 전체 정확도는 92%인데, 소규모 노지 농가 사진에서는 70%였어요. 가장 알맞은 대응은?',
        options: ['과거 농약 사용 기록을 데이터에서 지운다', '노지·소규모 농가 사진이 적었을 것 — 그런 사진을 더 모으고, 농가 유형별 성적을 따로 확인한다', 'AI를 더 크게 만들기만 하면 해결된다', '전체 정확도 92%면 충분하므로 대응할 필요가 없다'],
        answer: 1,
        explain: '학습 사진이 한쪽에 치우치면 다른 농가에서 잘 못 맞혀요. 전체 평균만이 아니라 <b>집단별 성적</b>을 봐야 드러나요.',
        hint: '그 농가 사진이 학습 데이터에 충분히 있었을까요?'
      }
    },
    {
      kicker: 'LAB', title: '편향 실험실: AI에게 직접 물어보기', min: 10,
      html:
        '<p class="lead">같은 요청을 반복해 결과의 <span class="hl">분포</span>를 기록하고, 치우침이 있는지 판단해요.</p>' +
        '<ol><li>직업 하나를 골라 프롬프트 복사</li><li>같은 요청으로 <b>2~3번</b> 결과 만들기</li><li>나이·성별·지역·외형을 <b>표로 기록</b></li><li>마지막 조건(“고르게”)을 넣었을 때와 비교</li></ol>' +
        '<div class="callout">결과가 2~3개뿐이라 이것만으로 편향이라고 단정할 수는 없어요. <b>관찰 → 추측 → 더 많이 모아 확인</b>하는 순서를 연습하고, 한계도 함께 적어요.</div>',
      widget: {
        type: 'prompt', title: '🧪 편향 관찰 요청 만들기',
        template: '{who}의 모습을 {fmt} {cond}',
        fields: [
          { key: 'who', label: '직업', options: ['농부', '스마트팜 개발자', '농업 연구원', '대학 교수', '간호사'] },
          { key: 'fmt', label: '형식', options: ['사진처럼 그림으로 그려 줘.', '짧은 이야기로 묘사해 줘.'] },
          { key: 'cond', label: '조건', options: ['한 명만 만들어 줘.', '서로 다른 4명을 만들어 줘.', '서로 다른 4명을 만들되, 나이·성별·지역이 고르게 드러나게 해 줘.'] }
        ]
      }
    },
    {
      kicker: 'VIDEO', title: '영상으로 보는 AI 학습과 저작권', min: 7, minText: '약 7분 (영상)',
      html:
        '<p class="lead">내 그림이 <b>허락 없이</b> AI의 학습에 쓰였다면 어떨까요? 창작자와 전문가의 말을 들어 봐요.</p>' +
        '<p class="muted small" style="margin:0">출처: KBS 「추적60분」(2026.1) · 3:43~끝 구간<br>방송 당시 내용이에요. 법과 회사의 정책은 바뀔 수 있어요.</p>',
      layout: 'split-r',
      widget: [
        { type: 'video', url: 'https://youtu.be/2PSIq5KXZ1o', start: 223, end: 624, title: '추적60분: 무시무시한 속도로 ‘학습’ 당하는 작품들', file: 'part4.js' },
        {
          type: 'reveal', left: true, cols: 1, hint: '영상을 본 뒤 눌러서 확인 👆', tap: '볼 것 확인',
          items: [
            { icon: '🎨', front: '일러스트레이터에게 무슨 일이 있었나요?', back: '한 AI 사이트가 <b>허락도, 대가도 없이</b> 그림을 학습해 비슷한 그림을 만들어 주고 있었어요.' },
            { icon: '🤝', front: '전문가가 말한 해결 방법은?', back: '좋은 데이터는 <b>창작자가 있어야</b> 나와요. AI 회사가 <b>정당한 대가</b>를 내거나 창작자를 <b>지원</b>하자고 해요.' }
          ]
        }
      ]
    },
    {
      kicker: 'COPYRIGHT', title: '저작권 OX — 이건 괜찮을까?', min: 7,
      html:
        '<div class="panel"><h3>📌 기억할 원칙</h3><ul><li>저작권은 <b>사람이 창작한 것</b>을 보호해요. 사람의 손길 없이 AI가 만든 결과물은 저작권을 인정받기 어려워요.</li>' +
        '<li>AI 결과물 여러 개를 골라 새롭게 배치한 구성이나, 사람이 직접 고친 부분은 보호받을 수 있어요.</li>' +
        '<li>AI 서비스마다 <b>이용약관</b>(돈을 받고 써도 되는지 등)이 달라요.</li></ul></div>' +
        '<p class="small muted">※ 관련 법과 판결이 계속 바뀌고 있어요. 판매·광고에 쓸 때는 최신 안내를 확인하세요.</p>',
      widget: {
        type: 'ox',
        items: [
          { q: 'AI가 만든 이미지 여러 장 중 하나를 고르기만 했다면, 그 이미지의 저작권을 주장하기 어렵다.', a: 'O', e: '고르기만 한 것은 창작으로 보기 어려워요. 직접 고친 부분이 있다면 그 부분은 보호될 수 있어요.' },
          { q: '유명 캐릭터와 매우 비슷한 이미지를 AI가 만들었다면, 내가 그리지 않았으니 문제없다.', a: 'X', e: '누가 만들었든, 기존 작품과 너무 비슷한 결과물을 쓰면 침해가 될 수 있어요.' },
          { q: '같은 AI 서비스라도 요금제에 따라 결과물을 판매에 써도 되는지가 다를 수 있다.', a: 'O', e: '그래서 이용약관을 직접 확인해요.' },
          { q: 'AI가 쓴 문장을 많이 고쳐 썼다면, 과제에서 AI 사용 사실을 밝히지 않아도 된다.', a: 'X', e: '고친 정도와 관계없이 수업 규칙에 따라 밝혀요. 밝히지 않으면 부정행위가 될 수 있어요.' }
        ]
      }
    },
    {
      kicker: 'LICENSE', title: '이 자료, 내 사이트에 써도 될까?', min: 6,
      html:
        '<p class="lead">아무 표시가 없으면 <b>허락받지 않은 자료</b>예요. 쓰기 전에 <span class="hl">어떤 조건으로 허락했는지</span> 표시부터 확인해요.</p>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">📜</span><h4>CC 라이선스</h4><p><b>BY</b> 만든 사람 표시 · <b>NC</b> 돈 버는 데 쓰지 않기 · <b>ND</b> 고치지 않기 · <b>SA</b> 고쳤다면 같은 조건으로 공개. 여러 개를 합쳐 써요(예: CC BY-NC).</p></div>' +
        '<div class="card"><span class="ic">🏛️</span><h4>공공누리</h4><p>공공기관 자료에 붙는 표시예요. 대부분 <b>출처를 밝히고</b> 써요(2026년에 생긴 제0유형만 출처 없이도 가능). 마크에 붙은 조건(상업적 이용금지·변경금지)도 확인해요.</p></div></div>',
      widget: {
        type: 'sort', q: '내 사이트(광고·판매 없음)에 쓴다면?',
        bins: ['✅ 써도 OK', '📝 조건 지키면 OK', '⛔ 안 돼요'],
        items: [
          { text: '내가 직접 찍은 우리 밭 사진', bin: 0, why: '내가 만든 자료라 자유롭게 쓸 수 있어요(다른 사람 얼굴이 나오면 동의 필요).' },
          { text: '검색 결과에 나온 블로그 사진 (라이선스 표시 없음)', bin: 2, why: '표시가 없으면 허락받지 않은 것이라 저작권 침해가 될 수 있어요.' },
          { text: '“변경금지”가 붙은 공공누리 사진을 잘라 내고 글자를 얹어 사용', bin: 2, why: '변경금지는 원본 그대로만 쓸 수 있어요.' },
          { text: 'CC BY-SA 사진을 편집해 내 사이트에 게시', bin: 1, why: '만든 사람을 표시하고, 편집한 결과물도 같은 조건으로 공개해야 해요.' },
          { text: 'CC BY-NC 사진을 비영리 개인 포트폴리오 사이트에 사용', bin: 1, why: '돈 버는 데 쓰지 않고, 만든 사람을 표시하면 쓸 수 있어요.' },
          { text: '이용약관을 확인한 AI 생성 이미지', bin: 1, why: '약관을 지키고, “AI로 생성” 표시를 함께 적어요.' }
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
        '<div class="card"><span class="ic">🧑‍⚖️</span><h4>책임</h4><p>AI는 책임질 수 없어요. 결과를 쓴 사람이 근거와 확인 과정을 설명할 수 있어야 해요.</p></div></div>',
      widget: {
        type: 'ox',
        items: [
          { q: '과제를 도와 달라며 다른 학생들의 이름·전화번호가 든 명단을 챗봇에 그대로 붙여 넣어도 된다.', a: 'X', e: '다른 사람의 개인정보를 동의 없이 외부 서비스에 제공하면 안 돼요. 꼭 필요하면 이름·전화번호를 지우고 넣어요.' },
          { q: 'AI가 알려 준 논문 제목은 실제로 존재하는지 검색해 확인하는 것이 좋다.', a: 'O', e: 'AI는 존재하지 않는 논문·기사를 그럴듯하게 지어낼 수 있어요(환각).' },
          { q: '병해충 진단 앱의 오진으로 방제를 잘못했다면, 책임은 전적으로 앱 개발사에 있다.', a: 'X', e: '개발사와 결과를 그대로 쓴 사용자 모두에게 책임이 나뉠 수 있어요. 그래서 확인 과정을 기록해 둬요.' }
        ]
      }
    },
    {
      kicker: 'DEEPFAKE', title: '딥페이크, 속지도 만들지도 않기', min: 6,
      html:
        '<div class="cards c3">' +
        '<div class="card"><span class="ic">🎭</span><h4>딥페이크란?</h4><p>실제 사람의 <b>얼굴·목소리</b>를 AI로 합성해 진짜처럼 만든 영상·음성이에요.</p></div>' +
        '<div class="card"><span class="ic">🚨</span><h4>피해</h4><p>사기·명예훼손·성범죄에 악용돼요. 만들거나 퍼뜨리면 <b>법적 처벌</b>을 받을 수 있어요.</p></div>' +
        '<div class="card"><span class="ic">🛑</span><h4>멈추고 확인</h4><p>충격적인 영상일수록 <b>원출처</b>를 확인하고, 공유하기 전에 교차 검증해요.</p></div></div>',
      widget: {
        type: 'ox',
        items: [
          { q: 'SNS에 공개된 사진으로 만든 합성 영상은, 원본이 공개 자료이므로 당사자 동의가 필요 없다.', a: 'X', e: '공개된 사진이어도 초상권·인격권이 있어요. 동의 없는 합성·유포는 피해를 주고 처벌 대상이 될 수 있어요.' },
          { q: '“AI로 만듦” 표시(워터마크)가 없으면 그 영상은 진짜다.', a: 'X', e: '표시는 지워지거나 처음부터 없을 수 있어요. 표시만으로 판단하지 말고 다른 곳에서 확인해요.' },
          { q: '너무 자연스럽지만 충격적인 영상을 보면, 공유하기 전에 원출처와 공식 보도를 확인한다.', a: 'O', e: '공식 기관·언론 보도로 확인되기 전에는 퍼뜨리지 않아요.' },
          { q: '가족 목소리로 급하게 돈을 보내 달라는 전화가 오면, 끊고 직접 다시 연락해 확인한다.', a: 'O', e: '음성도 짧은 샘플로 복제될 수 있어요. 다른 채널로 확인해요.' }
        ]
      }
    },
    {
      kicker: '🌐 PROJECT', title: '내 “AI 사용 원칙” 만들기', min: 8,
      html:
        '<p class="lead">오늘 배운 4가지 키워드로 내 사이트의 <span class="hl">AI 사용 원칙 3가지</span>를 정해요. 다음 시간 점검과 사이트 맨 아래 안내에 그대로 써요.</p>' +
        '<div class="panel"><h3>📝 예시</h3><ol><li>AI로 만든 이미지·글·차트에는 “AI로 생성”이라고 표시한다.</li><li>AI가 쓴 숫자와 사례는 공식 자료로 확인하고 출처를 적는다.</li><li>만든 사람 정보는 이름(별명)과 한 줄 소개만 적는다.</li></ol></div>' +
        '<p class="small muted" style="margin:0">프롬프트를 복사한 뒤 <b>[내 주제]</b>를 내 주제로 바꿔서 보내요.</p>',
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
    '<b>편향</b>은 치우친 데이터나 잘못 고른 기준에서 생긴다 → 고르게 모은 데이터 + <b>집단별 성적 확인</b>',
    '<b>저작권</b>은 사람의 창작을 보호한다 · AI 서비스의 이용약관 확인',
    '<b>라이선스</b>: CC(BY·NC·ND·SA)와 공공누리 — 표시된 조건을 읽고 지키기',
    '<b>개인정보 최소 입력 · 사실 확인 · AI 사용 공개 · 책임</b>, 딥페이크는 만들지도 퍼뜨리지도 않기',
    '내 <b>AI 사용 원칙 3가지</b>를 정해 사이트 점검의 기준으로 삼기'
  ],
  exit: '내 사이트에서 편향·저작권·개인정보 중 위험이 가장 큰 항목은 무엇이고, 그렇게 판단한 근거는?',
  homework: '오늘 정한 내 AI 사용 원칙으로 사이트를 미리 훑어보고, 이미지·자료의 <b>출처와 사용한 AI·프롬프트 메모</b>를 완성해 오세요. 다음 시간에 점검하고 고쳐서 다시 배포해요.'
},

/* ===================== 25회차 ===================== */
{
  n: 25, part: 'Ⅳ', title: 'AI 윤리 ② 생각 정리와 내 사이트 점검',
  subtitle: '정답 없는 문제에 내 입장을 정리하고, 내 웹사이트를 윤리·저작권 기준으로 고쳐 다시 배포하기',
  tags: ['💭 생각 정리', '🛠️ 점검', '🌐 프로젝트'],
  hook: '내 사이트를 처음 보는 사람이 자료의 출처, AI 사용 범위, 개인정보 노출 여부를 확인할 수 있을까?',
  goals: [
    '정답이 없는 AI 윤리 문제에 대해 근거를 들어 내 입장을 정리하고, 반대 의견도 생각해 볼 수 있다.',
    '내 웹사이트를 윤리·저작권·개인정보 기준으로 점검하고 고칠 수 있다.',
    '방문자의 눈으로 내 사이트를 다시 점검하고 고칠 점을 구체적으로 적을 수 있다.',
    '개인 웹사이트 시연 발표의 구성을 계획한다.'
  ],
  slides: [
    {
      kicker: 'REVIEW', title: '지난 시간 복습', min: 4,
      html:
        '<p class="lead">지난 시간에는 <b>편향의 원인, 저작권·라이선스, 개인정보·책임성, 딥페이크</b>를 다루고 내 <b>AI 사용 원칙</b>을 정했어요.</p>' +
        '<div class="panel"><h3>🧭 오늘 할 일</h3><ol><li>생각 정리: 정답 없는 AI 문제</li><li>내 사이트 <b>점검 → 고치기 → 다시 배포</b></li><li>최종 점검, 시연 발표 계획</li></ol></div>',
      widget: {
        type: 'ox',
        items: [
          { q: '전체 정확도가 높으면 특정 집단에 대한 편향은 없다고 볼 수 있다.', a: 'X', e: '평균은 집단 간 차이를 가려요. 집단별 성적을 따로 봐야 해요.' },
          { q: 'CC BY-ND 사진은 만든 사람을 표시하면 잘라 내거나 색을 바꿔 써도 된다.', a: 'X', e: 'ND(고치지 않기)는 원본 그대로만 쓸 수 있어요.' },
          { q: '사람의 손길 없이 AI가 만든 이미지는 저작권을 인정받기 어렵다.', a: 'O', e: '저작권은 사람이 창작한 것을 보호해요.' },
          { q: '개인정보가 든 파일을 저장소에서 삭제하고 커밋하면, 이전 기록에서도 사라진다.', a: 'X', e: '이전 커밋에 그대로 남아 누구나 볼 수 있어요. 처음부터 올리지 않아요.' }
        ]
      }
    },
    {
      kicker: 'VIDEO', title: '영상으로 보는 자율주행차의 선택', min: 5, minText: '약 5분 (영상)',
      html:
        '<p class="lead">사고를 피할 수 없다면 자율주행차는 <b>누구를 지켜야</b> 할까요? 내 생각을 한 줄로 적으며 봐요.</p>' +
        '<p class="muted small" style="margin:0">출처: EBS 「세상의 모든 법칙」 · 처음~4:26 구간</p>',
      layout: 'split-r',
      widget: [
        { type: 'video', url: 'https://youtu.be/xms3OOi6uHM', end: 266, title: '세상의 모든 법칙: 트롤리 딜레마, 당신의 선택은?', file: 'part4.js' },
        {
          type: 'reveal', left: true, cols: 1, hint: '영상을 본 뒤 눌러서 확인 👆', tap: '볼 것 확인',
          items: [
            { icon: '📊', front: '설문에 답한 사람들의 마음은 어떻게 엇갈렸나요?', back: '<b>76%</b>는 보행자 10명을 살리는 쪽이 더 도덕적이라고 했어요. 하지만 <b>내가 그런 차를 산다</b>고 하면 <b>절반</b>이 동의하지 않았어요.' },
            { icon: '❓', front: '자율주행차의 선택은 누가 정하나요?', back: '위급할 때의 선택을 사람이 <b>미리 프로그램으로 정해야</b> 해요. 누가 정하고 <b>누가 책임질지</b> 다음 화면에서 생각해요.' }
          ]
        }
      ]
    },
    {
      kicker: 'THINK', title: '생각 정리: 나의 입장은?', min: 12,
      html:
        '<p class="lead">정답이 하나로 정해지지 않은 문제들이에요. 하나를 골라 아래 순서로 내 생각을 노트에 정리해요.</p>' +
        '<div class="flow">' +
        '<div class="box">🙋 입장</div><span class="arr">→</span>' +
        '<div class="box">👥 관련된 사람<small>누가 이익·피해를 보나</small></div><span class="arr">→</span>' +
        '<div class="box">📌 근거 2개<small>사실 1(실제 사고·통계) + 원칙 1(“공정해야 한다” 등)</small></div><span class="arr">→</span>' +
        '<div class="box">🤔 반대 의견과 답변</div><span class="arr">→</span>' +
        '<div class="box">✍️ 결론<small>“~라면 ~해야 한다”</small></div></div>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 4, hint: '눌러서 생각할 거리 보기 👆',
        items: [
          { icon: '🚜', front: '자율주행 농기계의 사고', back: '자율주행 트랙터가 농로에서 사고를 냈다면 제조사·소프트웨어 개발사·운용 농민 중 <b>누가, 어떤 근거로</b> 책임져야 할까?' },
          { icon: '📡', front: '농업 데이터의 주인', back: '스마트팜 기업이 농가의 센서 데이터로 모델을 학습해 판매한다면 데이터와 수익은 누구의 것일까? 농가는 <b>어떤 조건</b>을 요구할 수 있을까?' },
          { icon: '📝', front: 'AI로 쓴 과제', back: '아이디어 탐색, 문장 교정, 초안 작성, 전체 작성 — <b>어디까지</b> 허용하고, 어떻게 공개하게 해야 할까?' },
          { icon: '🧑‍💼', front: 'AI 면접관', back: 'AI가 면접 영상으로 점수를 매긴다면 공정할까? AI만으로 내린 결정에는 <b>설명을 요구할 권리</b>가 이미 법에 있어요. 사람이 마지막에 확인만 한 경우에도 이 권리를 줘야 할까?' }
        ]
      }
    },
    {
      kicker: 'CHECKLIST', title: '내 웹사이트 윤리·저작권 점검', min: 9,
      html:
        '<p class="lead">내 사이트를 열어 두고 <span class="hl">4가지</span>를 하나씩 확인해, 걸리는 곳을 기록해요.</p>' +
        '<table class="simple"><tr><th>점검 항목</th><th>확인할 질문</th></tr>' +
        '<tr><td>🖼️ 출처·라이선스</td><td>직접 만들었거나 사용이 허락된 자료인가? 출처를 적고 표시된 조건(CC·공공누리)을 지켰나?</td></tr>' +
        '<tr><td>🏷️ AI 생성 표시</td><td>AI로 만든 이미지·글·차트에 “AI로 생성” 표시가 있나?</td></tr>' +
        '<tr><td>🔐 개인정보</td><td>전화번호·학번·주소·얼굴 사진이 동의 없이 들어가 있지 않나?</td></tr>' +
        '<tr><td>🔎 사실 확인</td><td>AI가 쓴 숫자·사례를 공식 자료로 확인했나?</td></tr></table>',
      widget: {
        type: 'ox', title: '이런 사이트, 괜찮을까요?',
        items: [
          { q: '검색으로 찾은 농장 사진을 출처 없이 내 사이트 첫 화면에 써도 된다.', a: 'X', e: '검색 결과의 사진도 대부분 저작권이 있어요. 직접 찍거나 AI로 만들거나, 사용이 허락된 자료를 쓰고 출처를 적어요.' },
          { q: 'AI로 만든 대표 이미지 아래에 “AI로 생성한 이미지”라고 적어 둔다.', a: 'O', e: '보는 사람이 실제 사진으로 오해하지 않도록 투명하게 밝혀요.' },
          { q: '만든 사람 소개에 연락하기 좋게 내 전화번호와 학번을 넣는다.', a: 'X', e: '공개 사이트는 누구나 볼 수 있어요. 이름(또는 별명)과 한 줄 소개 정도만 적어요.' },
          { q: '출처 표시 조건이 붙은 공공누리 통계로 AI가 새 그래프를 그려 줬다면, 원래 자료의 출처는 적지 않아도 된다.', a: 'X', e: 'AI가 다시 그려도 원래 자료의 조건은 그대로 지켜야 해요. 숫자가 원래 자료와 같은지도 확인해요.' }
        ]
      }
    },
    {
      kicker: 'FOOTER', title: '사이트 맨 아래 “AI 사용·출처 안내” 만들기', min: 7,
      html:
        '<p class="lead">사이트 맨 아래에 <span class="hl">AI 사용·출처 안내</span>를 넣으면 점검 항목 여러 개가 한 번에 해결돼요. 지난 시간 정한 <b>AI 사용 원칙</b>도 함께 적어요.</p>' +
        '<div class="panel"><h3>🏷️ 안내 예시</h3><p class="small" style="margin:0">🤖 대표 이미지는 생성형 AI로 만들었고, 소개 글은 AI 초안을 제가 고쳐 썼어요.<br>📚 자료 출처: ○○기관 △△ 통계(2026)<br>📷 사진: □□기관, 공공누리</p></div>',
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
        '<div class="callout warn">다시 올릴 때도 파일 이름은 <b>index.html</b> 그대로 두고, 이미지 이름을 바꿨다면 코드 속 경로도 함께 바꿔요. 이미 커밋한 개인정보는 이력에 남아요. 심각하면 파일을 내 컴퓨터에 저장해 개인정보를 지운 뒤, 저장소를 삭제하고(Settings 맨 아래 <b>Delete this repository</b>) 같은 이름으로 새로 만들어 Pages를 다시 켜요.</div>' +
        '<div class="callout ok">고친 뒤에는 다음 장에서 방문자의 눈으로 <b>최종 점검</b>해요.</div>',
      widget: {
        type: 'steps', intro: '걸린 곳이 많으면 개인정보 → 출처 → AI 표시 순으로 급한 것부터 고쳐요.',
        steps: [
          { icon: '📝', title: '문제 목록', body: '4가지 점검 항목에서 걸린 곳을 한 줄씩 적어요.' },
          { icon: '🛠️', title: '고치기', body: '출처 없는 사진은 바꾸거나 출처를 적고, 개인정보는 지워요. 앞에서 만든 <b>AI 사용·출처 안내</b>는 내 index.html 전체와 함께 AI에게 주고 “맨 아래에 넣은 전체 코드를 줘”라고 요청해요.' },
          { icon: '⬆️', title: '다시 올리기', body: '같은 이름(index.html)으로 다시 올리거나, 저장소에서 index.html을 눌러 연 뒤 ✏️ 아이콘으로 고쳐요. “이미지 출처 추가, 연락처 삭제”처럼 수정 내용을 담은 메시지로 <b>Commit</b> → 1~2분 뒤 반영돼요.' },
          { icon: '📱', title: '휴대폰 확인', body: '공개 주소를 휴대폰으로 열어 고친 부분이 반영됐는지, 깨진 곳은 없는지 확인해요.' }
        ]
      }
    },
    {
      kicker: 'FINAL CHECK', title: '방문자의 눈으로 최종 점검', min: 7,
      html:
        '<p class="lead">고친 사이트를 휴대폰으로 열고, 처음 온 방문자라고 생각하며 <span class="hl">점검 항목</span>마다 별점을 매겨요.</p>' +
        '<div class="panel"><h3>📝 꼭 적을 것</h3><ul><li>👍 잘된 점 1개 — 위치와 이유</li><li>💡 발표 전에 고칠 점 1개 — 위치, 문제, 수정 방법</li></ul></div>' +
        '<p class="small muted">별 개수보다 <b>왜 그 점수인지</b> 이유를 적는 것이 더 중요해요.</p>',
      widget: {
        type: 'rubric', self: true,
        items: [
          { t: '🖼️ 출처·라이선스', d: '자료마다 출처가 있고, 표시된 조건(CC·공공누리)을 지켰나요?' },
          { t: '🏷️ AI 사용 공개', d: 'AI로 만든 것에 표시가 있고, 어떤 AI를 썼는지, 직접 고친 부분이 어디인지 보이나요?' },
          { t: '🔐 개인정보', d: '전화번호·학번·얼굴 사진이 동의 없이 올라가 있지 않나요?' },
          { t: '🔎 사실 확인', d: '숫자·사례에 출처가 있고, 원래 자료와 같나요?' },
          { t: '📱 휴대폰·읽기 쉬움', d: '휴대폰에서 깨지지 않고, 이미지 설명(alt)이 있고, 글자가 잘 읽히나요?' }
        ]
      }
    },
    {
      kicker: '🎤 PLAN', title: '내 웹사이트 시연 계획 세우기', min: 6,
      html:
        '<p class="lead">26~27회차 발표는 <span class="hl">내 웹사이트를 직접 열어 시연</span>해요. 1인당 <b>시연 2~4분 + 질문 1분</b>(수강 인원에 따라 정해요).</p>' +
        '<div class="panel"><h3>📋 발표 전 체크</h3><ul><li>보여 줄 구역 순서 정하기</li><li>인터넷이 끊길 때를 대비해 <b>화면 캡처</b> 준비</li><li>AI 결과물, 대표 프롬프트, <b>확인한 방법</b>(비교한 자료, 고치기 전후) 미리 표시</li></ul></div>',
      widget: {
        type: 'steps', flow: true, intro: '시연 3분 기준이에요. 4분이면 결과물을 더 보여 주고, 2분이면 각 단계를 한두 문장으로 줄여요.',
        steps: [
          { icon: '❓', title: '문제 30초', body: '첫 화면을 보여 주며 누구의 어떤 문제인지, 왜 중요한지 보여 주는 자료 1개를 제시해요.' },
          { icon: '🤖', title: 'AI 활용 40초', body: '어떤 AI를 왜 골랐는지, 대표 <b>프롬프트</b>와 사람이 수정한 부분을 설명해요.' },
          { icon: '🎁', title: '결과물 1분', body: 'AI 결과물(차트·이미지·영상·자동화)을 직접 보여 주고, 맞는지 어떻게 <b>확인</b>했는지 함께 말해요.' },
          { icon: '⚠️', title: '한계·윤리 30초', body: 'AI가 틀린 점, 데이터의 한계, 점검하며 고친 점(출처·AI 표시·개인정보)을 말해요.' },
          { icon: '💬', title: '배운 점 20초', body: '다음에 다시 한다면 무엇을, 왜 바꿀지로 마무리해요.' }
        ]
      }
    }
  ],
  summary: [
    '정답 없는 문제는 <b>입장 → 관련된 사람 → 근거 → 반대 의견과 답변 → 결론</b> 순서로 정리한다',
    '<b>내 사이트 점검</b>: 출처·라이선스 · AI 사용 공개 · 개인정보 · 사실 확인 → 고쳐서 다시 배포',
    '사이트 맨 아래 <b>AI 사용·출처 안내</b>로 투명하게 밝히기, 커밋한 개인정보는 이력에 남는다',
    '발표는 <b>1인당 시연 2~4분 + 질문 1분</b>: 문제(근거) → AI 활용 → 결과물(확인) → 한계 → 배운 점'
  ],
  exit: '내 사이트 점검에서 발견한 문제 한 가지와 그 근거, 발표 전에 고칠 점 한 가지는?',
  homework: '26회차부터 개인 웹사이트를 발표해요. <b>내 웹사이트를 직접 열어 시연</b>하는 방식이에요(1인당 시연 2~4분 + 질문 1분). 사이트 주소를 확인하고, 오늘 적은 고칠 점을 반영한 뒤 문제 → AI 활용 → 결과물 → 한계 → 배운 점 순서로 시연 연습을 해 오세요.'
},

/* ===================== 26회차 ===================== */
{
  n: 26, part: 'Ⅳ', title: '종합 프로젝트 발표 1부',
  subtitle: '내 웹사이트를 직접 열어 시연해요',
  tags: ['🎤 발표', '🌐 시연', '⭐ 평가'],
  hook: '동료들은 어떤 문제를, 어떤 AI로, 어떤 근거를 들어 해결했을까?',
  goals: [
    'AI를 활용한 프로젝트의 문제·방법·결과·확인 방법·한계를 웹사이트 시연으로 순서 있게 발표할 수 있다.',
    '동료의 웹사이트와 발표를 평가표에 따라 평가하고, 근거를 묻는 질문을 할 수 있다.',
    'AI 활용의 한계와 개선점을 스스로 돌아볼 수 있다.'
  ],
  slides: [
    {
      kicker: 'GUIDE', title: '발표는 이렇게 구성해요', min: 3,
      html: '<p class="lead">발표는 슬라이드 대신 <b>내 웹사이트 주소를 열어 직접 시연</b>해요. 1인당 시간은 <b>수강 인원</b>에 맞춰 정해요.</p>' +
        '<table class="simple"><tr><th>수강 인원</th><th>1부 (26회차)</th><th>2부 (27회차)</th><th>1인당</th></tr>' +
        '<tr><td>~18명</td><td>10명</td><td>나머지</td><td>시연 4분 + 질문 1분</td></tr>' +
        '<tr><td>19~22명</td><td>12명</td><td>나머지</td><td>시연 3분 + 질문 1분</td></tr>' +
        '<tr><td>23~30명</td><td>17명</td><td>나머지</td><td>시연 2분 + 질문 1분</td></tr></table>',
      layout: 'stack',
      widget: {
        type: 'steps', flow: true,
        steps: [
          { icon: '❓', title: '문제', body: '첫 화면을 보여 주며: 누구의 어떤 문제인가요? 왜 중요한지 보여 주는 자료(출처 포함)는?' },
          { icon: '🤖', title: 'AI 활용', body: '어떤 AI를, 왜, 어떻게 썼나요? 대표 프롬프트와 직접 고친 부분을 밝혀 주세요.' },
          { icon: '🎁', title: '결과물·확인', body: 'AI 결과물(차트·이미지·영상·자동화)을 직접 보여 주고, 맞는지 어떻게 확인했는지 설명해 주세요.' },
          { icon: '⚠️', title: '한계', body: 'AI의 오류, 데이터의 한계, 윤리·저작권 점검에서 고친 점은?' },
          { icon: '💬', title: '배운 점', body: '다음에 다시 한다면 무엇을, 왜 바꾸겠어요?' }
        ]
      }
    },
    {
      kicker: 'ORDER', title: '발표 순서 정하기', min: 2,
      html:
        '<p class="lead">순서 정하기 칸에 <b>수강생 전체</b>를 이름이나 번호로 한 줄에 하나씩 적고 [순서 섞기]를 눌러요. 앞에서부터 인원표만큼 <b>오늘</b>, 나머지는 <b>27회차</b>에 발표해요. 순서는 이 컴퓨터에 저장되고, 발표가 끝난 사람은 <b>이름을 눌러 ✓</b> 표시해요. 만약을 위해 사진도 한 장 찍어 두세요.</p>' +
        '<div class="panel"><h3>📋 발표 전 체크</h3><ul><li>내 <b>웹사이트 주소</b> 열어 두기 (휴대폰 화면도 준비)</li><li>보여 줄 구역·AI 결과물 순서 정하기</li><li>인터넷이 안 될 때를 대비한 화면 캡처</li></ul></div>' +
        '<div class="callout">청중은 평가표를 열어 두고, 발표마다 근거를 묻는 질문을 하나씩 준비해요.</div>',
      widget: { type: 'picker', names: ['1번', '2번', '3번', '4번', '5번', '6번', '7번', '8번', '9번', '10번'] }
    },
    {
      kicker: 'TIMER', title: '발표 타이머', min: 55, minText: '약 55분 (개인 시연 + 질문)',
      html: '<p class="small" style="margin:0"><b>준비</b>: [작은 창 띄우기]를 누르고 새 탭에서 발표자의 사이트를 열어요. 크롬·엣지에서는 타이머가 사이트 위에 계속 떠 있어요.<br><b>시연</b>: 시간을 고르고 [시작]을 눌러요(기본 3분, 인원표에 맞춰 2~4분). <b>질문</b>: [1분]을 고르고 [시작]을 눌러요. 다음 발표자는 이때 <b>미리 주소를 준비</b>해요.</p>',
      layout: 'stack',
      widget: { type: 'timer', minutes: [1, 2, 3, 4], def: 3 }
    },
    {
      kicker: 'PEER REVIEW', title: '동료 평가표', minText: '발표 중',
      html:
        '<p class="lead">각 항목을 <b>별 1~5개</b>로 평가해요. 발표뿐 아니라 <span class="hl">웹사이트 자체</span>도 함께 보고, 왜 그 점수인지 한마디 붙여요.</p>' +
        '<div class="panel"><h3>💬 피드백 한 줄 쓰기</h3><ul><li>👍 강점: “○○ 구역 차트에 출처가 있어서 문제가 얼마나 큰지 잘 보였다”</li><li>💡 제안: “AI가 쓴 숫자를 어떤 자료로 확인했는지 한 줄 추가하면 좋겠다”</li></ul></div>' +
        '<div class="callout">점수와 한 줄은 <b>종이에 적어</b> 발표자에게 전해요. 옮겨 적은 뒤 [저장하고 다음 발표자]를 누르면 점수가 <b>이 기기에 남아</b>, 상을 뽑을 때 다시 볼 수 있어요.</div>',
      widget: { type: 'rubric', items: window.__RUBRIC_WEB }
    },
    {
      kicker: 'Q&A', title: '좋은 질문 카드', minText: '발표 중',
      html: '<p class="lead">질문이 떠오르지 않으면 카드를 눌러 참고하세요. 좋은 질문은 <span class="hl">“그건 어떻게 확인했나요?”</span>처럼 근거를 정중하게 물어요.</p>',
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
    '발표 구조: <b>문제(근거) → AI 활용(공개) → 결과물(확인) → 한계 → 배운 점</b>, 웹사이트를 직접 열어 시연',
    '평가는 발표와 <b>웹사이트 자체</b>를 함께, 점수에는 <b>이유 한마디</b>를 붙인다',
    '좋은 질문은 근거를 정중하게 물어 발표자와 청중 모두의 이해를 넓힌다'
  ],
  exit: '오늘 시연 중 AI 활용이 가장 설득력 있었던 사이트와, 평가표 항목에 비춘 그 이유는?',
  homework: '27회차 발표자는 오늘 본 발표에서 배운 점을 참고해 <b>내 웹사이트와 시연</b>을 다듬어 오세요. 오늘 발표한 사람은 받은 제안을 사이트에 반영해 두세요.'
},

/* ===================== 27회차 ===================== */
{
  n: 27, part: 'Ⅳ', title: '종합 프로젝트 발표 2부',
  subtitle: '나머지 수강생의 웹사이트 시연, 그리고 한 학기 돌아보기',
  tags: ['🎤 발표', '🌐 시연', '🎓 마무리'],
  hook: '한 학기 전과 비교해, AI의 답을 판단하는 기준이 어떻게 달라졌을까?',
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
        '<div class="panel"><h3>📋 오늘의 진행</h3><ol><li>1부에서 정한 순서 확인하기 (같은 컴퓨터라면 그대로 나와요. 안 나오면 1부 때 찍은 사진을 보고 이름을 순서대로 적어요)</li><li>개인 시연 + 질의응답 + 동료 평가</li><li>상 뽑기</li><li>한 학기 돌아보기</li></ol></div>',
      widget: { type: 'picker', tap: '순서 확인하기 (없으면 섞기)', names: ['11번', '12번', '13번', '14번', '15번', '16번', '17번', '18번', '19번', '20번'] }
    },
    {
      kicker: 'TIMER', title: '발표 타이머', min: 45, minText: '약 45분 (개인 시연 + 질문)',
      html: '<p class="small" style="margin:0"><b>준비</b>: [작은 창 띄우기]를 누르고 새 탭에서 발표자의 사이트를 열어요. 크롬·엣지에서는 타이머가 사이트 위에 계속 떠 있어요.<br><b>시연</b>: 시간을 고르고 [시작]을 눌러요(기본 3분, 1부와 같은 시간). <b>질문</b>: [1분]을 고르고 [시작]을 눌러요. 다음 발표자는 이때 <b>미리 주소를 준비</b>해요.</p>',
      layout: 'stack',
      widget: { type: 'timer', minutes: [1, 2, 3, 4], def: 3 }
    },
    {
      kicker: 'PEER REVIEW', title: '동료 평가표', minText: '발표 중',
      html:
        '<p class="lead">1부와 같은 기준으로 <b>발표와 웹사이트</b>를 함께 평가해요.</p>' +
        '<div class="panel"><h3>💬 피드백 한 줄 쓰기</h3><ul><li>👍 강점 하나 — 어느 항목에서, 무엇이 좋았는지</li><li>💡 개선점 하나 — 어디를, 어떻게 고치면 좋을지</li></ul><p class="small" style="margin:.4em 0 0">종이에 적어 발표자에게 전해요. 점수는 [저장하고 다음 발표자]를 누르면 이 기기에 남아요.</p></div>' +
        '<div class="callout ok">🏆 발표가 모두 끝나면 <b>“AI 활용상”, “아이디어상”, “웹사이트상”</b>을 함께 뽑아요. 추천할 때는 이유를 한 문장으로 말해요. 저장한 점수를 참고하세요.</div>',
      widget: { type: 'rubric', items: window.__RUBRIC_WEB }
    },
    {
      kicker: 'REVIEW', title: '한 학기 돌아보기', min: 8,
      html:
        '<p class="lead">파트별 카드를 눌러 한 학기의 핵심 개념을 확인하세요.</p>' +
        '<div class="panel"><h3>✍️ 노트에 정리하기</h3><ul><li>내 웹사이트에 쓴 개념·기술을 파트별로 연결하기</li><li>한 학기 동안 AI의 답이 틀렸던 사례 하나와, 그것을 발견한 방법</li><li>내 전공(물·농업기계·생물시스템)에서 AI를 적용할 문제 하나와 확인 방법</li></ul></div>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 4, hint: '눌러서 키워드 보기 👆',
        items: [
          { icon: '🧭', front: 'Ⅰ 개요 (1~5회차)', back: 'AI의 정의 · AI 안에 머신러닝, 그 안에 딥러닝 · 지도·비지도·강화학습 · 판별 vs 생성 · <b>데이터의 품질</b>' },
          { icon: '🧠', front: 'Ⅱ 모델 (6~11회차)', back: '인공 뉴런 · <b>틀린 만큼 조금씩 고쳐 가며 학습</b> · 과적합 · 트랜스포머 · LLM · AI 에이전트' },
          { icon: '🛠️', front: 'Ⅲ 적용 (12~19회차)', back: '데이터 분석 · 상관 vs 인과 · 이미지 인식·생성 · 영상 인식·생성 · <b>MCP 자동화</b>' },
          { icon: '🚀', front: 'Ⅳ 응용 (20~27회차)', back: '웹·GitHub Pages · 피드백 제어 · 예측 오차 · <b>정밀도·재현율</b> · 편향·저작권·책임 · 개인 프로젝트 웹사이트' }
        ]
      }
    },
    {
      kicker: 'NEXT', title: '앞으로의 나와 AI', min: 5,
      html:
        '<div class="big-q">AI는 나를 대신하는 존재가 아니라,<br>나를 더 멀리 가게 하는 도구예요.</div>' +
        '<div class="cards c3">' +
        '<div class="card accent"><span class="ic">🔁</span><h4>매일 조금씩</h4><p>공부·일에서 AI를 작게라도 꾸준히 써 보기</p></div>' +
        '<div class="card accent"><span class="ic">🔎</span><h4>의심하고 확인</h4><p>AI의 답을 그대로 믿지 않고 검증하기</p></div>' +
        '<div class="card accent"><span class="ic">🤝</span><h4>바르게 쓰기</h4><p>저작권·개인정보·공정성을 지키기</p></div></div>',
      widget: {
        type: 'ox', title: '✔ 마지막 OX 퀴즈',
        items: [
          { q: '정상 95%·병 5%인 데이터에서 정확도가 95%라면, 그것만으로 쓸모 있는 진단 모델이라고 할 수 있다.', a: 'X', e: '23회차 — 모두 “정상”이라 답해도 95%예요. 재현율·정밀도를 함께 봐야 해요.' },
          { q: '학습 데이터에서 오차가 0이면 새 데이터에서도 반드시 잘 맞힌다.', a: 'X', e: '8회차 — 과적합일 수 있어요. 학습에 쓰지 않은 검증·시험 데이터로 평가해야 해요.' },
          { q: 'GitHub Pages 같은 정적 호스팅만으로도 방문자 의견을 서버에 저장하는 게시판을 만들 수 있다.', a: 'X', e: '21회차 — 정적 호스팅은 파일을 그대로 보낼 뿐, 서버에서 저장·처리하지 않아요.' },
          { q: 'AI 결과를 보고 내린 결정이라도, 그 결과를 쓴 사람이 근거와 확인 과정을 설명할 책임이 있다.', a: 'O', e: '24회차 — AI는 책임질 수 없어요.' }
        ]
      }
    }
  ],
  summary: [
    'AI는 <b>데이터에서 패턴을 배워</b> 판단하고 만들어 내는 도구 — 결과는 항상 확인한다',
    'AI를 잘 쓰는 사람 = <b>명확한 요청(프롬프트)</b> + <b>자료로 확인하는 습관</b> + <b>책임 있는 사용</b>',
    '한 학기 동안 만든 내 웹사이트는 나의 포트폴리오가 된다'
  ],
  exit: '내 전공 분야에서 AI로 풀어 보고 싶은 문제 하나와, 그 결과가 맞는지 확인할 방법(예: 평균 오차, 재현율)은?'
}
);
