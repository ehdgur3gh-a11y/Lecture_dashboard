/* 파트 Ⅳ 응용 — 11~15회차 */
(function () {
  var EX_BASIC =
    '<!doctype html>\n<html lang="ko">\n<head>\n  <meta charset="utf-8">\n  <title>나의 첫 웹페이지</title>\n</head>\n<body>\n' +
    '  <h1>안녕하세요! 👋</h1>\n  <p>저는 <b>AI 수업</b>을 듣고 있어요.</p>\n  <ul>\n    <li>좋아하는 것: 딸기</li>\n    <li>관심 분야: 스마트팜</li>\n  </ul>\n' +
    '  <a href="https://github.com">깃허브 가기</a>\n</body>\n</html>';
  var EX_CARD =
    '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<style>\n  body { font-family: sans-serif; background: #eef4ff; display: grid; place-items: center; min-height: 90vh; margin: 0; }\n' +
    '  .card { background: white; padding: 24px 28px; border-radius: 16px; box-shadow: 0 8px 24px #0002; text-align: center; }\n' +
    '  .card h1 { margin: 8px 0 4px; color: #2b59e8; }\n  .emoji { font-size: 56px; }\n</style>\n</head>\n<body>\n  <div class="card">\n' +
    '    <div class="emoji">🧑‍🌾</div>\n    <h1>홍길동</h1>\n    <p>스마트팜을 공부하는 학생</p>\n    <p>📧 이메일은 여기에</p>\n  </div>\n</body>\n</html>';
  var EX_FARM =
    '<!doctype html>\n<html lang="ko">\n<head>\n<meta charset="utf-8">\n<style>\n  body { font-family: sans-serif; margin: 0; }\n' +
    '  header { background: #2e8b3d; color: white; padding: 20px; text-align: center; }\n  section { padding: 16px 20px; }\n' +
    '  button { background: #ef6c24; color: white; border: 0; padding: 10px 18px; border-radius: 8px; font-size: 16px; }\n</style>\n</head>\n<body>\n' +
    '  <header><h1>🍅 햇살농장</h1><p>매일 아침 수확하는 신선한 토마토</p></header>\n  <section>\n    <h2>우리 농장 자랑</h2>\n    <p>스마트팜 센서로 온도와 습도를 관리해요.</p>\n' +
    '    <button onclick="alert(\'주문해 주셔서 감사합니다!\')">주문하기</button>\n  </section>\n</body>\n</html>';
  window.__EX = { '기본 구조': EX_BASIC, '자기소개 카드': EX_CARD, '농장 홍보': EX_FARM };
})();

