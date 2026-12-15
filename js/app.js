// HamarTech Digital Playground — simple JavaScript.
// Data is in js/data.js, guide answers in js/guide.js, HTML templates in js/pages.js.

const LANG_KEY = 'hamartech.language';
const PROGRESS_KEY = 'hamartech.simple.progress.v1';
const API_URL = 'php/api.php';
const ENROLL_KEY = 'hamartech.signups.v1';
const PHP_MODE = typeof window.HAMARTECH_PHP !== 'undefined' && window.HAMARTECH_PHP === true;
const THEMES = ['web', 'ai', 'gaming', 'vr', 'design'];
const QUIZ_TRACKS = ['web', 'ai', 'gaming', 'vr', 'design', 'mixed'];

let account = null;
let serverSaveTimer = null;
let serverSaveBusy = false;
let serverSaveQueued = false;
let serverSaveErrorShown = false;
let currentSave = Promise.resolve();
let csrfToken = '';
let enrollments = [];

// helpers

function esc(value) {
  return String(value === null || value === undefined ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function L(value) {
  if (value === null || value === undefined) return '';
  if (typeof value === 'string') return value;
  return value[lang] || value.no || value.en || '';
}

function t(key, vars) {
  const dictionary = DATA.i18n[lang] || DATA.i18n.no;
  let text = dictionary[key];
  if (text === undefined) text = DATA.i18n.no[key];
  if (text === undefined) text = key;
  if (vars) {
    Object.keys(vars).forEach(name => {
      text = text.split('{' + name + '}').join(String(vars[name]));
    });
  }
  return text;
}

function href(to) {
  if (!to) return '#/';
  if (to.charAt(0) === '#') return to;
  return '#' + (to.charAt(0) === '/' ? to : '/' + to);
}

function byId(id) {
  return document.getElementById(id);
}

function uniqueStrings(value) {
  if (!Array.isArray(value)) return [];
  return value.filter((item, index) => typeof item === 'string' && value.indexOf(item) === index);
}

function themesDone() {
  return THEMES.filter(theme => progress.exploredThemes.includes(theme)).length;
}

function loadLocalEnrollments() {
  try {
    const raw = JSON.parse(localStorage.getItem(ENROLL_KEY) || '[]');
    return uniqueStrings(raw).filter(theme => THEMES.includes(theme));
  } catch (error) {
    return [];
  }
}

function saveLocalEnrollments() {
  try {
    localStorage.setItem(ENROLL_KEY, JSON.stringify(enrollments));
  } catch (error) {
    // A blocked storage still lets the visitor use the site this session.
  }
}

// server

async function api(action, data) {
  const options = { credentials: 'same-origin', cache: 'no-store' };
  if (data) {
    if (!csrfToken) await api('me');
    options.method = 'POST';
    options.headers = { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken };
    options.body = JSON.stringify(data);
  }
  const response = await fetch(API_URL + '?action=' + encodeURIComponent(action), options);
  let result;
  try {
    result = await response.json();
  } catch (error) {
    throw new Error('api is not available');
  }
  if (typeof result.csrfToken === 'string') csrfToken = result.csrfToken;
  // POST errors come back as { error: '...' }, so let the caller show them
  if (!response.ok && !(result && result.error)) throw new Error('api error');
  return result;
}


// language

let lang = 'no';
try {
  const savedLang = localStorage.getItem(LANG_KEY);
  if (savedLang === 'en' || savedLang === 'no') lang = savedLang;
} catch (error) {
  // localStorage can be blocked. The site still works without saving.
}

// progress

function emptyQuizzes() {
  const quizzes = {};
  QUIZ_TRACKS.forEach(track => {
    quizzes[track] = { completed: false, best: 0, attempts: 0 };
  });
  return quizzes;
}

function createProgress() {
  return {
    version: 1,
    nickname: '',
    onboarded: false,
    ageGroup: '',
    focusTheme: '',
    chosenActivities: [],
    accessMode: '',
    classCode: '',
    xp: 0,
    quizzes: emptyQuizzes(),
    openedLocations: [],
    exploredThemes: [],
    attemptedPuzzles: [],
    solvedPuzzles: [],
    hintedPuzzles: [],
    aiQuestions: 0,
    completedQuests: [],
    achievements: [],
    createdAt: new Date().toISOString(),
  };
}

function cleanProgress(raw) {
  const clean = createProgress();
  if (!raw || typeof raw !== 'object') return clean;

  clean.nickname = typeof raw.nickname === 'string' ? raw.nickname.slice(0, 24) : '';
  clean.xp = Number.isFinite(Number(raw.xp)) ? Math.max(0, Math.floor(Number(raw.xp))) : 0;
  clean.createdAt = typeof raw.createdAt === 'string' ? raw.createdAt : clean.createdAt;

  clean.ageGroup = raw.ageGroup === 'junior' || raw.ageGroup === 'teen' ? raw.ageGroup : '';
  clean.chosenActivities = uniqueStrings(raw.chosenActivities).filter(id => THEMES.includes(id));
  clean.focusTheme = THEMES.includes(raw.focusTheme) ? raw.focusTheme : (clean.chosenActivities[0] || '');
  clean.accessMode = ['class', 'event', 'self'].includes(raw.accessMode) ? raw.accessMode : '';
  clean.classCode = typeof raw.classCode === 'string' ? raw.classCode.trim().toUpperCase().slice(0, 24) : '';
  clean.onboarded = Boolean(raw.onboarded && clean.ageGroup && clean.nickname);

  if (raw.quizzes && typeof raw.quizzes === 'object') {
    QUIZ_TRACKS.forEach(track => {
      const record = raw.quizzes[track];
      if (!record || typeof record !== 'object') return;
      clean.quizzes[track].completed = Boolean(record.completed);
      clean.quizzes[track].best = Math.min(5, Math.max(0, Math.floor(Number(record.best) || 0)));
      clean.quizzes[track].attempts = Math.max(0, Math.floor(Number(record.attempts) || 0));
    });
  }

  const locationIds = DATA.locations.map(location => location.id);
  const questIds = DATA.quests.map(quest => quest.id);
  const achievementIds = DATA.achievements.map(achievement => achievement.id);

  clean.openedLocations = uniqueStrings(raw.openedLocations).filter(id => locationIds.includes(id));
  clean.exploredThemes = uniqueStrings(raw.exploredThemes).filter(id => THEMES.includes(id));
  clean.attemptedPuzzles = uniqueStrings(raw.attemptedPuzzles).filter(id => THEMES.includes(id));
  clean.solvedPuzzles = uniqueStrings(raw.solvedPuzzles).filter(id => THEMES.includes(id));
  clean.hintedPuzzles = uniqueStrings(raw.hintedPuzzles).filter(id => THEMES.includes(id));
  clean.aiQuestions = Math.max(0, Math.floor(Number(raw.aiQuestions) || 0));
  clean.completedQuests = uniqueStrings(raw.completedQuests).filter(id => questIds.includes(id));
  clean.achievements = uniqueStrings(raw.achievements).filter(id => achievementIds.includes(id));

  return clean;
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return createProgress();
    return cleanProgress(JSON.parse(raw));
  } catch (error) {
    return createProgress();
  }
}

function saveProgressLocally() {
  // Account progress belongs in private server storage, not in the next guest's browser profile.
  if (account) return;
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (error) {
    // The game still works in memory if storage is full or blocked.
  }
}

function saveProgress() {
  saveProgressLocally();
  if (account) scheduleServerSave();
}

function scheduleServerSave() {
  if (!account) return;
  if (serverSaveTimer) clearTimeout(serverSaveTimer);
  serverSaveTimer = setTimeout(() => {
    serverSaveTimer = null;
    saveProgressToServer();
  }, 700);
}

function saveProgressToServer() {
  if (!PHP_MODE || !account) return;
  if (serverSaveBusy) {
    serverSaveQueued = true;
    return currentSave;
  }
  serverSaveBusy = true;
  currentSave = api('save', { progress })
    .then(result => {
      if (!result || !result.ok) throw new Error('save failed');
      serverSaveErrorShown = false;
    })
    .catch(() => {
      if (!serverSaveErrorShown) {
        serverSaveErrorShown = true;
        toast(t('profile.accountSyncError'), 'warning');
      }
    })
    .finally(() => {
      serverSaveBusy = false;
      if (serverSaveQueued) {
        serverSaveQueued = false;
        saveProgressToServer();
      }
    });
  return currentSave;
}

let progress = loadProgress();

// account

function accountErrorMessage(code) {
  switch (code) {
    case 'exists': return t('profile.accountExists');
    case 'wrong': return t('profile.accountWrong');
    case 'rate': return t('account.rate');
    case 'storage': return t('account.storage');
    case 'database': return t('account.storage');
    case 'username':
    case 'password': return t('profile.accountInvalid');
    case 'network':
    default:
      return t('profile.accountNetwork');
  }
}

function authNextPath() {
  const next = parseRoute().params.get('next') || '';
  if (next.charAt(0) !== '/' || next.charAt(1) === '/' || next.indexOf('\\') !== -1) return '';
  return next;
}

function applyAccount(user, serverProgress, seed) {
  account = user;
  // Never merge another person's XP when a school computer is shared.
  progress = serverProgress ? cleanProgress(serverProgress) : createProgress();
  if (!serverProgress && seed) {
    // A new account keeps the age and choices the visitor just made.
    ['nickname', 'ageGroup', 'focusTheme', 'chosenActivities', 'accessMode', 'classCode', 'onboarded'].forEach(key => {
      if (seed[key] !== undefined) progress[key] = seed[key];
    });
  }
  if (!progress.nickname) {
    progress.nickname = user.nickname || user.username || '';
  }
  saveProgressToServer();
}

function checkApiAndAccount() {
  if (!PHP_MODE) {
    return;
  }
  api('me')
    .then(result => {
      if (!result || !result.ok) {
        ui.accountError = accountErrorMessage(result ? result.error : 'network');
        if (parseRoute().name === 'profile') renderMain();
        return;
      }
      if (result.loggedIn && result.user) {
        enrollments = result.enrollments || [];
        applyAccount(result.user, result.progress);
        renderAll(false);
      }
    })
    .catch(() => { /* The visitor can continue as a guest. */ });
}

function loginAccount(username, password) {
  if (!PHP_MODE) {
    ui.accountError = t('profile.accountNetwork');
    renderMain();
    return;
  }
  if (ui.accountBusy) return;
  ui.accountBusy = true;
  ui.accountError = '';
  let destination = '';
  renderMain();

  api('login', { username, password })
    .then(result => {
      if (!result || !result.ok) {
        ui.accountError = accountErrorMessage(result ? result.error : 'network');
        return;
      }
      enrollments = result.enrollments || [];
      applyAccount(result.user, result.progress);
      ui.accountMode = 'login';
      destination = authNextPath() || '/profile';
      toast(t('profile.accountLoggedInToast', { name: result.user.nickname || result.user.username }), 'success');
    })
    .catch(() => {
      ui.accountError = accountErrorMessage('network');
    })
    .finally(() => {
      ui.accountBusy = false;
      if (destination) location.hash = destination;
      else renderMain();
    });
}

function registerAccount(username, password) {
  if (!PHP_MODE) {
    ui.accountError = t('profile.accountNetwork');
    renderMain();
    return;
  }
  if (ui.accountBusy) return;
  ui.accountBusy = true;
  ui.accountError = '';
  let destination = '';
  const seed = {
    nickname: progress.nickname,
    ageGroup: progress.ageGroup,
    focusTheme: progress.focusTheme,
    chosenActivities: progress.chosenActivities,
    accessMode: progress.accessMode,
    classCode: progress.classCode,
    onboarded: progress.onboarded,
  };
  renderMain();

  api('register', {
    username,
    password,
    nickname: seed.nickname,
    ageGroup: seed.ageGroup,
    activities: seed.chosenActivities,
  })
    .then(result => {
      if (!result || !result.ok) {
        ui.accountError = accountErrorMessage(result ? result.error : 'network');
        return;
      }
      enrollments = result.enrollments || [];
      applyAccount(result.user, result.progress, seed);
      ui.accountMode = 'login';
      destination = authNextPath() || '/profile';
      toast(t('profile.accountCreated'), 'success');
    })
    .catch(() => {
      ui.accountError = accountErrorMessage('network');
    })
    .finally(() => {
      ui.accountBusy = false;
      if (destination) location.hash = destination;
      else renderMain();
    });
}

function logoutAccount() {
  if (!PHP_MODE) {
    account = null;
    ui.accountMode = 'login';
    renderAll(false);
    return;
  }
  if (ui.accountBusy) return;
  ui.accountBusy = true;
  ui.accountError = '';
  renderMain();

  if (serverSaveTimer) clearTimeout(serverSaveTimer);
  serverSaveQueued = false;
  // Finish the last save before ending the session.
  currentSave.then(() => saveProgressToServer()).then(() => api('logout', {}))
    .then(result => {
      if (!result || !result.ok) throw new Error('logout failed');
      account = null;
      enrollments = [];
      progress = loadProgress();
      if (serverSaveTimer) {
        clearTimeout(serverSaveTimer);
        serverSaveTimer = null;
      }
      serverSaveQueued = false;
      ui.accountMode = 'login';
      toast(t('profile.accountLoggedOut'), 'success');
    })
    .catch(() => {
      ui.accountError = accountErrorMessage('network');
    })
    .finally(() => {
      ui.accountBusy = false;
      renderAll(false);
    });
}

// levels

function levelInfo(xp) {
  const safeXp = Math.max(0, xp);
  const level = Math.floor(safeXp / 100) + 1;
  const index = Math.min(level - 1, DATA.levelTitles.length - 1);
  const titleObject = DATA.levelTitles[index] ? DATA.levelTitles[index].title : DATA.levelTitles[0].title;
  const xpIntoLevel = safeXp - (level - 1) * 100;
  return {
    level,
    title: L(titleObject),
    xpIntoLevel,
    percent: Math.min(100, xpIntoLevel),
    toNext: Math.max(0, level * 100 - safeXp),
    nextLevel: level + 1,
  };
}

function completedQuizCount() {
  return QUIZ_TRACKS.filter(track => progress.quizzes[track].completed).length;
}

function hasLabAccess() {
  return Boolean(progress.onboarded && ['class', 'event', 'self'].includes(progress.accessMode));
}

function questXpEarned() {
  return DATA.quests.reduce((sum, quest) => !progress.completedQuests.includes(quest.id) ? sum : sum + quest.reward, 0);
}

// quests and badges

function isQuestDone(quest) {
  switch (quest.id) {
    case 'explore-map': return progress.openedLocations.length >= 1;
    case 'discover-program': return progress.exploredThemes.length >= 1;
    case 'web-quiz': return progress.quizzes.web.completed && progress.quizzes.web.best >= 3;
    case 'puzzle-challenge': return progress.solvedPuzzles.length >= 1;
    case 'ai-explorer': return progress.aiQuestions >= 1;
    case 'knowledge-explorer': return ['ai', 'gaming', 'vr', 'design'].some(theme => progress.quizzes[theme].completed);
    case 'puzzle-master': return progress.solvedPuzzles.length >= 2;
    default:
      return false;
  }
}

function isQuestActive(quest) {
  if (isQuestDone(quest)) return false;
  switch (quest.id) {
    case 'web-quiz': return progress.quizzes.web.attempts > 0;
    case 'puzzle-challenge': return progress.attemptedPuzzles.length > 0;
    case 'knowledge-explorer': return ['ai', 'gaming', 'vr', 'design'].some(theme => progress.quizzes[theme].attempts > 0);
    case 'puzzle-master': return progress.solvedPuzzles.length === 1;
    default:
      return false;
  }
}

function isAchievementUnlocked(achievement) {
  switch (achievement.id) {
    case 'first-steps': return progress.completedQuests.length >= 1;
    case 'quiz-whiz': return QUIZ_TRACKS.some(track => progress.quizzes[track].best >= 4);
    case 'puzzle-master': return progress.solvedPuzzles.length >= 1;
    case 'code-starter': return progress.quizzes.web.completed || progress.solvedPuzzles.includes('web');
    case 'ai-explorer': return progress.quizzes.ai.completed || progress.solvedPuzzles.includes('ai');
    case 'game-thinker': return progress.quizzes.gaming.completed || progress.solvedPuzzles.includes('gaming');
    case 'vr-explorer': return progress.quizzes.vr.completed || progress.solvedPuzzles.includes('vr');
    case 'quest-hero': return progress.completedQuests.length >= 5;
    default:
      return false;
  }
}

let syncing = false;

function syncProgress() {
  const result = { newQuests: [], newAchievements: [] };
  if (syncing) return result;
  syncing = true;
  let changed = false;

  DATA.quests.forEach(quest => {
    if (!progress.completedQuests.includes(quest.id) && isQuestDone(quest)) {
      progress.completedQuests.push(quest.id);
      progress.xp += quest.reward;
      result.newQuests.push(quest);
      changed = true;
    }
  });

  DATA.achievements.forEach(achievement => {
    if (!progress.achievements.includes(achievement.id) && isAchievementUnlocked(achievement)) {
      progress.achievements.push(achievement.id);
      result.newAchievements.push(achievement);
      changed = true;
    }
  });

  if (changed) saveProgress();
  syncing = false;
  return result;
}

// screen state

const ui = {
  menuOpen: false,
  mapZoom: 1,
  mapMode: 'live',
  mapAllowed: false,
  mapError: false,
  onboarding: false,
  accessError: '',
  accessKeyEntry: false,
  challengeAnswers: {},
  signupBusy: false,
  organizer: null,
  organizerBusy: false,
  organizerError: '',
  openDays: [],
  programOpen: false,
  quiz: null,
  puzzle: null,
  chat: null,
  chatBusy: false,
  profileEditing: false,
  accountMode: 'login',
  accountError: '',
  accountBusy: false,
};

let lastRouteKey = '';

// quiz helpers

function questionsFor(track) {
  if (track !== 'mixed') {
    return DATA.quizQuestions.filter(question => question.theme === track);
  }
  return THEMES.map(theme => {
    const pool = DATA.quizQuestions.filter(question => question.theme === theme);
    return pool[Math.floor(Math.random() * pool.length)];
  });
}

function startQuiz(track) {
  const questions = questionsFor(track);
  ui.quiz = {
    track,
    questions,
    index: 0,
    answers: new Array(questions.length).fill(null),
    replay: progress.quizzes[track].completed,
    finished: false,
    result: null,
  };
}

function finishQuiz() {
  const quiz = ui.quiz;
  if (!quiz || quiz.finished) return;

  const record = progress.quizzes[quiz.track];
  let correct = 0;
  quiz.questions.forEach((question, index) => {
    if (quiz.answers[index] === question.correct) correct += 1;
  });

  const firstTime = !record.completed;
  const earned = firstTime ? correct * 10 : 0;
  const oldBest = record.best;

  record.completed = true;
  record.attempts += 1;
  record.best = Math.max(record.best, correct);
  progress.xp += earned;
  saveProgress();

  const rewards = syncProgress();
  celebrate(rewards.newQuests, rewards.newAchievements);

  quiz.finished = true;
  quiz.result = {
    correct,
    earned,
    firstTime,
    best: record.best,
    newBest: correct > oldBest,
    newQuests: rewards.newQuests,
    newAchievements: rewards.newAchievements,
  };
  saveProgress();
}

// puzzle helpers

function makePuzzleState(theme, replay) {
  const puzzle = DATA.puzzles[theme];
  const state = {
    theme,
    kind: puzzle.kind,
    feedback: null,
    replay: Boolean(replay),
    hinted: progress.hintedPuzzles.includes(theme),
  };

  if (puzzle.kind === 'sequence') {
    state.slots = new Array(puzzle.items.length).fill(null);
    for (let index = 0; index < puzzle.fixedCount; index += 1) {
      state.slots[index] = puzzle.correctOrder[index];
    }
  }
  if (puzzle.kind === 'choice') {
    state.selected = null;
  }
  if (puzzle.kind === 'placement') {
    state.grid = new Array(9).fill(null);
    state.selectedObject = null;
  }
  return state;
}

function markPuzzleAttempted(theme) {
  if (progress.attemptedPuzzles.includes(theme)) return;
  progress.attemptedPuzzles.push(theme);
  saveProgress();
  syncProgress();
}

function solvePuzzle() {
  const state = ui.puzzle;
  if (!state) return;
  const puzzle = DATA.puzzles[state.theme];
  const alreadySolved = progress.solvedPuzzles.includes(state.theme);
  let earned = 0;
  let rewards = { newQuests: [], newAchievements: [] };

  if (!alreadySolved) {
    progress.solvedPuzzles.push(state.theme);
    progress.xp += puzzle.reward;
    earned = puzzle.reward;
    saveProgress();
    rewards = syncProgress();
    celebrate(rewards.newQuests, rewards.newAchievements);
  } else {
    saveProgress();
  }

  state.feedback = {
    type: 'success',
    earned,
    already: alreadySolved,
  };
  state.replay = true;
  saveProgress();
}

function buyHint() {
  const state = ui.puzzle;
  if (!state) return;
  const theme = state.theme;
  if (progress.hintedPuzzles.includes(theme)) return;
  if (progress.solvedPuzzles.includes(theme)) return;
  if (progress.xp < 10) {
    toast(t('puzzles.hintNotEnough'), 'warning');
    return;
  }
  progress.xp -= 10;
  progress.hintedPuzzles.push(theme);
  saveProgress();
  state.hinted = true;
  markPuzzleAttempted(theme);
  toast(t('toast.hintBought'), 'success');
  renderMain('[data-feedback]');
}

// map/program

function markLocationOpened(id) {
  if (progress.openedLocations.includes(id)) return;
  progress.openedLocations.push(id);
  saveProgress();
  const rewards = syncProgress();
  celebrate(rewards.newQuests, rewards.newAchievements);
}

function markThemeExplored(theme) {
  if (progress.exploredThemes.includes(theme)) return;
  progress.exploredThemes.push(theme);
  saveProgress();
  const rewards = syncProgress();
  celebrate(rewards.newQuests, rewards.newAchievements);
}

// Real map: only contact the map provider after the visitor presses "Load".
// L() is our translation helper. Leaflet.noConflict() keeps that name intact.
let leafletPromise = null;
let liveMap = null;

function googleMapsUrl(place) {
  const query = encodeURIComponent(place.mapQuery);
  return 'https://www.google.com/maps/search/?api=1&query=' + query;
}

function loadLeaflet() {
  if (leafletPromise) return leafletPromise;
  leafletPromise = new Promise((resolve, reject) => {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css';
    const script = document.createElement('script');
    script.src = 'https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js';
    let library = null;
    let cssReady = false;
    const finish = () => {
      if (library && cssReady) {
        clearTimeout(timer);
        resolve(library);
      }
    };
    const timer = setTimeout(() => {
      leafletPromise = null;
      reject(new Error('map timeout'));
    }, 15000);
    css.onload = () => { cssReady = true; finish(); };
    script.onload = () => {
      library = window.L.noConflict();
      finish();
    };
    css.onerror = script.onerror = () => {
      clearTimeout(timer);
      leafletPromise = null;
      css.remove();
      script.remove();
      reject(new Error('map unavailable'));
    };
    document.head.append(css, script);
  });
  return leafletPromise;
}

function destroyLiveMap() {
  if (liveMap) liveMap.remove();
  liveMap = null;
}

function createMapTiles(maps) {
  // Kartverket explicitly provides this public WMTS service for embedded maps.
  // Check HTTP status BEFORE displaying an image: a 403 picture is not a map.
  const CheckedTiles = maps.TileLayer.extend({
    createTile(coords, done) {
      const tile = document.createElement('img');
      const controller = new AbortController();
      tile.alt = '';
      tile.mapRequest = controller;
      const timeout = setTimeout(() => controller.abort(), 12000);
      fetch(this.getTileUrl(coords), { signal: controller.signal, credentials: 'omit' })
        .then(response => {
          if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) {
            throw new Error('Map image unavailable');
          }
          return response.blob();
        })
        .then(image => {
          if (controller.signal.aborted) return;
          tile.mapImageUrl = URL.createObjectURL(image);
          tile.onload = () => { clearTimeout(timeout); done(null, tile); };
          tile.onerror = () => { clearTimeout(timeout); done(new Error('Invalid map image'), tile); };
          tile.src = tile.mapImageUrl;
        })
        .catch(error => {
          clearTimeout(timeout);
          if (tile.isConnected) done(error, tile);
        });
      return tile;
    }
  });
  const layer = new CheckedTiles('https://cache.kartverket.no/v1/wmts/1.0.0/topo/default/webmercator/{z}/{y}/{x}.png', {
    maxZoom: 18, maxNativeZoom: 18, noWrap: true,
    updateWhenIdle: true, updateWhenZooming: false, keepBuffer: 1,
    attribution: '&copy; <a href="https://www.kartverket.no/" target="_blank" rel="noopener noreferrer">Kartverket</a>'
  });
  layer.on('tileunload', event => {
    event.tile.mapRequest?.abort();
    if (event.tile.mapImageUrl) URL.revokeObjectURL(event.tile.mapImageUrl);
  });
  return layer;
}

