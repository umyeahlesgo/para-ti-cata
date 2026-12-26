/* ==========================================================================
   ARCHIVO.JS — Interactividad del Árbol Familiar, Bóveda de 95 Documentos,
   Recuerdos y Lector de Actas en Español para Cata
   ========================================================================== */

(function () {
  'use strict';

  var ARBOL = window.ARBOL_CATA || { chapters: [], branches: {}, recuerdos: { fotos: [], lugares: [] } };
  var DOCS_MAP = window.DOCUMENTOS_CATA || {};

  /* Orden natural y sereno de categorías (de lo cercano a Cata hacia 1585) */
  var CATEGORY_ORDER = [
    'tu-familia',
    'tu-papa',
    'mama-artemia',
    'tus-abuelos',
    'michoacan-antiguo',
    'origen-1585',
    'fotos',
    'lugares'
  ];

  var FILTER_PILLS = [
    { id: 'all', label: 'Todos' },
    { id: 'tu-familia', label: 'Tu Familia' },
    { id: 'tu-papa', label: 'Tu Papá (1921–1954)' },
    { id: 'mama-artemia', label: 'Rama Mamá Artemia (1595–1967)' },
    { id: 'tus-abuelos', label: 'Tus Abuelos y Tíos' },
    { id: 'michoacan-antiguo', label: 'Michoacán Antiguo' },
    { id: 'origen-1585', label: '1585 · El Origen' },
    { id: 'fotos', label: 'Fotos' },
    { id: 'lugares', label: 'Lugares' }
  ];

  /* Construir arreglo ordenado de las 95 piezas documentales */
  var ALL_DOCS = Object.keys(DOCS_MAP).map(function (asset) {
    var item = DOCS_MAP[asset] || {};
    return {
      asset: asset,
      title: item.title || 'Documento familiar',
      date: item.date || '',
      place: item.place || '',
      relationBadge: item.relationBadge || '',
      category: item.category || 'tu-familia',
      summary: item.summary || '',
      keyFacts: Array.isArray(item.keyFacts) ? item.keyFacts : [],
      lecturaClara: item.lecturaClara || '',
      textoOriginal: item.textoOriginal || '',
      source: item.source || ''
    };
  });

  ALL_DOCS.sort(function (a, b) {
    var ia = CATEGORY_ORDER.indexOf(a.category);
    var ib = CATEGORY_ORDER.indexOf(b.category);
    if (ia === -1) ia = 99;
    if (ib === -1) ib = 99;
    return ia - ib;
  });

  /* Estado global */
  var state = {
    activeFilter: 'all',
    searchQuery: '',
    filteredDocs: ALL_DOCS.slice(),
    modalList: ALL_DOCS.slice(),
    modalIndex: 0,
    zoomLevel: 1,
    inkEnhanced: false,
    allChaptersOpen: false
  };

  /* Helpers */
  function $(id) {
    return document.getElementById(id);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function syncBodyLock() {
    var personOpen = !$('personDrawerBackdrop').hidden;
    var docOpen = !$('docModalBackdrop').hidden;
    document.body.classList.toggle('modal-open', personOpen || docOpen);
  }

  /* ========================================================================
     1. A+ LETRA GRANDE (PERSISTENTE ENTRE INICIO Y ARCHIVO)
     ======================================================================== */
  function initTextSizeToggle() {
    var KEY = 'cata_large_text';
    var btn = $('btnTextSize');
    var root = document.documentElement;

    function apply(enabled) {
      root.classList.toggle('large-text', enabled);
      if (btn) {
        btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
        btn.innerHTML = enabled
          ? 'A− Normal<span class="nav-label-ext"> · Letra</span>'
          : 'A+ Letra<span class="nav-label-ext"> Grande</span>';
      }
    }

    try {
      apply(localStorage.getItem(KEY) === '1');
    } catch (e) {
      apply(false);
    }

    if (btn) {
      btn.addEventListener('click', function () {
        var next = !root.classList.contains('large-text');
        apply(next);
        try {
          localStorage.setItem(KEY, next ? '1' : '0');
        } catch (e) {}
      });
    }
  }

  /* ========================================================================
     2. ÁRBOL FAMILIAR PASO A PASO (7 CAPÍTULOS EN ACORDEÓN)
     ======================================================================== */
  function renderTreeChapters() {
    var container = $('treeChapters');
    if (!container) return;

    var html = ARBOL.chapters.map(function (chapter) {
      var isOpen = !!chapter.defaultOpen;
      var anchorId = chapter.id === 'tios' ? 'tios' : 'cap-' + chapter.id;

      var cardsHtml = (chapter.people || []).map(function (person) {
        var thumbHtml = '';
        if (person.thumb) {
          var imgClass = person.isPedroCard ? 'pedro-crop' : '';
          thumbHtml =
            '<div class="person-thumb">' +
            '<img class="' + imgClass + '" src="' + escapeHtml(person.thumb) + '" alt="' + escapeHtml(person.name) + '" loading="lazy" />' +
            '</div>';
        }

        var docCount = (person.docs || []).length;
        var docCountLabel = docCount === 1 ? '1 acta o foto' : docCount + ' actas y fotos';

        return (
          '<button type="button" class="person-card" data-branch="' + escapeHtml(person.branch || chapter.branch) + '" data-person-id="' + escapeHtml(person.id) + '">' +
            '<div class="person-card-top">' +
              thumbHtml +
              '<div class="person-head-meta">' +
                (person.badge ? '<span class="person-badge">' + escapeHtml(person.badge) + '</span>' : '') +
                '<h4 class="person-name">' + escapeHtml(person.name) + '</h4>' +
                '<p class="person-relation">' + escapeHtml(person.relation) + '</p>' +
              '</div>' +
            '</div>' +
            (person.dates ? '<p class="person-dates">' + escapeHtml(person.dates) + '</p>' : '') +
            '<p class="person-summary">' + escapeHtml(person.summary) + '</p>' +
            '<div class="person-foot">' +
              '<span>Leer historia y actas →</span>' +
              '<span class="person-doc-count">' + escapeHtml(docCountLabel) + '</span>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      return (
        '<article class="chapter-card' + (isOpen ? ' is-open' : '') + '" id="' + escapeHtml(anchorId) + '" data-chapter-id="' + escapeHtml(chapter.id) + '">' +
          '<button type="button" class="chapter-trigger" aria-expanded="' + (isOpen ? 'true' : 'false') + '">' +
            '<div class="chapter-head-text">' +
              '<div class="chapter-meta-row">' +
                '<span class="chapter-num">' + escapeHtml(chapter.number) + '</span>' +
                '<span class="chapter-era">' + escapeHtml(chapter.era) + '</span>' +
              '</div>' +
              '<h3 class="chapter-title">' + escapeHtml(chapter.title) + '</h3>' +
            '</div>' +
            '<span class="chapter-chevron" aria-hidden="true">▾</span>' +
          '</button>' +
          '<div class="chapter-body">' +
            '<p class="chapter-intro">' + escapeHtml(chapter.intro) + '</p>' +
            '<div class="people-grid">' + cardsHtml + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    container.innerHTML = html;

    /* Eventos de acordeón y tarjetas */
    container.addEventListener('click', function (e) {
      var trigger = e.target.closest('.chapter-trigger');
      if (trigger) {
        var card = trigger.closest('.chapter-card');
        if (!card) return;
        var open = card.classList.toggle('is-open');
        trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
        return;
      }

      var personBtn = e.target.closest('.person-card');
      if (personBtn) {
        var pid = personBtn.getAttribute('data-person-id');
        openPersonById(pid);
      }
    });

    /* Botón abrir/cerrar todos los capítulos */
    var toggleAllBtn = $('btnToggleAllChapters');
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener('click', function () {
        state.allChaptersOpen = !state.allChaptersOpen;
        var cards = container.querySelectorAll('.chapter-card');
        cards.forEach(function (card) {
          card.classList.toggle('is-open', state.allChaptersOpen);
          var trig = card.querySelector('.chapter-trigger');
          if (trig) trig.setAttribute('aria-expanded', state.allChaptersOpen ? 'true' : 'false');
        });
        toggleAllBtn.textContent = state.allChaptersOpen
          ? 'Cerrar capítulos para ver con calma'
          : 'Abrir todos los capítulos';
      });
    }

    /* Botón directo a Capítulo 3 (Tus Tíos) */
    var jumpTiosBtn = $('btnJumpTios');
    if (jumpTiosBtn) {
      jumpTiosBtn.addEventListener('click', function () {
        openAndScrollToTios();
      });
    }

    /* Botón directo a Capítulo 8 (Rama Mamá Artemia) */
    var jumpArtemiaBtn = $('btnJumpArtemia');
    if (jumpArtemiaBtn) {
      jumpArtemiaBtn.addEventListener('click', function () {
        openAndScrollToArtemia();
      });
    }
  }

  function openAndScrollToTios() {
    var tiosCard = $('tios');
    if (!tiosCard) return;
    tiosCard.classList.add('is-open');
    var trig = tiosCard.querySelector('.chapter-trigger');
    if (trig) trig.setAttribute('aria-expanded', 'true');
    tiosCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveNavTab('tios');
  }

  function openAndScrollToArtemia() {
    var artemiaCard = $('cap-artemia');
    if (!artemiaCard) return;
    artemiaCard.classList.add('is-open');
    var trig = artemiaCard.querySelector('.chapter-trigger');
    if (trig) trig.setAttribute('aria-expanded', 'true');
    artemiaCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveNavTab('arbol');
  }

  function findPersonById(personId) {
    for (var i = 0; i < ARBOL.chapters.length; i++) {
      var list = ARBOL.chapters[i].people || [];
      for (var j = 0; j < list.length; j++) {
        if (list[j].id === personId) {
          return list[j];
        }
      }
    }
    return null;
  }

  /* ========================================================================
     3. FICHA DE PERSONA (BOTTOM-SHEET MÓVIL / SIDE-DRAWER ESCRITORIO)
     ======================================================================== */
  function openPersonById(personId) {
    var person = findPersonById(personId);
    if (!person) return;

    var backdrop = $('personDrawerBackdrop');
    var chainEl = $('sheetChain');
    var nameEl = $('sheetPersonName');
    var formalEl = $('sheetPersonFormal');
    var datesEl = $('sheetPersonDates');
    var bodyEl = $('sheetBody');

    /* Cadena familiar */
    var chain = person.chain || ['Cata', person.name];
    chainEl.innerHTML = chain.map(function (node, idx) {
      var isLast = idx === chain.length - 1;
      var arrow = idx > 0 ? '<span class="chain-arrow" aria-hidden="true">→</span>' : '';
      return arrow + '<span class="chain-pill' + (isLast ? ' is-last' : '') + '">' + escapeHtml(node) + '</span>';
    }).join('');

    nameEl.textContent = person.name;
    formalEl.textContent = person.formalName && person.formalName !== person.name ? person.formalName : person.relation;
    datesEl.textContent = person.dates || '';

    var storyHtml = (person.story || []).map(function (p) {
      return '<p>' + escapeHtml(p) + '</p>';
    }).join('');

    var highlightsHtml = '';
    if (person.highlights && person.highlights.length) {
      highlightsHtml =
        '<div class="sheet-facts">' +
          '<h4>Datos confirmados</h4>' +
          '<ul>' +
            person.highlights.map(function (h) { return '<li>' + escapeHtml(h) + '</li>'; }).join('') +
          '</ul>' +
        '</div>';
    }

    var docsHtml = '';
    if (person.docs && person.docs.length) {
      docsHtml =
        '<h4 class="sheet-docs-heading">Documentos y recuerdos relacionados</h4>' +
        '<div class="sheet-docs-list">' +
          person.docs.map(function (d) {
            return (
              '<button type="button" class="gold-doc-btn" data-open-doc="' + escapeHtml(d.asset) + '">' +
                '<span>📜 Ver Documento Original: ' + escapeHtml(d.label) + '</span>' +
                '<span aria-hidden="true">→</span>' +
              '</button>'
            );
          }).join('') +
        '</div>';
    }

    bodyEl.innerHTML = '<div class="sheet-story">' + storyHtml + '</div>' + highlightsHtml + docsHtml;
    bodyEl.scrollTop = 0;

    backdrop.hidden = false;
    backdrop.classList.add('is-open');
    syncBodyLock();
    $('btnClosePerson').focus();
  }

  function closePersonDrawer() {
    var backdrop = $('personDrawerBackdrop');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.hidden = true;
    syncBodyLock();
  }

  function initPersonDrawerEvents() {
    var backdrop = $('personDrawerBackdrop');
    var closeBtn = $('btnClosePerson');
    var bodyEl = $('sheetBody');

    if (closeBtn) closeBtn.addEventListener('click', closePersonDrawer);

    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closePersonDrawer();
      });
    }

    if (bodyEl) {
      bodyEl.addEventListener('click', function (e) {
        var docBtn = e.target.closest('[data-open-doc]');
        if (!docBtn) return;
        var asset = docBtn.getAttribute('data-open-doc');
        openDocumentModalByAsset(asset, ALL_DOCS);
      });
    }
  }

  /* ========================================================================
     4. BÓVEDA DE 95 DOCUMENTOS EN ESPAÑOL
     ======================================================================== */
  function renderVaultFilters() {
    var container = $('vaultFilters');
    if (!container) return;

    var counts = { all: ALL_DOCS.length };
    ALL_DOCS.forEach(function (doc) {
      counts[doc.category] = (counts[doc.category] || 0) + 1;
    });

    container.innerHTML = FILTER_PILLS.map(function (pill) {
      var active = pill.id === state.activeFilter;
      var c = counts[pill.id] || 0;
      return (
        '<button type="button" class="filter-pill' + (active ? ' is-active' : '') + '" role="tab" aria-selected="' + (active ? 'true' : 'false') + '" data-filter="' + escapeHtml(pill.id) + '">' +
          escapeHtml(pill.label) + ' (' + c + ')' +
        '</button>'
      );
    }).join('');
  }

  function applyVaultFilter() {
    var q = normalizeText(state.searchQuery.trim());
    state.filteredDocs = ALL_DOCS.filter(function (doc) {
      if (state.activeFilter !== 'all' && doc.category !== state.activeFilter) {
        return false;
      }
      if (!q) return true;
      var haystack = normalizeText(
        doc.title + ' ' + doc.date + ' ' + doc.place + ' ' + doc.relationBadge + ' ' + doc.summary + ' ' + doc.lecturaClara
      );
      return haystack.indexOf(q) !== -1;
    });

    renderVaultGrid();
  }

  function renderVaultGrid() {
    var grid = $('vaultGrid');
    var countEl = $('vaultCount');
    if (!grid) return;

    var list = state.filteredDocs;
    if (countEl) {
      countEl.textContent = list.length === 1
        ? 'Mostrando 1 documento'
        : 'Mostrando ' + list.length + ' de ' + ALL_DOCS.length + ' piezas';
    }

    if (!list.length) {
      grid.innerHTML =
        '<div class="empty-vault">' +
          '<p style="margin:0 0 8px;font-size:1.05rem;color:var(--linen);">No encontramos ningún documento con esa búsqueda.</p>' +
          '<p style="margin:0;">Prueba con otro nombre o año (por ejemplo: Pedro, Graciano, Catalina, Hidalgo, El Salto, Ferreira o 1595) o toca <strong>Todos</strong>.</p>' +
        '</div>';
      return;
    }

    grid.innerHTML = list.map(function (doc) {
      var isPedro = doc.asset.indexOf('pedro_balderas_arteaga_portrait_card') !== -1;
      var imgClass = isPedro ? 'pedro-card-preview' : '';
      return (
        '<button type="button" class="doc-card" data-doc-asset="' + escapeHtml(doc.asset) + '">' +
          '<div class="doc-card-media">' +
            '<img class="' + imgClass + '" src="' + escapeHtml(doc.asset) + '" alt="' + escapeHtml(doc.title) + '" loading="lazy" />' +
          '</div>' +
          '<div class="doc-card-body">' +
            (doc.relationBadge ? '<span class="doc-rel-badge">' + escapeHtml(doc.relationBadge) + '</span>' : '') +
            '<h3 class="doc-title">' + escapeHtml(doc.title) + '</h3>' +
            '<p class="doc-meta">' + escapeHtml(doc.date) + (doc.place ? ' · ' + escapeHtml(doc.place) : '') + '</p>' +
            '<p class="doc-summary">' + escapeHtml(doc.summary) + '</p>' +
            '<span class="doc-open-cta">📜 Abrir y leer en español →</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
  }

  function initVaultEvents() {
    var filtersEl = $('vaultFilters');
    var searchEl = $('vaultSearch');
    var gridEl = $('vaultGrid');

    if (filtersEl) {
      filtersEl.addEventListener('click', function (e) {
        var btn = e.target.closest('.filter-pill');
        if (!btn) return;
        state.activeFilter = btn.getAttribute('data-filter') || 'all';
        renderVaultFilters();
        applyVaultFilter();
      });
    }

    if (searchEl) {
      searchEl.addEventListener('input', function () {
        state.searchQuery = searchEl.value || '';
        applyVaultFilter();
      });
    }

    if (gridEl) {
      gridEl.addEventListener('click', function (e) {
        var card = e.target.closest('.doc-card');
        if (!card) return;
        var asset = card.getAttribute('data-doc-asset');
        openDocumentModalByAsset(asset, state.filteredDocs);
      });
    }
  }

  /* ========================================================================
     5. RECUERDOS Y LUGARES (FOTOS DE FAMILIA + ZÓCALO 2009 + 12 LUGARES)
     ======================================================================== */
  function renderRecuerdos() {
    var fotosGrid = $('fotosGrid');
    var lugaresGrid = $('lugaresGrid');

    if (fotosGrid && ARBOL.recuerdos && ARBOL.recuerdos.fotos) {
      fotosGrid.innerHTML = ARBOL.recuerdos.fotos.map(function (foto) {
        var imgClass = foto.isPedroCard ? 'pedro-album-crop' : '';
        return (
          '<button type="button" class="memory-card" data-memory-asset="' + escapeHtml(foto.asset) + '">' +
            '<div class="memory-photo-wrap">' +
              '<img class="' + imgClass + '" src="' + escapeHtml(foto.asset) + '" alt="' + escapeHtml(foto.title) + '" loading="lazy" />' +
            '</div>' +
            '<div class="memory-text">' +
              '<p class="memory-meta">' + escapeHtml(foto.date) + '</p>' +
              '<h4 class="memory-title">' + escapeHtml(foto.title) + '</h4>' +
              '<p class="memory-caption">' + escapeHtml(foto.caption) + '</p>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      fotosGrid.addEventListener('click', function (e) {
        var card = e.target.closest('.memory-card');
        if (!card) return;
        var asset = card.getAttribute('data-memory-asset');
        var fotoDocs = ARBOL.recuerdos.fotos.map(function (f) {
          return findDocByAsset(f.asset);
        }).filter(Boolean);
        openDocumentModalByAsset(asset, fotoDocs.length ? fotoDocs : ALL_DOCS);
      });
    }

    if (lugaresGrid && ARBOL.recuerdos && ARBOL.recuerdos.lugares) {
      lugaresGrid.innerHTML = ARBOL.recuerdos.lugares.map(function (lugar) {
        return (
          '<button type="button" class="memory-card" data-memory-asset="' + escapeHtml(lugar.asset) + '">' +
            '<div class="memory-photo-wrap">' +
              '<img src="' + escapeHtml(lugar.asset) + '" alt="' + escapeHtml(lugar.title) + '" loading="lazy" />' +
            '</div>' +
            '<div class="memory-text">' +
              '<p class="memory-meta">' + escapeHtml(lugar.region) + '</p>' +
              '<h4 class="memory-title">' + escapeHtml(lugar.title) + '</h4>' +
              '<p class="memory-caption">' + escapeHtml(lugar.caption) + '</p>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      lugaresGrid.addEventListener('click', function (e) {
        var card = e.target.closest('.memory-card');
        if (!card) return;
        var asset = card.getAttribute('data-memory-asset');
        var lugarDocs = ARBOL.recuerdos.lugares.map(function (l) {
          return findDocByAsset(l.asset);
        }).filter(Boolean);
        openDocumentModalByAsset(asset, lugarDocs.length ? lugarDocs : ALL_DOCS);
      });
    }
  }

  function findDocByAsset(asset) {
    for (var i = 0; i < ALL_DOCS.length; i++) {
      if (ALL_DOCS[i].asset === asset) return ALL_DOCS[i];
    }
    return null;
  }

  /* ========================================================================
     6. LECTOR MODAL DE DOCUMENTOS (ZOOM, ACLARAR TINTA, ANTERIOR/SIGUIENTE)
     ======================================================================== */
  function openDocumentModalByAsset(asset, list) {
    var activeList = (Array.isArray(list) && list.length) ? list : ALL_DOCS;
    var idx = -1;
    for (var i = 0; i < activeList.length; i++) {
      if (activeList[i].asset === asset) {
        idx = i;
        break;
      }
    }
    if (idx === -1) {
      activeList = ALL_DOCS;
      for (var j = 0; j < ALL_DOCS.length; j++) {
        if (ALL_DOCS[j].asset === asset) {
          idx = j;
          break;
        }
      }
    }
    if (idx === -1) return;

    state.modalList = activeList;
    state.modalIndex = idx;
    state.zoomLevel = 1;
    state.inkEnhanced = false;

    renderModalDocument();

    var backdrop = $('docModalBackdrop');
    backdrop.hidden = false;
    backdrop.classList.add('is-open');
    syncBodyLock();
    $('btnCloseDoc').focus();
  }

  function renderModalDocument() {
    var doc = state.modalList[state.modalIndex];
    if (!doc) return;

    var img = $('docModalImg');
    var stage = $('docImageStage');
    var counter = $('docCounter');

    counter.textContent = (state.modalIndex + 1) + ' de ' + state.modalList.length;

    img.src = doc.asset;
    img.alt = doc.title;
    applyImageVisualState();

    if (stage) {
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
    }

    var badgeEl = $('readerBadge');
    badgeEl.textContent = doc.relationBadge || 'Archivo Familiar';
    badgeEl.style.display = doc.relationBadge ? 'inline-block' : 'none';

    $('readerTitle').textContent = doc.title;
    $('readerDate').textContent = doc.date ? '📅 ' + doc.date : '';
    $('readerPlace').textContent = doc.place ? '📍 ' + doc.place : '';
    $('readerSummary').textContent = doc.summary || '';

    var factsEl = $('readerFacts');
    if (doc.keyFacts && doc.keyFacts.length) {
      factsEl.innerHTML = doc.keyFacts.map(function (f) {
        return '<li>' + escapeHtml(f) + '</li>';
      }).join('');
      factsEl.style.display = 'block';
    } else {
      factsEl.innerHTML = '';
      factsEl.style.display = 'none';
    }

    var transcriptBlock = $('readerTranscriptBlock');
    var transcriptEl = $('readerTranscript');
    if (doc.lecturaClara) {
      transcriptEl.textContent = doc.lecturaClara;
      transcriptBlock.style.display = 'block';
    } else {
      transcriptBlock.style.display = 'none';
    }

    var origWrap = $('readerOriginalWrap');
    var origEl = $('readerOriginal');
    if (doc.textoOriginal) {
      origEl.textContent = doc.textoOriginal;
      origWrap.style.display = 'block';
      origWrap.open = false;
    } else {
      origWrap.style.display = 'none';
    }

    var sourceEl = $('readerSource');
    sourceEl.textContent = doc.source ? 'Fuente histórica: ' + doc.source : '';
    sourceEl.style.display = doc.source ? 'block' : 'none';

    var readingPane = $('docReadingPane');
    if (readingPane) readingPane.scrollTop = 0;
  }

  function applyImageVisualState() {
    var img = $('docModalImg');
    var inkBtn = $('btnInkEnhance');
    if (!img) return;

    if (state.zoomLevel <= 1) {
      img.classList.remove('is-zoomed');
      img.style.width = '';
    } else {
      img.classList.add('is-zoomed');
      img.style.width = Math.round(state.zoomLevel * 100) + '%';
    }

    img.classList.toggle('ink-enhanced', state.inkEnhanced);
    if (inkBtn) {
      inkBtn.setAttribute('aria-pressed', state.inkEnhanced ? 'true' : 'false');
    }
  }

  function closeDocumentModal() {
    var backdrop = $('docModalBackdrop');
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.hidden = true;
    syncBodyLock();
  }

  function stepModal(delta) {
    if (!state.modalList.length) return;
    state.modalIndex = (state.modalIndex + delta + state.modalList.length) % state.modalList.length;
    state.zoomLevel = 1;
    renderModalDocument();
  }

  function initDocModalEvents() {
    var backdrop = $('docModalBackdrop');
    var img = $('docModalImg');

    $('btnCloseDoc').addEventListener('click', closeDocumentModal);
    $('btnDocPrev').addEventListener('click', function () { stepModal(-1); });
    $('btnDocNext').addEventListener('click', function () { stepModal(1); });

    $('btnZoomIn').addEventListener('click', function () {
      state.zoomLevel = Math.min(3.0, Number((state.zoomLevel + 0.5).toFixed(2)));
      applyImageVisualState();
    });

    $('btnZoomOut').addEventListener('click', function () {
      state.zoomLevel = Math.max(1, Number((state.zoomLevel - 0.5).toFixed(2)));
      applyImageVisualState();
    });

    $('btnZoomReset').addEventListener('click', function () {
      state.zoomLevel = 1;
      applyImageVisualState();
    });

    $('btnInkEnhance').addEventListener('click', function () {
      state.inkEnhanced = !state.inkEnhanced;
      applyImageVisualState();
    });

    if (img) {
      img.addEventListener('click', function () {
        state.zoomLevel = state.zoomLevel > 1 ? 1 : 2.0;
        applyImageVisualState();
      });
    }

    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) closeDocumentModal();
      });
    }

    document.addEventListener('keydown', function (e) {
      var docOpen = !$('docModalBackdrop').hidden;
      var personOpen = !$('personDrawerBackdrop').hidden;

      if (e.key === 'Escape') {
        if (docOpen) {
          closeDocumentModal();
        } else if (personOpen) {
          closePersonDrawer();
        }
      } else if (docOpen && e.key === 'ArrowRight') {
        stepModal(1);
      } else if (docOpen && e.key === 'ArrowLeft') {
        stepModal(-1);
      }
    });
  }

  /* ========================================================================
     7. NAVEGACIÓN POR ANCLAS (#arbol, #tios, #documentos, #recuerdos, ?doc=)
     ======================================================================== */
  function setActiveNavTab(key) {
    var tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(function (tab) {
      tab.classList.toggle('is-active', tab.getAttribute('data-nav') === key);
    });
  }

  function handleHashRouting() {
    var hash = (window.location.hash || '').replace('#', '');
    if (hash === 'tios') {
      openAndScrollToTios();
    } else if (hash === 'artemia' || hash === 'cap-artemia') {
      openAndScrollToArtemia();
    } else if (hash === 'arbol' || hash === 'documentos' || hash === 'recuerdos') {
      setActiveNavTab(hash);
    }
  }

  function initNavigation() {
    var tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function (e) {
        var key = tab.getAttribute('data-nav');
        setActiveNavTab(key);
        if (key === 'tios') {
          e.preventDefault();
          openAndScrollToTios();
          try {
            history.replaceState(null, '', '#tios');
          } catch (err) {}
        }
      });
    });

    window.addEventListener('hashchange', handleHashRouting);

    /* Verificar si viene parámetro ?doc= desde la película */
    try {
      var params = new URLSearchParams(window.location.search);
      var docParam = params.get('doc');
      if (docParam && findDocByAsset(docParam)) {
        openDocumentModalByAsset(docParam, ALL_DOCS);
      }
    } catch (e) {}

    handleHashRouting();
  }

  /* ========================================================================
     INICIALIZACIÓN
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', function () {
    initTextSizeToggle();
    renderTreeChapters();
    initPersonDrawerEvents();
    renderVaultFilters();
    applyVaultFilter();
    initVaultEvents();
    renderRecuerdos();
    initDocModalEvents();
    initNavigation();
  });
})();
