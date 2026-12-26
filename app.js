'use strict';

// Serendipity Log — archival index-card deck with full-cycle Fisher-Yates shuffle,
// local bookmarks, #id deep linking, optional index-card tap sound, and 18-language shell.
const STORAGE_KEY = 'serendipity-log:state:v1';
const SCHEMA_VERSION = 1;
const MAX_HISTORY = 30;
const ENTRIES = typeof SERENDIPITY_ENTRIES !== 'undefined' ? SERENDIPITY_ENTRIES : [];
const ENTRY_BY_ID = new Map(ENTRIES.map(e => [e.id, e]));

let state = {
  schemaVersion: SCHEMA_VERSION,
  lang: '',
  sound: true,
  bilingual: false,
  deck: [],
  cursor: 0,
  bookmarks: []
};

let currentLang = 'en';
let activeEntryId = '';
let viewHistory = [];
let activeFilterTag = '';
let filteredDeck = [];
let filteredCursor = 0;
let audioCtx = null;
let toastTimer = null;
let turnTimer = null;
let undoAction = null;

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted private browsing failures.
  }
}

function resetSettingsKeepBookmarks() {
  const saved = readStorage();
  const preserved = [];
  const seen = new Set();
  const sources = [
    ...(Array.isArray(state.bookmarks) ? state.bookmarks : []),
    ...(Array.isArray(saved?.bookmarks) ? saved.bookmarks : [])
  ];
  for (const id of sources) {
    if (typeof id === 'string' && ENTRY_BY_ID.has(id) && !seen.has(id)) {
      seen.add(id);
      preserved.push(id);
    }
  }
  state = {
    schemaVersion: SCHEMA_VERSION,
    lang: '',
    sound: true,
    bilingual: false,
    deck: shuffledIds(),
    cursor: 0,
    bookmarks: preserved
  };
  writeStorage();
}

function shuffledIds(avoidFirstId, pool) {
  const arr = (pool || ENTRIES).map(e => typeof e === 'string' ? e : e.id);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidFirstId && arr.length > 1 && arr[0] === avoidFirstId) {
    const swap = 1 + Math.floor(Math.random() * (arr.length - 1));
    [arr[0], arr[swap]] = [arr[swap], arr[0]];
  }
  return arr;
}

function sanitizeDeck(deck) {
  if (!Array.isArray(deck) || deck.length !== ENTRIES.length) return null;
  const seen = new Set();
  for (const id of deck) {
    if (!ENTRY_BY_ID.has(id) || seen.has(id)) return null;
    seen.add(id);
  }
  return deck.slice();
}

function loadState() {
  const saved = readStorage();
  if (saved) {
    if (typeof saved.lang === 'string' && (!saved.lang || Object.hasOwn(messages, saved.lang))) {
      state.lang = saved.lang;
    }
    if (typeof saved.sound === 'boolean') state.sound = saved.sound;
    if (typeof saved.bilingual === 'boolean') state.bilingual = saved.bilingual;
    if (Array.isArray(saved.bookmarks)) {
      const unique = [];
      const seen = new Set();
      for (const id of saved.bookmarks) {
        if (typeof id === 'string' && ENTRY_BY_ID.has(id) && !seen.has(id)) {
          seen.add(id);
          unique.push(id);
        }
      }
      state.bookmarks = unique;
    }
    const cleanDeck = sanitizeDeck(saved.deck);
    if (cleanDeck) {
      state.deck = cleanDeck;
      if (Number.isInteger(saved.cursor) && saved.cursor >= 0 && saved.cursor < cleanDeck.length) {
        state.cursor = saved.cursor;
      }
    }
  }
  if (!state.deck.length && ENTRIES.length) {
    state.deck = shuffledIds();
    state.cursor = 0;
  }
}

function resolveLanguage() {
  const params = new URLSearchParams(location.search);
  const urlLang = matchLanguage(params.get('lang'));
  if (urlLang) return urlLang;
  if (state.lang && Object.hasOwn(messages, state.lang)) return state.lang;
  return detectLanguage(navigator.languages, navigator.language);
}

function textKey(lang) {
  return lang === 'zh-TW' ? 'zh' : 'en';
}

