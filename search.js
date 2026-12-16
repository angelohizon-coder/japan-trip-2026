(() => {
  const masthead = document.querySelector('.masthead');
  const mapLink = document.querySelector('#masthead-map');
  const menuResourcesTitle = document.querySelector('#menu-resources-title');
  const tripMenuDialog = document.querySelector('#trip-menu');
  const resultLimit = 24;
  let index;

  function searchText(text) {
    return String(text ?? '').normalize('NFD')
      .replace(/\p{M}/gu, '')
      .toLowerCase()
      .replace(/[’']/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  }

  function record({ id, title, meta, details = [], terms = [], aliases = [], kind }) {
    const snippets = details.filter(Boolean).map(text => ({ text, key: searchText(text) }));
    return {
      id,
      title,
      meta,
      kind,
      titleKey: searchText(title),
      snippets,
      key: searchText([title, ...details, ...terms, ...aliases].join(' '))
    };
  }

  function topicAliases(text, mode) {
    const aliases = [];
    if (/\b(restroom|toilet|washroom|bathroom)\b/i.test(text)) {
      aliases.push('restroom toilet washroom bathroom');
    }
    if (/\b(meal|breakfast|lunch|dinner)\b/i.test(mode)) {
      aliases.push('food dining restaurant');
    }
    return aliases;
  }

  function timelineRecord(event, position, section, date, dateTerms) {
    const details = event.details || [];
    const mode = event.mode || '';
    const items = (event.orders || []).map(option => option.label);
    return record({
      id: section + '-stop-' + itineraryStopNumber(event, position),
      title: event.title,
      meta: [date, event.time, mode].filter(Boolean).join(' · '),
      details,
      terms: [...dateTerms, event.time, mode, event.status, ...items, ...(event.links || []).map(link => link.label)],
      aliases: topicAliases([event.title, ...details].join(' '), mode),
      kind: 'timeline'
    });
  }

  function noteDetails(note) {
    return [note.text, ...(note.items || [])].filter(Boolean);
  }

  function glanceDetails(glance) {
    return Object.values(glance).flatMap(rows => rows.map(row =>
      [row.time, row.title, row.status, row.detail].filter(Boolean).join(' · ')
    ));
  }

  function buildIndex() {
    const entries = [];
    for (const day of days) {
      const section = 'dec-' + day.day;
      const date = tripDate(day.day, 'short');
      const dateTerms = [date, 'December ' + day.day];
      for (const [position, event] of day.timeline.entries()) {
        entries.push(timelineRecord(event, position, section, date, dateTerms));
      }
      for (const [position, note] of day.notes.entries()) {
        entries.push(record({
          id: section + '-notes-' + (position + 1),
          title: note.title,
          meta: date + ' · Notes',
          details: noteDetails(note),
          terms: [...dateTerms, note.status, ...(note.links || []).map(link => link.label)],
          kind: 'note'
        }));
      }
      entries.push(record({
        id: section + '-glance',
        title: day.title,
        meta: date + ' · At a glance',
        details: glanceDetails(day.glance),
        terms: dateTerms,
        kind: 'glance'
      }));
    }
    for (const resource of resources) {
      entries.push(record({
        id: resource.id,
        title: resource.title,
        meta: 'Trip resource',
        details: [resource.intro, ...(resource.notes || []).flatMap(note => [note.title, ...noteDetails(note)])],
        terms: (resource.links || []).map(link => link.label),
        kind: 'resource'
      }));
    }
    return entries;
  }

  function score(entry, query, terms) {
    if (!terms.every(term => entry.key.includes(term))) return 0;
    const rank = entry.kind === 'timeline' ? 14 : entry.kind === 'note' ? 8 : 4;
    const phrase = entry.titleKey === query ? 90
      : entry.titleKey.includes(query) ? 55
      : entry.key.includes(query) ? 15 : 0;
    const words = entry.titleKey.split(' ');
    const titleMatches = terms.reduce((value, term) => {
      if (words.includes(term)) return value + 11;
      if (entry.titleKey.includes(term)) return value + 5;
      return value;
    }, 0);
    return rank + phrase + titleMatches;
  }

  function resultExcerpt(entry, query, terms) {
    const snippet = entry.snippets.find(({ key }) => key.includes(query))
      || entry.snippets.find(({ key }) => terms.every(term => key.includes(term)))
      || entry.snippets.find(({ key }) => terms.some(term => key.includes(term)))
      || entry.snippets[0];
    if (!snippet) return '';
    const matched = [query, ...terms].map(term => snippet.key.indexOf(term)).find(position => position >= 0) || 0;
    if (matched <= 48) return snippet.text;
    const start = snippet.text.indexOf(' ', matched - 30);
    return start >= 0 && start < matched ? '…' + snippet.text.slice(start + 1) : snippet.text;
  }

  const searchButton = element('button', 'trip-search-trigger');
  searchButton.id = 'open-trip-search';
  searchButton.type = 'button';
  searchButton.setAttribute('aria-haspopup', 'dialog');
  searchButton.setAttribute('aria-controls', 'trip-search');
  const icon = element('span', 'trip-search-icon');
  icon.setAttribute('aria-hidden', 'true');
  searchButton.append(icon, 'Search');

  const headerActions = element('div', 'trip-search-header-actions');
  mapLink.before(headerActions);
  headerActions.append(searchButton, mapLink);
  const menuSearch = element('button', 'trip-menu-search', 'Search itinerary');
  menuSearch.id = 'menu-search';
  menuSearch.type = 'button';
  menuSearch.setAttribute('aria-haspopup', 'dialog');
  menuSearch.setAttribute('aria-controls', 'trip-search');
  menuResourcesTitle.before(menuSearch);

  const dialog = element('dialog', 'trip-search');
  dialog.id = 'trip-search';
  dialog.setAttribute('aria-labelledby', 'trip-search-title');
  const heading = element('div', 'trip-search-heading');
  const title = element('h2', '', 'Search itinerary');
  title.id = 'trip-search-title';
  const closeButton = element('button', 'trip-search-close', 'Close');
  closeButton.type = 'button';
  heading.append(title, closeButton);

  const queryArea = element('div', 'trip-search-query');
  const label = element('label', 'sr-only', 'Search itinerary');
  const field = element('input', 'trip-search-input');
  field.type = 'search';
  field.id = 'itinerary-search-query';
  field.placeholder = 'Station, meal, restroom…';
  field.autocomplete = 'off';
  field.enterKeyHint = 'search';
  field.spellcheck = false;
  field.autofocus = true;
  label.htmlFor = field.id;
  const summary = element('p', 'trip-search-summary', 'Search all 13 days and the trip resources.');
  summary.setAttribute('role', 'status');
  queryArea.append(label, field, summary);

  const searchBody = element('div', 'trip-search-body');
  const resultList = element('ul', 'trip-search-results');
  resultList.setAttribute('aria-label', 'Matches');
  searchBody.append(resultList);
  dialog.append(heading, queryArea, searchBody);
  masthead.after(dialog);

  function renderResults() {
    const query = searchText(field.value);
    if (!query) {
      resultList.replaceChildren();
      summary.textContent = 'Search all 13 days and the trip resources.';
      return;
    }

    index ??= buildIndex();
    const words = [...new Set(query.split(' '))];
    const matches = index.map(entry => ({ entry, rank: score(entry, query, words) }))
      .filter(match => match.rank)
      .sort((first, second) => second.rank - first.rank);
    const fragment = document.createDocumentFragment();
    for (const { entry } of matches.slice(0, resultLimit)) {
      const item = element('li');
      const link = element('a', 'trip-search-result');
      link.href = '#' + entry.id;
      const meta = element('span', 'trip-search-meta', entry.meta);
      const heading = element('strong', 'trip-search-result-title', entry.title);
      const detail = resultExcerpt(entry, query, words);
      link.append(meta, heading);
      if (detail) link.append(element('span', 'trip-search-detail', detail));
      item.append(link);
      fragment.append(item);
    }
    resultList.replaceChildren(fragment);
    searchBody.scrollTop = 0;
    summary.textContent = matches.length > resultLimit ? 'Showing ' + resultLimit + ' of ' + matches.length + ' matches.'
      : matches.length === 1 ? '1 match.'
      : matches.length ? matches.length + ' matches.' : 'No matches.';
  }

  function focusResult(id) {
    const target = document.getElementById(id);
    if (!target) return;
    const focusTarget = target.querySelector('summary, h2, h3, h4') || target;
    if (!focusTarget.matches('summary, [tabindex]')) focusTarget.tabIndex = -1;
    focusTarget.focus({ preventScroll: true });
  }

  function updateDialogHeight() {
    if (window.visualViewport) dialog.style.setProperty('--trip-search-height', window.visualViewport.height + 'px');
  }

  function openSearch() {
    if (tripMenuDialog.open) tripMenuDialog.close();
    updateDialogHeight();
    dialog.showModal();
    field.select();
    window.visualViewport?.addEventListener('resize', updateDialogHeight);
  }

  searchButton.addEventListener('click', openSearch);
  menuSearch.addEventListener('click', openSearch);
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => window.visualViewport?.removeEventListener('resize', updateDialogHeight));
  field.addEventListener('input', renderResults);
  field.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing) return;
    const firstMatch = resultList.querySelector('a');
    if (!firstMatch) return;
    event.preventDefault();
    firstMatch.focus();
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  resultList.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const hash = link.hash;
    dialog.close();
    if (window.location.hash === hash) {
      applyHash();
      focusResult(hash.slice(1));
      return;
    }
    window.addEventListener('hashchange', () => focusResult(hash.slice(1)), { once: true });
    window.location.hash = hash;
  });
})();
