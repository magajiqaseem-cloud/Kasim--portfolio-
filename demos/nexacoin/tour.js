(() => {
  const tour = document.querySelector('#tour');
  if (!tour || !tour.showModal) return;
  const entry = document.querySelector('.tour-link');
  const stage = tour.querySelector('.tour-screen');
  const slide = [...stage.querySelectorAll('img')];
  const dots = [...tour.querySelectorAll('.tour-dots button')];
  const toggle = tour.querySelector('.tour-toggle');
  const copy = tour.querySelector('.tour-copy');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let position = 0;
  let cycling = false;
  let clock;
  let down;

  function schedule() {
    clearTimeout(clock);
    if (cycling && tour.open && !document.hidden) {
      clock = setTimeout(() => show(position + 1), 4800);
    }
  }
  function play(value) {
    cycling = value;
    toggle.textContent = value ? 'Pause tour' : 'Play tour';
    copy.setAttribute('aria-live', value ? 'off' : 'polite');
    schedule();
  }
  function show(index, manual = false) {
    if (manual) play(false);
    position = (index + slide.length) % slide.length;
    const current = slide[position];
    slide.forEach((image, i) => {
      image.setAttribute('aria-hidden', String(i !== position));
      if (i === position) dots[i].setAttribute('aria-current', 'true');
      else dots[i].removeAttribute('aria-current');
    });
    tour.querySelector('.tour-count').textContent = [position + 1, slide.length]
      .map(n => String(n).padStart(2, '0')).join(' / ');
    copy.querySelector('h2').textContent = current.dataset.title;
    copy.querySelector('p').textContent = current.dataset.description;
    schedule();
  }
  function openTour() {
    if (tour.open) return;
    document.querySelector('#nexacoin-video').pause();
    slide.forEach(img => { if (!img.hasAttribute('src')) img.src = img.dataset.src; });
    show(0);
    tour.showModal();
    play(!reduced.matches);
  }
  function sync() {
    if (location.hash === '#tour') openTour();
    else if (tour.open) tour.close();
  }
  entry.hidden = false;
  entry.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    history.pushState({nexacoinTour: true}, '', '#tour');
    openTour();
  });
  window.addEventListener('hashchange', sync);
  tour.querySelector('.tour-close').addEventListener('click', () => tour.close());
  tour.addEventListener('close', () => {
    if (tour.open) return;
    play(false);
    if (location.hash === '#tour') {
      if (history.state?.nexacoinTour) history.back();
      else history.replaceState(null, '', location.pathname + location.search);
    }
    entry.focus({preventScroll: true});
  });
  tour.querySelector('.previous').addEventListener('click', () => show(position - 1, true));
  tour.querySelector('.next').addEventListener('click', () => show(position + 1, true));
  dots.forEach((btn, i) => btn.addEventListener('click', () => show(i, true)));
  toggle.addEventListener('click', () => play(!cycling));
  tour.addEventListener('keydown', e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    show(position + (e.key === 'ArrowRight' ? 1 : -1), true);
  });
  stage.addEventListener('pointerdown', e => {
    if (!e.isPrimary) return;
    stage.setPointerCapture(e.pointerId);
    down = [e.clientX, e.clientY];
  });
  stage.addEventListener('pointercancel', () => { down = null; });
  stage.addEventListener('pointerup', e => {
    if (!down || !e.isPrimary) return;
    const dx = e.clientX - down[0];
    const dy = e.clientY - down[1];
    down = null;
    if (Math.abs(dx) > 32 && Math.abs(dx) > Math.abs(dy) * 1.25) show(position + (dx < 0 ? 1 : -1), true);
  });
  document.addEventListener('visibilitychange', schedule);
  sync();
})();
