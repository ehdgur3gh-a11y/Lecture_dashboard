/* 파트 Ⅱ 모델 — 4~6회차 */
window.LESSONS.push(
/* ===================== 4회차 ===================== */
{
  n: 4, part: 'Ⅱ', title: '신경망 원리, 순전파·손실·역전파',
  subtitle: 'AI는 어떻게 “배울까”? 인공 뉴런을 직접 학습시켜 보기',
  tags: ['🧠 원리', '🧪 시뮬레이션'],
  hook: '틀린 답을 낸 AI는 어떻게 “다음엔 더 잘”할 수 있을까?',
  goals: [
    '인공 뉴런이 입력·가중치·편향·활성화 함수로 계산하는 과정을 안다.',
    '입력층·은닉층·출력층으로 이루어진 신경망 구조를 설명할 수 있다.',
    '순전파 → 손실 → 역전파로 이어지는 학습 과정을 직접 체험한다.'
  ],
  slides: [
    {
      kicker: 'CONCEPT', title: '뇌의 뉴런 → 인공 뉴런', min: 6,
      html:
        '<p class="lead">우리 뇌의 신경세포(뉴런)는 여러 신호를 받아 <b>합친 뒤</b>, 일정 크기를 넘으면 다음 뉴런에 신호를 <b>전달</b>해요. 인공 뉴런은 이것을 숫자 계산으로 흉내 낸 거예요.</p>' +
        '<div class="formula">출력 = 활성화함수( 입력₁×가중치₁ + 입력₂×가중치₂ + … + 편향 )</div>' +
        '<div class="callout"><b>🍚 점심 메뉴 고르기로 생각해 보면</b><br>입력: 배고픔, 날씨, 남은 돈 → 가중치: 각각 얼마나 중요한지 → 합이 기준을 넘으면 “국밥 먹자!”</div>',
      widget: {
        type: 'reveal', cols: 2,
        items: [
          { icon: '📥', front: '입력 (x)', back: 'AI에 들어가는 정보. 예: 사과의 <b>빨간 정도, 둥근 정도</b>' },
          { icon: '⚖️', front: '가중치 (w)', back: '각 입력이 <b>얼마나 중요한지</b>를 나타내는 숫자. 학습으로 바뀌는 값!' },
          { icon: '➕', front: '편향 (b)', back: '결과를 전체적으로 올리거나 내리는 <b>기준점</b> 조절 값' },
          { icon: '📈', front: '활성화 함수 (σ)', back: '합계를 다음 뉴런에 보낼 <b>신호</b>로 바꾸는 함수예요. (예: 시그모이드는 0~1 사이 값) 덕분에 복잡한 패턴을 배울 수 있어요.' }
        ]
      }
    },
    {
      kicker: 'STRUCTURE', title: '뉴런을 층층이 쌓으면 신경망', min: 6,
      html:
        '<svg viewBox="0 0 420 210" style="width:100%;background:var(--surface-2);border-radius:.8em" role="img" aria-label="입력층, 은닉층 2개, 출력층으로 구성된 신경망 그림">' +
        '<g stroke="#c4cbe0" stroke-width="1.3">' +
        [40, 90, 140].map(function (y1) { return [30, 80, 130, 180].map(function (y2) { return '<line x1="60" y1="' + (y1 + 15) + '" x2="170" y2="' + (y2 + 0) + '"/>'; }).join(''); }).join('') +
        [30, 80, 130, 180].map(function (y1) { return [30, 80, 130, 180].map(function (y2) { return '<line x1="170" y1="' + y1 + '" x2="280" y2="' + y2 + '"/>'; }).join(''); }).join('') +
        [30, 80, 130, 180].map(function (y1) { return [75, 135].map(function (y2) { return '<line x1="280" y1="' + y1 + '" x2="380" y2="' + y2 + '"/>'; }).join(''); }).join('') +
        '</g>' +
        [55, 105, 155].map(function (y) { return '<circle cx="60" cy="' + y + '" r="13" fill="#e7edff" stroke="#2b59e8" stroke-width="2"/>'; }).join('') +
        [30, 80, 130, 180].map(function (y) { return '<circle cx="170" cy="' + y + '" r="13" fill="#efe9ff" stroke="#7a4dff" stroke-width="2"/><circle cx="280" cy="' + y + '" r="13" fill="#efe9ff" stroke="#7a4dff" stroke-width="2"/>'; }).join('') +
        [75, 135].map(function (y) { return '<circle cx="380" cy="' + y + '" r="13" fill="#ffe8dc" stroke="#ef6c24" stroke-width="2"/>'; }).join('') +
        '<text x="60" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#2b59e8">입력층</text>' +
        '<text x="225" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#7a4dff">은닉층 (여러 개 = 딥러닝)</text>' +
        '<text x="380" y="205" text-anchor="middle" font-size="12" font-weight="700" fill="#ef6c24">출력층</text></svg>' +
        '<p class="small muted">은닉층이 <b>깊게(deep)</b> 쌓일수록 더 복잡한 특징을 배울 수 있어요. 그래서 “딥러닝”!</p>',
      widget: {
        type: 'steps', flow: true, intro: '잎 사진 한 장이 신경망을 지나며 어떻게 “병명”이 되는지 따라가 보세요.',
        steps: [
          { icon: '🖼️', title: '입력층', body: '잎 사진의 픽셀 값(숫자)들이 들어와요.' },
          { icon: '📐', title: '은닉층 1', body: '선, 모서리, 색의 경계 같은 <b>단순한 특징</b>을 찾아요.' },
          { icon: '🔶', title: '은닉층 2', body: '특징을 조합해 <b>반점, 잎맥, 구멍</b> 같은 모양을 알아봐요.' },
          { icon: '🏷️', title: '출력층', body: '“탄저병 87% · 건강 9% · 기타 4%”처럼 <b>각 답의 확률</b>을 내놓아요.' }
        ]
      }
    },
    {
      kicker: 'LEARNING', title: '학습의 3단계: 순전파 → 손실 → 역전파', min: 6,
      html:
        '<p class="lead">AI의 학습은 <span class="hl">다트 던지기 연습</span>과 같아요. 던지고, 얼마나 빗나갔는지 재고, 자세를 고치는 걸 수천 번 반복하죠.</p>' +
        '<div class="cards c3">' +
        '<div class="card accent"><span class="ic">🎯</span><h4>① 순전파</h4><p>입력을 넣어 앞으로 계산 → <b>예측값</b></p></div>' +
        '<div class="card accent"><span class="ic">📏</span><h4>② 손실</h4><p>예측과 정답의 <b>차이(오차)</b> 측정</p></div>' +
        '<div class="card accent"><span class="ic">🔧</span><h4>③ 역전파</h4><p>오차를 뒤로 보내며 <b>가중치 수정</b></p></div></div>',
      widget: {
        type: 'steps', flow: true, loop: true, arrow: '↻',
        steps: [
          { icon: '🎯', title: '순전파', body: '사과 사진을 넣었더니 AI가 “사과일 확률 30%”라고 예측했어요.' },
          { icon: '📏', title: '손실 계산', body: '정답은 사과(100%)! 차이가 크니 손실(오차)이 커요.' },
          { icon: '🔧', title: '역전파', body: '“어떤 가중치 때문에 틀렸지?”를 거꾸로 따라가며, 손실이 줄어드는 방향으로 가중치를 <b>조금씩</b> 고쳐요. (얼마나 크게 고칠지 = <b>학습률</b>)' },
          { icon: '🔁', title: '반복', body: '이 과정을 수천~수백만 번 반복하면 예측이 점점 정답에 가까워져요. 이것이 <b>학습(training)</b>!' }
        ]
      }
    },
    {
      kicker: 'HANDS-ON', title: '인공 뉴런을 직접 학습시켜 보기', min: 14,
      html: '<p class="small" style="margin:0">빨갛고(x₁) 둥근(x₂) 과일이면 “사과”라고 답하도록 뉴런을 가르쳐 봅시다. <b>🧩 짝 도전</b>: 정답을 “사과 아님(0)”으로 바꾸면 가중치는 어떻게 변할까? 예상한 뒤 [10번 학습]으로 확인!</p>',
      layout: 'stack',
      widget: { type: 'neuron' }
    },
    {
      kicker: 'CHECK', title: '개념 확인', min: 5,
      html:
        '<table class="simple"><tr><th>용어</th><th>한 줄 뜻</th></tr>' +
        '<tr><td><b>가중치</b></td><td>입력의 중요도. 학습으로 계속 바뀌는 값</td></tr>' +
        '<tr><td><b>순전파</b></td><td>입력 → 출력 방향으로 계산해 예측하기</td></tr>' +
        '<tr><td><b>손실</b></td><td>예측과 정답의 차이 (작을수록 좋음)</td></tr>' +
        '<tr><td><b>역전파</b></td><td>손실을 줄이도록 가중치를 거꾸로 고치기</td></tr>' +
        '<tr><td><b>학습률</b></td><td>한 번에 가중치를 얼마나 크게 고칠지</td></tr></table>',
      widget: [
        {
          type: 'quiz',
          q: '역전파(backpropagation) 단계에서 하는 일은?',
          options: ['새로운 학습 데이터를 인터넷에서 모은다', '손실이 줄어드는 방향으로 가중치를 조금씩 고친다', '입력값을 0과 1로 바꾼다', '정답 이름표를 새로 붙인다'],
          answer: 1,
          explain: '역전파는 오차를 거꾸로 전달하며 <b>가중치를 수정</b>하는 단계예요.',
          hint: '“틀린 만큼 고친다”를 떠올려 보세요.'
        }
      ]
    }
  ],
  summary: [
    '인공 뉴런 = <b>입력 × 가중치 + 편향 → 활성화 함수</b>',
    '뉴런을 층층이 쌓은 것이 신경망, 깊게 쌓으면 <b>딥러닝</b>',
    '학습 = <b>순전파 → 손실 → 역전파</b>를 수없이 반복해 가중치를 고치는 일'
  ],
  exit: '다트 던지기 말고, 순전파·손실·역전파를 설명할 나만의 비유는?'
},

/* ===================== 5회차 ===================== */
{
  n: 5, part: 'Ⅱ', title: '과적합·과소적합, 트랜스포머·LLM',
  subtitle: '“외운 AI”와 “이해한 AI”의 차이, 그리고 ChatGPT의 원리',
  tags: ['🧠 원리', '🧪 시뮬레이션'],
  hook: '기출문제만 달달 외운 학생은 새 시험에서도 100점을 받을까?',
  goals: [
    '과적합·과소적합의 의미를 그래프로 설명할 수 있다.',
    '트랜스포머의 어텐션이 문맥을 파악하는 방식을 이해한다.',
    'LLM이 토큰 단위로 “다음 단어”를 예측해 글을 만든다는 것을 안다.'
  ],
  slides: [
    {
      kicker: 'CONCEPT', title: '시험공부로 보는 과적합과 과소적합', min: 5,
      html: '<p class="lead">AI의 목표는 학습한 데이터가 아니라 <span class="hl">처음 보는 새 데이터</span>에서도 잘 맞히는 거예요.</p>',
      layout: 'stack',
      widget: {
        type: 'reveal', cols: 3,
        items: [
          { icon: '😴', front: '과소적합 (Underfitting)<br><span class="muted small">공부를 너무 적게 함</span>', back: '기본 문제도 못 풀어요. 모델이 <b>너무 단순</b>하거나 학습이 부족해 데이터의 패턴조차 못 잡은 상태예요.<br>📉 학습 점수 낮음 · 시험 점수 낮음' },
          { icon: '😎', front: '적정 (Good fit)<br><span class="muted small">원리를 이해함</span>', back: '처음 보는 문제도 잘 풀어요. 데이터 속 <b>진짜 규칙</b>을 배운 상태예요.<br>📈 학습 점수 높음 · 시험 점수 높음' },
          { icon: '🤯', front: '과적합 (Overfitting)<br><span class="muted small">기출 답만 외움</span>', back: '연습 문제는 100점인데 새 문제는 못 풀어요. 데이터의 <b>잡음까지 외워</b> 버린 상태예요.<br>📈 학습 점수 매우 높음 · 📉 시험 점수 낮음' }
        ]
      }
    },
    {
      kicker: 'HANDS-ON', title: '그래프로 직접 확인하기', min: 8,
      html: '<p class="small" style="margin:0">파란 점(학습 데이터)에 세 가지 모델을 맞춰 보세요. 그다음 <b>🧪 새 데이터</b>를 켜서 처음 보는 분홍 마름모(◆)에서도 잘 맞는지 비교해요.</p>',
      layout: 'stack',
      widget: { type: 'fit' }
    },
    {
      kicker: 'TIP', title: '과적합을 막는 방법', min: 4,
      html: '<p class="lead">AI 개발자들은 “외우기”를 막기 위해 이런 방법을 써요.</p><div class="callout">핵심은 <b>학습에 쓰지 않은 데이터로 따로 시험</b>을 보는 거예요. 학습 점수만 보면 속을 수 있어요!</div>',
      widget: {
        type: 'reveal', cols: 2,
        items: [
          { icon: '➕', front: '데이터 늘리기', back: '더 많고 다양한 데이터를 주면 잡음보다 <b>진짜 패턴</b>을 배워요. (사진 뒤집기·밝기 바꾸기로 늘리기도 해요)' },
          { icon: '✂️', front: '데이터 나누기', back: '학습용 / 검증용 / 시험용으로 나눠, <b>안 본 데이터</b>로 실력을 확인해요.' },
          { icon: '⏹️', front: '조기 종료', back: '검증 점수가 떨어지기 시작하면 <b>학습을 멈춰요</b>. 너무 오래 공부하면 외우기 시작하거든요.' },
          { icon: '🎲', front: '드롭아웃', back: '학습 중 일부 뉴런을 <b>무작위로 쉬게</b> 해서, 특정 뉴런에만 의존하지 않게 해요.' }
        ]
      }
    },
    {
      kicker: 'TRANSFORMER', title: '트랜스포머: 문맥을 보는 눈, 어텐션', min: 6,
      html:
        '<p class="lead">“배”는 과일일까, 탈것일까, 몸일까? 사람은 <b>주변 단어</b>를 보고 바로 알아채죠.</p>' +
        '<p>2017년 발표된 <b>트랜스포머</b>는 <span class="hl">어텐션(Attention, 주의 집중)</span>으로 문장의 모든 단어가 서로를 얼마나 참고해야 하는지 계산해요.</p>' +
        '<div class="callout">ChatGPT의 <b>T</b>가 바로 <b>Transformer</b>! (GPT = Generative Pre-trained Transformer)</div>',
      widget: {
        type: 'attention',
        items: [
          { words: ['나는', '시장에서', '배를', '사서', '먹었다'], focus: 2, att: [0.05, 0.3, 0, 0.15, 0.85], meaning: '🍐 과일 배' },
          { words: ['우리는', '항구에서', '배를', '타고', '떠났다'], focus: 2, att: [0.05, 0.6, 0, 0.85, 0.2], meaning: '⛵ 타는 배' },
          { words: ['점심을', '급하게', '먹었더니', '배가', '아프다'], focus: 3, att: [0.25, 0.1, 0.4, 0, 0.85], meaning: '🫃 몸의 배' }
        ]
      }
    },
    {
      kicker: 'LLM', title: 'LLM은 글을 “토큰”으로 읽어요', min: 5,
      html:
        '<p class="lead"><b>LLM(대규모 언어 모델)</b>은 인터넷의 방대한 글을 학습한 거대한 트랜스포머예요.</p>' +
        '<ul><li>LLM은 글자를 그대로 읽지 않고 <b>토큰</b>(단어 조각)으로 잘라 <b>숫자 번호</b>로 바꿔 읽어요.</li>' +
        '<li>AI 서비스의 사용량·요금, “한 번에 읽을 수 있는 양(컨텍스트)”도 <b>토큰 수</b>로 계산해요.</li>' +
        '<li>보통 한국어는 영어보다 같은 내용에 토큰이 더 많이 들어요.</li></ul>',
      widget: { type: 'tokens', text: '인공지능은 농업을 바꾸고 있습니다. AI is changing farming!' }
    },
    {
      kicker: 'LLM', title: 'LLM의 비밀: 다음 단어 맞히기', min: 7,
      html:
        '<p class="lead">LLM의 기본 원리는 <span class="hl">“다음에 올 토큰 맞히기”</span>예요. 이것을 한 토큰씩 반복해서 긴 글을 만들어요.</p>' +
        '<div class="callout warn"><b>그래서 생기는 “환각(Hallucination)”</b><br>LLM은 <b>사실</b>이 아니라 <b>그럴듯한 다음 단어</b>를 고르기 때문에, 자신 있게 틀린 내용을 말할 수 있어요.</div>' +
        '<p class="small muted">막대를 직접 눌러 단어를 골라도 되고, 🎲 버튼으로 확률에 맡겨도 돼요. 여러 번 해 보면 매번 다른 문장이 나와요!</p>',
      widget: {
        type: 'nextword', start: '오늘 아침에 농장에 가서',
        tree: {
          choices: [
            { w: '토마토를', p: 0.42, next: { choices: [{ w: '수확했다.', p: 0.6 }, { w: '심었다.', p: 0.25 }, { w: '먹었다.', p: 0.15 }] } },
            { w: '물을', p: 0.33, next: { choices: [{ w: '주었다.', p: 0.7 }, { w: '마셨다.', p: 0.2 }, { w: '뿌렸다.', p: 0.1 }] } },
            { w: '소에게', p: 0.17, next: { choices: [{ w: '먹이를', p: 0.8, next: { choices: [{ w: '주었다.', p: 0.9 }, { w: '빼앗겼다.', p: 0.1 }] } }, { w: '인사했다.', p: 0.2 }] } },
            { w: '우주선을', p: 0.08, next: { choices: [{ w: '발견했다.', p: 0.7 }, { w: '탔다.', p: 0.3 }] } }
          ]
        }
      }
    }
  ],
  summary: [
    '<b>과소적합</b> = 덜 배움, <b>과적합</b> = 외워 버림 → 새 데이터로 꼭 시험!',
    '<b>트랜스포머</b>는 어텐션으로 단어 사이의 관계(문맥)를 파악한다',
    '<b>LLM</b>은 토큰 단위로 “다음 단어”를 확률적으로 예측해 글을 만든다 (→ 환각 주의)'
  ],
  exit: '내가 AI의 “환각”을 직접 겪었던(또는 겪을 수 있는) 상황은?'
},

/* ===================== 6회차 ===================== */
{
  n: 6, part: 'Ⅱ', title: 'AI 에이전트·발전 단계',
  subtitle: '말만 하는 AI에서 일을 하는 AI로 (동영상 대체 수업)',
  tags: ['🎬 영상', '🤖 에이전트'],
  hook: '“다음 주 출장 준비해 줘” — 챗봇과 에이전트는 어떻게 다르게 반응할까?',
  goals: [
    '챗봇과 AI 에이전트의 차이를 설명할 수 있다.',
    '에이전트의 작동 루프(목표·계획·행동·관찰)를 이해한다.',
    'AI 발전 단계 속에서 지금 우리가 어디쯤 있는지 말할 수 있다.'
  ],
  slides: [
    {
      kicker: 'VIDEO', title: '오늘의 영상: AI 에이전트와 발전 단계', min: 20, minText: '약 20분 (영상)',
      html:
        '<p class="lead">오늘은 영상으로 수업해요. 보면서 아래 <b>미션</b>을 메모하세요.</p>' +
        '<div class="cards" style="grid-template-columns:1fr">' +
        '<div class="card"><h4>🔍 미션 1</h4><p>영상에서 말하는 <b>AI 에이전트</b>란 무엇인가요? (한 문장)</p></div>' +
        '<div class="card"><h4>🪜 미션 2</h4><p>AI는 어떤 <b>단계</b>를 거쳐 발전하고 있나요?</p></div>' +
        '<div class="card"><h4>💭 미션 3</h4><p>에이전트에게 <b>맡기고 싶은 일</b>과 <b>맡기기 싫은 일</b>은?</p></div></div>',
      layout: 'split-r',
      widget: { type: 'video', url: 'https://youtu.be/oQ4_7ZX9oWs', title: 'AI 에이전트·발전 단계', file: 'part2.js' }
    },
    {
      kicker: 'CONCEPT', title: '챗봇 vs AI 에이전트', min: 5,
      html:
        '<div class="vs">' +
        '<div><h4>💬 챗봇</h4><ul><li>질문하면 <b>답변</b>해요</li><li>실제 행동은 사람이 해요</li><li>예: “출장 준비물 알려 줘” → 목록 답변</li></ul></div>' +
        '<div style="background:var(--pc-soft)"><h4>🤖 AI 에이전트</h4><ul><li>목표를 주면 <b>스스로 계획</b>해요</li><li><b>도구</b>(검색·메일·캘린더)를 써서 실행해요</li><li>예: 일정 확인 → 숙소 비교 → 캘린더 등록 → 보고</li></ul></div></div>' +
        '<div class="callout">한 줄 요약: 챗봇은 <b>“말하는 AI”</b>, 에이전트는 <b>“일하는 AI”</b></div>',
      widget: {
        type: 'quiz',
        q: '다음 중 <b>AI 에이전트</b>에 가장 가까운 것은?',
        options: ['글을 붙여 넣으면 맞춤법을 고친 문장을 다시 보여 주는 AI', '“비 예보를 보고 관수 일정을 바꿔 줘”라고 하면 날씨를 조회하고 일정을 직접 수정하는 AI', '사진을 보고 고양이인지 알려 주고 확률까지 표시하는 AI', '사람이 정한 시각마다 알람을 울리고 기록을 남기는 프로그램'],
        answer: 1,
        explain: '목표를 받아 <b>스스로 계획하고, 도구를 써서 실제로 실행</b>하는 것이 에이전트의 특징이에요.',
        hint: '“답변”에서 끝나지 않고 “행동”까지 하는 것을 찾아보세요.'
      }
    },
    {
      kicker: 'HOW IT WORKS', title: '에이전트의 작동 루프', min: 6,
      html:
        '<p class="lead">에이전트는 목표를 이룰 때까지 <span class="hl">생각 → 행동 → 관찰</span>을 반복해요.</p>' +
        '<div class="panel"><h3>🌧️ 예시 목표</h3><p style="margin:0">“이번 주 비 예보를 확인해서 토마토 하우스 관수 일정을 조정해 줘.”</p></div>' +
        '<p class="small muted">오른쪽 단계를 차례로 눌러, 에이전트가 이 목표를 어떻게 처리하는지 따라가 보세요.</p>',
      widget: {
        type: 'steps', loop: true,
        steps: [
          { icon: '🎯', title: '목표 이해', body: '“비 오는 날은 관수를 줄여야 한다”는 목표와 조건을 파악해요.' },
          { icon: '🧠', title: '계획(생각)', body: '① 날씨 조회 → ② 관수 일정 확인 → ③ 비 오는 날 일정 수정 → ④ 결과 보고, 순서를 정해요.' },
          { icon: '🛠️', title: '행동(도구 사용)', body: '날씨 API로 예보를 조회하고, 스마트팜 시스템의 관수 일정을 불러와요.' },
          { icon: '👀', title: '관찰', body: '“수·목 비 80%” 결과를 확인하고 계획대로 되고 있는지 점검해요. 필요하면 다시 계획!' },
          { icon: '✅', title: '완료·보고', body: '“수·목 관수를 취소하고 금요일 오전으로 옮겼습니다.”라고 사람에게 보고해요.' }
        ]
      }
    },
    {
      kicker: 'LEVELS', title: 'AI는 어떤 단계로 발전해 왔을까?', min: 5,
      html: '',
      layout: 'stack',
      widget: {
        type: 'timeline', tap: '단계 누르기', intro: '단계를 눌러 각 시기의 AI가 무엇을 할 수 있었는지 확인하세요. 지금 우리는 어디쯤일까요?',
        items: [
          { year: 'Lv.1', title: '규칙 기반 AI', icon: '📏', body: '사람이 만든 규칙대로만 움직여요. 예: 초기 체스 프로그램, 전문가 시스템.' },
          { year: 'Lv.2', title: '머신러닝·판단 AI', icon: '🔎', body: '데이터로 배워 분류·예측해요. 예: 스팸 필터, 얼굴 인식, 병해충 진단.' },
          { year: 'Lv.3', title: '생성형 AI·챗봇', icon: '💬', body: '글·그림·영상을 만들어 내고 대화해요. 예: ChatGPT, Claude, Gemini.' },
          { year: 'Lv.4', title: 'AI 에이전트', icon: '🤖', body: '목표를 받아 스스로 계획하고 도구를 써서 실행해요. 지금 빠르게 발전 중인 단계예요.' },
          { year: 'Lv.5', title: '범용 인공지능(AGI)', icon: '🌌', body: '사람처럼 거의 모든 지적 작업을 해내는 AI. 언제 가능할지, 가능하기는 한지 전문가마다 의견이 크게 달라요.' }
        ]
      }
    },
    {
      kicker: 'DISCUSSION', title: '에이전트 시대, 우리가 알아야 할 것', min: 6,
      html:
        '<div class="big-q">AI 에이전트에게 내 메일·일정·통장 권한을 모두 줘도 될까?</div>' +
        '<ul><li>에이전트는 <b>실제 행동</b>을 하기 때문에 실수의 영향도 커요.</li><li>그래서 <b>최소 권한</b>, <b>중요한 일은 사람이 최종 확인</b>이 원칙이에요.</li></ul>',
      widget: {
        type: 'ox',
        items: [
          { q: '에이전트가 한 일은 사람이 확인하지 않아도 된다.', a: 'X', e: '에이전트도 틀릴 수 있어요. 특히 돈·메일 발송·삭제 같은 일은 꼭 사람이 확인해야 해요.' },
          { q: '에이전트에게는 일에 필요한 만큼만 권한을 주는 것이 좋다.', a: 'O', e: '“최소 권한 원칙” — 사고가 나도 피해를 줄일 수 있어요.' },
          { q: '챗봇과 에이전트의 가장 큰 차이는 “도구를 써서 실제로 행동하는가”이다.', a: 'O', e: '에이전트는 검색·파일·메일 같은 도구를 직접 사용해요.' }
        ]
      }
    }
  ],
  summary: [
    '챗봇은 <b>답변</b>, 에이전트는 목표를 위해 <b>계획하고 도구로 실행</b>한다',
    '에이전트는 <b>목표 → 계획 → 행동 → 관찰</b>을 반복한다',
    '권한은 <b>최소한</b>으로, 중요한 결정은 <b>사람이 최종 확인</b>'
  ],
  exit: '내 일상에서 AI 에이전트에게 맡기고 싶은 일 한 가지와 그 이유는?'
}
);
