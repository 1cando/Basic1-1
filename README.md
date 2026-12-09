# 1cando Portfolio

외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API로 저장소 목록을 불러와 Projects 섹션에 동적으로 렌더링하며, "이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 것을 목표로 했습니다.

- **배포 URL**: https://1cando.github.io/Basic1-1/
- **저장소**: https://github.com/1cando/Basic1-1

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](docs/screenshots/desktop.png) | ![모바일 화면](docs/screenshots/mobile.png) | ![다크 모드 화면](docs/screenshots/dark.png) |

## 사용 기술

- HTML5 (시맨틱 마크업: `header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition/animation)
- JavaScript ES6+ (화살표 함수, 템플릿 리터럴, 구조분해 할당, `map`/`filter`/`forEach`, `fetch` + `async/await`)
- GitHub REST API (`https://api.github.com/users/1cando/repos`)
- Google Fonts (Noto Sans KR)
- GitHub Pages 배포

## 폴더 구조

```
.
├── index.html        # 메인 페이지
├── css/style.css     # 스타일 (모바일 퍼스트, 768px / 1024px 브레이크포인트)
├── js/main.js        # 모든 인터랙션 로직 (defer 로드)
├── images/           # 프로필 이미지, 파비콘
└── docs/screenshots/ # README용 스크린샷
```

## 주요 기능

| 기능 | 설명 |
| --- | --- |
| 반응형 레이아웃 | 모바일 퍼스트, 768px(태블릿) / 1024px(데스크톱) 브레이크포인트 |
| 햄버거 메뉴 | 768px 미만에서 표시, `classList.toggle('active')`로 열고 닫음 |
| 부드러운 스크롤 | 앵커 클릭 시 `preventDefault()` 후 `scrollIntoView({ behavior: 'smooth' })` |
| 네비게이션 배경 변경 | 스크롤 **60px** 이상에서 `.scrolled` 클래스 추가 |
| 스크롤 탑 버튼 | 스크롤 **300px** 이상에서 표시, 클릭 시 맨 위로 이동 |
| 스크롤 애니메이션 | Intersection Observer, **threshold 0.2** |
| 다크 모드 | `data-theme="dark"` + CSS 변수, `localStorage`에 저장되어 새로고침 후에도 유지 |
| 시스템 테마 감지 (보너스) | 저장된 설정이 없으면 `prefers-color-scheme`을 따름 |
| 타이핑 효과 (보너스) | Hero 부제목이 한 글자씩 입력/삭제 |
| GitHub 프로젝트 | 로딩(스피너) / 성공(카드) / 에러(메시지 + 다시 시도) / 빈 상태 UI, 403·429(레이트 리밋) 처리 |
| 언어별 필터 (보너스) | 저장소 언어로 필터 버튼 생성, `array.filter()`로 목록 변경 |
| 폼 유효성 검사 | 필수값, 이메일 형식, 메시지 10자 이상, 필드별 에러 메시지, 제출 시 성공 메시지 |

기준값은 `js/main.js` 상단의 `CONFIG` 객체에서 변경할 수 있습니다.

## 상태 → 렌더링 흐름

각 기능은 `state` 객체와 `render()` 함수를 갖고, 이벤트가 발생하면 상태를 바꾼 뒤 `render()`로 DOM을 갱신합니다.

1. **다크 모드**: 토글 `click` → `state.theme` 변경 + localStorage 저장 → `<html data-theme>`와 아이콘 갱신
2. **GitHub 프로젝트**: 페이지 로드 / 다시 시도 `click` → `state.status`(`loading` → `success` | `empty` | `error`) → Projects 영역 재렌더링
3. **폼 검증**: `input` / `submit` → `state.values`, `state.errors`, `state.touched` → 에러 메시지·입력창 테두리·성공 메시지 갱신
4. **프로젝트 필터**: 필터 버튼 `click` → `state.filter` → 필터 버튼 활성 상태와 카드 목록 갱신
5. **햄버거 메뉴 / 스크롤**: `click` / `scroll` → `isMenuOpen`, `isScrolled`, `showScrollTop` → 클래스 토글

## 로컬 실행

VS Code의 **Live Server** 확장으로 `index.html`을 열거나, 아래 명령을 사용합니다.

```bash
python3 -m http.server 5500
# http://localhost:5500 접속
```

> GitHub API는 인증 없이 시간당 60회로 제한됩니다. 한도를 넘으면 에러 UI와 "다시 시도" 버튼이 표시됩니다.

## 배포 (GitHub Pages)

1. `main` 브랜치에 push
2. 저장소 **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)`로 지정
3. 잠시 후 https://1cando.github.io/Basic1-1/ 에서 확인
