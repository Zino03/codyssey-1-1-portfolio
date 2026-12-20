# 진호.dev — 반응형 포트폴리오

코디세이 올인원 과정 미션 1-1 결과물입니다.
외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만든 반응형 포트폴리오 웹사이트입니다.
"사용자 이벤트 → 상태 변경 → 화면 업데이트" 흐름을 직접 구현하는 데 초점을 두었습니다.

- 배포 URL: https://zino03.github.io/codyssey-1-1-portfolio/
- 저장소: https://github.com/Zino03/codyssey-1-1-portfolio

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](images/screenshots/desktop.png) | ![모바일 화면](images/screenshots/mobile.png) | ![다크 모드 화면](images/screenshots/dark.png) |

## 사용 기술

- HTML5 (시맨틱 마크업)
- CSS3 (CSS 변수, Flexbox, Grid, 미디어 쿼리, transition)
- JavaScript ES6+ (DOM, 이벤트, fetch, async/await, Intersection Observer, localStorage)
- GitHub REST API, GitHub Pages

## 폴더 구조

```
.
├─ index.html
├─ css/style.css
├─ js/main.js
├─ images/
└─ README.md
```

## 주요 기능

| 기능 | 설명 |
|---|---|
| 반응형 레이아웃 | 모바일 퍼스트, 브레이크포인트 768px(태블릿) / 1024px(데스크톱) |
| 햄버거 메뉴 | 768px 미만에서 메뉴 숨김, 버튼 클릭 시 `classList.toggle('active')` |
| 부드러운 스크롤 | 메뉴 클릭 시 `preventDefault()` 후 `scrollIntoView({ behavior: 'smooth' })` |
| 네비 배경 변경 | 스크롤 **60px** 이상에서 헤더에 배경/그림자 적용 |
| 스크롤 탑 버튼 | 스크롤 **300px** 이상에서 표시, 클릭 시 맨 위로 이동 |
| 다크 모드 | 토글 시 `data-theme` 변경, localStorage에 저장해 새로고침 후에도 유지 |
| 시스템 테마 감지 (보너스) | 저장된 설정이 없으면 `prefers-color-scheme`을 따름 |
| 스크롤 애니메이션 | Intersection Observer, threshold **0.2** (요소가 20% 보이면 등장) |
| 폼 유효성 검사 | 필수값 + 이메일 형식 검증, 입력란 아래 에러 메시지, 제출 시 성공 메시지 |
| GitHub 프로젝트 | GitHub API로 저장소 목록을 불러와 카드로 렌더링 (포크 제외, 최근 업데이트순) |

### 기준값 정리

| 항목 | 값 | 위치 |
|---|---|---|
| 스크롤 탑 버튼 표시 | 300px | `js/main.js` `SCROLL_TOP_THRESHOLD` |
| 네비 배경 변경 | 60px | `js/main.js` `NAV_SCROLL_THRESHOLD` |
| 스크롤 애니메이션 threshold | 0.2 | `js/main.js` `REVEAL_THRESHOLD` |

## 상태 → 렌더링 흐름

모든 기능은 "상태를 바꾸고, 렌더 함수가 상태를 화면에 반영한다"는 같은 구조로 작성했습니다.

1. **다크 모드**
   버튼 `click` → `theme` 상태 변경 → localStorage 저장 → `renderTheme()`가 `data-theme`과 버튼 아이콘 갱신
2. **GitHub 프로젝트**
   `fetchProjects()` → `projectsState.status`가 `loading` → `success` / `empty` / `error`로 변경 → `renderProjects()`가 스피너 / 카드 / 빈 메시지 / 에러+재시도 버튼 중 하나를 렌더링
3. **폼 유효성 검사**
   `input` / `submit` 이벤트 → `formState.errors` 변경 → `renderFieldError()`가 에러 메시지와 `.invalid` 표시/숨김
4. **햄버거 메뉴**
   버튼 `click` → 열림 상태 반전 → `renderMenu(isOpen)`이 `.active`, 아이콘, `aria-expanded` 갱신

## API 상태 처리

| 상태 | UI |
|---|---|
| 로딩 | 스피너 + "프로젝트를 불러오는 중..." |
| 성공 | 저장소 카드 리스트 (이름, 설명, 언어, 스타 수, 업데이트 날짜) |
| 빈 데이터 | "표시할 프로젝트가 없습니다." |
| 에러 | "프로젝트를 불러올 수 없습니다." + 원인 + [다시 시도] 버튼 |

