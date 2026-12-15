# 1cando Portfolio

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API로 저장소 목록을 불러와 Projects 섹션에 동적으로 렌더링하며, **"이벤트 → 상태 변경 → 화면 업데이트"** 흐름을 직접 구현하는 것을 목표로 했습니다.

- **배포 URL**: https://1cando.github.io/Basic1-1/
- **저장소**: https://github.com/1cando/Basic1-1

## 목차

1. [스크린샷](#스크린샷)
2. [사용 기술](#사용-기술)
3. [폴더 구조](#폴더-구조)
4. [최종 결과물](#1-최종-결과물)
5. [과제 목표: 개념 정리](#2-과제-목표-개념-정리)
6. [기능 요구 사항 구현 내역](#3-기능-요구-사항-구현-내역)
7. [보너스 과제](#4-보너스-과제)
8. [설정값](#설정값)
9. [로컬 실행](#로컬-실행)
10. [배포](#배포-github-pages)

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](docs/screenshots/desktop.png) | ![모바일 화면](docs/screenshots/mobile.png) | ![다크 모드 화면](docs/screenshots/dark.png) |

## 사용 기술

- **HTML5**: 시맨틱 마크업 (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3**: CSS 변수, Flexbox, Grid, 미디어 쿼리, transition / animation
- **JavaScript (ES6+)**: 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map` / `filter` / `forEach`, `fetch` + `async/await`, Intersection Observer
- **외부 API**: GitHub REST API, Formspree (폼 전송, 선택)
- **허용된 외부 리소스**: Google Fonts (Noto Sans KR)
- **배포**: GitHub Pages
- **개발 환경**: VS Code + Live Server

React, Vue, jQuery, Bootstrap, Tailwind CSS 등 외부 라이브러리는 사용하지 않았습니다.

## 폴더 구조

```
.
├── index.html        # 메인 페이지 (모든 섹션)
├── css/
│   └── style.css     # 스타일 (모바일 퍼스트, 768px / 1024px 브레이크포인트)
├── js/
│   └── main.js       # 모든 인터랙션 로직 (defer 로드)
├── images/           # 프로필 이미지, 파비콘
└── docs/screenshots/ # README용 스크린샷
```

`js/main.js`는 기능별로 `init...` 함수를 하나씩 두고, 파일 맨 끝에서 차례로 호출합니다.

| 함수 | 담당 기능 |
| --- | --- |
| `initTheme` | 다크 모드 토글, localStorage 저장, 시스템 테마 감지 |
| `initNavigation` | 햄버거 메뉴, 부드러운 스크롤 |
| `initScrollEffects` | 네비게이션 배경 변경, 스크롤 탑 버튼 |
| `initRevealAnimation` | 스크롤 애니메이션 |
| `initTyping` | Hero 타이핑 효과 |
| `initProjects` | GitHub API 연동, 상태별 UI, 언어 필터 |
| `initContactForm` | 폼 유효성 검사, Formspree 전송 |
| `initFooterYear` | Footer 연도 표시 |

---

## 1. 최종 결과물

### 반응형 웹사이트
- 모바일 / 태블릿(768px 이상) / 데스크톱(1024px 이상)에서 레이아웃이 바뀝니다.
- Hero, About, Skills, Projects, Contact, Footer 섹션으로 구성했습니다.

| 섹션 | 모바일 | 태블릿 · 데스크톱 |
| --- | --- | --- |
| Header / Nav | 햄버거 버튼, 드롭다운 메뉴 | 가로 메뉴 |
| Hero | 제목 2.25rem | 3rem → 3.75rem |
| About | 사진 위, 소개글 아래 (세로) | 사진 왼쪽, 소개글 오른쪽 (가로) |
| Skills | 카드 2열 | 카드 3열 |
| Projects | 카드 1열 | 화면 폭에 맞춰 2~3열 |
| Contact | 전송 버튼이 폭 전체 | 버튼 가운데 정렬 |
| Footer | 세로로 쌓임 | 양쪽 끝에 가로 배치 |

### 인터랙티브 UI
- 다크 모드 토글, 햄버거 메뉴, 부드러운 스크롤, 스크롤 애니메이션, 스크롤 탑 버튼, 네비게이션 배경 변경
- 폼 유효성 검사 (필수값, 이메일 형식, 메시지 길이)

### 외부 API 연동
- GitHub API에서 `1cando`의 저장소 목록을 가져와 Projects 섹션에 카드로 렌더링합니다.
- 로딩 / 성공 / 에러 / 빈 상태를 각각 다른 UI로 보여줍니다.

### 상태 유지
- 다크 모드 설정을 localStorage에 저장해서 새로고침한 뒤에도 유지됩니다.

### 배포
- GitHub Pages: https://1cando.github.io/Basic1-1/

---

## 2. 과제 목표: 개념 정리

### 시맨틱 태그를 사용한 이유와 구조 설계 기준
- **이유**: `div`만 쓰면 브라우저, 검색 엔진, 스크린 리더가 각 영역의 역할을 알 수 없습니다. 시맨틱 태그는 태그 이름 자체로 "머리말", "메뉴", "본문", "독립된 글" 같은 의미를 전달해서 접근성과 검색 노출, 코드 가독성이 좋아집니다.
- **설계 기준**
  - 모든 페이지에 공통으로 보이는 상단 영역 → `<header>`, 그 안의 메뉴 → `<nav>`
  - 페이지의 핵심 내용 → `<main>` 하나
  - 제목을 가진 큰 주제 단위(Hero, About, Skills, Projects, Contact) → 각각 `<section>`
  - 따로 떼어내도 의미가 통하는 콘텐츠(프로젝트 카드 하나) → `<article>`
  - 저작권, 소셜 링크 → `<footer>`
- 제목은 페이지 제목 `h1` 하나, 섹션 제목 `h2`, 카드 제목 `h3` 순서로 계층을 지켰습니다.

### Flexbox와 Grid의 차이와 선택 기준
| | Flexbox | Grid |
| --- | --- | --- |
| 방향 | **1차원**: 가로 또는 세로 한 줄 | **2차원**: 가로와 세로를 동시에 |
| 기준 | 내용물 크기에 맞춰 배치 | 미리 정한 칸(행/열)에 배치 |
| 적합한 경우 | 한 줄로 늘어선 요소 정렬 | 카드 목록처럼 격자 모양 배치 |

- **Flexbox 사용**: 네비게이션(로고 왼쪽, 메뉴 오른쪽), Hero 버튼 묶음, About(세로↔가로 전환), Footer
- **Grid 사용**: Projects 카드(`repeat(auto-fit, minmax(260px, 1fr))`), Skills 카드(2열 → 3열)

### querySelector → addEventListener 흐름
```js
const toggleBtn = $('#theme-toggle');          // 1. 요소 선택 ($는 document.querySelector의 줄임)
toggleBtn.addEventListener('click', () => {    // 2. 이벤트 연결
  setTheme(state.theme === 'dark' ? 'light' : 'dark');  // 3. 상태 변경 → 렌더링
});
```
1. `querySelector`(`#id`, `.class` 같은 CSS 선택자)로 요소를 찾아 변수에 담습니다.
2. `addEventListener('이벤트', 함수)`로 "이 일이 생기면 이 함수를 실행해라"를 등록합니다.
3. 이벤트가 발생하면 상태를 바꾸고 화면을 다시 그립니다.

### 화살표 함수, 구조분해 할당, 배열 메서드
- **화살표 함수**: `function`보다 짧게 함수를 만들고, 한 줄이면 `return` 없이 값을 돌려줄 수 있어서 배열 메서드에 함수를 넘길 때 편합니다.
  ```js
  data.filter(({ fork }) => !fork)
  ```
- **구조분해 할당**: 객체에서 필요한 속성만 꺼내 변수로 만듭니다.
  ```js
  const { scrollY } = window;           // window.scrollY
  const { name, value } = event.target; // 입력칸의 name, value
  ```
- **배열 메서드**
  - `map`: GitHub 저장소 배열 → 카드 HTML 배열로 **변환**
  - `filter`: 포크한 저장소 제외, 선택한 언어의 저장소만 **골라내기**
  - `forEach`: 요소 목록을 **하나씩 돌며** 이벤트 연결, 검증 실행

### fetch + async/await와 상태별 UI
- `fetch`로 요청하고, `await`로 응답이 올 때까지 기다립니다. 기다리는 동안에도 페이지의 다른 기능은 정상 동작합니다(비동기).
- `try/catch`로 실패를 잡아 에러 상태로 바꿉니다.
- 상태마다 다른 화면을 보여줍니다: `loading`(스피너) → `success`(카드) / `empty`(안내 문구) / `error`(안내 문구 + 다시 시도 버튼)
- **타임아웃**: `fetch`에는 기본 제한 시간이 없어서, 서버가 응답하지 않으면 로딩 화면이 계속 남을 수 있습니다. 그래서 `AbortSignal.timeout(10000)`으로 **10초** 안에 응답이 없으면 요청을 취소하고, `TimeoutError`를 `catch`에서 받아 에러 상태로 바꿉니다.
  ```js
  const response = await fetch(API_URL, {
    signal: AbortSignal.timeout(CONFIG.REQUEST_TIMEOUT), // 10초 후 자동 취소
  });
  ```
- **실패 분기**: 실패 원인에 따라 다른 메시지를 보여주고, 모든 경우에 **[다시 시도]** 버튼으로 다시 요청할 수 있습니다.
  | 실패 원인 | 감지 방법 | 화면 메시지 |
  | --- | --- | --- |
  | 요청 한도 초과 (403 / 429) | `response.ok`가 `false` → `throw` | "GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요." |
  | 그 밖의 서버 오류 (404, 500 등) | `response.ok`가 `false` → `throw` | "서버 응답 오류 (상태 코드)" |
  | 응답 지연 (10초 초과) | `error.name === 'TimeoutError'` | "응답이 너무 늦습니다. 잠시 후 다시 시도해주세요." |
  | 네트워크 끊김 | `error instanceof TypeError` | "네트워크 연결을 확인해주세요." |

  `fetch`는 404나 500 응답을 받아도 에러를 던지지 않고 정상 응답으로 돌려주기 때문에, `response.ok`를 직접 확인해서 `throw`로 `catch`에 넘깁니다.

### 이벤트 → 상태 변경 → DOM 업데이트
각 기능은 `state` 객체와 `render()` 함수를 가집니다. 이벤트가 생기면 **state만 바꾸고**, 화면은 **render()가 state를 보고** 그립니다. React의 `useState` + 렌더링 흐름과 같은 구조입니다.

---

## 3. 기능 요구 사항 구현 내역

### 프로젝트 기본 구성
- [x] `index.html`, `css/`, `js/`, `images/`로 역할 분리
- [x] 외부 스타일시트 `css/style.css`, 스크립트 `js/main.js` 연결
- [x] VS Code + Live Server 개발 환경

### HTML 구조 (시맨틱 마크업)
- [x] `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 사용
- [x] Hero(인사말, CTA 버튼 2개), About(소개글, 프로필 이미지), Skills(기술 카드 6개), Projects(GitHub API 카드), Contact(문의 폼), Footer(저작권, 소셜 링크)
- [x] 네비게이션에 각 섹션으로 이동하는 앵커 링크 (`#about`, `#skills`, `#projects`, `#contact`)
- [x] 모든 이미지에 의미 있는 `alt`
- [x] 폼 `<label for="...">`와 입력칸 `id` 매칭

### CSS 스타일링 (레이아웃 & 반응형)
- [x] `:root`에 색상, 폰트, 간격 변수 정의
- [x] `[data-theme="dark"]`에 다크 모드 변수 별도 정의
- [x] 네비게이션: Flexbox (`justify-content: space-between`)
- [x] Projects 카드: Grid (`repeat(auto-fit, minmax(260px, 1fr))`)
- [x] 모바일 퍼스트: 기본 스타일은 모바일, `@media (min-width: 768px)`, `@media (min-width: 1024px)`로 확장
  - **성능상 이유**: 모바일 기기는 기본 스타일만 적용하고 `min-width` 미디어 쿼리 안의 규칙은 건너뛰므로, 데스크톱 스타일을 다시 덮어쓰는 규칙을 처리할 필요가 없어 성능이 낮은 기기에서 스타일 계산 부담이 줄어듭니다.
  - 넓은 화면에서만 필요한 레이아웃(가로 메뉴, 3열 그리드, 큰 이미지 크기)은 화면이 커질 때만 더해지므로, 데스크톱 퍼스트처럼 큰 화면 스타일을 만든 뒤 모바일에서 되돌리는 코드가 없어 CSS도 더 간결합니다.
- [x] 768px 미만에서 메뉴 숨김 + 햄버거 버튼 표시
- [x] 버튼, 카드에 hover 효과 + `transition`
- [x] 카드에 `box-shadow`

### JavaScript 기초 (DOM & 이벤트)
- [x] `<script src="js/main.js" defer>`로 연결
- [x] `var` 없이 `const`, `let`만 사용
- [x] HTML에 `onclick` 없이 `addEventListener`만 사용
- [x] `querySelector`, `querySelectorAll`로 요소 선택
- [x] `textContent`(아이콘, 에러 문구, 타이핑), `innerHTML`(프로젝트 카드, 상태 UI)로 내용 변경
- [x] `classList.add` / `classList.remove`(스크롤 애니메이션, 스크롤 탑 버튼), `classList.toggle`(메뉴, 헤더, 입력칸, 폼 결과 메시지)
- [x] `click`, `submit`, `scroll`, `input` 이벤트 처리
- [x] `event.preventDefault()`: 앵커 링크 클릭, 폼 제출
- [x] 인라인 스타일(`style="..."`) 사용 안 함

### 인터랙션 구현
| 기능 | 동작 | 구현 |
| --- | --- | --- |
| 햄버거 메뉴 | 클릭하면 메뉴 열림, 다시 클릭하면 닫힘. 메뉴 항목 클릭 시에도 닫힘 | `initNavigation`, `classList.toggle('active')` |
| 부드러운 스크롤 | 메뉴 클릭 시 해당 섹션으로 부드럽게 이동 | `preventDefault()` + `scrollIntoView({ behavior: 'smooth' })` |
| 스크롤 탑 버튼 | **300px** 이상 스크롤하면 나타나고, 클릭 시 맨 위로 이동 | `initScrollEffects`, `window.scrollTo({ top: 0 })` |
| 네비게이션 스타일 변경 | **60px** 이상 스크롤하면 배경색과 그림자 생김 | `initScrollEffects`, `.header.scrolled` |
| 다크 모드 | 토글 버튼으로 전환, localStorage에 저장되어 새로고침 후에도 유지 | `initTheme`, `[data-theme="dark"]` |
| 스크롤 애니메이션 | 요소가 **20%(threshold 0.2)** 보이면 아래에서 올라오며 나타남 (한 번만) | `initRevealAnimation`, Intersection Observer |

### 폼 UX
- [x] Contact 섹션에 이름, 이메일, 메시지 입력 폼
- [x] 필수값 검증: 빈 칸이면 제출 불가
- [x] 이메일 형식 검증: 정규표현식 (`you@example.com` 형태)
- [x] 메시지 10자 이상 검증
- [x] 각 입력칸 바로 아래에 에러 메시지 표시, 입력할 때마다 실시간 검증
- [x] 에러가 있으면 테두리 빨간색, 통과하면 초록색
- [x] 제출 시 `event.preventDefault()`, 첫 번째 잘못된 칸으로 포커스 이동
- [x] 통과하면 성공 메시지 표시 후 폼 초기화

### ES6+ 문법 & 배열 메서드
- [x] 화살표 함수: 모든 `init...` 함수, 이벤트 핸들러, 배열 메서드 콜백
- [x] 템플릿 리터럴: 프로젝트 카드, 상태 UI, 필터 버튼 HTML 생성
- [x] 구조분해 할당: 저장소 객체(`{ name, html_url, ... }`), `{ scrollY } = window`, `{ name, value } = event.target`, `{ isIntersecting, target }`
- [x] `map`: GitHub 데이터 → 카드 HTML, 저장소 → 언어 목록
- [x] `filter`: 포크 제외, 언어별 필터
- [x] `forEach`: 앵커 링크 이벤트 연결, 감시 대상 등록, 폼 필드 검증

### 비동기 처리 & API 연동
- [x] `fetch` + `async/await`로 `https://api.github.com/users/1cando/repos` 호출 (최근 수정 순, 최대 100개)
- [x] 상태별 UI
  | 상태 | 화면 |
  | --- | --- |
  | 로딩 | 스피너 + "프로젝트를 불러오는 중..." |
  | 성공 | 카드 목록 (이름, 설명, 언어, 스타, 포크 수, 수정일) |
  | 에러 | "프로젝트를 불러올 수 없습니다." + 원인 + **[다시 시도]** 버튼 |
  | 빈 상태 | "표시할 프로젝트가 없습니다." |
- [x] `try/catch`로 에러 처리
- [x] **403 / 429 응답(레이트 리밋)** 시 "GitHub API 요청 한도를 초과했습니다" 에러 UI 표시
- [x] **10초 타임아웃**: 응답이 없으면 요청을 취소하고 에러 UI 표시 (`AbortSignal.timeout`)
- [x] 네트워크 오류 시 "네트워크 연결을 확인해주세요" 표시
- [x] 포크한 저장소는 제외
- [x] 저장소 설명을 `innerHTML`에 넣기 전 HTML 이스케이프 처리 (XSS 방지)

### 상태 관리 패턴 ("이벤트 → 상태 변경 → 화면 업데이트")
| # | 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- | --- |
| 1 | 다크 모드 버튼 `click` | `state.theme` (`'light'` ↔ `'dark'`) + localStorage 저장 | `<html data-theme>`, 아이콘(🌙/☀️) 변경 → 전체 색상 변경 |
| 2 | 페이지 로드 / 다시 시도 `click` | `state.status`: `loading` → `success` / `empty` / `error` | Projects 영역을 상태에 맞는 UI로 다시 렌더링 |
| 3 | 폼 `input` / `submit` | `state.values`, `state.errors`, `state.touched`, `state.sendStatus` | 에러 메시지 표시/숨김, 테두리 색, 전송 버튼, 결과 메시지 |
| 4 | 필터 버튼 `click` | `state.filter` | 활성 버튼 표시, 카드 목록 변경 |
| 5 | 햄버거 `click` / `scroll` | `isMenuOpen`, `isScrolled`, `showScrollTop` | 메뉴, 헤더, 스크롤 탑 버튼 클래스 토글 |

### 배포
- [x] GitHub Pages 배포: https://1cando.github.io/Basic1-1/
- [x] README에 프로젝트 설명, 사용 기술, 배포 URL, 스크린샷 포함

---

## 4. 보너스 과제

### 프로젝트 필터링 ✅
- 불러온 저장소들의 언어 목록으로 필터 버튼(`All`, `JavaScript`, ...)을 자동 생성합니다.
- 버튼 클릭 → `state.filter` 변경 → `array.filter()`로 해당 언어 저장소만 렌더링합니다.
- 필터 버튼은 나중에 만들어지는 요소라 부모 요소에 이벤트를 거는 **이벤트 위임**으로 처리했습니다.

### 타이핑 효과 ✅
- Hero 부제목에 문구 3개가 한 글자씩 입력되고 지워지기를 반복합니다.
- `setTimeout`으로 글자 수(`charIndex`)를 늘리거나 줄이며 `textContent`를 갱신합니다.

### 폼 실제 전송 (Formspree) ✅
- 검증을 통과하면 Formspree로 `POST` 요청을 보내 실제 이메일을 받습니다.
- 전송 상태(`sendStatus`)에 따라 화면이 바뀝니다: `sending`(버튼 비활성화, "전송 중...") → `success`(성공 메시지, 폼 초기화) / `error`(실패 메시지, 입력값 유지)
- 전송 중 중복 제출을 막고, 10초 타임아웃을 적용했습니다.
- **설정 방법**
  1. https://formspree.io 에 가입하고 새 폼을 만듭니다.
  2. 폼 주소 `https://formspree.io/f/xxxxxxx`에서 `xxxxxxx`를 복사합니다.
  3. `js/main.js`의 `CONFIG.FORMSPREE_ID`에 붙여 넣습니다.
- `FORMSPREE_ID`가 비어 있으면 실제로 전송하지 않고 "데모 모드" 성공 메시지만 보여줍니다.

### 시스템 다크 모드 감지 ✅
- 사용자가 토글 버튼으로 직접 고른 적이 없으면 `prefers-color-scheme`(OS 설정)을 따릅니다.
- 사이트를 연 상태에서 OS 설정이 바뀌어도 즉시 따라갑니다. 이때는 localStorage에 저장하지 않습니다.
- 우선순위: **토글 버튼으로 고른 값 > OS 설정 > 라이트 모드**

---

## 설정값

과제에서 "자유 변경 가능하나 README에 명시"하도록 한 값들입니다. `js/main.js` 상단 `CONFIG`에서 바꿀 수 있습니다.

| 항목 | 값 | 설정 이름 |
| --- | --- | --- |
| 네비게이션 배경 변경 기준 | 스크롤 **60px** | `NAV_SCROLL_THRESHOLD` |
| 스크롤 탑 버튼 표시 기준 | 스크롤 **300px** | `SCROLL_TOP_THRESHOLD` |
| 스크롤 애니메이션 threshold | **0.2** (요소의 20%가 보일 때) | `REVEAL_THRESHOLD` |
| 외부 요청 타임아웃 | **10초** | `REQUEST_TIMEOUT` |
| GitHub 사용자 | `1cando` | `GITHUB_USERNAME` |
| Formspree 폼 ID | (비어 있으면 데모 모드) | `FORMSPREE_ID` |

반응형 브레이크포인트는 `css/style.css`의 미디어 쿼리에 있습니다: **768px**(태블릿), **1024px**(데스크톱)

## 로컬 실행

VS Code의 **Live Server** 확장으로 `index.html`을 열거나, 아래 명령을 사용합니다.

```bash
python3 -m http.server 5500
# http://localhost:5500 접속
```

> GitHub API는 인증 없이 **시간당 60회**로 제한됩니다. 짧은 시간에 새로고침을 반복하면 403 응답과 함께 에러 UI가 표시되며, 한 시간 정도 지나면 다시 동작합니다.

## 배포 (GitHub Pages)

1. `main` 브랜치에 push
2. 저장소 **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)`로 지정
3. 잠시 후 https://1cando.github.io/Basic1-1/ 에서 확인
