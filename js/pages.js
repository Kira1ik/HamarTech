// All HTML templates live here. It is just strings and small loops.

function logoMark(footer) {
  return '<img class="brand-logo" src="' + (footer ? 'images/logo-footer.svg' : 'images/logo.svg') + '" width="200" height="39" alt="HamarTech" />';
}

function menuIcon() {
  return '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">' +
    '<path d="M4 7h16M4 12h16M4 17h16"/></svg>';
}

function languageSwitch() {
  return '<div class="lang-switch" role="group" aria-label="' + esc(t('nav.languageAria')) + '">' +
    '<button type="button" class="lang-button' + (lang === 'no' ? ' is-active' : '') + '" data-action="set-lang" data-lang="no" aria-pressed="' + (lang === 'no') + '">NO</button>' +
    '<button type="button" class="lang-button' + (lang === 'en' ? ' is-active' : '') + '" data-action="set-lang" data-lang="en" aria-pressed="' + (lang === 'en') + '">EN</button>' +
    '</div>';
}

function renderHeader(route) {
  const items = [
    { name: 'home', href: '#/', label: t('nav.home') },
    { name: 'explore', href: '#/explore', label: t('nav.explore') },
    { name: 'activities', href: '#/activities', label: t('nav.activities') },
    { name: 'quiz', href: '#/quiz', label: t('nav.quiz') },
    { name: 'puzzle-lab', href: '#/puzzle-lab', label: t('nav.puzzles') },
    { name: 'ai-guide', href: '#/ai-guide', label: t('nav.ai') },
    { name: 'quests', href: '#/quests', label: t('nav.quests') },
    { name: 'profile', href: '#/profile', label: t('nav.profile') },
  ];

  const links = items
    .map(item => {
      const active = route.name === item.name;
      return '<a class="nav-link' + (active ? ' is-active' : '') + '" href="' + item.href + '"' +
        (active ? ' aria-current="page"' : '') + '>' + esc(item.label) + '</a>';
    })
    .join('');

  const language = languageSwitch();

  const xpPill =
    '<a class="xp-pill" href="#/profile" data-xp-pill aria-label="' + esc(t('nav.xpAria', { xp: progress.xp })) + '">' +
    '<span class="xp-star" aria-hidden="true">✦</span>' +
    '<span class="xp-value">' + progress.xp + ' XP</span>' +
    '<span class="xp-level">Lv ' + levelInfo(progress.xp).level + '</span>' +
    '</a>';

  return '<header class="site-header">' +
    '<div class="nav-scrim" data-action="close-menu" aria-hidden="true"></div>' +
    '<div class="header-inner container">' +
    '<a class="brand" href="#/" aria-label="' + esc(t('nav.logoAria')) + '">' + logoMark() +
     '<span class="brand-sub">Digital Playground</span></a>' +
    '<button class="menu-button" type="button" data-action="toggle-menu" aria-expanded="false" aria-controls="main-nav" aria-label="' + esc(t('nav.openMenu')) + '">' +
    menuIcon() + '<span class="menu-button-text">' + esc(t('nav.menu')) + '</span></button>' +
    '<nav id="main-nav" class="main-nav" aria-label="' + esc(t('nav.mainAria')) + '">' +
    '<div class="nav-links">' + links + '</div>' +
    '<div class="nav-tools">' + language + xpPill + '</div>' +
    '</nav>' +
    '</div></header>';
}

function renderFooter() {
  return '<footer class="site-footer">' +
    '<div class="container footer-grid">' +
    '<div class="footer-brand">' +
    '<a class="brand brand--footer" href="#/">' + logoMark(true) +
     '<span class="brand-sub">Digital Playground</span></a>' +
    '<p class="footer-tagline">' + esc(t('footer.tagline')) + '</p>' +
    '</div>' +
    '<div class="footer-column"><h2>' + esc(t('footer.exploreTitle')) + '</h2><ul>' +
    '<li><a href="#/explore">' + esc(t('footer.map')) + '</a></li>' +
    '<li><a href="#/activities">' + esc(t('footer.activities')) + '</a></li>' +
    '<li><a href="#/quests">' + esc(t('footer.quests')) + '</a></li>' +
    '</ul></div>' +
    '<div class="footer-column"><h2>' + esc(t('footer.learnTitle')) + '</h2><ul>' +
    '<li><a href="#/quiz">' + esc(t('footer.quiz')) + '</a></li>' +
    '<li><a href="#/puzzle-lab">' + esc(t('footer.puzzles')) + '</a></li>' +
    '<li><a href="#/ai-guide">' + esc(t('footer.ai')) + '</a></li>' +
    '</ul></div>' +
    '<div class="footer-column"><h2>' + esc(t('footer.aboutTitle')) + '</h2><ul>' +
    '<li><a href="#/profile">' + esc(t('footer.profile')) + '</a></li>' +
    '<li><span class="footer-muted">' + esc(t('footer.storage')) + '</span></li>' +
    '</ul></div>' +
    '</div>' +
    '<div class="container footer-bottom"><span>' + esc(t('footer.rights')) + '</span><span>' + esc(t('footer.language')) + ': NO / EN</span></div>' +
    '</footer>';
}

function pageHead(eyebrow, title, lead, sticker) {
  return '<header class="page-head' + (sticker ? ' page-head--split' : '') + '">' +
    '<div class="page-head-copy"><p class="eyebrow">' + esc(eyebrow) + '</p>' +
    '<h1>' + esc(title) + '</h1>' +
    (lead ? '<p class="page-lead">' + esc(lead) + '</p>' : '') + '</div>' +
    (sticker ? '<p class="page-sticker" aria-hidden="true">' + esc(sticker) + '</p>' : '') +
    '</header>';
}

function xpBar(percent, label) {
  return '<div class="xp-bar-wrap">' +
    '<div class="xp-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + percent + '" aria-label="' + esc(label) + '">' +
    '<span style="width:' + percent + '%"></span></div>' +
    '<span class="xp-bar-label">' + esc(label) + '</span>' +
    '</div>';
}

function themeIcon(key) {
  const icons = {
    web: '<>',
    ai: '✦',
    gaming: '▶',
    vr: '▣',
    design: '◆',
    mixed: '✧',
  };
  return '<span class="theme-icon" aria-hidden="true">' + (icons[key] || '✦') + '</span>';
}

// home art

function heroPhoto() {
  return '<figure class="hero-photo">' +
    '<span class="hero-photo-tape hero-photo-tape--a" aria-hidden="true"></span>' +
    '<span class="hero-photo-tape hero-photo-tape--b" aria-hidden="true"></span>' +
    '<img src="images/photos/hero-desk.jpg" width="900" height="1125" alt="' + esc(t('home.heroPhotoAlt')) + '" fetchpriority="high" decoding="async" />' +
    '</figure>';
}

// images

function mediaSlot(slot, file, caption, destination, alt) {
  return '<a class="media-slot" data-slot="' + esc(slot) + '" href="' + esc(destination) + '" aria-label="' + esc(caption) + ' — ' + esc(L({ no: 'åpne', en: 'open' })) + '">' +
    '<img src="' + esc(file) + '" alt="' + esc(alt || caption) + '" loading="lazy" decoding="async" />' +
    '<span class="media-slot-badge" aria-hidden="true">✦ HamarTech</span>' +
    '<span class="media-slot-caption">' + esc(caption) + '<span class="media-slot-arrow" aria-hidden="true">↗</span></span></a>';
}

function circlePhoto(file, caption, alt) {
  return '<figure class="circle-photo">' +
    '<img src="' + esc(file) + '" alt="' + esc(alt || caption) + '" width="560" height="560" loading="lazy" decoding="async" />' +
    '<figcaption>' + esc(caption) + '</figcaption></figure>';
}

function renderCircleBand() {
  return '<section class="circle-band" aria-label="' + esc(t('activities.bannerAria')) + '">' +
    '<span class="circle-band-spark circle-band-spark--a" aria-hidden="true">✦</span>' +
    '<span class="circle-band-spark circle-band-spark--b" aria-hidden="true">✦</span>' +
    '<span class="circle-band-spark circle-band-spark--c" aria-hidden="true">✦</span>' +
    circlePhoto('images/photos/band-workshop.jpg', L({ no: 'Workshop', en: 'Workshop' }), L({ no: 'Deltakere jobber sammen på en workshop', en: 'Participants working together in a workshop' })) +
    circlePhoto('images/photos/band-creativity.jpg', L({ no: 'Kreativitet', en: 'Creativity' }), L({ no: 'Kreativt designarbeid ved en datamaskin', en: 'Creative design work at a computer' })) +
    circlePhoto('images/photos/band-tech.jpg', L({ no: 'Teknologi', en: 'Technology' }), L({ no: 'Digitalt teknologibilde med KI-symbol', en: 'Digital technology image with an AI symbol' })) +
    '</section>';
}

// home

function currentAgeCopy() {
  return DATA.ageCopy[progress.ageGroup === 'junior' ? 'junior' : 'teen'];
}

function focusTheme() {
  if (THEMES.includes(progress.focusTheme)) return progress.focusTheme;
  return (progress.chosenActivities || []).find(key => THEMES.includes(key)) || '';
}

function focusThemeName() {
  const key = focusTheme();
  return key ? L(DATA.days[key].title) : '';
}

function chosenActivityNames() {
  return (progress.chosenActivities || [])
    .filter(key => THEMES.includes(key))
    .map(key => L(DATA.days[key].title));
}

