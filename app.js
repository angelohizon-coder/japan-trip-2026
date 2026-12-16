const days = (window.tripDays || []).slice().sort((first, second) => first.day - second.day);
const resources = window.tripResources || [];
const mapViewer = 'https://www.google.com/maps/d/viewer?mid=1ENBaOTknTgA7a-LNRq36QwdZgHNCiIo';
const dayList = document.querySelector('#day-list');
const dateList = document.querySelector('#date-list');
const dateSelect = document.querySelector('#date-select');
const previousDate = document.querySelector('#previous-date');
const nextDate = document.querySelector('#next-date');
const tripMenu = document.querySelector('#trip-menu');
const stopList = document.querySelector('#stop-list');
const menuStop = document.querySelector('#menu-stop');
const dayPanels = new Map();
const dateAnchors = new Map();
const progressControls = new Map();
const priorityLabels = new Map();
const progressStorage = 'japan-trip-2026.activity-progress';
const noteStoragePrefix = 'japan-trip-2026.activity-note:';
const noteViews = new Map();
const activityProgress = readProgress();
let selected = days[0]?.day;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function tripDate(day, weekday = 'long') {
  return new Intl.DateTimeFormat('en', { weekday, month: 'short', day: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(2026, 11, day)));
}

function addList(parent, items, className = '') {
  if (!items?.length) return;
  const list = element('ul', className);
  for (const item of items) list.append(element('li', '', item));
  parent.append(list);
}

function externalLink(label, url, className) {
  if (!url || !/^https?:\/\//i.test(url)) return null;
  const anchor = element('a', className, label);
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  return anchor;
}

function isMap(link) {
  return /google\.[^/]+\/maps(?:\/|\?)|goo\.gl\/maps|maps\.app\.goo\.gl/i.test(link.url);
}

function addLinks(parent, links) {
  if (!links?.length) return;
  const list = element('div', 'links');
  const sorted = [...links].sort((first, second) => Number(isMap(second)) - Number(isMap(first)));
  const seen = new Set();
  for (const link of sorted) {
    if (seen.has(link.url)) continue;
    seen.add(link.url);
    const label = isMap(link) && !/my maps|google maps/i.test(link.label) ? `${link.label} · Google Maps` : link.label;
    const local = /^#[\w-]+$/.test(link.url);
    const anchor = local ? element('a', 'linked', label) : externalLink(label, link.url, isMap(link) ? 'linked linked-map' : 'linked');
    if (anchor) {
      if (local) anchor.href = link.url;
      const arrow = element('span', 'link-arrow', local ? '›' : '↗');
      arrow.setAttribute('aria-hidden', 'true');
      anchor.append(arrow);
      list.append(anchor);
    }
  }
  if (list.childElementCount) parent.append(list);
}

function statusBadge(status) {
  return element('span', `status status-${status.toLowerCase().replaceAll(' ', '-')}`, status);
}

function notePanel(note) {
  const details = element('details', 'note');
  const summary = element('summary', '', note.title);
  if (note.status) summary.append(statusBadge(note.status));
  const body = element('div', 'note-body');
  if (note.text) body.append(element('p', '', note.text));
  addList(body, note.items, 'plain-list');
  addLinks(body, note.links);
  details.append(summary, body);
  return details;
}

function addCredit(parent, photo) {
  const credit = element('span', 'credit');
  const author = externalLink(photo.author, photo.creditUrl);
  const license = externalLink(photo.license, photo.licenseUrl);
  if (photo.author) credit.append(author || photo.author);
  if (photo.author && photo.license) credit.append(' · ');
  if (photo.license) credit.append(license || photo.license);
  if (photo.crop) credit.append(` · ${photo.crop}`);
  if (credit.childNodes.length) parent.append(credit);
}

function addGallery(panel, photos) {
  if (!photos?.length) return;
  const gallery = element('section', 'day-section');
  gallery.id = `${panel.id}-photos`;
  gallery.append(element('h3', '', 'Photos'));
  const grid = element('div', 'gallery');
  for (const photo of photos) {
    const figure = element('figure');
    const img = element('img');
    img.src = `./${photo.src}`;
    img.alt = photo.alt || photo.caption;
    img.loading = 'lazy';
    img.decoding = 'async';
    const caption = element('figcaption');
    caption.append(element('span', 'photo-title', photo.caption));
    if (photo.description) caption.append(element('span', 'photo-description', photo.description));
    addCredit(caption, photo);
    addLinks(caption, [
      ...(photo.mapUrl ? [{ label: photo.mapLabel || 'Map', url: photo.mapUrl }] : []),
      ...(photo.links || [])
    ]);
    figure.append(img, caption);
    grid.append(figure);
  }
  gallery.append(grid);
  panel.append(gallery);
}

function activityKey(event, day) {
  const nextDay = day === 28 && /^≈?00:\d{2}/.test(event.time) && days.find(entry => entry.day === 29)?.timeline.some(item =>
    item.time === event.time && item.title === event.title);
  return JSON.stringify([event.progressDay ?? (nextDay ? 29 : day), event.progressTime || event.time, event.progressTitle || event.title]);
}

function itineraryStopNumber(event, index) {
  return event.stopNumber ?? index + 1;
}

function readProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(progressStorage));
    const progress = new Map(Object.entries(stored || {}).filter(([, state]) => state === 'done' || state === 'skipped'));
    for (const event of days.find(day => day.day === 29)?.timeline || []) {
      const previousKey = JSON.stringify([28, event.time, event.title]);
      const currentKey = activityKey(event, 28);
      if (previousKey === currentKey || !progress.has(previousKey)) continue;
      if (!progress.has(currentKey)) progress.set(currentKey, progress.get(previousKey));
      progress.delete(previousKey);
    }
    return progress;
  } catch {
    return new Map();
  }
}

