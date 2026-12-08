(function () {
  'use strict';

  var DATA = window.FINCA_DATA;
  var LOGIC = window.FincaLogic;
  if (!DATA || !LOGIC) return;

  var SITE_CONFIG = DATA.SITE_CONFIG;
  var GALLERY_PHOTOS = DATA.GALLERY_PHOTOS;
  var GALLERY_VIDEOS = DATA.GALLERY_VIDEOS;
  var COUNTRY_DIAL_CODES = DATA.COUNTRY_DIAL_CODES;
  var CONTENT = DATA.CONTENT;

  var STAGE_ITEMS = GALLERY_PHOTOS.map(function (photo, idx) {
    return { kind: 'photo', photo: photo, photoNumber: idx + 1 };
  }).concat(
    GALLERY_VIDEOS.map(function (video, idx) {
      return { kind: 'video', video: video, videoNumber: idx + 1 };
    })
  );

  var state = {
    language: 'en',
    scrolled: false,
    mobileMenuOpen: false,
    lightboxOpen: false,
    lightboxMode: 'grid',
    lightboxTab: 'all',
    stageIndex: 0,
    playingVideoId: null,
    agentModalOpen: false,
    submitting: false,
    submitStatus: null, // null | 'sent' | 'fallback'
    submittedMailto: '',
    copied: false,
    selectedDialKey: '+57|Colombia',
    formData: {
      fullName: '',
      email: '',
      countryCode: '+57',
      phone: '',
      country: '',
    },
    formErrors: {},
  };

  function $(id) {
    return document.getElementById(id);
  }

  function setText(id, value) {
    var el = $(id);
    if (el) el.textContent = value;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* -------------------------------------------------------------------------- */
  /* Header Scroll & Mobile Drawer                                              */
  /* -------------------------------------------------------------------------- */
  function syncHeaderStyle() {
    var header = $('site-header');
    var navLinks = document.querySelectorAll('[data-nav-link]');
    var switcher = $('desktop-lang-switcher');
    var inquireBtn = $('header-inquire-btn');
    var enBtn = $('lang-en-desktop');
    var esBtn = $('lang-es-desktop');

    if (!header) return;
    var solid = state.scrolled || state.mobileMenuOpen;

    header.className =
      'fixed inset-x-0 top-0 z-40 transition-colors duration-200 ' +
      (solid
        ? 'border-b border-[#E2E0D8] bg-[#FCFBF9]/95 text-[#171A18] backdrop-blur-md'
        : 'bg-gradient-to-b from-black/55 to-transparent text-[#FCFBF9]');

    navLinks.forEach(function (link) {
      link.className =
        'shrink-0 whitespace-nowrap text-sm font-medium transition-colors duration-150 underline-offset-8 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8AF82] ' +
        (state.scrolled
          ? 'text-[#39403B] hover:text-[#171A18]'
          : 'text-[#FCFBF9]/90 hover:text-white');
    });

    if (switcher) {
      switcher.className =
        'flex items-center rounded-md border p-0.5 text-xs font-medium ' +
        (state.scrolled
          ? 'border-[#E2E0D8] bg-[#F6F5F1]'
          : 'border-white/25 bg-black/25');
    }

    function applyLangBtnClass(btn, active) {
      if (!btn) return;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      btn.className =
        'cursor-pointer whitespace-nowrap rounded px-2.5 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#C8AF82] ' +
        (active
          ? state.scrolled
            ? 'bg-[#1C3227] text-[#FCFBF9]'
            : 'bg-[#FCFBF9] text-[#171A18]'
          : state.scrolled
            ? 'text-[#525954] hover:text-[#171A18]'
            : 'text-white/80 hover:text-white');
    }

    applyLangBtnClass(enBtn, state.language === 'en');
    applyLangBtnClass(esBtn, state.language === 'es');

    if (inquireBtn) {
      inquireBtn.className =
        'cursor-pointer shrink-0 whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82] ' +
        (state.scrolled
          ? 'bg-[#1C3227] text-[#FCFBF9] hover:bg-[#14251C]'
          : 'bg-[#FCFBF9] text-[#171A18] hover:bg-[#EAE7DF]');
    }

    var mobileEn = $('lang-en-mobile');
    var mobileEs = $('lang-es-mobile');
    if (mobileEn) {
      mobileEn.setAttribute('aria-pressed', state.language === 'en' ? 'true' : 'false');
      mobileEn.className =
        'min-h-[36px] cursor-pointer rounded px-3 py-1.5 ' +
        (state.language === 'en' ? 'bg-[#1C3227] text-[#FCFBF9]' : 'text-[#525954]');
    }
    if (mobileEs) {
      mobileEs.setAttribute('aria-pressed', state.language === 'es' ? 'true' : 'false');
      mobileEs.className =
        'min-h-[36px] cursor-pointer rounded px-3 py-1.5 ' +
        (state.language === 'es' ? 'bg-[#1C3227] text-[#FCFBF9]' : 'text-[#525954]');
    }
  }

  function setMobileMenuOpen(open) {
    state.mobileMenuOpen = open;
    var drawer = $('mobile-nav-drawer');
    var toggleBtn = $('mobile-menu-toggle');
    var iconMenu = $('mobile-icon-menu');
    var iconClose = $('mobile-icon-close');
    var copy = CONTENT[state.language].nav;

    if (drawer) drawer.classList.toggle('hidden', !open);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggleBtn.setAttribute('aria-label', open ? copy.menuClose : copy.menuOpen);
    }
    if (iconMenu) iconMenu.classList.toggle('hidden', open);
    if (iconClose) iconClose.classList.toggle('hidden', !open);
    syncHeaderStyle();
  }

  /* -------------------------------------------------------------------------- */
  /* Body Scroll Lock                                                           */
  /* -------------------------------------------------------------------------- */
  function syncBodyScrollLock() {
    document.body.style.overflow =
      state.lightboxOpen || state.agentModalOpen ? 'hidden' : '';
  }

  /* -------------------------------------------------------------------------- */
  /* Hero Vimeo Background Setup                                                */
  /* -------------------------------------------------------------------------- */
  function initHeroVimeo() {
    var iframe = $('hero-vimeo-iframe');
    if (!iframe) return;
    iframe.src = LOGIC.buildVimeoBackgroundEmbedUrl(SITE_CONFIG.heroVimeoId);

    window.addEventListener('message', function (event) {
      if (event.origin !== 'https://player.vimeo.com') return;
      var vimeoEvent = LOGIC.parseVimeoPlayerEvent(event.data);
      if (!vimeoEvent) return;

      if (vimeoEvent === 'ready' && iframe.contentWindow) {
        var target = iframe.contentWindow;
        var cmds = [
          { method: 'addEventListener', value: 'play' },
          { method: 'addEventListener', value: 'playing' },
          { method: 'addEventListener', value: 'timeupdate' },
          { method: 'setVolume', value: 0 },
          { method: 'play' },
        ];
        cmds.forEach(function (cmd) {
          target.postMessage(JSON.stringify(cmd), 'https://player.vimeo.com');
        });
      } else if (
        vimeoEvent === 'play' ||
        vimeoEvent === 'playing' ||
        vimeoEvent === 'timeupdate'
      ) {
        iframe.classList.remove('opacity-0');
        iframe.classList.add('opacity-100');
      }
    });
  }

  /* -------------------------------------------------------------------------- */
  /* Render Bilingual Page Content                                              */
  /* -------------------------------------------------------------------------- */
  function renderLanguage() {
    var lang = state.language;
    var copy = CONTENT[lang];

    document.documentElement.lang = lang;
    document.title = copy.metaTitle;

    // Navigation & Header
    document.querySelectorAll('[data-i18n-nav="about"]').forEach(function (el) { el.textContent = copy.nav.about; });
    document.querySelectorAll('[data-i18n-nav="features"]').forEach(function (el) { el.textContent = copy.nav.features; });
    document.querySelectorAll('[data-i18n-nav="facilities"]').forEach(function (el) { el.textContent = copy.nav.facilities; });
    document.querySelectorAll('[data-i18n-nav="gallery"]').forEach(function (el) { el.textContent = copy.nav.gallery; });
    document.querySelectorAll('[data-i18n-nav="inquire"]').forEach(function (el) { el.textContent = copy.nav.inquire; });

    var toggleBtn = $('mobile-menu-toggle');
    if (toggleBtn) {
      toggleBtn.setAttribute(
        'aria-label',
        state.mobileMenuOpen ? copy.nav.menuClose : copy.nav.menuOpen
      );
    }

    // Hero
    var heroPoster = $('hero-poster-img');
    if (heroPoster) heroPoster.alt = copy.hero.posterAlt;
    setText('hero-headline', copy.hero.headline);
    setText('hero-subheadline', copy.hero.subheadline);
    setText('hero-primary-cta', copy.hero.primaryCta);
    setText('hero-secondary-cta', copy.hero.secondaryCta);
    setText('hero-location-line', copy.hero.locationLine);
    setText('hero-scroll-hint', copy.hero.scrollHint);

    // About
    setText('about-kicker', copy.about.kicker);
    setText('about-heading', copy.about.heading);
    setText('about-lead', copy.about.lead);
    setText('about-body', copy.about.body);
    var aboutImg = $('about-estate-img');
    if (aboutImg) aboutImg.alt = GALLERY_PHOTOS[5].alt[lang];

    var factsContainer = $('about-facts-strip');
    if (factsContainer) {
      factsContainer.innerHTML = copy.about.facts
        .map(function (fact) {
          return (
            '<div class="py-2 pr-4 sm:py-0">' +
            '<p class="font-display text-3xl font-medium tabular-nums text-[#1C3227] sm:text-4xl">' +
            escapeHtml(fact.value) +
            '</p>' +
            '<p class="mt-1.5 text-xs leading-snug text-[#525954] sm:text-sm">' +
            escapeHtml(fact.label) +
            '</p>' +
            '</div>'
          );
        })
        .join('');
    }

    // Features
    setText('features-kicker', copy.features.kicker);
    setText('features-heading', copy.features.heading);
    setText('features-intro', copy.features.intro);
    var featuresImg = $('features-living-img');
    if (featuresImg) featuresImg.alt = GALLERY_PHOTOS[1].alt[lang];

    var featuresGrid = $('features-items-grid');
    if (featuresGrid) {
      featuresGrid.innerHTML = copy.features.items
        .map(function (item) {
          return (
            '<article class="flex flex-col justify-between border-t border-[#E2E0D8] pt-6">' +
            '<div>' +
            '<span class="font-display text-xl tabular-nums text-[#8F754B]">' +
            escapeHtml(item.number) +
            '</span>' +
            '<h3 class="mt-2 font-display text-2xl font-medium leading-snug text-[#171A18]">' +
            escapeHtml(item.title) +
            '</h3>' +
            '<p class="mt-2.5 text-sm font-medium leading-relaxed text-[#252B27]">' +
            escapeHtml(item.summary) +
            '</p>' +
            '<p class="mt-2 text-sm leading-relaxed text-[#525954]">' +
            escapeHtml(item.detail) +
            '</p>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    // Facilities
    setText('facilities-kicker', copy.facilities.kicker);
    setText('facilities-heading', copy.facilities.heading);
    setText('facilities-intro', copy.facilities.intro);

    var facilitiesGrid = $('facilities-categories-grid');
    if (facilitiesGrid) {
      facilitiesGrid.innerHTML = copy.facilities.categories
        .map(function (category, idx) {
          var listItems = category.items
            .map(function (text) {
              return (
                '<li class="border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0">' +
                escapeHtml(text) +
                '</li>'
              );
            })
            .join('');
          return (
            '<div class="border-t border-white/20 pt-6">' +
            '<div class="flex items-baseline justify-between gap-4">' +
            '<h3 class="font-display text-2xl font-medium text-[#FCFBF9]">' +
            escapeHtml(category.title) +
            '</h3>' +
            '<span class="font-display text-base tabular-nums text-[#C8AF82]">0' +
            (idx + 1) +
            '</span>' +
            '</div>' +
            '<ul class="mt-5 space-y-3.5 text-sm leading-relaxed tracking-[0.01em] text-[#F6F5F1]/85">' +
            listItems +
            '</ul>' +
            '</div>'
          );
        })
        .join('');
    }

    // Gallery Section
    setText('gallery-kicker', copy.gallery.kicker);
    setText('gallery-heading', copy.gallery.heading);
    setText('gallery-intro', copy.gallery.intro);
    setText('gallery-show-all-label', copy.gallery.showAllButton);
    setText('gallery-sixth-link', GALLERY_PHOTOS[5].title[lang] + ' →');

    var mosaicButtons = document.querySelectorAll('[data-mosaic-index]');
    mosaicButtons.forEach(function (btn) {
      var idx = Number(btn.getAttribute('data-mosaic-index'));
      var photo = GALLERY_PHOTOS[idx];
      if (!photo) return;
      btn.setAttribute('aria-label', photo.title[lang] + ' — ' + copy.gallery.showAllButton);
      var img = btn.querySelector('img');
      if (img) img.alt = photo.alt[lang];
      var caption = btn.querySelector('[data-mosaic-caption]');
      if (caption) caption.textContent = photo.category[lang] + ' · ' + photo.title[lang];
    });

    // CTA Section
    setText('cta-kicker', copy.cta.kicker);
    setText('cta-heading', copy.cta.heading);
    setText('cta-description', copy.cta.description);
    setText('cta-rent-eyebrow', copy.cta.rentCard.eyebrow);
    setText('cta-rent-title', copy.cta.rentCard.title);
    setText('cta-rent-copy', copy.cta.rentCard.copy);
    setText('cta-rent-details', copy.cta.rentCard.details);
    setText('cta-rent-button', copy.cta.rentCard.button);
    setText('cta-buy-eyebrow', copy.cta.buyCard.eyebrow);
    setText('cta-buy-title', copy.cta.buyCard.title);
    setText('cta-buy-copy', copy.cta.buyCard.copy);
    setText('cta-buy-details', copy.cta.buyCard.details);
    setText('cta-buy-button', copy.cta.buyCard.button);

    // Footer
    setText('footer-tagline', copy.footer.tagline);
    setText('footer-location', copy.footer.location + ' · ' + SITE_CONFIG.coordinates);
    setText('footer-rent-link', copy.footer.rentalOption);
    setText('footer-buy-btn', copy.footer.salesOption);
    setText('footer-rights', '© ' + new Date().getFullYear() + ' ' + copy.footer.rights);

    // WhatsApp Button
    var waBtn = $('whatsapp-float-btn');
    if (waBtn) {
      waBtn.href = LOGIC.buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, copy.whatsapp.prefillMessage);
      waBtn.setAttribute('aria-label', copy.whatsapp.ariaLabel);
      waBtn.setAttribute('title', copy.whatsapp.tooltip);
    }

    syncHeaderStyle();
    if (state.lightboxOpen) renderLightbox();
    if (state.agentModalOpen) renderAgentModal();
  }

  /* -------------------------------------------------------------------------- */
  /* Airbnb-Style Photo & Video Lightbox                                        */
  /* -------------------------------------------------------------------------- */
  function openLightbox(mode, index) {
    state.lightboxOpen = true;
    state.lightboxMode = mode;
    state.stageIndex = typeof index === 'number' ? index : 0;
    state.playingVideoId = null;
    if (mode === 'grid') {
      state.lightboxTab = 'all';
    }
    syncBodyScrollLock();
    renderLightbox();
  }

  function closeLightbox() {
    if (!state.lightboxOpen) return;
    state.lightboxOpen = false;
    state.playingVideoId = null;
    var rootEl = $('gallery-lightbox-root');
    if (rootEl) rootEl.innerHTML = '';
    syncBodyScrollLock();
  }

  function renderLightbox() {
    var rootEl = $('gallery-lightbox-root');
    if (!rootEl) return;
    if (!state.lightboxOpen) {
      rootEl.innerHTML = '';
      return;
    }

    var lang = state.language;
    var copy = CONTENT[lang].gallery;
    var totalItems = STAGE_ITEMS.length;
    var totalPhotos = GALLERY_PHOTOS.length;
    var totalVideos = GALLERY_VIDEOS.length;

    if (state.lightboxMode === 'stage') {
      var item = STAGE_ITEMS[state.stageIndex] || STAGE_ITEMS[0];
      var isPhoto = item.kind === 'photo';
      var stageTitle = isPhoto ? item.photo.title[lang] : item.video.title[lang];
      var stageCaption = isPhoto ? item.photo.caption[lang] : item.video.caption[lang];
      var stageCategory = isPhoto
        ? item.photo.category[lang]
        : 'Vimeo · ' + LOGIC.formatVideoDuration(item.video.durationSeconds);

      var mediaMarkup = '';
      if (isPhoto) {
        if (item.photo.src) {
          mediaMarkup =
            '<div class="overflow-hidden rounded-lg border border-white/15 bg-black">' +
            '<img src="' + escapeHtml(item.photo.src) + '" alt="' + escapeHtml(item.photo.alt[lang]) + '" loading="lazy" class="max-h-[64vh] w-auto max-w-full object-contain sm:max-h-[68vh]" />' +
            '</div>';
        } else {
          var slotNum = String(item.photoNumber);
          if (slotNum.length < 2) slotNum = '0' + slotNum;
          mediaMarkup =
            '<div class="flex aspect-[16/10] w-full max-w-3xl flex-col items-center justify-center rounded-lg border border-white/15 bg-[#1B1F1D] px-6 text-center">' +
            '<svg viewBox="0 0 24 24" width="36" height="36" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="text-[#C8AF82]/80"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>' +
            '<p class="mt-4 text-xs font-medium tracking-[0.08em] text-[#C8AF82]">' +
            slotNum + ' / ' + totalPhotos + ' · ' + escapeHtml(item.photo.category[lang]) +
            '</p>' +
            '<p class="mt-2 font-display text-2xl font-medium text-[#FCFBF9] sm:text-3xl">' +
            escapeHtml(item.photo.title[lang]) +
            '</p>' +
            '<p class="mt-2 text-xs text-[#FCFBF9]/60">' + escapeHtml(copy.photoSlotReady) + '</p>' +
            '</div>';
        }
      } else {
        var embedSrc = LOGIC.buildVimeoPlayerEmbedUrl(item.video.vimeoId, { autoplay: true });
        mediaMarkup =
          '<div class="aspect-video w-full max-w-4xl overflow-hidden rounded-lg border border-white/15 bg-black shadow-2xl">' +
          '<iframe src="' + escapeHtml(embedSrc) + '" title="' + escapeHtml(item.video.title[lang]) + '" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" class="h-full w-full border-0"></iframe>' +
          '</div>';
      }

      rootEl.innerHTML =
        '<div role="dialog" aria-modal="true" aria-label="' + escapeHtml(stageTitle) + '" data-testid="gallery-lightbox-stage" class="fixed inset-0 z-50 flex flex-col bg-[#111312]/97 text-[#FCFBF9] backdrop-blur-sm">' +
        '  <div class="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-8">' +
        '    <button type="button" data-lb-action="back-to-grid" class="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border border-white/20 px-3 py-1.5 text-sm font-medium text-[#FCFBF9] transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82]">' +
        '      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>' +
        '      <span>' + escapeHtml(copy.backToGrid) + '</span>' +
        '    </button>' +
        '    <div class="hidden items-center gap-2.5 text-sm text-[#FCFBF9]/85 sm:flex">' +
        '      <span class="tabular-nums font-medium text-[#FCFBF9]">' + (state.stageIndex + 1) + ' / ' + totalItems + '</span>' +
        '      <span aria-hidden="true" class="text-white/30">·</span>' +
        '      <span class="text-[#C8AF82]">' + escapeHtml(stageCategory) + '</span>' +
        '    </div>' +
        '    <button type="button" data-lb-action="close" aria-label="' + escapeHtml(copy.closeLightbox) + '" class="inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border border-white/20 px-3.5 py-1.5 text-sm font-medium text-[#FCFBF9] transition-colors hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82]">' +
        '      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>' +
        '      <span>' + escapeHtml(copy.closeShort) + '</span>' +
        '    </button>' +
        '  </div>' +
        '  <div class="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-16">' +
        '    <button type="button" data-lb-action="prev" aria-label="' + escapeHtml(copy.prevPhoto) + '" class="absolute left-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:border-white/70 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82] sm:left-6 sm:h-12 sm:w-12">' +
        '      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>' +
        '    </button>' +
        '    <figure class="flex max-h-full w-full max-w-5xl flex-col items-center">' +
        mediaMarkup +
        '      <figcaption class="mt-4 max-w-2xl text-center">' +
        '        <p class="font-display text-2xl font-medium text-[#FCFBF9]">' + escapeHtml(stageTitle) + '</p>' +
        '        <p class="mt-1.5 text-sm leading-relaxed text-[#FCFBF9]/75">' + escapeHtml(stageCaption) + '</p>' +
        '      </figcaption>' +
        '    </figure>' +
        '    <button type="button" data-lb-action="next" aria-label="' + escapeHtml(copy.nextPhoto) + '" class="absolute right-3 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/55 text-white transition-colors hover:border-white/70 hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8AF82] sm:right-6 sm:h-12 sm:w-12">' +
        '      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>' +
        '    </button>' +
        '  </div>' +
        '</div>';
      return;
    }

    // GRID MODE (Airbnb-Style Tour Modal)
    var showPhotos = state.lightboxTab === 'all' || state.lightboxTab === 'photos';
    var showVideos = state.lightboxTab === 'all' || state.lightboxTab === 'videos';

    var tabs = [
      { id: 'all', label: copy.allTab + ' (' + totalItems + ')' },
      { id: 'photos', label: copy.photosTab + ' (' + totalPhotos + ')' },
      { id: 'videos', label: copy.videosTab + ' (' + totalVideos + ')' },
    ];

    var tabsHtml = tabs
      .map(function (tab) {
        var selected = state.lightboxTab === tab.id;
        return (
          '<button type="button" role="tab" aria-selected="' + (selected ? 'true' : 'false') + '" data-lb-tab="' + tab.id + '" class="cursor-pointer rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:text-sm ' +
          (selected ? 'bg-[#1C3227] text-[#FCFBF9]' : 'text-[#525954] hover:text-[#171A18]') +
          '">' + escapeHtml(tab.label) + '</button>'
        );
      })
      .join('');

    var videosSectionHtml = '';
    if (showVideos) {
      var videoCardsHtml = GALLERY_VIDEOS.map(function (video, idx) {
        var isLead = idx === 0;
        var isPlaying = state.playingVideoId === video.id;
        var mediaBox = isPlaying
          ? '<iframe src="' + escapeHtml(LOGIC.buildVimeoPlayerEmbedUrl(video.vimeoId, { autoplay: true })) + '" title="' + escapeHtml(video.title[lang]) + '" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" class="h-full w-full border-0"></iframe>'
          : '<button type="button" data-lb-play-video="' + escapeHtml(video.id) + '" aria-label="' + escapeHtml(copy.playVideo + ': ' + video.title[lang]) + '" class="group relative flex h-full w-full cursor-pointer items-center justify-center overflow-hidden bg-[#1C231F] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#C8AF82]">' +
            '<img src="' + escapeHtml(video.thumbnailUrl) + '" alt="' + escapeHtml(video.title[lang]) + '" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />' +
            '<div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-black/15" aria-hidden="true"></div>' +
            '<span class="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-black/55 text-[#FCFBF9] shadow-lg backdrop-blur-xs transition-transform duration-150 group-hover:scale-105 group-hover:bg-[#1C3227]/90">' +
            '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true" class="ml-0.5"><polygon points="6 3 20 12 6 21 6 3"/></svg>' +
            '</span>' +
            '<span class="pointer-events-none absolute right-3 bottom-3 z-10 rounded bg-black/75 px-2 py-0.5 text-xs font-medium tabular-nums text-[#FCFBF9]">' +
            LOGIC.formatVideoDuration(video.durationSeconds) +
            '</span>' +
            '</button>';

        return (
          '<article data-testid="lightbox-video-card" class="overflow-hidden rounded-xl border border-[#E2E0D8] bg-[#171A18] ' + (isLead ? 'sm:col-span-2' : '') + '">' +
          '  <div class="relative aspect-video w-full overflow-hidden bg-[#111312]">' + mediaBox + '</div>' +
          '  <div class="flex items-center justify-between gap-3 bg-[#FCFBF9] px-4 py-3 text-[#171A18]">' +
          '    <div class="min-w-0">' +
          '      <p class="truncate text-sm font-medium text-[#171A18]">' + escapeHtml(video.title[lang]) + '</p>' +
          '      <p class="truncate text-xs text-[#525954]">' + escapeHtml(video.caption[lang]) + '</p>' +
          '    </div>' +
          '    <button type="button" data-lb-expand-video="' + idx + '" aria-label="' + escapeHtml(copy.expandMedia + ': ' + video.title[lang]) + '" class="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#E2E0D8] text-[#525954] transition-colors hover:border-[#171A18] hover:text-[#171A18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]">' +
          '      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/></svg>' +
          '    </button>' +
          '  </div>' +
          '</article>'
        );
      }).join('');

      videosSectionHtml =
        '<section aria-labelledby="lightbox-videos-heading" data-testid="lightbox-videos-section">' +
        '  <div class="flex flex-wrap items-end justify-between gap-3 border-b border-[#E2E0D8] pb-4">' +
        '    <div>' +
        '      <p class="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#8F754B]">' +
        '        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/></svg>' +
        '        <span>Vimeo · ' + totalVideos + '</span>' +
        '      </p>' +
        '      <h3 id="lightbox-videos-heading" class="mt-1.5 font-display text-2xl font-medium text-[#171A18] sm:text-3xl">' + escapeHtml(copy.videosSectionHeading) + '</h3>' +
        '      <p class="mt-1 text-sm text-[#525954]">' + escapeHtml(copy.videosSectionSubheading) + '</p>' +
        '    </div>' +
        '  </div>' +
        '  <div class="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">' + videoCardsHtml + '</div>' +
        '</section>';
    }

    var photosSectionHtml = '';
    if (showPhotos) {
      var photoCardsHtml = GALLERY_PHOTOS.map(function (photo, idx) {
        var span = LOGIC.getAirbnbGridSpan(idx);
        var num = String(idx + 1);
        if (num.length < 2) num = '0' + num;
        var hasImage = Boolean(photo.src);

        var inner = hasImage
          ? '<img src="' + escapeHtml(photo.src) + '" alt="' + escapeHtml(photo.alt[lang]) + '" loading="lazy" class="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]" />' +
            '<div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-80 transition-opacity duration-200 group-hover:opacity-100" aria-hidden="true"></div>' +
            '<div class="pointer-events-none absolute right-4 bottom-3.5 left-4 flex items-end justify-between gap-3 text-[#FCFBF9]">' +
            '  <div>' +
            '    <p class="text-[11px] font-medium tracking-[0.06em] text-[#C8AF82]">' + escapeHtml(photo.category[lang]) + '</p>' +
            '    <p class="text-sm font-medium">' + escapeHtml(photo.title[lang]) + '</p>' +
            '  </div>' +
            '  <span class="shrink-0 text-xs tabular-nums text-[#FCFBF9]/80">' + num + ' / ' + totalPhotos + '</span>' +
            '</div>'
          : '<div class="flex h-full w-full flex-col justify-between p-5 transition-colors duration-150 group-hover:bg-[#EAE7DF]">' +
            '  <div class="flex items-center justify-between text-xs text-[#8F754B]">' +
            '    <span class="font-medium tracking-[0.05em]">' + escapeHtml(photo.category[lang]) + '</span>' +
            '    <span class="tabular-nums text-[#525954]">' + num + ' / ' + totalPhotos + '</span>' +
            '  </div>' +
            '  <div class="my-auto flex flex-col items-center py-4 text-center">' +
            '    <svg viewBox="0 0 64 28" width="44" height="20" fill="none" aria-hidden="true" class="text-[#8F754B]/55"><path d="M3 24L18 9L29 19L42 6L61 24" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 24H62" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.4"/></svg>' +
            '    <p class="mt-3 font-display text-lg font-medium text-[#171A18] sm:text-xl">' + escapeHtml(photo.title[lang]) + '</p>' +
            '    <p class="mt-1 text-xs text-[#525954]">' + escapeHtml(copy.photoSlotReady) + '</p>' +
            '  </div>' +
            '  <div class="text-[11px] text-[#525954]/80">' + escapeHtml(SITE_CONFIG.propertyName) + '</div>' +
            '</div>';

        return (
          '<button type="button" data-testid="lightbox-photo-card" data-lb-photo-index="' + idx + '" aria-label="' + escapeHtml(num + ' ' + copy.photoOf + ' ' + totalPhotos + ': ' + photo.title[lang]) + '" class="group relative cursor-pointer overflow-hidden rounded-xl border border-[#E2E0D8] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227] ' +
          (span === 'full' ? 'sm:col-span-2 aspect-[16/10]' : 'aspect-[4/3]') + ' ' +
          (hasImage ? 'bg-[#171A18]' : 'bg-[#F3F1EC]') + '">' +
          inner +
          '</button>'
        );
      }).join('');

      photosSectionHtml =
        '<section aria-labelledby="lightbox-photos-heading" data-testid="lightbox-photos-section">' +
        '  <div class="flex flex-wrap items-end justify-between gap-3 border-b border-[#E2E0D8] pb-4">' +
        '    <div>' +
        '      <p class="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.06em] text-[#8F754B]">' +
        '        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>' +
        '        <span>' + totalPhotos + ' ' + escapeHtml(copy.photosTab) + '</span>' +
        '      </p>' +
        '      <h3 id="lightbox-photos-heading" class="mt-1.5 font-display text-2xl font-medium text-[#171A18] sm:text-3xl">' + escapeHtml(copy.photosSectionHeading) + '</h3>' +
        '      <p class="mt-1 text-sm text-[#525954]">' + escapeHtml(copy.photosSectionSubheading) + '</p>' +
        '    </div>' +
        '  </div>' +
        '  <div class="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">' + photoCardsHtml + '</div>' +
        '</section>';
    }

    rootEl.innerHTML =
      '<div role="dialog" aria-modal="true" aria-label="' + escapeHtml(SITE_CONFIG.propertyName + ' — ' + copy.showAllButton) + '" data-testid="gallery-lightbox" class="fixed inset-0 z-50 flex flex-col bg-[#FCFBF9] text-[#171A18]">' +
      '  <div class="sticky top-0 z-20 border-b border-[#E2E0D8] bg-[#FCFBF9]/95 backdrop-blur-md">' +
      '    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5 sm:px-8">' +
      '      <div class="flex items-center gap-3">' +
      '        <button type="button" data-lb-action="close" aria-label="' + escapeHtml(copy.closeLightbox) + '" class="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E2E0D8] bg-white text-[#171A18] transition-colors hover:border-[#171A18] hover:bg-[#F6F5F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]">' +
      '          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>' +
      '        </button>' +
      '        <div>' +
      '          <p class="font-display text-lg font-medium leading-tight text-[#171A18] sm:text-xl">' + escapeHtml(SITE_CONFIG.propertyName) + '</p>' +
      '          <p class="text-xs text-[#525954]">' + totalPhotos + ' ' + escapeHtml(copy.photosTab.toLowerCase()) + ' · ' + totalVideos + ' ' + escapeHtml(copy.videosTab.toLowerCase()) + '</p>' +
      '        </div>' +
      '      </div>' +
      '      <div role="tablist" aria-label="' + escapeHtml(copy.showAllButton) + '" class="flex items-center gap-1 rounded-md border border-[#E2E0D8] bg-[#F6F5F1] p-1">' +
      tabsHtml +
      '      </div>' +
      '      <button type="button" data-lb-action="close" aria-label="' + escapeHtml(copy.closeLightbox) + '" class="hidden min-h-[38px] cursor-pointer items-center gap-1.5 rounded-md border border-[#E2E0D8] bg-white px-3.5 py-1.5 text-sm font-medium text-[#171A18] transition-colors hover:border-[#171A18] hover:bg-[#F6F5F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227] sm:inline-flex">' +
      '        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>' +
      '        <span>' + escapeHtml(copy.closeShort) + '</span>' +
      '      </button>' +
      '    </div>' +
      '  </div>' +
      '  <div class="flex-1 overflow-y-auto">' +
      '    <div class="mx-auto max-w-5xl space-y-14 px-5 py-8 sm:px-8 sm:py-12">' +
      videosSectionHtml +
      photosSectionHtml +
      '    </div>' +
      '  </div>' +
      '</div>';
  }

  /* -------------------------------------------------------------------------- */
  /* Property Agent Inquiry Modal (FormSubmit AJAX + Fallback)                  */
  /* -------------------------------------------------------------------------- */
  function openAgentModal() {
    state.agentModalOpen = true;
    syncBodyScrollLock();
    renderAgentModal();
    window.setTimeout(function () {
      var nameInput = $('agent-full-name');
      if (nameInput) nameInput.focus();
    }, 40);
  }

  function closeAgentModal() {
    if (!state.agentModalOpen) return;
    state.agentModalOpen = false;
    var rootEl = $('agent-modal-root');
    if (rootEl) rootEl.innerHTML = '';
    syncBodyScrollLock();
  }

  function renderFieldError(id, msg) {
    if (!msg) return '';
    return (
      '<p id="' + id + '" role="alert" class="mt-1.5 flex items-center gap-1.5 text-xs text-[#B42318]">' +
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>' +
      '<span>' + escapeHtml(msg) + '</span>' +
      '</p>'
    );
  }

  function renderAgentModal() {
    var rootEl = $('agent-modal-root');
    if (!rootEl) return;
    if (!state.agentModalOpen) {
      rootEl.innerHTML = '';
      return;
    }

    var lang = state.language;
    var copy = CONTENT[lang].modal;
    var isConfirmation = state.submitStatus === 'sent' || state.submitStatus === 'fallback';
    var headingText =
      state.submitStatus === 'sent'
        ? copy.successTitle
        : state.submitStatus === 'fallback'
          ? copy.fallbackTitle
          : copy.title;
    var subtitleText =
      state.submitStatus === 'sent'
        ? copy.successBody
        : state.submitStatus === 'fallback'
          ? copy.fallbackBody
          : copy.subtitle;

    var bodyHtml = '';
    if (isConfirmation) {
      var fullPhone = LOGIC.formatFullPhone(state.formData.countryCode, state.formData.phone);
      bodyHtml =
        '<div class="mt-6 space-y-5" data-testid="agent-inquiry-confirmation">' +
        '  <div class="rounded-lg border border-[#1C3227]/20 bg-[#F6F5F1] p-4">' +
        '    <div class="flex items-center gap-2 text-sm font-semibold text-[#1C3227]">' +
        '      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="shrink-0"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>' +
        '      <span>' + escapeHtml(SITE_CONFIG.agentEmail) + '</span>' +
        '    </div>' +
        '    <dl class="mt-4 space-y-2 border-t border-[#E2E0D8] pt-3.5 text-sm">' +
        '      <div class="flex justify-between gap-4"><dt class="text-[#525954]">' + escapeHtml(copy.fullNameLabel) + '</dt><dd class="font-medium text-[#171A18]">' + escapeHtml(state.formData.fullName.trim()) + '</dd></div>' +
        '      <div class="flex justify-between gap-4"><dt class="text-[#525954]">' + escapeHtml(copy.emailLabel) + '</dt><dd class="font-medium text-[#171A18]">' + escapeHtml(state.formData.email.trim()) + '</dd></div>' +
        '      <div class="flex justify-between gap-4"><dt class="text-[#525954]">' + escapeHtml(copy.phoneLabel) + '</dt><dd class="font-medium tabular-nums text-[#171A18]">' + escapeHtml(fullPhone) + '</dd></div>' +
        '      <div class="flex justify-between gap-4"><dt class="text-[#525954]">' + escapeHtml(copy.countryLabel) + '</dt><dd class="font-medium text-[#171A18]">' + escapeHtml(state.formData.country.trim()) + '</dd></div>' +
        '    </dl>' +
        '  </div>' +
        '  <div class="flex flex-col gap-3 sm:flex-row">' +
        (state.submitStatus === 'fallback'
          ? '<a href="' + escapeHtml(state.submittedMailto) + '" class="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1C3227] px-5 py-2.5 text-sm font-semibold text-[#FCFBF9] transition-colors hover:bg-[#14251C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]">' +
            '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>' +
            '<span>' + escapeHtml(copy.openEmailButton) + '</span></a>'
          : '') +
        '    <button type="button" data-modal-action="copy" class="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border border-[#E2E0D8] bg-white px-4 py-2.5 text-sm font-medium text-[#171A18] transition-colors hover:bg-[#F6F5F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]">' +
        '      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>' +
        '      <span>' + escapeHtml(state.copied ? copy.copiedLabel : copy.copySummaryButton) + '</span>' +
        '    </button>' +
        '  </div>' +
        '  <div class="flex items-center justify-between border-t border-[#E2E0D8] pt-4 text-xs">' +
        '    <button type="button" data-modal-action="reset" class="cursor-pointer font-medium text-[#1C3227] underline underline-offset-4 hover:text-[#14251C]">' + escapeHtml(copy.sendAnotherButton) + '</button>' +
        '    <button type="button" data-modal-action="close" class="cursor-pointer font-medium text-[#525954] hover:text-[#171A18]">' + escapeHtml(copy.closeButton) + '</button>' +
        '  </div>' +
        '</div>';
    } else {
      var dialOptionsHtml = COUNTRY_DIAL_CODES.map(function (opt) {
        var key = opt.code + '|' + opt.country;
        var selected = key === state.selectedDialKey ? ' selected' : '';
        return '<option value="' + escapeHtml(key) + '"' + selected + '>' + escapeHtml(opt.label) + '</option>';
      }).join('');

      bodyHtml =
        '<form id="agent-inquiry-form" action="https://formsubmit.co/' + escapeHtml(SITE_CONFIG.agentEmail) + '" method="POST" novalidate class="mt-6 space-y-4">' +
        '  <input type="text" name="_honey" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />' +
        '  <div>' +
        '    <label for="agent-full-name" class="block text-sm font-medium text-[#171A18]">' + escapeHtml(copy.fullNameLabel) + '</label>' +
        '    <input id="agent-full-name" name="fullName" type="text" autocomplete="name" required value="' + escapeHtml(state.formData.fullName) + '" placeholder="' + escapeHtml(copy.fullNamePlaceholder) + '" aria-invalid="' + (state.formErrors.fullName ? 'true' : 'false') + '" class="mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#171A18] placeholder:text-[#8E9490] focus:outline-none focus:ring-2 focus:ring-[#1C3227]/30 ' + (state.formErrors.fullName ? 'border-[#B42318] focus:border-[#B42318]' : 'border-[#D5D2C8] focus:border-[#1C3227]') + '" />' +
        renderFieldError('error-full-name', state.formErrors.fullName) +
        '  </div>' +
        '  <div>' +
        '    <label for="agent-email" class="block text-sm font-medium text-[#171A18]">' + escapeHtml(copy.emailLabel) + '</label>' +
        '    <input id="agent-email" name="email" type="email" autocomplete="email" required value="' + escapeHtml(state.formData.email) + '" placeholder="' + escapeHtml(copy.emailPlaceholder) + '" aria-invalid="' + (state.formErrors.email ? 'true' : 'false') + '" class="mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#171A18] placeholder:text-[#8E9490] focus:outline-none focus:ring-2 focus:ring-[#1C3227]/30 ' + (state.formErrors.email ? 'border-[#B42318] focus:border-[#B42318]' : 'border-[#D5D2C8] focus:border-[#1C3227]') + '" />' +
        renderFieldError('error-email', state.formErrors.email) +
        '  </div>' +
        '  <div>' +
        '    <label for="agent-phone" class="block text-sm font-medium text-[#171A18]">' + escapeHtml(copy.phoneLabel) + '</label>' +
        '    <div class="mt-1.5 flex gap-2">' +
        '      <select id="agent-country-code" name="countryCode" aria-label="' + escapeHtml(copy.countryCodeLabel) + '" class="w-40 shrink-0 truncate rounded-md border border-[#D5D2C8] bg-white px-2.5 py-2.5 text-sm tabular-nums text-[#171A18] focus:border-[#1C3227] focus:outline-none focus:ring-2 focus:ring-[#1C3227]/30 sm:w-48">' +
        dialOptionsHtml +
        '      </select>' +
        '      <input id="agent-phone" name="phone" type="tel" autocomplete="tel-national" required value="' + escapeHtml(state.formData.phone) + '" placeholder="' + escapeHtml(copy.phonePlaceholder) + '" aria-invalid="' + (state.formErrors.phone ? 'true' : 'false') + '" class="min-w-0 flex-1 rounded-md border bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#171A18] placeholder:text-[#8E9490] focus:outline-none focus:ring-2 focus:ring-[#1C3227]/30 ' + (state.formErrors.phone ? 'border-[#B42318] focus:border-[#B42318]' : 'border-[#D5D2C8] focus:border-[#1C3227]') + '" />' +
        '    </div>' +
        renderFieldError('error-phone', state.formErrors.phone) +
        '  </div>' +
        '  <div>' +
        '    <label for="agent-country" class="block text-sm font-medium text-[#171A18]">' + escapeHtml(copy.countryLabel) + '</label>' +
        '    <input id="agent-country" name="country" type="text" autocomplete="country-name" required value="' + escapeHtml(state.formData.country) + '" placeholder="' + escapeHtml(copy.countryPlaceholder) + '" aria-invalid="' + (state.formErrors.country ? 'true' : 'false') + '" class="mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#171A18] placeholder:text-[#8E9490] focus:outline-none focus:ring-2 focus:ring-[#1C3227]/30 ' + (state.formErrors.country ? 'border-[#B42318] focus:border-[#B42318]' : 'border-[#D5D2C8] focus:border-[#1C3227]') + '" />' +
        renderFieldError('error-country', state.formErrors.country) +
        '  </div>' +
        '  <p class="pt-1 text-xs leading-relaxed text-[#525954]">' + escapeHtml(copy.recipientNote) + ' <span class="font-medium text-[#171A18]">' + escapeHtml(SITE_CONFIG.agentEmail) + '</span>.</p>' +
        '  <div class="flex flex-col-reverse gap-3 border-t border-[#E2E0D8] pt-5 sm:flex-row sm:justify-end">' +
        '    <button type="button" data-modal-action="close" class="min-h-[44px] cursor-pointer whitespace-nowrap rounded-md border border-[#E2E0D8] bg-white px-5 py-2.5 text-sm font-medium text-[#525954] transition-colors hover:bg-[#F6F5F1] hover:text-[#171A18]">' + escapeHtml(copy.cancelButton) + '</button>' +
        '    <button type="submit" ' + (state.submitting ? 'disabled ' : '') + 'class="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md bg-[#1C3227] px-6 py-2.5 text-sm font-semibold text-[#FCFBF9] transition-colors hover:bg-[#14251C] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]">' +
        '      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>' +
        '      <span>' + escapeHtml(state.submitting ? copy.sendingButton : copy.submitButton) + '</span>' +
        '    </button>' +
        '  </div>' +
        '</form>';
    }

    rootEl.innerHTML =
      '<div data-modal-backdrop="true" class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/65 p-4 backdrop-blur-xs sm:p-6">' +
      '  <div role="dialog" aria-modal="true" aria-labelledby="agent-modal-title" data-testid="property-agent-modal" class="relative my-auto w-full max-w-lg rounded-xl border border-[#E2E0D8] bg-[#FCFBF9] p-6 text-[#171A18] shadow-xl sm:p-8">' +
      '    <div class="flex items-start justify-between gap-4">' +
      '      <div>' +
      '        <h2 id="agent-modal-title" class="font-display text-3xl font-medium leading-tight text-[#171A18]">' + escapeHtml(headingText) + '</h2>' +
      '        <p class="mt-2 text-sm leading-relaxed text-[#525954]">' + escapeHtml(subtitleText) + '</p>' +
      '      </div>' +
      '      <button type="button" data-modal-action="close" aria-label="' + escapeHtml(copy.closeLabel) + '" class="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#525954] transition-colors hover:bg-[#F0EFE9] hover:text-[#171A18] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3227]">' +
      '        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>' +
      '      </button>' +
      '    </div>' +
      bodyHtml +
      '  </div>' +
      '</div>';

    attachAgentModalListeners();
  }

  function attachAgentModalListeners() {
    var rootEl = $('agent-modal-root');
    if (!rootEl) return;

    var form = $('agent-inquiry-form');
    if (form) {
      var fullNameInput = $('agent-full-name');
      var emailInput = $('agent-email');
      var dialSelect = $('agent-country-code');
      var phoneInput = $('agent-phone');
      var countryInput = $('agent-country');

      if (fullNameInput) {
        fullNameInput.addEventListener('input', function (e) {
          state.formData.fullName = e.target.value;
          if (state.formErrors.fullName) {
            state.formErrors.fullName = undefined;
            var errEl = $('error-full-name');
            if (errEl) errEl.remove();
          }
        });
      }
      if (emailInput) {
        emailInput.addEventListener('input', function (e) {
          state.formData.email = e.target.value;
          if (state.formErrors.email) {
            state.formErrors.email = undefined;
            var errEl = $('error-email');
            if (errEl) errEl.remove();
          }
        });
      }
      if (phoneInput) {
        phoneInput.addEventListener('input', function (e) {
          state.formData.phone = e.target.value;
          if (state.formErrors.phone) {
            state.formErrors.phone = undefined;
            var errEl = $('error-phone');
            if (errEl) errEl.remove();
          }
        });
      }
      if (countryInput) {
        countryInput.addEventListener('input', function (e) {
          state.formData.country = e.target.value;
          if (state.formErrors.country) {
            state.formErrors.country = undefined;
            var errEl = $('error-country');
            if (errEl) errEl.remove();
          }
        });
      }
      if (dialSelect) {
        dialSelect.addEventListener('change', function (e) {
          var key = e.target.value;
          state.selectedDialKey = key;
          var matched = COUNTRY_DIAL_CODES.find(function (c) {
            return c.code + '|' + c.country === key;
          });
          if (!matched) return;
          state.formData.countryCode = matched.code;
          if (state.formData.country.trim() === '') {
            state.formData.country = matched.country;
            if (countryInput) countryInput.value = matched.country;
          }
        });
      }

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (state.submitting) return;

        var copy = CONTENT[state.language].modal;
        var validation = LOGIC.validateAgentInquiry(state.formData, copy.errors);
        if (!validation.valid) {
          state.formErrors = validation.errors;
          renderAgentModal();
          return;
        }

        state.formErrors = {};
        state.submitting = true;
        state.copied = false;
        state.submittedMailto = LOGIC.buildAgentMailtoUrl(
          state.formData,
          SITE_CONFIG.agentEmail,
          state.language
        );
        renderAgentModal();

        var endpoint = LOGIC.buildFormSubmitAjaxUrl(SITE_CONFIG.agentEmail);
        var payload = LOGIC.buildFormSubmitPayload(state.formData, state.language);

        fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        })
          .then(function (response) {
            if (!response.ok) {
              throw new Error('HTTP ' + response.status);
            }
            return response.json().catch(function () {
              return { success: 'true' };
            });
          })
          .then(function (result) {
            state.submitting = false;
            var ok = result && (result.success === true || result.success === 'true');
            state.submitStatus = ok ? 'sent' : 'fallback';
            renderAgentModal();
          })
          .catch(function () {
            state.submitting = false;
            state.submitStatus = 'fallback';
            renderAgentModal();
          });
      });
    }
  }

  /* -------------------------------------------------------------------------- */
  /* Event Wiring                                                               */
  /* -------------------------------------------------------------------------- */
  function bindGlobalEvents() {
    window.addEventListener(
      'scroll',
      function () {
        var nextScrolled = window.scrollY > 40;
        if (nextScrolled !== state.scrolled) {
          state.scrolled = nextScrolled;
          syncHeaderStyle();
        }
      },
      { passive: true }
    );

    // Language switchers
    ['lang-en-desktop', 'lang-en-mobile'].forEach(function (id) {
      var btn = $(id);
      if (btn) {
        btn.addEventListener('click', function () {
          state.language = 'en';
          renderLanguage();
        });
      }
    });
    ['lang-es-desktop', 'lang-es-mobile'].forEach(function (id) {
      var btn = $(id);
      if (btn) {
        btn.addEventListener('click', function () {
          state.language = 'es';
          renderLanguage();
        });
      }
    });

    // Mobile drawer toggle & links
    var mobileToggle = $('mobile-menu-toggle');
    if (mobileToggle) {
      mobileToggle.addEventListener('click', function () {
        setMobileMenuOpen(!state.mobileMenuOpen);
      });
    }
    document.querySelectorAll('[data-mobile-nav-link]').forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenuOpen(false);
      });
    });

    // All "Want to Buy" / "Inquire" modal triggers
    document.querySelectorAll('[data-open-agent-modal]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMobileMenuOpen(false);
        openAgentModal();
      });
    });

    // Gallery triggers
    var showAllBtn = $('gallery-show-all-btn');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', function () {
        openLightbox('grid', 0);
      });
    }
    document.querySelectorAll('[data-mosaic-index]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = Number(btn.getAttribute('data-mosaic-index')) || 0;
        openLightbox('stage', idx);
      });
    });
    var sixthLink = $('gallery-sixth-link');
    if (sixthLink) {
      sixthLink.addEventListener('click', function () {
        openLightbox('stage', 5);
      });
    }

    // Lightbox delegated click handling
    var lbRoot = $('gallery-lightbox-root');
    if (lbRoot) {
      lbRoot.addEventListener('click', function (e) {
        var target = e.target;
        if (!target || !target.closest) return;

        var actionBtn = target.closest('[data-lb-action]');
        if (actionBtn) {
          var action = actionBtn.getAttribute('data-lb-action');
          if (action === 'close') closeLightbox();
          else if (action === 'back-to-grid') {
            state.lightboxMode = 'grid';
            state.playingVideoId = null;
            renderLightbox();
          } else if (action === 'prev') {
            state.stageIndex = LOGIC.wrapGalleryIndex(state.stageIndex, -1, STAGE_ITEMS.length);
            renderLightbox();
          } else if (action === 'next') {
            state.stageIndex = LOGIC.wrapGalleryIndex(state.stageIndex, 1, STAGE_ITEMS.length);
            renderLightbox();
          }
          return;
        }

        var tabBtn = target.closest('[data-lb-tab]');
        if (tabBtn) {
          state.lightboxTab = tabBtn.getAttribute('data-lb-tab') || 'all';
          state.playingVideoId = null;
          renderLightbox();
          return;
        }

        var playBtn = target.closest('[data-lb-play-video]');
        if (playBtn) {
          state.playingVideoId = playBtn.getAttribute('data-lb-play-video');
          renderLightbox();
          return;
        }

        var expandBtn = target.closest('[data-lb-expand-video]');
        if (expandBtn) {
          var vIdx = Number(expandBtn.getAttribute('data-lb-expand-video')) || 0;
          state.playingVideoId = null;
          state.stageIndex = GALLERY_PHOTOS.length + vIdx;
          state.lightboxMode = 'stage';
          renderLightbox();
          return;
        }

        var photoBtn = target.closest('[data-lb-photo-index]');
        if (photoBtn) {
          var pIdx = Number(photoBtn.getAttribute('data-lb-photo-index')) || 0;
          state.playingVideoId = null;
          state.stageIndex = pIdx;
          state.lightboxMode = 'stage';
          renderLightbox();
        }
      });
    }

    // Agent modal delegated click handling
    var modalRoot = $('agent-modal-root');
    if (modalRoot) {
      modalRoot.addEventListener('click', function (e) {
        var target = e.target;
        if (!target) return;

        if (target.getAttribute && target.getAttribute('data-modal-backdrop') === 'true') {
          closeAgentModal();
          return;
        }

        var actionBtn = target.closest && target.closest('[data-modal-action]');
        if (!actionBtn) return;
        var action = actionBtn.getAttribute('data-modal-action');
        if (action === 'close') {
          closeAgentModal();
        } else if (action === 'reset') {
          state.submitStatus = null;
          state.copied = false;
          renderAgentModal();
        } else if (action === 'copy') {
          var text = LOGIC.formatInquiryPlainText(state.formData, state.language);
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard
              .writeText(text)
              .then(function () {
                state.copied = true;
                renderAgentModal();
              })
              .catch(function () {});
          }
        }
      });
    }

    // Global keyboard shortcuts (Escape, ArrowLeft, ArrowRight)
    window.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        if (state.agentModalOpen) closeAgentModal();
        else if (state.lightboxOpen) closeLightbox();
        else if (state.mobileMenuOpen) setMobileMenuOpen(false);
      } else if (state.lightboxOpen && state.lightboxMode === 'stage') {
        if (event.key === 'ArrowRight') {
          state.stageIndex = LOGIC.wrapGalleryIndex(state.stageIndex, 1, STAGE_ITEMS.length);
          renderLightbox();
        } else if (event.key === 'ArrowLeft') {
          state.stageIndex = LOGIC.wrapGalleryIndex(state.stageIndex, -1, STAGE_ITEMS.length);
          renderLightbox();
        }
      }
    });
  }

  /* -------------------------------------------------------------------------- */
  /* Initialize                                                                 */
  /* -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    state.scrolled = window.scrollY > 40;
    bindGlobalEvents();
    renderLanguage();
    initHeroVimeo();
  });
})();
