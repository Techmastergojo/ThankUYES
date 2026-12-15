(() => {
  const slides = Array.from(document.querySelectorAll('.slide-section'));
  const slideNames = [
    'Cover',
    'Together',
    'Irfan Waleed',
    'Sir Arshad',
    'Mam Farha',
    'Sir Husnain',
    'Sir Haider',
    'Mam Vareesha',
    'Mam Rameen',
    'Closing'
  ];

  const presentToggle = document.getElementById('present-toggle');
  const startBtn = document.getElementById('start-presentation-btn');
  const replayBtn = document.getElementById('replay-presentation-btn');
  const presenterBar = document.getElementById('presenter-bar');
  const prevBtn = document.getElementById('prev-slide-btn');
  const nextBtn = document.getElementById('next-slide-btn');
  const exitBtn = document.getElementById('exit-presentation-btn');
  const labelEl = document.getElementById('presenter-label');
  const countEl = document.getElementById('presenter-count');

  let isPresenting = false;
  let currentSlide = 0;

  function renderSlide(index) {
    currentSlide = Math.max(0, Math.min(index, slides.length - 1));
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active-slide', i === currentSlide);
    });
    labelEl.textContent = slideNames[currentSlide] || 'Slide';
    countEl.textContent = `${currentSlide + 1} / ${slides.length}`;
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;
  }

  function enterPresentation(startAt = 0) {
    isPresenting = true;
    document.body.classList.add('presentation-mode');
    presenterBar.hidden = false;
    presentToggle.setAttribute('aria-pressed', 'true');
    renderSlide(startAt);
  }

  function exitPresentation() {
    const activeSection = slides[currentSlide];
    isPresenting = false;
    document.body.classList.remove('presentation-mode');
    presenterBar.hidden = true;
    presentToggle.setAttribute('aria-pressed', 'false');
    slides.forEach((slide) => slide.classList.remove('is-active-slide'));
    if (activeSection) {
      activeSection.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }

  presentToggle.addEventListener('click', () => {
    if (isPresenting) {
      exitPresentation();
    } else {
      enterPresentation(0);
    }
  });

  startBtn.addEventListener('click', () => {
    enterPresentation(1);
  });

  replayBtn.addEventListener('click', () => {
    enterPresentation(0);
  });

  prevBtn.addEventListener('click', () => {
    renderSlide(currentSlide - 1);
  });

  nextBtn.addEventListener('click', () => {
    renderSlide(currentSlide + 1);
  });

  exitBtn.addEventListener('click', exitPresentation);

  document.querySelectorAll('[data-slide-jump]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (!isPresenting) return;
      event.preventDefault();
      const targetIndex = Number(link.getAttribute('data-slide-jump'));
      if (!Number.isNaN(targetIndex)) {
        renderSlide(targetIndex);
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (!isPresenting) return;
    if (event.key === 'ArrowRight' || event.key === ' ') {
      event.preventDefault();
      renderSlide(currentSlide + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      renderSlide(currentSlide - 1);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      exitPresentation();
    }
  });
})();
