(() => {
  const scenes = {
  "blue": {
    "tour": [
      "Exterior, door opening and dashboard",
      "34.3 s"
    ],
    "drive": [
      "Test drive",
      "10 s"
    ],
    "exterior": [
      "Exterior view",
      "10 s"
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

  const cabin = document.querySelector('#cabin-player');
  const frame = document.querySelector('#cabin-frame');
  const caption = document.querySelector('#cabin-caption');
  const nav = cabin.querySelector('.cabin-nav');
  const narrow = matchMedia('(max-width:760px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const holdMs = 3600;
  const luggageStills = {
    gold: 'cabins/gold-boot.webp',
    green: 'cabins/green-boot.webp'
  };
  const conceptCars = new Set(['gold', 'green', 'blue', 'red', 'ex']);
  const conceptAngles = {
    rearWide: ['rear-wide', 'Rear cabin and center armrest'],
    rearLeft: ['rear-left', 'Rear bench from the left door'],
    rearRight: ['rear-right', 'Rear bench from the right door'],
    engine: ['engine', 'Engine compartment'],
    charge: ['charge', 'EV charging port']
  };
  const conceptSrc = (car, angle) => `cabins/${car}-${conceptAngles[angle][0]}.webp`;
  const interiorOnly = ['sx', 'ex'];
  let timer;
  let activeScene = 'tour';
  let view = 0;
  let lastRenderedCar;
  let autoTour = false;

  // Keep every focus move on the same model-specific showroom composition.
  const overviewPhotos = {
    red: 'cabins/red-overview.webp',
    gold: 'inventory/tr-cabin.webp',
    sx: 'inventory/sx-cabin.webp',
    ex: 'inventory/ex-cabin.webp',
    green: 'cabins/green-overview.webp'
  };

  function interiorViews() {
    const overview = 'Full dashboard';
    const items = [
      [overview, ['overview']], ['Steering and instruments', ['driver']],
      ['Passenger dashboard', ['passengerDash']], ['Front seating', ['seats']],
      ['Cabin overview', ['overview']]
    ];
    const sequence = selectedCar === 'blue' ? [] : items.concat(narrow.matches
      ? [[overview + ' · finale', ['overview']], ['Seating · finale', ['seats']]]
      : [['Dashboard and seating', ['overview', 'seats']]]);
    if (conceptCars.has(selectedCar)) {
      const rearViews = selectedCar === 'red' ? 'Behind the seats' : 'Rear seats';
      const cabinTitle = selectedCar === 'red' ? 'Two-seat cockpit and center console'
        : selectedCar === 'blue' ? 'Rear cabin and center console' : 'Rear cabin and center armrest';
      sequence.push([cabinTitle, ['rearWide']]);
      if (narrow.matches) {
        sequence.push([rearViews + ' · left', ['rearLeft']], [rearViews + ' · right', ['rearRight']]);
      } else {
        sequence.push([rearViews + ' · both sides', ['rearLeft', 'rearRight']]);
      }
      if (selectedCar === 'ex') {
        sequence.push(['EV charging port', ['charge']]);
      } else {
        sequence.push([selectedCar === 'red' ? 'Rear engine compartment' : 'Engine compartment', ['engine']]);
      }
    }
    if (luggageStills[selectedCar]) {
      sequence.push(['Boot and luggage compartment', ['boot']]);
    }
    return sequence;
  }

  function showInterior(index, advance) {
    clearTimeout(timer);
    autoTour = advance && !reducedMotion.matches;
    video.pause();
    film.pause();
    video.hidden = true;
    cabin.hidden = false;
    activeScene = 'presentation';
    const views = interiorViews();
    view = Math.min(index, views.length - 1);
    const [title, keys] = views[view];
    const isConcept = keys.every(key => key in conceptAngles);
    const shortcut = keys.includes('boot') ? 'luggage' : keys.includes('engine') ? 'engine' : keys.includes('charge') ? 'charge' : isConcept ? 'rear' : activeScene;
    for (const choice of clips.querySelectorAll('button')) {
      choice.setAttribute('aria-pressed', String(choice.dataset.scene === shortcut));
    }
    const outgoing = !reducedMotion.matches && lastRenderedCar === selectedCar
      ? frame.querySelector('.cabin-layer:not(.cabin-outgoing)') : null;
    const layer = document.createElement('div');
    layer.className = 'cabin-layer';
    layer.append(...keys.map(key => {
      const img = new Image();
      img.dataset.angle = key;
      img.draggable = false;
      img.src = isConcept ? conceptSrc(selectedCar, key)
        : key === 'boot' ? luggageStills[selectedCar] : overviewPhotos[selectedCar];
      const angleAlt = selectedCar === 'red' && keys.length > 1
        ? (key === 'rearLeft' ? 'Cockpit from the driver side' : 'Cockpit from the passenger side')
        : conceptAngles[key]?.[1];
      img.alt = carName.textContent + ' — ' + (isConcept ? (keys.length === 1 ? title : angleAlt)
        : keys.length === 1 ? title : key === 'overview' ? 'Dashboard' : 'Front seating');
      if (isConcept) img.classList.add('cabin-concept-render');
      const pane = document.createElement('div');
      pane.className = 'cabin-pane';
      pane.append(img);
      return pane;
    }));
    frame.replaceChildren(layer);
    if (outgoing) {
      outgoing.classList.add('cabin-outgoing');
      outgoing.setAttribute('aria-hidden', 'true');
      frame.prepend(outgoing);
      outgoing.addEventListener('animationend', event => {
        if (event.target === outgoing) outgoing.remove();
      });
    }
    lastRenderedCar = selectedCar;
    caption.textContent = carName.textContent + ' · ' + title + (isConcept ? ' · Concept render' : ' · showroom concept');
    if (nav.children.length !== views.length || nav.dataset.car !== selectedCar) {
      nav.dataset.car = selectedCar;
      nav.replaceChildren(...views.map(([label], i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
        button.onclick = () => showInterior(i, false);
        return button;
      }));
    }
    Array.from(nav.children).forEach((b, i) => b.setAttribute('aria-pressed', String(i === view)));
    if (autoTour && view + 1 < views.length) timer = setTimeout(() => showInterior(view + 1, true), holdMs);
  }

  let swipeStart;
  frame.addEventListener('pointerdown', event => {
    if (event.isPrimary && event.button === 0) {
      swipeStart = {id: event.pointerId, x: event.clientX, y: event.clientY};
      frame.setPointerCapture(event.pointerId);
    }
  });
  for (const eventName of ['pointercancel', 'lostpointercapture']) {
    frame.addEventListener(eventName, () => { swipeStart = null; });
  }
  frame.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    stepInterior(event.key === 'ArrowRight' ? 1 : -1);
  });
  function stepInterior(step) {
    const count = interiorViews().length;
    showInterior((view + step + count) % count, false);
  }
  frame.addEventListener('pointerup', event => {
    if (!swipeStart || event.pointerId !== swipeStart.id) return;
    const dx = event.clientX - swipeStart.x;
    const dy = event.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(dy)) return;
    stepInterior(dx < 0 ? 1 : -1);
  });

  document.querySelector('#cabin-replay').onclick = () => showInterior(0, true);
  narrow.addEventListener('change', () => {
    if (!cabin.hidden) {
      const current = nav.querySelector('[aria-pressed="true"]')?.textContent;
      const views = interiorViews();
      let index = views.findIndex(([title]) => title === current);
      if (index < 0 && current?.includes(' · ')) {
        const group = current.split(' · ')[0];
        index = views.findIndex(([title]) => title.startsWith(group + ' · '));
      }
      showInterior(index >= 0 ? index : Math.min(view, 5), autoTour);
    }
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches && !cabin.hidden) showInterior(view, false);
  });
  video.addEventListener('ended', () => {
    if (activeScene === 'tour' || (selectedCar !== 'blue' && ['exterior', 'tailgate'].includes(activeScene))) {
      showInterior(0, true);
    }
  });

  const sceneFile = (car, scene) => `clips/${car}-${scene}${car === 'blue' && (scene === 'drive' || scene === 'exterior') ? '-dec07' : ''}`;

  function playScene(scene) {
    if (scene === 'presentation') return showInterior(0, true);
    if (conceptCars.has(selectedCar) && ['rear', 'engine', 'charge'].includes(scene)) {
      const angle = scene === 'rear' ? 'rearWide' : scene;
      const index = interiorViews().findIndex(([, keys]) => keys.includes(angle));
      if (index >= 0) showInterior(index, scene === 'rear');
      return;
    }
    if (scene === 'luggage' && luggageStills[selectedCar]) {
      return showInterior(interiorViews().length - 1, false);
    }
    lastRenderedCar = undefined;
    clearTimeout(timer);
    autoTour = false;
    activeScene = scene;
    video.hidden = false;
    cabin.hidden = true;
    for (const button of clips.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.scene === scene));
    }
    const source = `${sceneFile(selectedCar, scene)}.mp4`;
    video.poster = `${sceneFile(selectedCar, scene)}.webp`;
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
    clips.replaceChildren(...Object.entries(scenes[selectedCar] || {}).map(([scene, [title, duration]]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'clip-choice';
      button.dataset.scene = scene;
      button.setAttribute('aria-pressed', String(scene === 'tour'));
      const thumb = document.createElement('img');
      thumb.src = `${sceneFile(selectedCar, scene)}.webp`;
      thumb.alt = '';
      const name = document.createElement('span');
      name.textContent = title;
      const time = document.createElement('small');
      time.textContent = duration;
      button.append(thumb, name, time);
      return button;
    }));
    if (selectedCar !== 'blue') {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'clip-choice';
      button.dataset.scene = 'presentation';
      button.setAttribute('aria-pressed', 'false');
      const thumb = new Image();
      thumb.src = overviewPhotos[selectedCar];
      thumb.alt = '';
      button.append(thumb, document.createTextNode('Explore the interior'));
      clips.append(button);
    }
    if (conceptCars.has(selectedCar)) {
      const cabinShortcut = selectedCar === 'red' ? 'Explore the two-seat cockpit' : 'Explore rear seats';
      const engineShortcut = selectedCar === 'red' ? 'Inspect rear engine bay' : 'Inspect engine bay';
      const finalShortcut = selectedCar === 'ex' ? ['charge', 'charge', 'Inspect EV charging port'] : ['engine', 'engine', engineShortcut];
      for (const [scene, key, title] of [['rear', 'rearWide', cabinShortcut], finalShortcut]) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'clip-choice';
        button.dataset.scene = scene;
        button.setAttribute('aria-pressed', 'false');
        const thumb = new Image();
        thumb.src = conceptSrc(selectedCar, key);
        thumb.alt = '';
        thumb.loading = 'lazy';
        const label = document.createElement('span');
        label.textContent = title;
        const kind = document.createElement('small');
        kind.textContent = 'Concept render';
        button.append(thumb, label, kind);
        clips.append(button);
      }
    }
    if (luggageStills[selectedCar]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'clip-choice';
      button.dataset.scene = 'luggage';
      button.setAttribute('aria-pressed', 'false');
      const thumb = new Image();
      thumb.src = luggageStills[selectedCar];
      thumb.alt = '';
      const title = document.createElement('span');
      title.textContent = 'Inspect luggage space';
      const kind = document.createElement('small');
      kind.textContent = 'Photo';
      button.append(thumb, title, kind);
      clips.append(button);
    }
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
    playScene(interiorOnly.includes(selectedCar) ? 'presentation' : 'tour');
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
  film.addEventListener('play', () => { clearTimeout(timer); video.pause(); });
})();
