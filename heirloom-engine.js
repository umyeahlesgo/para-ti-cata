/* ==========================================================================
   HEIRLOOM ENGINE JS — "NUESTRA SANGRE Y NUESTRA LUZ" (PARA TI, CATA)
   Candlelight Dust Motes · Nylon Guitarra Criolla Web Audio · 15-Scene Sync
   Living Cadena Familiar · Fountain-Pen SVG Flourishes · Spanish Lightbox
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.PELICULA_CATA;
  if (!DATA || !Array.isArray(DATA.scenes) || !DATA.scenes.length) {
    return;
  }

  /* ------------------------------------------------------------------------
     1. CANDLELIGHT DUST MOTES CANVAS
     ------------------------------------------------------------------------ */
  function initDustCanvas() {
    const canvas = document.getElementById('dustCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = 0;
    let height = 0;
    let motes = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 22 : 38;
      if (motes.length !== count) {
        motes = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1.1 + Math.random() * 2.4,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -0.08 - Math.random() * 0.22,
          phase: Math.random() * Math.PI * 2,
          hue: Math.random() > 0.35 ? '229, 192, 123' : '217, 149, 122'
        }));
      }
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let lastFrame = 0;
    function tick(ts) {
      requestAnimationFrame(tick);
      if (ts - lastFrame < 32) return; // Calm ~30fps for silky battery life on phones
      lastFrame = ts;

      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx + Math.sin(ts * 0.00045 + m.phase) * 0.14;
        m.y += m.vy;
        if (m.y < -12) {
          m.y = height + 12;
          m.x = Math.random() * width;
        }
        if (m.x < -12) m.x = width + 12;
        if (m.x > width + 12) m.x = -12;

        const alpha = 0.16 + 0.28 * (0.5 + 0.5 * Math.sin(ts * 0.0011 + m.phase));
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.2);
        grad.addColorStop(0, `rgba(${m.hue}, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${m.hue}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     2. WARM NYLON-STRING GUITARRA CRIOLLA / BOLERO WEB AUDIO ENGINE
     ------------------------------------------------------------------------ */
  const GuitarraEngine = (function () {
    let ctx = null;
    let masterGain = null;
    let bodyFilter = null;
    let enabled = true;
    let playing = false;
    let ducked = false;
    let mood = 'hogar';
    let stepTimer = null;
    let noteStep = 0;

    // Gentle bolero / vals-criollo nylon arpeggios (frequencies in Hz)
    const PROGRESSIONS = {
      hogar: [
        [146.83, 220.0, 293.66, 369.99, 440.0, 369.99], // Dmaj
        [123.47, 185.0, 246.94, 293.66, 369.99, 293.66], // Bm
        [196.0, 246.94, 293.66, 392.0, 440.0, 392.0], // Gadd9
        [110.0, 164.81, 220.0, 277.18, 329.63, 277.18] // A
      ],
      horizonte: [
        [196.0, 246.94, 293.66, 392.0, 493.88, 392.0], // G
        [164.81, 246.94, 329.63, 392.0, 493.88, 392.0], // Em7
        [130.81, 196.0, 261.63, 329.63, 392.0, 329.63], // Cmaj7
        [146.83, 220.0, 293.66, 369.99, 440.0, 369.99] // D
      ],
      ternura: [
        [123.47, 185.0, 246.94, 293.66, 369.99, 293.66], // Bm
        [196.0, 246.94, 293.66, 369.99, 392.0, 369.99], // Gmaj7
        [146.83, 220.0, 293.66, 369.99, 440.0, 369.99], // D
        [110.0, 164.81, 220.0, 293.66, 329.63, 277.18] // Asus4 -> A
      ]
    };

    function ensureContext() {
      if (ctx) return ctx;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

      bodyFilter = ctx.createBiquadFilter();
      bodyFilter.type = 'lowpass';
      bodyFilter.frequency.setValueAtTime(1450, ctx.currentTime);
      bodyFilter.Q.setValueAtTime(0.9, ctx.currentTime);

      bodyFilter.connect(masterGain);
      masterGain.connect(ctx.destination);
      return ctx;
    }

    function unlock() {
      const ac = ensureContext();
      if (!ac) return;
      if (ac.state === 'suspended') {
        ac.resume().catch(function () {});
      }
      // Silent 1-sample buffer unlock for iOS Safari
      try {
        const buf = ac.createBuffer(1, 1, 22050);
        const src = ac.createBufferSource();
        src.buffer = buf;
        src.connect(ac.destination);
        src.start(0);
      } catch (e) {
        // Ignore
      }
      updateGain();
    }

    function updateGain() {
      if (!ctx || !masterGain) return;
      const now = ctx.currentTime;
      const target = !enabled || !playing ? 0.0001 : ducked ? 0.14 : 0.30;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(target, now, 0.35);
    }

    function pluckNylon(freq, velocity) {
      if (!ctx || !bodyFilter || !enabled || !playing) return;
      const now = ctx.currentTime;
      const dur = 2.45;

      // Fundamental + warm 2nd harmonic (nylon-string tone)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'triangle';
      osc2.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 2, now);

      const noteGain = ctx.createGain();
      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.22, now);
      overtoneGain.gain.exponentialRampToValueAtTime(0.01, now + 0.55);

      const peak = (velocity || 0.22) * 0.32;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(peak, now + 0.018);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

      osc1.connect(noteGain);
      osc2.connect(overtoneGain);
      overtoneGain.connect(noteGain);
      noteGain.connect(bodyFilter);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + dur + 0.05);
      osc2.stop(now + dur + 0.05);
    }

    function scheduleTick() {
      if (!playing) return;
      const prog = PROGRESSIONS[mood] || PROGRESSIONS.hogar;
      const chordIdx = Math.floor(noteStep / 6) % prog.length;
      const arpIdx = noteStep % 6;
      const chord = prog[chordIdx];
      const freq = chord[arpIdx];

      if (enabled && ctx && ctx.state === 'running') {
        const isBass = arpIdx === 0;
        pluckNylon(freq, isBass ? 0.30 : 0.18);
      }

      noteStep += 1;
      const tempoMs = mood === 'ternura' ? 760 : mood === 'hogar' ? 690 : 650;
      stepTimer = window.setTimeout(scheduleTick, tempoMs);
    }

    return {
      unlock: unlock,
      setMood: function (m) {
        mood = PROGRESSIONS[m] ? m : 'hogar';
      },
      setDucked: function (isDucked) {
        ducked = !!isDucked;
        updateGain();
      },
      setEnabled: function (isOn) {
        enabled = !!isOn;
        updateGain();
      },
      isEnabled: function () {
        return enabled;
      },
      start: function () {
        unlock();
        if (playing) {
          updateGain();
          return;
        }
        playing = true;
        updateGain();
        scheduleTick();
      },
      pause: function () {
        playing = false;
        if (stepTimer) {
          clearTimeout(stepTimer);
          stepTimer = null;
        }
        updateGain();
      }
    };
  })();

  /* ------------------------------------------------------------------------
     3. ORGANIC HAND-DRAWN FOUNTAIN-PEN SVG FLOURISHES
     ------------------------------------------------------------------------ */
  function buildSvgFlourish(effectName) {
    if (!effectName) return '';

    if (effectName === 'route-morelia-acuna') {
      return (
        '<svg viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="pen-stroke" stroke-width="2.6" stroke-dasharray="10 8" ' +
        'd="M 120 410 Q 260 280, 410 245 T 690 115" />' +
        '<circle cx="120" cy="410" r="6" fill="#e5c07b" opacity="0.88" />' +
        '<circle cx="690" cy="115" r="7" fill="#d9957a" opacity="0.92" />' +
        '</svg>'
      );
    }

    if (effectName === 'signature-halo-pedro') {
      return (
        '<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
        '<path class="pen-stroke" stroke-width="2.4" ' +
        'd="M 435 128 C 480 86, 650 86, 688 136 C 722 182, 650 232, 550 232 C 460 232, 412 184, 444 134" />' +
        '</svg>'
      );
    }

    if (effectName === 'tree-1888') {
      return (
        '<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
        '<path class="pen-stroke" stroke-width="2.2" ' +
        'd="M 480 420 Q 520 350, 560 325 M 560 325 Q 615 305, 675 312 M 560 325 Q 615 360, 675 375" />' +
        '</svg>'
      );
    }

    if (effectName === 'route-cuitzeo') {
      return (
        '<svg viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="pen-stroke" stroke="#6da4d4" stroke-width="2.6" ' +
        'd="M 150 385 C 280 340, 390 250, 640 165" />' +
        '<circle cx="150" cy="385" r="6" fill="#d98c64" />' +
        '<circle cx="640" cy="165" r="7.5" fill="#6da4d4" />' +
        '</svg>'
      );
    }

    if (effectName === 'signature-halo-1717') {
      return (
        '<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' +
        '<path class="pen-stroke" stroke="#e5c07b" stroke-width="2.8" ' +
        'd="M 430 338 C 490 288, 692 292, 730 346 C 760 390, 678 438, 562 436 C 462 434, 404 384, 438 342" />' +
        '</svg>'
      );
    }

    if (effectName === 'lightning-1629') {
      return (
        '<div class="lightning-overlay" aria-hidden="true"></div>' +
        '<svg viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="pen-stroke" stroke="#f5e3b3" stroke-width="2.2" opacity="0.65" ' +
        'd="M 520 20 L 488 122 L 518 134 L 468 258" />' +
        '</svg>'
      );
    }

    if (effectName === 'map-500-years') {
      return (
        '<svg viewBox="0 0 800 500" preserveAspectRatio="none" aria-hidden="true">' +
        '<path class="pen-stroke" stroke="#e5c07b" stroke-width="2.8" ' +
        'd="M 95 365 Q 205 270, 315 280 T 520 205 T 705 118" />' +
        '<circle cx="95" cy="365" r="6" fill="#6da4d4" />' +
        '<circle cx="315" cy="280" r="6" fill="#6da4d4" />' +
        '<circle cx="520" cy="205" r="6" fill="#d98c64" />' +
        '<circle cx="705" cy="118" r="7.5" fill="#e5c07b" />' +
        '</svg>'
      );
    }

    return '';
  }

  /* ------------------------------------------------------------------------
     4. MERGING OPTIONAL window.DOCUMENTOS_CATA FOR SPANISH LIGHTBOX
     ------------------------------------------------------------------------ */
  function findExternalDoc(src) {
    const ext = window.DOCUMENTOS_CATA;
    if (!ext || !src) return null;

    // Support object map keyed by path or filename
    if (!Array.isArray(ext) && typeof ext === 'object') {
      if (ext[src]) return ext[src];
      const base = src.split('/').pop();
      if (ext[base]) return ext[base];
      const vals = Object.values(ext);
      for (let i = 0; i < vals.length; i++) {
        const item = vals[i];
        if (item && (item.src === src || item.img === src || item.file === src || item.image === src)) {
          return item;
        }
      }
      return null;
    }

    // Support array of document objects
    if (Array.isArray(ext)) {
      const base = src.split('/').pop();
      for (let i = 0; i < ext.length; i++) {
        const item = ext[i];
        if (!item) continue;
        const p = item.src || item.img || item.file || item.image || '';
        if (p === src || p.endsWith('/' + base) || p === base) {
          return item;
        }
      }
    }
    return null;
  }

  function normalizeRecord(rec) {
    const ext = findExternalDoc(rec.src);
    if (!ext) return rec;
    let cuenta = ext.queCuenta || ext.summary || ext.resumen || rec.queCuenta || '';
    if (Array.isArray(ext.keyFacts) && ext.keyFacts.length) {
      cuenta = cuenta + '\n\n• ' + ext.keyFacts.join('\n• ');
    }
    let lectura = ext.lecturaClara || ext.transcription || ext.fullText || rec.lecturaClara || '';
    if (ext.textoOriginal && lectura.indexOf(ext.textoOriginal) === -1) {
      lectura = lectura + '\n\nTexto original en el libro:\n«' + ext.textoOriginal + '»';
    }
    let fuente = (ext.fuente || ext.source || rec.fuente || '').trim();
    return {
      src: rec.src,
      title: ext.title || ext.titulo || rec.title,
      date: ext.date || ext.fecha || rec.date,
      place: ext.place || ext.lugar || rec.place,
      whoForCata: ext.relationBadge || ext.whoForCata || ext.parentesco || rec.whoForCata,
      queCuenta: cuenta,
      lecturaClara: lectura,
      fuente: fuente
    };
  }

  /* ------------------------------------------------------------------------
     5. MAIN FILM PLAYER CONTROLLER
     ------------------------------------------------------------------------ */
  function initFilmPlayer() {
    const shell = document.getElementById('filmShell');
    const audioEl = document.getElementById('narrationAudio');

    // DOM references
    const startCurtain = document.getElementById('startCurtain');
    const btnStartFilm = document.getElementById('btnStartFilm');
    const btnCurtainChapters = document.getElementById('btnCurtainChapters');
    const endingOverlay = document.getElementById('endingOverlay');
    const btnReplay = document.getElementById('btnReplay');
    const btnEndingDocs = document.getElementById('btnEndingDocs');

    const stepPillMobile = document.getElementById('stepPillMobile');
    const stepPillLabel = document.getElementById('stepPillLabel');
    const stepDots = document.getElementById('stepDots');
    const stepRibbonDesktop = document.getElementById('stepRibbonDesktop');

    const btnTextSize = document.getElementById('btnTextSize');
    const btnDocs = document.getElementById('btnDocs');
    const docsCountBadge = document.getElementById('docsCountBadge');

    const branchLabelEl = document.getElementById('branchLabel');
    const cadenaSceneNum = document.getElementById('cadenaSceneNum');
    const cadenaTrack = document.getElementById('cadenaTrack');

    const albumFrame = document.getElementById('albumFrame');
    const albumMediaWrap = document.getElementById('albumMediaWrap');
    const albumImg = document.getElementById('albumImg');
    const svgFlourishLayer = document.getElementById('svgFlourishLayer');
    const frameWhoBadge = document.getElementById('frameWhoBadge');
    const frameCaptionNote = document.getElementById('frameCaptionNote');
    const btnFrameZoom = document.getElementById('btnFrameZoom');
    const companionCard = document.getElementById('companionCard');

    const narrationKicker = document.getElementById('narrationKicker');
    const beatDots = document.getElementById('beatDots');
    const narrationText = document.getElementById('narrationText');
    const beatProgressFill = document.getElementById('beatProgressFill');

    const scrubberSegments = document.getElementById('scrubberSegments');
    const timeReadout = document.getElementById('timeReadout');

    const btnPrev = document.getElementById('btnPrev');
    const btnPlayPause = document.getElementById('btnPlayPause');
    const btnNext = document.getElementById('btnNext');
    const btnVoiceToggle = document.getElementById('btnVoiceToggle');
    const btnMusicToggle = document.getElementById('btnMusicToggle');

    // Chapter drawer
    const chapterBackdrop = document.getElementById('chapterBackdrop');
    const btnCloseChapters = document.getElementById('btnCloseChapters');
    const chapterListEl = document.getElementById('chapterList');

    // Document lightbox
    const docModal = document.getElementById('docModal');
    const docTitle = document.getElementById('docTitle');
    const docSub = document.getElementById('docSub');
    const btnCloseDoc = document.getElementById('btnCloseDoc');
    const btnDocZoom = document.getElementById('btnDocZoom');
    const btnDocEnhance = document.getElementById('btnDocEnhance');
    const btnDocPrev = document.getElementById('btnDocPrev');
    const btnDocNext = document.getElementById('btnDocNext');
    const docMobileTabs = document.getElementById('docMobileTabs');
    const docPaneImage = document.getElementById('docPaneImage');
    const docImageEl = document.getElementById('docImageEl');
    const docPaneText = document.getElementById('docPaneText');
    const docSecCuenta = document.getElementById('docSecCuenta');
    const docSecLectura = document.getElementById('docSecLectura');
    const docWhoChip = document.getElementById('docWhoChip');
    const docCuentaText = document.getElementById('docCuentaText');
    const docLecturaText = document.getElementById('docLecturaText');
    const docFuenteText = document.getElementById('docFuenteText');
    const docThumbsBar = document.getElementById('docThumbsBar');

    // Playback state
    let sceneIdx = 0;
    let beatIdx = 0;
    let isPlaying = false;
    let voiceEnabled = true;
    let currentSceneTime = 0;
    let fallbackMode = false;
    let fallbackLastTs = 0;
    let rafId = 0;
    let preloadedIndex = -1;
    let pausedByModal = false;

    // Document lightbox state
    let modalRecords = [];
    let modalRecIdx = 0;
    let modalZoomStep = 0;
    const ZOOM_LEVELS = [1, 1.75, 2.55];
    let modalEnhanced = false;
    let modalTab = 'imagen';

    /* ---- Utility helpers ---- */
    function formatTime(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return m + ':' + (r < 10 ? '0' : '') + r;
    }

    function getSceneOffset(idx) {
      let t = 0;
      for (let i = 0; i < idx && i < DATA.scenes.length; i++) {
        t += DATA.scenes[i].dur;
      }
      return t;
    }

    function getTotalDuration() {
      let t = 0;
      for (let i = 0; i < DATA.scenes.length; i++) {
        t += DATA.scenes[i].dur;
      }
      return t;
    }

    /* ---- Build static UI structures ---- */
    function buildStepControls() {
      // Mobile dots
      stepDots.innerHTML = DATA.steps
        .map(function (st, idx) {
          return '<span class="step-dot" data-step="' + idx + '"></span>';
        })
        .join('');

      // Desktop 5-step pills
      stepRibbonDesktop.innerHTML = DATA.steps
        .map(function (st, idx) {
          return (
            '<button type="button" class="step-btn-desktop" data-step="' +
            idx +
            '">' +
            '<span>' +
            (idx + 1) +
            '. ' +
            st.label +
            '</span>' +
            '</button>'
          );
        })
        .join('');

      stepRibbonDesktop.addEventListener('click', function (e) {
        const btn = e.target.closest('.step-btn-desktop');
        if (!btn) return;
        const stepNum = parseInt(btn.getAttribute('data-step'), 10);
        const step = DATA.steps[stepNum];
        if (step && step.scenes.length) {
          goToScene(step.scenes[0] - 1, isPlaying);
        }
      });
    }

    function buildScrubber() {
      scrubberSegments.innerHTML = DATA.scenes
        .map(function (sc, idx) {
          return (
            '<button type="button" class="scrub-seg" data-scene="' +
            idx +
            '" aria-label="Escena ' +
            sc.id +
            ': ' +
            sc.title +
            '" title="' +
            sc.id +
            '. ' +
            sc.title +
            '">' +
            '<span class="scrub-seg-fill"></span>' +
            '</button>'
          );
        })
        .join('');

      scrubberSegments.addEventListener('click', function (e) {
        const seg = e.target.closest('.scrub-seg');
        if (!seg) return;
        const idx = parseInt(seg.getAttribute('data-scene'), 10);
        if (!isNaN(idx)) {
          goToScene(idx, isPlaying);
        }
      });
    }

    function buildChapterList() {
      let html = '';
      DATA.steps.forEach(function (step) {
        html +=
          '<div class="chapter-group">' +
          '<h3 class="chapter-group-title">' +
          (step.index + 1) +
          ' · ' +
          step.label +
          ' (' +
          step.years +
          ')</h3>';

        step.scenes.forEach(function (scId) {
          const sc = DATA.scenes[scId - 1];
          const br = DATA.branches[sc.branchId] || DATA.branches.generacion;
          html +=
            '<button type="button" class="chapter-item" data-scene="' +
            (scId - 1) +
            '">' +
            '<span class="chapter-num" style="background:' +
            br.color +
            ';">' +
            sc.id +
            '</span>' +
            '<span class="chapter-info">' +
            '<span class="chapter-name">' +
            sc.title +
            '</span>' +
            '<span class="chapter-sub">' +
            br.shortLabel +
            ' · ' +
            sc.era +
            '</span>' +
            '</span>' +
            '</button>';
        });
        html += '</div>';
      });
      chapterListEl.innerHTML = html;

      chapterListEl.addEventListener('click', function (e) {
        const item = e.target.closest('.chapter-item');
        if (!item) return;
        const idx = parseInt(item.getAttribute('data-scene'), 10);
        closeChapters();
        hideStartCurtain();
        hideEndingOverlay();
        goToScene(idx, true);
      });
    }

    /* ---- Scene & Beat Rendering ---- */
    function applyBranchTheme(scene) {
      const br = DATA.branches[scene.branchId] || DATA.branches.generacion;
      document.documentElement.style.setProperty('--branch-accent', br.color);
      document.documentElement.style.setProperty('--branch-soft', br.softBg);
      document.documentElement.style.setProperty('--branch-border', br.border);

      branchLabelEl.textContent = br.label;
      cadenaSceneNum.textContent = 'Escena ' + scene.id + ' de ' + DATA.scenes.length;
    }

    function renderCadenaFamiliar(scene) {
      let html = '';
      scene.breadcrumbChain.forEach(function (node, idx) {
        if (idx > 0) {
          html += '<span class="cadena-arrow" aria-hidden="true">→</span>';
        }
        const cls =
          'cadena-pill' +
          (idx === 0 ? ' is-anchor' : '') +
          (idx === scene.activeIndex ? ' is-active' : '');
        html += '<span class="' + cls + '">' + node + '</span>';
      });
      cadenaTrack.innerHTML = html;

      // Smoothly center the active person in the horizontal strip on mobile
      window.requestAnimationFrame(function () {
        const activePill = cadenaTrack.querySelector('.cadena-pill.is-active');
        if (activePill && typeof activePill.scrollIntoView === 'function') {
          try {
            activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
          } catch (e) {
            activePill.scrollIntoView();
          }
        }
      });
    }

    function renderStepProgress(scene) {
      const step = DATA.steps[scene.stepIndex] || DATA.steps[0];
      stepPillLabel.textContent =
        step.index + 1 + '/5 · ' + step.label + ' ▾';

      const mDots = stepDots.querySelectorAll('.step-dot');
      mDots.forEach(function (dot, i) {
        dot.classList.toggle('done', i < scene.stepIndex);
        dot.classList.toggle('active', i === scene.stepIndex);
      });

      const dBtns = stepRibbonDesktop.querySelectorAll('.step-btn-desktop');
      dBtns.forEach(function (btn, i) {
        btn.classList.toggle('is-active', i === scene.stepIndex);
      });

      const chItems = chapterListEl.querySelectorAll('.chapter-item');
      chItems.forEach(function (item, i) {
        item.classList.toggle('is-current', i === sceneIdx);
      });
    }

    function renderVisual(scene, bIdx, instant) {
      const visual = scene.visuals[bIdx] || scene.visuals[0];
      if (!visual) return;

      function applyVisual() {
        // Reset image classes
        albumImg.className = 'album-img';
        if (visual.fit === 'contain') {
          albumImg.classList.add('fit-contain');
        } else if (visual.fit && visual.fit.indexOf('focus-') === 0) {
          albumImg.classList.add('fit-' + visual.fit);
        }
        if (visual.kb && visual.kb !== 'kb-none') {
          albumImg.classList.add(visual.kb);
        }

        albumImg.style.objectPosition = visual.pos || '50% 35%';
        albumImg.src = visual.img;
        albumImg.alt = visual.whoBadge || scene.title;

        frameWhoBadge.textContent = visual.whoBadge || scene.title;
        frameCaptionNote.textContent = visual.caption || '';

        // Organic hand-drawn fountain-pen SVG flourish
        svgFlourishLayer.innerHTML = buildSvgFlourish(visual.svgEffect);

        // Show tap-to-zoom button if this frame links to an archival document/photo
        if (visual.recordSrc) {
          btnFrameZoom.hidden = false;
          btnFrameZoom.setAttribute('data-record-src', visual.recordSrc);
        } else if (scene.records && scene.records.length) {
          btnFrameZoom.hidden = false;
          btnFrameZoom.setAttribute('data-record-src', scene.records[0].src);
        } else {
          btnFrameZoom.hidden = true;
        }

        // Desktop secondary companion card
        if (visual.secondary) {
          companionCard.hidden = false;
          if (visual.secondary.kind === 'photo') {
            companionCard.innerHTML =
              '<div class="companion-photo-wrap">' +
              '<img src="' +
              visual.secondary.img +
              '" alt="' +
              (visual.secondary.caption || '') +
              '" style="object-position:' +
              (visual.secondary.pos || '50% 35%') +
              ';" />' +
              '</div>' +
              '<p class="companion-photo-caption">' +
              (visual.secondary.caption || '') +
              '</p>';
          } else {
            companionCard.innerHTML =
              '<p class="companion-eyebrow">' +
              (visual.secondary.eyebrow || scene.stepLabel) +
              '</p>' +
              '<blockquote class="companion-quote">' +
              (visual.secondary.quote || '') +
              '</blockquote>' +
              '<p class="companion-meta">' +
              (visual.secondary.meta || scene.era) +
              '</p>';
          }
        } else {
          companionCard.hidden = true;
        }
      }

      if (instant) {
        applyVisual();
        albumMediaWrap.classList.remove('is-fading');
        return;
      }

      albumMediaWrap.classList.add('is-fading');
      window.setTimeout(function () {
        applyVisual();
        albumMediaWrap.classList.remove('is-fading');
      }, 210);
    }

    function renderBeat(scene, bIdx, instant) {
      const beat = scene.beats[bIdx] || scene.beats[0];
      if (!beat) return;

      beatIdx = bIdx;
      narrationKicker.textContent = scene.kicker;

      const bDots = beatDots.querySelectorAll('.beat-dot');
      bDots.forEach(function (d, i) {
        d.classList.toggle('active', i === bIdx);
      });

      if (instant) {
        narrationText.textContent = beat.text;
        narrationText.classList.remove('is-fading');
      } else {
        narrationText.classList.add('is-fading');
        window.setTimeout(function () {
          narrationText.textContent = beat.text;
          narrationText.classList.remove('is-fading');
        }, 180);
      }

      renderVisual(scene, beat.visualIndex !== undefined ? beat.visualIndex : bIdx, instant);
    }

    function preloadNextScene(idx) {
      const nextIdx = idx + 1;
      if (nextIdx >= DATA.scenes.length || preloadedIndex === nextIdx) return;
      preloadedIndex = nextIdx;
      const nextScene = DATA.scenes[nextIdx];
      if (nextScene.visuals && nextScene.visuals[0]) {
        const img = new Image();
        img.src = nextScene.visuals[0].img;
      }
    }

    function updateTimelineUI() {
      const scene = DATA.scenes[sceneIdx];
      const sceneDur = scene.dur || 60;
      const t = Math.min(sceneDur, Math.max(0, currentSceneTime));

      // Beat progress bar
      const beat = scene.beats[beatIdx] || scene.beats[0];
      const nextBeat = scene.beats[beatIdx + 1];
      const beatStart = beat ? beat.start : 0;
      const beatEnd = nextBeat ? nextBeat.start : sceneDur;
      const beatPct = Math.min(100, Math.max(0, ((t - beatStart) / Math.max(0.5, beatEnd - beatStart)) * 100));
      beatProgressFill.style.width = beatPct.toFixed(1) + '%';

      // Scrubber segments
      const segs = scrubberSegments.querySelectorAll('.scrub-seg');
      segs.forEach(function (seg, i) {
        const fill = seg.querySelector('.scrub-seg-fill');
        seg.classList.toggle('done', i < sceneIdx);
        seg.classList.toggle('active', i === sceneIdx);
        if (fill) {
          if (i < sceneIdx) {
            fill.style.width = '100%';
          } else if (i === sceneIdx) {
            fill.style.width = Math.min(100, (t / sceneDur) * 100).toFixed(1) + '%';
          } else {
            fill.style.width = '0%';
          }
        }
      });

      // Global clock
      const globalNow = getSceneOffset(sceneIdx) + t;
      const globalTotal = getTotalDuration();
      timeReadout.textContent = formatTime(globalNow) + ' / ' + formatTime(globalTotal);
    }

    function updatePlayControlsUI() {
      shell.classList.toggle('is-paused', !isPlaying);
      btnPlayPause.innerHTML = isPlaying ? '❚❚ Pausar' : '▶ Reproducir';
      btnPlayPause.setAttribute('aria-label', isPlaying ? 'Pausar película' : 'Reproducir película');
      btnPrev.disabled = sceneIdx <= 0;
      btnNext.disabled = sceneIdx >= DATA.scenes.length - 1;
    }

    function loadScene(idx, autoPlay) {
      sceneIdx = Math.max(0, Math.min(DATA.scenes.length - 1, idx));
      const scene = DATA.scenes[sceneIdx];

      currentSceneTime = 0;
      fallbackMode = !voiceEnabled;
      fallbackLastTs = performance.now();

      applyBranchTheme(scene);
      renderCadenaFamiliar(scene);
      renderStepProgress(scene);

      // Update docs badge count
      const recCount = (scene.records && scene.records.length) || 0;
      docsCountBadge.textContent = String(recCount);
      btnDocs.disabled = recCount === 0;

      // Render beat 0 immediately
      renderBeat(scene, 0, true);
      updateTimelineUI();

      // Update Guitarra mood
      GuitarraEngine.setMood(scene.mood);

      // Load MP3 audio
      audioEl.pause();
      audioEl.src = scene.audioSrc;
      audioEl.load();

      if (autoPlay) {
        playFilm();
      } else {
        pauseFilm();
      }

      updatePlayControlsUI();
    }

    function goToScene(idx, autoPlay) {
      loadScene(idx, autoPlay);
    }

    function playFilm() {
      isPlaying = true;
      fallbackLastTs = performance.now();
      hideEndingOverlay();
      GuitarraEngine.start();

      if (voiceEnabled) {
        fallbackMode = false;
        GuitarraEngine.setDucked(true);
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(function () {
            // If browser blocks or audio is missing, fall back smoothly to silent timer
            fallbackMode = true;
            GuitarraEngine.setDucked(false);
          });
        }
      } else {
        fallbackMode = true;
        audioEl.pause();
        GuitarraEngine.setDucked(false);
      }

      updatePlayControlsUI();
      startTickLoop();
    }

    function pauseFilm() {
      isPlaying = false;
      audioEl.pause();
      GuitarraEngine.pause();
      updatePlayControlsUI();
    }

    function togglePlay() {
      if (isPlaying) {
        pauseFilm();
      } else {
        hideStartCurtain();
        playFilm();
      }
    }

    function advanceAfterScene() {
      if (sceneIdx < DATA.scenes.length - 1) {
        loadScene(sceneIdx + 1, true);
      } else {
        pauseFilm();
        showEndingOverlay();
      }
    }

    function startTickLoop() {
      if (rafId) return;
      function loop(now) {
        rafId = requestAnimationFrame(loop);
        if (!isPlaying) return;

        const scene = DATA.scenes[sceneIdx];
        if (!scene) return;

        if (!fallbackMode && voiceEnabled && !audioEl.paused && !isNaN(audioEl.currentTime)) {
          currentSceneTime = audioEl.currentTime;
        } else {
          const dt = Math.min(0.25, (now - fallbackLastTs) / 1000);
          currentSceneTime += dt;
        }
        fallbackLastTs = now;

        // Preload next scene halfway through
        if (currentSceneTime > scene.dur * 0.48) {
          preloadNextScene(sceneIdx);
        }

        // Determine active beat from exact beatStarts
        let targetBeat = 0;
        for (let i = scene.beats.length - 1; i >= 0; i--) {
          if (currentSceneTime >= scene.beats[i].start - 0.08) {
            targetBeat = i;
            break;
          }
        }
        if (targetBeat !== beatIdx) {
          renderBeat(scene, targetBeat, false);
        }

        updateTimelineUI();

        // In fallback mode (muted voice or missing MP3), advance at scene.dur
        if (fallbackMode && currentSceneTime >= scene.dur) {
          advanceAfterScene();
        }
      }
      rafId = requestAnimationFrame(loop);
    }

    /* ---- Audio events ---- */
    audioEl.addEventListener('ended', function () {
      if (isPlaying && !fallbackMode) {
        advanceAfterScene();
      }
    });

    audioEl.addEventListener('error', function () {
      if (isPlaying) {
        fallbackMode = true;
        GuitarraEngine.setDucked(false);
      }
    });

    /* ---- Start Curtain & Ending Overlay ---- */
    function hideStartCurtain() {
      startCurtain.classList.add('is-hidden');
      startCurtain.setAttribute('aria-hidden', 'true');
    }

    function showEndingOverlay() {
      endingOverlay.classList.add('is-open');
      endingOverlay.setAttribute('aria-hidden', 'false');
    }

    function hideEndingOverlay() {
      endingOverlay.classList.remove('is-open');
      endingOverlay.setAttribute('aria-hidden', 'true');
    }

    btnStartFilm.addEventListener('click', function () {
      GuitarraEngine.unlock();
      hideStartCurtain();
      playFilm();
    });

    btnCurtainChapters.addEventListener('click', function () {
      GuitarraEngine.unlock();
      openChapters();
    });

    btnReplay.addEventListener('click', function () {
      hideEndingOverlay();
      loadScene(0, true);
    });

    btnEndingDocs.addEventListener('click', function () {
      hideEndingOverlay();
      openDocumentModal(0);
    });

    /* ---- Playback & Audio Controls ---- */
    btnPlayPause.addEventListener('click', togglePlay);

    btnPrev.addEventListener('click', function () {
      if (sceneIdx > 0) {
        goToScene(sceneIdx - 1, isPlaying);
      }
    });

    btnNext.addEventListener('click', function () {
      if (sceneIdx < DATA.scenes.length - 1) {
        goToScene(sceneIdx + 1, isPlaying);
      }
    });

    btnVoiceToggle.addEventListener('click', function () {
      voiceEnabled = !voiceEnabled;
      btnVoiceToggle.classList.toggle('is-off', !voiceEnabled);
      btnVoiceToggle.setAttribute('aria-pressed', String(voiceEnabled));
      if (isPlaying) {
        if (voiceEnabled) {
          fallbackMode = false;
          try {
            audioEl.currentTime = Math.min(currentSceneTime, Math.max(0, (audioEl.duration || DATA.scenes[sceneIdx].dur) - 0.5));
          } catch (e) {}
          GuitarraEngine.setDucked(true);
          audioEl.play().catch(function () {
            fallbackMode = true;
            GuitarraEngine.setDucked(false);
          });
        } else {
          fallbackMode = true;
          audioEl.pause();
          GuitarraEngine.setDucked(false);
        }
      }
    });

    btnMusicToggle.addEventListener('click', function () {
      const nextOn = !GuitarraEngine.isEnabled();
      GuitarraEngine.setEnabled(nextOn);
      btnMusicToggle.classList.toggle('is-off', !nextOn);
      btnMusicToggle.setAttribute('aria-pressed', String(nextOn));
    });

    /* ---- A+ Letra Grande Toggle ---- */
    function setLargeText(on) {
      document.body.classList.toggle('large-text', on);
      btnTextSize.setAttribute('aria-pressed', String(on));
      try {
        localStorage.setItem('cata_large_text', on ? '1' : '0');
      } catch (e) {}
    }

    try {
      if (localStorage.getItem('cata_large_text') === '1') {
        setLargeText(true);
      }
    } catch (e) {}

    btnTextSize.addEventListener('click', function () {
      setLargeText(!document.body.classList.contains('large-text'));
    });

    /* ---- Chapter Drawer ---- */
    function openChapters() {
      chapterBackdrop.classList.add('is-open');
      chapterBackdrop.setAttribute('aria-hidden', 'false');
    }

    function closeChapters() {
      chapterBackdrop.classList.remove('is-open');
      chapterBackdrop.setAttribute('aria-hidden', 'true');
    }

    stepPillMobile.addEventListener('click', openChapters);
    btnCloseChapters.addEventListener('click', closeChapters);
    chapterBackdrop.addEventListener('click', function (e) {
      if (e.target === chapterBackdrop) closeChapters();
    });

    /* ---- 100% Spanish Document Lightbox ---- */
    function applyModalTab(tabName) {
      modalTab = tabName;
      const btns = docMobileTabs.querySelectorAll('.doc-tab-btn');
      btns.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-tab') === tabName);
      });

      const showImg = tabName === 'imagen';
      docPaneImage.classList.toggle('is-hidden-mobile', !showImg);
      docPaneText.classList.toggle('is-hidden-mobile', showImg);

      docSecCuenta.classList.toggle('is-visible', tabName === 'cuenta');
      docSecLectura.classList.toggle('is-visible', tabName === 'lectura');
    }

    function applyModalZoom() {
      const z = ZOOM_LEVELS[modalZoomStep] || 1;
      docImageEl.style.transform = z === 1 ? 'none' : 'scale(' + z + ')';
      btnDocZoom.textContent = z === 1 ? '🔍 Acercar 1×' : '🔍 Acercar ' + z.toFixed(1) + '×';
      btnDocZoom.classList.toggle('is-active', z > 1);
    }

    function renderModalRecord(idx) {
      if (!modalRecords.length) return;
      modalRecIdx = (idx + modalRecords.length) % modalRecords.length;
      const rec = normalizeRecord(modalRecords[modalRecIdx]);

      docTitle.textContent = rec.title || 'Documento Histórico';
      docSub.textContent = [rec.date, rec.place].filter(Boolean).join(' · ');
      docImageEl.src = rec.src;
      docImageEl.alt = rec.title || '';

      docWhoChip.textContent = rec.whoForCata || 'Documento de nuestra familia';
      docCuentaText.textContent = rec.queCuenta || '';
      docLecturaText.textContent = rec.lecturaClara || '';
      docFuenteText.textContent = rec.fuente ? 'Fuente: ' + rec.fuente : '';

      // Reset zoom on switch
      modalZoomStep = 0;
      applyModalZoom();

      // Nav buttons visibility
      const multi = modalRecords.length > 1;
      btnDocPrev.hidden = !multi;
      btnDocNext.hidden = !multi;
      docThumbsBar.hidden = !multi;

      if (multi) {
        docThumbsBar.innerHTML = modalRecords
          .map(function (r, i) {
            return (
              '<button type="button" class="doc-thumb-pill' +
              (i === modalRecIdx ? ' is-active' : '') +
              '" data-doc-idx="' +
              i +
              '">' +
              '<img src="' +
              r.src +
              '" alt="" />' +
              '<span>' +
              (i + 1) +
              '. ' +
              (r.title.length > 26 ? r.title.slice(0, 26) + '…' : r.title) +
              '</span>' +
              '</button>'
            );
          })
          .join('');
      }
    }

    function openDocumentModal(startIdxOrSrc) {
      const scene = DATA.scenes[sceneIdx];
      modalRecords = (scene && scene.records && scene.records.length) ? scene.records.slice() : [];
      if (!modalRecords.length) return;

      let targetIdx = 0;
      if (typeof startIdxOrSrc === 'string') {
        const found = modalRecords.findIndex(function (r) {
          return r.src === startIdxOrSrc;
        });
        if (found >= 0) targetIdx = found;
      } else if (typeof startIdxOrSrc === 'number') {
        targetIdx = startIdxOrSrc;
      }

      if (isPlaying) {
        pausedByModal = true;
        pauseFilm();
      } else {
        pausedByModal = false;
      }

      modalEnhanced = false;
      docPaneImage.classList.remove('is-enhanced');
      btnDocEnhance.classList.remove('is-active');
      applyModalTab('imagen');
      renderModalRecord(targetIdx);

      docModal.classList.add('is-open');
      docModal.setAttribute('aria-hidden', 'false');
    }

    function closeDocumentModal() {
      docModal.classList.remove('is-open');
      docModal.setAttribute('aria-hidden', 'true');
      if (pausedByModal) {
        pausedByModal = false;
        playFilm();
      }
    }

    btnDocs.addEventListener('click', function () {
      openDocumentModal(0);
    });

    btnFrameZoom.addEventListener('click', function (e) {
      e.stopPropagation();
      const src = btnFrameZoom.getAttribute('data-record-src');
      openDocumentModal(src || 0);
    });

    albumFrame.addEventListener('click', function () {
      if (!btnFrameZoom.hidden) {
        const src = btnFrameZoom.getAttribute('data-record-src');
        openDocumentModal(src || 0);
      }
    });

    btnCloseDoc.addEventListener('click', closeDocumentModal);

    btnDocZoom.addEventListener('click', function () {
      modalZoomStep = (modalZoomStep + 1) % ZOOM_LEVELS.length;
      applyModalZoom();
    });

    btnDocEnhance.addEventListener('click', function () {
      modalEnhanced = !modalEnhanced;
      docPaneImage.classList.toggle('is-enhanced', modalEnhanced);
      btnDocEnhance.classList.toggle('is-active', modalEnhanced);
    });

    btnDocPrev.addEventListener('click', function () {
      renderModalRecord(modalRecIdx - 1);
    });

    btnDocNext.addEventListener('click', function () {
      renderModalRecord(modalRecIdx + 1);
    });

    docMobileTabs.addEventListener('click', function (e) {
      const tab = e.target.closest('.doc-tab-btn');
      if (!tab) return;
      applyModalTab(tab.getAttribute('data-tab'));
    });

    docThumbsBar.addEventListener('click', function (e) {
      const pill = e.target.closest('.doc-thumb-pill');
      if (!pill) return;
      const i = parseInt(pill.getAttribute('data-doc-idx'), 10);
      if (!isNaN(i)) renderModalRecord(i);
    });

    /* ---- Keyboard Accessibility ---- */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (docModal.classList.contains('is-open')) {
          closeDocumentModal();
        } else if (chapterBackdrop.classList.contains('is-open')) {
          closeChapters();
        }
        return;
      }

      if (docModal.classList.contains('is-open')) {
        if (e.key === 'ArrowLeft') renderModalRecord(modalRecIdx - 1);
        if (e.key === 'ArrowRight') renderModalRecord(modalRecIdx + 1);
        return;
      }

      if (!startCurtain.classList.contains('is-hidden')) return;

      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'ArrowLeft' && sceneIdx > 0) {
        goToScene(sceneIdx - 1, isPlaying);
      } else if (e.key === 'ArrowRight' && sceneIdx < DATA.scenes.length - 1) {
        goToScene(sceneIdx + 1, isPlaying);
      }
    });

    /* ---- Optional Dynamic Sync with audio/timings.json (HTTP) ---- */
    function hydrateTimingsJson() {
      if (window.location.protocol === 'file:' || typeof window.fetch !== 'function') return;
      window
        .fetch('audio/timings.json')
        .then(function (res) {
          return res.ok ? res.json() : null;
        })
        .then(function (list) {
          if (!Array.isArray(list)) return;
          list.forEach(function (entry) {
            const sc = DATA.scenes[(entry.scene || 0) - 1];
            if (!sc) return;
            if (typeof entry.dur === 'number' && entry.dur > 0) sc.dur = entry.dur;
            if (Array.isArray(entry.beatStarts)) {
              sc.beatStarts = entry.beatStarts;
              sc.beats.forEach(function (b, idx) {
                if (typeof entry.beatStarts[idx] === 'number') {
                  b.start = entry.beatStarts[idx];
                }
                if (Array.isArray(entry.beatDurs) && typeof entry.beatDurs[idx] === 'number') {
                  b.dur = entry.beatDurs[idx];
                }
              });
            }
          });
          updateTimelineUI();
        })
        .catch(function () {
          // Embedded timings in pelicula-data.js are already exact
        });
    }

    /* ---- URL Deep-Link (?escena=N or #escena-N) ---- */
    function resolveInitialScene() {
      let target = 0;
      try {
        const params = new URLSearchParams(window.location.search);
        const q = parseInt(params.get('escena') || params.get('scene') || '', 10);
        if (!isNaN(q) && q >= 1 && q <= DATA.scenes.length) {
          target = q - 1;
        } else if (window.location.hash) {
          const m = window.location.hash.match(/escena[-_]?(\d+)/i);
          if (m) {
            const h = parseInt(m[1], 10);
            if (!isNaN(h) && h >= 1 && h <= DATA.scenes.length) {
              target = h - 1;
            }
          }
        }
      } catch (e) {}
      return target;
    }

    /* ---- Boot ---- */
    buildStepControls();
    buildScrubber();
    buildChapterList();
    hydrateTimingsJson();
    loadScene(resolveInitialScene(), false);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initDustCanvas();
    initFilmPlayer();
  });
})();