function showProgress(control, state) {
  control.card.dataset.progress = state;
  control.done.setAttribute('aria-pressed', String(state === 'done'));
  control.skipped.setAttribute('aria-pressed', String(state === 'skipped'));
}

function showPriorityProgress(label, state) {
  label.hidden = !state;
  label.textContent = state === 'done' ? 'Done' : state === 'skipped' ? 'Skipped' : '';
  label.dataset.progress = state;
}

const progressUndo = document.querySelector('#progress-undo');
const progressAnnouncement = document.querySelector('#progress-announcement');
let pendingUndo;

function syncProgress(key) {
  const controls = progressControls.get(key) || [];
  const state = activityProgress.get(key) || '';
  for (const control of controls) showProgress(control, state);
  for (const label of priorityLabels.get(key) || []) showPriorityProgress(label, state);
  for (const update of new Set(controls.map(control => control.updateTimeline))) update(key);
  document.dispatchEvent(new Event('trip-progress'));
  try {
    localStorage.setItem(progressStorage, JSON.stringify(Object.fromEntries(activityProgress)));
  } catch {
    // Keep progress available for this visit when browser storage is disabled.
  }
}

function closeProgressUndo() {
  clearTimeout(pendingUndo?.timer);
  const restoreFocus = progressUndo.contains(document.activeElement);
  const previousFocus = pendingUndo?.focusTarget;
  pendingUndo = undefined;
  progressUndo.hidden = true;
  if (restoreFocus) {
    const target = previousFocus?.getClientRects().length ? previousFocus :
      document.querySelector('.day-panel:not([hidden]) .day-title');
    target?.focus({ preventScroll: true });
  }
}

document.querySelector('#dismiss-progress-undo').addEventListener('click', closeProgressUndo);
document.querySelector('#undo-progress-change').addEventListener('click', () => {
  if (!pendingUndo) return;
  const { key, previous } = pendingUndo;
  activityProgress.clear();
  for (const [activity, state] of previous) activityProgress.set(activity, state);
  syncProgress(key);
  closeProgressUndo();
  progressAnnouncement.textContent = 'Progress change undone';
});

function addProgress(card, actions, event, key, updateTimeline) {
  const group = element('div', 'activity-progress');
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', `Progress for ${event.title}`);
  const done = element('button', 'progress-button', 'Done');
  const skipped = element('button', 'progress-button', 'Skipped');
  const control = { card, done, skipped, updateTimeline };
  const controls = progressControls.get(key) || [];
  controls.push(control);
  progressControls.set(key, controls);

  for (const [button, state, symbol] of [[done, 'done', '✓'], [skipped, 'skipped', '–']]) {
    button.type = 'button';
    const mark = element('span', 'progress-mark', symbol);
    mark.setAttribute('aria-hidden', 'true');
    button.prepend(mark);
    button.addEventListener('click', () => {
      const previous = new Map(activityProgress);
      const next = activityProgress.get(key) === state ? '' : state;
      activityProgress.delete(key);
      if (next) activityProgress.set(key, next);
      syncProgress(key);
      clearTimeout(pendingUndo?.timer);
      const timer = setTimeout(() => {
        if (!progressUndo.matches(':focus-within, :hover')) closeProgressUndo();
      }, 10000);
      pendingUndo = { key, previous, focusTarget: document.activeElement, timer };
      const message = next === 'done' ? 'Marked done' : next === 'skipped' ? 'Marked skipped' : 'Activity reopened';
      document.querySelector('#progress-undo-message').textContent = message;
      progressAnnouncement.textContent = `${event.title}. ${message}. Undo available.`;
      progressUndo.hidden = false;
    });
    group.append(button);
  }

  showProgress(control, activityProgress.get(key) || '');
  actions.append(group);
}