window.LESSONS.push(
/* ===================== 11회차 ===================== */
{
  n: 11, part: 'Ⅳ', title: 'HTML·GitHub 웹 생성',
  subtitle: 'AI와 함께 웹페이지를 만들고 깃허브로 전 세계에 공개하기',
  tags: ['💻 실습', '🌐 배포'],
  hook: '내가 만든 웹페이지를 친구 휴대폰에서 바로 열어 보려면?',
  goals: [
    'HTML·CSS·JavaScript의 역할과 기본 태그를 안다.',
    'AI에게 웹페이지 제작을 요청하고 결과를 직접 고칠 수 있다.',
    'GitHub Pages로 웹페이지를 무료로 배포할 수 있다.'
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
      kicker: 'AI CODING', title: 'AI에게 웹페이지 만들어 달라고 하기', min: 10,
      html:
        '<p class="lead">코드를 몰라도 AI에게 <span class="hl">말로 설명</span>하면 HTML을 만들어 줘요. 받은 코드를 <code>index.html</code>로 저장하면 끝!</p>' +
        '<ol><li>프롬프트를 복사해 AI(ChatGPT·Claude·Gemini 등)에 붙여 넣기</li><li>받은 코드를 앞 장의 편집기에 붙여 넣어 확인</li><li>“버튼 색을 초록으로 바꿔 줘”처럼 <b>대화로 수정</b></li><li>메모장에 붙여 넣고 <code>index.html</code>로 저장 (파일 형식 <b>모든 파일</b>, 인코딩 <b>UTF-8</b>)</li></ol>',
      widget: {
        type: 'prompt', title: '🧩 웹페이지 요청 만들기',
        template: '{kind} 웹페이지를 HTML 파일 하나로 만들어 줘. {content} 디자인은 {style}. {cond}',
        fields: [
          { key: 'kind', label: '종류', options: ['나를 소개하는', '우리 농장을 홍보하는', '우리 조 프로젝트를 소개하는'] },
          { key: 'content', label: '내용', options: ['이름, 관심 분야, 좋아하는 것을 넣어 줘.', '대표 상품 3개와 주문 버튼을 넣어 줘.', '문제, 해결 방법, 결과, 팀원 소개 순서로 구성해 줘.'] },
          { key: 'style', label: '디자인', options: ['밝고 깔끔하게', '자연 느낌의 초록색 위주로', '카드 형태로 귀엽게'] },
          { key: 'cond', label: '조건', options: ['CSS와 JavaScript도 같은 파일 안에 넣고, 휴대폰에서도 보기 좋게 해 줘.', '초보자도 고칠 수 있게 코드에 한글 주석을 달아 줘.'] }
        ]
      }
    },
    {
      kicker: 'DEPLOY', title: 'GitHub Pages로 무료 배포하기', min: 15,
      html:
        '<p class="lead"><b>GitHub</b>는 코드를 저장·공유하는 사이트이고, <b>GitHub Pages</b>를 켜면 저장소의 HTML이 <span class="hl">누구나 접속할 수 있는 웹사이트</span>가 돼요.</p>' +
        '<div class="panel"><h3>🌐 완성된 주소 모양</h3><p style="margin:0"><code>https://내아이디.github.io/저장소이름/</code></p></div>' +
        '<div class="callout warn">첫 화면 파일 이름은 반드시 <b>index.html</b>! 반영까지 1~2분 걸릴 수 있어요.<br>🔒 Public 저장소는 <b>누구나 볼 수 있어요</b>. 전화번호·주소 같은 개인정보는 올리지 마세요.</div>',
      widget: {
        type: 'steps',
        steps: [
          { icon: '👤', title: '로그인', body: 'github.com 에 로그인해요. (회원가입은 지난 시간 과제! 아직이면 지금 가입 — 아이디가 주소에 들어가니 신중하게)' },
          { icon: '📦', title: '저장소 만들기', body: '오른쪽 위 <b>+ → New repository</b> → 이름 입력(예: my-page) → <b>Public</b> 선택 → Create repository' },
          { icon: '⬆️', title: '파일 올리기', body: '빈 저장소 화면의 <b>uploading an existing file</b> 링크(또는 <b>Add file → Upload files</b>) → index.html 끌어다 놓기 → 아래 <b>Commit changes</b> 클릭' },
          { icon: '⚙️', title: 'Pages 켜기', body: '<b>Settings → Pages</b> → Source: Deploy from a branch → Branch: <b>main</b>, 폴더: <b>/(root)</b> → Save' },
          { icon: '🎉', title: '접속하기', body: '1~2분 뒤 Pages 화면 위쪽에 나타나는 주소를 눌러 확인! 친구에게 주소를 공유해 보세요.' }
        ]
      }
    },
    {
      kicker: 'CHECK', title: '확인 문제', min: 3, optional: true,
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
    }
  ],
  summary: [
    'HTML은 <b>뼈대</b>, CSS는 <b>옷</b>, JavaScript는 <b>동작</b>',
    'AI에게 말로 요청 → 코드 확인 → <b>대화로 수정</b>하며 웹페이지 완성',
    'GitHub 저장소에 <b>index.html</b> 업로드 → Settings → Pages → 공개 주소 완성'
  ],
  exit: '내 웹페이지 주소를 적고, 친구 페이지 하나를 방문해 칭찬 한마디 남기기',
  homework: '종합 프로젝트 소개 웹페이지(index.html) 초안을 만들어 GitHub Pages에 올려 보세요.'
},

