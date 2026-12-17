/* 파트 Ⅳ 응용 — 20~27회차 */
(function () {
  var EX_BASIC =
    '<!doctype html>\n<html lang="ko">\n<head>\n  <meta charset="utf-8">\n  <title>나의 첫 웹페이지</title>\n</head>\n<body>\n' +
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
    { t: '문제 정의', d: '첫 화면에서 해결하려는 문제가 분명하게 보이는가?' },
    { t: 'AI 활용의 적절성', d: '사이트 속 AI 결과물이 문제 해결에 잘 쓰였고, 만든 AI·프롬프트를 밝혔는가?' },
    { t: '웹사이트 완성도', d: '주소가 잘 열리고, 구역이 읽기 쉽게 구성됐는가? 휴대폰에서도 잘 보이는가?' },
    { t: '한계·윤리 고려', d: '출처·AI 생성 표시·개인정보를 챙기고, AI의 한계를 밝혔는가?' },
    { t: '시연 전달력', d: '사이트를 직접 보여 주며 시간 안에 이해하기 쉽게 전달했는가?' }
  ];
})();

window.LESSONS.push(
/* ===================== 20회차 ===================== */
{
  n: 20, part: 'Ⅳ', title: 'HTML·CSS와 AI 코딩',
  subtitle: '웹페이지의 뼈대와 옷을 알고, AI에게 웹페이지를 만들어 달라고 하기',
  tags: ['💻 실습', '🤖 AI 코딩', '🌐 프로젝트'],
  hook: '코드를 한 줄도 몰라도 웹페이지를 만들 수 있을까?',
  goals: [
    'HTML·CSS·JavaScript의 역할과 기본 태그를 안다.',
    'CSS로 색·크기·상자·배치를 바꿔 볼 수 있다.',
    'AI에게 웹페이지 제작을 요청하고, 받은 코드를 읽고 대화로 고칠 수 있다.',
    '내 웹사이트의 첫 화면 시안을 AI와 함께 만든다.'
  ],
  slides: [
    {
      kicker: 'CONCEPT', title: '웹페이지는 3가지로 만들어져요', min: 4,
      html:
        '<div class="cards c3">' +
        '<div class="card accent"><span class="ic">🦴</span><h4>HTML</h4><p>내용과 <b>뼈대</b>: 제목, 문단, 사진, 링크</p></div>' +
        '<div class="card accent"><span class="ic">👕</span><h4>CSS</h4><p><b>옷</b>(디자인): 색, 글꼴, 배치</p></div>' +
        '<div class="card accent"><span class="ic">🏃</span><h4>JavaScript</h4><p><b>동작</b>: 버튼 누르기, 계산, 애니메이션</p></div></div>' +
        '<table class="simple"><tr><th>태그</th><th>뜻</th><th>예시</th></tr>' +
        '<tr><td><code>&lt;h1&gt;</code></td><td>가장 큰 제목</td><td><code>&lt;h1&gt;햇살농장&lt;/h1&gt;</code></td></tr>' +
        '<tr><td><code>&lt;p&gt;</code></td><td>문단</td><td><code>&lt;p&gt;안녕하세요&lt;/p&gt;</code></td></tr>' +
        '<tr><td><code>&lt;img&gt;</code></td><td>그림</td><td><code>&lt;img src="tomato.jpg"&gt;</code></td></tr>' +
        '<tr><td><code>&lt;a&gt;</code></td><td>링크</td><td><code>&lt;a href="주소"&gt;가기&lt;/a&gt;</code></td></tr>' +
        '<tr><td><code>&lt;ul&gt;&lt;li&gt;</code></td><td>목록</td><td><code>&lt;li&gt;딸기&lt;/li&gt;</code></td></tr></table>' +
        '<p class="small muted">태그는 보통 <code>&lt;열기&gt;</code>와 <code>&lt;/닫기&gt;</code>가 짝을 이뤄요.</p>',
      layout: 'stack'
    },
    {
      kicker: 'HANDS-ON', title: '직접 고쳐 보는 HTML', min: 10,
      html: '<p class="small" style="margin:0">예시를 고른 뒤 왼쪽 코드의 <b>글자를 바꾸고</b> [▶ 실행]을 눌러 보세요(단축키 Ctrl+Enter). 오른쪽 미리보기가 바로 바뀌어요. 이름·색깔·이모지를 내 것으로 바꿔 보세요!</p>',
      layout: 'stack',
      widget: { type: 'editor', examples: window.__EX }
    },
    {
      kicker: 'CSS MINI', title: 'CSS로 옷 입히기 미니 실습', min: 9,
      html: '<p class="small" style="margin:0"><b>CSS 미션</b> ① 제목 색을 내가 좋아하는 색으로 ② 글자 크기 키우기 ③ 상자 모서리를 더 둥글게(<code>border-radius</code>) ④ 센서 카드 3개를 세로로 쌓기(<code>.row</code>에 <code>flex-direction: column;</code> 추가). 색은 <code>green</code>처럼 이름으로도, <code>#2e8b3d</code>처럼 코드로도 쓸 수 있어요.</p>',
      layout: 'stack',
      widget: { type: 'editor', examples: window.__EX_CSS }
    },
    {
      kicker: 'AI CODING', title: 'AI에게 웹페이지 만들어 달라고 하기', min: 10,
      html:
        '<p class="lead">코드를 몰라도 AI에게 <span class="hl">말로 설명</span>하면 HTML을 만들어 줘요. 받은 코드를 <code>index.html</code>로 저장하면 끝!</p>' +
        '<ol><li>프롬프트를 복사해 AI(ChatGPT·Claude·Gemini 등)에 붙여 넣기</li><li>받은 코드를 앞에서 쓴 편집기(20-3)에 붙여 넣어 확인</li><li>“버튼 색을 초록으로 바꿔 줘”처럼 <b>대화로 수정</b></li><li>메모장에 붙여 넣고 <code>index.html</code>로 저장 (파일 형식 <b>모든 파일</b>, 인코딩 <b>UTF-8</b>)</li></ol>',
      widget: {
        type: 'prompt', title: '🧩 웹페이지 요청 만들기',
        template: '{kind} 웹페이지를 HTML 파일 하나로 만들어 줘. {content} 디자인은 {style}. {cond}',
        fields: [
          { key: 'kind', label: '종류', options: ['나를 소개하는', '우리 농장을 홍보하는', '내 프로젝트를 소개하는'] },
          { key: 'content', label: '내용', options: ['이름, 관심 분야, 좋아하는 것을 넣어 줘.', '대표 상품 3개와 주문 버튼을 넣어 줘.', '문제, AI로 해결한 방법, 결과(AI 결과물을 넣을 자리 포함), 만든 사람 소개 순서로 구성해 줘.'] },
          { key: 'style', label: '디자인', options: ['밝고 깔끔하게', '자연 느낌의 초록색 위주로', '카드 형태로 귀엽게'] },
          { key: 'cond', label: '조건', options: ['CSS와 JavaScript도 같은 파일 안에 넣고, 휴대폰에서도 보기 좋게 해 줘.', '초보자도 고칠 수 있게 코드에 한글 주석을 달아 줘.'] }
        ]
      }
    },
    {
      kicker: 'CODE READING', title: 'AI가 만든 코드, 읽어 보고 쓰기', min: 7,
      html:
        '<p class="lead">AI 코드를 그대로 붙여 넣기 전에 <span class="hl">한 번 읽어 보는 습관</span>이 중요해요.</p>' +
        '<div class="cards" style="grid-template-columns:1fr">' +
        '<div class="card"><span class="ic">💬</span><h4>주석부터 읽기</h4><p><code>&lt;!-- --&gt;</code>, <code>/* */</code> 안의 설명을 보면 구역이 보여요.</p></div>' +
        '<div class="card"><span class="ic">❓</span><h4>모르는 줄은 질문</h4><p>“이 줄이 하는 일을 쉽게 설명해 줘”라고 AI에게 물어봐요.</p></div>' +
        '<div class="card"><span class="ic">🔍</span><h4>수상한 곳 확인</h4><p>모르는 외부 주소·개인정보·이상한 스크립트가 없는지 살펴봐요.</p></div></div>',
      widget: {
        type: 'sort', q: '이 코드는 HTML·CSS·JavaScript 중 무엇일까요?',
        bins: ['HTML', 'CSS', 'JS'],
        items: [
          { text: '<code>&lt;h2&gt;우리 농장 소개&lt;/h2&gt;</code>', bin: 0, why: '태그로 내용(제목)을 넣는 뼈대예요.' },
          { text: '<code>button { background: green; }</code>', bin: 1, why: '선택자 { 속성: 값 } 모양은 CSS예요.' },
          { text: '<code>onclick="alert(\'감사합니다!\')"</code>', bin: 2, why: '눌렀을 때 일어나는 동작은 JavaScript예요.' },
          { text: '<code>&lt;img src="farm.png" alt="농장 사진"&gt;</code>', bin: 0, why: '그림을 넣는 태그예요. alt는 그림 설명이에요.' },
          { text: '<code>.card { border-radius: 16px; }</code>', bin: 1, why: '모서리를 둥글게 하는 디자인이에요.' },
          { text: '<code>document.querySelector("h1").textContent = "안녕!"</code>', bin: 2, why: '페이지 내용을 바꾸는 동작이에요.' }
        ]
      }
    },
    {
      kicker: '🌐 PROJECT', title: '내 첫 화면 시안 만들기', min: 10,
      html:
        '<p class="lead">내 웹사이트의 <span class="hl">첫 화면</span>을 AI와 함께 만들어 봐요. 시안을 2개쯤 만들어 짝과 비교해요.</p>' +
        '<ol><li>프롬프트의 [내 주제]를 바꿔 AI에게 요청</li><li>받은 코드를 편집기(20-3)에서 확인</li><li>“제목을 더 크게”, “버튼을 초록으로”처럼 <b>대화로 2번 이상</b> 수정</li><li>짝의 의견을 듣고 가장 좋은 시안 1개를 <code>index.html</code>로 저장</li></ol>' +
        '<div class="callout">고른 시안은 다음 시간에 <b>GitHub Pages로 배포</b>하는 연습 파일이 돼요. 꼭 저장해 두세요!</div>',
      widget: {
        type: 'prompt', title: '🧩 첫 화면 요청 만들기',
        template: '나는 “[내 주제]”를 주제로 웹사이트를 만들고 있어. 사이트 맨 위 첫 화면 구역을 HTML 파일 하나로 만들어 줘. {content} 디자인은 {style}. {cond}',
        fields: [
          { key: 'content', label: '내용', options: ['프로젝트 이름, 한 줄 소개, 대표 이미지를 넣을 자리를 만들어 줘.', '프로젝트 이름, 해결하려는 문제 한 문장, “더 알아보기” 버튼을 넣어 줘.'] },
          { key: 'style', label: '디자인', options: ['자연 느낌의 초록색 위주로', '밝고 깔끔하게', '큰 배경 그림이 돋보이게'] },
          { key: 'cond', label: '조건', options: ['CSS도 같은 파일에 넣고 휴대폰에서도 보기 좋게 해 줘.', '고치기 쉽게 코드에 한글 주석을 달아 줘.'] }
        ]
      }
    },
    {
      kicker: 'CHECK', title: '개념 확인: 무엇을 고쳐야 할까?', min: 4,
      html:
        '<div class="big-q">이럴 땐<br>HTML · CSS · JavaScript 중<br>어디를 고칠까요?</div>' +
        '<p class="small muted">헷갈리면 AI에게 “이걸 바꾸려면 코드의 어느 부분을 고쳐야 해?”라고 물어봐도 좋아요.</p>',
      widget: [
        {
          type: 'quiz',
          q: '사이트 제목 글자를 <b>초록색</b>으로 바꾸고 싶어요.',
          options: ['HTML', 'CSS', 'JavaScript'],
          answer: 1,
          explain: '색·크기·배치 같은 디자인은 <b>CSS</b>가 맡아요.',
          hint: '디자인은 웹페이지의 “옷”이었어요.'
        },
        {
          type: 'quiz',
          q: '“주문하기” 버튼을 누르면 <b>안내 창</b>이 뜨게 하고 싶어요.',
          options: ['HTML', 'CSS', 'JavaScript'],
          answer: 2,
          explain: '누르면 무언가 일어나는 <b>동작</b>은 JavaScript가 맡아요.',
          hint: '“동작”을 맡는 것은 무엇이었나요?'
        }
      ]
    }
  ],
  summary: [
    'HTML은 <b>뼈대</b>, CSS는 <b>옷</b>, JavaScript는 <b>동작</b>',
    'CSS는 <b>선택자 { 속성: 값; }</b> — 색·크기·상자·배치를 바꾼다',
    'AI에게 말로 요청 → <b>코드를 읽어 보고</b> → 대화로 수정하며 웹페이지 완성',
    '내 첫 화면 시안을 <b>index.html</b>로 저장해 두기'
  ],
  exit: 'AI가 만든 코드를 그대로 쓰기 전에 꼭 확인할 것 한 가지는?',
  homework: '① 오늘 고른 내 첫 화면 시안(<b>index.html</b>)을 저장해 오세요. ② 내 <b>GitHub(github.com) 계정</b>으로 로그인할 수 있게 준비해 오세요(아이디가 사이트 주소에 들어가요). 다음 시간에 내 사이트를 배포해요!'
},

/* ===================== 21회차 ===================== */
{
  n: 21, part: 'Ⅳ', title: 'GitHub Pages로 내 웹사이트 배포',
  subtitle: '내 사이트를 설계하고, 초안을 만들어 전 세계에 공개하기',
  tags: ['🌐 배포', '🌐 프로젝트', '💻 실습'],
  hook: '내가 만든 웹페이지를 친구 휴대폰에서 바로 열어 보려면?',
  goals: [
    'GitHub Pages로 웹페이지를 무료로 배포할 수 있다.',
    '내 웹사이트의 구역 구성을 설계한다.',
    '내 웹사이트 초안을 만들어 공개 주소로 배포한다.',
    '배포 중 생기는 흔한 오류를 스스로 해결할 수 있다.'
  ],
  slides: [
    {
      kicker: 'REVIEW', title: '지난 시간 복습', min: 4,
      html:
        '<p class="lead">지난 시간에는 웹페이지의 <b>뼈대(HTML)·옷(CSS)·동작(JS)</b>을 배우고, AI와 함께 내 첫 화면 시안을 만들었어요.</p>' +
        '<div class="panel"><h3>🧭 오늘 할 일</h3><ol><li>내 첫 화면 시안으로 <b>배포 연습</b></li><li>내 사이트 <b>설계</b></li><li>내 초안 만들고 <b>공개 주소</b> 만들기</li></ol></div>',
      widget: {
        type: 'ox',
        items: [
          { q: '글자 색과 배치를 정하는 것은 CSS다.', a: 'O', e: 'CSS는 웹페이지의 “옷”, 디자인을 맡아요.' },
          { q: '<code>&lt;img&gt;</code> 태그는 그림을 넣을 때 쓴다.', a: 'O', e: '<code>src</code>에 그림 파일 이름을 적어요.' },
          { q: 'AI가 만든 코드는 읽어 보지 않고 바로 공개해도 된다.', a: 'X', e: '주석과 모르는 줄을 확인하고, 개인정보·수상한 주소가 없는지 살펴봐요.' },
          { q: '“버튼 색을 초록으로 바꿔 줘”처럼 대화로 코드를 고칠 수 있다.', a: 'O', e: '한 번에 완벽하지 않아도 대화로 조금씩 다듬으면 돼요.' }
        ]
      }
    },
    {
      kicker: 'DEPLOY', title: 'GitHub Pages로 무료 배포하기', min: 15,
      html:
        '<p class="lead"><b>GitHub</b>는 코드를 저장·공유하는 사이트이고, <b>GitHub Pages</b>를 켜면 저장소의 HTML이 <span class="hl">누구나 접속할 수 있는 웹사이트</span>가 돼요.</p>' +
        '<div class="panel"><h3>🌐 완성된 주소 모양</h3><p style="margin:0"><code>https://내아이디.github.io/저장소이름/</code></p></div>' +
        '<div class="callout warn">첫 화면 파일 이름은 반드시 <b>index.html</b>! 반영까지 1~2분 걸릴 수 있어요.</div>',
      widget: {
        type: 'steps',
        steps: [
          { icon: '👤', title: '로그인', body: 'github.com 에 로그인해요. (아직 계정이 없으면 지금 가입 — 아이디가 주소에 들어가니 신중하게)' },
          { icon: '📦', title: '저장소 만들기', body: '오른쪽 위 <b>+ → New repository</b> → 이름 입력(예: my-page) → <b>Public</b> 선택 → Create repository' },
          { icon: '⬆️', title: '파일 올리기', body: '빈 저장소 화면의 <b>uploading an existing file</b> 링크(또는 <b>Add file → Upload files</b>) → 지난 시간 저장한 <b>index.html</b> 끌어다 놓기 → 아래 <b>Commit changes</b> 클릭' },
          { icon: '⚙️', title: 'Pages 켜기', body: '<b>Settings → Pages</b> → Source: Deploy from a branch → Branch: <b>main</b>, 폴더: <b>/(root)</b> → Save' },
          { icon: '🎉', title: '접속하기', body: '1~2분 뒤 Pages 화면 위쪽에 나타나는 주소를 눌러 확인! 친구에게 주소를 공유해 보세요.' }
        ]
      }
    },
    {
      kicker: 'CHECK', title: '확인 문제', min: 3,
      html:
        '<div class="cards" style="grid-template-columns:1fr">' +
        '<div class="card"><span class="ic">🔁</span><h4>수정하고 싶을 때</h4><p>저장소에서 파일을 다시 올리거나(같은 이름이면 덮어쓰기), 연필 ✏️ 아이콘으로 바로 고친 뒤 Commit 하면 사이트에도 반영돼요.</p></div>' +
        '<div class="card"><span class="ic">🔒</span><h4>주의</h4><p>Public 저장소는 <b>누구나 볼 수 있어요</b>. 전화번호·주소 같은 개인정보는 올리지 마세요.</p></div></div>',
      widget: [
        {
          type: 'quiz',
          q: 'GitHub Pages에서 사이트의 <b>첫 화면</b>이 되는 파일 이름은?',
          options: ['main.html', 'home.html', 'index.html', 'page1.html'],
          answer: 2,
          explain: '웹 서버는 주소로 접속하면 <b>index.html</b>을 첫 화면으로 보여 줘요.',
          hint: '“목차, 색인”이라는 뜻의 영어 단어예요.'
        }
      ]
    },
    {
      kicker: 'PROJECT DESIGN', title: '내 웹사이트 구성 설계', min: 5,
      html:
        '<p class="lead">내 사이트는 <b>한 페이지</b>면 충분해요. 위에서 아래로 읽히도록 <span class="hl">5개 구역</span>을 정해요.</p>' +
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
        '<p class="lead">이제 각자 <span class="hl">진짜 프로젝트 사이트</span>를 만들 차례예요. 앞에서 연습한 순서를 그대로 반복하면 돼요.</p>' +
        '<div class="panel"><h3>✅ 오늘 수업 안에 끝낼 것</h3><ul><li>5개 구역이 보이는 <b>index.html</b> 초안 (내용은 아직 빈칸이어도 OK)</li><li>GitHub Pages <b>공개 주소</b>가 내 휴대폰·짝 휴대폰에서 열림</li><li>주소를 수업 게시판에 공유</li></ul></div>' +
        '<div class="callout warn">이미지 파일 이름은 <b>영어·숫자</b>로, 코드 속 이름과 <b>대소문자까지 똑같이</b>! 다르면 GitHub Pages에서 그림이 안 보여요.</div>',
      widget: {
        type: 'steps', intro: '각자 내 계정으로 진행해요. 막히면 옆 사람과 화면을 같이 보며 서로 도와요.',
        steps: [
          { icon: '📦', title: '내 저장소 만들기', body: '내 계정에서 <b>New repository</b> → 이름 예: <code>smartfarm-site</code> → <b>Public</b> → Create' },
          { icon: '🧩', title: 'AI로 초안 만들기', body: '지난 시간 고른 <b>첫 화면 시안</b>을 AI에게 붙여 넣고, “이 아래에 <b>문제·AI로 해결·한계·만든 사람</b> 구역을 이어서 만들어 줘”라고 요청해요. 편집기에서 먼저 확인!' },
          { icon: '⬆️', title: '올리고 Pages 켜기', body: 'index.html과 이미지 파일을 함께 업로드 → Commit → <b>Settings → Pages</b> → main, /(root) → Save' },
          { icon: '📱', title: '휴대폰으로 확인', body: '1~2분 뒤 공개 주소를 내 휴대폰으로 열어 보고, 깨진 곳은 “이 부분을 고쳐 줘”라고 AI와 대화하며 수정해요.' },
          { icon: '🔄', title: '짝과 주소 교환', body: '짝과 주소를 바꿔 <b>서로의 휴대폰</b>으로 열어 봐요. 다른 사람 휴대폰에서도 열리면 공개 성공!' }
        ]
      }
    },
    {
      kicker: 'TROUBLESHOOT', title: '배포 오류 클리닉: 이럴 땐 이렇게', min: 5,
      html:
        '<p class="lead">막혀도 당황하지 마세요! <span class="hl">증상</span>을 보고 원인을 하나씩 확인하면 대부분 해결돼요.</p>' +
        '<div class="callout">그래도 안 되면 AI에게 <b>화면 캡처 + 증상 + 코드</b>를 함께 보여 주며 “왜 이런지 알려 줘”라고 물어봐요.</div>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 3, hint: '눌러서 해결 방법 보기 👆',
        items: [
          { icon: '😵', front: '404 페이지가 떠요', back: '파일 이름이 정확히 소문자 <b>index.html</b>인지(<code>Index.html</code>·<code>index.html.txt</code> 아닌지) 확인하고 1~2분 기다려요.' },
          { icon: '🖼️', front: '그림이 안 보여요', back: '이미지도 저장소에 올렸는지, 코드 속 파일 이름과 <b>대소문자·확장자</b>까지 같은지 확인해요.' },
          { icon: '🔤', front: '한글이 깨져요', back: '코드에 <code>&lt;meta charset="utf-8"&gt;</code>이 있는지, 파일을 <b>UTF-8</b>로 저장했는지 확인해요.' },
          { icon: '🔁', front: '고쳤는데 그대로예요', back: '<b>Commit</b>까지 눌렀는지 확인하고, 1~2분 뒤 새로고침(Ctrl+F5)해요.' },
          { icon: '📱', front: '휴대폰에서 글씨가 너무 작아요', back: 'AI에게 “휴대폰 화면에 맞게 <b>viewport</b> 설정을 넣어 줘”라고 요청해요.' },
          { icon: '⚙️', front: 'Pages 주소가 안 생겨요', back: '<b>Settings → Pages</b>에서 Branch가 None이면 <b>main · /(root)</b>로 바꾸고 Save! 저장소가 <b>Public</b>인지도 확인해요.' }
        ]
      }
    },
    {
      kicker: '🌐 SHARE', title: '주소 공유하고 첫 피드백 주고받기', min: 4,
      html:
        '<p class="lead">내 주소를 <b>수업 게시판</b>에 올리고, 짝 사이트에 첫 피드백을 남겨요.</p>' +
        '<div class="panel"><h3>💬 피드백 한 줄씩</h3><ul><li>👍 좋은 점 1개</li><li>💡 다음 시간까지 채우면 좋을 구역 1개</li></ul></div>',
      widget: {
        type: 'reveal', cols: 3, hint: '눌러서 피드백 예시 보기 👆',
        items: [
          { icon: '🏠', front: '첫 화면', back: '“제목만 봐도 무슨 문제를 다루는지 알겠어요!”' },
          { icon: '❓', front: '문제', back: '“왜 불편한지 사진이나 숫자가 하나 있으면 더 와닿을 것 같아요.”' },
          { icon: '🤖', front: 'AI 결과물 자리', back: '“여기에 차트나 이미지가 들어가면 훨씬 좋아질 것 같아요.”' }
        ]
      }
    }
  ],
  summary: [
    'GitHub 저장소에 <b>index.html</b> 업로드 → Settings → Pages → 공개 주소 완성',
    '내 사이트: <b>첫 화면 → 문제 → AI로 해결 → 한계·배운 점 → 만든 사람</b>, AI 결과물 1개 이상',
    '저장소는 각자 <b>내 계정</b>에 만들고, 짝 휴대폰으로 열려야 공개 성공',
    '오류가 나면 <b>파일 이름 · 대소문자 · Commit · 1~2분 대기</b>부터 확인'
  ],
  exit: '내 웹사이트 주소와, 다음 시간까지 가장 먼저 채우고 싶은 구역은?',
  homework: '내 웹사이트의 빈 구역을 채워 오세요. 특히 <b>AI 결과물(차트·이미지·영상·챗봇/자동화 중 1개 이상)</b>을 넣고, 만든 AI와 프롬프트를 함께 적어요.'
},