function addActivityNote(card, actions, event, key) {
  const storageKey = noteStoragePrefix + key;
  const note = element('div', 'activity-note');
  note.hidden = true;
  const preview = element('p', 'activity-note-text');
  note.append(element('strong', '', 'My note'), preview);

  const toggle = element('button', 'activity-note-toggle');
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'false');
  const editor = element('form', 'activity-note-editor');
  editor.id = `${card.id}-note-editor`;
  editor.hidden = true;
  toggle.setAttribute('aria-controls', editor.id);
  const input = element('textarea');
  input.id = `${card.id}-note`;
  input.rows = 3;
  input.maxLength = 1000;
  const label = element('label', '', 'My note');
  label.htmlFor = input.id;
  const hint = element('p', 'activity-note-hint');
  hint.id = `${input.id}-hint`;
  input.setAttribute('aria-describedby', hint.id);
  const error = element('p', 'activity-note-error');
  error.setAttribute('role', 'alert');
  const buttons = element('div', 'activity-note-buttons');
  const save = element('button', '', 'Save note');
  save.type = 'submit';
  const cancel = element('button', '', 'Cancel');
  cancel.type = 'button';
  buttons.append(save, cancel);
  editor.append(label, input, hint, error, buttons);

  function render(value) {
    const action = value ? 'Edit note' : 'Add note';
    toggle.textContent = action;
    toggle.setAttribute('aria-label', `${action} for ${event.title}`);
    preview.textContent = value;
    note.hidden = !value || !editor.hidden;
    hint.textContent = value
      ? 'Saved in this browser. To remove the note, clear the text and save.'
      : 'Saved only in this browser.';
  }

  function closeEditor() {
    editor.hidden = true;
    note.hidden = !preview.textContent;
    toggle.setAttribute('aria-expanded', 'false');
    error.textContent = '';
    toggle.focus();
  }

  toggle.addEventListener('click', () => {
    if (!editor.hidden) {
      closeEditor();
      return;
    }
    input.value = preview.textContent;
    editor.hidden = false;
    note.hidden = true;
    toggle.setAttribute('aria-expanded', 'true');
    input.focus();
    editor.scrollIntoView({ block: 'nearest' });
  });
  cancel.addEventListener('click', closeEditor);
  editor.addEventListener('submit', submission => {
    submission.preventDefault();
    const value = input.value.trim();
    try {
      if (value) localStorage.setItem(storageKey, value);
      else localStorage.removeItem(storageKey);
    } catch {
      error.textContent = 'This browser couldn’t save your note. You can copy the text before closing.';
      return;
    }
    for (const update of noteViews.get(storageKey)) update(value);
    closeEditor();
  });

  const views = noteViews.get(storageKey) || [];
  views.push(render);
  noteViews.set(storageKey, views);
  try {
    render(localStorage.getItem(storageKey) || '');
  } catch {
    render('');
  }
  actions.append(toggle);
  card.append(note, editor);
}

window.addEventListener('storage', event => {
  if (event.storageArea !== localStorage) return;
  for (const [storageKey, views] of noteViews) {
    if (event.key === storageKey || event.key === null) {
      for (const render of views) render(event.newValue || '');
    }
  }
});

function jumpToStop(id) {
  const card = document.getElementById(id);
  if (!card) return;
  const hash = `#${id}`;
  if (window.location.hash !== hash) window.location.hash = hash;
  scrollToTarget(card);
  card.focus({ preventScroll: true });
}

function scrollToTarget(target) {
  if (!target) return;
  const details = target.closest('details');
  if (details) details.open = true;
  target.scrollIntoView({ block: 'start' });
}