- `fetch`는 HTTP 오류에도 reject되지 않으므로 `response.ok`를 직접 확인합니다.
- 403/429(레이트 리밋), 404, 네트워크 오류를 구분해 메시지를 보여줍니다.
- 비인증 요청은 시간당 60회로 제한되므로 짧은 시간에 반복 새로고침하지 않도록 주의합니다.
- 외부 데이터는 `innerHTML`에 넣기 전 이스케이프 처리합니다.

## 설계 근거

### 1. 시맨틱 태그 선택 기준

"이 영역이 문서에서 어떤 역할인가?"를 기준으로 태그를 골랐습니다. 단순히 묶기만 하는 용도일 때만 `div`를 썼습니다.
시맨틱 태그를 쓰면 스크린 리더가 "배너, 내비게이션, 본문" 같은 랜드마크로 페이지를 탐색할 수 있고, 검색 엔진이 핵심 내용을 구분하기 쉬워집니다. 코드를 읽는 사람도 클래스명을 보지 않고 구조를 바로 파악할 수 있습니다.

| 태그 | 사용 위치 | 선택 이유 |
|---|---|---|
| `<header>` | 상단 고정 영역 | 사이트 전체에 반복되는 로고·메뉴·테마 버튼을 담는 머리말 영역이기 때문 |
| `<nav>` | 섹션 이동 메뉴 | 페이지 내 주요 이동 링크 묶음이므로. `aria-label="주요 메뉴"`로 용도를 명시 |
| `<main>` | Hero~Contact | 페이지의 고유한 핵심 콘텐츠는 문서당 하나뿐이므로 한 번만 사용 |
| `<section>` | Hero, About, Skills, Projects, Contact | 각각 제목(`h1`/`h2`)을 가진 독립된 주제 묶음이고, `id`로 앵커 이동 대상이 되기 때문 |
| `<article>` | 스킬 카드, 프로젝트 카드 | 카드 하나만 떼어 다른 곳에 놓아도 의미가 통하는 독립 콘텐츠이기 때문 |
| `<footer>` | 저작권, 소셜 링크 | 페이지 전체에 대한 부가 정보(저작권·연락 링크)를 담는 꼬리말이기 때문 |

그 밖에 제목은 `h1`(Hero 1개) → `h2`(섹션 제목) → `h3`(카드 제목) 순서로 단계를 건너뛰지 않았고, 폼은 `label for`와 `input id`를 연결해 라벨을 눌러도 입력창에 포커스가 가도록 했습니다.

### 2. 모바일 퍼스트를 택한 이유

기본 CSS(미디어 쿼리 밖)는 모바일 화면 기준으로 작성하고, `min-width: 768px` / `min-width: 1024px`에서 레이아웃을 **넓혀 가는** 방식으로 작성했습니다.

- **가장 제약이 큰 환경부터 설계:** 좁은 화면에서 꼭 필요한 내용과 순서를 먼저 정하면, 넓은 화면에서는 배치만 추가하면 됩니다. 반대로 데스크톱부터 만들면 모바일에서 요소를 숨기거나 되돌리는 덮어쓰기 코드가 많아집니다.
- **단순한 기본값:** 모바일에서는 미디어 쿼리 안의 규칙이 적용되지 않으므로, 가장 많이 쓰이는 작은 화면이 덮어쓰기 없이 기본 스타일만으로 그려집니다. 화면이 넓어질 때 필요한 규칙만 `min-width` 안에 추가되어 CSS 흐름이 "작은 화면 → 큰 화면" 한 방향으로 읽힙니다.
- **실제 적용 예:** 네비 메뉴는 기본이 `display: none`(햄버거 사용)이고 768px 이상에서만 가로 메뉴로 바뀝니다. Skills는 기본 2열 → 768px 이상 4열, About은 기본 세로 → 768px 이상 가로 배치입니다.

### 3. Flexbox와 Grid 선택 기준