function addMapPlaces(map, maps, selectedId) {
  const layer = maps.layerGroup().addTo(map);
  function draw() {
    layer.clearLayers();
    const remaining = DATA.locations.map((place, index) => ({
      place, index, point: map.latLngToContainerPoint([place.lat, place.lng])
    }));
    while (remaining.length) {
      const group = [remaining.shift()];
      // Nearby places become one clearly labelled group, not shifted fake pins.
      let added = true;
      while (added) {
        added = false;
        for (let i = remaining.length - 1; i >= 0; i--) {
          if (group.some(item => item.point.distanceTo(remaining[i].point) < 42)) {
            group.push(remaining.splice(i, 1)[0]);
            added = true;
          }
        }
      }
      const samePoint = group.length > 1 && group.every(item => item.place.lat === group[0].place.lat && item.place.lng === group[0].place.lng);
      if (samePoint) {
        // Several programme days use the same building: show their pins side by side.
        group.forEach((item, i) => {
          const place = item.place;
          const spot = map.containerPointToLatLng(item.point.add([(i - (group.length - 1) / 2) * 44, 0]));
          const icon = maps.divIcon({
            className: 'real-pin theme-' + ((place.days && place.days[0]) || place.day || 'web') + (place.id === selectedId ? ' is-selected' : ''),
            html: '<span>' + (item.index + 1) + '</span>',
            iconSize: [38, 44], iconAnchor: [19, 42]
          });
          maps.marker(spot, { icon, title: L(place.name), alt: L(place.name), keyboard: true })
            .addTo(layer)
            .bindTooltip(esc(L(place.name)), { direction: 'top', offset: [0, -35] })
            .on('click', () => { location.hash = '/explore?place=' + place.id; });
        });
      } else if (group.length > 1) {
        const positions = group.map(item => [item.place.lat, item.place.lng]);
        const bounds = maps.latLngBounds(positions);
        const title = t('map.cluster', { count: group.length });
        const icon = maps.divIcon({
          className: 'place-cluster', iconSize: [58, 44], iconAnchor: [29, 22],
          html: '<span>' + group.length + '</span><small>' + esc(t('map.places')) + '</small>'
        });
        maps.marker(bounds.getCenter(), { icon, title, alt: title, keyboard: true })
          .addTo(layer)
          .on('click', () => map.setView(bounds.getCenter(), Math.min(map.getZoom() + 2, 18), { animate: false }));
      } else {
        const { place, index } = group[0];
        const icon = maps.divIcon({
          className: 'real-pin theme-' + ((place.days && place.days[0]) || place.day || 'web') + (place.id === selectedId ? ' is-selected' : ''),
          html: '<span>' + (index + 1) + '</span>',
          iconSize: [38, 44], iconAnchor: [19, 42]
        });
        maps.marker([place.lat, place.lng], { icon, title: L(place.name), alt: L(place.name), keyboard: true })
          .addTo(layer)
          .bindTooltip(esc(L(place.name)), { direction: 'top', offset: [0, -35] })
          .on('click', () => { location.hash = '/explore?place=' + place.id; });
      }
    }
  }
  map.on('zoomend resize', draw);
  draw();
}