/* ===================== 12회차 ===================== */
{
  n: 12, part: 'Ⅳ', title: '농업 AI 활용',
  subtitle: '스마트팜 제어, 저수지 수위 예측, 병해충 진단 — 농업 현장의 AI',
  tags: ['🌱 농업', '🧪 시뮬레이션'],
  hook: '농부가 잠든 밤에도 하우스를 지켜 주는 것은?',
  goals: [
    '농업 분야에서 AI가 필요한 이유와 활용 분야를 말할 수 있다.',
    '센서 데이터로 판단하는 스마트팜 AI 제어 원리를 체험한다.',
    '저수지 수위 예측으로 가뭄·홍수에 대비하는 의사결정 과정을 이해한다.',
    '생성형 AI를 영농 기록·판매·상담에 활용하는 방법을 안다.'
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
      kicker: 'WATER', title: '저수지 수위 예측: 가뭄과 홍수 사이의 결정', min: 6,
      html:
        '<p class="lead">논농사의 물은 대부분 <b>농업용 저수지</b>에서 와요(전국 약 1만 7천 개). 저수지 관리자는 늘 <span class="hl">두 가지 위험 사이에서 결정</span>해야 해요.</p>' +
        '<div class="vs"><div><h4>☀️ 가뭄</h4><ul><li>물을 아껴 둬야 함</li><li>너무 아끼면 → 지금 농사에 물 부족</li><li>너무 쓰면 → 모내기철 용수 고갈</li></ul></div>' +
        '<div><h4>🌧️ 홍수</h4><ul><li>비 오기 전 미리 비워 둬야 함</li><li>너무 늦게 비우면 → 제방 위험·하류 침수</li><li>너무 많이 비우면 → 비가 적게 오면 물 부족</li></ul></div></div>' +
        '<p class="small" style="margin:0"><b>저수율(%)</b> = 지금 담긴 물 ÷ 가득 찼을 때의 물 × 100</p>' +
        '<div class="callout">그래서 <b>“며칠 뒤 저수율이 어떻게 될까?”</b>를 미리 아는 것이 핵심! 한국농어촌공사는 직접 관리하는 약 3,400개 저수지의 저수율을 실시간으로 모니터링해요.</div>',
      widget: {
        type: 'steps', intro: '저수지 수위 예측 AI가 데이터를 받아 의사결정을 돕기까지의 과정이에요.',
        steps: [
          { icon: '📡', title: '데이터 수집', body: '수위 센서로 잰 현재 <b>저수율</b>, 기상청 <b>강수 예보</b>, 상류 유입량, 과거 수십 년 수위 기록, 지역별 <b>용수 수요</b>(모내기철 등)를 모아요.' },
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
      kicker: 'GEN AI', title: '생성형 AI로 농업 일을 더 쉽게', min: 6,
      html:
        '<p class="lead">생성형 AI는 <span class="hl">기록·판매·공부</span>를 도와주는 든든한 비서예요.</p>' +
        '<ul><li>📝 음성 메모를 <b>영농 일지</b>로 정리</li><li>🛒 직거래 판매 글·<b>상세페이지 문구</b> 작성</li><li>📚 새 품종·재배 기술 <b>공부 도우미</b></li><li>📊 판매 기록 <b>분석·보고서</b> 작성</li></ul>' +
        '<div class="callout warn">농약 사용량·시기처럼 <b>안전과 직결된 정보</b>는 반드시 공식 자료로 다시 확인!</div>',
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
      kicker: 'CHECK', title: 'AI 진단 결과, 어떻게 받아들일까?', min: 4,
      html:
        '<div class="big-q">“탄저병 62% · 겹둥근무늬병 30%”<br>이 결과를 받았다면?</div>' +
        '<p>AI의 확률은 <b>“얼마나 확신하는지”</b>예요. 62%는 꽤 높지만, 10번 중 4번은 틀릴 수 있다는 뜻이기도 해요.</p>',
      widget: {
        type: 'quiz',
        q: '가장 바람직한 행동은?',
        options: ['62%가 가장 높으니 바로 탄저병 약을 뿌린다', '다른 각도·다른 잎 사진으로 다시 진단하고, 필요하면 전문가에게 확인한다', 'AI는 못 믿으니 아무것도 하지 않는다', '두 병의 약을 모두 섞어 뿌린다'],
        answer: 1,
        explain: '확률이 애매할 때는 <b>추가 정보로 재확인</b>하고 <b>전문가의 판단</b>을 더하는 것이 AI를 똑똑하게 쓰는 방법이에요.',
        hint: 'AI 결과는 “참고 자료”라는 점을 떠올려 보세요.'
      }
    }
  ],
  summary: [
    '농업 AI: <b>진단 · 환경 제어 · 예측 · 드론 · 로봇 · 가축 관리</b>',
    '스마트팜은 <b>센서 데이터 → AI 판단 → 자동 제어</b>로 움직인다',
    '저수지 수위 예측 AI는 <b>예측값 + 불확실성</b>을 제시하고, 가뭄·홍수 대응의 <b>최종 결정은 사람</b>이 한다',
    'AI 결과는 <b>참고 자료</b> — 안전과 직결된 결정은 전문가·공식 자료로 확인'
  ],
  exit: '내가 농장을 운영한다면 가장 먼저 도입하고 싶은 AI 기술과 그 이유는?'
},

/* ===================== 13회차 ===================== */
{
  n: 13, part: 'Ⅳ', title: '윤리·편향·저작권·안전성',
  subtitle: 'AI를 “잘” 쓰는 것만큼 “바르게” 쓰는 것이 중요하다',
  tags: ['⚖️ 윤리', '💬 토론'],
  hook: 'AI가 그린 그림의 주인은 누구일까?',
  goals: [
    'AI 편향이 생기는 이유와 사례를 설명할 수 있다.',
    'AI 생성물과 저작권에 대한 기본 원칙을 안다.',
    '개인정보·환각·딥페이크로부터 안전하게 AI를 쓰는 습관을 갖는다.'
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
        '<div class="card"><span class="ic">👔</span><h4>이미지 생성</h4><p>“CEO 사진”을 요청하면 특정 성별·인종만 그리는 경향이 보고됐어요.</p></div>' +
        '<div class="card"><span class="ic">📄</span><h4>채용 AI</h4><p>남성 위주로 쌓인 과거 이력서로 학습해 여성 지원자에게 불리했어요.</p></div>' +
        '<div class="card"><span class="ic">🗣️</span><h4>음성 인식</h4><p>사투리·어르신 목소리를 잘 못 알아듣는 경우가 있어요.</p></div>' +
        '<div class="card"><span class="ic">🌾</span><h4>농업 AI</h4><p>특정 지역·품종 사진만 배우면 다른 농가에선 정확도가 떨어져요.</p></div></div>',
      widget: {
        type: 'quiz',
        q: 'AI 편향을 줄이는 방법으로 가장 알맞은 것은?',
        options: ['데이터를 최대한 한 종류로 통일한다', '다양한 사람·환경의 데이터를 골고루 모으고, 결과를 집단별로 점검한다', 'AI가 알아서 하도록 사람은 관여하지 않는다', '편향은 어쩔 수 없으니 무시한다'],
        answer: 1,
        explain: '<b>다양한 데이터</b> + <b>사람의 점검</b>이 편향을 줄이는 기본이에요.',
        hint: '3회차의 “좋은 데이터 4조건”을 떠올려 보세요.'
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
      kicker: 'DISCUSSION', title: '토론: 여러분의 생각은?', min: 12,
      html: '<p class="lead">정답이 하나로 정해지지 않은 문제들이에요. 조별로 하나를 골라 <b>찬성·반대 이유</b>를 정리해 보세요.</p>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 3, hint: '눌러서 생각할 거리 보기 👆',
        items: [
          { icon: '🚗', front: '자율주행차의 선택', back: '피할 수 없는 사고 상황에서 자율주행차는 누구를 보호하도록 설계해야 할까? 그 결정은 <b>누가</b> 내려야 할까?' },
          { icon: '📝', front: 'AI로 쓴 과제', back: 'AI로 아이디어를 얻는 것은 괜찮을까? 문장을 다듬는 것은? 전부 쓰게 하는 것은? <b>어디까지</b> 허용해야 할까?' },
          { icon: '🧑‍💼', front: 'AI 면접관', back: 'AI가 면접 영상을 보고 점수를 매긴다면 공정할까? 떨어진 사람은 <b>이유를 알 권리</b>가 있을까?' }
        ]
      }
    }
  ],
  summary: [
    '<b>편향</b>은 데이터에서 온다 → 다양한 데이터 + 사람의 점검',
    '<b>저작권</b>: 사람의 창작적 기여가 핵심, 이용약관 확인, 남의 작품 베끼기 금지',
    '<b>안전</b>: 개인정보 넣지 않기 · 사실 교차 확인 · AI 사용 밝히기 · 책임은 사람에게'
  ],
  exit: '오늘부터 지킬 “나의 AI 사용 원칙” 한 가지는?',
  homework: '다음 시간부터 종합 프로젝트 발표! 발표 자료와 웹페이지 주소를 준비해 오세요.'
},

