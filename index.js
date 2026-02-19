// スクロールプログレスバー
window.addEventListener('scroll', () => {
  const scrollTop = window.pageYOffset;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / docHeight) * 100;
  document.getElementById('scrollProgress').style.width = scrollPercent + '%';
});

// スクロールアニメーション
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// ページ読み込み時にアニメーション要素を監視
document.addEventListener('DOMContentLoaded', () => {
  const scrollElements = document.querySelectorAll('.scroll-reveal');
  scrollElements.forEach((el) => {
    observer.observe(el);
  });

  // ナビゲーションのスムーズスクロール
  document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const navHeight = document.querySelector('nav').offsetHeight;
        const targetPosition = target.offsetTop - navHeight;
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ギャラリー：無限スクロール用にカードを複製（2周分でシームレスにループ）
  const galleryRow = document.querySelector('.gallery-row');
  if (galleryRow) {
    const cards = Array.from(galleryRow.querySelectorAll('.gallery-card'));
    const count = cards.length;
    for (let i = 0; i < count; i++) {
      const clone = cards[i].cloneNode(true);
      clone.classList.add('visible'); // 複製カードはアニメーション済みとして表示
      galleryRow.appendChild(clone);
    }
  }
});