async function initLiveMap() {
  const host = byId('live-map');
  if (!host || !ui.mapAllowed || ui.mapError) return;
  try {
    const maps = await loadLeaflet();
    if (!host.isConnected || byId('live-map') !== host) return;
    const selectedId = parseRoute().params.get('place');
    const selected = DATA.locations.find(place => place.id === selectedId);
    const map = maps.map(host, {
      scrollWheelZoom: false, attributionControl: true, minZoom: 10,
      maxZoom: 18, maxBounds: [[60.70, 10.90], [60.90, 11.25]], maxBoundsViscosity: 1,
      fadeAnimation: false, zoomAnimation: false
    });
    liveMap = map;
    const fail = () => {
      if (!host.isConnected || ui.mapError) return;
      ui.mapError = true;
      renderMain();
    };
    const tiles = createMapTiles(maps);
    // Fail visibly on ANY failed tile, including after a successful initial view.
    tiles.once('tileerror', fail);
    tiles.on('load', () => {
      if (!host.isConnected) return;
      host.parentElement.querySelector('[data-map-loading]')?.remove();
    });
    tiles.addTo(map);
    if (selected) map.setView([selected.lat, selected.lng], 16);
    else map.fitBounds(DATA.locations.map(place => [place.lat, place.lng]), { padding: [48, 48], maxZoom: 14 });
    addMapPlaces(map, maps, selectedId);
    map.invalidateSize();
  } catch (error) {
    if (!host.isConnected) return;
    ui.mapError = true;
    renderMain();
  }
}