/* ===================== 14회차 ===================== */
{
  n: 14, part: 'Ⅳ', title: '종합 프로젝트 발표 1부',
  subtitle: '우리 조가 AI로 해결한 문제를 소개합니다',
  tags: ['🎤 발표', '⭐ 평가'],
  hook: '우리 조는 어떤 문제를, 어떤 AI로, 얼마나 해결했을까?',
  goals: [
    'AI를 활용한 프로젝트 과정과 결과를 논리적으로 발표할 수 있다.',
    '다른 조의 발표를 기준에 따라 평가하고 좋은 질문을 할 수 있다.',
    'AI 활용의 한계와 개선점을 스스로 돌아볼 수 있다.'
  ],
  slides: [
    {
      kicker: 'GUIDE', title: '발표는 이렇게 구성해요', min: 3,
      html: '<p class="lead">모든 조가 같은 순서로 발표하면 듣는 사람이 비교하기 쉬워요. 기본은 <b>발표 5분 + 질문 2분</b>이에요.</p>' +
        '<table class="simple"><tr><th>전체 조 수</th><th>1부 (14회차)</th><th>2부 (15회차)</th><th>조당 시간</th></tr>' +
        '<tr><td>8~9개 조</td><td>5개 조</td><td>3~4개 조</td><td>발표 5분 + 질문 2분</td></tr>' +
        '<tr><td>10~12개 조</td><td>6개 조</td><td>4~6개 조</td><td>발표 4분 + 질문 2분</td></tr></table>',
      layout: 'stack',
      widget: {
        type: 'steps', flow: true,
        steps: [
          { icon: '❓', title: '문제', body: '어떤 문제를 해결하고 싶었나요? 왜 중요한가요?' },
          { icon: '🤖', title: 'AI 활용', body: '어떤 AI 도구를, 왜, 어떻게 썼나요? (프롬프트 예시 포함)' },
          { icon: '🎁', title: '결과물', body: '만든 것을 보여 주세요. (웹페이지·이미지·영상·분석 결과 등)' },
          { icon: '⚠️', title: '한계', body: 'AI가 틀렸거나 어려웠던 점, 윤리적으로 고민한 점은?' },
          { icon: '💬', title: '배운 점', body: '다음에 한다면 무엇을 바꾸고 싶나요?' }
        ]
      }
    },
    {
      kicker: 'ORDER', title: '발표 순서 정하기', min: 2,
      html:
        '<p class="lead">오른쪽 칸에 <b>오늘 발표할 조</b>를 한 줄에 하나씩 적고 [순서 섞기]를 눌러요.</p>' +
        '<div class="panel"><h3>📋 발표 전 체크</h3><ul><li>발표 자료·웹페이지 주소 열어 두기</li><li>발표자·시연 담당 정하기</li><li>시간 안에 끝나도록 연습하기</li></ul></div>' +
        '<div class="callout">듣는 사람은 평가표를 열어 두고, 질문 하나씩 준비해요!</div>',
      widget: { type: 'picker', names: ['1조', '2조', '3조', '4조', '5조'] }
    },
    {
      kicker: 'TIMER', title: '발표 타이머', min: 35, minText: '35분 (5개 조 × 7분)',
      html: '<p class="small" style="margin:0">발표 시작과 함께 [시작]을 누르세요. 발표가 끝나면 [다시]를 누르고 질문 시간 <b>2분</b>을 골라 이어서 써요.</p>',
      layout: 'stack',
      widget: { type: 'timer', minutes: [2, 4, 5, 7], def: 5 }
    },
    {
      kicker: 'PEER REVIEW', title: '동료 평가표', minText: '발표 중',
      html:
        '<p class="lead">각 항목을 <b>별 1~5개</b>로 평가해요. 점수보다 중요한 건 <span class="hl">구체적인 칭찬과 제안</span>!</p>' +
        '<div class="panel"><h3>💬 피드백 한 줄 쓰기</h3><ul><li>👍 좋았던 점: “○○를 AI로 해결한 아이디어가 좋았다”</li><li>💡 제안: “△△ 데이터를 더 넣으면 좋겠다”</li></ul></div>',
      widget: {
        type: 'rubric',
        items: [
          { t: '문제 정의', d: '해결하려는 문제가 분명한가?' },
          { t: 'AI 활용의 적절성', d: '문제에 맞는 AI를 잘 골라 썼는가?' },
          { t: '결과물 완성도', d: '실제로 보여 줄 수 있는 결과가 있는가?' },
          { t: '한계·윤리 고려', d: 'AI의 한계와 윤리 문제를 생각했는가?' },
          { t: '발표 전달력', d: '시간 안에 이해하기 쉽게 전달했는가?' }
        ]
      }
    },
    {
      kicker: 'Q&A', title: '좋은 질문 카드', minText: '발표 중',
      html: '<p class="lead">질문이 떠오르지 않으면 카드를 눌러 빌려 쓰세요. 좋은 질문은 발표한 조를 <span class="hl">한 단계 성장</span>시켜요.</p>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 3, hint: '눌러서 질문 보기 👆',
        items: [
          { icon: '🧰', front: '도구 선택', back: '“여러 AI 도구 중에서 왜 그것을 골랐나요? 다른 도구와 비교해 봤나요?”' },
          { icon: '🐞', front: 'AI의 실수', back: '“AI가 틀리거나 이상한 결과를 낸 적이 있나요? 어떻게 해결했나요?”' },
          { icon: '🌍', front: '실제 적용', back: '“이 결과를 실제 현장에서 쓰려면 무엇이 더 필요할까요?”' },
          { icon: '⚖️', front: '윤리', back: '“저작권이나 개인정보 문제는 어떻게 확인했나요?”' },
          { icon: '🔁', front: '다시 한다면', back: '“처음부터 다시 한다면 무엇을 바꾸고 싶나요?”' },
          { icon: '✨', front: '가장 뿌듯한 점', back: '“프로젝트에서 가장 뿌듯했던 순간은 언제였나요?”' }
        ]
      }
    }
  ],
  summary: [
    '발표 구조: <b>문제 → AI 활용 → 결과물 → 한계 → 배운 점</b>',
    '평가는 점수보다 <b>구체적인 칭찬과 제안</b>이 중요하다',
    '좋은 질문은 발표한 조와 듣는 사람 모두를 성장시킨다'
  ],
  exit: '오늘 발표 중 가장 인상 깊었던 조와 그 이유는?',
  homework: '2부 발표 조는 오늘 받은 피드백을 반영해 발표를 다듬어 오세요.'
},