function timelineToolbar(stops, id, resume) {
  const toolbar = element('div', 'timeline-toolbar');
  const jump = element('div', 'timeline-jump');
  const label = element('label', '', 'Jump to a stop');
  const select = element('select');
  select.id = `${id}-stop-picker`;
  label.htmlFor = select.id;
  const prompt = element('option', '', 'Choose a stop');
  prompt.value = '';
  select.append(prompt);
  for (const { event, stopId } of stops) {
    const option = element('option', '', `${event.time} · ${event.title}`);
    option.value = stopId;
    select.append(option);
  }
  select.addEventListener('change', () => {
    const stopId = select.value;
    if (!stopId) return;
    select.value = '';
    jumpToStop(stopId);
  });
  jump.append(label, select);
  const browse = element('button', 'browse-timeline', 'Browse stops');
  browse.type = 'button';
  browse.setAttribute('aria-haspopup', 'dialog');
  browse.setAttribute('aria-controls', stopList.id);
  browse.addEventListener('click', () => openStopList(id));
  jump.append(browse);

  const progress = element('div', 'timeline-progress');
  const count = element('p', 'timeline-count');
  count.setAttribute('role', 'status');
  const firstUnmarked = element('button', 'timeline-first-unmarked', 'First unmarked');
  firstUnmarked.type = 'button';
  firstUnmarked.addEventListener('click', () => {
    const stop = stops.find(({ key }) => !activityProgress.has(key));
    if (stop) jumpToStop(stop.stopId);
  });

  function update() {
    const done = stops.filter(({ key }) => activityProgress.get(key) === 'done').length;
    const skipped = stops.filter(({ key }) => activityProgress.get(key) === 'skipped').length;
    count.textContent = `${done} done · ${skipped} skipped · ${stops.length} stops`;
    firstUnmarked.disabled = done + skipped === stops.length;
    if (resume) {
      const next = stops.find(stop => !activityProgress.has(stop.key));
      resume.hidden = !done && !skipped;
      resume.href = next ? `#${next.stopId}` : `#${id}-finished`;
      resume.replaceChildren(
        element('span', '', next ? `First unmarked · ${stops.length - done - skipped} left` : 'Day complete'),
        element('strong', '', next ? `${next.event.time} · ${next.event.title}` : `${done} done · ${skipped} skipped`)
      );
    }
  }

  progress.append(count, firstUnmarked);
  toolbar.append(jump, progress);
  update();
  return { toolbar, update };
}

function eventList(timeline, id, activityDay, resume) {
  const priorityStops = new Map((window.tripPriorities?.[activityDay] || []).map(entry => [entry.stop, entry]));
  const isDayTimeline = id === `dec-${activityDay}`;
  const weather = window.tripWeatherTimeline?.(activityDay);
  const stops = timeline.map((event, index) => {
    const number = itineraryStopNumber(event, index);
    const stopId = `${id}-stop-${number}`;
    const card = element('li', 'event');
    card.id = stopId;
    card.tabIndex = -1;
    return { event, number, key: activityKey(event, activityDay), stopId, card };
  }).sort((first, second) => {
    // An added stop can be displayed earlier without changing the published links.
    const firstPosition = first.event.afterStop ?? first.number;
    const secondPosition = second.event.afterStop ?? second.number;
    return firstPosition - secondPosition;
  });
  const stopsByKey = new Map(stops.map(stop => [stop.key, stop]));
  const { toolbar, update } = timelineToolbar(stops, id, resume);
  const events = element('ol', 'timeline');
  const finished = element('details', 'finished-activities');
  finished.id = `${id}-finished`;
  const finishedSummary = element('summary', 'finished-summary');
  const finishedEvents = element('ol', 'timeline finished-timeline');
  finished.append(finishedSummary, finishedEvents);

  function updateFinishedCount() {
    const count = finishedEvents.childElementCount;
    finished.hidden = count === 0;
    if (!count) finished.open = false;
    finishedSummary.textContent = `Done & skipped (${count})`;
  }

  function updateTimeline(key) {
    const stop = stopsByKey.get(key);
    const { card } = stop;
    const marked = activityProgress.has(key);
    const destination = marked ? finishedEvents : events;
    const markedKeys = [...activityProgress.keys()].filter(activity => stopsByKey.has(activity));
    const following = marked ? stopsByKey.get(markedKeys[markedKeys.indexOf(key) + 1])?.card :
      stops.slice(stops.indexOf(stop) + 1).find(next => !activityProgress.has(next.key))?.card;

    if (card.parentElement !== destination || card.nextElementSibling !== (following || null)) {
      const neighbor = card.nextElementSibling || card.previousElementSibling;
      const hadFocus = card.contains(document.activeElement);
      destination.insertBefore(card, following || null);
      updateFinishedCount();
      if (hadFocus) {
        const focusTarget = neighbor || (marked && !finished.open ? finishedSummary : card);
        focusTarget.focus({ preventScroll: true });
        focusTarget.scrollIntoView({ block: 'nearest' });
      }
    }
    update();
  }

  for (const { event, number, key, card } of stops) {
    const meta = element('div', 'event-meta');
    meta.append(element('span', 'event-time', event.time));
    if (event.mode) meta.append(element('span', 'event-mode', event.mode));
    if (event.status) meta.append(statusBadge(event.status));
    const priority = isDayTimeline ? priorityStops.get(number) : undefined;
    if (priority) {
      card.classList.add('event-priority');
      meta.append(statusBadge(priority.type.startsWith('If ') ? priority.type : 'Must do'));
    }
    card.append(meta, element('h4', '', event.title));
    const forecast = weather?.addStop(event);
    if (forecast) card.append(forecast);
    addList(card, displayDetails(event), 'event-details');
    addLinks(card, event.links);
    const actions = element('div', 'event-actions');
    card.append(actions);
    addProgress(card, actions, event, key, updateTimeline);
    addActivityNote(card, actions, event, key);
    if (!activityProgress.has(key)) events.append(card);
  }
  for (const key of activityProgress.keys()) {
    const stop = stopsByKey.get(key);
    if (stop) finishedEvents.append(stop.card);
  }
  updateFinishedCount();
  const section = document.createDocumentFragment();
  if (weather) {
    weather.render();
    section.append(weather.guide);
  }
  section.append(toolbar, events, finished);
  return section;
}

