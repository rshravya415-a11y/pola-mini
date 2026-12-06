(function () {
  const STEPS = ['welcome', 'filters', 'settings', 'booth', 'result'];

  const state = {
    currentView: 'welcome',
    selectedFilter: 'noir',
    photoCount: 4,
    capturedPhotos: [],
    stream: null,
    isCapturing: false,
    captureAbortId: 0,
    stripNote: 'a little moment',
    stripTone: 'ivory',
  };

  // DOM References
  const views = {};
  STEPS.forEach((step) => {
    views[step] = document.getElementById(`view-${step}`);
  });

  const stepItems = Array.from(document.querySelectorAll('#step-tracker .step-item'));
  const brandHomeBtn = document.getElementById('brand-home-btn');

  // Landing
  const startBtn = document.getElementById('start-btn');

  // Filters
  const filterGrid = document.getElementById('filter-grid');
  const sampleCanvas = document.getElementById('filter-sample-canvas');
  const selectedFilterBadge = document.getElementById('selected-filter-badge');
  const selectedFilterName = document.getElementById('selected-filter-name');
  const selectedFilterDesc = document.getElementById('selected-filter-desc');
  const filtersBackBtn = document.getElementById('filters-back-btn');
  const filtersNextBtn = document.getElementById('filters-next-btn');

  // Settings
  const stripOptionButtons = Array.from(document.querySelectorAll('.strip-option'));
  const summaryFilterLabel = document.getElementById('summary-filter-label');
  const summaryCountLabel = document.getElementById('summary-count-label');
  const settingsBackBtn = document.getElementById('settings-back-btn');
  const settingsNextBtn = document.getElementById('settings-next-btn');

  // Booth
  const webcamVideo = document.getElementById('webcam-video');
  const filterTintOverlay = document.getElementById('filter-tint-overlay');
  const cameraPermissionOverlay = document.getElementById('camera-permission-overlay');
  const permissionHeading = document.getElementById('permission-heading');
  const permissionMessage = document.getElementById('permission-message');
  const enableCameraBtn = document.getElementById('enable-camera-btn');
  const uploadFallbackInput = document.getElementById('upload-fallback-input');
  const countdownOverlay = document.getElementById('countdown-overlay');
  const countdownPoseLabel = document.getElementById('countdown-pose-label');
  const countdownNumber = document.getElementById('countdown-number');
  const developingOverlay = document.getElementById('developing-overlay');
  const shutterFlash = document.getElementById('shutter-flash');
  const boothBackBtn = document.getElementById('booth-back-btn');
  const startCaptureBtn = document.getElementById('start-capture-btn');
  const startCaptureLabel = document.getElementById('start-capture-label');
  const boothStatusTag = document.getElementById('booth-status-tag');
  const boothFilterNote = document.getElementById('booth-filter-note');
  const boothSlotList = document.getElementById('booth-slot-list');

  // Result
  const finalStripCanvas = document.getElementById('final-strip-canvas');
  const stripNoteInput = document.getElementById('strip-note-input');
  const toneButtons = Array.from(document.querySelectorAll('.tone-btn'));
  const resultFilterLabel = document.getElementById('result-filter-label');
  const resultCountLabel = document.getElementById('result-count-label');
  const downloadStripBtn = document.getElementById('download-strip-btn');
  const retakeBtn = document.getElementById('retake-btn');
  const startAgainBtn = document.getElementById('start-again-btn');
  const downloadFeedback = document.getElementById('download-feedback');

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  function stopCamera() {
    state.captureAbortId += 1;
    state.isCapturing = false;
    if (state.stream) {
      state.stream.getTracks().forEach((track) => track.stop());
      state.stream = null;
    }
    if (webcamVideo) {
      webcamVideo.srcObject = null;
    }
    countdownOverlay.hidden = true;
    developingOverlay.hidden = true;
  }

  function navigateTo(targetStep) {
    if (state.currentView === 'booth' && targetStep !== 'booth') {
      stopCamera();
    }

    state.currentView = targetStep;

    STEPS.forEach((step) => {
      views[step].classList.toggle('is-active', step === targetStep);
    });

    const activeIndex = STEPS.indexOf(targetStep);
    stepItems.forEach((item) => {
      const idx = STEPS.indexOf(item.dataset.step);
      item.classList.toggle('is-active', idx === activeIndex);
      item.classList.toggle('is-done', idx < activeIndex);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (targetStep === 'filters') {
      updateFilterPreview();
    } else if (targetStep === 'settings') {
      updateSettingsUI();
    } else if (targetStep === 'booth') {
      enterBooth();
    } else if (targetStep === 'result') {
      renderFinalResult();
    }
  }

  // ==================== FILTER SELECTION ====================
  function buildFilterCards() {
    filterGrid.innerHTML = '';
    window.PolaFilters.list.forEach((filter) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'filter-card' + (filter.id === state.selectedFilter ? ' is-selected' : '');
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', String(filter.id === state.selectedFilter));
      btn.dataset.filterId = filter.id;

      btn.innerHTML = `
        <div class="filter-card-top">
          <span class="filter-swatch" style="background: ${filter.swatch};"></span>
          <span class="filter-code">${filter.code}</span>
        </div>
        <h3 class="filter-name">${filter.name}</h3>
        <p class="filter-note">${filter.desc}</p>
      `;

      btn.addEventListener('click', () => {
        state.selectedFilter = filter.id;
        updateFilterSelectionCards();
        updateFilterPreview();
      });

      filterGrid.appendChild(btn);
    });
  }

  function updateFilterSelectionCards() {
    const cards = filterGrid.querySelectorAll('.filter-card');
    cards.forEach((card) => {
      const selected = card.dataset.filterId === state.selectedFilter;
      card.classList.toggle('is-selected', selected);
      card.setAttribute('aria-checked', String(selected));
    });
  }

  function updateFilterPreview() {
    const filter = window.PolaFilters.get(state.selectedFilter);
    selectedFilterBadge.textContent = filter.name.toUpperCase();
    selectedFilterName.textContent = filter.name;
    selectedFilterDesc.textContent = filter.desc;
    window.PolaFilters.drawSamplePreview(sampleCanvas, filter.id);
  }

  // ==================== PHOTO SETTINGS ====================
  function updateSettingsUI() {
    const filter = window.PolaFilters.get(state.selectedFilter);
    summaryFilterLabel.textContent = filter.name;
    summaryCountLabel.textContent = `${state.photoCount} Photos`;

    stripOptionButtons.forEach((btn) => {
      const count = Number(btn.dataset.count);
      const selected = count === state.photoCount;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-checked', String(selected));
    });
  }

  // ==================== PHOTOBOOTH ====================
  function renderBoothSlots() {
    boothSlotList.innerHTML = '';
    for (let i = 0; i < state.photoCount; i += 1) {
      const slot = document.createElement('div');
      slot.className = 'film-slot';
      const photoUrl = state.capturedPhotos[i];
      if (photoUrl) {
        const img = document.createElement('img');
        img.src = photoUrl;
        img.alt = `Captured pose ${i + 1}`;
        slot.appendChild(img);
      } else {
        const label = document.createElement('span');
        label.className = 'film-slot-num';
        label.textContent = `FRAME 0${i + 1}`;
        slot.appendChild(label);
      }
      boothSlotList.appendChild(slot);
    }
    boothStatusTag.textContent = `READY · ${state.capturedPhotos.length} / ${state.photoCount}`;
  }

  function applyLiveViewfinderFilter() {
    const filter = window.PolaFilters.get(state.selectedFilter);
    webcamVideo.style.filter = filter.cssFilter;
    filterTintOverlay.style.backgroundColor = filter.tintColor;
    filterTintOverlay.style.mixBlendMode = filter.tintBlend;
    boothFilterNote.textContent = `Film: ${filter.name}`;
  }

  async function requestCameraStream() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cameraPermissionOverlay.hidden = false;
      permissionHeading.textContent = 'Webcam unavailable here';
      permissionMessage.textContent =
        'Your browser does not expose camera access in this context. You can upload photos below to build your vintage strip instead.';
      startCaptureBtn.disabled = true;
      return false;
    }

    try {
      permissionHeading.textContent = 'Opening the studio lens…';
      permissionMessage.textContent = 'Please accept the camera prompt in your browser.';
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 960 },
          },
          audio: false,
        });
      } catch (constraintErr) {
        if (constraintErr && (constraintErr.name === 'OverconstrainedError' || constraintErr.name === 'NotFoundError')) {
          stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        } else {
          throw constraintErr;
        }
      }

      // If user navigated away while awaiting permission, clean up immediately
      if (state.currentView !== 'booth') {
        stream.getTracks().forEach((t) => t.stop());
        return false;
      }

      state.stream = stream;
      webcamVideo.srcObject = stream;
      await new Promise((resolve) => {
        if (webcamVideo.readyState >= 1 && webcamVideo.videoWidth > 0) {
          resolve();
          return;
        }
        const onReady = () => {
          webcamVideo.removeEventListener('loadedmetadata', onReady);
          resolve();
        };
        webcamVideo.addEventListener('loadedmetadata', onReady);
        setTimeout(resolve, 1200);
      });
      await webcamVideo.play().catch(() => {});
      cameraPermissionOverlay.hidden = true;
      startCaptureBtn.disabled = false;
      return true;
    } catch (err) {
      cameraPermissionOverlay.hidden = false;
      permissionHeading.textContent = 'Camera permission paused';
      permissionMessage.textContent =
        'No worries—grant camera permission and click Allow Camera, or upload your own photos to create your Pola Mini strip.';
      startCaptureBtn.disabled = true;
      return false;
    }
  }

  function enterBooth() {
    state.capturedPhotos = [];
    state.isCapturing = false;
    countdownOverlay.hidden = true;
    developingOverlay.hidden = true;
    startCaptureLabel.textContent = `TAKE ${state.photoCount} PHOTOS`;
    startCaptureBtn.disabled = !state.stream;
    applyLiveViewfinderFilter();
    renderBoothSlots();

    if (!state.stream) {
      cameraPermissionOverlay.hidden = false;
      requestCameraStream();
    } else {
      cameraPermissionOverlay.hidden = true;
      startCaptureBtn.disabled = false;
    }
  }

  function triggerShutterEffect() {
    window.PolaAudio.playShutter();
    shutterFlash.classList.remove('is-flashing');
    void shutterFlash.offsetWidth;
    shutterFlash.classList.add('is-flashing');
  }

  function captureSingleFrameFromVideo() {
    const captureW = 1200;
    const captureH = 900; // crisp 4:3
    const canvas = document.createElement('canvas');
    canvas.width = captureW;
    canvas.height = captureH;
    const ctx = canvas.getContext('2d');

    const vw = webcamVideo.videoWidth || 1280;
    const vh = webcamVideo.videoHeight || 960;
    const videoAspect = vw / vh;
    const targetAspect = captureW / captureH;

    let sx = 0;
    let sy = 0;
    let sw = vw;
    let sh = vh;

    if (videoAspect > targetAspect) {
      sw = vh * targetAspect;
      sx = (vw - sw) / 2;
    } else {
      sh = vw / targetAspect;
      sy = (vh - sh) / 2;
    }

    // Mirror horizontally to match the photobooth viewfinder
    ctx.save();
    ctx.translate(captureW, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(webcamVideo, sx, sy, sw, sh, 0, 0, captureW, captureH);
    ctx.restore();

    window.PolaFilters.applyToCanvas(ctx, captureW, captureH, state.selectedFilter);
    return canvas.toDataURL('image/png');
  }

  async function runCaptureSequence() {
    if (state.isCapturing || !state.stream) return;

    state.isCapturing = true;
    const myAbortId = ++state.captureAbortId;
    state.capturedPhotos = [];
    renderBoothSlots();

    startCaptureBtn.disabled = true;
    boothBackBtn.disabled = true;

    for (let pose = 0; pose < state.photoCount; pose += 1) {
      if (state.captureAbortId !== myAbortId) return;

      const slots = boothSlotList.querySelectorAll('.film-slot');
      slots.forEach((s, idx) => s.classList.toggle('is-active', idx === pose));

      countdownOverlay.hidden = false;
      countdownPoseLabel.textContent = `POSE ${pose + 1} OF ${state.photoCount}`;

      for (let sec = 3; sec >= 1; sec -= 1) {
        if (state.captureAbortId !== myAbortId) return;
        countdownNumber.textContent = String(sec);
        window.PolaAudio.playTick();
        await sleep(920);
      }

      if (state.captureAbortId !== myAbortId) return;
      countdownOverlay.hidden = true;
      triggerShutterEffect();

      const photoDataUrl = captureSingleFrameFromVideo();
      state.capturedPhotos.push(photoDataUrl);
      renderBoothSlots();
      boothStatusTag.textContent = `CAPTURED · ${state.capturedPhotos.length} / ${state.photoCount}`;

      if (pose < state.photoCount - 1) {
        await sleep(750);
      }
    }

    if (state.captureAbortId !== myAbortId) return;
    developingOverlay.hidden = false;
    await sleep(850);

    if (state.captureAbortId !== myAbortId) return;
    developingOverlay.hidden = true;
    state.isCapturing = false;
    startCaptureBtn.disabled = false;
    boothBackBtn.disabled = false;
    navigateTo('result');
  }

  // Fallback upload handler if user has no camera or prefers uploading photos
  function handleUploadedPhotos(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'));
    if (!files.length) return;

    const chosen = [];
    for (let i = 0; i < state.photoCount; i += 1) {
      chosen.push(files[i % files.length]);
    }

    Promise.all(
      chosen.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = () => {
              const img = new Image();
              img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = 1200;
                canvas.height = 900;
                const ctx = canvas.getContext('2d');
                const imgAspect = img.width / img.height;
                const targetAspect = 1200 / 900;
                let sx = 0;
                let sy = 0;
                let sw = img.width;
                let sh = img.height;
                if (imgAspect > targetAspect) {
                  sw = img.height * targetAspect;
                  sx = (img.width - sw) / 2;
                } else {
                  sh = img.width / targetAspect;
                  sy = (img.height - sh) / 2;
                }
                ctx.drawImage(img, sx, sy, sw, sh, 0, 0, 1200, 900);
                window.PolaFilters.applyToCanvas(ctx, 1200, 900, state.selectedFilter);
                resolve(canvas.toDataURL('image/png'));
              };
              img.src = reader.result;
            };
            reader.readAsDataURL(file);
          })
      )
    ).then((processedPhotos) => {
      state.capturedPhotos = processedPhotos;
      uploadFallbackInput.value = '';
      navigateTo('result');
    });
  }

  // ==================== RESULT STRIP ====================
  async function renderFinalResult() {
    const filter = window.PolaFilters.get(state.selectedFilter);
    resultFilterLabel.textContent = filter.name;
    resultCountLabel.textContent = String(state.photoCount);
    downloadFeedback.textContent = '';

    await window.PolaStrip.render(finalStripCanvas, {
      photos: state.capturedPhotos,
      filterName: filter.name,
      note: state.stripNote,
      tone: state.stripTone,
    });
  }

  // ==================== EVENT BINDINGS ====================
  function bindEvents() {
    brandHomeBtn.addEventListener('click', () => {
      navigateTo('welcome');
    });

    // Landing
    startBtn.addEventListener('click', () => {
      navigateTo('filters');
    });

    // Filters
    filtersBackBtn.addEventListener('click', () => {
      navigateTo('welcome');
    });
    filtersNextBtn.addEventListener('click', () => {
      navigateTo('settings');
    });

    // Settings
    stripOptionButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.photoCount = Number(btn.dataset.count);
        updateSettingsUI();
      });
    });

    settingsBackBtn.addEventListener('click', () => {
      navigateTo('filters');
    });
    settingsNextBtn.addEventListener('click', () => {
      navigateTo('booth');
    });

    // Booth
    enableCameraBtn.addEventListener('click', () => {
      requestCameraStream();
    });

    uploadFallbackInput.addEventListener('change', (e) => {
      handleUploadedPhotos(e.target.files);
    });

    boothBackBtn.addEventListener('click', () => {
      navigateTo('settings');
    });

    startCaptureBtn.addEventListener('click', () => {
      runCaptureSequence();
    });

    // Result
    stripNoteInput.addEventListener('input', (e) => {
      state.stripNote = e.target.value;
      renderFinalResult();
    });

    toneButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.stripTone = btn.dataset.tone;
        toneButtons.forEach((b) => b.classList.toggle('is-selected', b === btn));
        renderFinalResult();
      });
    });

    downloadStripBtn.addEventListener('click', async () => {
      downloadStripBtn.disabled = true;
      try {
        const file = await window.PolaStrip.downloadPng(finalStripCanvas);
        downloadFeedback.textContent = `Saved ${file} — ready to keep & share`;
      } finally {
        downloadStripBtn.disabled = false;
      }
    });

    retakeBtn.addEventListener('click', () => {
      state.capturedPhotos = [];
      navigateTo('booth');
    });

    startAgainBtn.addEventListener('click', () => {
      stopCamera();
      state.selectedFilter = 'noir';
      state.photoCount = 4;
      state.capturedPhotos = [];
      state.stripNote = 'a little moment';
      state.stripTone = 'ivory';
      stripNoteInput.value = state.stripNote;
      toneButtons.forEach((b) => b.classList.toggle('is-selected', b.dataset.tone === 'ivory'));
      updateFilterSelectionCards();
      updateSettingsUI();
      navigateTo('welcome');
    });
  }

  function init() {
    window.PolaSketches.mount();
    buildFilterCards();
    updateFilterPreview();
    updateSettingsUI();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
