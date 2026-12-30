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

// 손그림 움직임 (로고 필기, 색연필 선, 장식)
(() => {
  const root = document.documentElement;
  if (!root.classList.contains('logo-wait') || !('IntersectionObserver' in window)) {
    root.classList.remove('logo-wait');
    return;
  }

  // 장식: 화면에 보일 때만 재생
  const doodles = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.target.classList.contains('mo-draw')) { // 밑줄은 한 번만
        if (e.isIntersecting) { e.target.classList.add('play'); doodles.unobserve(e.target); }
      } else e.target.classList.toggle('play', e.isIntersecting);
    }
  });
  document.querySelectorAll('[class*="mo-"]').forEach((el) => doodles.observe(el));

  // 퍼소나 카드, 저니맵: 화면에 들어오면 한 번만 등장
  const enter = (trigger, target, bottom) => {
    target.classList.add('wait');
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      target.classList.replace('wait', 'in');
    }, { rootMargin: `0px 0px -${bottom}% 0px` }); // 화면 아래에서 이만큼 올라오면 시작
    io.observe(trigger);
  };
  document.querySelectorAll('.persona-card').forEach((card) => enter(card, card, 20));
  enter(document.querySelector('.row-emotion'), document.querySelector('.journey-map'), 35);

  // 로고가 다 써진 다음, 색연필 끝이 화면에 들어오면 선을 긋기
  const intro = document.querySelector('.intro');
  const crayon = document.querySelector('.crayon');
  intro.classList.add('line-ready');
  const drawLine = () => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      intro.classList.replace('line-ready', 'line-go');
    }, { threshold: 0.9 });
    io.observe(crayon);
  };
  crayon.addEventListener('animationend', (e) => {
    if (e.animationName === 'crayon-move') intro.classList.remove('line-go');
  });

  // 로고 필기
  const logo = document.querySelector('.logo-write');
  const paths = logo.querySelectorAll('path');
  const done = () => { root.classList.remove('logo-wait'); logo.classList.remove('go'); drawLine(); };
  logo.querySelector('img').decode().then(() => {
    logo.classList.add('go');
    paths[paths.length - 1].addEventListener('animationend', done, { once: true });
  }).catch(done);
})();