function displayDetails(event) {
  const linkLabels = new Set((event.links || []).map(link => link.label));
  return (event.details || []).map(text => {
    // The itinerary sometimes appends a list of link captions after the last sentence.
    const end = text.lastIndexOf('. ');
    if (end >= 0 && text.slice(end + 2).split(/\s*·\s*/).every(label => linkLabels.has(label))) {
      text = text.slice(0, end + 1);
    }
    if (text === event.title || text === event.title + '.') return '';
    return text.startsWith(event.title + '. ') ? text.slice(event.title.length + 2) : text;
  }).filter(Boolean);
}

function glanceStopLink(id, stop, className) {
  const link = element('a', className);
  const target = `${id}-stop-${stop}`;
  link.href = `#${target}`;
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (id !== `dec-${selected}`) setDate(Number(id.slice(4)));
    jumpToStop(target);
  });
  return link;
}

function glanceCard(title, type, entries, id) {
  const card = element('div', `glance-card glance-${type}`);
  card.append(element('h4', '', title));
  const list = element('ul', 'glance-list');
  for (const entry of entries) {
    const row = element('li', 'glance-row');
    if (type === 'route') {
      const heading = [
        element('span', 'glance-time', entry.time),
        element('span', 'glance-title', entry.title)
      ];
      if (entry.detail) {
        const leg = element('details', 'glance-leg');
        const summary = element('summary', 'glance-leg-heading');
        summary.append(...heading);
        leg.append(summary, element('p', 'glance-detail', entry.detail));
        row.append(leg);
      } else {
        const summary = element('div', 'glance-leg-heading');
        summary.append(...heading);
        row.append(summary);
      }
      list.append(row);
      continue;
    }
    const copy = element('span', 'glance-copy');
    if (entry.time) copy.append(element('span', 'glance-time', entry.time));
    copy.append(element('span', 'glance-title', entry.title));
    if (entry.status) copy.append(statusBadge(entry.status));
    if (entry.detail) copy.append(element('span', 'glance-detail', entry.detail));
    const link = glanceStopLink(id, entry.stop, 'glance-entry-link');
    const arrow = element('span', 'glance-entry-arrow', '›');
    arrow.setAttribute('aria-hidden', 'true');
    link.append(copy, arrow);
    row.append(link);

    for (const related of entry.related || []) {
      const relatedLink = glanceStopLink(related.day ? `dec-${related.day}` : id, related.stop, 'glance-related-link');
      relatedLink.textContent = related.label;
      row.append(relatedLink);
    }

    list.append(row);
  }
  card.append(list);
  return card;
}

function atAGlance(day, id) {
  const section = element('section', 'day-section day-glance');
  section.id = `${id}-glance`;
  section.append(element('h3', '', 'At a glance'));
  const weather = window.tripWeatherSection?.(day.day);
  if (weather) section.append(weather);
  const grid = element('div', 'glance-grid');
  grid.append(
    glanceCard('Main route', 'route', day.glance.route, id),
    glanceCard('Key times', 'timed', day.glance.timed, id),
    glanceCard('Reservations', 'reservations', day.glance.reservations, id),
    glanceCard('Must-visit stops', 'stops', day.glance.stops, id)
  );
  section.append(grid);
  const timelineLink = element('a', 'glance-timeline-link', 'Full timeline ↓');
  timelineLink.href = `#${id}-timeline`;
  section.append(timelineLink);
  return section;
}