async function changeEnrollment(theme, remove) {
  if (!THEMES.includes(theme) || ui.signupBusy) return;
  ui.signupBusy = true;
  if (account && PHP_MODE) {
    try {
      const result = await api(remove ? 'unenroll' : 'enroll', { theme });
      if (!result.ok) throw new Error('signup failed');
      enrollments = result.enrollments || [];
      toast(t(remove ? 'signup.removed' : 'signup.saved'), 'success');
    } catch (error) {
      toast(t('signup.error'), 'warning');
    } finally {
      ui.signupBusy = false;
      renderMain('[data-enroll="' + theme + '"]');
    }
    return;
  }
  enrollments = remove
    ? enrollments.filter(item => item !== theme)
    : uniqueStrings(enrollments.concat(theme)).filter(item => THEMES.includes(item));
  saveLocalEnrollments();
  ui.signupBusy = false;
  toast(t(remove ? 'signup.removed' : 'signup.saved'), 'success');
  if (parseRoute().name === 'signup') renderAll(false);
  else renderMain('[data-enroll="' + theme + '"]');
}

async function loadOrganizer() {
  if (ui.organizerBusy) return;
  if (!PHP_MODE) {
    ui.organizerError = t('profile.accountPhpNote');
    return;
  }
  ui.organizerBusy = true;
  ui.organizerError = '';
  try {
    const result = await api('organizer-status');
    if (!result.ok) throw new Error('organizer unavailable');
    ui.organizer = result;
  } catch (error) {
    ui.organizerError = t('organizer.error');
  } finally {
    ui.organizerBusy = false;
    if (parseRoute().name === 'organizer') renderMain();
  }
}

async function loginOrganizer(password) {
  if (ui.organizerBusy || !PHP_MODE) return;
  ui.organizerBusy = true;
  ui.organizerError = '';
  renderMain();
  try {
    const result = await api('organizer-login', { password });
    if (!result.ok) {
      ui.organizerError = t(result.error === 'not_configured' ? 'organizer.disabled' : (result.error === 'rate' ? 'account.rate' : 'organizer.error'));
    }
  } catch (error) {
    ui.organizerError = t('organizer.error');
  } finally {
    ui.organizerBusy = false;
  }
  if (ui.organizerError) renderMain();
  else await loadOrganizer();
}

