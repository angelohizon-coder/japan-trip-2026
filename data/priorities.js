// Stop numbers refer to each day's existing timeline links.
window.tripPriorities = {
  17: [
    { stop: 5, time: 'By 08:05 PHT', title: 'Finish PAL bag drop', type: 'Deadline', detail: 'NAIA Terminal 1. Follow any earlier cutoff on your boarding pass.' },
    { stop: 7, time: '09:05 PHT', title: 'Fly to Haneda on PR422', type: 'Booked' },
    { stop: 20, time: '18:00–18:40', title: 'Pick up collagen tea at Takashimaya', type: 'Main stop', detail: 'Esthe Pro Labo in the New Building, 5F.' }
  ],
  18: [
    { stop: 16, time: '15:40', title: 'Collect CUPNOODLES workshop tickets', type: 'Ticket pickup', detail: 'Pick them up on 1F before going to the workshop on 3F.' },
    { stop: 22, time: '16:30', title: 'My CUPNOODLES Factory', type: 'Booked' },
    { stop: 26, time: '18:30–18:35', title: 'YORUNOYO light-and-music show', type: 'Main stop' }
  ],
  19: [
    { stop: 4, time: '08:07', title: 'Take the Shinkansen to Kōriyama', type: 'Booked', detail: 'Yamabiko 127 / Tsubasa 127 from Tokyo platform 22.' },
    { stop: 8, time: 'After arrival', title: 'Confirm both Ōuchi-juku shuttle rides', type: 'For Dec 20', detail: 'Get the pass and confirm the 10:30 outbound and 12:35 return separately.' },
    { stop: 26, time: '18:00', title: 'Dinner at Shibukawa Donya', type: 'Booked' }
  ],
  20: [
    { stop: 9, time: '10:30', title: 'Take the shuttle to Ōuchi-juku', type: 'Main stop', detail: 'Show your confirmation at Yunokami Onsen. See the thatched main street while you are there.' },
    { stop: 16, time: '12:35', title: 'Take the return shuttle', type: 'Connection', detail: 'Protect the return to Yunokami Onsen for the 13:30 train.' },
    { stop: 25, time: '16:40–16:55', title: 'Buy the Dec 21 Tadami tickets', type: 'For Dec 21', detail: 'Ask for one dated one-way ticket in each direction at the Aizu-Wakamatsu JR counter.' }
  ],
  21: [
    { stop: 3, time: '06:08', title: 'Take the Tadami Line to Aizu-Miyashita', type: 'Main stop', detail: 'Board at Aizu-Wakamatsu platform 4. Your train crosses the first bridge at about 07:23.' },
    { stop: 6, time: 'By 09:00', title: 'Reserve the ≈10:20 return bus', type: 'Deadline', detail: 'Book at the Mishima-juku counter first. Continue to the bridge viewpoint if the trail is safe.' },
    { stop: 18, time: 'Afternoon', title: 'Confirm dinner at Takinoyu', type: 'For Dec 22', detail: 'If your booking is room-only, ask the inn to add dinner during reception hours.' },
    { stop: 24, time: '18:00', title: 'Dinner at Tsuru Ga', type: 'Booked' }
  ],
  22: [
    { stop: 4, time: 'Before 08:14', title: 'Check out and leave bags at Washington Hotel', type: 'Hotel checkout' },
    { stop: 23, time: '13:52', title: 'Return from Kitakata on time', type: 'If visiting Kitakata', detail: 'Arrive at 14:08 and collect your bags before heading to the bus bay.' },
    { stop: 26, time: '15:00', title: 'Take the bus to Takinoyu', type: 'Connection', detail: 'Board green Haikara-san 383 at Aizu-Wakamatsu Station bay 4.' },
    { stop: 29, time: '15:55–16:35', title: 'Take the waterfall-view bath at Takinoyu', type: 'Main stop' }
  ],
  23: [
    { stop: 4, time: 'Until 10:00', title: 'Enjoy Takinoyu until checkout', type: 'Main stop', detail: 'Take a morning soak, leave time for your breakfast sitting, and confirm the checkout time on your booking.' },
    { stop: 12, time: '13:06', title: 'Take Yamabiko 54 to keep the Ōya afternoon', type: 'If visiting Ōya', detail: 'Platform 13 at Kōriyama. Use the Shinkansen supplement with your through-ticket.' },
    { stop: 14, time: 'After arrival', title: 'Buy the Wakayama Farm pass', type: 'For Dec 26', detail: 'Pick it up at the JR Utsunomiya tourist office. Buy the Ōya pass if you can make the bus.' },
    { stop: 23, time: 'Before 16:00', title: 'Visit the Ōya underground quarry', type: 'If on schedule', detail: 'The 14:20 bus is the main plan. Take the 14:55 backup for the quarry alone.' }
  ],
  24: [
    { stop: 10, time: '≈09:48', title: 'Visit Nikkō Tōshōgū Shrine', type: 'If on schedule', detail: 'Leave enough time to reach the steam platform by 12:50.' },
    { stop: 18, time: 'By 12:50', title: 'Reach the steam platform at Tobu-Nikkō', type: 'Deadline', detail: 'Allow time for the walk from the bus stop.' },
    { stop: 19, time: '13:03–14:06', title: 'Ride the SL Taiju Futara 72', type: 'Booked', detail: 'Stay aboard during the Shimo-Imaichi stop.' }
  ],
  25: [
    { stop: 12, time: '10:40', title: 'Take a bath or footbath in Nasu', type: 'If paths are safe', detail: 'Shika no Yu or the Konbairo footbath.' },
    { stop: 27, time: '17:45', title: 'Christmas dinner at Shichirinbo', type: 'Booked' }
  ],
  26: [
    { stop: 26, time: '≈16:30', title: 'See the Ashikaga Flower Park lights', type: 'Main stop', detail: 'Give yourself time in the park. Stay for the drones if the show goes ahead and your return allows.' }
  ],
  27: [
    { stop: 7, time: '≈09:46–10:00', title: 'Drop your bags at Hotel Gracery Tamachi', type: 'Bag drop' },
    { stop: 16, time: '12:05–12:40', title: 'Shop for Gunpla at Yodobashi', type: 'Main stop' },
    { stop: 18, time: '12:50–13:18', title: 'Browse figures and cards at Radio Kaikan', type: 'Main stop' }
  ],
  28: [
    { stop: 18, time: 'By 16:25', title: 'Collect your bags and leave Gracery', type: 'Deadline', detail: 'Keep your airport pouch handy with your passport, boarding pass and charger.' },
    { stop: 20, time: '16:58', title: 'Start the Haneda transfer from Mita', type: 'Connection', detail: 'If you fall behind, use your direct backup from Mita at 20:46 to Haneda T3 at 21:13.' }
  ],
  29: [
    { stop: 3, time: 'By 00:35 JST', title: 'Reach the PR423 gate', type: 'Deadline', detail: 'Follow any earlier time on your boarding pass.' },
    { stop: 4, time: '01:35 JST', title: 'Fly to Manila on PR423', type: 'Booked', detail: 'Scheduled arrival at 05:25 PHT.' }
  ]
};
