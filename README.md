# 인공지능의 이해와 활용 — 수업 페이지

27회차 AI 수업용 (2027-1학기 응용해석학 · 화·목 75분, 회차당 활동 약 60~70분) 인터랙티브 슬라이드 사이트입니다. 서버나 빌드 없이 **정적 파일만으로** 동작하므로 GitHub Pages에 그대로 올리면 됩니다.

## 파일 구성

```
index.html            전체 회차 대시보드 (첫 화면)
lesson.html           수업 페이지 (lesson.html?n=1 ~ 27)
assets/style.css      디자인 (PC·태블릿·모바일 대응)
assets/app.js         슬라이드 엔진 + 실습 위젯
assets/scene3d.js     3D 장면 (6-6 신경망, 7-6 경사 하강법, 14-5 합성곱, 16-3 영상 = 사진 묶음, 22-4 스마트팜 온실, 22-7 저수지) — 외부 라이브러리 없이 WebGL2
assets/data/
  course.js           강의 제목, 파트 설명
  part1.js            Ⅰ 개요   1~5회차
  part2.js            Ⅱ 모델   6~11회차
  part3.js            Ⅲ 적용   12~19회차
  part4.js            Ⅳ 응용   20~27회차
```

## 수업할 때

| 기능 | 방법 |
|---|---|
| 수업 모드 (한 장씩 크게) | 상단 **▶ 수업 모드** 또는 `P` 키 · 넘기기 `←` `→` · 전체화면 `F` · 나가기 `Esc` |
| 클릭 안내 번호 켜기/끄기 | 상단 **👆 클릭 안내** 또는 `G` 키 |
| 특정 슬라이드 바로 열기 | `lesson.html?n=4#s5` (4회차 5번째 장) |
| 수업 모드로 바로 열기 | `lesson.html?n=4&mode=present` |
| 휴대폰·태블릿 | 수업 모드에서 화면을 좌우로 밀어서 넘기기 |

### 타임리 페이지에 캡처할 때
- PC 화면(가로 860px 이상)에서는 모든 슬라이드가 **16:9 비율**로 고정되어, 캡처하면 같은 크기로 들어갑니다.
- **클릭 안내 ON** 상태로 캡처하면 학생이 누를 곳에 분홍 번호(1, 2, 3…)가 찍히고, 슬라이드 아래 **👉 따라 해보기** 줄에 순서가 적혀 있습니다.
- 수업 모드에서 마우스를 2.5초 움직이지 않으면 아래 조작 막대가 사라지므로 깨끗하게 캡처할 수 있습니다.

## 내용 고치기

- 수업 시간·강의실·학기 날짜(공휴일·중간고사 제외)는 `assets/data/course.js`의 `info`, `schedule`에서 고칩니다.
- 각 회차의 글·퀴즈·카드는 `assets/data/partX.js`에 있습니다. 작은따옴표(`'`) 안의 글자만 바꾸면 됩니다.
- 영상: 2~25회차에 한 편씩 있습니다(첫 시간과 발표하는 26·27회차는 없음). 2~5회차는 `part1.js`, 6~11회차는 `part2.js`, 12~19회차는 `part3.js`, 20~25회차는 `part4.js`의 `type: 'video', url: '...'` 부분의 유튜브 주소를 바꾸면 됩니다.
  - 긴 영상의 일부만 보여 줄 때는 주소 옆의 `start: 252, end: 537`처럼 시작과 끝을 **초**로 적습니다(4분 12초 = 252). 영상을 통째로 보여 주려면 두 값을 지웁니다.
- 발표자 이름: `part4.js`의 `type: 'picker', names: [...]`.
- **파일을 고친 뒤 다시 올릴 때**는 `index.html`, `lesson.html`의 `?v=1`을 `?v=2`처럼 숫자를 올려 주세요. 학생 브라우저에 예전 파일이 남아 있는 것을 막아 줍니다.

## GitHub Pages로 배포하기

1. github.com에 로그인 → 오른쪽 위 **+ → New repository**
2. 저장소 이름 입력(예: `ai-class`) → **Public** 선택 → **Create repository**
3. **uploading an existing file** 링크(또는 Add file → Upload files) 클릭
4. 이 폴더 안의 `index.html`, `lesson.html`, `README.md`, `.nojekyll`, `assets` 폴더를 통째로 끌어다 놓기 → **Commit changes**
5. 저장소 **Settings → Pages** → Source: **Deploy from a branch** → Branch: **main**, 폴더 **/(root)** → **Save**
6. 1~2분 뒤 `https://아이디.github.io/ai-class/` 로 접속

> 폴더째 끌어다 놓아야 `assets/data/...` 구조가 유지됩니다. 업로드 후 저장소 화면에 `assets` 폴더가 보이는지 확인하세요.

## 로컬에서 미리 보기

`index.html`을 더블클릭해도 열립니다. 일부 브라우저에서 동영상이 안 나오면 아래처럼 간단한 서버로 열어 보세요.

```powershell
npx serve .
```