async function logoutOrganizer() {
  if (ui.organizerBusy) return;
  ui.organizerBusy = true;
  try {
    const result = await api('organizer-logout', {});
    if (!result.ok) throw new Error('logout failed');
    ui.organizer = null;
  } catch (error) {
    ui.organizerError = t('organizer.error');
  } finally {
    ui.organizerBusy = false;
    renderMain();
  }
}

async function deleteAccount() {
  if (ui.accountBusy || !account) return;
  ui.accountBusy = true;
  try {
    const result = await api('delete-account', {});
    if (!result.ok) throw new Error('delete failed');
    if (serverSaveTimer) clearTimeout(serverSaveTimer);
    serverSaveQueued = false;
    account = null;
    enrollments = [];
    progress = loadProgress();
    toast(t('account.deleted'), 'success');
  } catch (error) {
    toast(t('profile.accountNetwork'), 'warning');
  } finally {
    ui.accountBusy = false;
    renderAll(false);
  }
}

// routing

function parseRoute() {
  let raw = location.hash.replace(/^#/, '');
  if (!raw) raw = '/';
  if (raw.charAt(0) !== '/') raw = '/' + raw;
  const queryIndex = raw.indexOf('?');
  const pathPart = queryIndex === -1 ? raw : raw.slice(0, queryIndex);
  const queryPart = queryIndex === -1 ? '' : raw.slice(queryIndex + 1);
  const parts = pathPart.split('/').filter(Boolean);
  const params = new URLSearchParams(queryPart);
  
  return {
    name: parts[0] || 'home',
    sub: parts[1] || '',
    params,
  };
}

function routeKey(route) {
  return route.name + '/' + route.sub + '?' + route.params.toString();
}

function resetForNavigation(route) {
  closeMenu();
  ui.accessKeyEntry = false;
  ui.accessError = '';
  if (route.name !== 'quiz') ui.quiz = null;
  if (route.name !== 'puzzle-lab') ui.puzzle = null;
  if (route.name !== 'activities') ui.openDays = [];
  if (route.name !== 'profile') ui.profileEditing = false;
  if (route.name !== 'explore') ui.mapZoom = 1;
}

function prepareRoute(route) {
  if (route.name === 'login') {
    ui.accountMode = route.params.get('mode') === 'register' ? 'register' : 'login';
    ui.accountError = '';
  }
  if (route.name === 'organizer') loadOrganizer();
  if (route.name === 'explore') {
    const placeId = route.params.get('place');
    if (placeId && DATA.locations.some(location => { return location.id === placeId; })) {
      markLocationOpened(placeId);
    }
  }

  if (route.name === 'activities') {
    ui.openDays = [];
    ui.programOpen = route.params.get('view') === 'program';
    const day = route.params.get('day');
    if (day && THEMES.includes(day)) {
      ui.openDays.push(day);
      markThemeExplored(day);
    }
  }

  if (route.name === 'quiz') {
    if (!hasLabAccess()) {
      ui.quiz = null;
    } else if (route.sub && QUIZ_TRACKS.includes(route.sub)) {
      if (!ui.quiz || ui.quiz.track !== route.sub) startQuiz(route.sub);
    } else {
      ui.quiz = null;
    }
  }

  if (route.name === 'puzzle-lab') {
    if (!hasLabAccess()) {
      ui.puzzle = null;
    } else if (route.sub && THEMES.includes(route.sub)) {
      if (!ui.puzzle || ui.puzzle.theme !== route.sub) ui.puzzle = makePuzzleState(route.sub, false);
    } else {
      ui.puzzle = null;
    }
  }

  if (route.name === 'ai-guide') ensureChat();
}

function onRouteChange() {
  const route = parseRoute();
  const key = routeKey(route);
  const selectingPlace = route.name === 'explore' && lastRouteKey.startsWith('explore/');
  if (key === lastRouteKey) {
    renderAll();
    return;
  }
  lastRouteKey = key;
  resetForNavigation(route);
  prepareRoute(route);
  if (selectingPlace) {
    renderMain();
    const title = byId('place-title');
    if (title) {
      title.focus({ preventScroll: true });
      if (innerWidth < 720) title.scrollIntoView({ block: 'start' });
    }
    return;
  }
  renderAll(true);
  window.scrollTo(0, 0);
  if (route.name === 'activities' && route.params.get('view') === 'program') {
    const title = byId('program-title');
    if (title) {
      requestAnimationFrame(() => {
        title.scrollIntoView({ block: 'start', behavior: 'auto' });
      });
    }
  }
}

// render

function renderAll(focusMain) {
  destroyLiveMap();
  const route = parseRoute();
  const scrollY = window.scrollY;
  document.documentElement.lang = lang;
  if (!progress.onboarded || ui.onboarding) {
    byId('app').innerHTML = renderOnboardingPage(ui.onboarding);
    if (focusMain) {
      const main = byId('main');
      if (main) main.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, scrollY);
    }
    return;
  }
  if ((route.name === 'quiz' || route.name === 'puzzle-lab') && !hasLabAccess()) {
    byId('app').innerHTML = '<main id="main" tabindex="-1">' + renderAccessGate(route.name === 'quiz' ? 'quiz' : 'puzzles') + '</main>';
    if (focusMain) {
      const main = byId('main');
      if (main) main.focus({ preventScroll: true });
    } else {
      window.scrollTo(0, scrollY);
    }
    return;
  }
  byId('app').innerHTML =
    renderHeader(route) +
    '<main id="main" tabindex="-1">' + renderPage(route) + '</main>' +
    renderFooter();
  updateHeaderProgress();
  initLiveMap();
  if (route.name === 'ai-guide') scrollChatToBottomSoon();
  if (focusMain) {
    const main = byId('main');
    if (main) main.focus({ preventScroll: true });
  } else {
    window.scrollTo(0, scrollY);
  }
}

function renderMain(focusSelector) {
  const route = parseRoute();
  const main = byId('main');
  if (!main || !progress.onboarded || ui.onboarding || ((route.name === 'quiz' || route.name === 'puzzle-lab') && !hasLabAccess())) {
    renderAll(false);
    return;
  }
  destroyLiveMap();
  main.innerHTML = renderPage(route);
  updateHeaderProgress();
  initLiveMap();
  if (route.name === 'ai-guide') scrollChatToBottomSoon();
  if (focusSelector) {
    const target = document.querySelector(focusSelector);
    if (target) target.focus();
  }
}

function updateHeaderProgress() {
  const level = levelInfo(progress.xp);
  document.querySelectorAll('[data-xp-pill]').forEach(pill => {
    pill.innerHTML =
      '<span class="xp-star" aria-hidden="true">✦</span>' +
      '<span class="xp-value">' + progress.xp + ' XP</span>' +
      '<span class="xp-level">Lv ' + level.level + '</span>';
    pill.setAttribute('aria-label', t('nav.xpAria', { xp: progress.xp }));
  });
}

// toasts

function toast(message, type) {
  const box = byId('toasts');
  if (!box) return;
  const item = document.createElement('div');
  item.className = 'toast toast--' + (type || 'info');
  const text = document.createElement('span');
  text.textContent = message;
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'toast-close';
  close.setAttribute('data-action', 'close-toast');
  close.setAttribute('aria-label', t('toast.close'));
  close.textContent = '×';
  item.append(text, close);
  box.append(item);
  while (box.children.length > 4) box.firstElementChild.remove();
  window.setTimeout(() => {
    item.remove();
  }, 4500);
}

function celebrate(newQuests, newAchievements) {
  newQuests.forEach(quest => {
    toast(t('toast.questComplete') + ' ' + L(quest.title) + ' +' + quest.reward + ' XP', 'success');
  });
  newAchievements.forEach(achievement => {
    toast(t('toast.achievement') + ' ' + L(achievement.title), 'achievement');
  });
}

// guide

function greetingMessage() {
  const fallbackGreeting = {
    no: 'Hei! Jeg er Glint – guiden på HamarTech. Spør meg om temaene, kartet, quizene, puslespillene eller XP.',
    en: 'Hi! I am Glint – the HamarTech guide. Ask me about the themes, the map, the quizzes, the puzzles or XP.',
  };
  return {
    role: 'guide',
    text: typeof GUIDE_GREETING === 'undefined' ? fallbackGreeting : GUIDE_GREETING,
    links: [
      { label: { no: 'Utforsk kartet', en: 'Explore the map' }, to: '/explore' },
      { label: { no: 'Se programmet', en: 'View the programme' }, to: '/activities?view=program' },
    ],
  };
}

