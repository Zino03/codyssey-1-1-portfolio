// ==========================================================
// 설정값 (README에 명시)
// ==========================================================
const SCROLL_TOP_THRESHOLD = 300; // 이 값 이상 스크롤하면 스크롤 탑 버튼 표시
const NAV_SCROLL_THRESHOLD = 60;  // 이 값 이상 스크롤하면 네비 배경 변경
const THEME_STORAGE_KEY = 'theme'; // localStorage 키

// ==========================================================
// DOM 선택
// ==========================================================
const header = document.querySelector('.site-header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav__menu a, .nav__logo, .hero__cta a');
const scrollTopBtn = document.querySelector('#scroll-top');
const themeToggle = document.querySelector('#theme-toggle');
const contactForm = document.querySelector('#contact-form');
const formSuccess = document.querySelector('#form-success');

// ==========================================================
// 1. 햄버거 메뉴 토글
//    이벤트(click) → 상태(메뉴 열림 여부) → 렌더링(.active, aria, 아이콘)
// ==========================================================
const renderMenu = (isOpen) => {
  navMenu.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
  hamburger.textContent = isOpen ? '✕' : '☰';
};

hamburger.addEventListener('click', () => {
  const isOpen = !navMenu.classList.contains('active'); // 현재 상태의 반대
  renderMenu(isOpen);
});

// ==========================================================
// 2. 부드러운 스크롤
//    앵커의 기본 점프 이동을 막고 scrollIntoView로 부드럽게 이동
// ==========================================================
navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });

    // 모바일에서 메뉴 링크를 누르면 메뉴를 닫는다
    renderMenu(false);
  });
});

// ==========================================================
// 3. 스크롤 탑 버튼
// ==========================================================
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==========================================================
// 4. 스크롤 이벤트: 네비 배경 변경 + 스크롤 탑 버튼 표시
//    이벤트(scroll) → 상태(scrollY) → 렌더링(클래스 추가/제거)
// ==========================================================
const handleScroll = () => {
  const { scrollY } = window;

  if (scrollY >= NAV_SCROLL_THRESHOLD) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  if (scrollY >= SCROLL_TOP_THRESHOLD) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
};

window.addEventListener('scroll', handleScroll);
handleScroll(); // 새로고침 시 중간 위치에서 시작해도 바로 반영

// ==========================================================
// 5. 다크 모드 (상태 → 렌더링 #1)
//    이벤트(click) → 상태(theme 변경) → 렌더링(data-theme, 버튼) + 저장
// ==========================================================
const getSavedTheme = () => {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    return null; // 시크릿 모드 등에서 localStorage 접근이 막힌 경우
  }
};

const saveTheme = (theme) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // 저장 실패해도 화면 전환은 동작하도록 무시
  }
};

// 저장값이 없으면 시스템 설정(prefers-color-scheme)을 따른다 (보너스)
const getInitialTheme = () => {
  const saved = getSavedTheme();
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

// 상태
let theme = getInitialTheme();

// 렌더링: 상태를 화면에 반영하는 유일한 함수
const renderTheme = () => {
  const isDark = theme === 'dark';
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
};

// 이벤트 → 상태 변경 → 저장 → 렌더링
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  saveTheme(theme);
  renderTheme();
});

renderTheme(); // 첫 로드 시 저장된 테마 반영

// ==========================================================
// 6. 폼 유효성 검사 (상태 → 렌더링 #2)
//    이벤트(input/submit) → 상태(errors) → 렌더링(에러 메시지, .invalid)
// ==========================================================
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_NAMES = ['name', 'email', 'message'];

// 필드별 검증 규칙: 값을 받아 에러 메시지(문자열)를 돌려준다. 문제 없으면 ''.
const validators = {
  name: (value) => (value ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value) return '이메일을 입력해 주세요.';
    if (!EMAIL_REGEX.test(value)) return '올바른 이메일 형식이 아닙니다. (예: hello@example.com)';
    return '';
  },
  message: (value) => (value ? '' : '메시지를 입력해 주세요.'),
};

// 상태: 각 필드의 에러 메시지, 사용자가 건드린 필드
const formState = {
  errors: { name: '', email: '', message: '' },
  touched: { name: false, email: false, message: false },
};

const getFieldValue = (fieldName) => contactForm.elements[fieldName].value.trim();

const validateField = (fieldName) => {
  formState.errors[fieldName] = validators[fieldName](getFieldValue(fieldName));
};

// 렌더링: 상태(errors, touched)를 화면에 반영
const renderFieldError = (fieldName) => {
  const input = contactForm.elements[fieldName];
  const errorEl = document.querySelector(`#${fieldName}-error`);
  const message = formState.touched[fieldName] ? formState.errors[fieldName] : '';

  errorEl.textContent = message;
  input.classList.toggle('invalid', Boolean(message));
  input.setAttribute('aria-invalid', String(Boolean(message)));
};

// 입력할 때마다 실시간 검증 (한 번이라도 입력한 필드만 에러 표시)
contactForm.addEventListener('input', (event) => {
  const { name: fieldName } = event.target;
  if (!FIELD_NAMES.includes(fieldName)) return;

  formState.touched[fieldName] = true;
  validateField(fieldName);
  renderFieldError(fieldName);
  formSuccess.textContent = ''; // 다시 입력하기 시작하면 성공 메시지 숨김
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault(); // 페이지 새로고침(기본 제출) 방지

  // 제출 시에는 모든 필드를 검증하고 에러를 보여준다
  FIELD_NAMES.forEach((fieldName) => {
    formState.touched[fieldName] = true;
    validateField(fieldName);
    renderFieldError(fieldName);
  });

  const firstInvalid = FIELD_NAMES.find((fieldName) => formState.errors[fieldName]);
  if (firstInvalid) {
    contactForm.elements[firstInvalid].focus();
    formSuccess.textContent = '';
    return;
  }

  const name = getFieldValue('name');
  formSuccess.textContent = `${name}님, 메시지가 전송되었습니다. 감사합니다!`;

  // 초기화: 입력값과 상태를 처음으로 되돌리고 다시 렌더링
  contactForm.reset();
  FIELD_NAMES.forEach((fieldName) => {
    formState.touched[fieldName] = false;
    formState.errors[fieldName] = '';
    renderFieldError(fieldName);
  });
});