function specialistCards() {
  return DATA.specialists
    .map(person => {
      const tags = person.tags.map(tag => '<span>' + esc(tag) + '</span>').join('');
      const creditLink = person.photoUrl
        ? ' · <a href="' + esc(person.photoUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(person.photoSource || 'Kilde') + '</a>'
        : '';
      return '<article class="specialist-card theme-' + person.key + '">' +
        '<figure class="specialist-photo">' +
        '<img src="' + esc(person.photo) + '" alt="' + esc(L(person.photoAlt)) + '" width="800" height="500" loading="lazy" decoding="async" />' +
        '<span class="specialist-area-chip">' + esc(L(person.area)) + '</span>' +
        '</figure>' +
        '<div class="specialist-content">' +
        '<p class="specialist-org">' + esc(L(person.org)) + '</p>' +
        '<h3>' + esc(L(person.name)) + '</h3>' +
        '<p class="specialist-where">⌖ ' + esc(L(person.where)) + '</p>' +
        (person.mapLocationId ? '<a class="text-link specialist-map-link" href="#/explore?place=' + encodeURIComponent(person.mapLocationId) + '">' + esc(L({ no: 'Vis på kartet', en: 'View on map' })) + ' →</a>' : '') +
        '<p class="mini-label">' + esc(t('specialist.why')) + '</p>' +
        '<p class="specialist-desc">' + esc(L(person.why)) + '</p>' +
        '<p class="specialist-learn"><strong>' + esc(t('specialist.offer')) + ':</strong> ' + esc(L(person.offer)) + '</p>' +
        '<div class="specialist-tags" aria-label="' + esc(L(person.area)) + '">' + tags + '</div>' +
        '<a class="button button--primary specialist-cta" href="' + esc(person.url) + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(L(person.linkLabel)) + '">' + esc(t('specialist.readMore')) + ' →</a>' +
        (person.photoCredit ? '<p class="specialist-credit">' + esc(L(person.photoCredit)) + creditLink + '</p>' : '') +
        '</div></article>';
    })
    .join('');
}

function renderHome() {
  const ageCopy = currentAgeCopy();
  const focus = focusTheme();
  const focusName = focusThemeName();
  const chosenNames = chosenActivityNames();
  const hasMultipleThemes = chosenNames.length > 1;
  const chosenLabel = hasMultipleThemes
    ? t('home.yourThemes', { themes: chosenNames.join(' · ') })
    : t('home.yourFocus', { theme: focusName });

  const themeCards = DATA.themeKeys
    .map(key => {
      const day = DATA.days[key];
      const record = progress.quizzes[key];
      const isChosen = (progress.chosenActivities || []).includes(key);
      return '<a class="theme-card theme-' + key + (isChosen ? ' is-focus' : '') + '" href="#/activities?day=' + key + '">' +
        (isChosen ? '<span class="theme-focus-badge">' + esc(t('home.focusBadge')) + '</span>' : '') +
        '<span class="theme-day">' + esc(L(day.day)) + '</span>' +
        '<h3>' + esc(L(day.title)) + '</h3>' +
        '<p>' + esc(L(day.summary)) + '</p>' +
        '<span class="theme-card-foot"><span>' + esc(record.completed ? t('quiz.best', { best: record.best }) : t('quiz.notTaken')) + '</span><span aria-hidden="true">→</span></span>' +
        '</a>';
    })
    .join('');

  const partnerItems = ['home.partner1', 'home.partner2', 'home.partner3', 'home.partner4', 'home.partner5']
    .map(key => '<li>' + esc(t(key)) + '</li>')
    .join('');

  const stepCards = [1, 2, 3]
    .map(number => '<li class="how-card"><span class="how-number">' + number + '</span>' +
      '<div><h3>' + esc(t('home.step' + number + 'Title')) + '</h3>' +
      '<p>' + esc(t('home.step' + number + 'Text')) + '</p></div></li>')
    .join('');

  return '<div class="page home-page container">' +
    '<section class="hero-panel">' +
    '<div class="hero-copy">' +
    '<p class="eyebrow">' + esc(t('home.eyebrow')) + '</p>' +
    '<h1 class="hero-title"><span>' + esc(t('home.title1')) + '</span><span class="hero-title-accent">' + esc(t('home.title2')) + '</span><span>' + esc(t('home.title3')) + '</span></h1>' +
    '<p class="hero-lead">' + esc(ageCopy ? L(ageCopy.lead) : t('home.lead')) + '</p>' +
    '<div class="hero-badges">' +
    '<span class="hero-badge">' + esc(ageCopy ? L(ageCopy.badge) : t('home.audienceBadge')) + '</span>' +
    '<span class="hero-badge">' + esc(t('home.freeBadge')) + '</span>' +
    '<span class="hero-badge">' + esc(t('home.noExperienceBadge')) + '</span>' +
    (chosenNames.length ? '<span class="hero-badge hero-badge--focus">' + esc(chosenLabel) + '</span>' : '') +
    '</div>' +
    '<div class="hero-actions"><a class="button button--primary" href="' + (focus ? '#/activities?day=' + focus : '#/explore') + '">' + esc(focus ? t('home.startFocus', { theme: focusName }) : t('home.ctaExplore')) + ' →</a>' +
    '<a class="button button--outline" href="#/activities">' + esc(t('home.ctaActivities')) + '</a>' +
    '<a class="text-link home-account-link" href="#/login?mode=register">' + esc(t('profile.register')) + ' →</a></div>' +
    '</div>' +
    '<div class="hero-visual">' + heroPhoto() + '<p class="hero-sticker">' + esc(t('home.sticker')) + '</p></div>' +
    '</section>' +

    '<section class="specialist-section" aria-labelledby="specialists-title">' +
    '<div class="section-head"><div><p class="eyebrow">' + esc(t('home.specialistsEyebrow')) + '</p>' +
    '<h2 id="specialists-title">' + esc(t('home.specialistsTitle')) + '</h2>' +
    '<p class="section-lead">' + esc(t('home.specialistsLead')) + '</p></div></div>' +
    '<div class="specialist-grid">' + specialistCards() + '</div>' +
    '</section>' +

    '<section class="how-section" aria-labelledby="how-title">' +
    '<div class="section-head"><div><p class="eyebrow">' + esc(t('home.stepsEyebrow')) + '</p><h2 id="how-title">' + esc(t('home.stepsTitle')) + '</h2></div></div>' +
    '<ol class="how-grid">' + stepCards + '</ol>' +
    '</section>' +

    '<section class="section">' +
    '<div class="home-themes"><div class="section-head"><div><p class="eyebrow">' + esc(t('home.themesEyebrow')) + '</p><h2>' + esc(t('home.themesTitle')) + '</h2><p class="section-lead">' + esc(t('home.themesLead')) + '</p></div></div>' +
    '<div class="theme-grid">' + themeCards + '</div></div>' +
    '</section>' +

    '<details class="concept-fold">' +
    '<summary><span class="concept-fold-label">' + esc(t('home.projectEyebrow')) + '</span>' +
    '<span class="concept-fold-title" id="concept-title">' + esc(t('home.conceptSummary')) + '</span>' +
    '<span class="concept-fold-icon" aria-hidden="true">+</span></summary>' +
    '<div class="concept-fold-body">' +
    '<div class="concept-intro"><h2>' + esc(t('home.projectTitle')) + '</h2><p>' + esc(t('home.projectLead')) + '</p></div>' +
    '<div class="concept-tracks">' +
    '<article class="concept-track concept-track--web"><span class="concept-number">01</span><div><h3>' + esc(t('home.trackWebTitle')) + '</h3><p>' + esc(t('home.trackWebText')) + '</p></div></article>' +
    '<article class="concept-track concept-track--ai"><span class="concept-number">02</span><div><h3>' + esc(t('home.trackAiTitle')) + '</h3><p>' + esc(t('home.trackAiText')) + '</p></div></article>' +
    '</div>' +
    '<div class="concept-details">' +
    '<article class="concept-detail"><h3>' + esc(t('home.audienceTitle')) + '</h3><p>' + esc(t('home.audienceText')) + '</p></article>' +
    '<article class="concept-detail"><h3>' + esc(t('home.goalTitle')) + '</h3><p>' + esc(t('home.goalText')) + '</p></article>' +
    '<article class="concept-detail"><h3>' + esc(t('home.innovationTitle')) + '</h3><p>' + esc(t('home.innovationText')) + '</p></article>' +
    '</div>' +
    '<div class="partner-panel"><div><h3>' + esc(t('home.partnersTitle')) + '</h3><p>' + esc(t('home.partnersText')) + '</p></div><ul>' + partnerItems + '</ul></div>' +
    '</div></details>' +

    '<section class="cta-panel">' +
    '<div><p class="eyebrow">' + esc(t('home.ctaTitle')) + '</p><h2>' + esc(t('home.ctaText')) + '</h2></div>' +
    '<a class="button button--primary button--big" href="' + (focus ? '#/quiz/' + focus : '#/quiz') + '">' + esc(t('home.ctaQuiz')) + ' →</a>' +
    '</section>' +
    '</div>';
}

// explore

function renderExplore(route) {
  const selectedId = route.params.get('place');
  const selected = DATA.locations.find(location => location.id === selectedId);

  const legend = DATA.locations
    .map((location, index) => {
      const active = selected && selected.id === location.id;
      const days = (location.days || [location.day]).map(key => DATA.days[key]).filter(Boolean);
      const dayLabel = days.map(day => L(day.shortDay)).join(' · ');
      return '<a class="map-legend-item' + (active ? ' is-active' : '') + '" href="#/explore?place=' + location.id + '">' +
        '<span class="legend-number">' + (index + 1) + '</span>' +
        '<span class="legend-name">' + esc(L(location.name)) + '</span>' +
        '<span class="legend-day">' + esc(dayLabel) + '</span></a>';
    })
    .join('');

  let info = '';
  if (selected) {
    const selectedDays = (selected.days || [selected.day]).filter(key => DATA.days[key]);
    const dayLabel = selectedDays.map(key => L(DATA.days[key].shortDay)).join(' · ');
    const selectedProgram = DATA.program.filter(entry => entry.locationId === selected.id);
    const scheduleItems = selectedProgram.map(entry =>
      '<li class="place-programme-item">' +
      '<div><strong>' + esc(L(entry.day)) + ' · ' + esc(entry.time) + '</strong>' +
      '<span>' + esc(L(entry.activity)) + '</span></div>' +
      '<a class="text-link" href="#/activities?day=' + encodeURIComponent(entry.theme) + '">' + esc(t('explore.viewActivity')) + ' →</a>' +
      '</li>'
    ).join('');
    const creditLink = selected.photoUrl
      ? ' · <a href="' + esc(selected.photoUrl) + '" target="_blank" rel="noopener noreferrer">' + esc(selected.photoSource || 'Wikimedia Commons') + '</a>'
      : '';
    info =
      '<aside class="place-card" aria-label="' + esc(t('explore.infoAria', { place: L(selected.name) })) + '">' +
      '<div class="place-card-top"><span class="theme-chip theme-' + (selectedDays[0] || 'web') + '">' + esc(dayLabel) + '</span>' +
      '<a class="icon-button" href="#/explore" aria-label="' + esc(t('explore.close')) + '">×</a></div>' +
      '<figure class="place-photo">' +
      '<img src="' + esc(selected.photo) + '" alt="' + esc(t('explore.photoAlt', { place: L(selected.name) })) + '" width="900" height="675" loading="lazy" decoding="async" />' +
      '<figcaption>' + esc(L(selected.photoCredit)) + creditLink + '</figcaption>' +
      '</figure>' +
      '<h2 id="place-title" tabindex="-1">' + esc(L(selected.name)) + '</h2>' +
      '<p class="place-area">⌖ ' + esc(L(selected.area)) + '</p>' +
      '<p class="place-topic">' + esc(L(selected.topic)) + '</p>' +
      '<p>' + esc(L(selected.description)) + '</p>' +
      (selectedProgram.length ? '<section class="place-programme"><h3>' + esc(t('activities.programTitle')) + '</h3><ul>' + scheduleItems + '</ul></section>' : '') +
      '<div class="stack-actions">' +
      '<a class="button button--outline" href="' + googleMapsUrl(selected) + '" target="_blank" rel="noopener noreferrer">' + esc(t('map.google')) + '</a>' +
      '<p class="small-note">' + esc(t('map.external')) + '</p>' +
      '</div></aside>';
  } else {
    info =
      '<aside class="place-card place-card--empty">' +
      '<p class="eyebrow">' + esc(t('explore.selected')) + '</p>' +
      '<h2>' + esc(t('explore.hint')) + '</h2>' +
      '<p>' + esc(t('explore.mapHint')) + '</p>' +
      '<p class="quest-counter">⚑ ' + esc(t('explore.quests', { done: progress.completedQuests.length })) + '</p>' +
      '</aside>';
  }

  let mapContent = '';
  if (ui.mapAllowed && !ui.mapError) {
    mapContent = '<div class="live-map-wrap"><div id="live-map" aria-label="' + esc(t('map.live')) + '"></div><p data-map-loading role="status">' + esc(t('map.loading')) + '</p></div>';
  } else {
    mapContent = '<div class="map-consent"><span class="map-consent-icon" aria-hidden="true">⌖</span><h2>' + esc(t(ui.mapError ? 'map.error' : 'map.region')) + '</h2><p>' + esc(t('map.privacy')) + '</p><button type="button" class="button button--primary" data-action="map-load">' + esc(t('map.load')) + ' →</button></div>';
  }

  return '<div class="page container">' +
    pageHead(t('explore.eyebrow'), t('explore.title'), t('explore.lead'), t('explore.sticker')) +
    '<div class="explore-layout">' +
    '<section class="map-panel" aria-label="' + esc(t('explore.mapAria')) + '">' +
    '<div class="map-mode-note"><span aria-hidden="true">⌖</span> ' + esc(t('map.live')) + ' · Kartverket</div>' +
    '<div class="map-toolbar"><div><p>⌖ ' + esc(t('explore.hint')) + '</p></div></div>' +
    mapContent +
    '<div class="map-help"><p>' + esc(t('map.tip')) + '</p><button type="button" data-action="map-all">' + esc(t('map.all')) + '</button></div>' +
    '<div class="map-legend">' + legend + '</div>' +
    '</section>' +
    info +
    '</div><p class="small-note map-visit">' + esc(t('map.visit')) + '</p></div>';
}

// activities

function workshopArt(theme) {
  const day = DATA.days[theme];
  return '<img class="workshop-art" src="images/photos/theme-' + esc(theme) + '.jpg" alt="' +
    esc(L(day.title)) + '" width="640" height="480" loading="lazy" decoding="async" />';
}

function workshopMeta(theme) {
  const workshop = DATA.workshops[theme];
  return workshop.age + ' ' + t('workshop.ageSuffix') + ' · ' + L(workshop.level);
}

function renderSignupButton(theme) {
  const joined = enrollments.includes(theme);
  if (!joined) return '<a class="button button--small button--outline" href="#/signup/' + theme + '">' + esc(t('signup.join')) + ' →</a>';
  return '<span class="status-pill status-pill--done">✓ ' + esc(t('signup.joined')) + '</span>' +
    '<button type="button" class="button button--small button--outline" data-action="signup" data-enroll="' + theme + '" data-day="' + theme + '" data-remove="true"' + (ui.signupBusy ? ' disabled' : '') + '>' + esc(t(ui.signupBusy ? 'signup.busy' : 'signup.cancel')) + '</button>';
}

function renderWorkshop(theme) {
  const workshop = DATA.workshops[theme];
  const answer = ui.challengeAnswers[theme];
  const correct = answer === workshop.correct;
  const feedback = answer === undefined ? '' : '<p class="mini-feedback' + (correct ? ' is-correct' : '') + '" tabindex="-1" role="status" data-challenge-feedback="' + theme + '">' +
    esc(correct ? '✓ ' + t('workshop.correct') + L(workshop.explanation) : t('workshop.tryAgain')) + '</p>';
  return '<div class="workshop-intro">' + workshopArt(theme) + '<div><p class="eyebrow">' + esc(workshopMeta(theme)) + ' · ' + workshop.time + '</p>' +
    '<h3>' + esc(L(workshop.title)) + '</h3><p>' + esc(L(workshop.lesson)) + '</p>' +
    (DATA.simpleLessons[theme] ? '<div class="simple-lesson"><p class="mini-label">' + esc(t('workshop.simple')) + '</p><p>' + esc(L(DATA.simpleLessons[theme])) + '</p></div>' : '') +
    '<p class="workshop-tools"><strong>' + esc(t('workshop.tools')) + ':</strong> ' + esc(L(workshop.tools)) + '</p>' +
    '<p class="workshop-partner"><strong>' + esc(t('workshop.partnerLabel')) + ':</strong> ' + esc(L(workshop.partner)) + '</p></div></div>' +
    '<h3>' + esc(t('workshop.steps')) + '</h3><ol class="workshop-steps">' + workshop.steps.map(step => '<li>' + esc(L(step)) + '</li>').join('') + '</ol>' +
    '<div class="mini-challenge"><p class="eyebrow">' + esc(t('workshop.challenge')) + '</p><h4>' + esc(L(workshop.question)) + '</h4>' +
    '<div class="mini-options">' + workshop.options.map((option, index) => '<button type="button" data-action="challenge-answer" data-day="' + theme + '" data-index="' + index + '" aria-pressed="' + (answer === index) + '">' + esc(L(option)) + '</button>').join('') + '</div>' + feedback + '</div>' +
    '<p class="workshop-bonus"><strong>' + esc(t('workshop.bonus')) + '</strong> ' + esc(L(workshop.bonus)) + '</p>';
}

function renderActivities() {
  const cards = DATA.themeKeys
    .map(key => {
      const day = DATA.days[key];
      const workshop = DATA.workshops[key];
      const open = ui.openDays.includes(key);
      const explored = progress.exploredThemes.includes(key);
      const isChosen = (progress.chosenActivities || []).includes(key);
      const places = day.placeIds
        .map(id => {
          const location = DATA.locations.find(item => { return item.id === id; });
          const activityName = location && location.activityNames && location.activityNames[key]
            ? location.activityNames[key]
            : (location ? location.name : null);
          return location
            ? '<a class="place-link" href="#/explore?place=' + location.id + '">⌖ ' + esc(L(activityName)) + '</a>'
            : '';
        })
        .join('');
      const learn = day.learn
        .map(item => { return '<li>' + esc(L(item)) + '</li>'; })
        .join('');
      const attempt = day.attempt
        .map(item => { return '<li>' + esc(L(item)) + '</li>'; })
        .join('');

      return '<section class="day-card theme-' + key + (open ? ' is-open' : '') + (isChosen ? ' is-focus' : '') + '">' +
        '<div class="day-card-head">' +
        '<div class="day-badge"><span>' + esc(L(day.shortDay)) + '</span><strong>' + esc(L(day.day)) + '</strong></div>' +
        '<div class="day-title"><p class="eyebrow">' + esc(t('activities.dayOverview', { day: L(day.day) })) + '</p>' +
        '<h2>' + esc(L(day.title)) + '</h2>' +
        '<div class="meta-row"><span class="meta-chip">' + esc(workshopMeta(key)) + '</span>' +
        '<span class="meta-chip">' + workshop.time + '</span>' +
        (isChosen ? '<span class="theme-focus-badge">' + esc(t('home.focusBadge')) + '</span>' : '') + '</div>' +
        '<p>' + esc(L(day.summary)) + '</p></div>' +
        '<div class="day-actions">' +
        (explored ? '<span class="status-pill status-pill--done">✓ ' + esc(t('activities.explored')) + '</span>' : '') +
        '<button type="button" class="day-toggle" data-action="activity-toggle" data-day="' + key + '" data-day-toggle="' + key + '" aria-expanded="' + open + '" aria-controls="day-details-' + key + '" aria-label="' + esc(t(open ? 'activities.hideDetailsAria' : 'activities.showDetailsAria', { day: L(day.day) })) + '">' +
        '<span>' + esc(open ? t('activities.hideDetails') : t('activities.showDetails')) + '</span><span aria-hidden="true">' + (open ? '−' : '+') + '</span></button>' +
        '</div></div>' +
        (open
          ? '<div class="day-details" id="day-details-' + key + '" tabindex="-1">' +
            renderWorkshop(key) +
            '<div class="day-columns">' +
            '<div><h3>' + esc(t('activities.lessonLabel')) + '</h3><ul class="check-list">' + learn + '</ul></div>' +
            '<div><h3>' + esc(t('activities.tryLabel')) + '</h3><ul class="check-list">' + attempt + '</ul></div>' +
            '</div>' +
            '<div class="day-places"><h3>' + esc(t(day.placeIds.length > 1 ? 'activities.multiplePlaces' : 'activities.place')) + '</h3>' + places + '</div>' +
            '<div class="day-links">' +
            '<a class="button button--small button--primary" href="#/quiz/' + key + '">' + esc(t('activities.startQuiz')) + ' →</a>' +
            '<a class="button button--small button--outline" href="#/puzzle-lab/' + key + '">' + esc(t('activities.tryPuzzle')) + '</a>' +
            '<a class="text-link" href="#/explore?place=' + day.placeIds[0] + '">' + esc(t('activities.map')) + ' →</a>' +
            '</div><div class="signup-box"><div class="day-links">' + renderSignupButton(key) + '</div></div></div>'
          : '') +
        '</section>';
    })
    .join('');

  const programRows = DATA.program.map(entry => {
    return '<tr>' +
      '<td data-label="' + esc(t('activities.programDay')) + '"><strong class="program-day-title">' + esc(L(entry.day)) + '</strong></td>' +
      '<td data-label="' + esc(t('activities.programTime')) + '">' + esc(entry.time) + '</td>' +
      '<td data-label="' + esc(t('activities.programActivity')) + '"><span class="program-activity">' + esc(L(entry.activity)) + '</span></td>' +
      '<td data-label="' + esc(t('activities.programPlace')) + '"><a class="program-place-link" href="#/explore?place=' + encodeURIComponent(entry.locationId) + '">' + esc(L(entry.place)) + '</a></td>' +
      '<td data-label="' + esc(t('activities.programPartner')) + '">' + esc(L(entry.partner)) + '</td>' +
      '<td data-label="' + esc(t('activities.programType')) + '"><span class="meta-chip">' + esc(L(entry.type)) + '</span></td>' +
      '</tr>';
  }).join('');

  const glossaryItems = DATA.glossary.map(item => '<div class="glossary-item">' +
    '<dt>' + esc(L(item.term)) + '</dt><dd>' + esc(L(item.text)) + '</dd></div>').join('');

  return '<div class="page container">' +
    pageHead(t('activities.eyebrow'), t('activities.title'), t('activities.lead'), t('activities.sticker')) +
    renderCircleBand() +

    '<div class="day-list">' + cards + '</div>' +

    '<section class="program-panel" aria-labelledby="program-title">' +
    '<div class="section-head"><div><p class="eyebrow">' + esc(t('activities.programEyebrow')) + '</p>' +
    '<h2 id="program-title">' + esc(t('activities.programTitle')) + '</h2>' +
    '<p class="section-lead">' + esc(t('activities.programLead')) + '</p></div>' +
    '<span class="draft-flag">' + esc(t('activities.programNote')) + '</span></div>' +
    '<details class="program-fold"' + (ui.programOpen ? ' open' : '') + '>' +
    '<summary><span class="program-fold-closed">' + esc(t('activities.programShow', { count: DATA.program.length })) + '</span>' +
    '<span class="program-fold-open">' + esc(t('activities.programHide')) + '</span>' +
    '<span class="program-fold-icon" aria-hidden="true">+</span></summary>' +
    '<div class="program-table-wrap"><table class="program-table">' +
    '<caption class="sr-only">' + esc(t('activities.programTitle')) + '</caption><thead><tr>' +
    '<th>' + esc(t('activities.programDay')) + '</th><th>' + esc(t('activities.programTime')) + '</th>' +
    '<th>' + esc(t('activities.programActivity')) + '</th><th>' + esc(t('activities.programPlace')) + '</th>' +
    '<th>' + esc(t('activities.programPartner')) + '</th><th>' + esc(t('activities.programType')) + '</th>' +
    '</tr></thead><tbody>' + programRows + '</tbody></table></div>' +
    '</details>' +
    '</section>' +

    '<details class="glossary">' +
    '<summary><span class="glossary-title">' + esc(t('activities.glossaryTitle')) + '</span>' +
    '<small>' + esc(t('activities.glossaryLead')) + '</small><span class="glossary-plus" aria-hidden="true">+</span></summary>' +
    '<dl class="glossary-list">' + glossaryItems + '</dl></details>' +
    '</div>';
}

// onboarding

function renderOnboardingPage(editing) {
  const age = progress.ageGroup === 'teen' ? 'teen' : 'junior';
  const ageCopy = DATA.ageCopy[age];
  const focus = focusTheme() || (ageCopy.recommended ? ageCopy.recommended[0] : THEMES[0]);
  const selectedThemes = progress.chosenActivities.length
    ? progress.chosenActivities.filter(key => THEMES.includes(key))
    : [focus];
  const ageCards = ['junior', 'teen']
    .map(key => '<label class="onboard-age' + (age === key ? ' is-selected' : '') + '">' +
      '<input type="radio" name="age" value="' + key + '"' + (age === key ? ' checked' : '') + ' required />' +
      '<span class="onboard-age-icon" aria-hidden="true">' + (key === 'junior' ? '✦' : '◆') + '</span>' +
      '<strong>' + esc(t('onboard.age' + (key === 'junior' ? 'Junior' : 'Teen') + 'Title')) + '</strong>' +
      '<span>' + esc(t('onboard.age' + (key === 'junior' ? 'Junior' : 'Teen') + 'Text')) + '</span>' +
      '</label>')
    .join('');
  const focusCards = THEMES
    .map(key => {
      const info = ageCopy.themes[key];
      const recommended = ageCopy.recommended.includes(key);
      const selected = selectedThemes.includes(key);
      return '<label class="onboard-focus theme-' + key + (selected ? ' is-selected' : '') + (recommended ? ' is-recommended' : '') + '" data-focus-theme="' + key + '">' +
        '<input type="checkbox" name="focusThemes" value="' + key + '"' + (selected ? ' checked' : '') + ' />' +
        themeIcon(key) +
        '<span class="onboard-focus-copy"><strong data-focus-label>' + esc(L(info.label)) + '</strong><span data-focus-text>' + esc(L(info.text)) + '</span></span>' +
        '<span class="onboard-recommended" data-focus-rec' + (recommended ? '' : ' hidden') + '>' + esc(t('onboard.recommended')) + '</span>' +
        '<span class="onboard-check" aria-hidden="true">✓</span></label>';
    })
    .join('');

  return '<main id="main" class="onboard-page" tabindex="-1">' +
    '<div class="onboard-shell">' +
    '<div class="onboard-brand"><a class="brand" href="#/" aria-label="HamarTech">' + logoMark() +
    '<span class="brand-sub">Digital Playground</span></a>' +
    languageSwitch() +
    '<span class="onboard-year">2027</span></div>' +
    '<section class="onboard-card" aria-labelledby="onboard-title">' +
    '<p class="eyebrow">' + esc(t(editing ? 'onboard.changeTitle' : 'onboard.eyebrow')) + '</p>' +
    '<h1 id="onboard-title">' + esc(t('onboard.title')) + '</h1>' +
    '<p class="onboard-lead">' + esc(t('onboard.lead')) + '</p>' +
    '<form data-onboarding-form class="onboard-form">' +
    '<div class="onboard-field"><label for="onboard-name">' + esc(t('onboard.nameLabel')) + '</label>' +
    '<input id="onboard-name" name="name" type="text" maxlength="24" autocomplete="nickname" value="' + esc(progress.nickname || '') + '" placeholder="' + esc(t('onboard.namePlaceholder')) + '" required /></div>' +
    '<fieldset class="onboard-fieldset"><legend>' + esc(t('onboard.ageLabel')) + '</legend><div class="onboard-age-grid">' + ageCards + '</div></fieldset>' +
    '<fieldset class="onboard-fieldset"><legend>' + esc(t('onboard.focusLabel')) + '</legend>' +
    '<p class="small-note">' + esc(L(ageCopy.focusLead)) + ' ' + esc(t('onboard.focusHint')) + '</p>' +
    '<div class="onboard-focus-grid">' + focusCards + '</div>' +
    '<p class="onboard-focus-note" data-focus-note>' + esc(t('onboard.focusNote')) + '</p></fieldset>' +
    '<p class="onboard-error" data-onboard-error role="alert" hidden></p>' +
    '<div class="onboard-actions">' +
    '<button type="submit" class="button button--primary button--big">' + esc(editing ? t('profile.saveName') : t('onboard.submit')) + ' →</button>' +
    (editing ? '<button type="button" class="button button--ghost" data-action="onboarding-cancel">' + esc(t('common.cancel')) + '</button>' : '') +
    '</div>' +
    '</form>' +
    '<p class="small-note onboard-note">' + esc(t('profile.guestNote')) + '</p>' +
    '</section></div></main>';
}

// class access and self-study

function normalizeAccessKey(code) {
  return String(code || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function classKeyInfo(code) {
  const clean = normalizeAccessKey(code);
  const keys = [...(DATA.classKeys || []), ...(DATA.eventKeys || [])];
  return keys.find(item => normalizeAccessKey(item.code) === clean) || null;
}

function isEventMode() {
  return progress.accessMode === 'event';
}

function renderTutorials() {
  // Self-study guides are shown only when the visitor chose "egen læring" (self).
  if (progress.accessMode !== 'self') return '';
  const focus = focusTheme();
  const chosen = (progress.chosenActivities || []).filter(theme => THEMES.includes(theme));
  const ordered = DATA.tutorials.slice().sort((a, b) => {
    const aChosen = chosen.includes(a.theme) ? 0 : 1;
    const bChosen = chosen.includes(b.theme) ? 0 : 1;
    if (aChosen !== bChosen) return aChosen - bChosen;
    if (a.theme === focus) return -1;
    if (b.theme === focus) return 1;
    return DATA.themeKeys.indexOf(a.theme) - DATA.themeKeys.indexOf(b.theme);
  });
  const groups = ordered
    .map(group => {
      const isChosen = chosen.includes(group.theme);
      const items = group.items
        .map(item => '<li><a href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer">' +
          '<span>' + esc(L(item.label)) + '</span>' +
          '<small>' + esc(L(item.kind)) + ' ↗</small></a></li>')
        .join('');
      return '<section class="tutorial-group theme-' + group.theme + (isChosen ? ' is-focus' : '') + '">' +
        '<h3>' + themeIcon(group.theme) + ' ' + esc(L(group.title)) +
        (isChosen ? ' <span class="theme-focus-badge">' + esc(t('home.focusBadge')) + '</span>' : '') +
        '</h3>' +
        '<ul>' + items + '</ul></section>';
    })
    .join('');
  return '<section class="tutorial-panel" aria-labelledby="tutorial-title">' +
    '<div class="tutorial-head"><p class="eyebrow">' + esc(t(progress.accessMode === 'class' ? 'tutorials.classTitle' : 'tutorials.selfTitle')) + '</p>' +
    '<h2 id="tutorial-title">' + esc(t('tutorials.title')) + '</h2>' +
    '<p>' + esc(t('tutorials.lead')) + '</p></div>' +
    '<div class="tutorial-grid">' + groups + '</div></section>';
}

function renderAccessGate(kind) {
  const topic = kind === 'puzzles' ? t('puzzles.lockedText') : t('quiz.lockedText');
  const error = ui.accessError
    ? '<p class="account-message account-message--error" role="alert">' + esc(ui.accessError) + '</p>'
    : '';
  const choices = '<div class="access-grid">' +
    '<button type="button" class="access-card access-card--event" data-action="access-event">' +
    '<span class="access-icon" aria-hidden="true">▣</span>' +
    '<h2>' + esc(t('access.classTitle')) + '</h2>' +
    '<p>' + esc(t('access.classText')) + '</p>' +
    '<span class="button button--primary">' + esc(t('access.classButton')) + ' →</span>' +
    '</button>' +
    '<button type="button" class="access-card access-card--self" data-action="access-self">' +
    '<span class="access-icon" aria-hidden="true">✦</span>' +
    '<h2>' + esc(t('access.selfTitle')) + '</h2>' +
    '<p>' + esc(t('access.selfText')) + '</p>' +
    '<span class="button button--outline">' + esc(t('access.selfButton')) + ' →</span>' +
    '</button></div>';
  const keyEntry = '<section class="access-card access-card--event access-key-step" aria-labelledby="event-access-title">' +
    '<span class="access-icon" aria-hidden="true">▣</span>' +
    '<h2 id="event-access-title">' + esc(t('access.classTitle')) + '</h2>' +
    '<p>' + esc(t('access.keyLead')) + '</p>' +
    error +
    '<form data-access-key-form class="access-key-form">' +
    '<label for="access-key">' + esc(t('access.keyLabel')) + '</label>' +
    '<input id="access-key" name="code" type="text" maxlength="32" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="' + esc(t('access.keyPlaceholder')) + '" required />' +
    '<button type="submit" class="button button--primary">' + esc(t('access.classButton')) + ' →</button>' +
    '</form>' +
    '<button type="button" class="text-link access-back" data-action="access-back">← ' + esc(t('access.back')) + '</button>' +
    '</section>';
  return '<div class="access-page access-page--full">' +
    '<div class="access-shell">' +
    '<div class="onboard-brand"><a class="brand" href="#/" aria-label="HamarTech">' + logoMark() +
    '<span class="brand-sub">Digital Playground</span></a>' +
    languageSwitch() +
    '<span class="onboard-year">2027</span></div>' +
    '<section class="access-panel" aria-labelledby="access-title">' +
    '<p class="eyebrow">' + esc(t('access.eyebrow')) + '</p>' +
    '<h1 id="access-title">' + esc(t(ui.accessKeyEntry ? 'access.keyTitle' : 'access.title')) + '</h1>' +
    '<p class="access-lead">' + esc(t(ui.accessKeyEntry ? 'access.keyIntro' : 'access.lead')) + '</p>' +
    '<p class="access-topic-note">' + esc(topic) + '</p>' +
    (ui.accessKeyEntry ? keyEntry : choices) +
    '<p class="access-foot">' + esc(t('tutorials.selfLead')) + '</p>' +
    '</section></div></div>';
}

// chat Markdown

function markdownHref(url) {
  const value = String(url || '').trim();
  if (/^https?:\/\//i.test(value) || /^#\//.test(value) || /^\/(?!\/)/.test(value)) return value;
  return '#';
}

function inlineMarkdown(text) {
  let output = text;
  output = output.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (match, label, url) => {
    const clean = markdownHref(url.replace(/&amp;/g, '&'));
    const external = /^https?:\/\//i.test(clean);
    return '<a href="' + esc(clean) + '"' + (external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + label + '</a>';
  });
  output = output.replace(/`([^`\n]+)`/g, '<code>$1</code>');
  output = output.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  output = output.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  output = output.replace(/~~([^~]+)~~/g, '<del>$1</del>');
  return output;
}

function renderMarkdown(raw) {
  let text = String(raw || '').replace(/\r\n?/g, '\n').trim();
  if (!text) return '';
  const codeBlocks = [];
  text = text.replace(/```[a-zA-Z0-9-]*\n?([\s\S]*?)```/g, (match, code) => {
    codeBlocks.push('<pre><code>' + esc(code.replace(/\n$/, '')) + '</code></pre>');
    return '\u0000BLOCK' + (codeBlocks.length - 1) + '\u0000';
  });
  const lines = text.split('\n');
  const output = [];
  let list = null;
  const closeList = () => {
    if (!list) return;
    output.push('</' + list + '>');
    list = null;
  };
  lines.forEach(rawLine => {
    const line = rawLine.trim();
    if (!line) {
      closeList();
      return;
    }
    const codeMatch = line.match(/^\u0000BLOCK(\d+)\u0000$/);
    if (codeMatch) {
      closeList();
      output.push(codeBlocks[Number(codeMatch[1])] || '');
      return;
    }
    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      closeList();
      const level = Math.min(4, heading[1].length);
      output.push('<h' + level + '>' + inlineMarkdown(esc(heading[2])) + '</h' + level + '>');
      return;
    }
    const quote = line.match(/^>\s+(.*)$/);
    if (quote) {
      closeList();
      output.push('<blockquote>' + inlineMarkdown(esc(quote[1])) + '</blockquote>');
      return;
    }
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    if (bullet) {
      if (list !== 'ul') {
        closeList();
        output.push('<ul>');
        list = 'ul';
      }
      output.push('<li>' + inlineMarkdown(esc(bullet[1])) + '</li>');
      return;
    }
    const numbered = line.match(/^\d+[.)]\s+(.*)$/);
    if (numbered) {
      if (list !== 'ol') {
        closeList();
        output.push('<ol>');
        list = 'ol';
      }
      output.push('<li>' + inlineMarkdown(esc(numbered[1])) + '</li>');
      return;
    }
    closeList();
    output.push('<p>' + inlineMarkdown(esc(line)) + '</p>');
  });
  closeList();
  return output.join('');
}

// quiz

function renderQuiz(route) {
  if (!hasLabAccess()) return renderAccessGate('quiz');
  if (!route.sub || !QUIZ_TRACKS.includes(route.sub)) return renderQuizSelect();
  if (!ui.quiz || ui.quiz.track !== route.sub) startQuiz(route.sub);
  return ui.quiz.finished ? renderQuizResult() : renderQuizPlay();
}

function quizTrackInfo(track) {
  return DATA.quizTracks.find(item => item.key === track);
}

function renderQuizSelect() {
  const cards = DATA.quizTracks
    .map(track => {
      const record = progress.quizzes[track.key];
      const attempts = record.attempts === 1 ? t('quiz.attemptOne') : t('quiz.attempts', { count: record.attempts });
      const isChosen = ['class', 'event'].includes(progress.accessMode) && (progress.chosenActivities || []).includes(track.key);
      return '<a class="quiz-track theme-' + track.key + (isChosen ? ' is-focus' : '') + '" href="#/quiz/' + track.key + '">' +
        '<div class="quiz-track-top">' + themeIcon(track.key) +
        '<span class="quiz-track-tags">' +
        '<span class="theme-chip theme-' + (track.theme || 'mixed') + '">' + esc(L(track.shortTitle)) + '</span>' +
        (isChosen ? '<span class="theme-focus-badge">' + esc(t('home.focusBadge')) + '</span>' : '') +
        '</span></div>' +
        '<h2>' + esc(L(track.title)) + '</h2>' +
        '<p>' + esc(L(track.example)) + '</p>' +
        '<div class="quiz-track-meta"><span>' + esc(record.attempts ? t('quiz.best', { best: record.best }) : t('quiz.notTaken')) + '</span><span>' + esc(attempts) + '</span></div>' +
        '<div class="quiz-track-foot"><span>' + esc(t('quiz.meta')) + '</span><span class="button button--small button--primary">' + esc(t('quiz.start')) + ' →</span></div>' +
        '</a>';
    })
    .join('');

  return '<div class="page container">' +
    pageHead(t('quiz.eyebrow'), t('quiz.title'), currentAgeCopy() ? L(currentAgeCopy().quizLead) : t('quiz.lead')) +
    learningModeBanner() +
    renderTutorials() +
    '<div class="quiz-grid">' + cards + '</div>' +
    '</div>';
}

function learningModeBanner() {
  const isEvent = isEventMode();
  const isClass = progress.accessMode === 'class';
  const info = isEvent || isClass ? classKeyInfo(progress.classCode) : null;
  let text = t('access.selfActive');
  if (isEvent) {
    const theme = info && DATA.days[info.theme] ? L(DATA.days[info.theme].title) : t('access.modeEvent');
    const specialist = info ? L(info.specialist) : t('access.modeEvent');
    text = t('access.eventActive', { theme, specialist });
  } else if (isClass) {
    text = t('access.classActive', { label: info ? L(info.label) : t('access.modeClass') });
  }
  const badge = isEvent ? t('access.eventBadge') : isClass ? t('access.classBadge') : t('access.modeSelf');
  return '<div class="learning-mode-banner">' +
    '<span class="theme-chip">' + esc(badge) + '</span>' +
    '<p>' + esc(text) + '</p>' +
    '<button type="button" class="text-link" data-action="access-reset">' + esc(t('access.changeMode')) + '</button>' +
    '</div>';
}

function renderQuizPlay() {
  const quiz = ui.quiz;
  const track = quizTrackInfo(quiz.track);
  const question = quiz.questions[quiz.index];
  const selected = quiz.answers[quiz.index];
  const answered = selected !== null;
  const correct = answered && selected === question.correct;
  const topic = quiz.track === 'mixed' ? t('quiz.result.topicMixed') : L(track.title);
  const total = quiz.questions.length;
  const level = levelInfo(progress.xp);
  const correctSoFar = quiz.answers.reduce((sum, answer, index) => answer === quiz.questions[index].correct ? sum + 1 : sum, 0);
  const quizXp = quiz.replay ? 0 : correctSoFar * 10;

  const options = question.options
    .map((option, index) => {
      let classes = 'answer-option';
      if (answered) {
        if (index === question.correct) classes += ' is-correct';
        else if (index === selected) classes += ' is-wrong';
        classes += ' is-locked';
      }
      const mark = answered && index === question.correct ? '✓' : answered && index === selected && index !== question.correct ? '×' : '';
      return '<button type="button" class="' + classes + '" data-action="quiz-answer" data-index="' + index + '"' + (answered ? ' disabled' : '') + ' aria-pressed="' + (index === selected) + '">' +
        '<span class="answer-letter">' + 'ABCD'.charAt(index) + '</span>' +
        '<span class="answer-text">' + esc(L(option)) + '</span>' +
        (mark ? '<span class="answer-mark" aria-hidden="true">' + mark + '</span>' : '') +
        '</button>';
    })
    .join('');

  let feedback = '';
  if (answered) {
    const feedbackText = correct
      ? quiz.replay ? t('quiz.play.feedbackCorrectReplay') : t('quiz.play.feedbackCorrect')
      : t('quiz.play.feedbackWrong');
    feedback =
      '<div class="feedback feedback--' + (correct ? 'success' : 'wrong') + '" role="status" aria-live="polite">' +
      '<strong>' + esc(feedbackText) + '</strong>' +
      '<p>' + esc(L(question.explanation)) + '</p>' +
      (quiz.replay ? '<p class="feedback-note">' + esc(t('quiz.play.feedbackReplayNote')) + '</p>' : '') +
      '</div>';
  }

  return '<div class="page container quiz-page">' +
    '<div class="quiz-top"><a class="text-link" href="#/quiz">← ' + esc(t('quiz.play.changeTheme')) + '</a>' +
    '<span class="quiz-progress-label">' + esc(t('quiz.play.questionProgress', { current: quiz.index + 1, total })) + '</span></div>' +
    '<div class="quiz-progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + (quiz.index + 1) + '" aria-label="' + esc(t('quiz.play.progressAria', { current: quiz.index + 1, total })) + '"><span style="width:' + Math.round(((quiz.index + 1) / total) * 100) + '%"></span></div>' +
    (quiz.replay ? '<p class="replay-banner">↻ ' + esc(t('quiz.play.replayBanner')) + '</p>' : '') +
    '<section class="quiz-panel">' +
    '<div class="quiz-panel-top"><span class="theme-chip theme-' + quiz.track + '">' + esc(topic) + '</span>' +
    '<span class="xp-small">' + esc(t('quiz.play.xpThisQuiz')) + ': <strong>' + quizXp + ' XP</strong></span></div>' +
    '<p class="eyebrow">' + esc(t('quiz.play.eyebrow', { topic, current: quiz.index + 1, total })) + '</p>' +
    '<h1 class="question-title" data-question-title tabindex="-1">' + esc(L(question.question)) + '</h1>' +
    '<div class="answer-list">' + options + '</div>' +
    feedback +
    '<div class="quiz-panel-foot">' +
    '<div class="quiz-score-mini"><span>' + esc(t('quiz.play.correctSoFar', { correct: correctSoFar })) + '</span>' +
    '<span>' + esc(level.toNext > 0 ? t('quiz.play.totalXp', { xp: progress.xp, level: level.level, toNext: level.toNext, nextLevel: level.nextLevel }) : t('quiz.play.totalXpMax', { xp: progress.xp, level: level.level })) + '</span></div>' +
    (answered
      ? '<button type="button" class="button button--primary" data-action="quiz-next" data-next-question>' +
        esc(quiz.index === total - 1 ? t('quiz.play.finish') : t('quiz.play.next')) + ' →</button>'
      : '') +
    '</div>' +
    '</section></div>';
}

function renderQuizResult() {
  const quiz = ui.quiz;
  const result = quiz.result;
  const track = quizTrackInfo(quiz.track);
  const topic = quiz.track === 'mixed' ? t('quiz.result.topicMixed') : L(track.title);
  const percent = Math.round((result.correct / quiz.questions.length) * 100);
  const level = levelInfo(progress.xp);
  const message = result.correct === quiz.questions.length ? t('quiz.result.perfect') : result.correct >= 4 ? t('quiz.result.great') : t('quiz.result.tryAgain');

  const review = quiz.questions
    .map((question, index) => {
      const answer = quiz.answers[index];
      const isCorrect = answer === question.correct;
      return '<details class="review-item">' +
        '<summary><span class="review-number">' + esc(t('quiz.play.questionLabel', { n: index + 1 })) + '</span>' +
        '<span class="review-question">' + esc(L(question.question)) + '</span>' +
        '<span class="review-status ' + (isCorrect ? 'is-correct' : 'is-wrong') + '">' + esc(isCorrect ? t('quiz.play.statusCorrect') : t('quiz.play.statusWrong')) + '</span></summary>' +
        '<div class="review-body">' +
        '<p><strong>' + esc(t('quiz.result.yourAnswer')) + ':</strong> ' + esc(answer === null ? t('quiz.play.notAnswered') : L(question.options[answer])) + '</p>' +
        '<p><strong>' + esc(t('quiz.result.correctAnswer')) + ':</strong> ' + esc(L(question.options[question.correct])) + '</p>' +
        '<p class="review-explanation">' + esc(L(question.explanation)) + '</p>' +
        '</div></details>';
    })
    .join('');

  const quests = result.newQuests.length
    ? '<div class="reward-block"><h3>' + esc(t('quiz.result.questsTitle')) + '</h3><ul class="reward-list">' +
      result.newQuests.map(quest => '<li><span>' + esc(L(quest.title)) + '</span><strong>+' + quest.reward + ' XP</strong></li>').join('') +
      '</ul><p class="reward-total">' + esc(t('quiz.result.questXp', { xp: result.newQuests.reduce((sum, quest) => { return sum + quest.reward; }, 0) })) + '</p></div>'
    : '';

  const achievements = result.newAchievements.length
    ? '<div class="reward-block"><h3>' + esc(t('quiz.result.achievementsTitle')) + '</h3><ul class="reward-list">' +
      result.newAchievements.map(achievement => '<li><span>✦ ' + esc(L(achievement.title)) + '</span><strong>' + esc(L(achievement.description)) + '</strong></li>').join('') + '</ul></div>'
    : '<p class="small-note">' + esc(t('quiz.result.noAchievements')) + '</p>';

  return '<div class="page container quiz-page">' +
    '<div class="result-page-top"><a class="text-link" href="#/quiz">← ' + esc(t('quiz.result.changeTheme')) + '</a>' +
    '<span class="small-note">' + esc(t('quiz.result.saved')) + '</span></div>' +
    '<section class="result-panel">' +
    '<div class="result-hero">' +
    '<div class="score-circle"><strong>' + result.correct + '</strong><span>/ ' + quiz.questions.length + '</span></div>' +
    '<div class="result-copy">' +
    '<p class="eyebrow">' + esc(topic) + '</p>' +
    '<h1 data-result-title tabindex="-1">' + esc(message) + '</h1>' +
    '<p>' + esc(t('quiz.result.youGot')) + ' <strong>' + result.correct + '</strong> ' + esc(result.correct === 1 ? t('quiz.result.correctOne') : t('quiz.result.correct')) + ' · ' + percent + '%</p>' +
    '<div class="result-chips">' +
    '<span class="chip">' + esc(t('quiz.result.best', { best: result.best })) + '</span>' +
    (result.newBest ? '<span class="chip chip--yellow">✦ ' + esc(t('quiz.result.newBest')) + '</span>' : '') +
    '<span class="chip">' + esc(t('quiz.result.total', { xp: progress.xp, level: level.level })) + '</span>' +
    '</div></div></div>' +

    '<div class="result-xp ' + (result.earned > 0 ? 'is-earned' : '') + '">' +
    (result.earned > 0
      ? '<strong>' + esc(t('quiz.result.xp', { xp: result.earned })) + '</strong>'
      : '<strong>' + esc(t('quiz.result.xpReplay')) + '</strong><span>' + esc(t('quiz.result.xpReplayBody')) + '</span>') +
    '</div>' +

    '<div class="result-rewards">' + quests + achievements + '</div>' +
    '<div class="result-actions">' +
    '<button type="button" class="button button--primary" data-action="quiz-retry">' + esc(t('quiz.result.retry')) + ' ↻</button>' +
    '<a class="button button--outline" href="#/quiz">' + esc(t('quiz.result.changeTheme')) + '</a>' +
    '<a class="text-link" href="#/puzzle-lab">' + esc(t('quiz.result.puzzleLab')) + ' →</a>' +
    '</div>' +
    '<div class="review-block"><h2>' + esc(t('quiz.result.explanations')) + '</h2>' + review + '</div>' +
    '</section></div>';
}

// puzzles

function nextThemeTarget(theme) {
  const index = THEMES.indexOf(theme);
  const next = THEMES[index + 1];
  return next
    ? { href: '#/puzzle-lab/' + next, label: t('puzzles.next') }
    : { href: '#/puzzle-lab', label: t('puzzles.chooseAnother') };
}

function difficultyOf(puzzle) {
  return L(DATA.difficultyLabels[puzzle.difficulty] || { no: puzzle.difficulty, en: puzzle.difficulty });
}

function themeTabs(active) {
  return '<nav class="theme-tabs" aria-label="' + esc(t('puzzles.categories')) + '">' +
    THEMES.map(key => {
      const puzzle = DATA.puzzles[key];
      const done = progress.solvedPuzzles.includes(key);
      return (
        '<a class="theme-tab theme-' + key + (active === key ? ' is-active' : '') + '" href="#/puzzle-lab/' + key + '"' +
        (active === key ? ' aria-current="page"' : '') + '>' + themeIcon(key) +
        '<span>' + esc(L(puzzle.title)) + '</span>' +
        (done ? '<span class="tab-check" aria-label="' + esc(t('puzzles.solved')) + '">✓</span>' : '') +
        '</a>'
      );
    }).join('') +
    '</nav>';
}

function renderPuzzleLab(route) {
  if (!hasLabAccess()) return renderAccessGate('puzzles');
  if (!route.sub || !THEMES.includes(route.sub)) return renderPuzzleOverview();

  const theme = route.sub;
  if (!ui.puzzle || ui.puzzle.theme !== theme) ui.puzzle = makePuzzleState(theme, false);
  const puzzle = DATA.puzzles[theme];
  const state = ui.puzzle;
  const solved = progress.solvedPuzzles.includes(theme);

  const solvedPanel =
    '<section class="puzzle-panel puzzle-solved">' +
    '<div class="solved-check" aria-hidden="true">✓</div>' +
    '<h2>' + esc(t('puzzles.solved')) + '</h2>' +
    '<p class="solved-lead">' + esc(L(puzzle.explanation)) + '</p>' +
    '<p class="small-note">' + esc(t('puzzles.solvedAllNote')) + '</p>' +
    '<div class="puzzle-actions">' +
    '<button type="button" class="button button--outline" data-action="puzzle-retry">' + esc(t('puzzles.retry')) + ' ↻</button>' +
    '<a class="button button--primary" href="' + nextThemeTarget(theme).href + '">' + esc(nextThemeTarget(theme).label) + ' →</a>' +
    '</div></section>';

  return '<div class="page container puzzles-page">' +
    pageHead(t('puzzles.eyebrow'), L(puzzle.title), L(puzzle.subtitle)) +
    '<div class="puzzle-topline"><div><p class="mini-label">' + esc(t('puzzles.progressTitle')) + '</p><p>' + esc(t('puzzles.progress', { solved: progress.solvedPuzzles.length })) + '</p></div>' +
    '<a class="text-link" href="#/puzzle-lab">← ' + esc(t('puzzles.chooseAnother')) + '</a></div>' +
    themeTabs(theme) +
    (solved && !state.replay ? solvedPanel : renderPuzzlePlay(puzzle, state)) +
    '</div>';
}

function renderPuzzleOverview() {
  const solvedCount = progress.solvedPuzzles.length;
  const cards = THEMES.map(key => {
    const puzzle = DATA.puzzles[key];
    const solved = progress.solvedPuzzles.includes(key);
    const isChosen = ['class', 'event'].includes(progress.accessMode) && (progress.chosenActivities || []).includes(key);
    return '<a class="puzzle-card theme-' + key + (isChosen ? ' is-focus' : '') + '" href="#/puzzle-lab/' + key + '">' +
      '<div class="puzzle-card-top">' + themeIcon(key) +
      '<span class="difficulty-chip">' + esc(difficultyOf(puzzle)) + '</span></div>' +
      (isChosen ? '<span class="theme-focus-badge">' + esc(t('home.focusBadge')) + '</span>' : '') +
      '<h2>' + esc(L(puzzle.title)) + '</h2>' +
      '<p>' + esc(L(puzzle.subtitle)) + '</p>' +
      '<div class="puzzle-card-foot"><span>' + (solved ? '✓ ' + esc(t('puzzles.solved')) : '+' + puzzle.reward + ' XP') + '</span>' +
      '<span class="button button--small button--primary">' + esc(solved ? t('puzzles.retry') : t('home.quick.cta')) + ' →</span></div>' +
      '</a>';
  }).join('');

  return '<div class="page container puzzles-page">' +
    pageHead(t('puzzles.eyebrow'), t('puzzles.title'), t('puzzles.lead'), t('activities.sticker')) +
    learningModeBanner() +
    renderTutorials() +
    '<div class="puzzle-progress-panel">' +
    '<div><p class="eyebrow">' + esc(t('puzzles.progressTitle')) + '</p><h2>' + esc(t('puzzles.progress', { solved: solvedCount })) + '</h2>' +
    '<div class="puzzle-progress" role="progressbar" aria-valuemin="0" aria-valuemax="5" aria-valuenow="' + solvedCount + '" aria-label="' + esc(t('puzzles.progressAria', { solved: solvedCount })) + '"><span style="width:' + solvedCount * 20 + '%"></span></div></div>' +
    (isEventMode() ? '' : '<div class="tips-card"><span aria-hidden="true">✦</span><p>' + esc(t('puzzles.tipsText')) + '</p></div>') +
    '</div>' +
    '<div class="puzzle-grid">' + cards + '</div>' +
    (solvedCount === THEMES.length ? '<p class="all-solved">✓ ' + esc(t('puzzles.allSolved')) + '</p>' : '') +
    '</div>';
}

function renderPuzzlePlay(puzzle, state) {
  let content = '';
  if (puzzle.kind === 'sequence') content = renderSequencePuzzle(puzzle, state);
  if (puzzle.kind === 'choice') content = renderChoicePuzzle(puzzle, state);
  if (puzzle.kind === 'placement') content = renderPlacementPuzzle(puzzle, state);

  return '<section class="puzzle-panel">' +
    '<div class="puzzle-meta">' +
    '<span class="theme-chip theme-' + state.theme + '">' + esc(L(DATA.days[state.theme].day)) + '</span>' +
    '<span class="difficulty-chip">' + esc(difficultyOf(puzzle)) + '</span>' +
    '<span class="reward-chip">+' + puzzle.reward + ' XP</span>' +
    '</div>' +
    '<div class="instruction-box' + (progress.accessMode === 'class' || isEventMode() ? ' instruction-box--class' : '') + '">' +
    '<p class="mini-label">' + esc(isEventMode() ? t('access.eventBadge') : progress.accessMode === 'class' ? t('access.classBadge') : t('puzzles.instructions')) + '</p>' +
    '<p>' + esc(isEventMode() ? t('access.eventPrompt', { specialist: L((classKeyInfo(progress.classCode) || {}).specialist || t('access.modeEvent')) }) : L(puzzle.instruction)) + '</p></div>' +
    (!isEventMode() && state.hinted ? '<div class="hint-box"><p class="mini-label">💡 ' + esc(t('puzzles.hintLabel')) + '</p><p>' + esc(L(puzzle.hint)) + '</p></div>' : '') +
    content +
    renderPuzzleFeedback(state, puzzle) +
    renderPuzzleActions(state, puzzle) +
    '<p class="reward-note">' + esc(t('puzzles.rewardTitle')) + ': ' + esc(t('puzzles.rewardText', { xp: puzzle.reward })) + '</p>' +
    '</section>';
}

function renderSequencePuzzle(puzzle, state) {
  const slots = state.slots
    .map((id, index) => {
      const item = id ? puzzle.items.find(entry => { return entry.id === id; }) : null;
      const fixed = index < puzzle.fixedCount;
      const label = item ? L(item.label) : t('puzzles.sequenceEmpty');
      const classes = 'seq-slot' + (fixed ? ' is-fixed' : '') + (item ? ' is-filled' : '');
      const labelHtml = item
        ? item.mono ? '<code>' + esc(label) + '</code>' : esc(label)
        : esc(label);
      const inner =
        '<span class="slot-number">' + (index + 1) + '</span>' +
        '<span class="slot-label">' + labelHtml + '</span>' +
        (fixed ? '<span class="slot-lock" aria-hidden="true">▣</span>' : '');
      if (fixed || !item) {
        return '<div class="' + classes + '" aria-label="' + esc(t('puzzles.sequenceSlot', { n: index + 1 })) + '">' + inner + '</div>';
      }
      return '<button type="button" class="' + classes + '" data-action="puzzle-slot" data-index="' + index + '" ' +
        'aria-label="' + esc(t('puzzles.sequenceRemoveAria', { item: label, n: index + 1 })) + '">' + inner + '</button>';
    })
    .join('');

  const remaining = puzzle.items.filter(item => !state.slots.includes(item.id));

  const pieces = remaining.length
    ? remaining
        .map(item => {
          const label = L(item.label);
          return '<button type="button" class="code-piece" data-action="puzzle-pool" data-id="' + item.id + '">' +
            (item.mono ? '<code>' + esc(label) + '</code>' : esc(label)) + '</button>';
        })
        .join('')
    : '<p class="small-note">' + esc(t('puzzles.readyToCheck')) + '</p>';

  return '<div class="sequence-area">' +
    '<div class="piece-pool"><p class="mini-label">' + esc(t('puzzles.poolLabel')) + '</p><div class="pieces">' + pieces + '</div></div>' +
    '<div class="slot-list">' + slots + '</div>' +
    '</div>';
}

function renderChoicePuzzle(puzzle, state) {
  const success = state.feedback && state.feedback.type === 'success';
  const options = puzzle.options
    .map(option => {
      let classes = 'choice-option';
      if (state.selected === option.id) classes += ' is-selected';
      if (success && option.id === puzzle.correctId) classes += ' is-correct';
      if (state.feedback && state.feedback.type === 'wrong' && state.selected === option.id) classes += ' is-wrong';
      return '<button type="button" class="' + classes + '" data-action="puzzle-choice" data-id="' + option.id + '" aria-pressed="' + (state.selected === option.id) + '">' +
        '<span class="choice-dot" aria-hidden="true"></span><span>' + esc(L(option.label)) + '</span></button>';
    })
    .join('');

  return '<div class="choice-area">' +
    '<div class="task-box"><p class="mini-label">' + esc(t('puzzles.promptTask')) + '</p><p>' + esc(L(puzzle.promptTask)) + '</p></div>' +
    '<div class="choice-list">' + options + '</div>' +
    '</div>';
}

function renderPlacementPuzzle(puzzle, state) {
  const unplaced = puzzle.objects.filter(object => !state.grid.includes(object.id));

  const palette = unplaced.length
    ? unplaced
        .map(object => {
          const selected = state.selectedObject === object.id;
          const symbol = object.shape === 'cube' ? '■' : object.shape === 'sphere' ? '●' : '★';
          return '<button type="button" class="object-chip' + (selected ? ' is-selected' : '') + '" data-action="puzzle-object" data-id="' + object.id + '" aria-pressed="' + selected + '">' +
            '<span class="object-symbol" style="color:' + object.color + '" aria-hidden="true">' + symbol + '</span>' +
            '<span>' + esc(L(object.label)) + '</span></button>';
        })
        .join('')
    : '<p class="small-note">' + esc(t('puzzles.selectObject')) + '</p>';

  const cells = state.grid
    .map((id, index) => {
      const object = id
        ? puzzle.objects.find(entry => entry.id === id)
        : null;
      const symbol = !object ? '' : object.shape === 'cube' ? '■' : object.shape === 'sphere' ? '●' : '★';
      const label = object
        ? t('puzzles.cellFilled', { n: index + 1, object: L(object.label) })
        : t('puzzles.cellEmpty', { n: index + 1 });
      return '<button type="button" class="grid-cell' + (object ? ' is-filled' : '') + (state.selectedObject ? ' can-place' : '') + '" data-action="puzzle-cell" data-index="' + index + '" aria-label="' + esc(label) + '">' +
        (object ? '<span class="object-symbol" style="color:' + object.color + '" aria-hidden="true">' + symbol + '</span>' : '<span class="cell-dot" aria-hidden="true"></span>') +
        '</button>';
    })
    .join('');

  return '<div class="placement-area">' +
    '<div class="object-palette"><p class="mini-label">' + esc(t('puzzles.poolLabel')) + '</p><div class="object-list">' + palette + '</div>' +
    '<p class="small-note">' + esc(state.selectedObject ? t('puzzles.selectedObject', { object: L(DATA.puzzles[state.theme].objects.find(object => { return object.id === state.selectedObject; }).label) }) : t('puzzles.selectObject')) + '</p></div>' +
    '<div class="grid-wrap"><div class="grid-3" role="grid" aria-label="' + esc(t('puzzles.gridAria')) + '">' + cells + '</div>' +
    '<div class="viewer-arrow" aria-hidden="true"><span>↑</span><strong>' + esc(t('puzzles.you')) + '</strong></div></div>' +
    '</div>';
}

function renderPuzzleFeedback(state, puzzle) {
  if (!state.feedback) return '';
  let title = '';
  let body = '';
  let extra = '';

  if (state.feedback.type === 'success') {
    title = t('puzzles.correctTitle');
    body = t('puzzles.correctText');
    extra = '<p class="feedback-reward">' + esc(state.feedback.earned > 0 ? t('puzzles.earned', { xp: state.feedback.earned }) : t('puzzles.alreadySolved')) + '</p>';
    extra += '<p class="feedback-explanation">' + esc(L(puzzle.explanation)) + '</p>';
  } else if (state.feedback.type === 'wrong') {
    title = t('puzzles.wrongTitle');
    body = t('puzzles.wrongText');
  } else {
    title = t('puzzles.notSolved');
    body = state.feedback.text;
  }

  return '<div class="feedback feedback--' + state.feedback.type + '" data-feedback tabindex="-1" role="status" aria-live="polite">' +
    '<strong>' + esc(title) + '</strong><p>' + esc(body) + '</p>' + extra + '</div>';
}

function renderPuzzleActions(state, puzzle) {
  const success = state.feedback && state.feedback.type === 'success';
  const alreadySolved = progress.solvedPuzzles.includes(state.theme);
  const next = nextThemeTarget(state.theme);
  if (success) {
    return '<div class="puzzle-actions">' +
      '<a class="button button--primary" href="' + next.href + '">' + esc(next.label) + ' →</a>' +
      '<button type="button" class="button button--outline" data-action="puzzle-retry">' + esc(t('puzzles.retry')) + ' ↻</button>' +
      '</div>';
  }

  return '<div class="puzzle-actions">' +
    '<button type="button" class="button button--primary" data-action="puzzle-check">' + esc(t('puzzles.check')) + '</button>' +
    (!isEventMode() && (alreadySolved ? '' : state.hinted
      ? '<span class="hint-used">💡 ' + esc(t('puzzles.hintUsed')) + '</span>'
      : '<button type="button" class="button button--outline" data-action="puzzle-hint">' + esc(t('puzzles.hintButton')) + '</button>')) +
    '<button type="button" class="button button--ghost" data-action="puzzle-retry">' + esc(t('puzzles.retry')) + ' ↻</button>' +
    '</div>';
}

// AI guide

function renderAIGuide() {
  ensureChat();
  const suggestions = [
    t('ai.suggested.q1'),
    t('ai.suggested.q2'),
    t('ai.suggested.q3'),
    t('ai.suggested.q4'),
  ];

  const messages = ui.chat
    .map(message => {
      const guide = message.role === 'guide';
      const text = typeof message.text === 'string' ? message.text : L(message.text);
      const links = (message.links || [])
        .map(link => '<a class="chat-link" href="' + href(link.to) + '">' + esc(L(link.label)) + ' →</a>')
        .join('');
      return '<div class="chat-message chat-message--' + (guide ? 'guide' : 'user') + '">' +
        (guide ? '<span class="chat-avatar" aria-hidden="true">✦</span>' : '') +
        '<div class="chat-bubble"><span class="chat-name">' + esc(guide ? t('ai.guide') : t('ai.you')) + '</span>' +
        (guide ? '<div class="chat-markdown">' + renderMarkdown(text) + '</div>' : '<p class="chat-user-text">' + esc(text) + '</p>') +
        (links ? '<div class="chat-links">' + links + '</div>' : '') + '</div></div>';
    })
    .join('');

  const typing = ui.chatBusy
    ? '<div class="chat-message chat-message--guide"><span class="chat-avatar" aria-hidden="true">✦</span><div class="chat-bubble"><span class="chat-name">' + esc(t('ai.guide')) + '</span><p class="typing-text">' + esc(t('ai.typing')) + '…</p></div></div>'
    : '';

  return '<div class="page container ai-page">' +
    pageHead(t('ai.eyebrow'), t('ai.title'), t('ai.subtitle')) +
    '<div class="guide-layout">' +
    '<aside class="guide-side">' +
    '<div class="guide-avatar" aria-hidden="true">✦</div>' +
    '<h2>' + esc(t('ai.title')) + '</h2>' +
    '<p class="guide-subtitle">' + esc(t('ai.subtitle')) + '</p>' +
    '<div class="role-chips"><span>' + esc(t('ai.role1')) + '</span><span>' + esc(t('ai.role2')) + '</span><span>' + esc(t('ai.role3')) + '</span></div>' +
    '<a class="text-link" href="#/activities">' + esc(t('ai.quickLinks')) + ' →</a>' +
    '</aside>' +
    '<section class="chat-panel" aria-label="' + esc(t('ai.chatAria')) + '">' +
    '<div class="chat-head"><div><p class="eyebrow">' + esc(t('ai.chatLabel')) + '</p><h2>' + esc(t('ai.title')) + '</h2></div>' +
    '<button type="button" class="button button--small button--ghost" data-action="ai-clear">' + esc(t('ai.clear')) + '</button></div>' +
    '<div class="chat-messages" id="chat-messages" role="log" aria-live="polite" aria-label="' + esc(t('ai.chatAria')) + '">' + messages + typing + '</div>' +
    '<div class="chat-suggestions"><p class="mini-label">' + esc(t('ai.suggested')) + '</p><div class="suggestion-row">' +
    suggestions.map(prompt => '<button type="button" class="suggestion-chip" data-action="ai-suggestion" data-prompt="' + esc(prompt) + '">' + esc(prompt) + '</button>').join('') +
    '</div></div>' +
    '<form class="chat-form" data-chat-form>' +
    '<label class="sr-only" for="chat-input">' + esc(t('ai.inputPlaceholder')) + '</label>' +
    '<input id="chat-input" name="message" type="text" maxlength="500" autocomplete="off" placeholder="' + esc(t('ai.inputPlaceholder')) + '"' + (ui.chatBusy ? ' disabled' : '') + ' />' +
    '<span class="char-count" data-char-count>0/500</span>' +
    '<button type="submit" class="button button--primary"' + (ui.chatBusy ? ' disabled' : '') + '>' + esc(t('ai.send')) + ' →</button>' +
    '</form>' +
    '<p class="small-note chat-note">' + esc(t('ai.privacyNote')) + '</p>' +
    '</section></div></div>';
}

// quests

function renderQuests() {
  const done = progress.completedQuests.length;
  const total = DATA.quests.length;
  const xp = questXpEarned();
  const nextAchievement = DATA.achievements.find(achievement => !progress.achievements.includes(achievement.id));

  const items = DATA.quests
    .map(quest => {
      const complete = progress.completedQuests.includes(quest.id);
      const active = isQuestActive(quest);
      const status = complete ? t('quests.statusCompleted') : active ? t('quests.statusInProgress') : t('quests.statusNotStarted');
      const statusClass = complete ? 'done' : active ? 'active' : 'todo';
      return '<li class="quest-item quest-item--' + statusClass + '">' +
        '<div class="quest-number">' + String(quest.number).padStart(2, '0') + '</div>' +
        '<div class="quest-body"><div class="quest-heading"><h2>' + esc(L(quest.title)) + '</h2>' +
        '<span class="status-pill status-pill--' + statusClass + '">' + (complete ? '✓ ' : active ? '● ' : '') + esc(status) + '</span></div>' +
        '<p>' + esc(L(quest.description)) + '</p>' +
        '<p class="quest-condition">' + esc(L(quest.condition)) + '</p>' +
        '<div class="quest-foot"><span class="reward-chip">+' + quest.reward + ' XP</span>' +
        (complete ? '<span class="small-note">' + esc(t('quests.questDoneAria', { title: L(quest.title) })) + '</span>' : '<a class="button button--small button--outline" href="' + href(quest.to) + '">' + esc(t('quests.go')) + ' →</a>') +
        '</div></div></li>';
    })
    .join('');

  const themes = THEMES.map(key => {
    const explored = progress.exploredThemes.includes(key);
    return '<span class="theme-pill theme-' + key + (explored ? ' is-done' : '') + '">' + (explored ? '✓ ' : '') + esc(L(DATA.days[key].shortDay)) + '</span>';
  }).join('');

  return '<div class="page container">' +
    pageHead(t('quests.eyebrow', { done, total }), t('quests.title'), t('quests.lead')) +
    '<section class="quest-summary">' +
    '<div class="quest-summary-copy"><p class="eyebrow">' + esc(t('quests.progressEyebrow')) + '</p><h2>' + esc(t('quests.progressCount', { done, total })) + '</h2>' +
    '<p>' + esc(t('quests.progressDetail', { done, xp, totalXp: DATA.questTotalXp })) + '</p>' +
    '<div class="quest-progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + done + '" aria-label="' + esc(t('quests.progressAria', { done, total })) + '"><span style="width:' + Math.round((done / total) * 100) + '%"></span></div></div>' +
    '<div class="quest-themes"><p class="mini-label">' + esc(t('quests.themesTitle', { done: themesDone() })) + '</p><div class="theme-pills">' + themes + '</div><p class="small-note">' + esc(t('quests.themesNote')) + '</p></div>' +
    '</section>' +
    '<div class="quest-layout">' +
    '<ol class="quest-list" aria-label="' + esc(t('quests.listAria')) + '">' + items + '</ol>' +
    '<aside class="quest-aside">' +
    '<div class="achievement-next"><p class="eyebrow">' + esc(t('quests.nextAchievement')) + '</p>' +
    (nextAchievement
      ? '<h2>✦ ' + esc(L(nextAchievement.title)) + '</h2><p>' + esc(L(nextAchievement.requirement)) + '</p><a class="text-link" href="#/profile">' + esc(t('nav.profile')) + ' →</a>'
      : '<h2>✓ ' + esc(t('quests.achievementDone')) + '</h2>') +
    '</div>' +
    '<p class="notice">' + esc(t('quests.note')) + '</p>' +
    '</aside></div></div>';
}

// profile

function achievementIcon(name) {
  const icons = {
    flag: '⚑',
    quiz: '?',
    puzzle: '▦',
    code: '</>',
    sparkle: '✦',
    gamepad: '◉',
    vr: '▣',
    crown: '♛',
  };
  return icons[name] || '✦';
}

function renderAccountPrompt(next, title) {
  return '<section class="account-card account-card--cta" aria-labelledby="account-cta-title">' +
    '<div><p class="eyebrow">' + esc(t('profile.accountEyebrow')) + '</p>' +
    '<h2 id="account-cta-title">' + esc(title) + '</h2>' +
    '<p>' + esc(t('profile.accountLead')) + '</p></div>' +
    '<a class="button button--primary" href="#/login?next=' + encodeURIComponent(next) + '">' + esc(t('profile.login')) + ' →</a>' +
    '</section>';
}

function renderLogin() {
  if (account) {
    return '<div class="page container auth-page">' +
      pageHead(t('profile.accountEyebrow'), t('profile.accountLoggedInTitle'), t('profile.accountSavedNote')) +
      '<div class="day-links"><a class="button button--primary" href="#/profile">' + esc(t('nav.profile')) + ' →</a></div>' +
      '</div>';
  }
  return '<div class="page container auth-page">' +
    pageHead(t('profile.accountEyebrow'), t('profile.login'), t('profile.accountLead')) +
    renderAccountCard('login') +
    '</div>';
}

function renderAccountCard(context) {
  const loggedIn = Boolean(account);
  const signupContext = context === 'signup';
  const loginContext = context === 'login';

  if (loggedIn) {
    const displayName = account.nickname || account.username || t('profile.accountGuest');
    return '<section class="account-card" aria-labelledby="account-title">' +
      '<div class="account-head"><div><p class="eyebrow">' + esc(t('profile.accountEyebrow')) + '</p><h2 id="account-title">' + esc(t('profile.accountLoggedInTitle')) + '</h2></div>' +
      '<span class="account-badge is-online">' + esc(t('profile.accountOnline')) + '</span></div>' +
      '<div class="account-user"><span class="account-avatar" aria-hidden="true">' + esc(displayName.charAt(0).toUpperCase() || '★') + '</span>' +
      '<div class="account-user-main"><strong>' + esc(displayName) + '</strong><span>@' + esc(account.username || '') + '</span></div>' +
      '<button type="button" class="button button--small button--outline" data-action="account-logout"' + (ui.accountBusy ? ' disabled' : '') + '>' + esc(t('profile.logout')) + '</button></div>' +
      (ui.accountError ? '<p class="account-message account-message--error" role="alert">' + esc(ui.accountError) + '</p>' : '') +
      '<button type="button" class="text-link account-delete" data-action="account-delete"' + (ui.accountBusy ? ' disabled' : '') + '>' + esc(t('account.delete')) + '</button>' +
      '</section>';
  }

  const mode = ui.accountMode === 'register' ? 'register' : 'login';
  const error = ui.accountError
    ? '<p class="account-message account-message--error" role="alert">' + esc(ui.accountError) + '</p>'
    : '';
  const usernamePlaceholder = mode === 'register' ? ' placeholder="' + esc(t('profile.usernameHint')) + '"' : '';
  const passwordPlaceholder = mode === 'register' ? ' placeholder="' + esc(t('profile.passwordHint')) + '"' : '';

  return '<section class="account-card" aria-labelledby="account-title">' +
    '<div class="account-head"><div><p class="eyebrow">' + esc(t('profile.accountEyebrow')) + '</p><h2 id="account-title">' + esc(t(signupContext ? 'signup.accountTitle' : 'profile.accountTitle')) + '</h2>' +
    (signupContext || loginContext ? '' : '<p>' + esc(t('profile.accountLead')) + '</p>') + '</div>' +
    '<span class="account-chip">' + esc(t('profile.accountChip')) + '</span></div>' +
    '<div class="account-tabs" role="group" aria-label="' + esc(t('profile.accountTitle')) + '">' +
    '<button type="button" class="account-tab' + (mode === 'login' ? ' is-active' : '') + '" data-action="account-mode" data-mode="login" aria-pressed="' + (mode === 'login') + '">' + esc(t('profile.login')) + '</button>' +
    '<button type="button" class="account-tab' + (mode === 'register' ? ' is-active' : '') + '" data-action="account-mode" data-mode="register" aria-pressed="' + (mode === 'register') + '">' + esc(t('profile.register')) + '</button>' +
    '</div>' +
    '<form class="account-form" data-account-form>' +
    '<div class="account-field"><label for="account-username">' + esc(t('profile.username')) + '</label><input id="account-username" name="username" type="text" maxlength="20" minlength="3" pattern="[A-Za-z0-9_]{3,20}" autocomplete="username" required' + usernamePlaceholder + ' /></div>' +
    '<div class="account-field"><label for="account-password">' + esc(t('profile.password')) + '</label><input id="account-password" name="password" type="password" maxlength="72" minlength="10" autocomplete="' + (mode === 'register' ? 'new-password' : 'current-password') + '" required' + passwordPlaceholder + ' /></div>' +
    '<button type="submit" class="button button--primary" data-account-submit' + (ui.accountBusy ? ' disabled' : '') + '>' + esc(ui.accountBusy ? t('profile.accountBusy') : (mode === 'register' ? t('profile.registerButton') : t('profile.loginButton'))) + '</button>' +
    '</form>' +
    error +
    '<p class="small-note account-note">' + esc(t('account.privacy')) + '</p>' +
    '</section>';
}

function renderSignup(route) {
  const theme = route.sub;
  if (!THEMES.includes(theme)) return renderNotFound();
  const place = DATA.locations.find(item => (item.days || [item.day]).includes(theme));
  const placeName = place && place.activityNames && place.activityNames[theme]
    ? place.activityNames[theme]
    : (place ? place.name : { no: 'Hamar', en: 'Hamar' });
  const joined = enrollments.includes(theme);
  const intro = '<div class="signup-intro">' + workshopArt(theme) +
    '<div><h2>' + esc(L(DATA.workshops[theme].title)) + '</h2>' +
    '<div class="meta-row"><span class="meta-chip">' + esc(workshopMeta(theme)) + '</span>' +
    '<span class="meta-chip">' + DATA.workshops[theme].time + '</span></div>' +
    '<p>⌖ ' + esc(L(placeName)) + '</p><p>' + esc(L(DATA.days[theme].summary)) + '</p>' +
    '<p class="workshop-partner"><strong>' + esc(t('workshop.partnerLabel')) + ':</strong> ' + esc(L(DATA.workshops[theme].partner)) + '</p></div></div>';
  const steps = '<ol class="signup-steps" aria-label="' + esc(t('signup.stepsTitle')) + '">' +
    [1, 2, 3].map(number => '<li><span class="signup-step-number">' + number + '</span>' +
      '<div><strong>' + esc(t('signup.step' + number + 'Title')) + '</strong>' +
      '<p>' + esc(t('signup.step' + number + 'Text')) + '</p></div></li>').join('') +
    '</ol>';
  let form = '';
  if (joined) {
    form = '<div class="signup-success" role="status"><h3>✓ ' + esc(t('signup.joined')) + '</h3><p>' + esc(t('signup.success')) + '</p></div>' +
      '<div class="day-links"><a class="button button--primary" href="#/profile">' + esc(t('nav.profile')) + ' →</a>' +
      '<button type="button" class="button button--small button--outline" data-action="signup" data-enroll="' + theme + '" data-day="' + theme + '" data-remove="true"' + (ui.signupBusy ? ' disabled' : '') + '>' + esc(t(ui.signupBusy ? 'signup.busy' : 'signup.cancel')) + '</button></div>';
  } else {
    form = '<form data-signup-form data-day="' + theme + '" class="signup-form">' +
      '<p><strong>' + esc(t('signup.nickname')) + ':</strong> ' + esc(progress.nickname || t('onboard.guest')) + '</p>' +
      '<label class="signup-confirm"><input type="checkbox" name="confirm" required /> <span>' + esc(t('signup.confirm')) + '</span></label>' +
      '<p class="small-note">' + esc(t('signup.note')) + '</p>' +
      '<button class="button button--primary" type="submit"' + (ui.signupBusy ? ' disabled' : '') + '>' + esc(t(ui.signupBusy ? 'signup.busy' : 'signup.send')) + ' →</button></form>';
  }
  return '<div class="page container signup-page">' +
    pageHead(t('nav.activities'), t('signup.pageTitle')) +
    '<section class="registration-card">' + intro + steps + form +
    '<p class="registration-back"><a class="text-link" href="#/activities?day=' + theme + '">' + esc(t('explore.viewActivity')) + ' →</a></p></section></div>';
}

function organizerTable(rows, history) {
  if (!rows.length) return '<p>' + esc(t('organizer.empty')) + '</p>';
  const mailStates = {
    not_configured: { no: 'Ikke satt opp', en: 'Not configured' },
    accepted: { no: 'Accepted – PHP mail() rapporterte OK', en: 'Accepted – PHP mail() reported OK' },
    failed: { no: 'Sending feilet', en: 'Sending failed' }
  };
  return '<div class="organizer-table"><table><caption class="sr-only">' + esc(t('organizer.columns')) + '</caption><thead><tr>' +
    '<th>' + esc(L({ no: 'Tid', en: 'Time' })) + '</th><th>' + esc(t('signup.nickname')) + '</th><th>' + esc(t('nav.activities')) + '</th>' +
    (history ? '<th>' + esc(L({ no: 'Handling', en: 'Action' })) + '</th><th>E-post</th>' : '') + '</tr></thead><tbody>' +
    rows.map(row => '<tr><td>' + esc(new Date(row.created_at).toLocaleString(lang === 'no' ? 'nb-NO' : 'en-GB')) + '</td>' +
      '<td>' + esc(row.username) + '</td><td>' + esc(L(DATA.workshops[row.theme]?.title || row.theme)) + '</td>' +
      (history ? '<td>' + esc(t(row.action === 'enroll' ? 'signup.joined' : 'signup.cancel')) + '</td><td>' + esc(L(mailStates[row.mail_state] || row.mail_state)) + '</td>' : '') + '</tr>').join('') +
    '</tbody></table></div>';
}

function renderOrganizer() {
  const state = ui.organizer;
  const error = ui.organizerError ? '<p class="account-message account-message--error" role="alert">' + esc(ui.organizerError) + '</p>' : '';
  let content = '';
  if (state && state.authenticated) {
    content = '<div class="day-links"><button class="button button--outline" data-action="organizer-refresh"' + (ui.organizerBusy ? ' disabled' : '') + '>' + esc(t('organizer.refresh')) + '</button>' +
      '<button class="button button--outline" data-action="organizer-logout">' + esc(t('organizer.logout')) + '</button></div>' +
      (!state.mailConfigured ? '<p class="small-note">' + esc(t('organizer.configuration')) + '</p>' : '') +
      '<h2>' + esc(L({ no: 'Aktive påmeldinger', en: 'Active sign-ups' })) + '</h2>' + organizerTable(state.registrations, false) +
      '<h2>' + esc(L({ no: 'Siste hendelser', en: 'Recent events' })) + '</h2>' + organizerTable(state.events, true) +
      '<p class="small-note">' + esc(t('organizer.mailHint')) + '</p>';
  } else {
    content = (state && !state.configured ? '<p>' + esc(t('organizer.disabled')) + '</p>' : '') +
      (!PHP_MODE ? '<p>' + esc(t('profile.accountPhpNote')) + '</p>' : '') +
      '<form data-organizer-form class="organizer-form"><label for="organizer-password">' + esc(t('organizer.password')) + '</label>' +
      '<input id="organizer-password" name="password" type="password" autocomplete="current-password" required maxlength="200" />' +
      '<button type="submit" class="button button--primary"' + (ui.organizerBusy || !PHP_MODE || (state && !state.configured) ? ' disabled' : '') + '>' + esc(t(ui.organizerBusy ? 'signup.busy' : 'organizer.login')) + '</button></form>';
  }
  return '<div class="page container"><div class="registration-card">' + pageHead(t('organizer.link'), t('organizer.title')) + error + content + '</div></div>';
}

function renderProfile() {
  const level = levelInfo(progress.xp);
  const name = progress.nickname || t('common.guest');
  const quizCount = completedQuizCount();
  const choices = chosenActivityNames();
  const stats = [
    { label: t('profile.quizzesTaken'), value: quizCount + ' / ' + THEMES.length },
    { label: t('profile.puzzlesSolved'), value: progress.solvedPuzzles.length + ' / 5' },
    { label: t('profile.questsCompleted'), value: progress.completedQuests.length + ' / 7' },
    { label: t('profile.xpTotal'), value: progress.xp },
    { label: t('profile.themesExplored'), value: t('profile.themesValue', { done: themesDone() }) },
  ];

  const statsHtml = stats
    .map(stat => '<div class="stat-card" aria-label="' + esc(t('profile.statAria', { label: stat.label, value: stat.value })) + '"><strong>' + esc(stat.value) + '</strong><span>' + esc(stat.label) + '</span></div>')
    .join('');

  const achievements = DATA.achievements
    .map(achievement => {
      const unlocked = progress.achievements.includes(achievement.id);
      return '<article class="achievement-card' + (unlocked ? ' is-unlocked' : ' is-locked') + '" aria-label="' +
        esc(t(unlocked ? 'profile.achievementUnlockedAria' : 'profile.achievementLockedAria', { title: L(achievement.title) })) + '">' +
        '<span class="achievement-icon" aria-hidden="true">' + achievementIcon(achievement.icon) + '</span>' +
        '<h3>' + esc(L(achievement.title)) + '</h3>' +
        '<p>' + esc(L(unlocked ? achievement.description : achievement.requirement)) + '</p>' +
        '<span class="achievement-state">' + (unlocked ? '✓ ' + esc(t('profile.unlocked')) : '▣ ' + esc(t('profile.locked'))) + '</span></article>';
    })
    .join('');

  const themes = THEMES.map(key => {
    const day = DATA.days[key];
    const record = progress.quizzes[key];
    const explored = progress.exploredThemes.includes(key);
    return '<li class="profile-theme theme-' + key + '"><span class="theme-icon" aria-hidden="true">' + themeIcon(key).replace(/<[^>]+>/g, '') + '</span>' +
      '<span class="profile-theme-name"><strong>' + esc(L(day.title)) + '</strong><span>' + esc(L(day.day)) + '</span></span>' +
      '<span class="profile-theme-meta">' + (explored ? '✓ ' + esc(t('profile.explored')) : esc(t('profile.notStarted'))) + ' · ' + esc(record.completed ? t('profile.quizScore', { best: record.best }) : t('quiz.notTaken')) + '</span></li>';
  }).join('');

  const recentQuests = progress.completedQuests
    .slice(-3)
    .reverse()
    .map(id => {
      const quest = DATA.quests.find(item => { return item.id === id; });
      return quest ? '<li><span>✓ ' + esc(L(quest.title)) + '</span><strong>+' + quest.reward + ' XP</strong></li>' : '';
    })
    .join('');

  return '<div class="page container profile-page">' +
    pageHead(t('profile.pageEyebrow'), t('profile.pageTitle')) +
    '<section class="profile-hero">' +
    '<div class="profile-avatar" aria-label="' + esc(t('profile.avatarAria')) + '">★</div>' +
    '<div class="profile-main">' +
    '<p class="eyebrow">' + esc(progress.onboarded ? t('profile.heroEyebrow') : t('profile.guestBadge')) + '</p>' +
    '<div class="profile-name-row"><h2>' + esc(name) + '</h2>' +
    (!ui.profileEditing ? '<button type="button" class="button button--small button--outline" data-action="profile-edit-name" data-edit-name>' + esc(t('profile.editName')) + '</button>' : '') +
    '</div>' +
    (ui.profileEditing
      ? '<form class="name-form" data-name-form><label for="nickname">' + esc(t('profile.nameLabel')) + '</label>' +
        '<div class="name-form-row"><input id="nickname" name="nickname" type="text" maxlength="24" value="' + esc(progress.nickname) + '" placeholder="' + esc(t('profile.namePlaceholder')) + '" />' +
        '<button type="submit" class="button button--primary">' + esc(t('profile.saveName')) + '</button>' +
        '<button type="button" class="button button--ghost" data-action="profile-cancel">' + esc(t('profile.cancelName')) + '</button></div></form>'
      : '') +
    '<p class="small-note">' + esc(t('profile.guestNote')) + '</p>' +
    '<div class="level-line"><span class="level-badge">Lv ' + level.level + '</span><span>' + esc(t('profile.levelPill', { level: level.level, title: level.title })) + '</span></div>' +
    xpBar(level.percent, t('profile.xpProgress', { xp: level.xpIntoLevel, next: 100 })) +
    '<p class="xp-next">' + esc(level.toNext > 0 ? t('profile.toNextLevel', { xp: level.toNext, level: level.nextLevel }) : t('profile.maxLevel')) + '</p>' +
    '</div></section>' +

    '<section class="profile-section profile-preferences">' +
    '<div class="section-head"><div><p class="eyebrow">' + esc(t('profile.onboarding')) + '</p><h2>' + esc(t('profile.onboarding')) + '</h2></div>' +
    '<button type="button" class="button button--small button--outline" data-action="onboarding-open">' + esc(t('profile.changeChoices')) + '</button></div>' +
    '<div class="preference-grid">' +
    '<div class="preference-card"><span class="mini-label">' + esc(t('profile.age')) + '</span><strong>' + esc(progress.ageGroup === 'junior' ? t('profile.ageJunior') : progress.ageGroup === 'teen' ? t('profile.ageTeen') : '—') + '</strong></div>' +
    '<div class="preference-card"><span class="mini-label">' + esc(t('profile.learningMode')) + '</span><strong>' + esc(progress.accessMode === 'event' ? t('access.modeEvent') : progress.accessMode === 'class' ? t('access.modeClass') : progress.accessMode === 'self' ? t('access.modeSelf') : '—') + '</strong></div>' +
    '<div class="preference-card preference-card--wide"><span class="mini-label">' + esc(t('profile.choices')) + '</span><strong>' + esc(choices.length ? choices.join(' · ') : t('profile.noChoices')) + '</strong></div>' +
    '</div></section>' +

    '<section class="profile-section signup-summary"><h2>' + esc(t('signup.title')) + '</h2><p>' + esc(t('signup.note')) + '</p>' +
      (enrollments.length ? '<ul>' + enrollments.map(theme => '<li><a href="#/activities?day=' + theme + '">' + esc(L(DATA.workshops[theme].title)) + '</a>' + renderSignupButton(theme) + '</li>').join('') + '</ul>' : '<p>' + esc(t('signup.empty')) + '</p><a class="text-link" href="#/activities">' + esc(t('nav.activities')) + ' →</a>') + '</section>' +

    '<section class="profile-section"><div class="section-head"><div><p class="eyebrow">' + esc(t('profile.statistics')) + '</p><h2>' + esc(t('profile.statistics')) + '</h2></div></div><div class="stats-grid">' + statsHtml + '</div></section>' +

    '<section class="profile-section"><div class="section-head"><div><p class="eyebrow">' + esc(t('profile.achievements')) + '</p><h2>' + esc(t('profile.achievements')) + '</h2><p class="section-lead">' + esc(t('profile.achievementsCount', { unlocked: progress.achievements.length, total: DATA.achievements.length })) + '</p></div></div>' +
    '<div class="achievement-grid">' + achievements + '</div><p class="small-note">' + esc(t('profile.achievementsHint')) + '</p></section>' +

    '<section class="profile-section"><div class="section-head"><div><p class="eyebrow">' + esc(t('profile.themesTitle')) + '</p><h2>' + esc(t('profile.themesTitle')) + '</h2></div><a class="text-link" href="#/quests">' + esc(t('profile.viewQuests')) + ' →</a></div>' +
    '<ul class="profile-themes">' + themes + '</ul></section>' +

    '<section class="profile-section"><div class="section-head"><div><p class="eyebrow">' + esc(t('profile.recentTitle')) + '</p><h2>' + esc(t('profile.recentTitle')) + '</h2></div></div>' +
    (recentQuests ? '<ul class="reward-list">' + recentQuests + '</ul>' : '<p class="small-note">' + esc(t('profile.noRecent')) + '</p>') + '</section>' +

    '<section class="profile-reset"><div><p class="eyebrow">' + esc(t('profile.reset')) + '</p><h2>' + esc(t('profile.resetTitle')) + '</h2><p>' + esc(t('profile.resetBody')) + '</p></div>' +
    '<button type="button" class="button button--danger" data-action="profile-reset">' + esc(t('profile.reset')) + '</button></section>' +
    '</div>';
}

// 404

function renderNotFound() {
  return '<div class="page container notfound-page">' +
    pageHead(t('notFound.eyebrow'), t('notFound.title'), t('notFound.lead')) +
    '<div class="notfound-actions"><a class="button button--primary" href="#/">' + esc(t('notFound.home')) + ' →</a>' +
    '<a class="button button--outline" href="#/explore">' + esc(t('notFound.explore')) + '</a></div>' +
    '</div>';
}

// router

function renderPage(route) {
  switch (route.name) {
    case 'home': return renderHome();
    case 'explore': return renderExplore(route);
    case 'activities': return renderActivities();
    case 'quiz': return renderQuiz(route);
    case 'puzzle-lab': return renderPuzzleLab(route);
    case 'ai-guide': return renderAIGuide();
    case 'quests': return renderQuests();
    case 'login': return renderLogin();
    case 'profile': return renderProfile();
    case 'signup': return renderSignup(route);
    case 'organizer': return renderOrganizer();
    default:
      return renderNotFound();
  }
}
