/* 파트 Ⅰ 개요 — 1~3회차 */
window.LESSONS.push(
/* ===================== 1회차 ===================== */
{
  n: 1, part: 'Ⅰ', title: '인공지능의 전반 이해',
  subtitle: 'SAPIENS 1부 영상으로 AI의 큰 그림 잡기',
  tags: ['🎬 영상', '💬 토론'],
  coverMin: 2, endMin: 3,
  hook: 'AI를 만드는 전문가들은 왜 “속도를 늦추자”고 말할까?',
  goals: [
    '이번 학기 수업의 흐름과 진행 방식을 안다.',
    '영상을 보고 AI의 가능성과 위험을 한 가지씩 말할 수 있다.',
    'AI 개발 속도에 대한 나의 생각을 이유와 함께 말할 수 있다.'
  ],
  slides: [
    {
      kicker: 'ORIENTATION', title: '이번 학기 수업은 이렇게 진행돼요', min: 4,
      html:
        '<div class="flow">' +
        '<div class="box">Ⅰ 개요<small>1~3회차 · AI 큰 그림</small></div><span class="arr">→</span>' +
        '<div class="box">Ⅱ 모델<small>4~6회차 · AI가 배우는 원리</small></div><span class="arr">→</span>' +
        '<div class="box">Ⅲ 적용<small>7~10회차 · 데이터·이미지·영상·MCP</small></div><span class="arr">→</span>' +
        '<div class="box">Ⅳ 응용<small>11~15회차 · 웹·농업·윤리·프로젝트</small></div></div>' +
        '<div class="cards c3">' +
        '<div class="card"><span class="ic">👀</span><h4>보고 이해하기</h4><p>그림·영상·예시로 개념을 먼저 잡아요.</p></div>' +
        '<div class="card"><span class="ic">👆</span><h4>눌러 보며 배우기</h4><p>분홍 번호가 붙은 곳을 직접 눌러 실습해요.</p></div>' +
        '<div class="card"><span class="ic">🎤</span><h4>만들고 발표하기</h4><p>14·15회차에 조별 AI 프로젝트를 발표해요.</p></div></div>' +
        '<div class="callout"><b>페이지 보는 법</b> — 슬라이드 아래 <b style="color:var(--tap)">👉 따라 해보기</b> 줄의 번호 순서대로 누르면 돼요. 화면의 <span class="tapn">1</span> <span class="tapn">2</span> 표시가 누를 위치예요.</div>',
      layout: 'stack'
    },
    {
      kicker: 'VIDEO', title: 'SAPIENS 1부 영상 보기', min: 34, minText: '34분 (영상)',
      html:
        '<p class="lead">영상을 보면서 아래 <b>3가지 미션</b>의 답을 메모해 보세요.</p>' +
        '<div class="cards" style="grid-template-columns:1fr">' +
        '<div class="card"><h4>🔍 미션 1</h4><p>전문가들이 AI 개발 <b>속도를 늦춰야 한다고 말하는 이유</b>는 무엇인가요?</p></div>' +
        '<div class="card"><h4>🤖 미션 2</h4><p>AI가 사람만큼(또는 사람보다) <b>잘하게 된 일</b>을 하나 적어 보세요.</p></div>' +
        '<div class="card"><h4>💭 미션 3</h4><p>가장 <b>놀라웠던</b> 점과 <b>걱정되는</b> 점을 하나씩 적어 보세요.</p></div></div>' +
        '<p class="muted small">EBS 다큐프라임 · 약 34분. 영상이 안 보이면 오른쪽 아래 <b>[유튜브에서 크게 보기]</b>를 누르세요.</p>',
      layout: 'split-r',
      widget: { type: 'video', url: 'https://youtu.be/1ZSlB0GXeyI', title: 'SAPIENS 1부', file: 'part1.js' }
    },
    {
      kicker: 'DISCUSSION', title: '영상 보고 생각 나누기', min: 5,
      html:
        '<div class="big-q">AI 개발, 속도를 늦춰야 할까?<br>계속 빠르게 가야 할까?</div>' +
        '<ul><li>미션 답을 바탕으로 짝과 2분 이야기한 뒤, 두세 명이 발표해요. (OX는 시간이 남으면)</li><li>“AI가 잘하는 일 / 인간이 해야 하는 일”로 나눠 생각해 보세요.</li></ul>' +
        '<div class="vs"><div><h4>🤖 AI가 잘하는 일</h4><ul><li>엄청난 양의 데이터 처리</li><li>지치지 않는 반복 작업</li><li>패턴 찾기·예측</li></ul></div><div><h4>🧑 인간이 해야 하는 일</h4><ul><li>목표·가치 정하기</li><li>공감과 책임</li><li>처음 보는 문제 정의</li></ul></div></div>',
      widget: {
        type: 'ox', title: '✔ 영상 내용 확인 OX',
        items: [
          { q: 'AI는 사람처럼 스스로 감정을 느낀다.', a: 'X', e: 'AI는 감정을 표현하는 말투를 흉내 낼 수 있지만, 실제로 느끼는 것은 아니에요.' },
          { q: 'AI는 좋은 데이터가 많을수록 대체로 더 잘 배운다.', a: 'O', e: 'AI의 실력은 학습 데이터의 양과 질에 크게 좌우돼요.' },
          { q: 'AI가 말하는 답은 항상 정확하다.', a: 'X', e: '그럴듯하지만 틀린 답(환각)을 만들 수 있어 꼭 확인해야 해요.' }
        ]
      }
    }
  ],
  summary: [
    '이번 학기: <b>개요 → 모델 → 적용 → 응용</b>, 마지막에 조별 프로젝트 발표',
    'AI는 빠르게 발전하며 큰 <b>가능성</b>과 함께 <b>위험</b>도 안고 있다',
    'AI의 <b>강점과 한계</b>를 함께 알아야 똑똑하게 쓸 수 있다'
  ],
  exit: '“AI란 ______ 이다.” 빈칸을 내 말로 채워 보세요.'
},

/* ===================== 2회차 ===================== */
{
  n: 2, part: 'Ⅰ', title: 'AI·ML·DL 관계, AI 역사',
  subtitle: '인공지능 · 머신러닝 · 딥러닝은 어떻게 다를까?',
  tags: ['🧩 개념', '🕰️ 역사'],
  hook: 'AI, 머신러닝, 딥러닝… 같은 말일까, 다른 말일까?',
  goals: [
    '내 생활 속 AI를 찾고, AI와 일반 프로그램의 차이를 말할 수 있다.',
    'AI ⊃ 머신러닝 ⊃ 딥러닝의 포함 관계를 설명할 수 있다.',
    '규칙 기반 프로그램과 머신러닝의 차이를 말할 수 있다.',
    'AI 역사의 주요 사건과 지금 AI가 급성장한 이유를 안다.'
  ],
  slides: [
    {
      kicker: 'WARM-UP', title: '내 하루 속 AI 찾기', min: 4,
      html:
        '<p class="lead">AI는 로봇이나 영화 속에만 있지 않아요. 우리가 매일 쓰는 앱 속에 <span class="hl">이미 숨어 있어요.</span></p>' +
        '<div class="big-q">카드 앞면을 보고 “여기서 AI가 무슨 일을 할까?” 먼저 짝과 이야기한 뒤 눌러 보세요.</div>' +
        '<p class="muted small">AI는 대부분 <b>보이지 않는 곳</b>에서 “추천·인식·예측·생성”을 합니다.</p>',
      widget: {
        type: 'reveal', cols: 3,
        items: [
          { icon: '📱', front: '얼굴로 휴대폰 잠금 해제', back: '<b>얼굴 인식</b> — 카메라 영상에서 눈·코·입의 특징을 뽑아 내 얼굴인지 판단해요.' },
          { icon: '▶️', front: '유튜브·쇼츠 추천', back: '<b>추천 AI</b> — 내가 본 영상, 머문 시간을 학습해 좋아할 만한 영상을 골라요.' },
          { icon: '🗺️', front: '지도 앱 도착 시간', back: '<b>예측 AI</b> — 실시간 교통량과 과거 데이터로 걸리는 시간을 예측해요.' },
          { icon: '🌐', front: '번역기·자막', back: '<b>언어 AI</b> — 문장 전체의 문맥을 보고 다른 언어로 바꿔요.' },
          { icon: '📧', front: '스팸 메일 걸러내기', back: '<b>분류 AI</b> — 수많은 스팸 예시로 배워 의심스러운 메일을 골라내요.' },
          { icon: '💬', front: 'ChatGPT 같은 챗봇', back: '<b>생성형 AI</b> — 질문에 맞는 새로운 문장을 만들어 답해요.' }
        ]
      }
    },
    {
      kicker: 'CONCEPT', title: '이것은 AI일까, 아닐까?', min: 6,
      html:
        '<p class="lead"><b>AI(인공지능)</b>는 사람처럼 <span class="hl">보고·듣고·판단하고·만들어 내는 능력</span>을 흉내 내는 기술이에요. 요즘 AI는 대부분 <b>데이터로 규칙을 스스로 배우는</b> 머신러닝 방식이에요.</p>' +
        '<div class="vs"><div><h4>⚙️ 일반 프로그램</h4><ul><li>사람이 규칙을 <b>하나하나 다</b> 정해 줌</li><li>정해진 대로만 동작</li><li>예: 계산기, 알람</li></ul></div>' +
        '<div style="background:var(--pc-soft)"><h4>🤖 요즘의 AI</h4><ul><li>데이터에서 규칙을 <b>스스로 찾음</b></li><li>처음 보는 상황도 추측</li><li>예: 사진 속 고양이 찾기</li></ul></div></div>' +
        '<div class="callout">구분 팁: <b>“정해진 계산만 하나, 사람처럼 보고·판단하는 일을 하나?”</b> (오늘 다룰 AI는 대부분 데이터로 배운 것들이에요)</div>',
      widget: {
        type: 'sort', bins: ['데이터로 배운 AI', '규칙대로 하는 프로그램'],
        items: [
          { text: '계산기로 25×4 계산', bin: 1, why: '곱셈 규칙을 사람이 정해 둔 일반 프로그램이에요.' },
          { text: '사진 속 잎의 병 진단', bin: 0, why: '수많은 잎 사진으로 학습한 이미지 인식 AI예요.' },
          { text: '정해진 시각에 울리는 알람', bin: 1, why: '시간이 되면 울리는 단순 규칙이에요.' },
          { text: '“내일 날씨 알려 줘” 음성 비서', bin: 0, why: '음성 인식 + 언어 이해 AI가 함께 동작해요.' },
          { text: '엑셀 SUM 함수로 합계', bin: 1, why: '더하기 규칙이 정해진 기능이에요.' },
          { text: '자율주행차의 차선 인식', bin: 0, why: '카메라 영상을 학습한 인식 AI예요.' }
        ]
      }
    },
    {
      kicker: 'CONCEPT', title: 'AI ⊃ 머신러닝 ⊃ 딥러닝', min: 6,
      html:
        '<p class="lead">세 용어는 <span class="hl">큰 상자 안에 작은 상자</span>가 들어 있는 관계예요.</p>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">🚗</span><h4>비유로 보면</h4><p>탈것(AI) ⊃ 자동차(머신러닝) ⊃ 전기차(딥러닝) ⊃ 자율주행 전기차(생성형 AI)</p></div>' +
        '<div class="card"><span class="ic">💡</span><h4>핵심</h4><p>딥러닝은 머신러닝의 한 방법이고, 머신러닝은 AI를 만드는 한 방법이에요.</p></div></div>' +
        '<div class="callout">요즘 뉴스의 “AI”는 대부분 <b>딥러닝 기반의 생성형 AI</b>를 말해요.</div>',
      widget: {
        type: 'rings',
        rings: [
          { name: '인공지능 AI', desc: '사람의 지능(판단·인식·언어)을 흉내 내는 모든 기술. 사람이 규칙을 직접 짜 넣은 프로그램도 포함돼요.', eg: '규칙 기반 체스 프로그램, 전문가 시스템' },
          { name: '머신러닝 ML', desc: '사람이 규칙을 주지 않고, 데이터를 보여 주면 컴퓨터가 규칙을 스스로 찾아내는 방법이에요.', eg: '스팸 메일 분류, 집값 예측' },
          { name: '딥러닝 DL', desc: '뇌의 신경망을 본뜬 “인공신경망”을 여러 층(deep) 쌓아서 복잡한 패턴까지 학습하는 머신러닝이에요.', eg: '얼굴 인식, 음성 인식, 병해충 사진 진단' },
          { name: '생성형 AI', desc: '딥러닝으로 학습한 패턴을 이용해 글·그림·영상·음악처럼 새로운 콘텐츠를 만들어 내는 AI예요.', eg: 'ChatGPT, Claude, Gemini, 이미지 생성 AI' }
        ]
      }
    },
    {
      kicker: 'CONCEPT', title: '규칙을 주는가, 데이터를 주는가', min: 5,
      html:
        '<div class="panel"><h3>⚙️ 전통적인 프로그래밍</h3><div class="flow"><div class="box">규칙</div><span class="arr">+</span><div class="box">데이터</div><span class="arr">→</span><div class="box" style="background:var(--pc-soft)">답</div></div>' +
        '<p class="small muted" style="margin:.4em 0 0">“빨갛고 둥글면 사과” 같은 규칙을 사람이 다 적어야 해요. 예외가 생기면 막혀요.</p></div>' +
        '<div class="panel"><h3>🤖 머신러닝</h3><div class="flow"><div class="box">데이터</div><span class="arr">+</span><div class="box">답(정답 이름표)</div><span class="arr">→</span><div class="box" style="background:var(--pc-soft)">규칙</div></div>' +
        '<p class="small muted" style="margin:.4em 0 0">사과·배 사진 수천 장과 이름표를 주면, 구분하는 규칙을 컴퓨터가 찾아내요.</p></div>',
      widget: {
        type: 'quiz',
        q: '사과와 배를 구분하는 AI를 <b>머신러닝</b>으로 만들려면, 가장 먼저 필요한 것은?',
        options: ['더 빠른 컴퓨터', '사과·배 사진과 각각의 정답 이름표', '사과를 그리는 방법', '프로그래밍 언어 3가지'],
        answer: 1,
        explain: '머신러닝은 <b>데이터 + 정답</b>을 보고 규칙을 스스로 찾아요. 그래서 좋은 학습 데이터가 가장 먼저예요.',
        hint: '머신러닝은 “데이터와 정답”을 받아서 규칙을 만들어요.'
      }
    },
    {
      kicker: 'CONCEPT', title: '머신러닝이 배우는 3가지 방법', min: 5,
      html: '<p class="lead">학생이 공부하는 방법이 다양하듯, 머신러닝도 <b>배우는 방식</b>이 3가지로 나뉘어요. 카드를 눌러 확인해 보세요.</p>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 3,
        items: [
          { icon: '📘', front: '지도학습<br><span class="muted small">정답이 있는 문제집</span>', back: '문제와 <b>정답</b>을 함께 보여 주며 배워요.<br>🌿 예: “이 잎은 건강 / 이 잎은 병듦” 사진으로 병해충 진단 AI 만들기' },
          { icon: '🧺', front: '비지도학습<br><span class="muted small">정답 없이 스스로 묶기</span>', back: '정답 없이 <b>비슷한 것끼리</b> 묶어요.<br>🛒 예: 구매 패턴이 비슷한 고객끼리 그룹 나누기' },
          { icon: '🎮', front: '강화학습<br><span class="muted small">보상으로 배우는 시행착오</span>', back: '잘하면 <b>보상</b>, 못하면 벌점을 받으며 스스로 전략을 익혀요.<br>♟️ 예: 알파고, 걷기를 배우는 로봇' }
        ]
      }
    },
    {
      kicker: 'HISTORY', title: '한눈에 보는 AI 역사', min: 8,
      html: '',
      layout: 'stack',
      widget: {
        type: 'timeline',
        items: [
          { year: '1950', title: '튜링 테스트', icon: '🧠', body: '앨런 튜링이 “기계가 생각할 수 있을까?”라는 질문을 던지고, 대화로 사람인지 기계인지 구분하는 시험을 제안했어요.' },
          { year: '1956', title: '“AI” 탄생', icon: '🏫', body: '미국 다트머스 회의에서 “인공지능(Artificial Intelligence)”이 연구 분야의 이름으로 자리 잡았어요. (용어는 1955년 회의 제안서에서 처음 등장)' },
          { year: '1970s', title: '첫 AI 겨울', icon: '❄️', body: '기대만큼 성과가 나지 않고 컴퓨터 성능도 부족해 연구비와 관심이 크게 줄었어요.' },
          { year: '1980s', title: '전문가 시스템', icon: '📚', body: '전문가의 지식을 규칙으로 넣은 시스템이 유행했지만, 규칙이 너무 많아 관리가 어려워 다시 겨울을 맞았어요.' },
          { year: '1997', title: '딥블루', icon: '♟️', body: 'IBM의 딥블루가 체스 세계 챔피언 카스파로프를 이겼어요.' },
          { year: '2012', title: '딥러닝 혁명', icon: '🖼️', body: '딥러닝 모델 알렉스넷이 이미지 인식 대회에서 압도적인 성능을 보이며 딥러닝 시대가 열렸어요.' },
          { year: '2016', title: '알파고', icon: '⚫', body: '구글 딥마인드의 알파고가 이세돌 9단을 4:1로 이겨 전 세계가 AI에 주목했어요.' },
          { year: '2017', title: '트랜스포머', icon: '🔤', body: '문맥을 잘 이해하는 “트랜스포머” 구조가 발표되어 이후 거의 모든 LLM의 바탕이 되었어요.' },
          { year: '2022', title: 'ChatGPT', icon: '💬', body: 'OpenAI가 ChatGPT를 공개하면서 누구나 쓰는 생성형 AI 시대가 시작됐어요.' },
          { year: '2024~', title: '멀티모달·에이전트', icon: '🤖', body: '글·그림·소리·영상을 함께 이해하고, 스스로 도구를 써서 일을 처리하는 AI 에이전트로 발전하고 있어요.' }
        ]
      }
    },
    {
      kicker: 'WHY NOW', title: 'AI는 왜 지금 이렇게 똑똑해졌을까?', min: 5,
      html:
        '<p class="lead">AI는 두 번의 “겨울”을 겪었어요. 그런데 2010년대에 <span class="hl">세 가지 조건</span>이 동시에 갖춰지며 봄이 왔어요.</p>' +
        '<div class="cards c3">' +
        '<div class="card accent"><span class="ic">🗄️</span><h4>빅데이터</h4><p>인터넷·스마트폰으로 학습할 데이터가 폭발적으로 늘었어요.</p></div>' +
        '<div class="card accent"><span class="ic">⚡</span><h4>GPU 연산력</h4><p>게임용 그래픽 칩(GPU)이 신경망 계산을 아주 빠르게 해 줬어요.</p></div>' +
        '<div class="card accent"><span class="ic">🧮</span><h4>알고리즘</h4><p>딥러닝·트랜스포머 같은 새 학습 방법이 나왔어요.</p></div></div>',
      widget: {
        type: 'quiz',
        q: '2010년대 이후 AI가 급성장한 이유가 <b>아닌</b> 것은?',
        options: ['인터넷으로 데이터가 폭발적으로 늘어서', 'GPU 덕분에 계산이 빨라져서', '딥러닝 같은 새 알고리즘이 나와서', 'AI가 스스로 컴퓨터를 만들기 시작해서'],
        answer: 3,
        explain: 'AI 성장의 3요소는 <b>데이터 · 연산력(GPU) · 알고리즘</b>이에요.',
        hint: '데이터, 연산력, 알고리즘 — 이 셋에 해당하지 않는 것을 찾아보세요.'
      }
    }
  ],
  summary: [
    'AI = 사람의 지능을 흉내 내는 기술, 요즘 AI는 대부분 <b>데이터로 스스로 규칙을 배우는</b> 머신러닝',
    'AI ⊃ 머신러닝 ⊃ 딥러닝 ⊃ 생성형 AI — <b>포함 관계</b>',
    '머신러닝은 <b>데이터 + 정답</b>으로 규칙을 스스로 찾는다 (지도·비지도·강화학습)',
    'AI는 겨울을 거쳐 <b>데이터·GPU·알고리즘</b> 덕분에 다시 급성장했다'
  ],
  exit: '오늘 배운 역사 사건 중 가장 인상 깊은 하나와 그 이유는?'
},