function ensureChat() {
  if (!ui.chat) ui.chat = [greetingMessage()];
}

function fallbackGuideReply() {
  return {
    text: {
      no: 'Prøv et av de foreslåtte spørsmålene, eller utforsk programmet og kartet.',
      en: 'Try one of the suggested questions, or explore the programme and the map.',
    },
    links: [
      { label: { no: 'Se programmet', en: 'View the programme' }, to: '/activities?view=program' },
      { label: { no: 'Utforsk kartet', en: 'Explore the map' }, to: '/explore' },
    ],
  };
}

function localGuideReply(text) {
  try {
    if (typeof getGuideReply === 'function') {
      const reply = getGuideReply(text);
      if (reply && reply.text) return reply;
    }
  } catch (error) {
    // Use the fallback below.
  }
  return fallbackGuideReply();
}

function chatErrorText(code) {
  const messages = {
    php_required: 'ai.phpRequired',
    missing_key: 'ai.missingKey',
    invalid_key: 'ai.invalidKey',
    permission: 'ai.permission',
    model_unavailable: 'ai.modelUnavailable',
    quota: 'ai.quota',
    rate_limit: 'ai.rateLimit',
    network: 'ai.network',
    provider_busy: 'ai.providerBusy',
    csrf: 'ai.csrf',
    empty_message: 'ai.genericFailure',
    empty_response: 'ai.genericFailure',
    invalid_response: 'ai.genericFailure',
    request_format: 'ai.genericFailure',
    provider_error: 'ai.genericFailure',
    api_unavailable: 'ai.genericFailure',
  };
  return t(messages[String(code || '').toLowerCase()] || 'ai.genericFailure');
}

function sendChat(rawText) {
  const text = String(rawText || '').trim().slice(0, 500);
  if (!text || ui.chatBusy) return;
  ensureChat();
  ui.chat.push({ role: 'user', text });

  progress.aiQuestions += 1;
  saveProgress();
  const rewards = syncProgress();
  celebrate(rewards.newQuests, rewards.newAchievements);

  ui.chatBusy = true;
  renderMain();
  scrollChatToBottomSoon();

  function finish(reply) {
    if (!reply || !reply.text) reply = { text: chatErrorText('unknown'), links: [] };
    ui.chat.push({ role: 'guide', text: reply.text, links: reply.links || [] });
    if (ui.chat.length > 40) ui.chat = ui.chat.slice(-40);
    ui.chatBusy = false;
    renderMain('#chat-input');
    scrollChatToBottomSoon();
  }

  if (!PHP_MODE) {
    finish(localGuideReply(text));
    return;
  }

  api('bot', {
    message: text,
    lang,
    ageGroup: progress.ageGroup || 'teen',
    accessMode: progress.accessMode || '',
    history: ui.chat.slice(-10).map(message => ({ role: message.role, text: L(message.text) }))
  })
    .then(result => {
      if (!result || !result.ok || !result.reply) {
        throw new Error(result && result.error ? result.error : 'unknown');
      }
      finish(result.reply);
    })
    .catch(error => {
      // Server not reachable: answer in the browser instead of showing an error.
      console.warn('Glint API:', error && error.message);
      finish(localGuideReply(text));
    });
}

function scrollChatToBottomSoon() {
  window.requestAnimationFrame(() => {
    const box = byId('chat-messages');
    if (box) box.scrollTop = box.scrollHeight;
  });
}

function clearChat() {
  openConfirm({
    title: t('ai.clearConfirm'),
    text: t('ai.clearConfirmBody'),
    ok: t('ai.newChat'),
    cancel: t('common.cancel'),
    onOk: () => {
      ui.chat = [greetingMessage()];
      renderMain('#chat-input');
    },
  });
}

// menu

function toggleMenu(force) {
  const header = document.querySelector('.site-header');
  const button = document.querySelector('[data-action="toggle-menu"]');
  if (!header || !button) return;
  const open = typeof force === 'boolean' ? force : !header.classList.contains('menu-open');
  header.classList.toggle('menu-open', open);
  document.body.classList.toggle('menu-open', open);
  button.setAttribute('aria-expanded', String(open));
  button.setAttribute('aria-label', open ? t('nav.closeMenu') : t('nav.openMenu'));
  if (open) {
    window.setTimeout(() => {
      const firstLink = header.querySelector('.main-nav a');
      if (firstLink) firstLink.focus();
    }, 30);
  }
}

function closeMenu() {
  const header = document.querySelector('.site-header');
  if (header && header.classList.contains('menu-open')) toggleMenu(false);
}

// dialog

let dialogCallback = null;

function openConfirm(options) {
  const dialog = byId('confirm-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') {
    if (window.confirm(options.text)) options.onOk();
    return;
  }
  if (dialog.open) dialog.close();
  byId('dialog-title').textContent = options.title;
  byId('dialog-text').textContent = options.text;
  byId('dialog-ok').textContent = options.ok || t('common.reset');
  byId('dialog-cancel').textContent = options.cancel || t('common.cancel');
  dialogCallback = options.onOk;
  dialog.showModal();
}

function closeConfirm() {
  const dialog = byId('confirm-dialog');
  if (dialog && dialog.open) dialog.close();
  dialogCallback = null;
}

function confirmDialog() {
  const callback = dialogCallback;
  closeConfirm();
  if (callback) callback();
}

// actions

function setLanguage(next) {
  if (next !== 'no' && next !== 'en') return;
  lang = next;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch (error) {
    // no problem, language still changes for this visit
  }
  closeMenu();
  renderAll(false);
}

function setMapZoom(value) {
  ui.mapZoom = Math.max(1, Math.min(1.6, Math.round(value * 10) / 10));
  renderMain();
}

function toggleDay(day) {
  if (!THEMES.includes(day)) return;
  const index = ui.openDays.indexOf(day);
  if (index === -1) {
    ui.openDays.push(day);
    markThemeExplored(day);
    renderMain('#day-details-' + day);
  } else {
    ui.openDays.splice(index, 1);
    renderMain('[data-day-toggle="' + day + '"]');
  }
}

function answerQuiz(index) {
  if (!ui.quiz || ui.quiz.finished) return;
  if (!Number.isInteger(index) || index < 0 || index > 3) return;
  if (ui.quiz.answers[ui.quiz.index] !== null) return;
  ui.quiz.answers[ui.quiz.index] = index;
  renderMain('[data-next-question]');
}

function nextQuizQuestion() {
  if (!ui.quiz || ui.quiz.answers[ui.quiz.index] === null) return;
  if (ui.quiz.index < ui.quiz.questions.length - 1) {
    ui.quiz.index += 1;
    renderMain('[data-question-title]');
  } else {
    finishQuiz();
    renderMain('[data-result-title]');
  }
}

function retryQuiz() {
  if (!ui.quiz) return;
  startQuiz(ui.quiz.track);
  renderMain('[data-question-title]');
}

function selectPuzzlePiece(id) {
  if (!ui.puzzle || ui.puzzle.kind !== 'sequence') return;
  const puzzle = DATA.puzzles[ui.puzzle.theme];
  if (ui.puzzle.slots.includes(id)) return;
  let emptyIndex = -1;
  for (let index = puzzle.fixedCount; index < ui.puzzle.slots.length; index += 1) {
    if (!ui.puzzle.slots[index]) {
      emptyIndex = index;
      break;
    }
  }
  if (emptyIndex === -1) return;
  ui.puzzle.slots[emptyIndex] = id;
  ui.puzzle.feedback = null;
  markPuzzleAttempted(ui.puzzle.theme);
  renderMain();
}

function removePuzzleSlot(index) {
  if (!ui.puzzle || ui.puzzle.kind !== 'sequence') return;
  const puzzle = DATA.puzzles[ui.puzzle.theme];
  if (index < puzzle.fixedCount) return;
  if (!ui.puzzle.slots[index]) return;
  ui.puzzle.slots[index] = null;
  ui.puzzle.feedback = null;
  renderMain();
}

