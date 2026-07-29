// 1. 모바일 메뉴 열기/닫기
const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');

menuToggle.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// 메뉴 안의 링크를 누르면 메뉴 자동으로 닫기
menu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// 2. 스크롤하면 섹션이 서서히 나타나는 효과
const revealTargets = document.querySelectorAll('.reveal');

const revealOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealOnScroll.unobserve(entry.target); // 한 번 나타나면 다시 감시하지 않음
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => revealOnScroll.observe(el));
