/* ===== 페이지 로딩 ===== */
window.addEventListener('load', () => {
  const loader = document.getElementById('page-loader');
  if (loader) {
    loader.style.opacity = '0';
    setTimeout(() => loader.remove(), 500);
  }
  initScrollAnimations();
  startTypingEffect();
});

/* ===== 다크모드 ===== */
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

// 저장된 테마 또는 시스템 설정 적용
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
  document.documentElement.classList.add('dark');
  updateThemeIcon(true);
}

themeToggle?.addEventListener('click', () => {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeIcon(isDark);
});

function updateThemeIcon(isDark) {
  if (!themeIcon) return;
  themeIcon.textContent = isDark ? '☀️' : '🌙';
}

/* ===== 타이핑 애니메이션 ===== */
const typingTexts = ['Frontend Developer', 'Full-Stack Developer', 'UI/UX 애호가', '문제 해결사'];
let typingIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingEl = document.getElementById('typing-text');

function startTypingEffect() {
  if (!typingEl) return;
  typeChar();
}

function typeChar() {
  const current = typingTexts[typingIndex];

  if (isDeleting) {
    charIndex--;
  } else {
    charIndex++;
  }

  typingEl.textContent = current.substring(0, charIndex);

  let delay = isDeleting ? 60 : 110;

  if (!isDeleting && charIndex === current.length) {
    delay = 1800; // 완성 후 대기
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    typingIndex = (typingIndex + 1) % typingTexts.length;
    delay = 300;
  }

  setTimeout(typeChar, delay);
}

/* ===== 스크롤 애니메이션 (IntersectionObserver) ===== */
function initScrollAnimations() {
  const animatedEls = document.querySelectorAll('.fade-up, .fade-in, .slide-left, .slide-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // 스킬 바 애니메이션 트리거
        const bar = entry.target.querySelector('.skill-bar-fill');
        if (bar) {
          bar.style.width = bar.dataset.width;
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animatedEls.forEach(el => observer.observe(el));

  // 스킬 바 개별 관찰
  document.querySelectorAll('.skill-bar-fill').forEach(bar => {
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.width = entry.target.dataset.width;
          }, 200);
          barObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    barObserver.observe(bar);
  });
}

/* ===== 네비게이션 활성 섹션 하이라이트 ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.remove('active', 'text-primary');
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.classList.add('active', 'text-primary');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(section => sectionObserver.observe(section));

/* ===== 모바일 햄버거 메뉴 ===== */
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle?.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// 모바일 메뉴 링크 클릭 시 닫기
mobileMenu?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

/* ===== Back to Top 버튼 ===== */
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop?.classList.remove('opacity-0', 'pointer-events-none');
    backToTop?.classList.add('opacity-100');
  } else {
    backToTop?.classList.add('opacity-0', 'pointer-events-none');
    backToTop?.classList.remove('opacity-100');
  }
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ===== 연락처 폼 ===== */
const contactForm = document.getElementById('contact-form');

contactForm?.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  const original = btn.textContent;
  btn.textContent = '전송 완료!';
  btn.disabled = true;
  btn.classList.add('bg-green-500');
  btn.classList.remove('bg-primary', 'hover:bg-primary/90');
  setTimeout(() => {
    btn.textContent = original;
    btn.disabled = false;
    btn.classList.remove('bg-green-500');
    btn.classList.add('bg-primary', 'hover:bg-primary/90');
    contactForm.reset();
  }, 3000);
});