function padIndex(n, total) {
  const width = Math.max(4, String(total).length);
  return String(n).padStart(width, '0');
}

function hideToast() {
  const toast = document.getElementById('toast');
  if (!toast) return;
  if (toastTimer) {
    clearTimeout(toastTimer);
    toastTimer = null;
  }
  if (typeof toast.hidePopover === 'function') {
    try {
      if (toast.matches(':popover-open')) toast.hidePopover();
    } catch {}
  }
  toast.hidden = true;
  undoAction = null;
}

function showToast(text, onUndo) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const undoBtn = document.getElementById('toastUndo');
  if (!toast || !toastText) return;
  if (toastTimer) clearTimeout(toastTimer);
  toastText.textContent = text;
  undoAction = typeof onUndo === 'function' ? onUndo : null;
  if (undoBtn) {
    undoBtn.hidden = !undoAction;
    undoBtn.textContent = messages[currentLang].bookmarkUndo;
  }
  toast.hidden = false;
  if (typeof toast.showPopover === 'function') {
    try {
      if (toast.matches(':popover-open')) toast.hidePopover();
      toast.showPopover();
    } catch {}
  }
  toastTimer = setTimeout(() => {
    hideToast();
  }, undoAction ? 3600 : 1900);
}

// Quiet archival card-drawer slide + subtle wooden index tab click (zero external audio files).
function playCardSound() {
  if (!state.sound) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  try {
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const now = audioCtx.currentTime;

    // 1. Short crisp card-stock tick
    const osc = audioCtx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(115, now + 0.032);
    const tickGain = audioCtx.createGain();
    tickGain.gain.setValueAtTime(0.001, now);
    tickGain.gain.linearRampToValueAtTime(0.09, now + 0.004);
    tickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.036);
    osc.connect(tickGain);
    tickGain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.04);

    // 2. Soft card-edge brush
    const duration = 0.065;
    const frameCount = Math.max(1, Math.floor(audioCtx.sampleRate * duration));
    const buffer = audioCtx.createBuffer(1, frameCount, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      const env = Math.sin(Math.PI * (i / frameCount));
      data[i] = (Math.random() * 2 - 1) * env * 0.14;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1420;
    filter.Q.value = 1.2;
    const brushGain = audioCtx.createGain();
    brushGain.gain.setValueAtTime(0.001, now + 0.006);
    brushGain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    brushGain.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.006);
    noise.connect(filter);
    filter.connect(brushGain);
    brushGain.connect(audioCtx.destination);
    noise.start(now + 0.006);
    noise.stop(now + duration + 0.012);
  } catch {
    // Softly ignore autoplay or audio hardware errors.
  }
}

function closeAudioQuietly() {
  if (!audioCtx) return;
  try {
    if (audioCtx.state !== 'closed') audioCtx.close().catch(() => {});
  } catch {}
  audioCtx = null;
}

function updateFeedbackLink() {
  const feedback = document.getElementById('feedback');
  if (!feedback) return;
  const rel = typeof RELEASE === 'string' ? RELEASE : 'v003';
  feedback.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?app=serendipity-log&v=' +
    encodeURIComponent(rel) + '&lang=' + encodeURIComponent(currentLang));
}

function pushHistory(id) {
  if (!id || !ENTRY_BY_ID.has(id)) return;
  if (viewHistory[viewHistory.length - 1] === id) return;
  viewHistory.push(id);
  if (viewHistory.length > MAX_HISTORY) viewHistory.shift();
}

function updatePrevButton() {
  const prevBtn = document.getElementById('prevBtn');
  if (!prevBtn) return;
  prevBtn.disabled = viewHistory.length === 0;
  prevBtn.setAttribute('aria-label', messages[currentLang].prevCard);
}

