// 스크롤하면 글과 카드가 부드럽게 나타나는 효과
(() => {
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('on');
      io.unobserve(e.target);
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));
})();

// 맨 위로 버튼: 한 화면 이상 내려가면 나타납니다
(() => {
  const btn = document.querySelector('.to-top');
  const update = () => btn.classList.toggle('show', window.scrollY > window.innerHeight);
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  btn.addEventListener('click', () => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
  update();
})();
