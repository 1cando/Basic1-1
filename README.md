# 1cando Portfolio

> 외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**로 만든 반응형 포트폴리오 웹사이트

GitHub API로 저장소 목록을 불러와 화면에 그리고, 주요 기능을 **"이벤트 → 상태 변경 → 화면 업데이트"** 흐름으로 구현했습니다.

| 🌐 배포 사이트 | 📦 저장소 |
| --- | --- |
| https://1cando.github.io/Basic1-1/ | https://github.com/1cando/Basic1-1 |

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](docs/screenshots/desktop.png) | ![모바일 화면](docs/screenshots/mobile.png) | ![다크 모드 화면](docs/screenshots/dark.png) |

## 목차

1. [한눈에 보기](#1-한눈에-보기)
2. [프로젝트 구조](#2-프로젝트-구조)
3. [HTML: 시맨틱 마크업](#3-html-시맨틱-마크업)
4. [CSS: 변수, 레이아웃, 반응형](#4-css-변수-레이아웃-반응형)
5. [JavaScript 기초](#5-javascript-기초)
6. [인터랙션](#6-인터랙션)
7. [폼 유효성 검사](#7-폼-유효성-검사)
8. [GitHub API 연동](#8-github-api-연동)
9. [상태 관리 패턴](#9-상태-관리-패턴)
10. [보너스 과제](#10-보너스-과제)
11. [요구 사항 체크리스트](#11-요구-사항-체크리스트)
12. [실행과 배포](#12-실행과-배포)

---

## 1. 한눈에 보기

### 사용 기술

| 분류 | 내용 |
| --- | --- |
| HTML5 | 시맨틱 마크업 (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| CSS3 | CSS 변수, Flexbox, Grid, 미디어 쿼리, transition / animation |
| JavaScript (ES6+) | 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map` / `filter` / `forEach`, `fetch` + `async/await`, Intersection Observer |
| 외부 API | GitHub REST API, Formspree (폼 전송) |
| 외부 리소스 | Google Fonts (Noto Sans KR) |
| 배포 · 개발 환경 | GitHub Pages, VS Code + Live Server |

React, Vue, jQuery, Bootstrap, Tailwind CSS 등 외부 라이브러리는 사용하지 않았습니다.

### 주요 기능

| 기능 | 설명 |
| --- | --- |
| 반응형 레이아웃 | 모바일 퍼스트, 768px(태블릿) / 1024px(데스크톱) |
| 다크 모드 | 토글 버튼, localStorage 저장, 시스템 설정 감지 |
| 내비게이션 | 햄버거 메뉴, 부드러운 스크롤, 스크롤 시 배경 변경 |
| 스크롤 효과 | 섹션 등장 애니메이션, 맨 위로 버튼 |
| Projects | GitHub 저장소 카드, 로딩 / 성공 / 에러 / 빈 상태 UI, 언어 필터 |
| Contact | 실시간 유효성 검사, Formspree 전송 |
| Hero | 타이핑 효과 |

### 설정값

과제에서 "README에 명시"하도록 한 값입니다. `js/main.js` 맨 위 `CONFIG`에서 바꿀 수 있습니다.

| 항목 | 값 | 설정 이름 |
| --- | --- | --- |
| 내비게이션 배경 변경 | 스크롤 **60px** 이상 | `NAV_SCROLL_THRESHOLD` |
| 맨 위로 버튼 표시 | 스크롤 **300px** 이상 | `SCROLL_TOP_THRESHOLD` |
| 스크롤 애니메이션 | threshold **0.2** (요소의 20%가 보일 때) | `REVEAL_THRESHOLD` |
| 외부 요청 타임아웃 | **10초** | `REQUEST_TIMEOUT` |
| GitHub 사용자 | `1cando` | `GITHUB_USERNAME` |
| Formspree 폼 ID | 비어 있으면 데모 모드 | `FORMSPREE_ID` |
| 반응형 브레이크포인트 | **768px**, **1024px** | `css/style.css` 미디어 쿼리 |

---

## 2. 프로젝트 구조

```
.
├── index.html          # 구조와 내용
├── css/style.css       # 모양과 배치
├── js/main.js          # 동작
├── images/             # 프로필 이미지, 파비콘
└── docs/screenshots/   # README용 스크린샷
```

### HTML, CSS, JavaScript를 분리한 이유

HTML에는 `<style>` 태그, `style="..."` 인라인 스타일, `onclick` 같은 인라인 이벤트가 **하나도 없습니다.** 세 언어를 각자의 파일로 나눴습니다.

| 파일 | 역할 | 담당하는 것 |
| --- | --- | --- |
| `index.html` | **구조와 내용** (뼈대) | 어떤 섹션이 있고 무슨 글과 이미지가 어떤 순서로 들어가는지 |
| `css/style.css` | **모양과 배치** (인테리어) | 색상, 글꼴, 간격, Flexbox / Grid, 반응형, 다크 모드, hover 효과 |
| `js/main.js` | **동작** (전기 · 설비) | 이벤트를 받아 상태를 바꾸고 화면을 갱신 |

**분리해서 얻은 점**

1. **역할 분리**: 내용은 HTML, 디자인은 CSS, 기능은 JS만 보면 됩니다. 버튼 색을 바꿀 때 JS를 건드릴 필요가 없습니다.
2. **유지보수**: 문제가 생겼을 때 어느 파일을 봐야 할지 바로 알 수 있습니다.
3. **재사용**: 페이지가 늘어나도 `<link>`, `<script>` 한 줄로 같은 파일을 연결합니다.
4. **브라우저 캐시**: 한 번 받은 CSS, JS 파일은 저장해 두고 다시 받지 않아 더 빨리 열립니다.
5. **협업**: HTML, CSS, JS를 나눠 맡아도 서로의 코드와 덜 충돌합니다.
6. **과제 제약 준수**: 인라인 스타일과 `onclick` 금지 조건을 지켰습니다.

**연결 방법** (`index.html`의 `<head>`)

```html
<link rel="stylesheet" href="css/style.css" />
<script src="js/main.js" defer></script>
```

- **상대 경로**라서 로컬과 GitHub Pages에서 똑같이 동작합니다.
- **`defer`**: HTML을 끝까지 읽은 뒤 JS를 실행합니다. `<head>`에 넣어도 `querySelector`가 요소를 못 찾는 문제가 없고, JS를 받는 동안 HTML 읽기가 멈추지 않습니다.

**세 파일이 함께 동작하는 방식**: JS는 클래스나 속성만 바꾸고, 실제 모양은 CSS가 정합니다.

```
[HTML] <ul class="nav__menu" id="nav-menu">            → 메뉴가 있다
[JS]   menu.classList.toggle('active', isMenuOpen);    → 클릭하면 active를 붙였다 뗀다
[CSS]  .nav__menu.active { max-height: 320px; }        → active면 메뉴를 펼친다
```

### JavaScript 구조

`js/main.js`는 기능마다 `init...` 함수를 하나씩 두고, 파일 맨 끝에서 차례로 호출합니다.

| 함수 | 담당 기능 |
| --- | --- |
| `initTheme` | 다크 모드, localStorage 저장, 시스템 테마 감지 |
| `initNavigation` | 햄버거 메뉴, 부드러운 스크롤 |
| `initScrollEffects` | 내비게이션 배경 변경, 맨 위로 버튼 |
| `initRevealAnimation` | 스크롤 애니메이션 |
| `initTyping` | Hero 타이핑 효과 |
| `initProjects` | GitHub API 연동, 상태별 UI, 언어 필터 |
| `initContactForm` | 폼 유효성 검사, Formspree 전송 |
| `initFooterYear` | Footer 연도 표시 |

---

## 3. HTML: 시맨틱 마크업

### 왜 시맨틱 태그를 썼나

`div`만 쓰면 브라우저, 검색 엔진, 스크린 리더가 각 영역의 역할을 알 수 없습니다. 시맨틱 태그는 **태그 이름 자체로 의미**("머리말", "메뉴", "본문")를 전달해서 **접근성, 검색 노출, 코드 가독성**이 좋아집니다.

### 태그 선택 기준

> "이 영역이 **무슨 역할**을 하는가?"를 먼저 묻고, 그 역할을 이름으로 가진 태그를 썼습니다. 맞는 태그가 없을 때만 `div`를 썼습니다.

| 태그 | 선택 기준 | 사용한 곳 |
| --- | --- | --- |
| `<header>` | 페이지의 머리말 | 상단 고정 헤더 |
| `<nav>` | **주요** 이동 링크 묶음 | 섹션 이동 메뉴 |
| `<main>` | 페이지의 핵심 내용, **하나만** | Hero ~ Contact |
| `<section>` | **제목을 가진** 주제 단위 | Hero, About, Skills, Projects, Contact |
| `<article>` | 떼어 내도 **혼자 의미가 통하는** 콘텐츠 | 프로젝트 카드 |
| `<footer>` | 페이지의 꼬리말 | 저작권, 소셜 링크 |
| `<ul>` / `<li>` | 항목 목록 | 메뉴, 기술 목록, 소셜 링크 |
| `<button>` | 페이지 안에서 **동작**을 일으킴 | 다크 모드, 햄버거, 맨 위로, 필터, 전송 |
| `<a>` | 다른 **위치로 이동** | 메뉴 링크, CTA 버튼, 저장소 링크 |
| `<form>` / `<label>` | 입력 영역과 입력칸의 이름표 (`for` ↔ `id`) | 문의 폼 |
| `<div>` | 의미 없이 **배치만을 위한** 묶음 | `.container`, 버튼 묶음 등 |

- **모양이 아니라 역할로 골랐습니다.** "View Projects"는 버튼 모양이지만 **이동**하므로 `<a>`, 🌙는 아이콘이지만 **동작**하므로 `<button>`입니다.
- Footer의 소셜 링크는 주요 메뉴가 아니어서 `<nav>`를 쓰지 않았습니다.
- 제목은 `h1`(페이지 제목, 1개) → `h2`(섹션 제목) → `h3`(카드 제목) 순서를 지켰고, 각 `section`은 `aria-labelledby`로 제목과 연결했습니다.

<details>
<summary><b>사용 증거: <code>index.html</code> 실제 구조 보기</b></summary>

```html
<body>
  <header class="header" id="header">                      <!-- 19줄 -->
    <nav class="nav container" aria-label="주요 메뉴">       <!-- 20줄 -->
      <a href="#hero" class="nav__logo">1cando.</a>
      <ul class="nav__menu" id="nav-menu">
        <li><a href="#about">About</a></li> ...
      </ul>
      <button id="theme-toggle">🌙</button>
    </nav>
  </header>

  <main>                                                    <!-- 44줄 -->
    <section id="hero" aria-labelledby="hero-title">        <!-- 46줄 -->
      <h1 id="hero-title">I am 1cando.</h1>
    </section>
    <section id="about" aria-labelledby="about-title">      <!-- 63줄 -->
      <h2 id="about-title">About Me</h2>
    </section>
    <section id="skills" ...> <ul class="skills"> ... </ul> </section>   <!-- 90줄 -->
    <section id="projects" ...>                             <!-- 105줄 -->
      <!-- JS가 저장소마다 <article class="project-card"> 생성 -->
    </section>
    <section id="contact" ...>                              <!-- 118줄 -->
      <form id="contact-form">
        <label for="name">이름</label> <input id="name" ...>
      </form>
    </section>
  </main>

  <footer class="footer"> ... </footer>                     <!-- 153줄 -->
</body>
```

</details>

---

## 4. CSS: 변수, 레이아웃, 반응형

### CSS 변수 (`:root`)

`:root`에 색상, 폰트, 간격 등 **27개 변수**를 정의하고, 스타일 곳곳에서 `var(--이름)`으로 **161번** 사용합니다.

| 종류 | 개수 | 예시 |
| --- | --- | --- |
| 색상 | 11 | `--color-bg`, `--color-text`, `--color-primary`, `--color-error` |
| 그림자 | 2 | `--shadow-card`, `--shadow-card-hover` |
| 폰트 | 6 | `--font-base`, `--fs-base`, `--fs-hero` |
| 간격 | 5 | `--space-xs` ~ `--space-xl` |
| 기타 | 3 | `--radius`, `--header-height`, `--transition` |

```css
:root {
  --color-primary: #4f46e5;
  --font-base: "Noto Sans KR", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --space-md: 1rem;
}

.btn--primary {
  background-color: var(--color-primary);   /* 값 대신 변수 이름으로 사용 */
}
```

**변수로 관리한 이점**

| 이점 | 이 프로젝트에서 |
| --- | --- |
| **다크 모드를 변수 재정의만으로 구현** | `[data-theme="dark"]`에서 색상 · 그림자 변수 **13개만** 다시 정의. 버튼, 카드 등 개별 스타일은 그대로인데 전체 색이 바뀜 |
| **한 곳만 고치면 전체 반영** | 대표 색 `--color-primary`는 **18곳**에서 사용. `:root` 한 줄만 고치면 됨 |
| **반응형도 변수로 처리** | 미디어 쿼리에서 `--fs-hero` 같은 글자 크기 변수만 바꾸면 쓰는 곳 전체가 커짐 |
| **디자인 일관성** | 간격이 `--space-sm`, `--space-md` 같은 정해진 단계로만 쓰여 `13px`, `15px` 같은 제각각 값이 없음 |
| **읽기 쉬움** | `#4f46e5`보다 `var(--color-primary)`가 "대표 색"이라는 뜻을 바로 알려줌 |

```css
[data-theme="dark"] {          /* 다크 모드: 변수 값만 바꿈 */
  --color-bg: #0f1220;
  --color-text: #e6e8f0;
  --color-primary: #818cf8;
}
```

### Flexbox와 Grid

| | Flexbox | Grid |
| --- | --- | --- |
| 방향 | **1차원** (가로 또는 세로 한 줄) | **2차원** (가로와 세로 동시에) |
| 배치 기준 | 내용물 크기에 맞춰 흐름 | 미리 정한 행 / 열 칸에 맞춤 |
| 언제 쓰나 | 요소가 **한 줄로 흐르며** 정렬될 때 | 요소들의 **행과 열을 맞춰야** 할 때 |

**선택 기준**: "요소가 한 줄로 흐르면 Flexbox, 칸을 맞춘 격자면 Grid"

#### Flexbox를 적용한 곳과 이유

| 적용한 곳 | 방식 | 선택한 이유 |
| --- | --- | --- |
| 내비게이션 `.nav` | `justify-content: space-between` | 로고, 메뉴, 버튼이 **가로 한 줄**. 로고는 왼쪽, 메뉴는 오른쪽으로 양 끝 정렬이 한 줄로 끝남 |
| 메뉴 `.nav__menu` | 모바일 `column` → 768px~ `row` | `flex-direction` 값 하나만 바꾸면 세로 드롭다운 ↔ 가로 메뉴로 전환 |
| Hero `.hero`, `.hero__inner` | `align-items: center`, `column` | 인사말, 제목, 버튼을 화면 **가운데**에 세로로 쌓기 |
| Hero 버튼 `.hero__cta` | `flex-wrap: wrap` | 화면이 좁으면 버튼이 **자연스럽게 다음 줄로** 넘어감 |
| About `.about` | 모바일 `column` → 768px~ `row` | 사진과 소개글을 세로 → 가로로 방향만 바꿈 |
| 카드 내부 `.project-card` | `column` + 설명에 `flex: 1` | 설명 길이가 달라도 설명이 남는 공간을 채워서, **스타 · 날짜 줄이 카드 바닥에 맞춰** 정렬됨 |
| 태그 묶음 `.about__facts`, `.filters`, `.project-card__meta` | `flex-wrap: wrap` | 개수가 달라지는 항목을 한 줄로 늘어놓고, 넘치면 줄바꿈 |
| Footer `.footer__inner` | 모바일 `column` → 768px~ `row` + `space-between` | 저작권과 링크를 세로 → 양 끝 가로 배치로 전환 |

#### Grid를 적용한 곳과 이유

| 적용한 곳 | 방식 | 선택한 이유 |
| --- | --- | --- |
| Projects 카드 `.projects-grid` | `repeat(auto-fit, minmax(260px, 1fr))` | 카드가 **행과 열을 맞춰** 같은 너비로 정렬되어야 함. 카드 최소 260px을 지키며 화면 폭에 맞춰 열 수를 브라우저가 **자동으로** 정하므로 미디어 쿼리 없이 1열 → 2열 → 3열 반응형 |
| Skills 카드 `.skills` | 모바일 `repeat(2, 1fr)` → 768px~ `repeat(3, 1fr)` | 카드 6개를 **같은 크기의 칸**에 넣어 2×3, 3×2 격자로 정렬. 열 수만 바꾸면 됨 |

> Flexbox로 카드 목록을 만들면 마지막 줄 카드가 늘어나거나 너비가 제각각이 되기 쉽습니다. Grid는 모든 칸의 너비가 같아서 카드 목록에 알맞습니다.

### 반응형: 모바일 퍼스트

모바일 퍼스트: 기본 스타일은 모바일, `@media (min-width: 768px)`, `@media (min-width: 1024px)`로 확장했습니다.

**왜 모바일 퍼스트로 반응형을 설계했나**

- **성능상 이유**: 모바일 기기는 기본 스타일만 적용하고 `min-width` 미디어 쿼리 안의 규칙은 건너뛰므로, 데스크톱 스타일을 다시 덮어쓰는 규칙을 처리할 필요가 없어 성능이 낮은 기기에서 스타일 계산 부담이 줄어듭니다.
- **간결함**: 넓은 화면에만 필요한 레이아웃은 화면이 커질 때 더하기만 하면 됩니다. 데스크톱 퍼스트처럼 만든 뒤 모바일에서 되돌리는 코드가 없습니다.
- **핵심 콘텐츠 우선**: 가장 좁은 화면에서 먼저 설계하면 꼭 필요한 내용과 기능부터 배치하게 됩니다. 화면이 넓어지면 여백과 다단 배치를 더하는 **점진적 향상** 방식이라, 작은 화면에서 빠지는 기능이 없습니다.
- **사용 환경**: 포트폴리오 링크는 메신저나 SNS로 공유되어 **휴대폰에서 처음 열리는** 경우가 많아, 모바일 화면을 기본으로 삼았습니다.

```css
/* 데스크톱 퍼스트: 모바일이 데스크톱 규칙을 받은 뒤 다시 덮어씀 */
.nav__menu { flex-direction: row; }
@media (max-width: 767px) { .nav__menu { flex-direction: column; max-height: 0; } }

/* 모바일 퍼스트 (이 프로젝트): 모바일은 기본 규칙만, 큰 화면에서만 더함 */
.nav__menu { flex-direction: column; max-height: 0; }
@media (min-width: 768px) { .nav__menu { flex-direction: row; max-height: none; } }
```

| 섹션 | 모바일 (기본) | 태블릿 · 데스크톱 (768px~) |
| --- | --- | --- |
| 내비게이션 | 햄버거 버튼 + 드롭다운 | 가로 메뉴 |
| Hero 제목 | 2.25rem | 3rem → 3.75rem (1024px~) |
| About | 사진 위, 소개글 아래 | 사진 왼쪽, 소개글 오른쪽 |
| Skills | 2열 | 3열 |
| Projects | 1열 | 화면 폭에 맞춰 2~3열 |
| Footer | 세로로 쌓임 | 양쪽 끝에 가로 배치 |

---

## 5. JavaScript 기초

### 요소 선택 → 이벤트 연결 → 상태 변경

```js
const toggleBtn = $('#theme-toggle');                     // 1. 요소 선택 ($ = document.querySelector)
toggleBtn.addEventListener('click', () => {               // 2. 이벤트 연결
  setTheme(state.theme === 'dark' ? 'light' : 'dark');    // 3. 상태 변경 → 화면 갱신
});
```

### onclick 대신 addEventListener

HTML에 `onclick`을 하나도 쓰지 않고, 모든 이벤트(11곳)를 JS 파일에서 `addEventListener`로 연결했습니다.

```html
<button onclick="toggleTheme()">🌙</button>                <!-- ❌ HTML 안에 JS -->
```
```js
toggleBtn.addEventListener('click', () => { ... });       // ✅ JS 파일에서 연결
```

| 비교 | `onclick` | `addEventListener` |
| --- | --- | --- |
| 코드 위치 | HTML에 JS가 섞임 | JS 파일에만 있음 (역할 분리) |
| 여러 동작 등록 | ❌ 새로 넣으면 **이전 것을 덮어씀** | ✅ 모두 실행 |
| 해제 | 전부 지워짐 | `removeEventListener`로 원하는 것만 |
| 옵션 | 없음 | `{ passive, once, capture }` |
| 부를 수 있는 함수 | 전역 함수만 | 함수 안의 변수, 클로저도 사용 |
| 보안 정책(CSP) | 막힐 수 있음 | 영향 없음 |

```js
button.onclick = () => console.log('A');
button.onclick = () => console.log('B');                    // 클릭 → 'B'만 (A가 지워짐)

button.addEventListener('click', () => console.log('A'));
button.addEventListener('click', () => console.log('B'));   // 클릭 → 'A', 'B' 모두
```

**이 프로젝트에서 꼭 필요했던 이유**

- **함수 범위**: 함수와 `state`가 `init...` 함수 **안에** 있어서 HTML의 `onclick`으로는 부를 수 없습니다.
- **옵션**: 스크롤 이벤트에 `{ passive: true }`를 줘서 스크롤을 부드럽게 처리합니다.
- **같은 함수를 여러 이벤트에**: 폼은 `input`과 `compositionend`(한글 조합 완료)에 같은 함수를 연결합니다.
- **이벤트 위임**: 나중에 생기는 [다시 시도], 필터 버튼은 부모 요소에 이벤트를 걸어 처리합니다.

### ES6+ 문법과 배열 메서드

| 문법 | 왜 쓰나 | 예시 |
| --- | --- | --- |
| 화살표 함수 | 짧게 쓰고, 한 줄이면 `return` 생략 | `data.filter(({ fork }) => !fork)` |
| 구조분해 할당 | 객체에서 필요한 값만 꺼냄 | `const { scrollY } = window;` |
| 템플릿 리터럴 | 문자열에 값을 끼워 HTML 생성 | `` `<h3>${name}</h3>` `` |
| `map` | 배열을 다른 모양으로 **변환** | 저장소 배열 → 카드 HTML |
| `filter` | 조건에 맞는 것만 **골라냄** | 포크 제외, 언어별 필터 |
| `forEach` | 하나씩 **돌며** 실행 | 링크마다 이벤트 연결, 필드마다 검증 |

---

## 6. 인터랙션

| 기능 | 동작 | 구현 |
| --- | --- | --- |
| 햄버거 메뉴 | 클릭하면 열리고 다시 클릭하면 닫힘. 메뉴 항목을 눌러도 닫힘 | `initNavigation`, `classList.toggle('active')` |
| 부드러운 스크롤 | 메뉴 클릭 시 해당 섹션으로 부드럽게 이동 | `preventDefault()` + `scrollIntoView({ behavior: 'smooth' })` |
| 내비게이션 배경 | **60px** 이상 스크롤하면 배경과 그림자 생김 | `initScrollEffects`, `.header.scrolled` |
| 맨 위로 버튼 | **300px** 이상 스크롤하면 나타나고, 클릭하면 맨 위로 | `initScrollEffects`, `window.scrollTo({ top: 0 })` |
| 다크 모드 | 토글로 전환, localStorage에 저장되어 새로고침 후에도 유지 | `initTheme`, `[data-theme="dark"]` |
| 스크롤 애니메이션 | 요소가 **20%** 보이면 아래에서 올라오며 나타남 (한 번만) | `initRevealAnimation`, Intersection Observer |

---

## 7. 폼 유효성 검사

### 검사 규칙

| 입력칸 | 규칙 | 에러 메시지 예 |
| --- | --- | --- |
| 이름 | 필수, 완성된 한글 또는 영문, 2~20자 | "자음이나 모음만 따로 입력할 수 없습니다. (예: 홍길동)" |
| 이메일 | 필수, `you@example.com` 형식 (정규표현식) | "올바른 이메일 형식이 아닙니다. (예: you@example.com)" |
| 메시지 | 필수, 10자 이상 | "메시지는 10자 이상 입력해주세요. (현재 3자)" |

- 에러는 **각 입력칸 바로 아래**에 표시되고, 테두리가 빨간색(에러) / 초록색(통과)으로 바뀝니다.
- 제출 시 `event.preventDefault()`로 새로고침을 막고, 첫 번째 잘못된 칸으로 커서를 옮깁니다.
- 모두 통과하면 성공 메시지를 보여주고 폼을 비웁니다.
- 한글 조합 중(`ㅎ → 호 → 홍`)에는 검사를 미루고 조합이 끝나면(`compositionend`) 검사해서, 입력 도중 에러가 깜빡이지 않습니다.

### 즉각적인 피드백: 필수값 누락, 이메일 형식 오류

제출 버튼을 누르기 전에도 **입력하는 즉시** 에러 메시지와 테두리 색이 바뀝니다.

| 상황 | 피드백 시점 | 결과 |
| --- | --- | --- |
| 입력했다가 모두 지움 (필수값 누락) | 지우는 즉시 (`input`) | "이메일을 입력해주세요." + 빨간 테두리 |
| 한 번도 입력하지 않고 제출 (필수값 누락) | Send 클릭 즉시 (`submit`) | 빈 칸마다 에러 + 첫 빈 칸으로 커서 이동 |
| 이메일 형식 오류 (`abc`, `abc@test`) | 한 글자 칠 때마다 (`input`) | "올바른 이메일 형식이 아닙니다." + 빨간 테두리 |
| 올바르게 고침 (`abc@test.com`) | 고치는 즉시 | 에러 사라짐 + 초록 테두리 |

> 페이지를 처음 열었을 때 빈 칸마다 에러가 뜨지 않도록, `touched` 상태로 **사용자가 건드린 칸만** 에러를 보여줍니다.

<details>
<summary><b>코드 보기</b></summary>

```js
// 1. 입력할 때마다: 값 저장 → 검사 → 화면 갱신
form.addEventListener('input', (event) => {
  const { name, value } = event.target;
  state.values[name] = value;
  state.touched[name] = true;          // 사용자가 건드린 칸
  validate(name);                      // 에러 문구 저장 ('' 이면 통과)
  render();
});

// 2. 검사 규칙: 문제가 있으면 에러 문구, 없으면 ''
email: (value) => {
  if (!value.trim()) return '이메일을 입력해주세요.';                                         // 필수값 누락
  if (!EMAIL_REGEX.test(value.trim())) return '올바른 이메일 형식이 아닙니다. (예: you@example.com)'; // 형식 오류
  return '';
},

// 3. 화면 갱신: 건드린 칸에 에러가 있으면 메시지 + 빨간 테두리
const showError = state.touched[field] && state.errors[field];
errorEl.textContent = showError ? state.errors[field] : '';
input.classList.toggle('invalid', Boolean(showError));
input.classList.toggle('valid', state.touched[field] && !state.errors[field]);
```

</details>

---

## 8. GitHub API 연동

`https://api.github.com/users/1cando/repos`에서 저장소 목록을 받아 Projects 섹션에 카드로 그립니다. 코드는 `js/main.js`의 `initProjects`에 있습니다.

### 전체 흐름

```
페이지 로드
  → loading   스피너 표시
  → fetch로 요청 (최대 10초)
      ├ 저장소 1개 이상   → success   카드 목록
      ├ 저장소 0개        → empty     "표시할 프로젝트가 없습니다."
      └ 실패 / 타임아웃   → error     에러 문구 + [다시 시도]
[다시 시도] 클릭 → 처음부터 다시 요청
```

### 상태별 화면

| 상태 | 언제 | 화면 |
| --- | --- | --- |
| `loading` | 응답을 기다리는 동안 | 스피너 + "프로젝트를 불러오는 중..." |
| `success` | 저장소를 1개 이상 받음 | 카드 목록 (이름, 설명, 언어, 스타, 포크 수, 수정일) |
| `empty` | 받았지만 0개 | "표시할 프로젝트가 없습니다." |
| `error` | 요청 실패 | "프로젝트를 불러올 수 없습니다." + 원인 + **[다시 시도]** |

- `status`는 한 번에 하나의 값만 가지므로 **네 화면이 섞이지 않습니다.**
- **에러와 빈 상태는 다릅니다.** 에러는 데이터를 **받지 못한** 것, 빈 상태는 받았지만 **0개**인 것이라 에러에만 [다시 시도]가 있습니다.

### async/await와 try/catch로 성공과 실패 분기

`fetch`로 요청하고, `await`로 응답을 기다립니다. 기다리는 동안에도 다른 기능은 정상 동작합니다. `try/catch`로 실패를 잡아 에러 상태로 바꿉니다.

- **`async` / `await`**: 응답이 올 때까지 이 함수만 잠시 멈추고, 응답이 오면 다음 줄부터 이어서 실행합니다. 페이지 전체는 멈추지 않습니다.
- **`try` / `catch`**: `try` 안 어디서든 문제가 생기면 남은 코드를 건너뛰고 `catch`로 이동합니다. 그래서 성공 흐름은 `try`에, 실패 처리는 `catch`에 한 번만 쓰면 됩니다.
- **타임아웃**: `fetch`에는 기본 제한 시간이 없어서 서버가 응답하지 않으면 로딩이 계속될 수 있습니다. `AbortSignal.timeout(10000)`으로 **10초**가 지나면 요청을 취소하고 에러 상태로 바꿉니다.
- **`response.ok` 확인**: `fetch`는 404, 500 응답을 받아도 에러를 던지지 않으므로, `response.ok`를 직접 확인해 `throw`로 `catch`에 넘깁니다.

```js
const fetchRepos = async () => {
  setState({ status: 'loading' });                           // ⓪ 요청 전: 로딩

  try {
    const response = await fetch(API_URL, {
      signal: AbortSignal.timeout(CONFIG.REQUEST_TIMEOUT),   // 10초 넘으면 취소 → catch
    });

    if (!response.ok) {                                      // ❶ 서버가 실패 응답 (403, 404, 500 …)
      const isRateLimited = response.status === 403 || response.status === 429;
      throw new Error(isRateLimited
        ? 'GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요.'
        : `서버 응답 오류 (${response.status})`);          //    → throw로 catch에 넘김
    }

    const data = await response.json();
    const repos = data.filter(({ fork }) => !fork);

    setState({                                               // ❷ 성공
      status: repos.length > 0 ? 'success' : 'empty',        //    1개 이상이면 success, 0개면 empty
      repos,
    });
  } catch (error) {                                          // ❸ 모든 실패가 여기로 모임
    let errorMessage = error.message;                        //    ❶에서 throw한 메시지
    if (error.name === 'TimeoutError') {                     //    10초 초과
      errorMessage = '응답이 너무 늦습니다. 잠시 후 다시 시도해주세요.';
    } else if (error instanceof TypeError) {                 //    네트워크 끊김
      errorMessage = '네트워크 연결을 확인해주세요.';
    }
    setState({ status: 'error', errorMessage });
  }
};
```

| 실패 원인 | 어디서 걸리나 | 화면 메시지 |
| --- | --- | --- |
| 요청 한도 초과 (403 / 429) | ❶ `response.ok === false` → `throw` | "GitHub API 요청 한도를 초과했습니다. 잠시 후 다시 시도해주세요." |
| 그 밖의 서버 오류 (404, 500 등) | ❶ `response.ok === false` → `throw` | "서버 응답 오류 (상태 코드)" |
| 응답 지연 (10초 초과) | `fetch`가 `TimeoutError`를 던짐 → ❸ | "응답이 너무 늦습니다. 잠시 후 다시 시도해주세요." |
| 네트워크 끊김 | `fetch`가 `TypeError`를 던짐 → ❸ | "네트워크 연결을 확인해주세요." |

모든 실패는 `status: 'error'`가 되어 에러 화면과 **[다시 시도]** 버튼이 나옵니다. 버튼은 에러가 났을 때 나중에 생기는 요소라, 항상 있는 부모 요소에 이벤트를 거는 **이벤트 위임**으로 처리했습니다.

```js
container.addEventListener('click', (event) => {
  if (event.target.closest('#retry-btn')) fetchRepos();     // 처음부터 다시 요청
});
```

### GitHub 데이터를 카드 UI로 바꾸는 과정 (map / filter)

GitHub가 보내 준 JSON 데이터가 카드 화면이 되기까지 6단계를 거칩니다.

```
GitHub JSON ─① json()──▶ 저장소 객체 배열
            ─② filter──▶ 포크 제외
            ─③ map + filter + Set──▶ 언어 필터 버튼 목록
            ─④ filter──▶ 선택한 언어만
            ─⑤ map──▶ 카드 HTML 문자열 배열
            ─⑥ join + innerHTML──▶ 화면의 카드
```

**① JSON → 객체 배열**: 응답 본문을 JS 배열로 바꿉니다. 저장소 하나가 객체 하나입니다.

```js
const data = await response.json();
// [
//   { name: 'Basic1-1', description: '포트폴리오', language: 'JavaScript', fork: false, stargazers_count: 0, ... },
//   { name: 'someone-lib', description: null, language: 'Python', fork: true, ... },
// ]
```

**② `filter`: 포크한 저장소 제외**: 다른 사람 저장소를 복사한 포크는 내 프로젝트가 아니므로 뺍니다. `true`를 돌려준 항목만 남습니다.

```js
const repos = data.filter(({ fork }) => !fork);   // fork가 false인 것만 남김
```

**③ `map` + `filter` + `Set`: 언어 필터 버튼 만들기**: 저장소에서 언어만 뽑고, 언어가 없는 저장소(`null`)는 빼고, 중복을 없앱니다.

```js
const langs = state.repos.map(({ language }) => language)   // ['JavaScript', null, 'JavaScript', 'CSS']
                         .filter(Boolean);                   // ['JavaScript', 'JavaScript', 'CSS']
return ['All', ...new Set(langs)];                           // ['All', 'JavaScript', 'CSS']
```

**④ `filter`: 선택한 언어만 남기기**: 필터 버튼을 누르면 `state.filter`가 바뀌고, 그 언어의 저장소만 남깁니다.

```js
const visible = state.filter === 'All'
  ? state.repos
  : state.repos.filter(({ language }) => language === state.filter);
```

**⑤ `map`: 저장소 객체 → 카드 HTML**: 저장소 하나를 카드 HTML 문자열 하나로 바꿉니다. 구조분해 할당으로 필요한 값만 꺼내고, 템플릿 리터럴로 HTML에 끼워 넣습니다.

```js
const createCard = ({ name, html_url, description, language, stargazers_count }) => `
  <article class="project-card">
    <h3><a href="${escapeHTML(html_url)}">${escapeHTML(name)}</a></h3>
    <p>${escapeHTML(description ?? '설명이 없습니다.')}</p>
    ${language ? `<span>● ${escapeHTML(language)}</span>` : ''}
    <span>⭐ ${stargazers_count}</span>
  </article>`;

visible.map(createCard);   // ['<article>…Basic1-1…</article>', '<article>…</article>']
```

- `description ?? '설명이 없습니다.'`: 설명이 비어 있으면(`null`) 기본 문구를 씁니다.
- `escapeHTML(...)`: 설명에 `<script>` 같은 글자가 있어도 HTML로 실행되지 않게 막습니다(XSS 방지).

**⑥ `join` + `innerHTML`: 화면에 넣기**: 문자열 배열을 하나로 이어 붙여 Grid 상자 안에 넣으면, 브라우저가 실제 카드로 그립니다.

```js
container.innerHTML = `<div class="projects-grid">${visible.map(createCard).join('')}</div>`;
```

| 메서드 | 하는 일 | 결과의 길이 |
| --- | --- | --- |
| `filter` | 조건에 맞는 항목만 **골라냄** | 같거나 줄어듦 |
| `map` | 모든 항목을 다른 모양으로 **변환** | 항상 같음 |
| `join('')` | 배열을 **하나의 문자열**로 이어 붙임 | 문자열 1개 |

### 직접 확인하기

개발자 도구(F12) → **Network** 탭

| 상태 | 방법 |
| --- | --- |
| 로딩 | `No throttling` → `Slow 3G`로 바꾸고 새로고침 |
| 에러 | `Offline`으로 바꾸고 새로고침 → [다시 시도] 확인 |
| 빈 상태 | 로컬에서 `const repos = data.filter(...)`를 잠시 `const repos = [];`로 바꿈 |

> GitHub API는 인증 없이 **시간당 60회**로 제한됩니다. 새로고침을 반복해 한도를 넘으면 에러 화면이 나오며, 한 시간쯤 지나면 다시 동작합니다.

---

## 9. 상태 관리 패턴

아래 주요 기능은 `state` 객체와 `render()` 함수를 가집니다. 이벤트가 생기면 **state만 바꾸고**, 화면은 **render()가 state를 보고** 그립니다. React의 `useState` + 렌더링과 같은 구조입니다.

> 스크롤 애니메이션(한 번 나타나면 끝), Footer 연도(처음 한 번 표시)처럼 기억할 상태가 없는 단순한 기능은 `state` 없이 바로 처리했습니다.

| 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- |
| 다크 모드 버튼 `click` | `theme`: `'light'` ↔ `'dark'` + localStorage 저장 | `<html data-theme>`, 아이콘 → 전체 색상 |
| 페이지 로드 / 다시 시도 `click` | `status`: `loading` → `success` / `empty` / `error` | Projects 영역 |
| 폼 `input` / `submit` | `values`, `errors`, `touched`, `sendStatus` | 에러 메시지, 테두리 색, 전송 버튼, 결과 메시지 |
| 필터 버튼 `click` | `filter` | 활성 버튼, 카드 목록 |
| 햄버거 `click` / `scroll` | `isMenuOpen`, `isScrolled`, `showScrollTop` | 메뉴, 헤더, 맨 위로 버튼 |

### 예시로 따라가기: 다크 모드

🌙 버튼을 한 번 클릭했을 때 코드가 실행되는 순서입니다 (`js/main.js`의 `initTheme`).

```js
// [준비] 상태: 지금 테마가 무엇인지 기억하는 객체 (저장된 값 > OS 설정 > light)
const state = { theme: saved ?? (systemDark.matches ? 'dark' : 'light') };

// ① 이벤트: 버튼 클릭을 기다림
toggleBtn.addEventListener('click', () => {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');   // 지금과 반대 테마로
});

// ② 상태 변경: 값을 바꾸고 저장한 뒤 render 호출
const setTheme = (theme, { persist = true } = {}) => {
  state.theme = theme;                                       // 'light' → 'dark'
  if (persist) localStorage.setItem(CONFIG.THEME_STORAGE_KEY, theme);   // 새로고침 후에도 유지
  render();
};

// ③ 화면 업데이트: state를 보고 DOM을 바꿈
const render = () => {
  const isDark = state.theme === 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);   // <html data-theme="dark">
  icon.textContent = isDark ? '☀️' : '🌙';
  toggleBtn.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};
```

```css
/* ④ CSS: data-theme이 바뀌면 변수 값이 바뀌어 전체 색이 바뀜 */
[data-theme="dark"] {
  --color-bg: #0f1220;
  --color-text: #e6e8f0;
}
```

| 단계 | 일어나는 일 | 코드 |
| --- | --- | --- |
| ① 이벤트 | 사용자가 🌙 클릭 | `addEventListener('click', …)` |
| ② 상태 변경 | `state.theme`: `'light'` → `'dark'`, localStorage에 저장 | `setTheme()` |
| ③ 화면 업데이트 | `<html data-theme="dark">`, 아이콘 ☀️, 버튼 설명 변경 | `render()` |
| ④ 결과 | CSS 변수가 다크 값으로 바뀌어 페이지 전체 색 전환 | `[data-theme="dark"]` |

이벤트 핸들러는 **화면을 직접 바꾸지 않고** `state`만 바꿉니다. 화면은 항상 `render()`가 `state`를 보고 그립니다. 클릭할 때도, 페이지를 처음 열 때도 같은 `render()`를 쓰기 때문에 두 경우의 화면이 어긋나지 않습니다.

> **`state`는 새로고침하면 사라집니다.** `state`는 페이지가 열려 있는 동안만 메모리에 있는 JS 객체라, 새로고침하면 초기값으로 다시 만들어집니다. 다크 모드가 유지되는 건 `setTheme`이 값을 **localStorage에도 저장**하고, 페이지를 열 때 그 값을 읽어 `state.theme`의 초기값으로 쓰기 때문입니다. 메뉴 열림, 폼 입력값 같은 다른 상태는 localStorage에 저장하지 않아서 새로고침하면 처음 상태로 돌아갑니다.

### state 객체를 따로 만든 이유

`state`도 변수이긴 합니다. 핵심은 **화면에 영향을 주는 값을 한 객체에 모으고, 바꿀 때는 반드시 정해진 함수(`setState`, `setTheme`)를 거치게** 한 것입니다.

#### 그냥 변수로 처리하면 생기는 문제

**1. 값을 바꿔도 화면이 바뀌지 않습니다**

```js
// ❌ 변수만 바꿈: 화면은 그대로
let status = 'loading';
status = 'error';            // 에러 화면은 안 나옴. render()를 따로 부르는 걸 잊기 쉬움

// ✅ setState: 바꾸면 항상 render까지
setState({ status: 'error', errorMessage });   // 상태 변경 + 화면 갱신이 한 번에
```

변수 대입은 값만 바꿀 뿐 화면과 연결되어 있지 않습니다. 값을 바꾸는 곳마다 `render()`를 기억해서 불러야 하고, 한 곳이라도 빠뜨리면 **화면과 실제 값이 어긋납니다.**

**2. 함께 바뀌어야 하는 값이 따로 놀 수 있습니다**

```js
// ❌ 흩어진 변수
let status = 'error';
let errorMessage = '네트워크 연결을 확인해주세요.';
// 다시 시도 성공 후 status만 바꾸고 errorMessage를 안 지우면 이전 에러 문구가 남음

// ✅ 관련 값을 한 객체에, 한 번에 갱신
setState({ status: 'loading', errorMessage: '' });
```

Projects는 `status`, `repos`, `filter`, `errorMessage` 4개가 한 화면을 결정합니다. 한 객체로 묶어 한 번에 갱신하면 일부만 바뀐 어중간한 상태가 생기지 않습니다.

**3. 화면(DOM)에서 값을 읽어 오면 기준이 여러 개가 됩니다**

```js
// ❌ 화면을 보고 지금 테마를 추측
const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
```

다크 모드는 `data-theme` 속성, 아이콘, 버튼 설명, localStorage 네 곳에 나타납니다. 화면에서 값을 읽으면 이 중 무엇이 진짜인지 기준이 흐려집니다. `state.theme` **한 곳만 진짜 값(Single Source of Truth)** 으로 두고 나머지는 `render()`가 그 값을 따라 그리게 했습니다.

**4. 기능끼리 변수가 섞일 수 있습니다**

전역에 `let status`, `let isOpen` 같은 변수를 두면 다른 기능과 이름이 겹치거나 실수로 값을 바꿀 수 있습니다. 각 `state`는 `initTheme`, `initProjects` 같은 함수 **안에** 만들어서, 그 기능의 코드만 접근할 수 있습니다. 그래서 여러 기능이 모두 같은 이름 `state`를 써도 서로 영향이 없습니다.

| | 흩어진 변수 | `state` 객체 + `setState` / `render` |
| --- | --- | --- |
| 값 변경 후 화면 갱신 | 매번 직접 기억해야 함 | 항상 자동으로 `render()` |
| 관련 값 동기화 | 일부만 바뀔 수 있음 | 한 번에 갱신 |
| 진짜 값의 위치 | 변수, DOM, localStorage 등 여러 곳 | `state` 한 곳 |
| 현재 상태 확인 | 여러 변수를 찾아봐야 함 | `state` 객체 하나만 보면 됨 |
| 다른 기능과 충돌 | 전역 변수면 가능 | 함수 안에 있어 격리됨 |

이 구조는 React의 `const [theme, setTheme] = useState('light')`와 같은 원리입니다. React에서는 `setTheme`이 상태 변경과 다시 그리기를 대신해 줍니다.

---

## 10. 보너스 과제

| 과제 | 상태 | 구현 |
| --- | --- | --- |
| 프로젝트 필터링 | ✅ | 저장소 언어로 필터 버튼 자동 생성 → 클릭 시 `state.filter` 변경 → `array.filter()`로 목록 변경 |
| 타이핑 효과 | ✅ | Hero 부제목 문구 3개를 `setTimeout`으로 한 글자씩 쓰고 지우기 반복 |
| 폼 실제 전송 | ✅ | Formspree로 `POST`. 전송 중 버튼 비활성화, 성공 / 실패 메시지, 10초 타임아웃 |
| 시스템 다크 모드 감지 | ✅ | 직접 고른 적 없으면 `prefers-color-scheme`을 따름. 우선순위: **직접 고른 값 > OS 설정 > 라이트** |

**Formspree 설정 방법**

1. https://formspree.io 에서 새 폼을 만듭니다.
2. 폼 주소 `https://formspree.io/f/xxxxxxx`의 `xxxxxxx`를 복사합니다.
3. `js/main.js`의 `CONFIG.FORMSPREE_ID`에 붙여 넣습니다.

비워 두면 실제로 보내지 않고 "데모 모드" 성공 메시지만 보여줍니다.

---

## 11. 요구 사항 체크리스트

<details>
<summary><b>전체 체크리스트 펼치기</b></summary>

**프로젝트 구성**
- [x] `index.html`, `css/`, `js/`, `images/`로 역할 분리
- [x] 외부 스타일시트와 스크립트 연결, VS Code + Live Server

**HTML**
- [x] `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` 사용
- [x] Hero, About, Skills, Projects, Contact, Footer 섹션
- [x] 내비게이션 앵커 링크, 모든 이미지에 의미 있는 `alt`, `<label for>` ↔ `id` 매칭

**CSS**
- [x] `:root` 변수, `[data-theme="dark"]` 다크 모드 변수
- [x] 내비게이션 Flexbox, Projects 카드 Grid (`auto-fit`, `minmax`)
- [x] 모바일 퍼스트: 기본 스타일은 모바일, `@media (min-width: 768px)`, `@media (min-width: 1024px)`로 확장
- [x] 768px 미만에서 햄버거 버튼 표시
- [x] 버튼 · 카드 hover + `transition`, 카드 `box-shadow`

**JavaScript**
- [x] `defer`로 연결, `var` 없이 `const` / `let`
- [x] `onclick` 없이 `addEventListener`, 인라인 스타일 없음
- [x] `querySelector` / `querySelectorAll`, `textContent` / `innerHTML`
- [x] `classList.add` / `remove` / `toggle`
- [x] `click`, `submit`, `scroll`, `input` 이벤트, `event.preventDefault()`

**인터랙션**
- [x] 햄버거 메뉴, 부드러운 스크롤, 맨 위로 버튼(300px), 내비게이션 배경(60px)
- [x] 다크 모드 + localStorage, 스크롤 애니메이션(threshold 0.2)

**폼**
- [x] 이름 · 이메일 · 메시지, 필수값 검증, 이메일 형식 검증
- [x] 입력칸 근처 에러 메시지, `preventDefault()` 후 성공 메시지

**ES6+**
- [x] 화살표 함수, 템플릿 리터럴, 구조분해 할당, `map` / `filter` / `forEach`

**비동기 · API**
- [x] `fetch` + `async/await`, `try/catch`
- [x] 로딩 / 성공 / 에러(+ 다시 시도) / 빈 상태 UI
- [x] 403 레이트 리밋 시 에러 UI

**상태 관리 · 배포**
- [x] "이벤트 → 상태 변경 → 화면 업데이트" 흐름 5가지
- [x] GitHub Pages 배포, README에 설명 · 기술 · URL · 스크린샷

</details>

---

## 12. 실행과 배포

### 로컬 실행

VS Code **Live Server**로 `index.html`을 열거나:

```bash
python3 -m http.server 5500
# http://localhost:5500 접속
```

### GitHub Pages 배포

1. `main` 브랜치에 push
2. 저장소 **Settings → Pages**에서 Source `Deploy from a branch`, Branch `main` / `/ (root)` 선택
3. 1~2분 뒤 https://1cando.github.io/Basic1-1/ 에서 확인

이후에는 push만 하면 자동으로 다시 배포됩니다.