function dailyPriorities(day, id) {
  const priorities = window.tripPriorities?.[day.day] || [];
  if (!priorities.length) return null;

  const section = element('section', 'daily-priorities');
  section.id = `${id}-must-do`;
  const title = element('h3', '', 'Must do');
  title.id = `${section.id}-title`;
  title.tabIndex = -1;
  section.setAttribute('aria-labelledby', title.id);
  const list = element('ul', 'daily-priority-list');
  for (const priority of priorities) {
    const event = day.timeline.find((item, index) => itineraryStopNumber(item, index) === priority.stop);
    if (!event) continue;
    const row = element('li');
    const link = glanceStopLink(id, priority.stop, 'daily-priority-link');
    const copy = element('span', 'daily-priority-copy');
    copy.append(element('strong', '', priority.title));
    if (priority.type !== 'Main stop') copy.append(statusBadge(priority.type));
    const mark = element('span', 'daily-priority-state');
    const key = activityKey(event, day.day);
    const labels = priorityLabels.get(key) || [];
    labels.push(mark);
    priorityLabels.set(key, labels);
    showPriorityProgress(mark, activityProgress.get(key) || '');
    copy.append(mark);
    if (priority.detail) copy.append(element('span', 'daily-priority-detail', priority.detail));
    const arrow = element('span', 'daily-priority-arrow', '›');
    arrow.setAttribute('aria-hidden', 'true');
    link.append(element('span', 'daily-priority-time', priority.time), copy, arrow);
    row.append(link);
    list.append(row);
  }
  section.append(title, list);
  const shortcut = window.tripShortcuts?.[day.day];
  if (shortcut) {
    const link = glanceStopLink(id, shortcut.stop, 'day-shortcut');
    link.append(element('strong', '', 'Short on time? '), shortcut.text);
    section.append(link);
  }
  return section;
}

function todayInJapan() {
  const date = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
  return days.find(entry => date <= `2026-12-${entry.day}`) || days.at(-1);
}

function todayButton() {
  const button = element('button', 'today-button', 'Today');
  button.type = 'button';
  button.title = 'Open the Must do list for today in Japan';
  button.addEventListener('click', () => {
    const day = todayInJapan();
    if (!day) return;
    const hash = `#dec-${day.day}-must-do`;
    const focusPriorities = () => document.getElementById(`${hash.slice(1)}-title`)?.focus({ preventScroll: true });
    if (window.location.hash === hash) {
      applyHash();
      focusPriorities();
    } else {
      window.addEventListener('hashchange', focusPriorities, { once: true });
      window.location.hash = hash;
    }
  });
  return button;
}

function itineraryPanel(day, index) {
  const id = `dec-${day.day}`;
  const panel = element('article', 'day-panel');
  panel.id = id;
  panel.setAttribute('aria-labelledby', `${id}-title`);
  panel.hidden = true;
  const header = element('header', 'day-header');
  const dateRow = element('div', 'day-heading-date');
  dateRow.append(element('p', 'section-kicker', `${tripDate(day.day)} · Day ${index + 1} of ${days.length}`), todayButton());
  header.append(dateRow);
  const title = element('h2', 'day-title', day.title);
  title.id = `${id}-title`;
  title.tabIndex = -1;
  header.append(title);
  const jump = element('nav', 'day-jumps');
  jump.setAttribute('aria-label', 'On this day');
  const shortcuts = [['timeline', 'Timeline'], ['glance', 'At a glance']];
  if (window.tripWeatherSection && window.tripWeather.days[day.day]?.length) shortcuts.push(['weather', 'Weather']);
  shortcuts.push(['notes', 'Notes']);
  if (window.tripGalleries?.[day.day]?.length) shortcuts.push(['photos', 'Photos']);
  for (const [part, label] of shortcuts) {
    const anchor = element('a', '', label);
    anchor.href = `#${id}-${part}`;
    jump.append(anchor);
  }
  const resume = element('a', 'day-resume');
  header.append(jump, resume);
  const priorities = dailyPriorities(day, id);
  if (priorities) header.append(priorities);
  panel.append(header);

  panel.append(atAGlance(day, id));

  const timeline = element('section', 'day-section');
  timeline.id = `${id}-timeline`;
  timeline.append(element('h3', '', 'Detailed timeline'));
  timeline.append(element('p', 'time-guide', 'Times are local unless marked. JST is Japan time, PHT is Philippine time, P means platform, and ≈ means estimated.'));
  timeline.append(eventList(day.timeline, id, day.day, resume));
  panel.append(timeline);

  const notes = element('section', 'day-section');
  notes.id = `${id}-notes`;
  notes.append(element('h3', '', 'Notes and backups'));
  for (const [index, note] of day.notes.entries()) {
    const detail = notePanel(note);
    detail.id = `${id}-notes-${index + 1}`;
    notes.append(detail);
  }
  panel.append(notes);
  addGallery(panel, window.tripGalleries?.[day.day]);
  return panel;
}

function setDate(day) {
  const index = days.findIndex(entry => entry.day === day);
  if (index < 0) return;
  if (!dayPanels.has(day)) {
    const panel = itineraryPanel(days[index], index);
    dayList.append(panel);
    dayPanels.set(day, panel);
  }
  if (selected !== day) dayPanels.get(selected)?.setAttribute('hidden', '');
  selected = day;
  dayPanels.get(day).hidden = false;
  for (const [number, anchor] of dateAnchors) {
    if (number === day) anchor.setAttribute('aria-current', 'date');
    else anchor.removeAttribute('aria-current');
  }
  dateSelect.value = String(day);
  previousDate.disabled = index <= 0;
  nextDate.disabled = index < 0 || index >= days.length - 1;
}

