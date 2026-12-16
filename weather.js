(() => {
  if (!window.tripWeather) return;
  const { locations, days, timelineLocations = {}, regionalOutlook = {} } = window.tripWeather;
  const points = Object.entries(locations);
  const sections = new Map();
  const timelines = [];
  const dayMs = 86_400_000;
  const refreshMs = 3 * 60 * 60 * 1000;
  const retryMs = 60_000;
  const forecastDays = 16;
  const cacheKey = 'japan-trip-2026.weather';
  const forecastUrl = new URL('https://api.open-meteo.com/v1/forecast');
  forecastUrl.search = new URLSearchParams({
    latitude: points.map(([, point]) => point.latitude).join(','),
    longitude: points.map(([, point]) => point.longitude).join(','),
    daily: 'weather_code,temperature_2m_min,temperature_2m_max,precipitation_probability_max,snowfall_sum',
    timezone: 'auto',
    forecast_days: forecastDays
  });
  const dailyForecastUrl = forecastUrl.href;
  forecastUrl.searchParams.set('hourly', 'temperature_2m,weather_code');

  const conditions = {
    0: 'Clear', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Overcast',
    45: 'Fog', 48: 'Freezing fog', 51: 'Drizzle', 53: 'Drizzle', 55: 'Heavy drizzle',
    56: 'Freezing drizzle', 57: 'Freezing drizzle', 61: 'Light rain', 63: 'Rain',
    65: 'Heavy rain', 66: 'Freezing rain', 67: 'Freezing rain', 71: 'Light snow',
    73: 'Snow', 75: 'Heavy snow', 77: 'Snow grains', 80: 'Rain showers',
    81: 'Rain showers', 82: 'Heavy showers', 85: 'Snow showers', 86: 'Heavy snow showers',
    95: 'Thunderstorms', 96: 'Thunderstorms with hail', 99: 'Thunderstorms with hail'
  };
  const officeNames = {
    '070000': 'Fukushima', '090000': 'Tochigi', '130000': 'Tokyo', '140000': 'Kanagawa'
  };
  const zones = new Set(points.map(([, point]) => timeZone(point)));
  const dayFormats = new Map(Array.from(zones, zone => [zone,
    new Intl.DateTimeFormat('sv-SE', {
      timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit'
    })
  ]));
  const timeFormats = new Map(Array.from(zones, zone => [zone,
    new Intl.DateTimeFormat('en-US', {
      timeZone: zone, month: 'short', day: 'numeric',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    })
  ]));

  let snapshot = loadSnapshot();
  let loading = false;
  let lastAttempt = 0;
  let requestFailed = false;

  function timeZone(point) {
    return point.timeZone || (point.region === 'PH' ? 'Asia/Manila' : 'Asia/Tokyo');
  }

  function daysAhead(date, point, now) {
    const today = dayFormats.get(timeZone(point)).format(now);
    return (Date.parse(date) - Date.parse(today)) / dayMs;
  }

  function localDate(day) {
    return '2026-12-' + day;
  }

  function zoneLabel(zone) {
    return zone === 'Asia/Manila' ? 'PHT' : 'JST';
  }

  function timeStamp(epoch, zone) {
    return timeFormats.get(zone).format(epoch) + ' ' + zoneLabel(zone);
  }

  function ownForecast(data) {
    return Array.isArray(data) && data.length === points.length &&
      data.every(entry => Array.isArray(entry?.daily?.time));
  }

  function loadSnapshot() {
    try {
      const saved = JSON.parse(localStorage.getItem(cacheKey));
      if ([forecastUrl.href, dailyForecastUrl].includes(saved?.source) &&
          Number.isFinite(saved.fetchedAt) && ownForecast(saved.data)) {
        return saved;
      }
    } catch {
      // Forecasts can still be displayed when browser storage is disabled.
    }
    return null;
  }

  function forecastText({ min, max, condition, probability, snow, peakProbability = true }) {
    const range = [];
    const details = [];
    if (Number.isFinite(min)) range.push('Low ' + Math.round(min) + '°');
    if (Number.isFinite(max)) range.push('High ' + Math.round(max) + '°');
    if (condition) details.push(condition);
    if (Number.isFinite(probability)) {
      details.push('Precipitation chance ' + (peakProbability ? 'up to ' : '') + Math.round(probability) + '%');
    }
    if (Number.isFinite(snow) && snow > 0) {
      details.push(snow < 0.1 ? 'Trace snow' : 'Snow ' + Number(snow.toFixed(1)) + '\u00a0cm');
    }
    return range.length || details.length ? { range: range.join(' · '), details: details.join(' · ') } : null;
  }

  function forecastFor(key, date) {
    const index = points.findIndex(([name]) => name === key);
    const daily = snapshot?.data[index]?.daily;
    const dayIndex = daily?.time.indexOf(date);
    if (dayIndex == null || dayIndex < 0) return null;

    return forecastText({
      min: daily.temperature_2m_min?.[dayIndex],
      max: daily.temperature_2m_max?.[dayIndex],
      condition: conditions[daily.weather_code?.[dayIndex]],
      probability: daily.precipitation_probability_max?.[dayIndex],
      snow: daily.snowfall_sum?.[dayIndex]
    });
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function sourceLink(label, url) {
    const link = element('a', 'weather-source', label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function officialSources(locationKeys) {
    const links = new Map();
    for (const key of locationKeys) {
      const point = locations[key];
      if (point.region === 'PH') {
        links.set('PAGASA', 'https://pagasa.dost.gov.ph/regional-forecast/ncrprsd');
        continue;
      }
      const office = point.forecastArea;
      const label = officeNames[office] ? 'JMA ' + officeNames[office] : 'JMA forecast';
      const url = 'https://www.jma.go.jp/bosai/forecast/' +
        (office ? '#area_type=offices&area_code=' + office : '');
      links.set(label, url);
    }
    return [...links].map(([label, url]) => sourceLink(label, url));
  }

  function missingForecast(ahead) {
    if (ahead < 0) return 'This date has passed.';
    if (ahead >= forecastDays) return 'Forecast available closer to this date.';
    if (loading) return 'Loading forecast…';
    if (!snapshot && !navigator.onLine) return 'Forecast unavailable offline.';
    return snapshot && !requestFailed ? 'Forecast unavailable for this date.' : 'Forecast unavailable.';
  }

  function areaForecast(point, date, now) {
    const outlook = regionalOutlook[point.forecastArea || point.region];
    const day = outlook?.days[date];
    if (!day || Date.parse(outlook.issued) > now) return null;
    const values = forecastText({ peakProbability: false, ...day });
    const source = point.region === 'PH' ? 'PAGASA' : 'JMA';
    const place = outlook.temperatureLocation && outlook.temperatureLocation !== point.name ?
      ' · Temperatures for ' + outlook.temperatureLocation : '';
    const note = source + ' ' + outlook.name + ' outlook · Issued ' +
      timeStamp(Date.parse(outlook.issued), timeZone(point)) + place;
    return { ...values, note };
  }

  function render(view) {
    const now = Date.now();
    let hasForecast = false;
    let past = true;
    let longRange = false;

    for (const [key, row] of view.rows) {
      const ahead = daysAhead(view.date, locations[key], now);
      const forecast = forecastFor(key, view.date);
      const backup = !forecast && ahead >= 0 ? areaForecast(locations[key], view.date, now) : null;
      const shown = forecast || backup;
      row.range.textContent = shown?.range || '';
      row.details.textContent = shown?.details || (shown ? '' : missingForecast(ahead));
      row.note.textContent = backup?.note || '';
      row.range.hidden = !shown?.range;
      row.details.hidden = !row.details.textContent;
      row.note.hidden = !backup;
      if (forecast) {
        hasForecast = true;
        past &&= ahead < 0;
        longRange ||= ahead >= 7;
      }
    }

    view.updated.hidden = !hasForecast;
    view.attribution.hidden = !hasForecast;
    if (!hasForecast) return;
    const saved = past || !navigator.onLine || requestFailed || now - snapshot.fetchedAt >= refreshMs;
    const time = timeStamp(snapshot.fetchedAt, 'Asia/Tokyo');
    view.updated.dateTime = new Date(snapshot.fetchedAt).toISOString();
    view.updated.textContent = (saved ? 'Saved forecast · ' : longRange ? 'Long-range · Fetched ' : 'Fetched ') + time;
  }

  function renderAll() {
    for (const view of sections.values()) render(view);
    for (const view of timelines) renderTimeline(view);
  }

  function forecastAt({ index, date, hour }) {
    const hourly = snapshot?.data[index]?.hourly;
    const sample = hourly?.time?.indexOf(date + 'T' + hour);
    if (sample == null || sample < 0) return null;
    const temperature = hourly.temperature_2m?.[sample];
    if (!Number.isFinite(temperature)) return null;
    return { temperature, condition: conditions[hourly.weather_code?.[sample]] };
  }

  function renderStop(stop) {
    const forecast = forecastAt(stop);
    stop.badge.hidden = !forecast;
    if (!forecast) return false;

    const point = points[stop.index][1];
    stop.temperature.textContent = Math.round(forecast.temperature) + '\u00a0°C';
    const label = stop.hour + ' ' + zoneLabel(timeZone(point)) + ' · ' + stop.place;
    stop.description.textContent = forecast.condition ? forecast.condition + ' · ' + label : label;
    return true;
  }

  function renderTimeline(view) {
    let visible = false;
    for (const stop of view.stops) visible = renderStop(stop) || visible;
    const fresh = snapshot && navigator.onLine && !requestFailed && Date.now() - snapshot.fetchedAt < refreshMs;
    view.message.textContent = visible ?
      (fresh ? 'Weather shown uses the outdoor forecast for each stop’s local start hour. ' : 'Saved outdoor forecasts for each stop’s local start hour. ') :
      (loading ? 'Loading hourly weather. ' : 'Hourly weather is unavailable for this timeline. ');
  }

  function timeline(day) {
    const guide = element('p', 'time-guide timeline-weather-guide');
    const message = element('span');
    message.setAttribute('role', 'status');
    const link = element('a', '', 'Daily forecast');
    link.href = '#dec-' + day + '-weather';
    guide.append(message, link);
    const view = { stops: [], message };
    timelines.push(view);

    function addStop(event) {
      const start = /^(?:≈\s*|(?:By|After)\s+)?([01]\d|2[0-3]):([0-5]\d)/i.exec(event.time);
      if (!start || /^(?:Flight|(?:Steam )?Train|Bus|Car)$/i.test(event.mode)) return null;
      const clock = start[1] + ':' + start[2];
      const tripDay = day === 28 && clock < '02:00' ? 29 : day;
      const segment = event.weatherLocation
        ? [clock, event.weatherLocation, event.weatherPlace]
        : timelineLocations[tripDay]?.findLast(([from]) => from <= clock);
      if (!segment?.[1]) return null;

      const [, key, place] = segment;
      const badge = element('p', 'event-weather');
      const temperature = element('strong', 'event-weather-temp');
      const description = element('span', 'event-weather-label');
      badge.append(temperature, description);
      const stop = {
        index: points.findIndex(([name]) => name === key),
        date: localDate(tripDay),
        hour: start[1] + ':00',
        place: place || locations[key].name,
        badge, temperature, description
      };
      view.stops.push(stop);
      return badge;
    }

    return { guide, addStop, render: () => renderTimeline(view) };
  }

  async function refresh() {
    const now = Date.now();
    if (loading || !navigator.onLine || now - lastAttempt < retryMs ||
        (snapshot?.source === forecastUrl.href && now - snapshot.fetchedAt < refreshMs)) return;

    const withinWindow = Object.entries(days).some(([day, keys]) => keys.some(key => {
      const distance = daysAhead(localDate(day), locations[key], now);
      return distance >= 0 && distance < forecastDays;
    }));
    if (!withinWindow) return;

    loading = true;
    lastAttempt = now;
    renderAll();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(forecastUrl, { signal: controller.signal });
      if (!response.ok) throw new Error('Forecast request failed.');
      const data = await response.json();
      if (!ownForecast(data)) throw new Error('Incomplete forecast response.');
      snapshot = { source: forecastUrl.href, fetchedAt: Date.now(), data };
      requestFailed = false;
      try {
        localStorage.setItem(cacheKey, JSON.stringify(snapshot));
      } catch {
        // Keep the fetched forecast available for the current visit.
      }
    } catch {
      requestFailed = true;
    } finally {
      clearTimeout(timer);
      loading = false;
      renderAll();
    }
  }

  function section(day) {
    const locationKeys = days[day];
    if (!locationKeys?.length) return null;
    const id = 'dec-' + day + '-weather';
    const card = element('section', 'day-weather');
    card.id = id;
    const title = element('h4', '', 'Weather in °C');
    title.id = id + '-title';
    card.setAttribute('aria-labelledby', title.id);
    const updated = element('time', 'weather-updated');
    const heading = element('div', 'weather-heading');
    heading.append(title, updated);
    const list = element('ul', 'weather-list');
    const rows = new Map();
    for (const key of locationKeys) {
      const row = element('li', 'weather-location');
      row.dataset.location = key;
      const name = element('strong', 'weather-location-name', locations[key].name);
      const range = element('span', 'weather-range');
      const details = element('p', 'weather-details');
      const note = element('p', 'weather-area-note');
      row.append(name, range, details, note);
      list.append(row);
      rows.set(key, { range, details, note });
    }
    const sources = element('div', 'weather-sources');
    const attribution = element('span', 'weather-attribution');
    attribution.append(sourceLink('Open-Meteo', 'https://open-meteo.com/'),
      sourceLink('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/'));
    sources.append(attribution, ...officialSources(locationKeys));
    card.append(heading, list, sources);
    card.setAttribute('aria-live', 'polite');

    const view = { date: localDate(day), rows, updated, attribution };
    sections.set(day, view);
    render(view);
    refresh();
    return card;
  }

  window.tripWeatherSection = section;
  window.tripWeatherTimeline = timeline;
  window.addEventListener('online', () => { renderAll(); refresh(); });
  window.addEventListener('offline', renderAll);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      renderAll();
      refresh();
    }
  });
})();
