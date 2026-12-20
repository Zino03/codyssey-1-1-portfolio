# M1 포트폴리오 웹사이트 로드맵

> 핵심 목표: UI 퀄리티보다 **"이벤트 → 상태 → 렌더링"** 흐름을 이해하는 것.
> 순수 HTML / CSS / JavaScript만 사용 (외부 라이브러리 금지, Font Awesome·Google Fonts는 허용).

## 진행 체크

- [x] Step 0. 준비 (폴더, Live Server, GitHub 저장소) — 폴더 생성 완료, Live Server/저장소는 직접 확인
- [x] Step 1. HTML 시맨틱 구조
- [x] Step 2. CSS 기본 (변수, 다크모드 변수, 모바일 퍼스트)
- [x] Step 3. 반응형 레이아웃 (Flex 네비, Grid 카드, 브레이크포인트)
- [x] Step 4. JS 기초 인터랙션 (햄버거, 스크롤, 스크롤탑, 네비 배경)
- [x] Step 5. 다크 모드 + localStorage (상태 → 렌더링 #1)
- [x] Step 6. 폼 유효성 검사 (상태 → 렌더링 #2)
- [x] Step 7. GitHub API 연동 (로딩/성공/에러/빈 상태, 상태 → 렌더링 #3)
- [x] Step 8. 스크롤 애니메이션 (IntersectionObserver)
- [ ] Step 9. 보너스 — 시스템 다크모드 감지만 적용, 나머지는 건너뜀
- [ ] Step 10. README 작성 + 스크린샷 + GitHub Pages 배포
- [ ] Step 11. 최종 점검 (체크리스트)

---

## 폴더 구조

```
m1/
├─ index.html
├─ css/
│  └─ style.css
├─ js/
│  └─ main.js        (커진다면 theme.js / form.js / projects.js 로 분리)
├─ images/
│  └─ profile.jpg 등
├─ README.md
└─ ROADMAP.md
```

---

## Step 0. 준비

- VS Code + Live Server 확장 설치
- 위 폴더 구조 생성
- GitHub 저장소 생성 (Pages 배포용, 공개 저장소)
- 정할 것: 이름, GitHub 아이디, 소개 문구, 프로필 이미지, 기술 스택 목록

**완료 기준:** Live Server로 빈 index.html이 열린다.

## Step 1. HTML 시맨틱 구조

- `<header><nav>` : 로고 + 앵커 링크 + 다크모드 버튼 + 햄버거 버튼
- `<main>` 안에 `<section id="hero|about|skills|projects|contact">`
- Skills 항목, Projects 카드 → `<article>` 사용
- `<footer>` : 저작권 + 소셜 링크
- 모든 `<img>`에 의미 있는 `alt`
- 폼: `<label for="">` ↔ `<input id="">` 매칭
- CSS는 `<link>`, JS는 `<script defer>`로 연결

**완료 기준:** 스타일 없이도 문서 구조가 읽히고, 메뉴 클릭 시 앵커로 이동한다.
**설명 준비:** 왜 div 대신 시맨틱 태그를 썼는가?

## Step 2. CSS 기본

- `:root` 변수: 색상, 폰트, 간격
- `[data-theme="dark"]` 변수 별도 정의
- 모바일 퍼스트로 기본 스타일 작성
- 버튼/카드 hover + transition, 카드 box-shadow
- 인라인 `style=""` 금지

**완료 기준:** 모바일 폭에서 보기 좋고, `<html data-theme="dark">`를 수동으로 달면 색이 바뀐다.

## Step 3. 반응형 레이아웃

- 네비: **Flexbox** (로고 왼쪽, 메뉴 오른쪽)
- 모바일: 메뉴 숨김 + 햄버거 표시
- Projects: **Grid** `repeat(auto-fit, minmax(…, 1fr))`
- 브레이크포인트: `@media (min-width: 768px)`, `(min-width: 1024px)`

**완료 기준:** 모바일/태블릿/데스크톱에서 레이아웃이 달라진다.
**설명 준비:** Flexbox vs Grid, 언제 무엇을 쓰는가? (1차원 vs 2차원)

## Step 4. JS 기초 인터랙션

| 기능 | 이벤트 | 핵심 |
|---|---|---|
| 햄버거 메뉴 | click | `classList.toggle('active')` |
| 부드러운 스크롤 | click / CSS | `scroll-behavior: smooth` 또는 `scrollIntoView` |
| 스크롤 탑 버튼 | scroll | 300px 이상일 때 표시 (README에 기준값 명시) |
| 네비 배경 변경 | scroll | 60px 이상일 때 클래스 추가 (README에 명시) |

규칙: `const/let`만 사용, `querySelector`, `addEventListener`, HTML에 `onclick` 금지.

## Step 5. 다크 모드 (상태 → 렌더링 #1)

- 상태: `theme` (`'light' | 'dark'`)
- 흐름: 버튼 click → `theme` 변경 → `data-theme` 속성 갱신 + localStorage 저장
- 로드 시 localStorage 값으로 복원 (깜빡임 방지를 위해 가능하면 초기에 적용)
- `applyTheme(theme)` 같은 하나의 렌더 함수로 모으기

**완료 기준:** 새로고침해도 테마가 유지된다.

## Step 6. 폼 유효성 검사 (상태 → 렌더링 #2)

- 필드: 이름, 이메일, 메시지
- 필수값 검증 + 이메일 정규식 검증
- `input` 이벤트로 실시간 검증, `submit`에서 `event.preventDefault()`
- 에러 메시지는 각 입력 필드 바로 아래 표시/숨김
- 성공 시 성공 메시지 표시

**완료 기준:** 빈 필드로 제출 불가, 잘못된 이메일은 에러, 정상 입력은 성공 메시지.

## Step 7. GitHub API 연동 (상태 → 렌더링 #3)

- `fetch('https://api.github.com/users/{아이디}/repos')` + `async/await` + `try/catch`
- 상태: `loading | success | error | empty`
- `renderProjects(state)` 한 함수에서 상태별 UI 분기
  - loading: 스피너 / "로딩 중..."
  - success: `map` + 템플릿 리터럴로 카드 생성
  - error: "프로젝트를 불러올 수 없습니다" + **다시 시도** 버튼
  - empty: "표시할 프로젝트가 없습니다"
- `res.ok` 확인 필수 (403 레이트 리밋도 에러 UI로)
- 구조분해 할당으로 `{ name, description, language, stargazers_count, html_url }` 추출
- 테스트 팁: 잘못된 URL로 에러 상태, 존재하지만 repo 없는 계정으로 빈 상태 확인
- 레이트 리밋(시간당 60회) 주의 → 반복 새로고침 금지

## Step 8. 스크롤 애니메이션

- `IntersectionObserver`, threshold 0.2 이상 (README에 명시)
- 화면에 들어오면 `.visible` 클래스 추가 → CSS transition으로 등장

## Step 9. 보너스 (선택)

- 언어별 필터 버튼 (`array.filter`) → 필터 상태 → 목록 변경
- Hero 타이핑 효과
- `prefers-color-scheme`로 시스템 다크모드 감지 (저장값이 없을 때만)
- Formspree / EmailJS 연동

## Step 10. README + 배포

- README: 프로젝트 설명, 사용 기술, 배포 URL, 스크린샷(데스크톱/모바일/다크모드)
- README에 기준값 명시: 스크롤탑 300px, 네비 변경 60px, observer threshold
- GitHub Pages 배포: Settings → Pages → Branch `main` / root
- 배포 URL에서 모든 기능 재확인 (경로 대소문자, 상대 경로 주의)

## Step 11. 최종 점검 체크리스트

- [ ] 시맨틱 태그 / 앵커 링크 / alt / label-for 매칭
- [ ] `var` 없음, `onclick` 없음, 인라인 style 없음
- [ ] JS `defer`로 연결
- [ ] 햄버거, 부드러운 스크롤, 스크롤탑, 네비 배경, 다크모드(유지), 스크롤 애니메이션 동작
- [ ] 폼: 필수/이메일/에러 위치/성공 메시지
- [ ] API: 로딩/성공/에러(+재시도)/빈 상태
- [ ] "상태 → 렌더링" 흐름 3개 이상 (다크모드, API, 폼)
- [ ] 외부 라이브러리 없음
- [ ] 제출물: 저장소 URL, 배포 URL, 스크린샷 3종

---

## 스스로 설명할 수 있어야 하는 것 (회고용)

1. 시맨틱 태그를 왜 쓰고, 구조를 어떤 기준으로 잡았는가
2. Flexbox와 Grid의 차이와 선택 기준
3. `querySelector` → `addEventListener` 흐름
4. 화살표 함수 / 구조분해 / `map`·`filter`가 왜 필요한가
5. `fetch` + `async/await`, 로딩/성공/실패를 UI로 표현한 방법
6. 이벤트 → 상태 변경 → DOM 업데이트가 어떻게 연결되는가 (React 상태-렌더링의 기초)

## 권장 순서 팁

- HTML(1) → CSS(2~3) → JS(4~8) 순으로, 각 단계 끝에 브라우저에서 확인.
- 단계마다 git 커밋을 남기면 되돌리기 쉽고 배포도 편하다.
- 막히면 DevTools(Console / Network / Elements)부터 본다.