function applyHash() {
  if (tripMenu.open) tripMenu.close();
  if (stopList.open) stopList.close();
  const requested = window.location.hash.slice(1);
  const hash = window.tripStopRedirects?.get(requested) || requested;
  if (hash !== requested) history.replaceState(history.state, '', `#${hash}`);
  const match = /^dec-(\d{2})(?:-|$)/.exec(hash);
  const day = match ? Number(match[1]) : null;
  if (dateAnchors.has(day)) {
    setDate(day);
    const target = document.getElementById(hash) || dayPanels.get(day);
    scrollToTarget(target);
  } else {
    if (currentTimeline() === 'haneda-route') setDate(28);
    else if (!hash || !dayPanels.size) setDate(todayInJapan().day);
    if (hash) scrollToTarget(document.getElementById(hash));
  }
}

function chooseDate(day) {
  const hash = `#dec-${day}`;
  if (window.location.hash === hash) applyHash();
  else window.location.hash = hash;
}

function switchDate(direction) {
  const index = days.findIndex(entry => entry.day === selected);
  const next = days[index + direction];
  if (next) chooseDate(next.day);
}

for (const day of days) {
  const anchor = element('a', 'date-chip');
  anchor.href = `#dec-${day.day}`;
  const weekday = tripDate(day.day, 'short').split(',')[0];
  anchor.setAttribute('aria-label', `${tripDate(day.day)}, ${day.title}`);
  anchor.append(element('span', 'chip-weekday', weekday), element('span', 'chip-day', day.day));
  dateAnchors.set(day.day, anchor);
  dateList.append(anchor);
  const option = element('option', '', tripDate(day.day, 'short'));
  option.value = day.day;
  dateSelect.append(option);
}

const mastheadMap = document.querySelector('#masthead-map');
mastheadMap.href = mapViewer;
const quick = document.querySelector('#quick-links');
for (const [label, hash, icon] of [['Bookings', 'bookings', '✓'], ['Budget', 'budget', '¥'], ['Shopping', 'shopping', '+'], ['Haneda route', 'haneda-route', '↗']]) {
  const anchor = element('a', 'quick-link');
  anchor.href = `#${hash}`;
  const mark = element('span', 'quick-icon', icon);
  mark.setAttribute('aria-hidden', 'true');
  anchor.append(mark, label);
  quick.append(anchor);
}
const quickMap = externalLink('Google My Maps ↗', mapViewer, 'quick-link quick-map');
quick.append(quickMap);

function currentTimeline() {
  return /^#haneda-route($|-stop-|-finished$)/.test(location.hash) ? 'haneda-route' : `dec-${selected}`;
}

function openStopList(id) {
  // Use the rendered order so optional insertions and progress match the timeline.
  const cards = [...document.getElementById(id).querySelectorAll('.event')];
  const filters = document.querySelector('#stop-filters');
  const results = document.querySelector('#stop-results');
  const title = id === 'haneda-route' ? 'Haneda route' : tripDate(selected, 'short');
  document.querySelector('#stop-list-title').textContent = title;
  filters.replaceChildren();

  function showStops(button, matches, phrases) {
    for (const filter of filters.children) filter.setAttribute('aria-pressed', String(filter === button));
    const rows = matches.map(card => {
      const item = element(phrases ? 'button' : 'a', 'stop-result');
      if (phrases) {
        item.type = 'button';
        item.setAttribute('aria-haspopup', 'dialog');
        item.addEventListener('click', () => card.querySelector('.travel-staff-inline').click());
      } else {
        item.href = `#${card.id}`;
        item.addEventListener('click', event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          stopList.close();
          jumpToStop(card.id);
        });
      }
      const time = element('span', 'stop-time', card.querySelector('.event-time').textContent);
      const text = element('span', 'stop-title', card.querySelector('h4').textContent);
      const status = card.querySelector('.status:not(.status-planned)');
      if (card.dataset.progress) {
        text.append(statusBadge(card.dataset.progress === 'done' ? 'Done' : 'Skipped'));
      } else if (status) text.append(status.cloneNode(true));
      const arrow = element('span', 'daily-priority-arrow', '›');
      arrow.setAttribute('aria-hidden', 'true');
      item.append(time, text, arrow);
      return item;
    });
    results.replaceChildren(...rows);
    if (phrases) results.prepend(element('p', 'stop-hint', 'Tap a stop to show its Japanese phrase.'));
    results.scrollTop = 0;
  }

  const groups = [
    ['All', cards],
    ['Must do', cards.filter(card => card.classList.contains('event-priority'))],
    ['Rides', cards.filter(card => /^(Car|Train|Steam train|Bus|Flight|Transfer)$/.test(card.querySelector('.event-mode')?.textContent))],
    ['Japanese', cards.filter(card => card.querySelector('.travel-staff-inline')), true]
  ];
  for (const [label, matches, phrases] of groups) {
    if (!matches.length) continue;
    const filter = element('button', '', label);
    filter.type = 'button';
    filter.addEventListener('click', () => showStops(filter, matches, phrases));
    filters.append(filter);
  }
  filters.firstElementChild.click();
  stopList.showModal();
}

