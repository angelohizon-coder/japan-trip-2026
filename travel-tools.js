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
      { time: '15:30', title: 'Last entry at Fukunishi Honten', detail: 'Final day of the Four Seasons scroll exhibition.' }
    ],
    21: [
      { time: '14:25', title: 'Finish the planned Tadami ticket purchase', detail: 'Use the Aizu-Wakamatsu JR counter from 14:10. If the line is long, return before dinner.' },
      { time: '17:50', title: 'Arrive at Tsuru Ga Aizu Honten', detail: 'Dinner is reserved for 18:00.' }
    ],
    22: [
      { time: '09:00', title: 'Reserve the Mishima-juku return bus', detail: 'Request the ≈10:20 bus at the counter in person.' },
      { time: '10:10', title: 'Reach the reserved bus pickup', detail: 'Confirm the exact bay with the counter.' },
      { time: '12:40', title: 'Reach the Aizu-Miyashita platform', detail: 'The Tadami return train leaves at 12:57.' }
    ],
    23: [
      { time: '13:55', title: 'Buy the Ōya day pass', detail: 'The JR West Exit tourist office sells the pass. Reach bay 6 by 14:05.' },
      { time: '14:05', title: 'Reach Utsunomiya West Exit bay 6', detail: 'The Ōya bus leaves at 14:20.' },
      { time: '16:00', title: 'Last entry at the Ōya quarry' },
      { time: '16:10', title: 'Last entry at Ōya Kannon' }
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
    21: {
      id: 'tadami-staff-dialog',
      title: 'Tadami Line tickets',
      activity: 'Buy the December 22 Tadami Line tickets',
      action: 'Show staff the ticket request',
      phrase: '12月22日の会津若松から会津宮下までと、会津宮下から会津若松までの片道切符を、それぞれ1枚お願いします。',
      meaning: 'For Dec 22, one one-way ticket Aizu-Wakamatsu to Aizu-Miyashita and one in the reverse direction, please.'
    },
    24: {
      id: 'nikko-staff-dialog',
      title: 'Tobu-Nikkō steam train platform',
      activity: 'SL Taiju Futara 72 · Tobu-Nikkō → Kinugawa-Onsen',
      action: 'Show staff the platform question',
      phrase: '13時03分発、鬼怒川温泉行きの「SL大樹ふたら72号」は、東武日光駅の何番線から発車しますか？',
      meaning: 'Which platform at Tobu-Nikkō does the 13:03 SL Taiju Futara 72 to Kinugawa-Onsen depart from?'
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

  function createStaffDialog(card) {
    const dialog = element('dialog', 'travel-staff-dialog');
    dialog.id = card.id;
    const title = element('h2', '', card.title);
    title.id = `${card.id}-title`;
    dialog.setAttribute('aria-labelledby', title.id);
    const phrase = element('p', 'travel-staff-phrase', card.phrase);
    phrase.lang = 'ja';
    const meaning = element('p', 'travel-aid-detail', card.meaning);
    const form = element('form', 'travel-staff-close');
    form.method = 'dialog';
    const close = element('button', 'travel-action', 'Close');
    close.type = 'submit';
    close.autofocus = true;
    form.append(close);
    dialog.append(title, phrase, meaning, form);
    document.body.append(dialog);
    return dialog;
  }

  function staffButton(card, label) {
    const button = element('button', 'travel-action', label);
    button.type = 'button';
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', () => {
      const dialog = document.getElementById(card.id) || createStaffDialog(card);
      dialog.showModal();
    });
    return button;
  }

  function addStaffTools(panel, container, staffCard) {
    container.append(staffButton(staffCard, 'Show station staff'));
    const name = [...panel.querySelectorAll('.event h4')].find(heading => heading.textContent === staffCard.activity);
    const progress = name?.closest('.event').querySelector('.activity-progress');
    if (progress) {
      const button = staffButton(staffCard, staffCard.action);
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
  travelPanel();
  window.addEventListener('hashchange', travelPanel);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) travelPanel();
  });
  window.setInterval(travelPanel, 30_000);
})();
