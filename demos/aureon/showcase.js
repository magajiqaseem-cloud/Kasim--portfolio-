(() => {
  const scenes = {
    blue: ['exterior', 'drive'],
    gold: ['exterior', 'tailgate', 'interior', 'drive'],
    red: ['exterior', 'interior'],
    green: ['exterior', 'interior', 'drive']
  };
  const labels = {
    exterior: 'Exterior',
    interior: 'Interior',
    tailgate: 'Tailgate opening',
    drive: 'Test drive'
  };
  const cars = document.querySelector('#showcase-cars');
  const clips = document.querySelector('#showcase-clips');
  const carName = document.querySelector('#showcase-car-name');
  const status = document.querySelector('#showcase-status');
  const video = document.querySelector('#showcase-video');
  const film = document.querySelector('#kedg-film-video');
  let selectedCar = 'blue';

  function playScene(scene) {
    for (const button of clips.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.scene === scene));
    }
    const source = `clips/${selectedCar}-${scene}.mp4`;
    video.poster = scene === 'exterior' ? `clips/${selectedCar}.webp` : '';
    video.setAttribute('aria-label', `${carName.textContent} — ${labels[scene]}`);
    video.classList.remove('is-changing');
    status.textContent = labels[scene];
    if (video.getAttribute('src') !== source) {
      video.src = source;
    } else if (video.ended) {
      video.currentTime = 0;
    }
    video.play().catch(() => {
      if (video.getAttribute('src') === source && video.error) {
        status.textContent = 'This clip is unavailable. Choose another scene or watch the full film.';
      }
    });
  }

  cars.addEventListener('click', event => {
    const selected = event.target.closest('button[data-car]');
    if (!selected) return;
    if (selected.dataset.car !== selectedCar) {
      selectedCar = selected.dataset.car;
      carName.textContent = selected.textContent;
      for (const button of cars.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button === selected));
      }
      clips.replaceChildren(...scenes[selectedCar].map(scene => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'btn btn-l btn-s';
        button.dataset.scene = scene;
        button.textContent = labels[scene];
        return button;
      }));
    }
    playScene('exterior');
  });

  clips.addEventListener('click', event => {
    const button = event.target.closest('button[data-scene]');
    if (button) playScene(button.dataset.scene);
  });

  video.addEventListener('playing', () => video.classList.add('is-changing'));
  video.addEventListener('play', () => film.pause());
  film.addEventListener('play', () => video.pause());
})();