- **Flexbox (1차원, 한 줄 정렬):** 네비게이션(로고 왼쪽 ↔ 메뉴·버튼 오른쪽), Hero 버튼 묶음, 푸터처럼 **한 방향으로 늘어선 요소의 정렬과 간격**이 중요한 곳에 사용했습니다.
- **Grid (2차원, 행과 열):** Projects 카드와 Skills처럼 **행과 열이 모두 있는 격자**에 사용했습니다. Projects는 `repeat(auto-fit, minmax(260px, 1fr))`로 미디어 쿼리 없이도 화면 폭에 맞춰 열 수가 1~3개로 자동 조절됩니다.

### 4. onclick 대신 addEventListener를 쓴 이유

- **관심사 분리:** HTML은 구조만, JS는 동작만 담당합니다. 동작을 바꿀 때 HTML을 건드리지 않고 `js/main.js`만 수정하면 되므로 유지보수 위치가 한 곳으로 모입니다.
- **여러 리스너와 제어:** `onclick` 속성은 요소당 하나의 핸들러만 가질 수 있고 덮어쓰이기 쉽지만, `addEventListener`는 같은 요소에 여러 리스너를 붙이고 필요하면 `removeEventListener`로 떼어낼 수 있습니다.
- **전역 오염 방지:** `onclick="fn()"`은 함수가 전역에 있어야 동작하지만, `addEventListener`는 모듈 안의 지역 함수(화살표 함수)를 그대로 연결할 수 있습니다.
- **이벤트 객체 활용:** 핸들러가 `event`를 받아 `event.preventDefault()`(폼 제출·앵커 점프 방지), `event.target`(어떤 요소에서 발생했는지) 등을 일관되게 다룰 수 있습니다.

#### 이벤트 위임을 쓴 곳과 이유

자식 요소마다 리스너를 붙이지 않고 **부모 하나에 리스너를 두고 `event.target`으로 구분**하는 방식을 두 곳에 썼습니다.

| 위치 | 방식 | 이유 |
|---|---|---|
| Projects 재시도 버튼 | `#projects-container`에 click 리스너 1개, `closest('[data-action="retry"]')`로 판별 | 버튼이 `innerHTML`로 **다시 그려질 때마다 새로 생기는 요소**라, 버튼에 직접 붙이면 렌더링할 때마다 리스너를 다시 연결해야 합니다. 부모는 사라지지 않으므로 한 번만 연결하면 됩니다. |
| 문의 폼 실시간 검증 | `#contact-form`에 input 리스너 1개, `event.target.name`으로 필드 구분 | 입력 필드 3개에 같은 로직을 3번 붙이지 않아도 되고, 필드가 추가되어도 `validators`에 규칙만 추가하면 됩니다. |

반면 네비 링크처럼 **처음부터 존재하고 사라지지 않는 요소**는 `querySelectorAll` + `forEach`로 각각 연결했습니다.

### 5. ES6+ 문법을 쓴 이유

- **화살표 함수:** 콜백(`forEach`, `addEventListener`, `map`)을 짧게 쓸 수 있어 "무엇을 하는지"가 잘 보입니다.
- **구조분해 할당:** `const { name, language, stargazers_count } = repo`처럼 필요한 값만 꺼내 이름을 붙여, `repo.name` 반복을 줄이고 어떤 데이터를 쓰는지 한눈에 보이게 했습니다.
- **템플릿 리터럴:** 카드 HTML을 실제 마크업 모양 그대로 작성하고 `${}`로 값만 끼워 넣을 수 있어, 문자열 `+` 연결보다 읽고 고치기 쉽습니다.
- **`map` / `filter`:** `filter`로 포크·숨김 저장소를 제외하고, `map`으로 저장소 배열을 카드 HTML 배열로 바꿨습니다. 원본 배열을 바꾸지 않고 "조건 → 변환" 단계가 명확히 나뉩니다.
- **`async/await` + `try/catch`:** 비동기 요청을 위에서 아래로 읽히는 순서대로 작성하고, 네트워크·HTTP 오류를 한 곳에서 처리해 에러 상태 UI로 연결했습니다.

## 코드 규칙

- `var` 대신 `const` / `let`만 사용
- HTML `onclick` 대신 `addEventListener` 사용
- 인라인 스타일(`style="..."`) 미사용
- JS는 `defer`로 연결
- 외부 라이브러리 미사용

## 실행 방법

1. 저장소를 클론합니다.
2. VS Code에서 `index.html`을 열고 Live Server로 실행합니다.
