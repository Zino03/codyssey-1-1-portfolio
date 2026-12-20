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

## 코드 규칙

- `var` 대신 `const` / `let`만 사용
- HTML `onclick` 대신 `addEventListener` 사용
- 인라인 스타일(`style="..."`) 미사용
- JS는 `defer`로 연결
- 외부 라이브러리 미사용

## 실행 방법

1. 저장소를 클론합니다.
2. VS Code에서 `index.html`을 열고 Live Server로 실행합니다.
