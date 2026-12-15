const days = (window.tripDays || []).slice().sort((first, second) => first.day - second.day);
const resources = window.tripResources || [];
const mapViewer = 'https://www.google.com/maps/d/viewer?mid=1ENBaOTknTgA7a-LNRq36QwdZgHNCiIo';
const dayList = document.querySelector('#day-list');
const dateList = document.querySelector('#date-list');
const dateSelect = document.querySelector('#date-select');
const previousDate = document.querySelector('#previous-date');
const nextDate = document.querySelector('#next-date');
const dayPanels = new Map();
const dateAnchors = new Map();
const progressControls = new Map();
const progressStorage = 'japan-trip-2026.activity-progress';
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
    const anchor = externalLink(label, link.url, isMap(link) ? 'linked linked-map' : 'linked');
    if (anchor) {
      const arrow = element('span', 'link-arrow', '↗');
      arrow.setAttribute('aria-hidden', 'true');
      anchor.append(arrow);
      list.append(anchor);
    }
  }
  if (list.childElementCount) parent.append(list);
}

function statusBadge(status) {
  return element('span', `status status-${status.toLowerCase()}`, status);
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

function readProgress() {
  try {
    const stored = JSON.parse(localStorage.getItem(progressStorage));
    return new Map(Object.entries(stored || {}).filter(([, state]) => state === 'done' || state === 'skipped'));
  } catch {
    return new Map();
  }
}

function showProgress(control, state) {
  control.card.dataset.progress = state;
  control.done.setAttribute('aria-pressed', String(state === 'done'));
  control.skipped.setAttribute('aria-pressed', String(state === 'skipped'));
}

function addProgress(card, event, activityDay) {
  const key = JSON.stringify([activityDay, event.time, event.title]);
  const group = element('div', 'activity-progress');
  group.setAttribute('role', 'group');
  group.setAttribute('aria-label', `Progress for ${event.title}`);
  const done = element('button', 'progress-button', 'Done');
  const skipped = element('button', 'progress-button', 'Skipped');
  const control = { card, done, skipped };
  const controls = progressControls.get(key) || [];
  controls.push(control);
  progressControls.set(key, controls);

  for (const [button, state, symbol] of [[done, 'done', '✓'], [skipped, 'skipped', '–']]) {
    button.type = 'button';
    const mark = element('span', 'progress-mark', symbol);
    mark.setAttribute('aria-hidden', 'true');
    button.prepend(mark);
    button.addEventListener('click', () => {
      const next = activityProgress.get(key) === state ? '' : state;
      if (next) activityProgress.set(key, next);
      else activityProgress.delete(key);
      for (const matching of controls) showProgress(matching, next);
      try {
        localStorage.setItem(progressStorage, JSON.stringify(Object.fromEntries(activityProgress)));
      } catch {
        // Keep progress available for this visit when browser storage is disabled.
      }
    });
    group.append(button);
  }

  showProgress(control, activityProgress.get(key) || '');
  card.append(group);
}

function eventList(timeline, id, activityDay) {
  const events = element('ol', 'timeline');
  for (const [eventIndex, event] of timeline.entries()) {
    const card = element('li', 'event');
    card.id = `${id}-stop-${eventIndex + 1}`;
    const meta = element('div', 'event-meta');
    meta.append(element('span', 'event-time', event.time));
    if (event.mode) meta.append(element('span', 'event-mode', event.mode));
    if (event.status) meta.append(statusBadge(event.status));
    card.append(meta, element('h4', '', event.title));
    addList(card, event.details, 'event-details');
    addLinks(card, event.links);
    addProgress(card, event, activityDay);
    events.append(card);
  }
  return events;
}

function itineraryPanel(day, index) {
  const id = `dec-${day.day}`;
  const panel = element('article', 'day-panel');
  panel.id = id;
  panel.setAttribute('aria-labelledby', `${id}-title`);
  panel.hidden = true;
  const header = element('header', 'day-header');
  header.append(element('p', 'section-kicker', `${tripDate(day.day)} · Day ${index + 1} of ${days.length}`));
  const title = element('h2', 'day-title', day.title);
  title.id = `${id}-title`;
  title.tabIndex = -1;
  header.append(title);
  const jump = element('nav', 'day-jumps');
  jump.setAttribute('aria-label', 'On this day');
  for (const [part, label] of [['glance', 'At a glance'], ['timeline', 'Timeline'], ['notes', 'Notes']]) {
    const anchor = element('a', '', label);
    anchor.href = `#${id}-${part}`;
    jump.append(anchor);
  }
  header.append(jump);
  panel.append(header);

  const glance = element('section', 'day-section');
  glance.id = `${id}-glance`;
  glance.append(element('h3', '', 'At a glance'));
  const glanceGrid = element('div', 'glance-grid');
  for (const group of day.glance) {
    const box = element('div', 'glance-card');
    box.append(element('h4', '', group.label));
    addList(box, group.items, 'plain-list');
    addLinks(box, group.links);
    glanceGrid.append(box);
  }
  glance.append(glanceGrid);
  panel.append(glance);

  const timeline = element('section', 'day-section');
  timeline.id = `${id}-timeline`;
  timeline.append(element('h3', '', 'Detailed timeline'));
  timeline.append(element('p', 'time-guide', 'Times are local unless marked. JST is Japan time, PHT is Philippine time, P means platform, and ≈ means estimated.'));
  timeline.append(eventList(day.timeline, id, day.day));
  panel.append(timeline);

  const notes = element('section', 'day-section');
  notes.id = `${id}-notes`;
  notes.append(element('h3', '', 'Notes and backups'));
  for (const note of day.notes) notes.append(notePanel(note));
  panel.append(notes);
  addGallery(panel, window.tripGalleries?.[day.day]);
  return panel;
}

function setDate(day) {
  selected = day;
  for (const [number, panel] of dayPanels) {
    panel.hidden = number !== day;
    const anchor = dateAnchors.get(number);
    if (number === day) anchor.setAttribute('aria-current', 'date');
    else anchor.removeAttribute('aria-current');
  }
  const index = days.findIndex(entry => entry.day === day);
  dateSelect.value = String(day);
  previousDate.disabled = index <= 0;
  nextDate.disabled = index < 0 || index >= days.length - 1;
}

function applyHash() {
  const hash = window.location.hash.slice(1);
  const match = /^dec-(\d{2})(?:-|$)/.exec(hash);
  const day = match ? Number(match[1]) : null;
  if (dayPanels.has(day)) {
    setDate(day);
    const target = document.getElementById(hash) || dayPanels.get(day);
    target.scrollIntoView({ block: 'start' });
  } else if (hash) {
    document.getElementById(hash)?.scrollIntoView({ block: 'start' });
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

for (const [index, day] of days.entries()) {
  const panel = itineraryPanel(day, index);
  dayPanels.set(day.day, panel);
  dayList.append(panel);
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

const resourceMenu = document.querySelector('#resource-menu');
const resourceContent = document.querySelector('#resource-content');
for (const resource of resources) {
  const anchor = element('a', '', resource.title);
  anchor.href = `#${resource.id}`;
  resourceMenu.append(anchor);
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

const hero = window.tripHero;
if (hero) {
  document.querySelector('.hero').style.setProperty('--hero-photo', `url("./${hero.src}")`);
  addCredit(document.querySelector('#hero-credit'), hero);
}

if (days.length) {
  setDate(selected);
  dateSelect.addEventListener('change', () => chooseDate(Number(dateSelect.value)));
  previousDate.addEventListener('click', () => switchDate(-1));
  nextDate.addEventListener('click', () => switchDate(1));
  document.querySelector('#date-dock').hidden = false;
  window.addEventListener('hashchange', applyHash);
  applyHash();
}