document.querySelector('#browse-stops').addEventListener('click', () => openStopList(currentTimeline()));
document.querySelector('#close-stop-list').addEventListener('click', () => stopList.close());

function openTripMenu() {
  const panel = dayPanels.get(selected);
  document.querySelector('#menu-date').textContent = tripDate(selected);
  const sectionLinks = [...panel.querySelectorAll('.day-jumps a')];
  const menuDayLinks = document.querySelector('#menu-day-links');
  menuDayLinks.replaceChildren(...sectionLinks.map(link => link.cloneNode(true)));
  const priorities = panel.querySelector('.daily-priorities');
  if (priorities) {
    const link = element('a', '', 'Must do');
    link.href = `#${priorities.id}`;
    menuDayLinks.prepend(todayButton(), link);
  }
  const section = document.getElementById(currentTimeline());
  const airportRoute = section.id === 'haneda-route';
  document.querySelector('label[for="menu-stop"]').textContent = airportRoute ? 'Jump to an airport stop' : 'Jump to a stop';
  const sourceOptions = section.querySelector('.timeline-jump select').options;
  menuStop.replaceChildren(...Array.from(sourceOptions, option => option.cloneNode(true)));
  const cards = [...section.querySelectorAll('.event')];
  const remaining = cards.find(card => !card.dataset.progress);
  if (remaining && cards.some(card => card.dataset.progress)) {
    const resume = element('option', '', `First unmarked · ${remaining.querySelector('h4').textContent}`);
    resume.value = remaining.id;
    menuStop.add(resume, 1);
  }
  tripMenu.showModal();
}

document.querySelector('#open-trip-menu').addEventListener('click', openTripMenu);
document.querySelector('#close-trip-menu').addEventListener('click', () => tripMenu.close());
tripMenu.addEventListener('click', event => {
  if (event.target.closest('a')) tripMenu.close();
});
for (const dialog of [tripMenu, stopList]) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientY < box.top || event.clientY > box.bottom || event.clientX < box.left || event.clientX > box.right) dialog.close();
  });
}
menuStop.addEventListener('change', () => {
  if (!menuStop.value) return;
  tripMenu.close();
  jumpToStop(menuStop.value);
});
window.matchMedia('(min-width: 900px)').addEventListener('change', event => {
  if (event.matches && tripMenu.open) tripMenu.close();
});

const resourceMenu = document.querySelector('#resource-menu');
const resourceContent = document.querySelector('#resource-content');
for (const resource of resources) {
  const anchor = element('a', '', resource.title);
  anchor.href = `#${resource.id}`;
  resourceMenu.append(anchor);
  document.querySelector('#menu-resources').append(anchor.cloneNode(true));
  const section = element('section', 'resource-section');
  section.id = resource.id;
  section.append(element('h3', '', resource.title));
  if (resource.intro) section.append(element('p', 'resource-intro', resource.intro));
  addLinks(section, resource.links);
  for (const entry of resource.anchors || []) {
    const item = element('a', 'local-link', entry.label);
    item.href = entry.href;
    section.append(item);
  }
  for (const note of resource.notes || []) section.append(notePanel(note));
  if (resource.timeline?.length) section.append(eventList(resource.timeline, resource.id, 28));
  resourceContent.append(section);
}
document.querySelector('#menu-resources').append(externalLink('Google My Maps ↗', mapViewer));

const hero = window.tripHero;
if (hero) {
  document.querySelector('.hero').style.setProperty('--hero-photo', `url("./${hero.src}")`);
  addCredit(document.querySelector('#hero-credit'), hero);
}

if (days.length) {
  document.documentElement.classList.add('trip-ready');
  dateSelect.addEventListener('change', () => chooseDate(Number(dateSelect.value)));
  previousDate.addEventListener('click', () => switchDate(-1));
  nextDate.addEventListener('click', () => switchDate(1));
  document.querySelector('#date-dock').hidden = false;
  window.addEventListener('hashchange', applyHash);
  applyHash();
}
