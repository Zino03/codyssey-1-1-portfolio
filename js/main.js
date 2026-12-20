// ==========================================================
// 설정값 (README에 명시)
// ==========================================================
const SCROLL_TOP_THRESHOLD = 300; // 이 값 이상 스크롤하면 스크롤 탑 버튼 표시
const NAV_SCROLL_THRESHOLD = 60;  // 이 값 이상 스크롤하면 네비 배경 변경

// ==========================================================
// DOM 선택
// ==========================================================
const header = document.querySelector('.site-header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav__menu a, .nav__logo, .hero__cta a');
const scrollTopBtn = document.querySelector('#scroll-top');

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