/* ===================== 15회차 ===================== */
{
  n: 15, part: 'Ⅳ', title: '종합 프로젝트 발표 2부',
  subtitle: '남은 조 발표, 그리고 한 학기 돌아보기',
  tags: ['🎤 발표', '🎓 마무리'],
  hook: '한 학기 전의 나와 지금의 나, AI를 보는 눈이 어떻게 달라졌을까?',
  goals: [
    '프로젝트 결과를 발표하고 피드백을 주고받는다.',
    '한 학기 동안 배운 AI 개념을 파트별로 정리할 수 있다.',
    '앞으로 AI를 공부와 일에 활용할 나만의 계획을 세운다.'
  ],
  slides: [
    {
      kicker: 'ORDER', title: '2부 발표 순서', min: 2,
      html:
        '<p class="lead">1부와 같은 순서로 발표해요: <b>문제 → AI 활용 → 결과물 → 한계 → 배운 점</b> (발표 5분 + 질문 2분)</p>' +
        '<div class="panel"><h3>📋 오늘의 진행</h3><ol><li>발표 순서 정하기</li><li>조별 발표 + 질의응답</li><li>동료 평가</li><li>한 학기 돌아보기</li></ol></div>',
      widget: { type: 'picker', names: ['6조', '7조', '8조', '9조'] }
    },
    {
      kicker: 'TIMER', title: '발표 타이머', min: 28, minText: '28분 (4개 조 × 7분)',
      html: '<p class="small" style="margin:0">발표 시작과 함께 [시작]을 누르세요. 발표가 끝나면 [다시]를 누르고 질문 시간 <b>2분</b>을 골라 이어서 써요.</p>',
      layout: 'stack',
      widget: { type: 'timer', minutes: [2, 4, 5, 7], def: 5 }
    },
    {
      kicker: 'PEER REVIEW', title: '동료 평가표', minText: '발표 중',
      html:
        '<p class="lead">1부와 같은 기준으로 평가해요.</p>' +
        '<div class="panel"><h3>💬 피드백 한 줄 쓰기</h3><ul><li>👍 좋았던 점 하나</li><li>💡 더 좋아질 수 있는 점 하나</li></ul></div>' +
        '<div class="callout ok">🏆 마지막에 <b>“AI 활용상”, “아이디어상”, “발표상”</b>을 함께 뽑아 봐요!</div>',
      widget: {
        type: 'rubric',
        items: [
          { t: '문제 정의', d: '해결하려는 문제가 분명한가?' },
          { t: 'AI 활용의 적절성', d: '문제에 맞는 AI를 잘 골라 썼는가?' },
          { t: '결과물 완성도', d: '실제로 보여 줄 수 있는 결과가 있는가?' },
          { t: '한계·윤리 고려', d: 'AI의 한계와 윤리 문제를 생각했는가?' },
          { t: '발표 전달력', d: '시간 안에 이해하기 쉽게 전달했는가?' }
        ]
      }
    },
    {
      kicker: 'REVIEW', title: '한 학기 돌아보기', min: 5,
      html: '<p class="lead">파트별 카드를 눌러 우리가 배운 내용을 떠올려 보세요. 가장 기억에 남는 회차는 몇 회차인가요?</p>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 4, hint: '눌러서 키워드 보기 👆',
        items: [
          { icon: '🧭', front: 'Ⅰ 개요 (1~3회차)', back: 'AI의 정의 · AI ⊃ ML ⊃ DL · AI 역사 · 판단 vs 생성 모델 · <b>데이터가 AI의 교과서</b>' },
          { icon: '🧠', front: 'Ⅱ 모델 (4~6회차)', back: '인공 뉴런 · <b>순전파·손실·역전파</b> · 과적합 · 트랜스포머 · LLM · AI 에이전트' },
          { icon: '🛠️', front: 'Ⅲ 적용 (7~10회차)', back: '데이터 분석 · 이미지 인식·생성 · 영상 인식·생성 · <b>MCP 자동화</b>' },
          { icon: '🚀', front: 'Ⅳ 응용 (11~15회차)', back: 'HTML·GitHub Pages · 농업 AI · <b>윤리·저작권·안전</b> · 종합 프로젝트' }
        ]
      }
    },
    {
      kicker: 'NEXT', title: '앞으로의 나와 AI', min: 4,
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
          { q: '학습 데이터에서 100점이면 새 데이터에서도 반드시 잘 맞힌다.', a: 'X', e: '5회차 — 과적합일 수 있어요. 새 데이터로 시험해야 해요.' },
          { q: 'AI 결과물에 대한 최종 책임은 사용하는 사람에게 있다.', a: 'O', e: '13회차 — AI는 도구, 책임은 사람!' }
        ]
      }
    }
  ],
  summary: [
    'AI는 <b>데이터로 배우고</b>, 확률로 판단·생성하는 도구다',
    'AI를 잘 쓰는 사람 = <b>좋은 질문(프롬프트)</b> + <b>검증하는 습관</b> + <b>바른 사용</b>',
    '한 학기 동안 만든 프로젝트와 웹페이지는 나의 포트폴리오가 된다'
  ],
  exit: '이번 학기 가장 기억에 남는 한 가지와, 앞으로 AI로 해 보고 싶은 일 한 가지는?'
}
);