function selectChoice(id) {
  if (!ui.puzzle || ui.puzzle.kind !== 'choice') return;
  ui.puzzle.selected = id;
  ui.puzzle.feedback = null;
  markPuzzleAttempted(ui.puzzle.theme);
  renderMain();
}

function selectPuzzleObject(id) {
  if (!ui.puzzle || ui.puzzle.kind !== 'placement') return;
  ui.puzzle.selectedObject = ui.puzzle.selectedObject === id ? null : id;
  ui.puzzle.feedback = null;
  renderMain();
}

function placePuzzleObject(index) {
  if (!ui.puzzle || ui.puzzle.kind !== 'placement') return;
  if (index < 0 || index > 8) return;
  if (ui.puzzle.selectedObject) {
    const objectId = ui.puzzle.selectedObject;
    ui.puzzle.grid = ui.puzzle.grid.map(value => value === objectId ? null : value);
    ui.puzzle.grid[index] = objectId;
    ui.puzzle.selectedObject = null;
  } else if (ui.puzzle.grid[index]) {
    ui.puzzle.grid[index] = null;
  } else {
    return;
  }
  ui.puzzle.feedback = null;
  markPuzzleAttempted(ui.puzzle.theme);
  renderMain();
}

function checkPuzzle() {
  const state = ui.puzzle;
  if (!state) return;
  const puzzle = DATA.puzzles[state.theme];
  let complete = true;
  let correct = false;

  if (puzzle.kind === 'sequence') {
    complete = state.slots.every(Boolean);
    if (complete) {
      correct = state.slots.every((id, index) => id === puzzle.correctOrder[index]);
    }
  } else if (puzzle.kind === 'choice') {
    complete = state.selected !== null;
    if (complete) correct = state.selected === puzzle.correctId;
  } else {
    complete = puzzle.objects.every(object => state.grid.includes(object.id));
    if (complete) {
      correct = puzzle.objects.every(object => state.grid[puzzle.targets[object.id]] === object.id);
    }
  }

  markPuzzleAttempted(state.theme);

  if (!complete) {
    state.feedback = {
      type: 'warn',
      text: puzzle.kind === 'choice' ? t('puzzles.noAnswer') : t('puzzles.attemptHint'),
    };
    renderMain('[data-feedback]');
    return;
  }

  if (correct) {
    solvePuzzle();
    renderMain('[data-feedback]');
  } else {
    state.feedback = { type: 'wrong' };
    renderMain('[data-feedback]');
  }
}

function retryPuzzle() {
  if (!ui.puzzle) return;
  const theme = ui.puzzle.theme;
  ui.puzzle = makePuzzleState(theme, true);
  renderMain('[data-puzzle-title]');
}

function requestHint() {
  if (!ui.puzzle) return;
  if (ui.puzzle.hinted || progress.solvedPuzzles.includes(ui.puzzle.theme)) return;
  if (progress.xp < 10) {
    toast(t('puzzles.hintNotEnough'), 'warning');
    return;
  }
  openConfirm({
    title: t('puzzles.hintLabel'),
    text: t('puzzles.hintConfirm'),
    ok: t('puzzles.hintConfirm'),
    cancel: t('puzzles.hintCancel'),
    onOk: buyHint,
  });
}

function saveName(value) {
  progress.nickname = String(value || '').trim().slice(0, 24);
  if (account) account.nickname = progress.nickname;
  saveProgress();
  ui.profileEditing = false;
  toast(t('profile.nameSaved'), 'success');
  renderMain('[data-edit-name]');
}

// onboarding and learning access

function openOnboarding() {
  ui.onboarding = true;
  renderAll(true);
}

function closeOnboarding() {
  if (!progress.onboarded) return;
  ui.onboarding = false;
  renderAll(true);
}

function updateOnboardingAge(age) {
  const key = age === 'teen' ? 'teen' : 'junior';
  const copy = DATA.ageCopy[key];
  const form = document.querySelector('[data-onboarding-form]');
  if (!form || !copy || !copy.themes) return;
  const current = Array.from(form.querySelectorAll('input[name="focusThemes"]:checked')).map(input => input.value);
  const hasSelection = current.some(theme => THEMES.includes(theme));

  form.querySelectorAll('[data-focus-theme]').forEach(card => {
    const theme = card.getAttribute('data-focus-theme');
    const info = copy.themes[theme];
    if (!info) return;
    const label = card.querySelector('[data-focus-label]');
    const text = card.querySelector('[data-focus-text]');
    if (label) label.textContent = L(info.label);
    if (text) text.textContent = L(info.text);
    const isRecommended = copy.recommended.includes(theme);
    card.classList.toggle('is-recommended', isRecommended);
    const badge = card.querySelector('[data-focus-rec]');
    if (badge) badge.hidden = !isRecommended;
    if (!hasSelection && theme === copy.recommended[0]) {
      const input = card.querySelector('input');
      if (input) input.checked = true;
    }
  });

  form.querySelectorAll('[data-focus-theme]').forEach(card => {
    const input = card.querySelector('input');
    card.classList.toggle('is-selected', Boolean(input && input.checked));
  });
  const note = form.querySelector('[data-focus-note]');
  if (note) note.textContent = t('onboard.focusNote');
}

function submitOnboarding(form) {
  const nameInput = form.querySelector('#onboard-name');
  const name = nameInput ? nameInput.value.trim().slice(0, 24) : '';
  const ageInput = form.querySelector('input[name="age"]:checked');
  const age = ageInput ? ageInput.value : '';
  const chosen = uniqueStrings(
    Array.from(form.querySelectorAll('input[name="focusThemes"]:checked')).map(input => input.value)
  ).filter(theme => THEMES.includes(theme));

  if (!name || (age !== 'junior' && age !== 'teen')) {
    const error = form.querySelector('[data-onboard-error]');
    if (error) {
      error.textContent = t('onboard.required');
      error.hidden = false;
    }
    return;
  }
  if (!chosen.length) {
    const error = form.querySelector('[data-onboard-error]');
    if (error) {
      error.textContent = t('onboard.focusRequired');
      error.hidden = false;
    }
    return;
  }

  const previousFocus = THEMES.includes(progress.focusTheme) ? progress.focusTheme : '';
  progress.nickname = name;
  progress.ageGroup = age;
  progress.focusTheme = chosen.includes(previousFocus) ? previousFocus : chosen[0];
  progress.chosenActivities = chosen;
  progress.onboarded = true;
  if (account) account.nickname = name;
  saveProgress();
  syncProgress();
  ui.onboarding = false;
  toast(t('onboard.saved'), 'success');
  renderAll(true);
}

function unlockClassKey(code) {
  const info = classKeyInfo(code);
  if (!info) {
    ui.accessError = t('access.invalid');
    renderMain('#access-key');
    return;
  }
  progress.accessMode = info.mode === 'event' ? 'event' : 'class';
  progress.classCode = info.code;
  if (info.mode === 'event' && THEMES.includes(info.theme)) {
    progress.focusTheme = info.theme;
    progress.chosenActivities = uniqueStrings([...(progress.chosenActivities || []), info.theme]);
  }
  ui.accessError = '';
  ui.accessKeyEntry = false;
  ui.quiz = null;
  ui.puzzle = null;
  saveProgress();
  syncProgress();
  toast(t('access.saved'), 'success');
  renderAll(true);
}

function chooseSelfStudy() {
  progress.accessMode = 'self';
  progress.classCode = '';
  ui.accessError = '';
  ui.accessKeyEntry = false;
  saveProgress();
  syncProgress();
  toast(t('access.saved'), 'success');
  renderAll(true);
}

function resetLearningMode() {
  progress.accessMode = '';
  progress.classCode = '';
  ui.accessError = '';
  ui.accessKeyEntry = false;
  saveProgress();
  renderAll(true);
}