/* ===================== 3회차 ===================== */
{
  n: 3, part: 'Ⅰ', title: '판단 모델 vs 생성 모델, 데이터의 중요성',
  subtitle: 'AI는 “판단”도 하고 “생성”도 한다 — 그리고 모든 건 데이터에서 시작된다',
  tags: ['🧩 개념', '🗂️ 데이터', '🧪 실습'],
  hook: '“이 잎은 병들었나?”와 “잎 그림을 그려 줘”는 같은 AI일까?',
  goals: [
    '판단(판별) 모델과 생성 모델을 예시로 구분할 수 있다.',
    '생성형 AI가 결과를 만들어 내는 흐름을 설명할 수 있다.',
    '좋은 데이터의 조건과 나쁜 데이터가 만드는 문제를 말할 수 있다.',
    'Teachable Machine으로 간단한 판단 모델을 직접 만들어 본다.'
  ],
  slides: [
    {
      kicker: 'CONCEPT', title: '판단 모델 vs 생성 모델', min: 7,
      html:
        '<div class="vs">' +
        '<div><h4>🔎 판단(판별) 모델</h4><p class="small" style="margin:0 0 .3em">“이건 <b>무엇</b>인가?”에 답해요.</p><ul><li>입력 → <b>분류·예측</b></li><li>결과: 이름표, 숫자, 확률</li><li>예: 스팸 분류, 병해충 진단, 수확량 예측</li></ul></div>' +
        '<div style="background:var(--pc-soft)"><h4>🎨 생성 모델</h4><p class="small" style="margin:0 0 .3em">“이런 걸 <b>만들어</b> 줘”에 답해요.</p><ul><li>요청 → <b>새 콘텐츠</b></li><li>결과: 글, 그림, 음악, 영상</li><li>예: ChatGPT, 이미지·영상 생성</li></ul></div></div>' +
        '<div class="callout">구분 팁: 결과가 <b>이름표·숫자(예측값)</b>면 판단, <b>세상에 없던 새것</b>이면 생성!</div>',
      widget: {
        type: 'sort', bins: ['판단', '생성'],
        items: [
          { text: '잎 사진으로 병든 잎인지 진단', bin: 0, why: '“병듦/건강” 중 하나를 고르는 판단이에요.' },
          { text: '우리 농장 홍보 포스터 그리기', bin: 1, why: '없던 그림을 새로 만드는 생성이에요.' },
          { text: '내일 토마토 가격 예측', bin: 0, why: '숫자를 예측하는 판단(예측) 모델이에요.' },
          { text: '회의 내용을 요약문으로 작성', bin: 1, why: '새 문장을 만들어 내는 생성이에요.' },
          { text: '카드 결제 이상 거래 탐지', bin: 0, why: '정상/이상을 가려내는 판단이에요.' },
          { text: '사진을 수채화풍으로 바꾸기', bin: 1, why: '새 이미지를 만들어 내는 생성이에요.' }
        ]
      }
    },
    {
      kicker: 'HOW IT WORKS', title: '생성형 AI는 어떻게 결과를 만들까?', min: 4,
      html:
        '<p class="lead">생성형 AI는 “이해해서 창작”한다기보다, 엄청난 양의 데이터에서 배운 <span class="hl">패턴을 바탕으로 그럴듯한 다음 것</span>을 만들어 내요.</p>' +
        '<div class="callout warn"><b>그래서 생기는 일</b><br>· 같은 질문에도 답이 매번 조금씩 달라요.<br>· 그럴듯하지만 <b>틀린 내용(환각)</b>을 말할 수 있어요.<br>→ 마지막 단계는 언제나 <b>사람의 검토</b>!</div>',
      widget: {
        type: 'steps', flow: true,
        steps: [
          { icon: '📚', title: '대량 학습', body: '인터넷의 글·그림 등 방대한 데이터를 보며 패턴(단어 뒤에 어떤 단어가 오는지, 어떤 그림에 어떤 설명이 붙는지)을 배워요.' },
          { icon: '⌨️', title: '프롬프트', body: '사용자가 “토마토 농장 홍보 문구를 써 줘”처럼 요청(프롬프트)을 입력해요.' },
          { icon: '🎲', title: '확률로 생성', body: '글은 다음 단어를 <b>확률에 따라 하나씩</b> 고르고, 그림은 노이즈를 조금씩 걷어내며 만들어요.' },
          { icon: '🧑‍🏫', title: '사람이 검토', body: '사실인지, 저작권·윤리 문제는 없는지 사람이 확인하고 고쳐서 사용해요.' }
        ]
      }
    },
    {
      kicker: 'TRY IT', title: '생성형 AI 직접 써 보기', min: 7,
      html:
        '<p class="lead">ChatGPT · Claude · Gemini 중 하나를 열고 아래 두 가지를 해 보세요.</p>' +
        '<div class="panel"><h3>🧪 실험 1 — 같은 질문, 다른 답?</h3><p style="margin:0">“토마토 농장 홍보 문구를 한 줄로 써 줘”를 <b>두 번</b> 보내고 답을 비교해요.</p></div>' +
        '<div class="panel"><h3>🧪 실험 2 — 환각 찾기</h3><p style="margin:0">“우리 학교(또는 우리 동네)의 역사를 알려 줘”처럼 <b>잘 알려지지 않은 것</b>을 물어보고, 사실인지 확인해요.</p></div>' +
        '<p class="small muted">로그인이 어렵거나 서비스 이용 연령이 안 되면 짝과 함께 하나의 화면으로 하거나 선생님 화면을 함께 봐요.</p>',
      widget: {
        type: 'reveal', cols: 1, hint: '실험 후 눌러서 확인 👆',
        items: [
          { icon: '🎲', front: '실험 1 결과: 왜 답이 달라질까?', back: '생성형 AI는 다음 단어를 <b>확률로 뽑아</b> 만들기 때문에, 같은 질문에도 매번 조금씩 다른 답이 나와요.' },
          { icon: '🌀', front: '실험 2 결과: 그럴듯한데 틀렸다면?', back: '모르는 내용도 <b>그럴듯하게 지어내는 것</b>을 환각(Hallucination)이라고 해요. 중요한 내용은 꼭 출처를 확인!' }
        ]
      }
    },
    {
      kicker: 'DATA', title: '데이터는 AI의 교과서', min: 5,
      html:
        '<div class="big-q">Garbage In, Garbage Out<br><span class="small" style="font-weight:600">쓰레기 데이터를 넣으면 쓰레기 결과가 나온다</span></div>' +
        '<div class="cards c2">' +
        '<div class="card"><span class="ic">📦</span><h4>양</h4><p>충분히 많아야 해요.</p></div>' +
        '<div class="card"><span class="ic">🏷️</span><h4>질</h4><p>정답 이름표(라벨)가 정확해야 해요.</p></div>' +
        '<div class="card"><span class="ic">🌈</span><h4>다양성</h4><p>여러 상황·환경을 골고루 담아야 해요.</p></div>' +
        '<div class="card"><span class="ic">🗓️</span><h4>최신성</h4><p>지금의 현실을 반영해야 해요.</p></div></div>',
      widget: {
        type: 'reveal', cols: 1, hint: '눌러서 무엇이 문제였는지 확인 👆',
        items: [
          { icon: '🐺', front: '늑대와 허스키를 구분하는 AI', back: '연구자들이 일부러 늑대 사진은 눈 배경으로만 학습시킨 실험(2016)에서, AI는 동물이 아니라 <b>배경의 눈(snow)</b>을 보고 “늑대”라고 판단했어요. → <b>데이터의 다양성</b> 부족' },
          { icon: '💼', front: '이력서를 평가하는 채용 AI', back: '지난 10년간 회사에 들어온 이력서(대부분 남성)로 학습해 여성 지원자를 불리하게 평가하는 문제가 드러나 폐기됐어요(2018년 보도). → <b>데이터 편향</b>' },
          { icon: '🌙', front: '낮 사진만 배운 병해충 진단 앱', back: '흐린 날·저녁에 찍은 사진은 엉뚱하게 진단해요. → 실제 사용 환경을 <b>골고루</b> 담아야 해요.' }
        ]
      }
    },
    {
      kicker: 'HANDS-ON', title: 'Teachable Machine으로 판단 모델 만들기', min: 12,
      html:
        '<p class="lead">구글의 무료 웹사이트 <b>Teachable Machine</b>으로 코딩 없이 <span class="hl">나만의 판단 모델</span>을 만들어 봐요.</p>' +
        '<div class="panel"><h3>🌐 접속 주소</h3><p style="margin:0"><code>teachablemachine.withgoogle.com</code></p></div>' +
        '<div class="callout"><b>🔬 데이터 실험</b> — 한 클래스는 사진을 <b>10장만</b>, 다른 클래스는 <b>50장 이상</b> 넣으면? 배경을 바꾸면? 결과가 어떻게 달라지는지 확인해요.</div>' +
        '<p class="small muted">웹캠이 없으면 [업로드]로 사진 파일을 넣어도 돼요. 2~3명이 한 컴퓨터로 해도 좋아요.</p>',
      widget: {
        type: 'steps', intro: '[다음 단계]를 눌러 따라 하세요. 예시: 펜 vs 지우개, 사과 vs 귤',
        steps: [
          { icon: '🖱️', title: '프로젝트 만들기', body: '사이트 접속 → <b>시작하기</b> → <b>이미지 프로젝트</b> → <b>표준 이미지 모델</b>' },
          { icon: '🏷️', title: '클래스 이름 짓기', body: 'Class 1, Class 2 이름을 “펜”, “지우개”처럼 바꿔요. (정답 이름표 = 라벨)' },
          { icon: '📷', title: '데이터 모으기', body: '<b>웹캠</b>을 누른 뒤 <b>[길게 눌러서 녹화하기]</b> 버튼을 누르고 있는 동안 물건을 여러 각도로 보여 줘요. 클래스마다 50장 이상!' },
          { icon: '🧠', title: '학습시키기', body: '<b>모델 학습시키기</b> 버튼을 누르고 기다려요. 이 사이에 4회차에 배울 “학습”이 일어나요!' },
          { icon: '✅', title: '테스트', body: '미리보기 창에 물건을 비춰 보며 확률(%)이 어떻게 나오는지 확인해요.' },
          { icon: '🔬', title: '데이터 실험', body: '사진 수를 줄이거나, 배경·조명을 바꾸거나, 처음 보는 물건을 비춰 봐요. <b>데이터가 결과를 좌우</b>한다는 걸 느껴 보세요.' }
        ]
      }
    },
    {
      kicker: 'CHECK', title: '데이터 감별사가 되어 보자', min: 5,
      html:
        '<p class="lead">우리 조가 <b>“딸기 병해충 진단 AI”</b>를 만든다고 상상해 보세요. 어떤 데이터를 모아야 할까요?</p>' +
        '<ul><li>건강한 잎 / 병든 잎이 <b>비슷한 비율</b>로 있나요?</li><li>맑은 날·흐린 날, 가까이·멀리 찍은 사진이 <b>골고루</b> 있나요?</li><li>병 이름표를 <b>전문가가 확인</b>했나요?</li></ul>',
      widget: [
        {
          type: 'quiz',
          q: '다음 중 가장 문제가 큰 학습 데이터는?',
          options: ['건강한 잎 5,000장 + 병든 잎 5,000장', '맑은 날 정오에 찍은 사진만 10,000장', '여러 농가에서 계절별로 모은 사진 3,000장', '전문가가 병명을 확인한 사진 2,000장'],
          answer: 1,
          explain: '양은 많지만 <b>한 가지 환경</b>뿐이라, 흐린 날이나 저녁 사진에서는 성능이 크게 떨어져요.',
          hint: '양보다 “다양성”을 기준으로 다시 살펴보세요.'
        },
        {
          type: 'ox',
          items: [
            { q: '데이터가 많기만 하면 정답 이름표가 조금 틀려도 괜찮다.', a: 'X', e: '틀린 라벨을 많이 배우면 틀린 규칙을 더 확실하게 배워요.' }
          ]
        }
      ]
    }
  ],
  summary: [
    '<b>판단 모델</b>은 분류·예측, <b>생성 모델</b>은 새 콘텐츠를 만든다',
    '생성형 AI는 패턴으로 “그럴듯하게” 만든다 → <b>사람의 검토</b>가 꼭 필요',
    '좋은 데이터 = <b>양 · 질 · 다양성 · 최신성</b> (Garbage In, Garbage Out)'
  ],
  exit: '내 전공(관심) 분야에서 쓰일 수 있는 “판단 AI”와 “생성 AI”를 하나씩 떠올려 보세요.'
}
);
