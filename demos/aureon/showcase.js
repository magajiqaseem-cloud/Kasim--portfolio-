(() => {
  const scenes = {
  "blue": {
    "tour": [
      "Exterior, door opening and dashboard",
      "34.3 s"
    ],
    "drive": [
      "Test drive",
      "6.9 s"
    ],
    "exterior": [
      "Exterior view",
      "4.7 s"
    ]
  },
  "gold": {
    "tour": [
      "Exterior, open tailgate and cabin",
      "14.9 s"
    ],
    "desert-drive": [
      "Desert Test Drive",
      "9.5 s"
    ],
    "drive": [
      "Test drive",
      "10.5 s"
    ],
    "exterior": [
      "Exterior view",
      "5.8 s"
    ],
    "tailgate": [
      "Tailgate detail",
      "2.0 s"
    ],
    "interior": [
      "Interior detail",
      "3.6 s"
    ]
  },
  "red": {
    "tour": [
      "Sports car exterior, doors and cockpit",
      "19.5 s"
    ],
    "exterior": [
      "Exterior view",
      "11.4 s"
    ],
    "interior": [
      "Interior detail",
      "3.3 s"
    ]
  },
  "green": {
    "tour": [
      "SUV exterior, doors and cabin",
      "12.3 s"
    ],
    "drive": [
      "Test drive",
      "6.9 s"
    ],
    "exterior": [
      "Exterior view",
      "4.3 s"
    ],
    "tailgate": [
      "Tailgate detail",
      "1.3 s"
    ],
    "interior": [
      "Interior detail",
      "3.5 s"
    ],
    "cabin": [
      "Cabin close-up",
      "12.3 s"
    ]
  }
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
    video.poster = `clips/${selectedCar}-${scene}.webp`;
    video.setAttribute('aria-label', `${carName.textContent} — ${scenes[selectedCar][scene][0]}`);
    video.classList.remove('is-changing');
    status.textContent = '';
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

  function renderClips() {
    clips.replaceChildren(...Object.entries(scenes[selectedCar]).map(([scene, [title, duration]]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'clip-choice';
      button.dataset.scene = scene;
      button.setAttribute('aria-pressed', String(scene === 'tour'));
      const thumb = document.createElement('img');
      thumb.src = `clips/${selectedCar}-${scene}.webp`;
      thumb.alt = '';
      const name = document.createElement('span');
      name.textContent = title;
      const time = document.createElement('small');
      time.textContent = duration;
      button.append(thumb, name, time);
      return button;
    }));
  }
  renderClips();

  cars.addEventListener('click', event => {
    const selected = event.target.closest('button[data-car]');
    if (!selected) return;
    if (selected.dataset.car !== selectedCar) {
      selectedCar = selected.dataset.car;
      carName.textContent = selected.textContent;
      for (const button of cars.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', String(button === selected));
      }
      renderClips();
    }
    playScene('tour');
  });

  clips.addEventListener('click', event => {
    const button = event.target.closest('button[data-scene]');
    if (button) playScene(button.dataset.scene);
  });

  for (const button of document.querySelectorAll('[data-fullscreen]')) {
    const player = document.getElementById(button.dataset.fullscreen);
    const standardFullscreen = document.fullscreenEnabled && player.requestFullscreen;
    if (!standardFullscreen && !player.webkitEnterFullscreen) continue;
    button.hidden = false;
    button.addEventListener('click', () => {
      if (standardFullscreen) {
        player.requestFullscreen().catch(() => player.focus());
      } else if (player.readyState) {
        player.webkitEnterFullscreen();
      } else {
        player.addEventListener('loadedmetadata', () => player.webkitEnterFullscreen(), { once: true });
        player.load();
      }
    });
  }

  video.addEventListener('playing', () => video.classList.add('is-changing'));
  video.addEventListener('play', () => film.pause());
  film.addEventListener('play', () => video.pause());
})();