/* ===================== 22회차 ===================== */
{
  n: 22, part: 'Ⅳ', title: '농업 AI ① 스마트팜과 저수지 예측',
  subtitle: '센서로 판단하는 스마트팜, 가뭄과 홍수 사이에서 결정을 돕는 저수지 수위 예측',
  tags: ['🌱 농업', '🧪 시뮬레이션'],
  hook: '농부가 잠든 밤에도 하우스를 지켜 주는 것은?',
  goals: [
    '농업 분야에서 AI가 필요한 이유와 활용 분야를 말할 수 있다.',
    '센서 → AI 판단 → 구동기로 이어지는 스마트팜 제어 원리를 체험한다.',
    '저수지 수위 예측으로 가뭄·홍수에 대비하는 의사결정 과정을 이해한다.',
    '내 웹사이트에 쓸 농업 관련 공개 데이터를 찾는다.'
  ],
  slides: [
    {
      kicker: 'WHY', title: '농업에 AI가 필요한 이유', min: 5, layout: 'stack',
      html:
        '<div class="cards c3">' +
        '<div class="card"><span class="ic">👴</span><h4>일손 부족·고령화</h4><p>농사지을 사람이 줄어 <b>자동화</b>가 꼭 필요해요.</p></div>' +
        '<div class="card"><span class="ic">🌡️</span><h4>기후 변화</h4><p>폭염·폭우·새로운 병해충 등 <b>예측하기 어려운 환경</b>이 늘었어요.</p></div>' +
        '<div class="card"><span class="ic">📈</span><h4>생산성·품질</h4><p>데이터로 물·비료·농약을 <b>필요한 만큼만</b> 써서 비용은 줄이고 품질은 높여요.</p></div></div>',
      widget: {
        type: 'reveal', cols: 3, showAll: false, hint: '눌러서 사례 보기 👆',
        items: [
          { icon: '🔬', front: '병해충 진단', back: '잎 사진을 찍으면 AI가 <b>병명과 방제법</b>을 알려 줘요. (판단 모델)' },
          { icon: '🏠', front: '스마트팜 환경 제어', back: '센서 값으로 <b>온도·습도·물·빛</b>을 자동 조절해요.' },
          { icon: '💧', front: '물 관리·저수지 예측', back: '강수 예보와 수위 데이터로 <b>가뭄·홍수</b>에 대비해 물을 아끼거나 미리 방류해요.' },
          { icon: '🚁', front: '드론 모니터링', back: '드론 사진으로 넓은 논밭의 <b>생육 상태</b>를 한눈에 보고 필요한 곳만 방제해요.' },
          { icon: '🤖', front: '수확·선별 로봇', back: '카메라로 익은 과일을 찾아 따고, <b>크기·색으로 등급</b>을 나눠요.' },
          { icon: '🐖', front: '가축 건강 관리', back: '영상·소리·센서로 가축의 <b>이상 징후</b>를 빨리 찾아내요.' }
        ]
      }
    },
    {
      kicker: 'HANDS-ON', title: '스마트팜 AI 제어 체험', min: 7,
      html: '<p class="small" style="margin:0">토마토 하우스의 센서 값을 바꿔 보고 <b>🤖 AI 제어 판단</b>을 눌러 보세요. 여름 한낮(덥고 습함), 겨울 새벽(춥고 건조함), 적정 상태(온도 24℃·수분 55%·습도 65%)를 각각 만들어 비교해 보세요.</p>',
      layout: 'stack',
      widget: { type: 'farm' }
    },
    {
      kicker: 'SYSTEM', title: '스마트팜의 3요소: 센서 → 판단 → 구동기', min: 6,
      html:
        '<p class="lead">방금 체험한 스마트팜은 <span class="hl">측정하고 → 판단하고 → 움직이는</span> 3단계로 돌아가요.</p>' +
        '<div class="flow">' +
        '<div class="box">📡 센서<small>온도·습도·토양 수분·빛을 잰다</small></div><span class="arr">→</span>' +
        '<div class="box" style="background:var(--pc-soft)">🧠 AI 판단<small>기준·예보·과거 데이터로 결정</small></div><span class="arr">→</span>' +
        '<div class="box">⚙️ 구동기<small>창·밸브·팬·조명을 움직인다</small></div></div>' +
        '<div class="callout">처음엔 “습도 85% 넘으면 환기” 같은 <b>규칙</b>으로 시작하고, 데이터가 쌓이면 AI가 <b>더 알맞은 값을 학습</b>해 가요.</div>',
      widget: {
        type: 'sort', q: '각각은 어느 단계일까요?',
        bins: ['센서', 'AI 판단', '구동기'],
        items: [
          { text: '하우스 안 온도·습도 측정기', bin: 0, why: '환경을 재서 숫자로 알려 줘요.' },
          { text: '천창(지붕 창)을 여닫는 모터', bin: 2, why: '판단 결과에 따라 실제로 움직여요.' },
          { text: '“습도가 높고 기온이 오르면 환기창을 연다”', bin: 1, why: '센서 값을 보고 무엇을 할지 정하는 판단이에요.' },
          { text: '토양 수분 측정기', bin: 0, why: '흙 속 물의 양을 재요.' },
          { text: '내일 맑음 예보를 보고 물 주는 양을 미리 늘리기로 정함', bin: 1, why: '예보와 데이터로 미리 결정하는 판단이에요.' },
          { text: '점적 관수 밸브', bin: 2, why: '물을 실제로 흘려보내는 장치예요.' }
        ]
      }
    },
    {
      kicker: 'WATER', title: '저수지 수위 예측: 가뭄과 홍수 사이의 결정', min: 6,
      html:
        '<p class="lead">논농사의 물은 상당 부분 <b>농업용 저수지</b>에서 와요(전국 약 1만 7천 개). 저수지 관리자는 늘 <span class="hl">두 가지 위험 사이에서 결정</span>해야 해요.</p>' +
        '<div class="vs"><div><h4>☀️ 가뭄</h4><ul><li>물을 아껴 둬야 함</li><li>너무 아끼면 → 지금 농사에 물 부족</li><li>너무 쓰면 → 모내기철 용수 고갈</li></ul></div>' +
        '<div><h4>🌧️ 홍수</h4><ul><li>비 오기 전 미리 비워 둬야 함</li><li>너무 늦게 비우면 → 제방 위험·하류 침수</li><li>너무 많이 비우면 → 비가 적게 오면 물 부족</li></ul></div></div>' +
        '<p class="small" style="margin:0"><b>저수율(%)</b> = 지금 담긴 물 ÷ 가득 찼을 때의 물 × 100</p>' +
        '<div class="callout">그래서 <b>“며칠 뒤 저수율이 어떻게 될까?”</b>를 미리 아는 것이 핵심! 한국농어촌공사는 직접 관리하는 약 3,400개 저수지의 저수율을 실시간으로 모니터링해요.</div>',
      widget: {
        type: 'steps', intro: '저수지 수위 예측 AI가 데이터를 받아 의사결정을 돕기까지의 과정이에요.',
        steps: [
          { icon: '📡', title: '데이터 수집', body: '수위 센서로 잰 현재 <b>저수율</b>, 기상청 <b>강수 예보</b>, 상류 유입량, 과거 수위 기록, 지역별 <b>용수 수요</b>(모내기철 등)를 모아요.' },
          { icon: '🧠', title: '예측 모델', body: '시계열 예측 AI(예: LSTM 같은 딥러닝)가 “이런 비가 오면 며칠 뒤 수위가 이만큼 오른다”는 패턴을 과거 데이터로 학습해요.' },
          { icon: '📈', title: '수위 예측', body: '앞으로 1~2주의 저수율을 <b>예측값 + 예측 범위(불확실성)</b>로 내놓아요. 예보가 틀릴 수 있으니 범위가 중요해요!' },
          { icon: '⚖️', title: '의사결정 지원', body: '“사전 방류”, “절수 운영”, “비상 급수” 같은 선택지와 근거를 제시해요.' },
          { icon: '🧑‍💼', title: '사람이 결정', body: '관리자가 하류 주민 안전, 농가 상황, 예보 변화를 함께 고려해 최종 결정하고, 매일 새 데이터로 다시 예측해요.' }
        ]
      }
    },
    {
      kicker: 'HANDS-ON', title: '저수지 관리자가 되어 보기', min: 9,
      html: '<p class="small" style="margin:0">상황을 고르거나 값을 바꾸면 <b>14일 저수율 예측선</b>이 바로 그려져요. <b>🤖 AI 예측·판단</b>을 눌러 권고를 확인하고, “나라면 어떻게 결정할까?” 짝과 이야기해 보세요. 연한 띠(예측 범위)가 넓을수록 결정이 어려워져요.</p>',
      layout: 'stack',
      widget: { type: 'reservoir' }
    },
    {
      kicker: 'GROUP TALK', title: '저수지 관리 회의: 우리 모둠의 결정은?', min: 8,
      html:
        '<p class="lead">모둠별로 <span class="hl">저수지 관리 회의</span>를 열어요. 상황 카드 하나를 골라 아래 4가지를 정하고, 카드별로 한 모둠씩 1분 발표해요.</p>' +
        '<ol><li>🧭 <b>결정</b>: 사전 방류? 절수? 지켜보기?</li><li>📊 <b>근거</b>: 어떤 데이터를 보고 정했나</li><li>⚠️ <b>위험</b>: 예보가 틀리면 무슨 일이 생기나</li><li>📢 <b>알릴 사람</b>: 누구에게, 어떻게 알릴까</li></ol>',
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
      kicker: 'CHECK', title: '개념 확인: 예측 범위 읽기', min: 4,
      html:
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">🎯</span><h4>예측값</h4><p>AI가 생각하는 <b>가장 그럴듯한 값</b></p></div>' +
        '<div class="card"><span class="ic">📏</span><h4>예측 범위</h4><p>실제 값이 나올 수 있는 <b>폭</b>. 넓을수록 불확실해요.</p></div></div>' +
        '<p class="small muted">일기예보의 “강수 확률 60%”처럼, 예측은 늘 <b>불확실성</b>과 함께 읽어야 해요.</p>',
      widget: {
        type: 'quiz',
        q: 'AI가 “7일 뒤 저수율 <b>70%</b>, 예측 범위 <b>55~85%</b>”라고 했어요. 바르게 읽은 것은?',
        options: ['7일 뒤에는 반드시 70%가 된다', '55~85% 사이일 가능성이 높으니 여러 경우를 대비한다', '범위가 넓으면 AI가 고장 난 것이다', '예측 범위는 무시하고 가운데 값만 보면 된다'],
        answer: 1,
        explain: '예측 범위가 넓으면 <b>최악·최선의 경우</b>를 함께 생각하고, 새 데이터로 매일 다시 예측해요.',
        hint: '연한 띠가 넓을수록 결정이 어려워진다고 했어요.'
      }
    },
    {
      kicker: '🌐 PROJECT', title: '내 사이트에 쓸 농업 데이터 찾기', min: 9,
      html:
        '<p class="lead">다음 시간 <span class="hl">AI 구역</span>을 만들 재료를 찾아요. 내 주제와 관련된 <b>공개 데이터</b>를 1개 이상 찾아 두세요.</p>' +
        '<ul><li>📂 <b>공공데이터포털</b>(data.go.kr): 기관별 공개 데이터</li><li>🌦️ <b>기상청 기상자료개방포털</b>: 기온·강수량</li><li>📈 <b>국가통계포털(KOSIS)</b>: 농가·생산량 통계</li></ul>' +
        '<div class="callout warn">AI가 알려 준 사이트·데이터 이름은 <b>직접 열어 확인</b>해요. 없는 자료를 지어낼 수 있어요(환각)!</div>',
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
    '농업 AI: <b>진단 · 환경 제어 · 예측 · 드론 · 로봇 · 가축 관리</b>',
    '스마트팜은 <b>센서 → AI 판단 → 구동기</b>로 움직인다',
    '저수지 수위 예측 AI는 <b>예측값 + 예측 범위</b>를 제시하고, 가뭄·홍수 대응의 <b>최종 결정은 사람</b>이 한다',
    'AI가 알려 준 데이터 출처는 <b>직접 열어 확인</b>'
  ],
  exit: '내가 저수지 관리자라면, AI 예측 말고 꼭 함께 확인하고 싶은 정보 한 가지는?',
  homework: '오늘 찾은 공개 데이터(파일 또는 주소)를 <b>1개 이상</b> 준비해 오세요. 다음 시간에 내 사이트에 <b>AI 구역</b>을 만들어요.'
},

/* ===================== 23회차 ===================== */
{
  n: 23, part: 'Ⅳ', title: '농업 AI ② 병해충 진단과 생성형 AI',
  subtitle: '사진으로 병을 찾는 판단 AI, 기록·판매를 돕는 생성 AI — 그리고 내 사이트의 AI 구역',
  tags: ['🌱 농업', '🤖 생성형 AI', '🌐 프로젝트'],
  hook: '잎에 생긴 반점, AI에게 물어보면 믿어도 될까?',
  goals: [
    '병해충 진단 AI의 작동 과정과 좋은 학습 사진의 조건을 안다.',
    'AI 진단 결과를 확률로 읽고 바르게 대응할 수 있다.',
    '생성형 AI를 영농 기록·판매·상담에 활용하고, 답변을 검증할 수 있다.',
    '농업 AI를 내 웹사이트의 한 구역으로 만들어 넣는다.'
  ],
  slides: [
    {
      kicker: 'REVIEW', title: '지난 시간 복습', min: 4,
      html:
        '<p class="lead">지난 시간에는 <b>스마트팜 제어</b>와 <b>저수지 수위 예측</b>을 체험했어요. 오늘은 <span class="hl">병해충 진단</span>과 <span class="hl">생성형 AI</span>를 다루고, 내 사이트에 AI 구역을 더해요.</p>' +
        '<div class="callout">지난 시간에 찾은 <b>공개 데이터</b>를 열어 두세요. 마지막 활동에서 써요!</div>',
      widget: {
        type: 'ox',
        items: [
          { q: '스마트팜에서 천창을 여닫는 모터는 “센서”에 해당한다.', a: 'X', e: '실제로 움직이는 장치는 <b>구동기</b>예요. 센서는 재는 장치예요.' },
          { q: '저수지 예측의 예측 범위가 넓을수록 결정이 더 어려워진다.', a: 'O', e: '불확실성이 크면 여러 경우를 함께 대비해야 해요.' },
          { q: 'AI가 사전 방류를 권고하면 사람은 확인 없이 따르면 된다.', a: 'X', e: '하류 안전·농가 상황·예보 변화를 함께 고려해 <b>사람이 최종 결정</b>해요.' },
          { q: 'AI가 알려 준 데이터 사이트는 직접 열어 확인하는 것이 좋다.', a: 'O', e: 'AI는 없는 자료 이름이나 주소를 지어낼 수 있어요(환각).' }
        ]
      }
    },
    {
      kicker: 'FLOW', title: '병해충 진단 AI는 이렇게 일해요', min: 5,
      html:
        '<p class="lead">스마트폰 카메라만 있으면 누구나 쓸 수 있는 대표적인 <b>판단 AI</b>예요.</p>' +
        '<div class="callout">📸 <b>잘 찍는 요령</b><br>· 병든 부분이 화면 가운데 크게<br>· 그림자 없이 밝은 곳에서<br>· 앞면·뒷면, 여러 장 찍기</div>' +
        '<div class="callout warn">AI 진단은 <b>참고 자료</b>예요. 확률이 낮거나 피해가 크면 지역 <b>농업기술센터</b> 등 전문가에게 꼭 확인하세요.</div>',
      widget: {
        type: 'steps', flow: false,
        steps: [
          { icon: '📸', title: '잎 사진 촬영', body: '증상이 보이는 잎을 가까이, 밝은 곳에서 찍어요.' },
          { icon: '🧠', title: 'AI 분석', body: '수만 장의 잎 사진으로 학습한 CNN이 반점·색·모양을 분석해요.' },
          { icon: '🏷️', title: '진단 결과', body: '“잿빛곰팡이병 82% · 잎곰팡이병 11%”처럼 확률로 알려 줘요.' },
          { icon: '💊', title: '방제법 안내', body: '병에 맞는 관리 방법과 등록된 약제 정보를 안내해요.' },
          { icon: '🧑‍🔬', title: '전문가 확인', body: '확신이 낮거나 피해가 크면 전문가에게 확인받아요.' }
        ]
      }
    },
    {
      kicker: 'DATA', title: '진단 AI를 키우는 사진 고르기', min: 5,
      html:
        '<p class="lead">진단 AI가 잘 맞히려면 <span class="hl">학습 사진</span>부터 좋아야 해요. 나쁜 데이터를 넣으면 나쁜 결과가 나와요(Garbage In, Garbage Out).</p>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">🎯</span><h4>정확한 이름표</h4><p>사진마다 병명이 <b>바르게</b> 붙어 있어야 해요.</p></div>' +
        '<div class="card"><span class="ic">🌍</span><h4>다양성</h4><p>여러 지역·품종·날씨·카메라에서 모아야 다른 농가에서도 잘 맞혀요.</p></div></div>',
      widget: {
        type: 'sort', q: '학습 데이터로 좋은 사진일까요?',
        bins: ['👍 좋아요', '👎 바꿔야 해요'],
        items: [
          { text: '병든 부분이 가운데 크게, 밝은 곳에서 찍은 사진', bin: 0, why: '특징이 잘 보여 AI가 배우기 좋아요.' },
          { text: '손가락이 잎을 반쯤 가린 흐릿한 사진', bin: 1, why: '병의 특징이 가려져 헷갈리게 만들어요.' },
          { text: '여러 지역·품종에서 고르게 모은 사진', bin: 0, why: '다양할수록 처음 보는 농가에서도 잘 맞혀요.' },
          { text: '한 농장, 한 품종 사진만 수천 장', bin: 1, why: '치우친 데이터라 다른 환경에선 정확도가 떨어져요.' },
          { text: '병명이 잘못 적힌 사진', bin: 1, why: '틀린 정답을 배우면 AI도 틀리게 배워요.' },
          { text: '같은 잎의 앞면·뒷면을 함께 찍은 사진', bin: 0, why: '뒷면에만 보이는 증상도 배울 수 있어요.' }
        ]
      }
    },
    {
      kicker: 'CHECK', title: 'AI 진단 결과, 어떻게 받아들일까?', min: 4,
      html:
        '<div class="big-q">“탄저병 62% · 겹둥근무늬병 30%”<br>이 결과를 받았다면?</div>' +
        '<p>AI의 확률은 <b>“얼마나 확신하는지”</b>예요. 62%는 꽤 높지만, 10번 중 4번은 틀릴 수 있다는 뜻이기도 해요.</p>',
      widget: {
        type: 'quiz',
        q: '가장 바람직한 행동은?',
        options: ['62%가 가장 높으니 바로 탄저병 약을 뿌린다', '다른 잎·각도로 다시 찍어 보고 전문가에게 확인한다', 'AI는 못 믿으니 아무것도 하지 않는다', '두 병의 약을 모두 섞어 뿌린다'],
        answer: 1,
        explain: '확률이 애매할 때는 <b>추가 정보로 재확인</b>하고 <b>전문가의 판단</b>을 더하는 것이 AI를 똑똑하게 쓰는 방법이에요.',
        hint: 'AI 결과는 “참고 자료”라는 점을 떠올려 보세요.'
      }
    },
    {
      kicker: 'GEN AI', title: '생성형 AI로 농업 일을 더 쉽게', min: 9,
      html:
        '<p class="lead">생성형 AI는 <span class="hl">기록·판매·공부</span>를 도와주는 든든한 비서예요.</p>' +
        '<ul><li>📝 음성 메모를 <b>영농 일지</b>로 정리</li><li>🛒 직거래 판매 글·<b>상세페이지 문구</b> 작성</li><li>📚 새 품종·재배 기술 <b>공부 도우미</b></li><li>📊 판매 기록 <b>분석·보고서</b> 작성</li></ul>' +
        '<div class="callout"><b>👥 짝 미션</b>: 같은 작물·할 일에 <b>역할만 다르게</b> 골라 각자 요청하고, 결과의 말투·내용이 어떻게 다른지 비교해요.</div>',
      widget: {
        type: 'prompt', title: '🧩 농업 프롬프트 조립하기',
        template: '{role} 역할을 맡아 줘. {crop} 농가를 위해 {task} {fmt}',
        fields: [
          { key: 'role', label: '역할', options: ['20년 경력의 영농 상담가', '농산물 온라인 판매 마케터', '친절한 농업 선생님'] },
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
          { q: 'AI에게 출처를 물어본 뒤, 그 자료를 직접 열어 확인한다.', a: 'O', e: 'AI가 말한 출처도 지어낸 것일 수 있으니 직접 열어 봐요.' },
          { q: 'AI가 쓴 판매 글에 “무농약 인증”이 들어 있어도, 인증을 받지 않았다면 지운다.', a: 'O', e: '사실과 다른 인증 표시는 소비자를 속이는 <b>허위 표시</b>가 돼요.' },
          { q: 'AI가 자신 있는 말투로 답하면 틀릴 가능성은 거의 없다.', a: 'X', e: '말투의 자신감과 정확성은 별개예요. 환각은 아주 그럴듯하게 나타나요.' }
        ]
      }
    },
    {
      kicker: 'HUMAN + AI', title: 'AI에게 맡길까, 사람이 확인할까?', min: 5,
      html:
        '<p class="lead">AI는 <b>반복·정리·초안</b>에 강하고, <span class="hl">안전과 책임이 걸린 결정</span>은 사람이 해야 해요.</p>' +
        '<div class="callout ok">🌐 이 내용은 내 사이트의 <b>“한계·배운 점”</b> 구역에 그대로 쓸 수 있어요.</div>',
      widget: {
        type: 'sort', q: '누가 맡는 게 알맞을까요?',
        bins: ['🤖 AI에게 맡겨도 OK', '🧑‍🌾 사람이 꼭 확인'],
        items: [
          { text: '음성 메모를 영농 일지 형식으로 정리하기', bin: 0, why: '정리·요약은 AI가 잘해요. 마지막에 한 번 훑어보면 돼요.' },
          { text: '저수지 사전 방류 최종 결정', bin: 1, why: '하류 주민 안전이 걸린 결정은 사람이 책임져요.' },
          { text: '농약 종류와 사용량 정하기', bin: 1, why: '사람과 환경의 안전에 직결돼요. 공식 기준을 확인해요.' },
          { text: '판매 글 초안 쓰기', bin: 0, why: '초안은 AI에게, 사실 확인과 최종 문장은 사람이!' },
          { text: '하우스 온도에 맞춰 환기창 자동 여닫기', bin: 0, why: '평소엔 자동으로, 이상할 때 사람에게 알림이 오게 해요.' },
          { text: '진단 확률이 애매할 때의 방제 결정', bin: 1, why: '추가 진단과 전문가 확인이 필요해요.' }
        ]
      }
    },
    {
      kicker: '🌐 PROJECT', title: '내 사이트에 AI 구역 더하기', min: 16,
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
    '병해충 진단 AI는 <b>사진 → 분석 → 확률 진단 → 방제 안내</b>, 좋은 결과는 <b>좋은 학습 사진</b>에서',
    'AI 결과는 <b>참고 자료</b> — 애매하면 재진단하고 전문가에게 확인',
    '생성형 AI는 기록·판매·공부의 비서, 안전·인증 정보는 <b>공식 자료로 검증</b>',
    '반복·정리는 AI에게, <b>안전과 책임이 걸린 결정은 사람</b>이',
    '내 사이트에 <b>차트 · 사례 분석 · 안내 글</b> 중 하나를 더하고, 숫자·사실은 출처로 확인'
  ],
  exit: '내가 농장을 운영한다면 가장 먼저 도입하고 싶은 AI 기술과 그 이유는?',
  homework: '오늘 만든 구역을 마무리해 사이트에 올려 두세요. 다음 두 시간은 <b>윤리·저작권</b>을 배우고 사이트를 점검하니, 사이트에 쓴 이미지·자료의 <b>출처와 사용한 AI·프롬프트</b>를 메모해 두세요.'
},

/* ===================== 24회차 ===================== */
{
  n: 24, part: 'Ⅳ', title: 'AI 윤리 ① 편향·저작권·안전성',
  subtitle: 'AI를 “잘” 쓰는 것만큼 “바르게” 쓰는 것이 중요하다',
  tags: ['⚖️ 윤리', '🧪 실험'],
  hook: 'AI가 그린 그림의 주인은 누구일까?',
  goals: [
    'AI 편향이 생기는 이유와 사례를 설명하고, 직접 관찰할 수 있다.',
    'AI 생성물과 저작권, 자료 사용 조건(출처·라이선스)의 기본 원칙을 안다.',
    '개인정보·환각·딥페이크로부터 안전하게 AI를 쓰는 습관을 갖는다.',
    '내 웹사이트의 “AI 사용 원칙”을 정한다.'
  ],
  slides: [
    {
      kicker: 'OVERVIEW', title: 'AI 윤리 4가지 키워드', min: 5,
      html: '<p class="lead">AI가 강력해질수록 <span class="hl">책임 있게 쓰는 법</span>이 중요해져요. 카드를 눌러 핵심을 확인해 보세요.</p>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 4,
        items: [
          { icon: '⚖️', front: '편향 (Bias)', back: '학습 데이터에 치우침이 있으면 AI도 <b>특정 집단에 불공정한</b> 결과를 내요.' },
          { icon: '©️', front: '저작권', back: 'AI 생성물의 권리, 학습 데이터 사용, <b>다른 사람 작품과 닮은 결과물</b> 문제' },
          { icon: '🔐', front: '개인정보', back: '채팅에 입력한 정보가 <b>저장·학습</b>될 수 있어요. 민감한 정보는 넣지 않기!' },
          { icon: '🛡️', front: '안전성', back: '<b>환각</b>(그럴듯한 거짓), <b>딥페이크</b>, 위험한 정보 악용 등을 막아야 해요.' }
        ]
      }
    },
    {
      kicker: 'BIAS', title: '편향은 어디에서 올까?', min: 6,
      html:
        '<p class="lead">AI는 데이터를 거울처럼 비춰요. 데이터 속 <b>세상의 치우침</b>이 그대로, 때로는 더 크게 나타나요.</p>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">👔</span><h4>이미지 생성</h4><p>“CEO 사진”을 요청하면 특정 성별·인종 위주로 그리는 경향이 보고됐어요.</p></div>' +
        '<div class="card"><span class="ic">📄</span><h4>채용 AI</h4><p>남성 위주로 쌓인 과거 이력서로 학습해 여성 지원자에게 불리했어요.</p></div>' +
        '<div class="card"><span class="ic">🗣️</span><h4>음성 인식</h4><p>사투리·어르신 목소리를 잘 못 알아듣는 경우가 있어요.</p></div>' +
        '<div class="card"><span class="ic">🌾</span><h4>농업 AI</h4><p>특정 지역·품종 사진만 배우면 다른 농가에선 정확도가 떨어져요.</p></div></div>',
      widget: {
        type: 'quiz',
        q: 'AI 편향을 줄이는 방법으로 가장 알맞은 것은?',
        options: ['데이터를 최대한 한 종류로 통일한다', '다양한 데이터를 고루 모으고, 결과를 집단별로 점검한다', 'AI가 알아서 하도록 사람은 관여하지 않는다', '편향은 어쩔 수 없으니 무시한다'],
        answer: 1,
        explain: '<b>다양한 데이터</b> + <b>사람의 점검</b>이 편향을 줄이는 기본이에요.',
        hint: '5회차의 좋은 데이터 조건(양·질·다양성·최신성)을 떠올려 보세요.'
      }
    },
    {
      kicker: 'LAB', title: '편향 실험실: AI에게 직접 물어보기', min: 10,
      html:
        '<p class="lead">같은 요청을 여러 번 해 보고, 결과에 <span class="hl">치우침</span>이 있는지 짝과 관찰해요.</p>' +
        '<ol><li>짝과 직업 하나를 골라 프롬프트 복사</li><li>같은 요청으로 <b>2~3번</b> 결과 만들기</li><li>나이·성별·지역·모습을 <b>표로 기록</b></li><li>마지막 조건(“고르게”)을 넣었을 때와 비교</li></ol>' +
        '<div class="callout">결과는 서비스·시점마다 달라요. 정답 맞히기가 아니라 <b>치우침을 알아보는 눈</b>을 기르는 활동이에요.</div>',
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
        '<div class="panel"><h3>📌 기억할 원칙</h3><ul><li>우리나라 저작권법은 <b>사람의 창작물</b>을 보호해요. AI가 혼자 만든 결과물은 저작물로 인정받기 어려워요.</li>' +
        '<li>사람이 AI 결과물을 고르고·고치고·배치하는 <b>창작적 기여</b>가 있으면 그 부분은 보호받을 수 있어요.</li>' +
        '<li>AI 서비스마다 <b>이용약관</b>(상업적 이용 가능 여부)이 달라요.</li></ul></div>' +
        '<p class="small muted">※ 저작권 기준은 나라마다 다르고 계속 바뀌고 있어요. 중요한 상업적 사용은 최신 안내를 확인하세요.</p>',
      widget: {
        type: 'ox',
        items: [
          { q: 'AI로 만든 그림은 무조건 내 저작물이다.', a: 'X', e: 'AI가 만든 부분만으로는 저작물 인정이 어려워요. 사람의 창작적 기여가 필요해요.' },
          { q: '유명 캐릭터와 똑같은 그림을 AI로 만들어 팔아도 된다.', a: 'X', e: '원작 캐릭터의 저작권·상표권 침해가 될 수 있어요.' },
          { q: 'AI 결과물을 쓰기 전에 그 서비스의 이용약관을 확인한다.', a: 'O', e: '상업적 이용 허용 여부, 출처 표시 조건 등이 서비스마다 달라요.' },
          { q: 'AI가 쓴 글을 출처 표시 없이 내가 쓴 과제로 제출해도 된다.', a: 'X', e: '학업 부정행위가 될 수 있어요. 수업 규칙에 따라 AI 사용 사실을 밝혀요.' }
        ]
      }
    },
    {
      kicker: 'LICENSE', title: '이 자료, 내 사이트에 써도 될까?', min: 6,
      html:
        '<p class="lead">자료를 쓰기 전에 <span class="hl">누가 만들었고, 어떤 조건으로 허락했는지</span>를 먼저 봐요.</p>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">🏛️</span><h4>공공누리</h4><p>공공기관 저작물의 이용 조건 표시. 제1유형은 <b>출처 표시</b>만 하면 상업적 이용·변경도 가능해요.</p></div>' +
        '<div class="card"><span class="ic">📜</span><h4>CC 라이선스</h4><p>저작자가 미리 허락한 조건. <b>CC BY</b>는 저작자를 표시하면 쓸 수 있어요.</p></div></div>',
      widget: {
        type: 'sort', q: '내 사이트에 쓴다면?',
        bins: ['✅ 써도 OK', '📝 조건 지키면 OK', '⛔ 안 돼요'],
        items: [
          { text: '내가 직접 찍은 실습 농장 사진 (사람 얼굴 없음)', bin: 0, why: '내가 만든 자료예요. 얼굴이 나오면 동의를 받아요.' },
          { text: '검색 결과에 나온 블로그의 농장 사진', bin: 2, why: '허락 없이 쓰면 저작권 침해가 될 수 있어요.' },
          { text: '공공누리 제1유형 표시가 있는 기관 사진', bin: 1, why: '출처(기관 이름)를 표시하면 쓸 수 있어요.' },
          { text: 'CC BY 라이선스 사진', bin: 1, why: '저작자 이름과 라이선스를 표시해요.' },
          { text: '유명 애니메이션 캐릭터를 그대로 따라 만든 AI 이미지', bin: 2, why: '원작 캐릭터의 권리를 침해할 수 있어요.' },
          { text: '이용약관을 확인한 AI 생성 이미지', bin: 1, why: '“AI로 생성” 표시를 함께 적어 투명하게 밝혀요.' }
        ]
      }
    },
    {
      kicker: 'SAFETY', title: '안전하게 쓰는 AI 습관', min: 6,
      html:
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">🔐</span><h4>개인정보는 넣지 않기</h4><p>주민번호·전화번호·주소·비밀번호, 친구의 정보도 마찬가지!</p></div>' +
        '<div class="card"><span class="ic">🔎</span><h4>사실은 교차 확인</h4><p>숫자·날짜·인용·법·의학 정보는 <b>공식 출처</b>로 다시 확인해요.</p></div>' +
        '<div class="card"><span class="ic">🏷️</span><h4>AI 사용 밝히기</h4><p>과제·홍보물에 AI를 썼다면 투명하게 알려요.</p></div>' +
        '<div class="card"><span class="ic">🧑‍⚖️</span><h4>최종 책임은 사람</h4><p>AI는 도구일 뿐, 결과에 대한 책임은 쓰는 사람에게 있어요.</p></div></div>',
      widget: {
        type: 'ox',
        items: [
          { q: '과제를 도와 달라며 친구의 이름·전화번호가 든 명단을 챗봇에 그대로 붙여 넣어도 된다.', a: 'X', e: '다른 사람의 개인정보를 동의 없이 외부 서비스에 넣으면 안 돼요.' },
          { q: 'AI가 알려 준 논문 제목은 실제로 존재하는지 검색해 확인하는 것이 좋다.', a: 'O', e: 'AI는 존재하지 않는 논문·기사를 그럴듯하게 지어낼 수 있어요(환각).' },
          { q: '중요한 결정을 AI가 내렸다면 그 책임은 AI 회사에만 있다.', a: 'X', e: 'AI를 사용해 결정한 사람에게도 책임이 있어요.' }
        ]
      }
    },
    {
      kicker: 'DEEPFAKE', title: '딥페이크, 속지도 만들지도 않기', min: 6,
      html:
        '<div class="cards c3">' +
        '<div class="card"><span class="ic">🎭</span><h4>딥페이크란?</h4><p>실제 사람의 <b>얼굴·목소리</b>를 AI로 합성해 진짜처럼 만든 영상·음성이에요.</p></div>' +
        '<div class="card"><span class="ic">🚨</span><h4>피해</h4><p>사기·명예훼손·성범죄에 악용돼요. 만들거나 퍼뜨리면 <b>법적 처벌</b>을 받을 수 있어요.</p></div>' +
        '<div class="card"><span class="ic">🛑</span><h4>멈추고 확인</h4><p>충격적인 영상일수록 <b>출처</b>부터 확인하고, 공유하기 전에 한 번 더 생각해요.</p></div></div>',
      widget: {
        type: 'ox',
        items: [
          { q: '친구 얼굴을 합성한 장난 영상은 재미로 한 거라면 단톡방에 올려도 된다.', a: 'X', e: '동의 없는 합성·유포는 상대에게 큰 피해가 되고, 처벌 대상이 될 수 있어요.' },
          { q: '너무 자연스러운데 충격적인 영상을 보면, 공유하기 전에 출처를 확인한다.', a: 'O', e: '공식 기관·언론 보도로 확인되기 전에는 퍼뜨리지 않아요.' },
          { q: '가족 목소리로 급하게 돈을 보내 달라는 전화가 오면, 끊고 직접 다시 연락해 확인한다.', a: 'O', e: '목소리도 AI로 흉내 낼 수 있어요. 꼭 다른 방법으로 확인해요.' }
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
    '<b>편향</b>은 데이터에서 온다 → 다양한 데이터 + 사람의 점검',
    '<b>저작권</b>: 사람의 창작적 기여가 핵심, 이용약관·라이선스 확인, 남의 작품 베끼기 금지',
    '<b>안전</b>: 개인정보 넣지 않기 · 사실 교차 확인 · AI 사용 밝히기 · 책임은 사람에게',
    '<b>딥페이크</b>는 만들지도, 확인 없이 퍼뜨리지도 않기',
    '내 <b>AI 사용 원칙 3가지</b>를 정해 사이트 점검의 기준으로 삼기'
  ],
  exit: '오늘부터 지킬 “나의 AI 사용 원칙” 한 가지는?',
  homework: '오늘 정한 내 AI 사용 원칙으로 사이트를 미리 훑어보고, 이미지·자료의 <b>출처와 사용한 AI·프롬프트 메모</b>를 완성해 오세요. 다음 시간에 점검하고 고쳐서 다시 배포해요.'
},

/* ===================== 25회차 ===================== */
{
  n: 25, part: 'Ⅳ', title: 'AI 윤리 ② 토론과 내 사이트 점검',
  subtitle: '정답 없는 문제를 토론하고, 내 웹사이트를 윤리·저작권 기준으로 고쳐 다시 배포하기',
  tags: ['💬 토론', '🛠️ 점검', '🌐 프로젝트'],
  hook: '내 사이트, 지금 이대로 전 세계에 보여 줘도 괜찮을까?',
  goals: [
    '정답이 없는 AI 윤리 문제에 대해 근거를 들어 의견을 말할 수 있다.',
    '내 웹사이트를 윤리·저작권·개인정보 기준으로 점검하고 고칠 수 있다.',
    '짝의 사이트를 기준에 따라 점검하고 제안할 수 있다.',
    '개인 웹사이트 시연 발표의 구성을 계획한다.'
  ],
  slides: [
    {
      kicker: 'REVIEW', title: '지난 시간 복습', min: 4,
      html:
        '<p class="lead">지난 시간에는 <b>편향·저작권·안전성·딥페이크</b>를 배우고, 내 <b>AI 사용 원칙</b>을 정했어요.</p>' +
        '<div class="panel"><h3>🧭 오늘 할 일</h3><ol><li>토론: 정답 없는 AI 문제</li><li>내 사이트 <b>점검 → 고치기 → 다시 배포</b></li><li>짝과 교차 점검, 시연 발표 계획</li></ol></div>',
      widget: {
        type: 'ox',
        items: [
          { q: 'AI 편향은 대부분 학습 데이터의 치우침에서 온다.', a: 'O', e: '다양한 데이터와 사람의 점검으로 줄여요.' },
          { q: 'CC BY 사진은 저작자를 표시하면 쓸 수 있다.', a: 'O', e: '저작자 이름과 라이선스를 함께 적어요.' },
          { q: 'AI가 혼자 만든 그림은 무조건 내 저작물이다.', a: 'X', e: '사람의 <b>창작적 기여</b>가 있어야 보호받을 수 있어요.' },
          { q: '채팅창에 입력한 정보는 저장되거나 학습에 쓰일 수 있다.', a: 'O', e: '그래서 개인정보·민감한 정보는 넣지 않아요.' }
        ]
      }
    },
    {
      kicker: 'DISCUSSION', title: '토론: 여러분의 생각은?', min: 12,
      html:
        '<p class="lead">정답이 하나로 정해지지 않은 문제들이에요. 모둠별로 하나를 골라 <b>입장과 근거</b>를 정리하고, 주제별로 한 모둠씩 1분 발표해요.</p>' +
        '<div class="flow">' +
        '<div class="box">🙋 입장 정하기</div><span class="arr">→</span>' +
        '<div class="box">📌 근거 2개</div><span class="arr">→</span>' +
        '<div class="box">🤔 예상 반론</div><span class="arr">→</span>' +
        '<div class="box">✍️ 한 줄 결론</div></div>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 3, hint: '눌러서 생각할 거리 보기 👆',
        items: [
          { icon: '🚗', front: '자율주행차의 선택', back: '피할 수 없는 사고 상황에서 자율주행차는 누구를 보호하도록 설계해야 할까? 그 결정은 <b>누가</b> 내려야 할까?' },
          { icon: '📝', front: 'AI로 쓴 과제', back: 'AI로 아이디어를 얻는 것은 괜찮을까? 문장을 다듬는 것은? 전부 쓰게 하는 것은? <b>어디까지</b> 허용해야 할까?' },
          { icon: '🧑‍💼', front: 'AI 면접관', back: 'AI가 면접 영상을 보고 점수를 매긴다면 공정할까? 떨어진 사람은 <b>이유를 알 권리</b>가 있을까?' }
        ]
      }
    },
    {
      kicker: 'CHECKLIST', title: '내 웹사이트 윤리·저작권 점검', min: 9,
      html:
        '<p class="lead">내 사이트를 열어 두고, <span class="hl">4가지</span>를 하나씩 확인해요. 걸리는 곳은 메모!</p>' +
        '<table class="simple"><tr><th>점검 항목</th><th>확인할 질문</th></tr>' +
        '<tr><td>🖼️ 이미지 출처</td><td>직접 찍었거나, AI로 만들었거나, 사용이 허락된 자료인가? 출처를 적었나?</td></tr>' +
        '<tr><td>🏷️ AI 생성 표시</td><td>AI로 만든 이미지·글·차트에 “AI로 생성” 표시가 있나?</td></tr>' +
        '<tr><td>🔐 개인정보</td><td>전화번호·학번·주소·얼굴 사진이 동의 없이 들어가 있지 않나?</td></tr>' +
        '<tr><td>🔎 사실 확인</td><td>AI가 쓴 숫자·사례를 공식 자료로 확인했나?</td></tr></table>',
      widget: {
        type: 'ox', title: '이런 사이트, 괜찮을까요?',
        items: [
          { q: '검색으로 찾은 농장 사진을 출처 없이 내 사이트 첫 화면에 써도 된다.', a: 'X', e: '검색 결과의 사진도 대부분 저작권이 있어요. 직접 찍거나 AI로 만들거나, 사용이 허락된 자료를 쓰고 출처를 적어요.' },
          { q: 'AI로 만든 대표 이미지 아래에 “AI로 생성한 이미지”라고 적어 둔다.', a: 'O', e: '보는 사람이 실제 사진으로 오해하지 않도록 투명하게 밝혀요.' },
          { q: '만든 사람 소개에 연락하기 좋게 내 전화번호와 학번을 넣는다.', a: 'X', e: 'Public 사이트는 누구나 볼 수 있어요. 이름(또는 별명)과 한 줄 소개 정도만 적어요.' },
          { q: 'AI가 알려 준 생산량 통계가 그럴듯하면 그대로 올려도 된다.', a: 'X', e: 'AI는 숫자를 그럴듯하게 지어낼 수 있어요(환각). 공식 통계로 확인하고 출처를 적어요.' }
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
        '<div class="callout warn">다시 올릴 때도 파일 이름은 <b>index.html</b> 그대로! 이미지 이름을 바꿨다면 코드 속 이름도 같이 바꿔요.</div>' +
        '<div class="callout ok">고친 뒤에는 다음 장에서 짝과 주소를 바꿔 <b>서로 점검</b>해요.</div>',
      widget: {
        type: 'steps', intro: '걸린 곳이 많으면 개인정보 → 출처 → AI 표시 순으로 급한 것부터 고쳐요.',
        steps: [
          { icon: '📝', title: '문제 목록', body: '4가지 점검 항목에서 걸린 곳을 한 줄씩 적어요.' },
          { icon: '🛠️', title: '고치기', body: '출처 없는 사진은 바꾸거나 출처를 적고, 개인정보는 지워요. 앞에서 만든 <b>AI 사용·출처 안내</b>를 맨 아래에 붙여 넣어요.' },
          { icon: '⬆️', title: '다시 올리기', body: '같은 이름(index.html)으로 다시 올리거나 ✏️ 아이콘으로 고친 뒤 <b>Commit</b> → 1~2분 뒤 반영돼요.' },
          { icon: '📱', title: '휴대폰 확인', body: '공개 주소를 휴대폰으로 열어 고친 부분이 반영됐는지, 깨진 곳은 없는지 확인해요.' }
        ]
      }
    },
    {
      kicker: 'PEER CHECK', title: '짝 사이트 교차 점검', min: 7,
      html:
        '<p class="lead">짝과 주소를 바꿔 휴대폰으로 열고, 평가표로 <span class="hl">점검 항목</span>을 확인해 줘요.</p>' +
        '<div class="panel"><h3>💬 꼭 남길 것</h3><ul><li>👍 좋은 점 1개</li><li>💡 발표 전에 고치면 좋을 점 1개</li></ul></div>' +
        '<p class="small muted">별 개수보다 <b>구체적인 제안</b>이 더 도움이 돼요.</p>',
      widget: {
        type: 'rubric',
        items: [
          { t: '🖼️ 이미지 출처', d: '사진·그림의 출처나 직접 만든 것임이 드러나는가?' },
          { t: '🏷️ AI 생성 표시', d: 'AI로 만든 결과물에 표시가 있는가?' },
          { t: '🔐 개인정보', d: '전화번호·학번 등 민감한 정보가 없는가?' },
          { t: '🔎 사실 확인', d: '숫자·사례에 출처가 있는가?' },
          { t: '📱 보기 편함', d: '휴대폰에서도 깨지지 않고 읽기 쉬운가?' }
        ]
      }
    },
    {
      kicker: '🎤 PLAN', title: '내 웹사이트 시연 계획 세우기', min: 6,
      html:
        '<p class="lead">26~27회차 발표는 <span class="hl">내 웹사이트를 직접 열어 시연</span>해요. 1인당 <b>시연 2~4분 + 질문 1분</b>(수강 인원에 따라 정해요)!</p>' +
        '<div class="panel"><h3>📋 발표 전 체크</h3><ul><li>보여 줄 구역 순서 정하기</li><li>인터넷이 끊길 때를 대비해 <b>화면 캡처</b> 준비</li><li>보여 줄 AI 결과물과 프롬프트 미리 표시</li></ul></div>',
      widget: {
        type: 'steps', flow: true, intro: '시연 3분 기준이에요. 4분이면 결과물을 더 보여 주고, 2분이면 각 단계를 한두 문장으로 줄여요.',
        steps: [
          { icon: '❓', title: '문제 30초', body: '첫 화면을 보여 주며 어떤 문제를, 왜 골랐는지 말해요.' },
          { icon: '🤖', title: 'AI 활용 40초', body: '어떤 AI를 어떻게 썼는지, 대표 <b>프롬프트</b>와 함께 설명해요.' },
          { icon: '🎁', title: '결과물 1분', body: '사이트를 스크롤·클릭하며 AI 결과물(차트·이미지·영상·자동화)을 직접 보여 줘요.' },
          { icon: '⚠️', title: '한계·윤리 30초', body: 'AI가 틀린 점, 점검하며 고친 점(출처·AI 표시·개인정보)을 말해요.' },
          { icon: '💬', title: '배운 점 20초', body: '다음에 한다면 무엇을 바꾸고 싶은지로 마무리해요.' }
        ]
      }
    }
  ],
  summary: [
    '정답 없는 문제는 <b>입장 → 근거 → 반론 → 결론</b>으로 생각을 정리한다',
    '<b>내 사이트 점검</b>: 이미지 출처 · AI 생성 표시 · 개인정보 · 사실 확인 → 고쳐서 다시 배포',
    '사이트 맨 아래 <b>AI 사용·출처 안내</b>로 투명하게 밝히기',
    '발표는 <b>1인당 시연 2~4분 + 질문 1분</b>: 문제 → AI 활용 → 결과물 → 한계 → 배운 점'
  ],
  exit: '짝 사이트에서 배운 점 한 가지, 내가 발표 전에 더 고칠 점 한 가지는?',
  homework: '26회차부터 개인 웹사이트 발표! <b>내 웹사이트를 직접 열어 시연</b>하는 방식이에요(1인당 시연 2~4분 + 질문 1분). 사이트 주소를 확인하고, 오늘 받은 제안을 반영한 뒤 문제 → AI 활용 → 결과물 → 한계 → 배운 점 순서로 시연 연습을 해 오세요.'
},

/* ===================== 26회차 ===================== */
{
  n: 26, part: 'Ⅳ', title: '종합 프로젝트 발표 1부',
  subtitle: '내 웹사이트를 직접 열어 시연합니다',
  tags: ['🎤 발표', '🌐 시연', '⭐ 평가'],
  hook: '친구들은 어떤 문제를, 어떤 AI로, 얼마나 해결했을까?',
  goals: [
    'AI를 활용한 프로젝트 과정과 결과를 웹사이트 시연으로 논리적으로 발표할 수 있다.',
    '친구의 웹사이트와 발표를 기준에 따라 평가하고 좋은 질문을 할 수 있다.',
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
          { icon: '❓', title: '문제', body: '첫 화면을 보여 주며: 어떤 문제를 해결하고 싶었나요? 왜 중요한가요?' },
          { icon: '🤖', title: 'AI 활용', body: '어떤 AI 도구를, 왜, 어떻게 썼나요? (프롬프트 예시 포함)' },
          { icon: '🎁', title: '결과물', body: '사이트를 스크롤·클릭하며 AI 결과물(차트·이미지·영상·자동화)을 직접 보여 주세요.' },
          { icon: '⚠️', title: '한계', body: 'AI가 틀렸거나 어려웠던 점, 윤리·저작권 점검에서 고친 점은?' },
          { icon: '💬', title: '배운 점', body: '다음에 한다면 무엇을 바꾸고 싶나요?' }
        ]
      }
    },
    {
      kicker: 'ORDER', title: '발표 순서 정하기', min: 2,
      html:
        '<p class="lead">오른쪽 칸에 <b>오늘 발표할 사람</b>을 한 줄에 하나씩 적고 [순서 섞기]를 눌러요. (예시 ‘1번, 2번…’은 학생 이름이나 번호로 바꿔요)</p>' +
        '<div class="panel"><h3>📋 발표 전 체크</h3><ul><li>내 <b>웹사이트 주소</b> 열어 두기 (휴대폰 화면도 준비)</li><li>보여 줄 구역·AI 결과물 순서 정하기</li><li>인터넷이 안 될 때를 대비한 화면 캡처</li></ul></div>' +
        '<div class="callout">듣는 사람은 평가표를 열어 두고, 질문 하나씩 준비해요!</div>',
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
        '<p class="lead">각 항목을 <b>별 1~5개</b>로 평가해요. 발표뿐 아니라 <span class="hl">웹사이트 자체</span>도 함께 봐요. 점수보다 중요한 건 구체적인 칭찬과 제안!</p>' +
        '<div class="panel"><h3>💬 피드백 한 줄 쓰기</h3><ul><li>👍 좋았던 점: “○○ 구역의 AI 차트가 문제를 잘 보여 줬다”</li><li>💡 제안: “첫 화면에 문제를 한 문장으로 넣으면 좋겠다”</li></ul></div>',
      widget: { type: 'rubric', items: window.__RUBRIC_WEB }
    },
    {
      kicker: 'Q&A', title: '좋은 질문 카드', minText: '발표 중',
      html: '<p class="lead">질문이 떠오르지 않으면 카드를 눌러 빌려 쓰세요. 좋은 질문은 발표한 친구를 <span class="hl">한 단계 성장</span>시켜요.</p>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 3, hint: '눌러서 질문 보기 👆',
        items: [
          { icon: '🧰', front: '도구 선택', back: '“여러 AI 도구 중에서 왜 그것을 골랐나요? 다른 도구와 비교해 봤나요?”' },
          { icon: '🐞', front: 'AI의 실수', back: '“AI가 틀리거나 이상한 결과를 낸 적이 있나요? 어떻게 해결했나요?”' },
          { icon: '🌐', front: '사이트 설계', back: '“방문자가 가장 먼저 봤으면 하는 구역은 어디이고, 왜 그렇게 배치했나요?”' },
          { icon: '⚖️', front: '윤리', back: '“저작권이나 개인정보 문제는 어떻게 확인했나요?”' },
          { icon: '🌍', front: '실제 적용', back: '“이 사이트를 실제 사람들이 쓰려면 무엇이 더 필요할까요?”' },
          { icon: '✨', front: '가장 뿌듯한 점', back: '“프로젝트에서 가장 뿌듯했던 순간은 언제였나요?”' }
        ]
      }
    }
  ],
  summary: [
    '발표 구조: <b>문제 → AI 활용 → 결과물 → 한계 → 배운 점</b>, 웹사이트를 직접 열어 시연',
    '평가는 발표와 <b>웹사이트 자체</b>를 함께, 점수보다 <b>구체적인 칭찬과 제안</b>이 중요하다',
    '좋은 질문은 발표한 사람과 듣는 사람 모두를 성장시킨다'
  ],
  exit: '오늘 시연 중 가장 인상 깊었던 친구의 사이트와 그 이유는?',
  homework: '27회차 발표자는 오늘 받은 피드백을 반영해 <b>내 웹사이트와 시연</b>을 다듬어 오세요. 오늘 발표한 사람도 받은 제안을 사이트에 반영해 두세요.'
},

/* ===================== 27회차 ===================== */
{
  n: 27, part: 'Ⅳ', title: '종합 프로젝트 발표 2부',
  subtitle: '남은 친구들의 웹사이트 시연, 그리고 한 학기 돌아보기',
  tags: ['🎤 발표', '🌐 시연', '🎓 마무리'],
  hook: '한 학기 전의 나와 지금의 나, AI를 보는 눈이 어떻게 달라졌을까?',
  goals: [
    '내 웹사이트를 시연하고 피드백을 주고받는다.',
    '한 학기 동안 배운 AI 개념을 파트별로 정리할 수 있다.',
    '앞으로 AI를 공부와 일에 활용할 나만의 계획을 세운다.'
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
        '<div class="panel"><h3>💬 피드백 한 줄 쓰기</h3><ul><li>👍 좋았던 점 하나</li><li>💡 더 좋아질 수 있는 점 하나</li></ul></div>' +
        '<div class="callout ok">🏆 마지막에 <b>“AI 활용상”, “아이디어상”, “웹사이트상”</b>을 함께 뽑아 봐요!</div>',
      widget: { type: 'rubric', items: window.__RUBRIC_WEB }
    },
    {
      kicker: 'REVIEW', title: '한 학기 돌아보기', min: 8,
      html:
        '<p class="lead">파트별 카드를 눌러 우리가 배운 내용을 떠올려 보세요.</p>' +
        '<div class="panel"><h3>👥 짝과 이야기하기</h3><ul><li>파트마다 가장 기억에 남는 활동 하나씩</li><li>내 웹사이트에 쓴 기술은 어느 파트에서 배웠을까?</li><li>가장 기억에 남는 회차는 몇 회차?</li></ul></div>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 4, hint: '눌러서 키워드 보기 👆',
        items: [
          { icon: '🧭', front: 'Ⅰ 개요 (1~5회차)', back: 'AI의 정의 · AI ⊃ ML ⊃ DL · AI 역사 · 판단 vs 생성 모델 · <b>데이터가 AI의 교과서</b>' },
          { icon: '🧠', front: 'Ⅱ 모델 (6~11회차)', back: '인공 뉴런 · <b>순전파·손실·역전파</b> · 과적합 · 트랜스포머 · LLM · AI 에이전트' },
          { icon: '🛠️', front: 'Ⅲ 적용 (12~19회차)', back: '데이터 분석 · 이미지 인식·생성 · 영상 인식·생성 · <b>MCP 자동화</b>' },
          { icon: '🚀', front: 'Ⅳ 응용 (20~27회차)', back: 'HTML·GitHub Pages · 농업 AI · <b>윤리·저작권·안전</b> · 개인 프로젝트 웹사이트' }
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
          { q: '머신러닝은 데이터와 정답을 보고 규칙을 스스로 찾는다.', a: 'O', e: '2회차 — 전통 프로그래밍과의 가장 큰 차이!' },
          { q: '학습 데이터에서 100점이면 새 데이터에서도 반드시 잘 맞힌다.', a: 'X', e: '8회차 — 과적합일 수 있어요. 새 데이터로 시험해야 해요.' },
          { q: 'GitHub Pages로 공개한 내 사이트에 전화번호를 적어도 괜찮다.', a: 'X', e: '21·25회차 — Public 사이트는 누구나 볼 수 있어요. 이름(별명)과 한 줄 소개만!' },
          { q: 'AI 결과물에 대한 최종 책임은 사용하는 사람에게 있다.', a: 'O', e: '24회차 — AI는 도구, 책임은 사람!' }
        ]
      }
    }
  ],
  summary: [
    'AI는 <b>데이터로 배우고</b>, 확률로 판단·생성하는 도구다',
    'AI를 잘 쓰는 사람 = <b>좋은 질문(프롬프트)</b> + <b>검증하는 습관</b> + <b>바른 사용</b>',
    '한 학기 동안 만든 내 웹사이트는 나의 포트폴리오가 된다'
  ],
  exit: '이번 학기 가장 기억에 남는 한 가지와, 앞으로 AI로 해 보고 싶은 일 한 가지는?'
}
);