function resetProgress() {
  const keep = {
    nickname: progress.nickname,
    ageGroup: progress.ageGroup,
    focusTheme: progress.focusTheme,
    chosenActivities: progress.chosenActivities,
    accessMode: progress.accessMode,
    classCode: progress.classCode,
    onboarded: progress.onboarded,
  };
  progress = createProgress();
  Object.assign(progress, keep);
  saveProgress();
  ui.quiz = null;
  ui.puzzle = null;
  ui.chat = null;
  ui.openDays = [];
  ui.profileEditing = false;
  toast(t('toast.profileReset'), 'success');
  renderMain();
}

function handleAction(action, element) {
  switch (action) {
    case 'toggle-menu': toggleMenu(); break;
    case 'close-menu': closeMenu(); break;
    case 'set-lang': setLanguage(element.dataset.lang); break;
    case 'map-zoom-in': setMapZoom(ui.mapZoom + 0.2); break;
    case 'map-zoom-out': setMapZoom(ui.mapZoom - 0.2); break;
    case 'map-zoom-reset': setMapZoom(1); break;
    case 'map-load':
      ui.mapAllowed = true;
      ui.mapError = false;
      renderMain();
      break;
    case 'onboarding-open': openOnboarding(); break;
    case 'onboarding-cancel': closeOnboarding(); break;
    case 'access-event':
      ui.accessKeyEntry = true;
      ui.accessError = '';
      renderMain('#access-key');
      break;
    case 'access-back':
      ui.accessKeyEntry = false;
      ui.accessError = '';
      renderMain();
      break;
    case 'access-self': chooseSelfStudy(); break;
    case 'access-reset': resetLearningMode(); break;
    case 'map-all':
      if (parseRoute().params.has('place')) location.hash = '/explore';
      else if (liveMap) liveMap.fitBounds(DATA.locations.map(place => [place.lat, place.lng]), { padding: [48, 48], maxZoom: 14 });
      else setMapZoom(1);
      break;
    case 'challenge-answer':
      if (!THEMES.includes(element.dataset.day)) break;
      ui.challengeAnswers[element.dataset.day] = Number(element.dataset.index);
      renderMain('[data-challenge-feedback="' + element.dataset.day + '"]');
      break;
    case 'signup': changeEnrollment(element.dataset.day, element.dataset.remove === 'true'); break;
    case 'organizer-refresh': loadOrganizer(); break;
    case 'organizer-logout': logoutOrganizer(); break;
    case 'activity-toggle': toggleDay(element.dataset.day); break;
    case 'quiz-answer': answerQuiz(Number(element.dataset.index)); break;
    case 'quiz-next': nextQuizQuestion(); break;
    case 'quiz-retry': retryQuiz(); break;
    case 'puzzle-pool': selectPuzzlePiece(element.dataset.id); break;
    case 'puzzle-slot': removePuzzleSlot(Number(element.dataset.index)); break;
    case 'puzzle-choice': selectChoice(element.dataset.id); break;
    case 'puzzle-object': selectPuzzleObject(element.dataset.id); break;
    case 'puzzle-cell': placePuzzleObject(Number(element.dataset.index)); break;
    case 'puzzle-check': checkPuzzle(); break;
    case 'puzzle-hint': requestHint(); break;
    case 'puzzle-retry': retryPuzzle(); break;
    case 'ai-suggestion': sendChat(element.dataset.prompt); break;
    case 'ai-clear': clearChat(); break;
    case 'profile-edit-name':
      ui.profileEditing = true;
      renderMain('#nickname');
      break;
    case 'profile-cancel':
      ui.profileEditing = false;
      renderMain('[data-edit-name]');
      break;
    case 'profile-reset':
      openConfirm({
        title: t('profile.resetTitle'),
        text: t('profile.resetBody'),
        ok: t('profile.resetConfirm'),
        cancel: t('profile.resetCancel'),
        onOk: resetProgress,
      });
      break;
    case 'account-mode':
      ui.accountMode = element.dataset.mode === 'register' ? 'register' : 'login';
      ui.accountError = '';
      renderMain('#account-username');
      break;
    case 'account-logout': logoutAccount(); break;
    case 'account-delete':
      openConfirm({
        title: t('account.deleteTitle'),
        text: t('account.deleteText'),
        ok: t('account.delete'),
        cancel: t('common.cancel'),
        onOk: deleteAccount
      });
      break;
    case 'close-toast': {
      const item = element.closest('.toast');
      if (item) item.remove();
      break;
    }
    case 'dialog-cancel': closeConfirm(); break;
    case 'dialog-ok': confirmDialog(); break;
    default:
      break;
  }
}

// listeners

document.addEventListener('click', event => {
  const dialog = byId('confirm-dialog');
  if (dialog && event.target === dialog) {
    closeConfirm();
    return;
  }

  const actionElement = event.target.closest('[data-action]');
  if (actionElement) {
    handleAction(actionElement.dataset.action, actionElement);
    return;
  }

  const internalLink = event.target.closest('a[href^="#/"]');
  if (internalLink) closeMenu();
});

document.addEventListener('submit', event => {
  if (event.target.matches('[data-onboarding-form]')) {
    event.preventDefault();
    submitOnboarding(event.target);
    return;
  }
  if (event.target.matches('[data-access-key-form]')) {
    event.preventDefault();
    const input = event.target.querySelector('#access-key');
    unlockClassKey(input ? input.value : '');
    return;
  }
  if (event.target.matches('[data-signup-form]')) {
    event.preventDefault();
    if (event.target.reportValidity()) changeEnrollment(event.target.dataset.day, false);
    return;
  }
  if (event.target.matches('[data-organizer-form]')) {
    event.preventDefault();
    loginOrganizer(event.target.querySelector('[name=password]').value);
    return;
  }
  if (event.target.matches('[data-chat-form]')) {
    event.preventDefault();
    const input = event.target.querySelector('#chat-input');
    if (input) sendChat(input.value);
    return;
  }
  if (event.target.matches('[data-name-form]')) {
    event.preventDefault();
    const input = event.target.querySelector('#nickname');
    saveName(input ? input.value : '');
    return;
  }
  if (event.target.matches('[data-account-form]')) {
    event.preventDefault();
    const usernameInput = event.target.querySelector('#account-username');
    const passwordInput = event.target.querySelector('#account-password');
    const username = usernameInput ? usernameInput.value.trim() : '';
    const password = passwordInput ? passwordInput.value : '';
    if (!username || !password) {
      ui.accountError = t('profile.accountInvalid');
      renderMain('#account-username');
      return;
    }
    if (ui.accountMode === 'register') {
      registerAccount(username, password);
    } else {
      loginAccount(username, password);
    }
  }
});

document.addEventListener('change', event => {
  if (event.target.matches('input[name="age"]')) {
    document.querySelectorAll('.onboard-age').forEach(card => {
      const input = card.querySelector('input');
      card.classList.toggle('is-selected', Boolean(input && input.checked));
    });
    updateOnboardingAge(event.target.value);
    return;
  }
  if (event.target.matches('input[name="focusThemes"]')) {
    document.querySelectorAll('[data-focus-theme]').forEach(card => {
      const input = card.querySelector('input');
      card.classList.toggle('is-selected', Boolean(input && input.checked));
    });
    const error = document.querySelector('[data-onboard-error]');
    if (error) error.hidden = true;
  }
});

document.addEventListener('input', event => {
  if (event.target.id === 'chat-input') {
    const counter = document.querySelector('[data-char-count]');
    if (counter) counter.textContent = event.target.value.length + '/500';
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeMenu();
});

// init

function init() {
  document.documentElement.lang = lang;
  enrollments = loadLocalEnrollments();
  if (!location.hash || location.hash === '#') {
    try {
      history.replaceState(null, '', '#/');
    } catch (error) {
      location.hash = '/';
    }
  }

  const route = parseRoute();
  lastRouteKey = routeKey(route);
  resetForNavigation(route);
  prepareRoute(route);
  syncProgress();
  renderAll(false);

  const dialog = byId('confirm-dialog');
  if (dialog) {
    dialog.addEventListener('close', () => {
      dialogCallback = null;
    });
  }
  window.addEventListener('hashchange', onRouteChange);
  // The programme table starts closed; remember if the visitor opens it.
  document.addEventListener('toggle', event => {
    if (event.target && event.target.matches && event.target.matches('.program-fold')) ui.programOpen = event.target.open;
  }, true);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