function renderCard(entry, animate) {
  if (!entry) return;
  const card = document.getElementById('card');
  const apply = () => {
    activeEntryId = entry.id;
    const t = messages[currentLang];
    const lk = textKey(currentLang);
    const altKey = lk === 'zh' ? 'en' : 'zh';
    const isFiltered = Boolean(activeFilterTag && entry.tag === activeFilterTag && filteredDeck.length);
    const total = isFiltered ? filteredDeck.length : ENTRIES.length;
    const deckPos = isFiltered
      ? (filteredDeck[filteredCursor] === entry.id ? filteredCursor : filteredDeck.indexOf(entry.id))
      : (state.deck[state.cursor] === entry.id ? state.cursor : state.deck.indexOf(entry.id));
    const idxNum = deckPos >= 0 ? deckPos + 1 : 1;

    document.getElementById('cardIndex').textContent = padIndex(idxNum, total) + ' / ' + padIndex(total, total);
    document.getElementById('cardYear').textContent = entry.year;

    const tagLabel = t['tag_' + entry.tag] || '';
    const tagBtn = document.getElementById('cardTag');
    const tagText = document.getElementById('cardTagText');
    if (tagText) tagText.textContent = tagLabel;
    if (tagBtn) {
      tagBtn.setAttribute('aria-pressed', String(activeFilterTag === entry.tag));
      tagBtn.setAttribute('aria-label', t.filterTagAria + ': ' + tagLabel);
    }

    document.getElementById('entryTitle').textContent = entry.title[lk];
    document.getElementById('entryStory').textContent = entry.story[lk];

    const altEl = document.getElementById('entryStoryAlt');
    if (state.bilingual) {
      altEl.textContent = entry.title[altKey] + ' — ' + entry.story[altKey];
      altEl.hidden = false;
    } else {
      altEl.hidden = true;
      altEl.textContent = '';
    }

    document.getElementById('entrySource').textContent = entry.source[lk] || '';
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
      searchBtn.setAttribute('href', 'https://www.google.com/search?q=' + encodeURIComponent(entry.query));
    }

    const isSaved = state.bookmarks.includes(entry.id);
    const bmBtn = document.getElementById('bookmarkBtn');
    if (bmBtn) {
      bmBtn.setAttribute('aria-pressed', String(isSaved));
      bmBtn.setAttribute('aria-label', isSaved ? t.bookmarkRemove : t.bookmarkAdd);
    }
    updatePrevButton();
  };

  const reduceMotion = typeof matchMedia === 'function' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!animate || !card || reduceMotion) {
    apply();
    return;
  }
  if (turnTimer) clearTimeout(turnTimer);
  card.classList.add('is-turning');
  turnTimer = setTimeout(() => {
    apply();
    card.classList.remove('is-turning');
  }, 110);
}

function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  const empty = document.getElementById('bookmarkEmpty');
  const count = document.getElementById('bookmarkCount');
  if (!list || !empty || !count) return;

  const t = messages[currentLang];
  const lk = textKey(currentLang);
  count.textContent = String(state.bookmarks.length);
  empty.hidden = state.bookmarks.length > 0;
  list.replaceChildren();

  for (const id of state.bookmarks) {
    const entry = ENTRY_BY_ID.get(id);
    if (!entry) continue;
    const li = document.createElement('li');
    li.className = 'bookmark-item';

    const jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'bookmark-jump';
    const title = document.createElement('strong');
    title.textContent = entry.title[lk];
    const sub = document.createElement('span');
    sub.textContent = entry.year + ' · ' + entry.source[lk];
    jump.append(title, sub);
    jump.addEventListener('click', () => {
      if (activeEntryId && activeEntryId !== id) {
        pushHistory(activeEntryId);
      }
      if (activeFilterTag && entry.tag !== activeFilterTag) {
        activeFilterTag = '';
        filteredDeck = [];
        filteredCursor = 0;
      }
      renderCard(entry, true);
      updateHash(id);
      const dlg = document.getElementById('helpDialog');
      if (dlg?.open) dlg.close();
    });

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'bookmark-del';
    del.textContent = '×';
    del.setAttribute('aria-label', t.bookmarkRemoveLabel + ' ' + entry.title[lk]);
    del.addEventListener('click', () => removeBookmark(id));

    li.append(jump, del);
    list.append(li);
  }
}

function updatePrefsUI() {
  const t = messages[currentLang];
  const soundBtn = document.getElementById('soundToggle');
  if (soundBtn) {
    soundBtn.setAttribute('aria-pressed', String(state.sound));
    soundBtn.textContent = state.sound ? t.soundOn : t.soundOff;
  }
  const biBtn = document.getElementById('bilingualToggle');
  if (biBtn) {
    biBtn.setAttribute('aria-pressed', String(state.bilingual));
    biBtn.textContent = state.bilingual ? t.bilingualBoth : t.bilingualSingle;
  }
}

