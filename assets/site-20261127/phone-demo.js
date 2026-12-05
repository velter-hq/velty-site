(() => {
  const screen = document.querySelector('.phone-card .hp-screen');
  const home = screen && screen.querySelector('.hp-home');
  if (!home || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const video = screen.querySelector('video');
  const PAUSE_MS = 12000;
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  function cycle() {
    timers.forEach(clearTimeout); timers = [];
    screen.classList.add('is-home', 'is-restart');
    screen.classList.remove('is-tap');
    later(() => screen.classList.add('is-tap'), 1400);
    later(() => {
      if (video) { video.currentTime = 0; video.play().catch(() => {}); }
      screen.classList.remove('is-restart');
      screen.classList.remove('is-home');
    }, 2000);
    later(cycle, 2000 + PAUSE_MS);
  }
  const io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!timers.length) cycle(); }
    else { timers.forEach(clearTimeout); timers = []; }
  }, { threshold: .3 });
  io.observe(screen);
})();
