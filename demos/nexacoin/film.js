(() => {
  const video = document.getElementById('nexacoin-video');
  const play = document.querySelector('.play');
  const chapters = document.querySelector('.chapters');
  const scenes = [...chapters.querySelectorAll('[data-start]')];
  // Keep native controls and the direct MP4 link available without JavaScript.
  if (!video.canPlayType('video/mp4')) return;
  const revealControls = () => {
    play.hidden = true;
    video.controls = true;
  };
  function start(at) {
    revealControls();
    video.currentTime = at;
    video.play().catch(() => { video.controls = true; });
    video.focus({ preventScroll: true });
  }
  play.hidden = false;
  chapters.hidden = false;
  video.controls = false;
  play.addEventListener('click', () => start(0));
  video.addEventListener('click', () => {
    if (!video.controls) start(0);
  });
  video.addEventListener('play', revealControls);
  video.addEventListener('error', revealControls);
  video.addEventListener('ended', () => {
    play.hidden = false;
    video.controls = false;
  });
  scenes.forEach(button => button.addEventListener('click', () => {
    start(Number(button.dataset.start));
    video.scrollIntoView({block:'center', behavior:'instant'});
  }));
  video.addEventListener('timeupdate', () => {
    const t = video.currentTime;
    scenes.forEach((button, i) => {
      const from = Number(button.dataset.start);
      if (t >= from - 0.1 && t < from + 9.6) button.setAttribute('aria-current','true');
      else button.removeAttribute('aria-current');
    });
  });
})();
