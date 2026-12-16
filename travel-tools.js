(() => {
  const cutoffs = {
    17: [
      { time: '08:05', zone: 'PHT', title: 'Finish PAL bag drop', detail: 'NAIA Terminal 1. Follow any earlier cutoff on your boarding pass.' },
      { time: '08:50', zone: 'PHT', title: 'PR422 gate closes', detail: 'Allow time to walk to the gate after security.' }
    ],
    18: [
      { time: '16:30', title: 'Show the CUPNOODLES workshop voucher', detail: 'Go to the 3F workshop after collecting the tickets on 1F.' },
      { time: '16:50', title: 'CUPNOODLES workshop check-in closes' }
    ],
    19: [
      { time: '07:45', title: 'Reach Tokyo Station platform 22', detail: 'Board the reserved 08:07 Yamabiko 127 / Tsubasa 127.' },
      { time: '10:00', title: 'Return to Kōriyama platform 1', detail: 'Rapid Aizu 1 leaves at 10:15.' },
      { time: '17:50', title: 'Arrive at Shibukawa Donya', detail: 'Dinner is reserved for 18:00.' }
    ],
    20: [
      { time: '15:30', title: 'Last entry at Fukunishi Honten', detail: 'Final day of the Four Seasons scroll exhibition.' },
      { time: '19:00', title: 'JR ticket counter closes', detail: 'Buy the Dec 21 Tadami tickets near the station around 16:40.' }
    ],
    21: [
      { time: '09:00', title: 'Reserve the Mishima-juku return bus', detail: 'Request the ≈10:20 bus at the counter in person.' },
      { time: '10:10', title: 'Reach the reserved bus pickup', detail: 'Confirm the exact bay with the counter.' },
      { time: '12:40', title: 'Reach the Aizu-Miyashita platform', detail: 'The Tadami return train leaves at 12:57.' },
      { time: '17:50', title: 'Arrive at Tsuru Ga Aizu Honten', detail: 'Dinner is reserved for 18:00.' }
    ],
    22: [
      { time: '13:42', title: 'Reach the Kitakata platform', detail: 'The 13:52 train reaches Aizu-Wakamatsu at 14:08.' },
      { time: '14:50', title: 'Reach Aizu-Wakamatsu bus bay 4', detail: 'Collect bags first. Haikara-san for Takinoyu leaves at 15:00.' }
    ],
    23: [
      { time: '09:30', title: 'Morning baths close at Takinoyu' },
      { time: '10:00', title: 'Standard checkout at Takinoyu', detail: 'Enjoy the room until your booked checkout time. The planned station bus is at 10:35.' },
      { time: '10:35', title: 'Take the bus from Takinoyu-mae', detail: 'Green Haikara-san 383 reaches Aizu-Wakamatsu Station at 10:55.' },
      { time: '11:30', title: 'Catch the rapid to Kōriyama', detail: 'Board at Aizu-Wakamatsu platform 1. Have your paper through-ticket ready.' },
      { time: '12:50', title: 'Change trains at Kōriyama', detail: 'Go from platform 1 to platform 4 for Shin-Shirakawa.' },
      { time: '13:55', title: 'Catch the train to Kuroiso', detail: 'Board at Shin-Shirakawa platform 6.' },
      { time: '14:45', title: 'Catch the train to Utsunomiya', detail: 'Board at Kuroiso platform 1. Arrive at Utsunomiya at 15:38.' }
    ],
    24: [
      { time: '12:50', title: 'Reach the Tobu-Nikkō steam train platform', detail: 'SL Taiju Futara 72 departs at 13:03 for Kinugawa-Onsen.' },
      { time: '15:45', title: 'Leave Shimo-Imaichi for JR Imaichi', detail: 'Allow 15–20 min to walk to the separate station for the 16:26 train.' }
    ],
    25: [
      { time: '08:43', title: 'Reach the Kuroiso West Exit bus stop', detail: 'The bus to Nasu Yumoto leaves at 08:50.' },
      { time: '14:35', title: 'Reach Kuroiso platform 1', detail: 'The JR train to Utsunomiya leaves at 14:45.' }
    ],
    26: [
      { time: '10:23', title: 'Leave the Wakayama Farm grove', detail: 'Reach the citybound bus stop by 10:31 for the 10:41 bus.' },
      { time: '18:50', title: 'Find a spot for the Flower Park drone show', detail: 'The show starts at 19:00, weather permitting. Leave by 18:50 if taking the early 19:18 train.' }
    ],
    27: [
      { time: '11:25', title: 'Leave Tsukiji', detail: 'The Hibiya Line train to Akihabara leaves at 11:45.' },
      { time: '15:25', title: 'Leave Yanaka Coffee', detail: 'Continue to Ueno for shopping.' },
      { time: '17:22', title: 'Finish shopping in Ueno', detail: 'The train leaves Okachimachi at 17:42.' }
    ],
    28: [
      { time: '11:15', title: 'Find a seat for the Aqua Park show', detail: 'The dolphin show starts at 11:30.' },
      { time: '12:10', title: 'Leave Aqua Park' },
      { time: '16:25', title: 'Leave Gracery with your bags', detail: 'Allow 20–25 min to reach Mita platform 1 for the 16:58 train.' }
    ],
    29: [
      { time: '00:35', title: 'Reach the PR423 gate at Haneda T3', detail: 'Follow any earlier time on your boarding pass.' }
    ]
  };

  const directTimetable = 'https://www.keikyu.co.jp/ride/kakueki/pdf/other_weekday.pdf#page=9';
  const kamataMap = 'https://www.google.com/maps/dir/?api=1&origin=Keikyu%20Kamata%20Station%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&destination=Tenkubashi%20Station%2C%20Keikyu%20Airport%20Line%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&travelmode=transit';
  const tenkubashiMap = 'https://www.google.com/maps/dir/?api=1&origin=Tenkubashi%20Station%2C%20Keikyu%20Airport%20Line%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&destination=Haneda%20Airport%20Terminal%203%20Station%2C%20Keikyu%20Airport%20Line%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&travelmode=transit';
  const directMap = 'https://www.google.com/maps/dir/?api=1&origin=Hotel+Gracery+Tamachi%2C+Minato+City%2C+Tokyo&destination=Haneda+Airport+Terminal+3%2C+Tokyo&travelmode=transit';
  const kamataArrival = { time: '16:58–17:14', title: 'Mita platform 1 → Keikyu Kamata platform 1', detail: 'Dinner near the station.' };
  const airportRoutes = {
    planned: {
      label: 'Dinner and footbath',
      legs: [
        kamataArrival,
        { time: '18:29–18:35', title: 'Keikyu Kamata platform 4 → Tenkūbashi platform 1', detail: 'The Footbath Sky Deck stop is planned for 18:50–19:20.' },
        { time: '19:42–19:43', title: 'Tenkūbashi platform 1 → Haneda T3 platform 1' }
      ],
      links: [
        ['Kamata to Tenkūbashi · Google Maps', kamataMap],
        ['Tenkūbashi to T3 · Google Maps', tenkubashiMap]
      ]
    },
    'skip-footbath': {
      label: 'Skip the footbath',
      legs: [
        kamataArrival,
        { time: '18:29', title: 'Keikyu Kamata platform 4 → Haneda T3 platform 1', detail: 'Board a train bound for Haneda Terminal 1・2. Stay aboard at Tenkūbashi and get off at Terminal 3.' }
      ],
      links: [
        ['Kamata to T3 · Google Maps', 'https://www.google.com/maps/dir/?api=1&origin=Keikyu+Kamata+Station%2C+Tokyo&destination=Haneda+Airport+Terminal+3+Station%2C+Tokyo&travelmode=transit'],
        ['Keikyu Kamata timetable', 'https://www.keikyu.co.jp/ride/kakueki/KK11.html']
      ]
    },
    'mita-direct': {
      label: 'Skip dinner and footbath',
      legs: [
        { time: '20:46–21:13', title: 'Mita platform 1 → Haneda T3 platform 1', detail: 'Direct train, ¥505. Aim to reach Terminal 3 by 21:15.' }
      ],
      links: [
        ['Hotel to T3 · Google Maps', directMap],
        ['Direct train timetable', directTimetable]
      ]
    }
  };

  const staffCards = {
    19: {
      id: 'ekitabi-staff-dialog',
      title: 'Directions to the Ekitabi Desk',
      activity: 'Aizu-Wakamatsu platform 2 to the Ekitabi Desk',
      action: 'Show staff the directions question',
      phrase: 'すみません。2ばんせんから 駅たびデスクへは どう 行けば いいですか？\n12月 はつかに 使う「おおうちじゅく きょうつう わりびききっぷ」を 買いたいです。',
      meaning: 'Excuse me, how do I get from platform 2 to the Ekitabi Desk? I’d like to buy the Ōuchi-juku combined discount pass for December 20.'
    },
    20: {
      id: 'tadami-staff-dialog',
      title: 'Tadami Line tickets',
      activity: 'Buy Dec 21 Tadami Line tickets',
      action: 'Show ticket request in Japanese',
      phrase: 'すみません。12月21日に ただみせんで あいづわかまつから あいづみやしたまで 行って、同じ日に 帰ります。\n行きと 帰りの かたみちきっぷを 紙で 1まいずつ、今日 買えますか？',
      meaning: 'I’m taking the Tadami Line from Aizu-Wakamatsu to Aizu-Miyashita and back on December 21. Can I buy two one-way paper tickets today, one for each direction?'
    },
    24: {
      id: 'nikko-staff-dialog',
      title: 'Tobu-Nikkō steam train platform',
      activity: 'SL Taiju Futara 72 · Tobu-Nikkō → Kinugawa-Onsen',
      action: 'Show staff the platform question',
      phrase: 'すみません。13時03分発の「エスエル たいじゅ ふたら72ごう」で きぬがわおんせんまで 行きます。\n何ばんせんから のれば いいですか？',
      meaning: 'Excuse me, I’m taking the 13:03 SL Taiju Futara 72 to Kinugawa-Onsen. Which platform should I use?'
    }
  };

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function nextDeadline(day, now) {
    const entries = cutoffs[day].map(item => {
      const [hour, minute] = item.time.split(':').map(Number);
      const zone = item.zone || 'JST';
      const epoch = Date.UTC(2026, 11, day, hour - (zone === 'PHT' ? 8 : 9), minute);
      return { ...item, zone, epoch };
    });
    const upcoming = entries.find(item => item.epoch >= now);
    return { item: upcoming || entries.at(-1), past: !upcoming };
  }

  function updateDeadline(container, day) {
    const { item, past } = nextDeadline(day, Date.now());
    const key = `${item.epoch}:${past}`;
    const previous = container.querySelector('.travel-deadline');
    if (previous?.dataset.deadline === key) return;

    const card = element('section', 'travel-deadline travel-aid');
    card.dataset.deadline = key;
    card.setAttribute('aria-labelledby', `deadline-heading-${day}`);
    const heading = element('h3', 'travel-aid-label', past ? 'Last deadline' : 'Next deadline');
    heading.id = `deadline-heading-${day}`;
    const content = element('div', 'travel-deadline-content');
    const time = element('time', 'travel-time', `${item.time} ${item.zone}`);
    time.dateTime = new Date(item.epoch).toISOString();
    const title = element('p', 'travel-aid-title', item.title);
    content.append(time, title);
    card.append(heading, content);
    if (item.detail) card.append(element('p', 'travel-aid-detail', item.detail));
    if (previous) previous.replaceWith(card);
    else container.prepend(card);
  }

  function createPhraseDialog(card) {
    const dialog = element('dialog', 'travel-staff-dialog');
    dialog.id = card.id;
    const title = element('h2', '', card.title);
    title.id = `${card.id}-title`;
    dialog.setAttribute('aria-labelledby', title.id);
    const options = card.orders || [card];
    const phrase = element('p', 'travel-staff-phrase', options[0].phrase);
    phrase.lang = 'ja';
    phrase.setAttribute('aria-live', 'polite');
    const meaning = element('p', 'travel-aid-detail', options[0].meaning);
    dialog.append(title);

    if (options.length > 1) {
      const label = element('label', 'travel-option-label', card.optionLabel);
      const select = element('select', 'travel-option-select');
      select.id = `${card.id}-option`;
      label.htmlFor = select.id;
      // Keep the native phone picker while letting the selected label wrap.
      const picker = element('div', 'travel-option-picker');
      const selection = element('span', 'travel-option-text', options[0].label);
      selection.setAttribute('aria-hidden', 'true');
      for (const [index, option] of options.entries()) {
        const choice = element('option', '', option.label);
        choice.value = index;
        select.append(choice);
      }
      select.addEventListener('change', () => {
        const selected = options[Number(select.value)];
        selection.textContent = selected.label;
        phrase.textContent = selected.phrase;
        meaning.textContent = selected.meaning;
      });
      picker.append(selection, select);
      dialog.append(label, picker);
    }

    const form = element('form', 'travel-staff-close');
    form.method = 'dialog';
    const close = element('button', 'travel-action', 'Close');
    close.type = 'submit';
    title.tabIndex = -1;
    title.autofocus = true;
    form.append(close);
    dialog.append(phrase, meaning, form);
    document.body.append(dialog);
    return dialog;
  }

  function phraseButton(card, label) {
    const button = element('button', 'travel-action', label);
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', () => {
      const dialog = document.getElementById(card.id) || createPhraseDialog(card);
      dialog.showModal();
    });
    return button;
  }

  function addStaffTools(panel, container, staffCard) {
    container.append(phraseButton(staffCard, 'Show station staff'));
    const name = [...panel.querySelectorAll('.event h4')].find(heading => heading.textContent === staffCard.activity);
    const progress = name?.closest('.event').querySelector('.activity-progress');
    if (progress) {
      const button = phraseButton(staffCard, staffCard.action);
      button.classList.add('travel-staff-inline');
      progress.before(button);
    }
  }

  function addOrderTools(section, timeline) {
    for (const [index, event] of timeline.entries()) {
      if (!event.orders?.length) continue;
      const stopId = `${section.id}-stop-${index + 1}`;
      const progress = document.getElementById(stopId)?.querySelector('.activity-progress');
      if (!progress) continue;
      const button = phraseButton({
        id: `${stopId}-order`,
        title: event.title,
        orders: event.orders,
        optionLabel: event.orderAction ? 'Choose a phrase' : 'Meal option'
      }, event.orderAction || 'Order in Japanese');
      button.classList.add('travel-staff-inline');
      progress.before(button);
    }
  }

  function travelPanel() {
    const panel = document.querySelector('.day-panel:not([hidden])');
    if (!panel) return;
    const day = Number(panel.id.slice(4));
    const header = panel.querySelector('.day-header');
    if (!header || !cutoffs[day]) return;

    let container = header.querySelector('.travel-day-tools');
    if (!container) {
      container = element('div', 'travel-day-tools');
      header.append(container);
      if (staffCards[day]) addStaffTools(panel, container, staffCards[day]);
      addOrderTools(panel, window.tripDays.find(entry => entry.day === day)?.timeline || []);
      if (day === 28) {
        const link = element('a', 'travel-action', 'Choose a Haneda route');
        link.href = '#haneda-route';
        container.append(link);
      }
    }
    updateDeadline(container, day);
  }

  function renderRoute(panel, route) {
    const list = element('ol', 'travel-legs');
    for (const leg of route.legs) {
      const item = element('li', 'travel-leg');
      const time = element('span', 'travel-time', leg.time);
      const text = element('div', 'travel-leg-copy');
      text.append(element('p', 'travel-aid-title', leg.title));
      if (leg.detail) text.append(element('p', 'travel-aid-detail', leg.detail));
      item.append(time, text);
      list.append(item);
    }

    const links = element('div', 'travel-route-links');
    for (const [label, url] of route.links) {
      const link = element('a', 'linked', label);
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      links.append(link);
    }
    panel.replaceChildren(list, links);
  }

  function addAirportChooser() {
    const section = document.getElementById('haneda-route');
    if (!section) return;

    const chooser = element('section', 'travel-route-chooser travel-aid');
    const heading = element('h4', 'travel-aid-label', 'Dec 28 · JST');
    const label = element('label', 'travel-route-label', 'Choose a Haneda route');
    label.htmlFor = 'haneda-route-choice';
    const select = element('select', 'travel-route-select');
    select.id = label.htmlFor;
    for (const [key, route] of Object.entries(airportRoutes)) {
      const option = element('option', '', route.label);
      option.value = key;
      select.append(option);
    }
    const result = element('div', 'travel-route-result');
    result.setAttribute('aria-live', 'polite');
    renderRoute(result, airportRoutes.planned);
    select.addEventListener('change', () => renderRoute(result, airportRoutes[select.value]));
    chooser.append(heading, label, select, result);
    section.querySelector('h3').after(chooser);
  }

  addAirportChooser();
  const airportRoute = document.getElementById('haneda-route');
  if (airportRoute) addOrderTools(airportRoute, window.tripHaneda || []);
  travelPanel();
  window.addEventListener('hashchange', () => {
    document.querySelector('.travel-staff-dialog[open]')?.close();
    travelPanel();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) travelPanel();
  });
  window.setInterval(travelPanel, 30_000);
})();