function applyLanguage(lang) {
  currentLang = Object.hasOwn(messages, lang) ? lang : 'en';
  const t = messages[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appName;

  const titleEl = document.getElementById('appTitle');
  if (titleEl) titleEl.textContent = t.appName;

  const versionEl = document.getElementById('version');
  if (versionEl && typeof RELEASE === 'string') {
    versionEl.textContent = RELEASE + ' · Beta';
  }

  for (const el of document.querySelectorAll('[data-text]')) {
    const key = el.dataset.text;
    if (key && Object.hasOwn(t, key)) {
      el.textContent = t[key];
    }
  }

  const langSelect = document.getElementById('language');
  if (langSelect) {
    langSelect.setAttribute('aria-label', t.language);
    langSelect.value = state.lang;
  }
  const helpBtn = document.getElementById('help');
  if (helpBtn) helpBtn.setAttribute('aria-label', t.help);
  const closeBtn = document.getElementById('close');
  if (closeBtn) closeBtn.setAttribute('aria-label', t.close);
  const otherApps = document.getElementById('otherApps');
  if (otherApps) otherApps.setAttribute('aria-label', t.otherAppsAria);

  updateFeedbackLink();
  updatePrefsUI();
  renderBookmarks();

  const currentEntry = ENTRY_BY_ID.get(activeEntryId) || ENTRY_BY_ID.get(state.deck[state.cursor]) || ENTRIES[0];
  renderCard(currentEntry, false);
}

function populateLanguageSelect() {
  const select = document.getElementById('language');
  if (!select) return;
  select.replaceChildren();
  const autoOpt = document.createElement('option');
  autoOpt.value = '';
  autoOpt.dataset.text = 'auto';
  autoOpt.textContent = messages[currentLang].auto;
  select.append(autoOpt);
  for (const [code, dict] of Object.entries(messages)) {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = dict.name;
    select.append(opt);
  }
}

function updateHash(id) {
  if (!id || !ENTRY_BY_ID.has(id)) return;
  try {
    if (location.protocol !== 'file:') {
      history.replaceState(history.state, '', '#' + encodeURIComponent(id));
    } else {
      location.hash = encodeURIComponent(id);
    }
  } catch {
    // Ignore history restrictions.
  }
}

function drawNext() {
  if (!ENTRIES.length) return;
  const lastId = activeEntryId || state.deck[state.cursor];

  if (activeFilterTag && filteredDeck.length) {
    let nextIdx = filteredCursor + 1;
    if (nextIdx >= filteredDeck.length) {
      filteredDeck = shuffledIds(lastId, filteredDeck);
      nextIdx = 0;
      showToast(messages[currentLang].cycleDone);
    }
    filteredCursor = nextIdx;
    const nextEntry = ENTRY_BY_ID.get(filteredDeck[filteredCursor]) || ENTRIES[0];
    if (lastId && lastId !== nextEntry.id) pushHistory(lastId);
    playCardSound();
    renderCard(nextEntry, true);
    updateHash(nextEntry.id);
    return;
  }

  let nextCursor = state.cursor + 1;
  if (nextCursor >= state.deck.length) {
    state.deck = shuffledIds(lastId);
    nextCursor = 0;
    showToast(messages[currentLang].cycleDone);
  }
  if (state.deck.length > 1 && state.deck[nextCursor] === lastId) {
    nextCursor = (nextCursor + 1) % state.deck.length;
  }
  state.cursor = nextCursor;
  const nextEntry = ENTRY_BY_ID.get(state.deck[state.cursor]) || ENTRIES[0];
  if (lastId && lastId !== nextEntry.id) pushHistory(lastId);
  writeStorage();
  playCardSound();
  renderCard(nextEntry, true);
  updateHash(nextEntry.id);
}

function goPrevious() {
  if (!viewHistory.length) return;
  const prevId = viewHistory.pop();
  const prevEntry = ENTRY_BY_ID.get(prevId);
  updatePrevButton();
  if (!prevEntry) return;
  if (activeFilterTag && prevEntry.tag !== activeFilterTag) {
    activeFilterTag = '';
    filteredDeck = [];
    filteredCursor = 0;
  }
  playCardSound();
  renderCard(prevEntry, true);
  updateHash(prevEntry.id);
}

function toggleTagFilter() {
  const entry = ENTRY_BY_ID.get(activeEntryId);
  if (!entry) return;
  const t = messages[currentLang];
  if (activeFilterTag === entry.tag) {
    activeFilterTag = '';
    filteredDeck = [];
    filteredCursor = 0;
    renderCard(entry, false);
    showToast(t.filterOff);
    return;
  }
  activeFilterTag = entry.tag;
  const pool = state.deck.filter(id => ENTRY_BY_ID.get(id)?.tag === activeFilterTag);
  const currentPos = pool.indexOf(entry.id);
  if (currentPos > 0) {
    filteredDeck = [entry.id, ...pool.slice(0, currentPos), ...pool.slice(currentPos + 1)];
  } else {
    filteredDeck = pool;
  }
  filteredCursor = 0;
  renderCard(entry, false);
  const tagName = t['tag_' + activeFilterTag] || activeFilterTag;
  showToast(t.filterOn.replace('{tag}', tagName).replace('{count}', String(filteredDeck.length)));
}

function toggleBookmark() {
  if (!activeEntryId || !ENTRY_BY_ID.has(activeEntryId)) return;
  const idx = state.bookmarks.indexOf(activeEntryId);
  if (idx >= 0) {
    removeBookmark(activeEntryId);
  } else {
    state.bookmarks.unshift(activeEntryId);
    writeStorage();
    renderBookmarks();
    renderCard(ENTRY_BY_ID.get(activeEntryId), false);
    showToast(messages[currentLang].savedBookmark);
  }
}

function removeBookmark(id) {
  const idx = state.bookmarks.indexOf(id);
  if (idx < 0) return;
  state.bookmarks.splice(idx, 1);
  writeStorage();
  renderBookmarks();
  if (activeEntryId === id) {
    renderCard(ENTRY_BY_ID.get(activeEntryId), false);
  }
  showToast(messages[currentLang].removedBookmark, () => {
    if (!state.bookmarks.includes(id) && ENTRY_BY_ID.has(id)) {
      state.bookmarks.splice(Math.min(idx, state.bookmarks.length), 0, id);
      writeStorage();
      renderBookmarks();
      if (activeEntryId === id) {
        renderCard(ENTRY_BY_ID.get(activeEntryId), false);
      }
    }
  });
}

function copyFallback(text) {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function buildShareURL(entry) {
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    const url = new URL(location.href);
    url.hash = encodeURIComponent(entry.id);
    return url.href;
  }
  return 'https://peterkuo.github.io/serendipity-log/#' + encodeURIComponent(entry.id);
}

async function shareCurrentCard() {
  const entry = ENTRY_BY_ID.get(activeEntryId);
  if (!entry) return;
  updateHash(entry.id);
  const url = buildShareURL(entry);
  const lk = textKey(currentLang);
  const text = '[' + entry.year + '] ' + entry.title[lk] + ' — ' + entry.story[lk];
  const bundle = text + '\n' + url;

  if (navigator.share) {
    try {
      await navigator.share({ title: messages[currentLang].appName, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(bundle);
      showToast(messages[currentLang].copied);
      return;
    } catch {
      // Fall through to execCommand fallback.
    }
  }
  if (copyFallback(bundle)) {
    showToast(messages[currentLang].copied);
  } else {
    showToast(messages[currentLang].shareFailed);
  }
}

async function handleOfflineSearch(event) {
  if (navigator.onLine !== false) return;
  event.preventDefault();
  const entry = ENTRY_BY_ID.get(activeEntryId);
  const query = entry?.query || '';
  let copied = false;
  if (query && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(query);
      copied = true;
    } catch {
      copied = copyFallback(query);
    }
  } else if (query) {
    copied = copyFallback(query);
  }
  showToast(copied ? messages[currentLang].offlineSearch : messages[currentLang].offlineSearchNoCopy);
}

function readHashEntry() {
  try {
    const raw = decodeURIComponent((location.hash || '').replace(/^#/, '')).trim();
    if (raw && ENTRY_BY_ID.has(raw)) return ENTRY_BY_ID.get(raw);
  } catch {
    // Ignore malformed hash.
  }
  return null;
}

function showErrorEscape() {
  const banner = document.getElementById('errorBanner');
  if (banner) banner.hidden = false;
}

function bindEvents() {
  document.getElementById('prevBtn')?.addEventListener('click', goPrevious);
  document.getElementById('nextBtn')?.addEventListener('click', drawNext);
  document.getElementById('cardTag')?.addEventListener('click', toggleTagFilter);
  document.getElementById('searchBtn')?.addEventListener('click', handleOfflineSearch);
  document.getElementById('shareBtn')?.addEventListener('click', shareCurrentCard);
  document.getElementById('bookmarkBtn')?.addEventListener('click', toggleBookmark);

  document.getElementById('help')?.addEventListener('click', () => {
    renderBookmarks();
    const dlg = document.getElementById('helpDialog');
    if (dlg && !dlg.open) dlg.showModal();
  });

  document.getElementById('helpDialog')?.addEventListener('click', event => {
    const dlg = event.currentTarget;
    if (event.target === dlg) dlg.close();
  });

  document.getElementById('language')?.addEventListener('change', event => {
    const chosen = event.currentTarget.value;
    state.lang = chosen && Object.hasOwn(messages, chosen) ? chosen : '';
    writeStorage();
    applyLanguage(resolveLanguage());
  });

  document.getElementById('soundToggle')?.addEventListener('click', () => {
    state.sound = !state.sound;
    writeStorage();
    updatePrefsUI();
    if (state.sound) playCardSound();
  });

  document.getElementById('bilingualToggle')?.addEventListener('click', () => {
    state.bilingual = !state.bilingual;
    writeStorage();
    updatePrefsUI();
    const entry = ENTRY_BY_ID.get(activeEntryId);
    if (entry) renderCard(entry, false);
  });

  document.getElementById('toastUndo')?.addEventListener('click', () => {
    if (typeof undoAction === 'function') {
      const fn = undoAction;
      hideToast();
      fn();
    }
  });

  document.getElementById('errorReload')?.addEventListener('click', () => location.assign(location.href));
  document.getElementById('errorReset')?.addEventListener('click', () => {
    resetSettingsKeepBookmarks();
    location.assign(location.href);
  });

  window.addEventListener('hashchange', () => {
    const target = readHashEntry();
    if (target && target.id !== activeEntryId) {
      if (activeEntryId) pushHistory(activeEntryId);
      if (activeFilterTag && target.tag !== activeFilterTag) {
        activeFilterTag = '';
        filteredDeck = [];
        filteredCursor = 0;
      }
      renderCard(target, true);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  });

  window.addEventListener('pagehide', closeAudioQuietly);

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const dlg = document.getElementById('helpDialog');

    if (event.key === '?' || (event.shiftKey && event.key === '/')) {
      event.preventDefault();
      if (dlg?.open) dlg.close();
      else { renderBookmarks(); dlg?.showModal(); }
      return;
    }
    if (dlg?.open) return;

    if (event.key === 'ArrowRight' || event.key === ' ') {
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      drawNext();
    } else if (event.key === 'ArrowLeft') {
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      goPrevious();
    } else if (event.key === 'p' || event.key === 'P') {
      event.preventDefault();
      goPrevious();
    } else if (event.key === 'n' || event.key === 'N') {
      event.preventDefault();
      drawNext();
    } else if (event.key === 'b' || event.key === 'B') {
      event.preventDefault();
      toggleBookmark();
    } else if (event.key === 's' || event.key === 'S') {
      event.preventDefault();
      shareCurrentCard();
    }
  });

  window.addEventListener('error', showErrorEscape);
  window.addEventListener('unhandledrejection', showErrorEscape);
}

function init() {
  loadState();
  currentLang = resolveLanguage();
  populateLanguageSelect();

  const hashed = readHashEntry();
  if (hashed) {
    activeEntryId = hashed.id;
  } else {
    activeEntryId = state.deck[state.cursor] || ENTRIES[0]?.id || '';
  }

  applyLanguage(currentLang);
  bindEvents();
}

init();
