(() => {
  const screen = document.querySelector('.phone-card .hp-screen');
  const home = screen && screen.querySelector('.hp-home');
  if (!home || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const video = screen.querySelector('video');
  const count = screen.querySelector('.hp-count');
  const PAUSE_S = 15;
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const stop = () => { timers.forEach(clearTimeout); timers = []; };
  function cycle() {
    stop();
    screen.classList.add('is-home');
    screen.classList.remove('is-tap', 'is-counting');
    if (count) count.textContent = PAUSE_S;
    later(() => screen.classList.add('is-tap'), 1400);
    later(() => {
      if (video) { video.currentTime = 0; video.play().catch(() => {}); }
      screen.classList.remove('is-home');
      void screen.offsetWidth;
      screen.classList.add('is-counting');
      for (let s = 1; s <= PAUSE_S; s++) later(() => { if (count) count.textContent = PAUSE_S - s; }, s * 1000);
    }, 2000);
    later(cycle, 2000 + PAUSE_S * 1000 + 600);
  }
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!timers.length) cycle(); } else stop();
  }, { threshold: .3 }).observe(screen);
})();
