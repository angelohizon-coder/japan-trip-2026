window.tripDays = (window.tripDays || []).concat([
  {
    "day": 27,
    "title": "Tsukiji, Akihabara and Ueno",
    "glance": {
      "route": [
        {"time": "07:18", "title": "Utsunomiya → Tamachi", "detail": "Leave platform 7. Change at Shimbashi (09:22), arrive 09:46, then drop your bags at Hotel Gracery."},
        {"time": "11:45", "title": "Tsukiji → Akihabara", "detail": "Return from Okachimachi at 17:42."}
      ],
      "reservations": [
        {
          "status": "Booked",
          "title": "Hotel Gracery Tamachi",
          "stop": 33,
          "related": [{"stop": 7, "label": "Morning bag drop"}]
        },
        {
          "status": "Walk-in",
          "title": "Lunch and dinner",
          "stop": 20,
          "related": [{"stop": 35, "label": "Yakiniku dinner"}]
        },
        {
          "status": "Optional",
          "title": "teamLab Planets",
          "detail": "Get a timed ticket for the Toyosu detour after Tsukiji. It replaces the direct ride to Akihabara.",
          "stop": 14
        }
      ],
      "timed": [
        {
          "time": "11:00",
          "title": "Seafood at Tsukiji",
          "stop": 11
        },
        {
          "time": "13:30",
          "title": "Beef cutlet",
          "stop": 20
        },
        {"time": "15:05", "title": "Café and restroom", "stop": 24},
        {"time": "16:30–17:15", "title": "Hokkaido food fair", "status": "Optional", "stop": 29},
        {
          "time": "19:45",
          "title": "Dinner",
          "stop": 35
        }
      ],
      "stops": [
        {"title": "Kanno Honten", "stop": 11},
        {
          "title": "Yodobashi for Gunpla and Radio Kaikan for gifts",
          "stop": 16,
          "related": [{"stop": 18, "label": "Radio Kaikan"}]
        },
        {
          "title": "Yanaka Coffee in 2k540, then shopping in Ueno",
          "stop": 24,
          "related": [{"stop": 29, "label": "Ueno shops"}]
        }
      ]
    },
    "timeline": [
      {
        "time": "05:55 wake / 06:15 breakfast",
        "mode": "Personal",
        "title": "Breakfast, wash-up and checkout",
        "status": "Planned",
        "details": [
          "06:00–06:15 restroom and wash-up. Have bread and bottled coffee at 06:15. Check out by 06:45 and reach JR P7 by 07:08."
        ],
        "links": []
      },
      {
        "time": "≈06:45–06:50",
        "mode": "Walk (3–5 min)",
        "title": "Walk to JR Utsunomiya",
        "status": "Planned",
        "details": [
          "Smile Hotel → JR Utsunomiya West Exit."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Smile+Hotel+Utsunomiya+Nishiguchi+Ekimae%2C+Utsunomiya&destination=JR+Utsunomiya+Station+West+Exit%2C+Utsunomiya&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈06:50–07:00",
        "mode": "Walk (10 min)",
        "title": "West Exit to platform 7",
        "status": "Planned",
        "details": [
          "JR Utsunomiya West Exit → Utsunomiya P7 Allow time for the gates and lifts."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/248.html"
          }
        ]
      },
      {
        "time": "07:18–09:22",
        "mode": "Train",
        "title": "Utsunomiya to Shimbashi",
        "status": "Planned",
        "details": [
          "Utsunomiya P7 → Shimbashi P1. JR Ueno–Tokyo Line for Atami."
        ],
        "links": [
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR%20Utsunomiya%20Station%2C%20Utsunomiya%2C%20Tochigi%2C%20Japan&destination=Shimbashi%20Station%2C%20Minato%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈09:22–09:32",
        "mode": "Walk (10 min)",
        "title": "Shimbashi transfer to platform 3",
        "status": "Planned",
        "details": [
          "Shimbashi P1 → P3. Stay inside the gates. Allow 20 min between trains."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/E/stations/e877.html"
          }
        ]
      },
      {
        "time": "09:42–09:46",
        "mode": "Train",
        "title": "Shimbashi to Tamachi",
        "status": "Planned",
        "details": [
          "Shimbashi P3 → Tamachi P4. JR Keihin–Tōhoku for Isogo."
        ],
        "links": [
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Shimbashi%20Station%2C%20Minato%20City%2C%20Tokyo%2C%20Japan&destination=Tamachi%20Station%2C%20Minato%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈09:46–10:00",
        "mode": "Walk (10–15 min)",
        "title": "Leave bags at Hotel Gracery Tamachi",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Leave bags before check-in",
            "phrase": "チェックインまで、にもつを あずかって いただけますか？",
            "meaning": "Could you hold my luggage before check-in?"
          },
          {
            "label": "Ask about same-day clothes cleaning",
            "phrase": "チェックインの 前ですが、服の クリーニングを おねがいできますか？\n今日の 夜7時ごろに うけとれますか？",
            "meaning": "I haven’t checked in yet. Can I leave clothes for cleaning? Can I collect them around 7 tonight?"
          },
          {
            "label": "Check what the laundry service takes and how much it costs",
            "phrase": "くつ下や 下着、インナーも 出せますか？\nあわせて いくらですか？",
            "meaning": "Can I also send socks, underwear and base layers? How much is it in total?"
          }
        ],
        "details": [
          "Tamachi P4 → Gracery via Shibaura/East Exit. Allow 10–15 min to leave bags. Depart by 10:15. Hotel access · Bag storage · Tenfuku lunch option",
          "Last-resort laundry. Gracery lists paid clothes cleaning at reception. Use it only if the hotel confirms it can accept laundry before check-in on Sunday, Dec 27. Hand it over by 10:00 JST for the published 19:00 finish. Confirm eligible items, price and pickup time before leaving your clothes."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tamachi+Station+Shibaura+East+Exit%2C+Tokyo&destination=Hotel+Gracery+Tamachi%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Hotel access",
            "url": "https://en.gracery.com/tamachi/access/"
          },
          {
            "label": "Bag storage",
            "url": "https://gracery.com/tamachi/faq/"
          },
          {
            "label": "Gracery’s laundry FAQ",
            "url": "https://www.jalan.net/yad320192/qa/?distCd=01&screenId=UWW3071&smlCd=137105&yadNo=320192"
          }
        ]
      },
      {
        "time": "≈10:15–10:35",
        "mode": "Walk (15–20 min)",
        "title": "Gracery to Mita entrance A4",
        "status": "Planned",
        "details": [
          "Gracery Tamachi → Mita P2 via entrance A4."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Hotel+Gracery+Tamachi%2C+Tokyo&destination=Mita+Station+Exit+A4%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "10:40–10:46",
        "mode": "Train",
        "title": "Mita to Higashi-ginza",
        "status": "Planned",
        "details": [
          "Mita P2 → Higashi-ginza P2. Toei Asakusa local for Aoto."
        ],
        "links": [
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Mita%20Station%2C%20Toei%20Asakusa%20Line%2C%20Minato%20City%2C%20Tokyo%2C%20Japan&destination=Higashi-ginza%20Station%2C%20Toei%20Asakusa%20Line%2C%20Chuo%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈10:46–11:00",
        "mode": "Walk (10–15 min)",
        "title": "Walk to Tsukiji Outer Market",
        "status": "Planned",
        "details": [
          "Higashi-ginza P2 → Kanno Honten, Tsukiji, via Exit 5."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Higashi-ginza+Station+Exit+5%2C+Tokyo&destination=Tsukiji+Kanno+Honten%2C+Tsukiji+Outer+Market%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Tenfuku",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR%20Omori%20Station%20East%20Exit%2C%20Ota%2C%20Tokyo%2C%20Japan&destination=Tenfuku%201-26-2%20Omorikita%2C%20Ota%2C%20Tokyo%2C%20Japan&travelmode=walking"
          },
          {
            "label": "To Akiba",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR%20Omori%20Station%2C%20Ota%2C%20Tokyo%2C%20Japan&destination=JR%20Akihabara%20Station%2C%20Tokyo%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "11:00",
        "mode": "Meal",
        "title": "Seafood at Kanno Honten",
        "status": "Planned",
        "orders": [
          {
            "label": "Kanno tuna and seafood bowl",
            "phrase": "まぐろが 入った かいせんどんを おねがいします。",
            "meaning": "The seafood bowl with tuna, please."
          },
          {
            "label": "Yamachō backup · Rolled omelette skewer",
            "phrase": "くしに さした たまごやきを 1本 おねがいします。",
            "meaning": "One rolled omelette skewer, please."
          },
          {
            "label": "Tenfuku detour · Anago tempura rice bowl",
            "phrase": "あなご天どんを おねがいします。",
            "meaning": "The conger eel tempura rice bowl, please."
          }
        ],
        "details": [
          "Tsukiji’s special open Sunday. Try Kanno’s tuna-and-seafood bowl. Still waiting at 11:05? Get Yamachō’s rolled omelette skewer. Aim to leave at 11:20, by 11:25 at the latest. Dec 27 market calendar"
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tsukiji+Kanno+Honten%2C+Tokyo&destination=Tsukiji+Yamacho%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Kanno",
            "url": "https://tabelog.com/en/tokyo/A1313/A131301/13007619/"
          },
          {
            "label": "Yamachō",
            "url": "https://tabelog.com/en/tokyo/A1313/A131301/13100313/"
          },
          {
            "label": "Dec 27 market calendar",
            "url": "https://www.tsukiji.or.jp/assets/pdf/tsukiji_calendar2026.pdf"
          }
        ]
      },
      {
        "time": "≈11:20–11:30",
        "progressTime": "≈11:25–11:33",
        "mode": "Walk (5–10 min)",
        "title": "Walk to Tsukiji Station",
        "status": "Planned",
        "details": [
          "Tsukiji Outer Market → Tsukiji Station entrance 2. Skip Hongan-ji unless early. Reach the entrance by 11:30 to allow 10 min inside the station."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tsukiji+Kanno+Honten%2C+Tsukiji+Outer+Market%2C+Tokyo&destination=Tsukiji+Station+Exit+2%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Directions",
            "url": "https://www.google.com/maps/search/?api=1&query=Tsukiji+Hongan-ji+Temple+Tokyo"
          }
        ]
      },
      {
        "time": "≈11:30–11:40",
        "progressTime": "≈11:33–11:43",
        "mode": "Walk (10 min)",
        "title": "Tsukiji entrance to platform 2",
        "status": "Planned",
        "details": [
          "Tsukiji entrance 2 → P2. Follow Hibiya Line signs and aim to be on the platform 5 min before the 11:45 train."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.tokyometro.jp/station/tsukiji/yardmap/index_print.html"
          }
        ]
      },
      {
        "time": "11:45–11:54",
        "mode": "Train",
        "title": "Tsukiji to Akihabara",
        "status": "Planned",
        "details": [
          "Tsukiji P2 → Akihabara P2. Stay on the northbound Hibiya Line for the full shopping window. The curry lunch at Hatchobori replaces the 13:30 lunch.",
          "A timed teamLab Planets ticket replaces this ride and cuts into shopping time. Go to Shintomicho P1 for the Yurakucho Line to Toyosu, then continue to Akihabara after your visit."
        ],
        "links": [
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tsukiji%20Station%2C%20Tokyo%20Metro%20Hibiya%20Line%2C%20Chuo%20City%2C%20Tokyo%2C%20Japan&destination=Akihabara%20Station%2C%20Tokyo%20Metro%20Hibiya%20Line%2C%20Chiyoda%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Curry",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Hatchobori%20Station%20Exit%20A3%2C%20Chuo%2C%20Tokyo%2C%20Japan&destination=Curry%20Rodin%203-8-4%20Hatchobori%2C%20Chuo%2C%20Tokyo%2C%20Japan&travelmode=walking"
          },
          {
            "label": "Official teamLab tickets",
            "url": "https://teamlabplanets.dmm.com/en"
          }
        ]
      },
      {
        "time": "≈11:54–12:05",
        "mode": "Walk (10 min)",
        "title": "Walk to Yodobashi Akiba",
        "status": "Planned",
        "details": [
          "Akihabara P2 → Yodobashi Akiba 6F via Exit 3."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Akihabara+Station+Hibiya+Line+Exit+3%2C+Tokyo&destination=Yodobashi+Camera+Multimedia+Akiba%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "12:05–12:40",
        "mode": "Shopping",
        "title": "Gunpla at Yodobashi",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "MG 1/100 Sazabi Ver.Ka",
            "phrase": "エムジーの 100分の1の サザビー、バージョンカトキは ありますか？",
            "meaning": "Do you have the MG 1/100 Sazabi Ver.Ka?"
          },
          {
            "label": "Optional HG 1/144 Aerial Rebuild",
            "phrase": "エイチジーの 144分の1の ガンダムエアリアル かいしゅうがたは ありますか？",
            "meaning": "Do you have the HG 1/144 Gundam Aerial Rebuild?"
          }
        ],
        "details": [
          "Gunpla at Yodobashi 6F. Prioritize Sazabi Ver.Ka and leave room for its box. Ask for Aerial Rebuild if in stock."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Akihabara+Station+Hibiya+Line+Exit+3%2C+Tokyo&destination=Yodobashi+Camera+Multimedia+Akiba%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Yodobashi 6F",
            "url": "https://www.yodobashi.com/ec/store/floor/0018/"
          }
        ]
      },
      {
        "time": "≈12:40–12:50",
        "mode": "Walk (10 min)",
        "title": "Walk to Radio Kaikan",
        "status": "Planned",
        "details": [
          "Yodobashi Akiba → Radio Kaikan on the Electric Town side."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Yodobashi+Camera+Multimedia+Akiba%2C+Tokyo&destination=Akihabara+Radio+Kaikan%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "12:50–13:18",
        "mode": "Shopping",
        "title": "Figures and cards at Radio Kaikan",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Kaiyodo Danbo Mini NR034",
            "phrase": "リボルテックの ダンボーミニ、エヌアール034は ありますか？",
            "meaning": "Do you have the Danbo Mini NR034?"
          },
          {
            "label": "Spider-Man No Way Home BE@RBRICK",
            "phrase": "「スパイダーマン ノー・ウェイ・ホーム」の ベアブリック チェイスは ありますか？",
            "meaning": "Do you have the Spider-Man: No Way Home BE@RBRICK CHASE?"
          },
          {
            "label": "Card Labo Meowth Art Rare singles",
            "phrase": "エムろくエーの ニャースの アートレアを さがしています。\n115ばんの アローラニャース、117ばんの ガラルニャース、120ばんの ニャースは、シングルで 買えますか？",
            "meaning": "Do you have these M6a Art Rares as singles? Alolan Meowth 115/103, Galarian Meowth 117/103 and Meowth 120/103."
          }
        ],
        "details": [
          "Gift shopping at Radio Kaikan. Try Kaiyodo 5F for Danbo Mini, hobby shops for Spider-Man BE@RBRICK and Card Labo 9F for three Meowth singles. Kaiyodo Hobby Lobby 5F ·"
        ],
        "links": [
          {
            "label": "Map",
            "url": "https://www.google.com/maps/search/?api=1&query=Akihabara+Radio+Kaikan"
          },
          {
            "label": "Danbo Mini",
            "url": "https://kaiyodo.co.jp/items/yotuba/nr034/"
          },
          {
            "label": "Spider-Man BE@RBRICK",
            "url": "https://bearbrick.com/6213.html"
          },
          {
            "label": "Card Labo 9F",
            "url": "https://www.c-labo.jp/shop/radiohonten/"
          },
          {
            "label": "Kaiyodo Hobby Lobby 5F",
            "url": "https://akihabara-radiokaikan.co.jp/shoplist/kaiyodo/"
          }
        ]
      },
      {
        "time": "≈13:18–13:21",
        "mode": "Walk (2–3 min)",
        "title": "Walk to Gyukatsu Motomura",
        "status": "Planned",
        "details": [
          "Radio Kaikan → Gyukatsu Motomura Basement lunch counter."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Akihabara+Radio+Kaikan%2C+Tokyo&destination=Gyukatsu+Motomura+Akihabara%2C+1-15-18+Sotokanda%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Mansei",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Gyukatsu+Motomura+Akihabara%2C+1-15-18+Sotokanda%2C+Tokyo&destination=Niku+no+Mansei+Akiba+Place%2C+3-15-1+Sotokanda%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "13:30–14:15",
        "mode": "Meal",
        "title": "Beef-cutlet lunch",
        "status": "Planned",
        "orders": [
          {
            "label": "Motomura 130 g beef-cutlet set",
            "phrase": "130グラムの 牛カツていしょくを おねがいします。",
            "meaning": "The 130-gram beef-cutlet set, please."
          },
          {
            "label": "Ask for one seat",
            "phrase": "一人です。あいている せきは ありますか？",
            "meaning": "Just one person. Is there a seat available?"
          },
          {
            "label": "Mansei backup · Pork-cutlet sandwich",
            "phrase": "まんかつサンドを 一つ、持ち帰りで おねがいします。",
            "meaning": "One Man-katsu pork-cutlet sandwich to take away, please."
          },
          {
            "label": "Curry Rodin detour · Loin cutlet curry",
            "phrase": "ロースカツカレーを おねがいします。",
            "meaning": "The pork-loin cutlet curry, please."
          }
        ],
        "details": [
          "Motomura’s hot-stone beef cutlet (130 g, ¥2,110). No seat by 13:35? Walk 8–10 min to Mansei, AKIBA PLACE 3F, for a pork-cutlet sandwich (~¥1,000)."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Akihabara+Radio+Kaikan%2C+Tokyo&destination=Gyukatsu+Motomura+Akihabara%2C+1-15-18+Sotokanda%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Motomura",
            "url": "https://tabelog.com/en/tokyo/A1310/A131001/13220687/"
          },
          {
            "label": "Mansei",
            "url": "https://tabelog.com/en/tokyo/A1311/A131101/13294321/"
          }
        ]
      },
      {
        "time": "≈14:15–14:20",
        "mode": "Walk (5 min)",
        "title": "Walk to Chūō-dōri",
        "status": "Conditional",
        "details": [
          "From Motomura, pick one route. Walk to Chūō-dōri and Taito HEY if you have the manga. Otherwise go straight to BOOKOFF by the JR Central Gate."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Gyukatsu+Motomura+Akihabara%2C+1-15-18+Sotokanda%2C+Tokyo&destination=Taito+HEY+Akihabara%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Walk to BOOKOFF",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Gyukatsu+Motomura+Akihabara%2C+1-15-18+Sotokanda%2C+Tokyo&destination=BOOKOFF+Akihabara+Ekimae%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈14:20–14:55",
        "progressTime": "14:15–14:55",
        "mode": "Visit",
        "title": "Pedestrian street and arcade",
        "status": "Conditional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "BOOKOFF backup · The three used volume ones",
            "phrase": "「ルリドラゴン」「ふらいんぐうぃっち」「そうそうのフリーレン」の 1かんを さがしています。\nそれぞれ 中古は ありますか？",
            "meaning": "Do you have used copies of volume 1 of RuriDragon, Flying Witch and Frieren?"
          },
          {
            "label": "Hareruya2 backup · Japanese Pokémon booster",
            "phrase": "ポケモンカードの みかいふうの かくちょうパックは ありますか？\n日本語ばんを さがしています。",
            "meaning": "Do you have a sealed Japanese Pokémon booster pack?"
          }
        ],
        "details": [
          "Missing manga? Look for the three volumes at BOOKOFF Akihabara Ekimae (10:00–22:00). Leave by 14:45 for 2k540.",
          "Otherwise, browse Chūō-dōri or try Taito HEY until 14:55. The street is car-free 13:00–17:00 in fair weather. If you ate at Mansei, skip the arcade and go straight to 2k540."
        ],
        "links": [
          {
            "label": "Map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Gyukatsu+Motomura+Akihabara%2C+1-15-18+Sotokanda%2C+Tokyo&destination=Taito+HEY+Akihabara%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Street hours",
            "url": "https://akiba.or.jp/pedestrianzone/"
          },
          {
            "label": "Card Rush",
            "url": "https://www.cardrush-pokemon.jp/phone/page/9"
          },
          {
            "label": "BOOKOFF",
            "url": "https://www.bookoff.co.jp/shop/shop20396.html"
          },
          {
            "label": "Walk to BOOKOFF backup",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Gyukatsu+Motomura+Akihabara%2C+1-15-18+Sotokanda%2C+Tokyo&destination=BOOKOFF+Akihabara+Ekimae%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈14:55–15:05",
        "mode": "Walk (10–15 min)",
        "title": "Walk to 2k540",
        "status": "Planned",
        "details": [
          "Head north to Yanaka Coffee in 2k540, unit D-2. From Taito HEY follow the tracks at 14:55. From BOOKOFF leave at 14:45 for the longer walk."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Taito+HEY+Akihabara%2C+Tokyo&destination=Yanaka+Coffee+2k540+Aki-Oka+Artisan%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "From BOOKOFF",
            "url": "https://www.google.com/maps/dir/?api=1&origin=BOOKOFF+Akihabara+Ekimae%2C+Tokyo&destination=Yanaka+Coffee+2k540+Aki-Oka+Artisan%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "From Mansei",
            "url": "https://www.google.com/maps/dir/?api=1&origin=AKIBA+PLACE%2C+Tokyo&destination=Yanaka+Coffee+2k540+Aki-Oka+Artisan%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "15:05–15:25",
        "mode": "Café",
        "title": "Yanaka Coffee and restroom",
        "status": "Planned",
        "orders": [
          {
            "label": "Hot coffee",
            "phrase": "ホットコーヒーを 一つ おねがいします。",
            "meaning": "One hot coffee, please."
          },
          {
            "label": "Ask to sit in",
            "phrase": "一人です。ここで 飲んでも いいですか？",
            "meaning": "Just one person. May I drink my coffee here?"
          }
        ],
        "details": [
          "Sit down at Yanaka Coffee and use the 2k540 restrooms. Café ASAN is closed Dec 27. Browse a craft studio if early. Leave by 15:25. Shop hours · Dec 27 holiday chart",
          "If your pantry and toiletries list is done, skip TAKEYA1 and walk straight to Matsuzakaya. Finished shopping? Head to JR Okachimachi instead."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Taito+HEY+Akihabara%2C+Tokyo&destination=Yanaka+Coffee+2k540+Aki-Oka+Artisan%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Shop hours",
            "url": "https://www.yanaka-coffeeten.com/shop/"
          },
          {
            "label": "Dec 27 holiday chart",
            "url": "https://www.jrtk.jp/2k540/info/obj/file/000/556/261209-0221_pdfupload.pdf"
          },
          {
            "label": "Straight to Ueno shops",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Yanaka+Coffee+2k540+Aki-Oka+Artisan%2C+Tokyo&destination=Matsuzakaya+Ueno%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Straight to JR Okachimachi",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Yanaka+Coffee+2k540+Aki-Oka+Artisan%2C+Tokyo&destination=JR+Okachimachi+Station+North+Exit%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈15:25–15:35",
        "mode": "Walk (10 min)",
        "title": "Walk to TAKEYA1",
        "status": "Optional",
        "details": [
          "Yanaka Coffee → TAKEYA1."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Yanaka+Coffee+2k540+Aki-Oka+Artisan%2C+Tokyo&destination=TAKEYA1%2C+4-33-2+Taito%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "15:35",
        "mode": "Shopping",
        "title": "Pantry gifts at TAKEYA1",
        "status": "Optional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Ito En 100% matcha, 30 g",
            "phrase": "いとうえんの「お〜いお茶」の まっちゃは ありますか？\nまっちゃ100パーセントの 30グラム入りを さがしています。",
            "meaning": "Do you have the 30 g pack of Ito En Oi Ocha 100% matcha?"
          },
          {
            "label": "Uji hojicha KitKat 10-pack",
            "phrase": "うじほうじ茶の キットカットで、10まい入りは ありますか？",
            "meaning": "Do you have the 10-pack of Uji hojicha KitKats?"
          },
          {
            "label": "Find the furikake",
            "phrase": "ふりかけは どこですか？",
            "meaning": "Where is the furikake seasoning?"
          }
        ],
        "details": [
          "Optional pantry gifts on TAKEYA1 1F. Pick up furikake and Ito En 100% matcha, and Uji hojicha KitKat 10-pack. AEON Shinonome"
        ],
        "links": [
          {
            "label": "Map",
            "url": "https://www.google.com/maps/search/?api=1&query=TAKEYA1%2C+4-33-2+Taito%2C+Tokyo"
          },
          {
            "label": "furikake",
            "url": "https://shop.aeon.com/netsuper/01050000062570/010500000625704902820108019.html"
          },
          {
            "label": "Ito En 100% matcha",
            "url": "https://www.itoen.jp/products/41489/"
          },
          {
            "label": "Uji hojicha KitKat 10-pack",
            "url": "https://prod.factory.nestle.jp/product/type/confectionary/kitkat/souvenir/009418166"
          },
          {
            "label": "AEON Shinonome",
            "url": "https://shoplist.nestle.jp/list?code=4902201182393"
          }
        ]
      },
      {
        "time": "15:50–16:20",
        "mode": "Shopping",
        "title": "Toiletries and tax counter",
        "status": "Optional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "&honey Melty styling stick 4.0",
            "phrase": "アンドハニー メルティの マトメイクスティック、スーパーホールド 4.0は ありますか？",
            "meaning": "Do you have the &honey Melty Matomake styling stick, Super Hold 4.0?"
          },
          {
            "label": "Find Rohto eye drops",
            "phrase": "ロートの 目ぐすりは どこですか？",
            "meaning": "Where are the Rohto eye drops?"
          },
          {
            "label": "Bioré UV Aqua Rich Watery Gel, 70 mL",
            "phrase": "ビオレ ユーブイ アクアリッチの ウォータリージェルで、70ミリリットル入りは ありますか？",
            "meaning": "Do you have the 70 mL Bioré UV Aqua Rich Watery Gel?"
          },
          {
            "label": "Acnes 25 Medical Mist b, 100 mL",
            "phrase": "アクネス25の メディカルミスト ビーで、100ミリリットル入りは ありますか？",
            "meaning": "Do you have the 100 mL Acnes 25 Medical Mist b?"
          },
          {
            "label": "Melano CC serum, 20 mL",
            "phrase": "メラノ シーシーの びようえきで、20ミリリットル入りは ありますか？",
            "meaning": "Do you have the 20 mL Melano CC serum?"
          },
          {
            "label": "Request the tax-free counter procedure",
            "phrase": "めんぜいの てつづきを おねがいします。",
            "meaning": "I'd like to complete the tax-free procedure, please."
          }
        ],
        "details": [
          "Optional TAKEYA1 gifts. On 2F, find styling stick. On 3F, find eye drops and Bioré, Acnes and Melano CC. Use the 3F tax counter for eligible purchases of ¥5,000+ before tax."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Yanaka+Coffee+2k540+Aki-Oka+Artisan%2C+Tokyo&destination=TAKEYA1%2C+4-33-2+Taito%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "TAKEYA1",
            "url": "https://www.takeya.co.jp/shop/en/event/takeya/takeya-ueno-guide/"
          },
          {
            "label": "styling stick",
            "url": "https://www.and-honey.com/matomake/"
          },
          {
            "label": "eye drops",
            "url": "https://jp.rohto.com/c3/eyedrop-a"
          },
          {
            "label": "Bioré",
            "url": "https://www.matsukiyococokara-online.com/store/catalog/product/view/id/4901301413253"
          },
          {
            "label": "Acnes",
            "url": "https://jp.rohto.com/acnes25/m-mist"
          },
          {
            "label": "Melano CC",
            "url": "https://www.matsukiyococokara-online.com/store/catalog/product/view/id/4987241169658"
          },
          {
            "label": "3F tax counter",
            "url": "https://www.takeya.co.jp/shop/en/event/takeya/taxrefund_en/"
          }
        ]
      },
      {
        "time": "≈16:20–16:30",
        "mode": "Walk (8–12 min)",
        "title": "Walk to Ueno department stores",
        "status": "Optional",
        "details": [
          "Leave TAKEYA1 by 16:20 for Matsuzakaya and PARCO_ya Ueno. If the tax counter runs late, skip the department stores and head directly to JR Okachimachi North Gate."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=TAKEYA1%2C+4-33-2+Taito%2C+Tokyo&destination=Matsuzakaya+Ueno%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Straight to JR Okachimachi",
            "url": "https://www.google.com/maps/dir/?api=1&origin=TAKEYA1%2C+4-33-2+Taito%2C+Tokyo&destination=JR+Okachimachi+Station+North+Exit%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "16:30–17:15",
        "mode": "Shopping",
        "title": "Ueno shops and Hokkaido food fair",
        "status": "Optional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Onitsuka Tiger MEXICO 66, yellow and black",
            "phrase": "オニツカタイガーの メキシコ66で、きいろと 黒の ものは ありますか？\nはいてみても いいですか？",
            "meaning": "Do you have the yellow-and-black Onitsuka Tiger MEXICO 66? May I try on a pair?"
          },
          {
            "label": "Mary’s Fancy Chocolate 12- or 20-piece box",
            "phrase": "メリーの ファンシーチョコレートで、12こ入りか 20こ入りは ありますか？",
            "meaning": "Do you have a 12- or 20-piece box of Mary’s Fancy Chocolate?"
          },
          {
            "label": "Find the Hokkaido food fair",
            "phrase": "北海道の ぶっさんてんは どこですか？",
            "meaning": "Where is the Hokkaido food fair?"
          },
          {
            "label": "Find the tax-free counter",
            "phrase": "めんぜいの てつづきは どこで できますか？",
            "meaning": "Where can I complete the tax-free procedure?"
          }
        ],
        "details": [
          "Pick one priority. Shoes at PARCO_ya 1F, family chocolates at Matsuzakaya 1F or the Hokkaido food fair at Matsuzakaya 6F (Dec 11–30, until 19:00 today). Allow for the M2 tax counter. Aim to leave at 17:15, by 17:22 at the latest. Hokkaido Food Fair if time"
        ],
        "links": [
          {
            "label": "Directions",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Matsuzakaya%20Ueno%2C%20Tokyo&destination=JR%20Okachimachi%20Station%20North%20Gate%2C%20Tokyo&travelmode=walking"
          },
          {
            "label": "Hokkaido Food Fair if time",
            "url": "https://www.matsuzakaya.co.jp/ueno/topics/hokkaidobussanten_261211.html"
          }
        ]
      },
      {
        "time": "≈17:15–17:35",
        "progressTime": "≈17:22–17:37",
        "mode": "Walk (15–20 min)",
        "title": "Walk to Okachimachi Station",
        "status": "Planned",
        "details": [
          "Ueno shops → JR Okachimachi North Gate → P2. Allow 15–20 min including stairs. Aim for the platform by 17:35 for the 17:42 train."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Matsuzakaya+Ueno%2C+Tokyo&destination=JR+Okachimachi+Station+North+Exit%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "17:42–17:57",
        "mode": "Train",
        "title": "Okachimachi to Tamachi",
        "status": "Planned",
        "details": [
          "Okachimachi P2 → Tamachi P3. JR Yamanote outer loop via Tokyo and Shinagawa."
        ],
        "links": [
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Okachimachi%20Station%2C%20Taito%20City%2C%20Tokyo%2C%20Japan&destination=Tamachi%20Station%2C%20Minato%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈17:57–18:12",
        "mode": "Walk (10–15 min)",
        "title": "Return to Hotel Gracery Tamachi",
        "status": "Planned",
        "details": [
          "Tamachi P3 → Gracery Tamachi via East Exit."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tamachi+Station+Shibaura+East+Exit%2C+Tokyo&destination=Hotel+Gracery+Tamachi%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "18:15–19:25",
        "mode": "Errand",
        "title": "Check in and pack",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Check in at Gracery",
            "phrase": "よやくしています。チェックインを おねがいします。",
            "meaning": "I have a reservation. I'd like to check in, please."
          },
          {
            "label": "Collect clothes from reception",
            "phrase": "今朝 クリーニングに 出した 服を うけとりたいです。",
            "meaning": "I'd like to collect the clothes I left for cleaning this morning."
          }
        ],
        "details": [
          "Check in, pack the Gunpla first and cushion the chocolates. Keep tomorrow’s clothes and tax-free goods accessible.",
          "If reception took your laundry this morning, collect it at 19:00 JST or the agreed time during this packing block. Allow time to leave by 19:25 for dinner."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tamachi+Station+Shibaura+East+Exit%2C+Tokyo&destination=Hotel+Gracery+Tamachi%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈19:25–19:35",
        "mode": "Walk (8–10 min)",
        "title": "Walk to Yakiniku LIKE",
        "status": "Planned",
        "details": [
          "Gracery Tamachi → Yakiniku LIKE Dinner at Nagisa Terrace 1F."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Hotel+Gracery+Tamachi%2C+Tokyo&destination=Yakiniku+LIKE+Tamachi+Shibaura%2C+3-1-32+Shibaura%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Yakitori",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Hotel+Gracery+Tamachi%2C+Tokyo&destination=Torikizoku+Tamachi+Mita%2C+5-22-3+Shiba%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "19:45–20:40",
        "mode": "Meal",
        "title": "Yakiniku dinner",
        "status": "Planned",
        "orders": [
          {
            "label": "Yakiniku LIKE kalbi set",
            "phrase": "カルビセットを おねがいします。",
            "meaning": "The kalbi set, please."
          },
          {
            "label": "Kōshū Ichiba backup · Wonton noodles",
            "phrase": "ワンタンめんを おねがいします。",
            "meaning": "The wonton noodles, please."
          },
          {
            "label": "Torikizoku option · Counter seat and yakitori",
            "phrase": "一人です。カウンターの せきは あいていますか？\nももきぞくやきを、たれで おねがいします。",
            "meaning": "Just one person. Is there a counter seat? Chicken thigh and leek skewers with tare sauce, please."
          }
        ],
        "details": [
          "Grill the kalbi set at Yakiniku LIKE (~¥990). No seat by 19:55? Walk 3–5 min to Kōshū Ichiba, Musubu Tamachi Station Tower S 1F, for wonton noodles (¥1,000–¥1,500)."
        ],
        "links": [
          {
            "label": "Directions",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Yakiniku+LIKE+Tamachi+Shibaura%2C+Tokyo&destination=%E5%BA%83%E5%B7%9E%E5%B8%82%E5%A0%B4+%E7%94%B0%E7%94%BA%E5%BA%97+3-1-21+Shibaura%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Yakiniku LIKE",
            "url": "https://tabelog.com/en/tokyo/A1314/A131402/13246311/"
          },
          {
            "label": "wonton noodles",
            "url": "https://tabelog.com/en/tokyo/A1314/A131402/13228436/"
          }
        ]
      },
      {
        "time": "≈20:40–20:45",
        "mode": "Walk (3–5 min)",
        "title": "Buy breakfast supplies",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Find bread and bottled coffee",
            "phrase": "パンと ペットボトルの コーヒーは どこに ありますか？",
            "meaning": "Where are the bread and bottled coffee?"
          }
        ],
        "details": [
          "Yakiniku LIKE → Life Musubu Tamachi for breakfast supplies."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Yakiniku+LIKE+Tamachi+Shibaura%2C+3-1-32+Shibaura%2C+Tokyo&destination=Life+Musubu+Tamachi%2C+Shibaura%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Directions",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Yakiniku+LIKE+Tamachi+Shibaura%2C+3-1-32+Shibaura%2C+Tokyo&destination=Hotel+Gracery+Tamachi%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Peacock",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Hotel+Gracery+Tamachi%2C+Minato+City%2C+Tokyo&destination=Peacock+Store+Shibaura+Island%2C+Minato+City%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈20:55–21:00",
        "mode": "Walk (4–6 min)",
        "title": "Return to Gracery Tamachi",
        "status": "Planned",
        "details": [
          "Life Musubu Tamachi → Gracery Tamachi."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Life+Musubu+Tamachi%2C+Shibaura%2C+Tokyo&destination=Hotel+Gracery+Tamachi%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "21:05–21:35",
        "mode": "Personal",
        "title": "Shower and pack the airport day bag",
        "status": "Planned",
        "details": [
          "Shower and pack the airport day bag. Keep a change of clothes handy."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Life+Musubu+Tamachi%2C+Shibaura%2C+Tokyo&destination=Hotel+Gracery+Tamachi%2C+Tokyo&travelmode=walking"
          }
        ]
      }
    ],
    "notes": [
      {
        "title": "Alternative morning market and lunch detours",
        "status": "Conditional",
        "items": [
          "Alternative morning market. For Utsunomiya’s year-end market, use the south or west gate, 08:00–08:45. Skip Tsukiji. Take the 09:23 JR to Tokyo, drop bags at Gracery and continue to Akihabara. City market notice 09:23 JR",
          "Video lunch option · Tenfuku, Ōmori. For the tempura spot at 15:44, leave Gracery by 10:15. Take the 10:36 Keihin-Tōhoku from Tamachi P4 to Ōmori (~10:47), then allow 10–15 min via the East Exit. Regular Sunday lunch runs 11:00–14:00 and can sell out. Try the anago tendon (¥2,800). Confirm year-end hours before this detour, which replaces Tsukiji and the Akihabara lunch. Lunch menu 10:36 train Video 15:44 Restaurant hours",
          "Video lunch option · Curry Rodin. Take the 11:45 Hibiya train from Tsukiji and get off at the next stop, Hatchobori. Walk 4 min from Exit A3 and aim for lunch around noon. Try loin katsu curry (¥1,255). Bring cash and confirm Dec 27 holiday hours. After lunch, continue to Akihabara by Hibiya Line and skip the 13:30 lunch. If the queue is long, go straight to Akihabara. Allow an extra ¥178 IC fare. Tabelog · · Menu · Video 13:42 Restaurant hours"
        ],
        "links": [
          {
            "label": "City market notice",
            "url": "https://www.city.utsunomiya.lg.jp/sangyo/sangyo/ichiba/1014347.html"
          },
          {
            "label": "09:23 JR",
            "url": "https://timetables.jreast.co.jp/en/2612/train/070/070551.html"
          },
          {
            "label": "Lunch menu",
            "url": "https://www.tenfuku.tokyo/lunch.html"
          },
          {
            "label": "10:36 train",
            "url": "https://timetables.jreast.co.jp/en/2612/train/120/120061.html"
          },
          {
            "label": "Video 15:44",
            "url": "https://www.youtube.com/watch?v=KPkIf-hRF-M&t=944s"
          },
          {
            "label": "Restaurant hours",
            "url": "https://www.tenfuku.tokyo/"
          },
          {
            "label": "Tabelog",
            "url": "https://tabelog.com/en/tokyo/A1302/A130203/13048485/"
          },
          {
            "label": "Menu",
            "url": "https://www.rodinkun.jp/menu"
          },
          {
            "label": "Video 13:42",
            "url": "https://www.youtube.com/watch?v=KPkIf-hRF-M&t=822s"
          },
          {
            "label": "Restaurant hours",
            "url": "https://www.rodinkun.jp/shop"
          }
        ]
      },
      {
        "title": "Optional teamLab Planets detour",
        "status": "Optional",
        "items": [
          "Optional teamLab Planets. The Toyosu museum schedules 08:00–22:00 on Dec 27, with final admission at 21:00. Only take the detour if a timed ticket fits the shopping time you are willing to give up. Check remaining slots on the official ticket site. Klook Official tickets Museum schedule",
          "Optional teamLab detour. From Shintomicho entrance 4, take Yurakucho Line platform 1 to Toyosu, Exit 7, then walk 10 minutes. Afterward take Toyosu platform 4 to Yurakucho, exit D7 to JR Kyobashi Gate, then Yamanote platform 2 to Akihabara. Tickets from ¥4,600"
        ],
        "links": [
          {
            "label": "Klook",
            "url": "https://www.klook.com/en-PH/activity/25300-teamlab-planets-toyosu-tokyo-ticket/"
          },
          {
            "label": "Official tickets",
            "url": "https://teamlabplanets.dmm.com/en"
          },
          {
            "label": "Museum schedule",
            "url": "https://www.teamlab.art/e/planets/"
          }
        ]
      },
      {
        "title": "Backup dinner, takeaway and next-day breakfast",
        "status": "Conditional",
        "items": [
          "Optional izakaya · Torikizoku Tamachi Mita. If you want yakitori tonight, allow 15–20 min from Gracery via Tamachi West/Mita Exit. Ask for one counter seat and order chicken thigh and leek with tare (¥410). Tabelog",
          "Akihabara takeaway · Niku no Mansei. If the beef-cutlet counter is busy, walk 8–10 min to AKIBA PLACE 3F. Ask for the house pork-cutlet sandwich, 万かつサンド（まんかつさんど）. Allow about ¥1,000. Tabelog",
          "Breakfast for tomorrow. Life Musubu Tamachi is a 4–6 min walk from Gracery and stays open until midnight. Buy bread and bottled coffee. Peacock Shibaura Island is open 24 hours, about 9 min from the hotel. Life hours Peacock hours"
        ],
        "links": [
          {
            "label": "Tabelog",
            "url": "https://tabelog.com/en/tokyo/A1314/A131402/13315231/"
          },
          {
            "label": "Tabelog",
            "url": "https://tabelog.com/en/tokyo/A1311/A131101/13294321/"
          },
          {
            "label": "Life hours",
            "url": "https://store.lifecorp.jp/detail/east638/"
          },
          {
            "label": "Peacock hours",
            "url": "https://aeonfoodstyle.com/stores/7933/"
          }
        ]
      },
      {
        "title": "Pedestrian street, food fair and subway fares",
        "items": [
          "Dec 27 · Akihabara and Ueno. Walk Chūō-dōri during its Sunday pedestrian hours after lunch, weather permitting. From 16:30–17:15, the Hokkaido food fair is an option in Matsuzakaya Ueno, 6F, during your shopping stop. Pedestrian hours Food fair",
          "Tokyo subway fares. Tap your IC card for both rides (¥356 total). The day pass is ¥1,000. Fare options"
        ],
        "links": [
          {
            "label": "Pedestrian hours",
            "url": "https://www.akiba.jp/"
          },
          {
            "label": "Food fair",
            "url": "https://www.matsuzakaya.co.jp/ueno/topics/hokkaidobussanten_261211.html"
          },
          {
            "label": "Fare options",
            "url": "https://www.tokyometro.jp/en/ticket/travel/index.html"
          }
        ]
      },
      {
        "title": "Estimated daily spend and transfer time",
        "items": [
          "Allow 20 min at Shimbashi and 54 min from Tamachi to Mita, including the hotel bag drop. Route alternatives",
          "Estimated spend ¥7,500–¥10,500 before shopping. Includes rail from Utsunomiya, breakfast, the Tsukiji stop, lunch and dinner. Optional teamLab admission is extra. Shopping budget"
        ],
        "links": []
      },
      {
        "title": "Train timetables",
        "links": [
          {
            "label": "Utsunomiya → Shimbashi · Full timetable",
            "url": "https://timetables.jreast.co.jp/2612/timetable/tt0248/0248061.html"
          },
          {
            "label": "Shimbashi → Tamachi · Full timetable",
            "url": "https://timetables.jreast.co.jp/2612/timetable/tt0877/0877071.html"
          },
          {
            "label": "Mita → Higashi-ginza · Full timetable",
            "url": "https://www.kotsu.metro.tokyo.jp/subway/timetable/asakusa/n/A08NH.html"
          },
          {
            "label": "Tsukiji → Akihabara · Full timetable",
            "url": "https://time.ekitan.com/train/TimeStation/273-11_D1_DW2_SC1.shtml"
          },
          {
            "label": "Tsukiji → Akihabara · Operator",
            "url": "https://www.tokyometro.jp/lang_en/station/tsukiji/timetable/index.html"
          },
          {
            "label": "Okachimachi → Tamachi · Full timetable",
            "url": "https://timetables.jreast.co.jp/2612/timetable/tt0355/0355011.html"
          },
          {
            "label": "Shintomicho → Toyosu · Full timetable",
            "url": "https://time.ekitan.com/train/TimeStation/271-19_D2_DW2_SC1.shtml"
          },
          {
            "label": "Shintomicho → Toyosu · Operator",
            "url": "https://www.tokyometro.jp/lang_en/station/shintomicho/timetable/index.html"
          },
          {
            "label": "Toyosu → Yurakucho · Full timetable",
            "url": "https://time.ekitan.com/train/TimeStation/271-21_D1_DW2_SC1.shtml"
          },
          {
            "label": "Toyosu → Yurakucho · Operator",
            "url": "https://www.tokyometro.jp/lang_en/station/toyosu/timetable/index.html"
          },
          {
            "label": "Yurakucho → Akihabara · Full timetable",
            "url": "https://timetables.jreast.co.jp/2612/timetable/tt1617/1617021.html"
          }
        ]
      }
    ]
  },
  {
    "day": 28,
    "title": "Shinagawa and the airport line",
    "glance": {
      "route": [
        {"time": "09:51", "title": "Tamachi → Shinagawa", "detail": "Leave from Tamachi platform 3."},
        {"time": "16:58", "title": "Mita → Haneda Terminal 3", "detail": "Ride through to T3 at 17:23 or stop for dinner and a footbath. Leave Kamata at 18:29 and Tenkūbashi at 19:42."}
      ],
      "reservations": [
        {"status": "Tickets", "title": "Aqua Park · ¥2,800", "detail": "Buy online or at the aquarium.", "stop": 6},
        {
          "status": "Walk-in",
          "title": "Tonkatsu Aoki and Haneda shower",
          "stop": 22,
          "related": [{"stop": 30, "label": "Haneda shower"}]
        }
      ],
      "timed": [
        {"time": "10:15", "title": "Enter Aqua Park", "stop": 6},
        {"time": "By 11:15", "title": "Find a seat", "stop": 7},
        {"time": "11:30–11:45", "title": "Dolphin show", "stop": 6},
        {
          "time": "≈12:40",
          "title": "Vermicular takeaway lunch",
          "stop": 9
        },
        {"time": "By 16:25", "title": "Leave Gracery with bags", "stop": 19},
        {
          "time": "17:30",
          "title": "Tonkatsu Aoki dinner",
          "stop": 22
        },
        {"time": "Aim for 20:10", "title": "Haneda shower", "stop": 30}
      ],
      "stops": [
        {
          "title": "Aqua Park and Gateway Park",
          "stop": 6,
          "related": [{"stop": 10, "label": "Gateway Park benches"}]
        },
        {
          "title": "OCHA STREET and Café Ensemble",
          "stop": 12,
          "related": [{"stop": 14, "label": "Café Ensemble and restroom"}]
        },
        {"title": "Tenkūbashi footbath", "status": "Conditional", "detail": "Stop if on schedule.", "stop": 26}
      ]
    },
    "timeline": [
      {
        "time": "06:30 wake / 07:00 breakfast",
        "mode": "Personal",
        "title": "Breakfast, shower and packing",
        "status": "Planned",
        "details": [
          "06:35–06:55 shower and room restroom. Have Life bread and bottled coffee, or buffet toast and coffee if included. Pack passport and tax-free goods within reach. A second shower is available at Haneda."
        ],
        "links": []
      },
      {
        "time": "≈09:15–09:30",
        "mode": "Walk (10–15 min)",
        "title": "Checkout and walk to Tamachi",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Check out and leave your bags",
            "phrase": "チェックアウトを おねがいします。\n午後まで にもつを あずかって いただけますか？",
            "meaning": "I'd like to check out. Could you hold my luggage until the afternoon?"
          }
        ],
        "details": [
          "Gracery Tamachi → Tamachi East Entrance. Check out and leave bags at reception if arranged. Reach the entrance by 09:25–09:35 and P3 by 09:45. Hotel access",
          "Skip new laundry drop-off on Dec 28. The published 19:00 JST finish is after your 16:25 departure for Haneda."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Hotel+Gracery+Tamachi%2C+Tokyo&destination=Tamachi+Station+Shibaura+East+Exit%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Hotel access",
            "url": "https://en.gracery.com/tamachi/access/"
          }
        ]
      },
      {
        "time": "≈09:30–09:40",
        "mode": "Walk (10 min)",
        "title": "East Entrance to platform 3",
        "status": "Planned",
        "details": [
          "Tamachi East Entrance → Tamachi P3 Follow Yamanote Line signs."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/e/stations/e976.html"
          }
        ]
      },
      {
        "time": "09:51–09:56",
        "mode": "Train",
        "title": "Tamachi to Shinagawa",
        "status": "Planned",
        "details": [
          "Tamachi 田町 P3 → Shinagawa 品川 P3. JR Yamanote outer loop, ¥155 IC. JR train"
        ],
        "links": [
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tamachi%20Station%2C%20Minato%20City%2C%20Tokyo%2C%20Japan&destination=Shinagawa%20Station%2C%20Minato%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          },
          {
            "label": "JR train",
            "url": "https://timetables.jreast.co.jp/en/2612/train/115/119261.html"
          }
        ]
      },
      {
        "time": "≈09:56–10:11",
        "mode": "Walk (10–15 min)",
        "title": "Walk to Maxell Aqua Park",
        "status": "Planned",
        "details": [
          "Shinagawa P3 → Maxell Aqua Park Take Takanawa/West Exit to Shinagawa Prince Hotel."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Shinagawa+Station+Takanawa+Exit%2C+Tokyo&destination=Maxell+Aqua+Park+Shinagawa%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "10:15–12:10",
        "mode": "Visit",
        "title": "Maxell Aqua Park and dolphin show",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Buy one Aqua Park adult admission ticket",
            "phrase": "大人の 入場けんを 1まい おねがいします。",
            "meaning": "One adult admission ticket, please."
          },
          {
            "label": "Find the 11:30 dolphin show",
            "phrase": "11時30分の イルカショーは どこで 見られますか？",
            "meaning": "Where can I see the 11:30 dolphin show?"
          }
        ],
        "details": [
          "Maxell Aqua Park Shinagawa opens at 10:00. Enter at 10:15, ¥2,800. See the jellyfish, then reach The Stadium (2F) by 11:15 for the 11:30–11:45 dolphin show. Leave by 12:10. Official web ticket · Show times"
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Shinagawa+Station+Takanawa+Exit%2C+Tokyo&destination=Maxell+Aqua+Park+Shinagawa%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Official web ticket",
            "url": "https://www.asoview.com/item/ticket/ticket0000007099/"
          },
          {
            "label": "Show times",
            "url": "https://www.aqua-park.jp/en/aqua/event/"
          }
        ]
      },
      {
        "time": "≈11:10–11:15",
        "mode": "Walk (5 min)",
        "title": "Jellyfish gallery to The Stadium",
        "status": "Planned",
        "details": [
          "Aqua Park jellyfish gallery → The Stadium, 2F."
        ],
        "links": [
          {
            "label": "Floors",
            "url": "https://www.aqua-park.jp/aqua/guide/"
          }
        ]
      },
      {
        "time": "≈12:10–12:40",
        "mode": "Walk (25–30 min)",
        "title": "Walk to Vermicular bakery",
        "status": "Planned",
        "details": [
          "Maxell Aqua Park → Vermicular bakery, NEWoMan Takanawa North 2F.",
          "Cold or rainy? Skip the long walk and eat Hirugao EX shio ramen at Shinagawa Prince Hotel, Annex Tower 2F. If skipping NEWoMan, return to Tamachi from Shinagawa P1 at 15:01."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Maxell+Aqua+Park+Shinagawa%2C+Tokyo&destination=Vermicular+Pot+Made+Bakery+NEWoMan+Takanawa%2C+Minato%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Hirugao EX",
            "url": "https://tabelog.com/en/tokyo/A1314/A131403/13127961/"
          },
          {
            "label": "Walk to Shinagawa",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Shinagawa+Prince+Hotel+Annex+Tower%2C+Tokyo&destination=Shinagawa+Station+Takanawa+Exit%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈12:40–13:10",
        "mode": "Meal",
        "title": "Takeaway lunch and picnic",
        "status": "Planned",
        "orders": [
          {
            "label": "Vermicular curry bun to take away",
            "phrase": "カレーパンを 一つ、持ち帰りで おねがいします。",
            "meaning": "One curry bun to take away, please."
          },
          {
            "label": "Seijo Ishii backup · Find the bento",
            "phrase": "おべんとうは どこですか？",
            "meaning": "Where are the bento boxes?"
          },
          {
            "label": "Rain or cold backup · Hirugao EX shio ramen",
            "phrase": "しおラーメンを 一つ おねがいします。",
            "meaning": "One shio ramen, please."
          }
        ],
        "details": [
          "Vermicular curry bun, about ¥580. If sold out or still waiting at 12:45, get a bento at Seijo Ishii, South 1F (¥700–¥1,200). Eat at Gateway Park. Bakery · Benches"
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Maxell+Aqua+Park+Shinagawa%2C+Tokyo&destination=Vermicular+Pot+Made+Bakery+NEWoMan+Takanawa%2C+Minato%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Seijo Ishii",
            "url": "https://www.newoman.jp/takanawa/floorguide/detail/index_scd-002904.html"
          },
          {
            "label": "Bakery",
            "url": "https://tabelog.com/en/tokyo/A1314/A131403/13313752/"
          },
          {
            "label": "Benches",
            "url": "https://www.takanawagateway-city.com/news/detail.php?page=c2410"
          }
        ]
      },
      {
        "time": "≈12:45–12:50",
        "mode": "Walk (3–5 min)",
        "title": "Walk to Gateway Park benches",
        "status": "Conditional",
        "details": [
          "Vermicular bakery, North 2F → Gateway Park Eat takeaway on a plaza bench."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Vermicular+Pot+Made+Bakery+NEWoMan+Takanawa%2C+Minato%2C+Tokyo&destination=Gateway+Park%2C+Takanawa+Gateway+City%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈13:10–13:20",
        "mode": "Walk (5–10 min)",
        "title": "Walk to OCHA STREET",
        "status": "Planned",
        "details": [
          "Gateway Park → OCHA STREET, South 4F Find +Lab 2 inside NEWoMan South."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Gateway+Park%2C+Takanawa+Gateway+City%2C+Tokyo&destination=NEWoMan+Takanawa+South%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "13:20–13:35",
        "mode": "Café",
        "title": "Yame tea at OCHA STREET",
        "status": "Planned",
        "orders": [
          {
            "label": "Try Yame tea",
            "phrase": "やめ茶を 飲んでみたいです。",
            "meaning": "I'd like to try Yame tea."
          }
        ],
        "details": [
          "Try Yame tea at OCHA STREET (+Lab 2), NEWoMan South 4F."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Gateway+Park%2C+Takanawa+Gateway+City%2C+Tokyo&destination=NEWoMan+Takanawa+South%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈13:35–13:40",
        "mode": "Walk (5 min)",
        "title": "Walk to Bunkitsu and Café Ensemble",
        "status": "Planned",
        "details": [
          "OCHA STREET, South 4F → Bunkitsu / Café Ensemble, South 5F Bookshop, seated tea break and mall restroom."
        ],
        "links": [
          {
            "label": "Floors",
            "url": "https://www.newoman.jp/takanawa/floorguide/index.html"
          }
        ]
      },
      {
        "time": "13:40–14:15",
        "mode": "Café",
        "title": "Café Ensemble and restroom",
        "status": "Planned",
        "orders": [
          {
            "label": "Check for cinnamon-sugar churros",
            "phrase": "シナモンシュガーの チュロスは ありますか？\nあれば 一つ おねがいします。",
            "meaning": "Do you have cinnamon-sugar churros? If so, one please."
          },
          {
            "label": "Ask about the lounge",
            "phrase": "一人です。ラウンジを 使いたいのですが、料金は いくらですか？",
            "meaning": "Just one person. I'd like to use the lounge. How much is the charge?"
          }
        ],
        "details": [
          "Browse Bunkitsu Tokyo (South 5F), sit at Café Ensemble (lounge charge) and use the mall restroom. If lunch runs late, skip the café. Leave by 14:30 and reach Takanawa Gateway P1 by 14:53 for the 15:03 train. Tea pop-up · Bookshop & café"
        ],
        "links": [
          {
            "label": "Floors",
            "url": "https://www.newoman.jp/takanawa/floorguide/index.html"
          },
          {
            "label": "Tea pop-up",
            "url": "https://nihonchaseikatsu.com/ochastreetwinter26/"
          },
          {
            "label": "Bookshop & café",
            "url": "https://www.newoman.jp/takanawa/floorguide/detail/?scd=003554"
          }
        ]
      },
      {
        "time": "≈14:30–14:40",
        "mode": "Walk (5–10 min)",
        "title": "Walk to Takanawa Gateway platform 1",
        "status": "Planned",
        "details": [
          "NEWoMan South 5F → Takanawa Gateway P1 Follow connected station signs."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/en/e/stations/e1750.html"
          }
        ]
      },
      {
        "time": "15:03–15:06",
        "mode": "Train",
        "title": "Takanawa Gateway to Tamachi",
        "status": "Planned",
        "details": [
          "Takanawa Gateway P1 → Tamachi P2. Reach P1 by 14:53. JR Yamanote inner loop toward Tokyo, ¥155 IC. JR train"
        ],
        "links": [
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Takanawa%20Gateway%20Station%2C%20Minato%20City%2C%20Tokyo%2C%20Japan&destination=Tamachi%20Station%2C%20Minato%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          },
          {
            "label": "JR train",
            "url": "https://timetables.jreast.co.jp/en/2612/train/055/058511.html"
          }
        ]
      },
      {
        "time": "≈15:06–15:21",
        "mode": "Walk (15 min)",
        "title": "Return to Hotel Gracery Tamachi",
        "status": "Planned",
        "details": [
          "Tamachi P2 → Gracery Tamachi Use East Exit. Collect and repack bags."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tamachi+Station+Shibaura+East+Exit%2C+Tokyo&destination=Hotel+Gracery+Tamachi%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "15:25–16:25",
        "mode": "Errand",
        "title": "Collect and repack luggage",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Collect your stored luggage",
            "phrase": "あずけた にもつを うけとりたいです。",
            "meaning": "I'd like to collect the luggage I left here."
          }
        ],
        "details": [
          "Collect your suitcase and sort purchases at Gracery. Leave by 16:25.",
          "Put your passport, boarding pass and charger in your airport pouch. Keep a change of clothes accessible if you plan to shower at Haneda."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tamachi+Station+Shibaura+East+Exit%2C+Tokyo&destination=Hotel+Gracery+Tamachi%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈16:25–16:50",
        "mode": "Walk (20–25 min)",
        "title": "Gracery to Mita with luggage",
        "status": "Planned",
        "details": [
          "Gracery Tamachi → Mita P1 with luggage. Use entrance A4 or the A3 lift. Allow time to tap in."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Hotel+Gracery+Tamachi%2C+Tokyo&destination=Mita+Station+Exit+A4%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "16:58–17:14",
        "mode": "Train",
        "title": "Mita to Keikyu Kamata",
        "status": "Planned",
        "details": [
          "Mita 三田 P1 → Keikyu Kamata 京急蒲田 P1. Toei Asakusa / Keikyu express, ¥406 IC to Kamata. Get off at 17:14 for Aoki. On the 17:08 backup, arrive at 17:24 and go straight to Tenya (Wing Kitchen 1F).",
          "Stay aboard either Haneda-bound express from Mita P1 to skip dinner and the footbath. The 16:58 reaches T3 at 17:23 and the 17:08 at 17:33."
        ],
        "links": [
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Mita%20Station%2C%20Toei%20Asakusa%20Line%2C%20Minato%20City%2C%20Tokyo%2C%20Japan&destination=Keikyu%20Kamata%20Station%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Tenya",
            "url": "https://tabelog.com/en/tokyo/A1315/A131503/13189874/"
          },
          {
            "label": "Toei times",
            "url": "https://www.kotsu.metro.tokyo.jp/subway/timetable/asakusa/A08SD.html"
          },
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Mita%20Station%2C%20Toei%20Asakusa%20Line%2C%20Minato%20City%2C%20Tokyo%2C%20Japan&destination=Keikyu%20Kamata%20Station%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Direct to Haneda T3",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Hotel+Gracery+Tamachi%2C+Minato+City%2C+Tokyo&destination=Haneda+Airport+Terminal+3%2C+Tokyo&travelmode=transit"
          },
          {
            "label": "Through trains (PDF)",
            "url": "https://www.keikyu.co.jp/ride/kakueki/pdf/other_weekday.pdf#page=7"
          }
        ]
      },
      {
        "time": "≈17:14–17:24",
        "mode": "Walk (5–10 min)",
        "title": "Walk to Tonkatsu Aoki",
        "status": "Planned",
        "details": [
          "Keikyu Kamata P1 → Tonkatsu Aoki via West Exit and Asuto Arcade. Skip this walk on the 17:08 backup and pick up dinner at Tenya."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Keikyu+Kamata+Station+West+Exit%2C+Tokyo&destination=Tonkatsu+Aoki+Keikyu+Kamata%2C+4-19-1+Kamata%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "17:30–18:05",
        "mode": "Meal",
        "title": "Tonkatsu dinner",
        "status": "Planned",
        "orders": [
          {
            "label": "Tonkatsu Aoki pork-loin set",
            "phrase": "ロースカツていしょくを おねがいします。",
            "meaning": "The pork-loin cutlet set, please."
          },
          {
            "label": "Ask for one counter seat",
            "phrase": "一人です。カウンターの せきは あいていますか？",
            "meaning": "Just one person. Is there a counter seat available?"
          },
          {
            "label": "Tenya backup · Tempura rice bowl to take away",
            "phrase": "天どんを 一つ、持ち帰りで おねがいします。",
            "meaning": "One tempura rice bowl to take away, please."
          }
        ],
        "details": [
          "Tonkatsu Aoki loin set, ¥1,500–¥2,500. No seat by 17:35? Get a takeaway tempura rice bowl at Tenya (Wing Kitchen 1F). Leave for P4 by 18:05."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Keikyu+Kamata+Station+West+Exit%2C+Tokyo&destination=Tonkatsu+Aoki+Keikyu+Kamata%2C+4-19-1+Kamata%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "Aoki",
            "url": "https://tabelog.com/en/tokyo/A1315/A131503/13264081/"
          },
          {
            "label": "Tenya",
            "url": "https://tabelog.com/en/tokyo/A1315/A131503/13189874/"
          }
        ]
      },
      {
        "time": "≈18:05–18:20",
        "mode": "Walk (10–15 min)",
        "title": "Return to Keikyu Kamata platform 4",
        "status": "Planned",
        "details": [
          "Tonkatsu Aoki → Keikyu Kamata P4 (2F) via West Exit. Allow 10–15 min with luggage. Be on the platform by 18:20."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tonkatsu+Aoki+Keikyu+Kamata%2C+4-19-1+Kamata%2C+Tokyo&destination=Keikyu+Kamata+Station+West+Exit%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "18:29–18:35",
        "mode": "Train",
        "title": "Keikyu Kamata to Tenkūbashi",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Check the train stops at Tenkūbashi",
            "phrase": "この 電車は てんくうばしに 止まりますか？",
            "meaning": "Does this train stop at Tenkūbashi?"
          }
        ],
        "details": [
          "Keikyu Kamata P4 → Tenkūbashi P1. Keikyu Airport Line express, ¥180 IC. Backup 18:38–18:44.",
          "Get off only for the footbath. If you’re running late or the deck is closed, stay on the Haneda-bound train to T3."
        ],
        "links": [
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Keikyu%20Kamata%20Station%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&destination=Tenkubashi%20Station%2C%20Keikyu%20Airport%20Line%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Keikyu times",
            "url": "https://www.keikyu.co.jp/ride/kakueki/KK11.html"
          },
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Keikyu%20Kamata%20Station%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&destination=Tenkubashi%20Station%2C%20Keikyu%20Airport%20Line%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈18:35–18:50",
        "mode": "Walk (10–15 min)",
        "title": "Walk to the Footbath Sky Deck",
        "status": "Conditional",
        "details": [
          "Tenkūbashi P1 → Footbath Sky Deck. Use the HICity gate and head to the Zone E rooftop. On the backup train, shorten the soak to keep the 19:20 departure."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tenkubashi+Station+HICity+Gate%2C+Tokyo&destination=Footbath+Sky+Deck%2C+Haneda+Innovation+City%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "18:50–19:20",
        "mode": "Personal",
        "title": "Tenkūbashi footbath",
        "status": "Conditional",
        "details": [
          "Free footbath at Tenkūbashi 天空橋. Bring a towel. Leave the roof by 19:20 to reach P1 by 19:35."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tenkubashi+Station+HICity+Gate%2C+Tokyo&destination=Footbath+Sky+Deck%2C+Haneda+Innovation+City%2C+Tokyo&travelmode=walking"
          },
          {
            "label": "footbath",
            "url": "https://www.o-2.jp/contents/%E8%B6%B3%E6%B9%AF%E3%82%B9%E3%82%AB%E3%82%A4%E3%83%87%E3%83%83%E3%82%AD/"
          }
        ]
      },
      {
        "time": "≈19:20–19:35",
        "mode": "Walk (10–15 min)",
        "title": "Return to Tenkūbashi platform 1",
        "status": "Conditional",
        "details": [
          "Footbath Sky Deck → Tenkūbashi P1 via the HICity gate. Allow 10–15 min."
        ],
        "links": [
          {
            "label": "Walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Footbath+Sky+Deck%2C+Haneda+Innovation+City%2C+Tokyo&destination=Tenkubashi+Station+HICity+Gate%2C+Tokyo&travelmode=walking"
          }
        ]
      },
      {
        "time": "19:42–19:43",
        "mode": "Train",
        "title": "Tenkūbashi to Haneda Terminal 3",
        "status": "Planned",
        "details": [
          "Tenkūbashi P1 → Haneda T3 P1. One stop on the Keikyu Airport Line, ¥150 IC. Backup 20:02–20:04. Allow 10–15 min from T3 P1 to public Arrivals."
        ],
        "links": [
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tenkubashi%20Station%2C%20Keikyu%20Airport%20Line%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&destination=Haneda%20Airport%20Terminal%203%20Station%2C%20Keikyu%20Airport%20Line%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Keikyu times",
            "url": "https://www.keikyu.co.jp/ride/kakueki/KK15.html"
          },
          {
            "label": "Transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tenkubashi%20Station%2C%20Keikyu%20Airport%20Line%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&destination=Haneda%20Airport%20Terminal%203%20Station%2C%20Keikyu%20Airport%20Line%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈19:43–19:55",
        "mode": "Walk (12 min)",
        "title": "Walk to Terminal 3 arrivals",
        "status": "Planned",
        "details": [
          "Haneda T3 P1 → public Arrivals 2F for the shower and restroom. Skipping the shower? Go straight to Departures 3F for Customs if claiming a refund."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      },
      {
        "time": "20:10–21:00 JST",
        "mode": "Personal",
        "title": "Terminal 3 shower and restroom",
        "status": "Optional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Request a 30-minute shower",
            "phrase": "シャワーを 30分 使いたいです。",
            "meaning": "I'd like to use the shower for 30 minutes."
          },
          {
            "label": "Confirm the towel",
            "phrase": "タオルは ついていますか？",
            "meaning": "Is a towel included?"
          }
        ],
        "details": [
          "T3 Arrivals 2F, before security. Walk-in shower, open 24h. ¥1,500 for 30 min with towel. If you can’t start by 20:30, use the restroom instead to finish by 21:00. Haneda T3 shower"
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          },
          {
            "label": "Haneda T3 shower",
            "url": "https://www.tokyo-haneda.com/en/service/facilities/shower_room.html"
          }
        ]
      },
      {
        "time": "≈21:00–21:05",
        "mode": "Walk (5 min)",
        "title": "Walk to the tax-refund kiosk",
        "status": "Conditional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Find the customs verification kiosk",
            "phrase": "すみません。めんぜいの てつづきで、ぜいかんの かくにんを うけたいです。\nキオスクたんまつは どこですか？",
            "meaning": "Excuse me, where is the kiosk for customs verification of my tax-free purchases?"
          }
        ],
        "details": [
          "Claiming a refund? Go from Arrivals 2F to the Departures 3F kiosk before bag drop. Finish any Customs inspection first. From here, Option A upstairs saves a return trip to 2F."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      },
      {
        "time": "≈21:00–21:15",
        "mode": "Walk (10–15 min)",
        "title": "Option B · Capsule Toy Fest",
        "status": "Optional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Find the change machine",
            "phrase": "すみません。りょうがえきは どこですか？",
            "meaning": "Where is the change machine?"
          }
        ],
        "details": [
          "Only if you’re on T3 Arrivals 2F by 21:00 and finished with any Customs checks. Follow the covered walkway to Airport Garden, Grand Foyer 1F. Leave the festival by 21:45."
        ],
        "links": [
          {
            "label": "Floors",
            "url": "https://www.shopping-sumitomo-rd.com/pdf/haneda/floor_guide_2601001.pdf"
          }
        ]
      },
      {
        "time": "21:00–23:05 JST",
        "mode": "Visit",
        "title": "Landside options before bag drop",
        "status": "Optional",
        "details": [
          "Choose one route before bag drop. A stays in T3 for Edo Koji (4F) and the observation deck (5F). B goes from Arrivals 2F to Airport Garden for Capsule Toy Fest, 21:15–21:45. Be back in T3 by 22:00.",
          "Check the PAL counter on Departures 3F by 22:55. Bag drop is expected around 23:05."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          },
          {
            "label": "Edo Koji",
            "url": "https://www.tokyo-haneda.com/en/service/facilities/amusement.html"
          },
          {
            "label": "observation deck",
            "url": "https://www.tokyo-haneda.com/en/service/facilities/observation_deck.html"
          },
          {
            "label": "Capsule Toy Fest",
            "url": "https://www.shopping-sumitomo-rd.com/haneda/event/detail/3252/"
          }
        ]
      },
      {
        "time": "≈21:20–21:25",
        "mode": "Walk (5 min)",
        "title": "Option A · Edo Koji",
        "status": "Optional",
        "details": [
          "Option A. T3 public lobby → Edo Koji, T3 4F."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      },
      {
        "time": "≈21:45–21:50",
        "mode": "Walk (5 min)",
        "title": "Option A · Observation deck",
        "status": "Optional",
        "details": [
          "Edo Koji 4F → T3 observation deck 5F Option A. Follow Edo Market Place signs upstairs."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      },
      {
        "time": "≈21:45–22:00",
        "mode": "Walk (10–15 min)",
        "title": "Option B · Return to Terminal 3",
        "status": "Optional",
        "details": [
          "Option B. Return from Airport Garden Grand Foyer 1F via the 2F walkway by 22:00. Stay in T3 and head to PAL check-in on Departures 3F by 22:55."
        ],
        "links": [
          {
            "label": "Floors",
            "url": "https://www.shopping-sumitomo-rd.com/pdf/haneda/floor_guide_2601001.pdf"
          }
        ]
      },
      {
        "time": "≈22:45–22:55",
        "mode": "Walk (10 min)",
        "title": "Option A · Walk to PAL check-in",
        "status": "Optional",
        "details": [
          "Option A. T3 observation deck 5F → PAL check-in, Departures 3F. Bring your bags."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      },
      {
        "time": "≈23:05 until cleared",
        "mode": "Airport",
        "title": "PAL bag drop, security and immigration",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Check your luggage",
            "phrase": "この にもつを あずけたいです。",
            "meaning": "I'd like to check this luggage."
          }
        ],
        "details": [
          "PAL bag drop on T3 Departures 3F. Clear security and departure immigration, then check the PR423 gate and boarding time before stopping for food.",
          "If you’re still waiting at 23:55, skip food and go straight to the gate after clearance."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          },
          {
            "label": "Rokurinsha",
            "url": "https://tabelog.com/en/tokyo/A1315/A131504/13167738/"
          },
          {
            "label": "Udon Stand",
            "url": "https://tokyo-haneda.com/en/shop_and_dine/detail/tenant_100132.html"
          },
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      },
      {
        "time": "≈23:55–00:00 if airside",
        "mode": "Walk (5 min)",
        "title": "Late-night food if airside",
        "status": "Conditional",
        "orders": [
          {
            "label": "Rokurinsha dipping noodles",
            "phrase": "つけめんを 一つ おねがいします。",
            "meaning": "One serving of dipping noodles, please."
          },
          {
            "label": "Udon Stand Tokyo backup · Rice ball",
            "phrase": "おにぎりを 一つ おねがいします。",
            "meaning": "One rice ball, please."
          }
        ],
        "details": [
          "Only if airside by 23:55 and Tokyo Sky Kitchen is near your gate. Try Rokurinsha dipping noodles or a rice ball at Udon Stand Tokyo if busy. Leave by 00:10 JST on Dec 29, earlier if boarding requires it."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      },
      {
        "time": "≈00:10–00:15 JST",
        "mode": "Walk (5 min)",
        "title": "Walk to the gate-area restroom",
        "status": "Planned",
        "details": [
          "Dec 29. Leave any food stop by 00:10 JST and use the restroom nearest your gate from 00:15 to 00:25. If short on time, go straight to the gate."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      },
      {
        "time": "≈00:25–00:35 JST",
        "mode": "Walk (10 min)",
        "title": "Walk to the PR423 gate",
        "status": "Planned",
        "details": [
          "Gate-area restroom → PR423 gate. Leave by 00:25 JST and reach the gate by 00:35 JST, or earlier if your boarding pass requires it."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      }
    ],
    "notes": [
      {
        "title": "Airport route if running late",
        "status": "Conditional",
        "items": [
          "Stay aboard either Haneda-bound express from Mita P1 to skip dinner and the footbath. The 16:58 reaches T3 at 17:23 and the 17:08 at 17:33.",
          "If you eat at Kamata but skip the footbath, stay on the Haneda-bound train to T3. Late from Mita? A direct backup leaves P1 at 20:46 and reaches T3 P1 at 21:13 (¥505). Aim to arrive by 21:15."
        ],
        "links": [
          {
            "label": "Direct",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Hotel+Gracery+Tamachi%2C+Minato+City%2C+Tokyo&destination=Haneda+Airport+Terminal+3%2C+Tokyo&travelmode=transit"
          },
          {
            "label": "Monorail",
            "url": "https://www.google.com/maps/search/?api=1&query=Monorail+Hamamatsucho+Station%2C+Tokyo"
          },
          {
            "label": "Through trains (PDF)",
            "url": "https://www.keikyu.co.jp/ride/kakueki/pdf/other_weekday.pdf#page=7"
          },
          {
            "label": "Direct train",
            "url": "https://www.keikyu.co.jp/ride/kakueki/pdf/other_weekday.pdf#page=9"
          }
        ]
      },
      {
        "title": "Rain or cold lunch at Shinagawa",
        "status": "Conditional",
        "items": [
          "After the aquarium, try Hirugao EX shio ramen (Shinagawa Prince Hotel, Annex Tower 2F). Food-court seating. If skipping NEWoMan, take the 15:01 train from Shinagawa P1. Tabelog"
        ],
        "links": [
          {
            "label": "Tabelog",
            "url": "https://tabelog.com/en/tokyo/A1314/A131403/13127961/"
          }
        ]
      },
      {
        "title": "Tax refund at Haneda before bag drop",
        "status": "Conditional",
        "items": [
          "1. At the store. Register eligible purchases of at least ¥5,000 before tax per participating store per day. Show your original passport and pay the tax-inclusive price.",
          "2. Before you drop any bags. Scan your passport at the public Haneda T3 kiosk (3F Departures, open 24 hours). See the airport guide. Green means cleared. Red means show your goods to Customs.",
          "3. Receive the refund. Once cleared, the provider refunds your registered payment method. Take every registered item home. Matsuzakaya process and Japan Customs rules."
        ],
        "links": [
          {
            "label": "Haneda T3 kiosk",
            "url": "https://www.tokyo-haneda.com/en/floor/floor-guide.html?focus=spot-694776&tab=terminal3"
          },
          {
            "label": "airport guide",
            "url": "https://www.tokyo-haneda.com/en/service/facilities/tax_refund.html"
          },
          {
            "label": "Matsuzakaya process",
            "url": "https://dmdepart.jp/flnews/e/taxfree/"
          },
          {
            "label": "Japan Customs rules",
            "url": "https://www.customs.go.jp/kaigairyoko/taxrefund.htm"
          }
        ]
      },
      {
        "title": "Tea pop-up and optional airport festival",
        "items": [
          "Dec 28 · Takanawa and Haneda. Visit OCHA STREET on NEWoMan South 4F at 13:20 before your seated café break upstairs. At Haneda, the optional capsule-toy festival is in the Airport Garden Grand Foyer, linked to Terminal 3 before security. Tea pop-up Capsule-toy festival"
        ],
        "links": [
          {
            "label": "Tea pop-up",
            "url": "https://nihonchaseikatsu.com/ochastreetwinter26/"
          },
          {
            "label": "Capsule-toy festival",
            "url": "https://www.shopping-sumitomo-rd.com/haneda/event/detail/3252/"
          }
        ]
      },
      {
        "title": "Day budget",
        "items": [
          "Dec 28 budget ¥6,200–¥8,100 before shopping. Includes ¥1,046 rail, ¥2,800 Aqua Park admission, casual meals and snacks."
        ],
        "links": []
      },
      {
        "title": "Train timetables and airport guides",
        "links": [
          {
            "label": "Tamachi P3 → Shinagawa · Full timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0976/0976010.html"
          },
          {
            "label": "Shinagawa P1 → Tamachi · Full timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0788/0788060.html"
          },
          {
            "label": "Keikyu Kamata → Tenkūbashi · Full timetable",
            "url": "https://norikae.keikyu.co.jp/transit/norikae/T5?USR=PC&d=1&dw=0&slCode=253-0"
          },
          {
            "label": "Tenkūbashi → Haneda T3 · Full timetable",
            "url": "https://norikae.keikyu.co.jp/transit/norikae/T5?USR=PC&d=2&dw=0&slCode=253-4"
          },
          {
            "label": "Mita → Haneda Airport T3 · Full timetable",
            "url": "https://www.kotsu.metro.tokyo.jp/subway/timetable/asakusa/A08SD.html"
          },
          {
            "label": "Tamachi → Hamamatsucho · Full timetable",
            "url": "https://timetables.jreast.co.jp/2612/timetable/tt0976/0976020.html"
          },
          {
            "label": "Hamamatsucho → Haneda T3 · Full timetable",
            "url": "https://time.ekitan.com/train/TimeStation/214-0_D1_DW0_SC1.shtml"
          },
          {
            "label": "Hamamatsucho → Haneda T3 · Operator",
            "url": "https://www.tokyo-monorail.co.jp/english/haneda-tokyo-access/"
          },
          {
            "label": "Rail and flight sources  Mita departures  ·  Keikyu full timetable  ·  PAL airport timing · Mita departures",
            "url": "https://www.kotsu.metro.tokyo.jp/subway/timetable/asakusa/A08SD.html"
          },
          {
            "label": "Rail and flight sources  Mita departures  ·  Keikyu full timetable  ·  PAL airport timing · Keikyu full timetable",
            "url": "https://www.keikyu.co.jp/ride/kakueki/pdf/other_weekday.pdf#page=9"
          },
          {
            "label": "Rail and flight sources  Mita departures  ·  Keikyu full timetable  ·  PAL airport timing · PAL airport timing",
            "url": "https://www.philippineairlines.com/ph/en/before-you-fly/at-the-airport/pal-airport-terminal-international.html"
          }
        ]
      }
    ]
  },
  {
    "day": 29,
    "title": "Haneda departure",
    "glance": {
      "route": [
        {"time": "01:35 JST", "title": "Depart Haneda Terminal 3", "detail": "Philippine Airlines PR423."},
        {"time": "05:25 PHT", "title": "Land at Manila NAIA Terminal 1"}
      ],
      "reservations": [
        {
          "status": "Booked",
          "title": "Philippine Airlines PR423",
          "detail": "Follow the gate and boarding time on your boarding pass.",
          "stop": 4,
          "related": [{"stop": 3, "label": "Walk to the gate"}]
        }
      ],
      "timed": [
        {"time": "00:15 JST", "title": "Gate-area restroom", "stop": 2},
        {"time": "By 00:35 JST", "title": "Reach the gate", "detail": "Follow any earlier boarding-pass time.", "stop": 3},
        {"time": "≈06:30 PHT", "title": "Breakfast", "detail": "If time allows.", "stop": 8}
      ],
      "stops": [
        {
          "title": "Gate-area restroom → boarding gate",
          "detail": "Allow 10 min to walk to the gate.",
          "stop": 3,
          "related": [{"stop": 2, "label": "Gate-area restroom break"}]
        },
        {
          "title": "Manila arrivals",
          "detail": "Clear immigration, collect bags, and clear customs.",
          "stop": 5,
          "related": [{"stop": 6, "label": "Baggage claim and Customs"}]
        }
      ]
    },
    "timeline": [
      {
        "time": "≈00:10–00:15 JST",
        "mode": "Walk (5 min)",
        "title": "Walk to the gate-area restroom",
        "status": "Planned",
        "details": [
          "Dec 29. Leave any food stop by 00:10 JST and use the restroom nearest your gate from 00:15 to 00:25. If short on time, go straight to the gate."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      },
      {
        "time": "00:15–00:25 JST",
        "mode": "Personal",
        "title": "Gate-area restroom break",
        "status": "Planned",
        "details": [
          "Use the gate-area restroom. Aim for the gate by 00:35 JST, or earlier if your boarding pass requires it."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      },
      {
        "time": "≈00:25–00:35 JST",
        "mode": "Walk (10 min)",
        "title": "Walk to the PR423 gate",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Find the gate for PR423",
            "phrase": "ピーアール423びんの とうじょうぐちは どこですか？",
            "meaning": "Where is the boarding gate for flight PR423?"
          }
        ],
        "details": [
          "Gate-area restroom → PR423 gate. Leave by 00:25 JST and reach the gate by 00:35 JST, or earlier if your boarding pass requires it."
        ],
        "links": [
          {
            "label": "T3 map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      },
      {
        "time": "01:35 JST–05:25 PHT",
        "mode": "Flight",
        "title": "Philippine Airlines PR423 to Manila",
        "status": "Booked",
        "details": [
          "Haneda T3 → Manila NAIA T1 on Philippine Airlines PR423. Overnight flight, no morning alarm. Be at the gate by 00:35 JST or the earlier boarding-pass time."
        ],
        "links": []
      },
      {
        "time": "After 05:25 PHT",
        "mode": "Walk (gate varies)",
        "title": "Walk to NAIA Terminal 1 immigration",
        "status": "Planned",
        "details": [
          "PR423 arrival gate, Manila T1 → NAIA T1 immigration Follow Arrivals signs after deplaning."
        ],
        "links": [
          {
            "label": "T1 map",
            "url": "https://quarantine.doh.gov.ph/wp-content/uploads/2025/09/NAIA-PHECP-HANDBOOK-09252024_FINAL-LAYOUT_FOR-PRINTING_compressed.pdf#page=65"
          }
        ]
      },
      {
        "time": "After landing",
        "mode": "Airport",
        "title": "Baggage claim and Customs",
        "status": "Planned",
        "details": [
          "NAIA T1 immigration → public arrivals. Collect baggage and clear Customs."
        ],
        "links": [
          {
            "label": "T1 map",
            "url": "https://events.development.asia/sites/default/files/course/2023/APSP%202023%20General%20Information%20Note%5B74%5D%5B94%5D%5B76%5D.pdf#page=8"
          }
        ]
      },
      {
        "time": "After clearance",
        "mode": "Walk (5–10 min)",
        "title": "Restroom and pickup area",
        "status": "Planned",
        "details": [
          "NAIA T1 public arrivals → arrivals restroom → pickup area."
        ],
        "links": [
          {
            "label": "T1 map",
            "url": "https://events.development.asia/sites/default/files/course/2023/APSP%202023%20General%20Information%20Note%5B74%5D%5B94%5D%5B76%5D.pdf#page=8"
          }
        ]
      },
      {
        "time": "≈06:30 PHT",
        "mode": "Meal",
        "title": "Pandesal and coffee at the airport",
        "status": "Planned",
        "details": [
          "Have pandesal and coffee after baggage claim at Terminal 1 if time allows."
        ],
        "links": [
          {
            "label": "T1 map",
            "url": "https://events.development.asia/sites/default/files/course/2023/APSP%202023%20General%20Information%20Note%5B74%5D%5B94%5D%5B76%5D.pdf#page=8"
          }
        ]
      },
      {
        "time": "After clearance / pickup",
        "mode": "Car",
        "title": "Arrange onward transport from NAIA Terminal 1",
        "status": "Conditional",
        "details": [
          "Use your chosen airport transfer from the public pickup area. Pickup time is flexible."
        ],
        "links": []
      }
    ],
    "notes": [
      {
        "title": "Gate timing and airport facilities",
        "items": [
          "The 00:35 JST target belongs to Dec 29. The airport route begins on Dec 28. Follow an earlier boarding-pass time and stop for food only if the gate and timing allow."
        ],
        "links": [
          {
            "label": "Haneda map",
            "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
          }
        ]
      }
    ]
  }
]);

window.tripHaneda = [
  {
    "time": "Cold or rainy lunch",
    "mode": "Meal",
    "title": "Rain or cold backup lunch",
    "status": "Conditional",
    "orders": [
      {
        "label": "Hirugao EX shio ramen",
        "phrase": "しおラーメンを 一つ おねがいします。",
        "meaning": "One shio ramen, please."
      }
    ],
    "details": [
      "After the aquarium, try Hirugao EX shio ramen (Shinagawa Prince Hotel, Annex Tower 2F). Food-court seating. If skipping NEWoMan, take the 15:01 train from Shinagawa P1. Tabelog"
    ],
    "links": [
      {
        "label": "Tabelog",
        "url": "https://tabelog.com/en/tokyo/A1314/A131403/13127961/"
      }
    ]
  },
  {
    "time": "≈16:25–16:50",
    "mode": "Walk (20–25 min)",
    "title": "Gracery to Mita with luggage",
    "status": "Planned",
    "details": [
      "Gracery Tamachi → Mita P1 with luggage. Use entrance A4 or the A3 lift. Allow time to tap in."
    ],
    "links": [
      {
        "label": "Walk",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Hotel+Gracery+Tamachi%2C+Tokyo&destination=Mita+Station+Exit+A4%2C+Tokyo&travelmode=walking"
      },
      {
        "label": "Directions",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Hotel%20Gracery%20Tamachi%2C%20Tokyo&destination=Mita%20Station%20Exit%20A4%2C%20Tokyo&travelmode=walking"
      }
    ]
  },
  {
    "time": "16:58–17:14",
    "mode": "Train",
    "title": "Mita to Keikyu Kamata",
    "status": "Planned",
    "details": [
      "Mita 三田 P1 → Keikyu Kamata 京急蒲田 P1. Toei Asakusa / Keikyu express, ¥406 IC to Kamata. Get off at 17:14 for Aoki. On the 17:08 backup, arrive at 17:24 and go straight to Tenya (Wing Kitchen 1F).",
      "Stay aboard either Haneda-bound express from Mita P1 to skip dinner and the footbath. The 16:58 reaches T3 at 17:23 and the 17:08 at 17:33."
    ],
    "links": [
      {
        "label": "Transit",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Mita%20Station%2C%20Toei%20Asakusa%20Line%2C%20Minato%20City%2C%20Tokyo%2C%20Japan&destination=Keikyu%20Kamata%20Station%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
      },
      {
        "label": "Tenya",
        "url": "https://tabelog.com/en/tokyo/A1315/A131503/13189874/"
      },
      {
        "label": "Toei times",
        "url": "https://www.kotsu.metro.tokyo.jp/subway/timetable/asakusa/A08SD.html"
      },
      {
        "label": "Direct to Haneda T3",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Hotel+Gracery+Tamachi%2C+Minato+City%2C+Tokyo&destination=Haneda+Airport+Terminal+3%2C+Tokyo&travelmode=transit"
      },
      {
        "label": "Through trains (PDF)",
        "url": "https://www.keikyu.co.jp/ride/kakueki/pdf/other_weekday.pdf#page=7"
      }
    ]
  },
  {
    "time": "≈17:14–17:24",
    "mode": "Walk (5–10 min)",
    "title": "Walk to Tonkatsu Aoki",
    "status": "Planned",
    "details": [
      "Keikyu Kamata P1 → Tonkatsu Aoki via West Exit and Asuto Arcade. Skip this walk on the 17:08 backup and pick up dinner at Tenya."
    ],
    "links": [
      {
        "label": "Walk",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Keikyu+Kamata+Station+West+Exit%2C+Tokyo&destination=Tonkatsu+Aoki+Keikyu+Kamata%2C+4-19-1+Kamata%2C+Tokyo&travelmode=walking"
      }
    ]
  },
  {
    "time": "17:30–18:05",
    "mode": "Meal",
    "title": "Tonkatsu dinner",
    "status": "Planned",
    "orders": [
      {
        "label": "Tonkatsu Aoki pork-loin set",
        "phrase": "ロースカツていしょくを おねがいします。",
        "meaning": "The pork-loin cutlet set, please."
      },
      {
        "label": "Ask for one counter seat",
        "phrase": "一人です。カウンターの せきは あいていますか？",
        "meaning": "Just one person. Is there a counter seat available?"
      },
      {
        "label": "Tenya backup · Tempura rice bowl to take away",
        "phrase": "天どんを 一つ、持ち帰りで おねがいします。",
        "meaning": "One tempura rice bowl to take away, please."
      }
    ],
    "details": [
      "Tonkatsu Aoki loin set, ¥1,500–¥2,500. No seat by 17:35? Get a takeaway tempura rice bowl at Tenya (Wing Kitchen 1F). Leave for P4 by 18:05."
    ],
    "links": [
      {
        "label": "Walk",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Keikyu+Kamata+Station+West+Exit%2C+Tokyo&destination=Tonkatsu+Aoki+Keikyu+Kamata%2C+4-19-1+Kamata%2C+Tokyo&travelmode=walking"
      },
      {
        "label": "Aoki",
        "url": "https://tabelog.com/en/tokyo/A1315/A131503/13264081/"
      },
      {
        "label": "Tenya",
        "url": "https://tabelog.com/en/tokyo/A1315/A131503/13189874/"
      }
    ]
  },
  {
    "time": "≈18:05–18:20",
    "mode": "Walk (10–15 min)",
    "title": "Return to Keikyu Kamata platform 4",
    "status": "Planned",
    "details": [
      "Tonkatsu Aoki → Keikyu Kamata P4 (2F) via West Exit. Allow 10–15 min with luggage. Be on the platform by 18:20."
    ],
    "links": [
      {
        "label": "Walk",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Tonkatsu+Aoki+Keikyu+Kamata%2C+4-19-1+Kamata%2C+Tokyo&destination=Keikyu+Kamata+Station+West+Exit%2C+Tokyo&travelmode=walking"
      }
    ]
  },
  {
    "time": "18:29–18:35",
    "mode": "Train",
    "title": "Keikyu Kamata to Tenkūbashi",
    "status": "Planned",
    "orderAction": "Ask in Japanese",
    "orders": [
      {
        "label": "Check the train stops at Tenkūbashi",
        "phrase": "この 電車は てんくうばしに 止まりますか？",
        "meaning": "Does this train stop at Tenkūbashi?"
      }
    ],
    "details": [
      "Keikyu Kamata P4 → Tenkūbashi P1. Keikyu Airport Line express, ¥180 IC. Backup 18:38–18:44.",
      "Get off only for the footbath. If you’re running late or the deck is closed, stay on the Haneda-bound train to T3."
    ],
    "links": [
      {
        "label": "Transit",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Keikyu%20Kamata%20Station%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&destination=Tenkubashi%20Station%2C%20Keikyu%20Airport%20Line%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
      },
      {
        "label": "Keikyu times",
        "url": "https://www.keikyu.co.jp/ride/kakueki/KK11.html"
      }
    ]
  },
  {
    "time": "≈18:35–18:50",
    "mode": "Walk (10–15 min)",
    "title": "Walk to the Footbath Sky Deck",
    "status": "Conditional",
    "details": [
      "Tenkūbashi P1 → Footbath Sky Deck. Use the HICity gate and head to the Zone E rooftop. On the backup train, shorten the soak to keep the 19:20 departure."
    ],
    "links": [
      {
        "label": "Walk",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Tenkubashi+Station+HICity+Gate%2C+Tokyo&destination=Footbath+Sky+Deck%2C+Haneda+Innovation+City%2C+Tokyo&travelmode=walking"
      }
    ]
  },
  {
    "time": "18:50–19:20",
    "mode": "Personal",
    "title": "Tenkūbashi footbath",
    "status": "Conditional",
    "details": [
      "Free footbath at Tenkūbashi 天空橋. Bring a towel. Leave the roof by 19:20 to reach P1 by 19:35."
    ],
    "links": [
      {
        "label": "Walk",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Tenkubashi+Station+HICity+Gate%2C+Tokyo&destination=Footbath+Sky+Deck%2C+Haneda+Innovation+City%2C+Tokyo&travelmode=walking"
      },
      {
        "label": "footbath",
        "url": "https://www.o-2.jp/contents/%E8%B6%B3%E6%B9%AF%E3%82%B9%E3%82%AB%E3%82%A4%E3%83%87%E3%83%83%E3%82%AD/"
      }
    ]
  },
  {
    "time": "≈19:20–19:35",
    "mode": "Walk (10–15 min)",
    "title": "Return to Tenkūbashi platform 1",
    "status": "Conditional",
    "details": [
      "Footbath Sky Deck → Tenkūbashi P1 via the HICity gate. Allow 10–15 min."
    ],
    "links": [
      {
        "label": "Walk",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Footbath+Sky+Deck%2C+Haneda+Innovation+City%2C+Tokyo&destination=Tenkubashi+Station+HICity+Gate%2C+Tokyo&travelmode=walking"
      }
    ]
  },
  {
    "time": "19:42–19:43",
    "mode": "Train",
    "title": "Tenkūbashi to Haneda Terminal 3",
    "status": "Planned",
    "details": [
      "Tenkūbashi P1 → Haneda T3 P1. One stop on the Keikyu Airport Line, ¥150 IC. Backup 20:02–20:04. Allow 10–15 min from T3 P1 to public Arrivals."
    ],
    "links": [
      {
        "label": "Transit",
        "url": "https://www.google.com/maps/dir/?api=1&origin=Tenkubashi%20Station%2C%20Keikyu%20Airport%20Line%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&destination=Haneda%20Airport%20Terminal%203%20Station%2C%20Keikyu%20Airport%20Line%2C%20Ota%20City%2C%20Tokyo%2C%20Japan&travelmode=transit"
      },
      {
        "label": "Keikyu times",
        "url": "https://www.keikyu.co.jp/ride/kakueki/KK15.html"
      }
    ]
  },
  {
    "time": "≈19:43–19:55",
    "mode": "Walk (12 min)",
    "title": "Walk to Terminal 3 arrivals",
    "status": "Planned",
    "details": [
      "Haneda T3 P1 → public Arrivals 2F for the shower and restroom. Skipping the shower? Go straight to Departures 3F for Customs if claiming a refund."
    ],
    "links": [
      {
        "label": "T3 map",
        "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
      }
    ]
  },
  {
    "time": "20:10–21:00 JST",
    "mode": "Personal",
    "title": "Terminal 3 shower and restroom",
    "status": "Optional",
    "orderAction": "Ask in Japanese",
    "orders": [
      {
        "label": "Request a 30-minute shower",
        "phrase": "シャワーを 30分 使いたいです。",
        "meaning": "I'd like to use the shower for 30 minutes."
      },
      {
        "label": "Confirm the towel",
        "phrase": "タオルは ついていますか？",
        "meaning": "Is a towel included?"
      }
    ],
    "details": [
      "T3 Arrivals 2F, before security. Walk-in shower, open 24h. ¥1,500 for 30 min with towel. If you can’t start by 20:30, use the restroom instead to finish by 21:00. Haneda T3 shower"
    ],
    "links": [
      {
        "label": "T3 map",
        "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
      },
      {
        "label": "Haneda T3 shower",
        "url": "https://www.tokyo-haneda.com/en/service/facilities/shower_room.html"
      }
    ]
  },
  {
    "time": "≈21:00–21:05",
    "mode": "Walk (5 min)",
    "title": "Walk to the tax-refund kiosk",
    "status": "Conditional",
    "orderAction": "Ask in Japanese",
    "orders": [
      {
        "label": "Find the customs verification kiosk",
        "phrase": "すみません。めんぜいの てつづきで、ぜいかんの かくにんを うけたいです。\nキオスクたんまつは どこですか？",
        "meaning": "Excuse me, where is the kiosk for customs verification of my tax-free purchases?"
      }
    ],
    "details": [
      "Claiming a refund? Go from Arrivals 2F to the Departures 3F kiosk before bag drop. Finish any Customs inspection first. From here, Option A upstairs saves a return trip to 2F."
    ],
    "links": [
      {
        "label": "T3 map",
        "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
      }
    ]
  },
  {
    "time": "21:00–23:05 JST",
    "mode": "Visit",
    "title": "Landside options before bag drop",
    "status": "Optional",
    "details": [
      "Choose one route before bag drop. A stays in T3 for Edo Koji (4F) and the observation deck (5F). B goes from Arrivals 2F to Airport Garden for Capsule Toy Fest, 21:15–21:45. Be back in T3 by 22:00.",
      "Check the PAL counter on Departures 3F by 22:55. Bag drop is expected around 23:05."
    ],
    "links": [
      {
        "label": "T3 map",
        "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
      },
      {
        "label": "Edo Koji",
        "url": "https://www.tokyo-haneda.com/en/service/facilities/amusement.html"
      },
      {
        "label": "observation deck",
        "url": "https://www.tokyo-haneda.com/en/service/facilities/observation_deck.html"
      },
      {
        "label": "Capsule Toy Fest",
        "url": "https://www.shopping-sumitomo-rd.com/haneda/event/detail/3252/"
      }
    ]
  },
  {
    "time": "≈21:00–21:15",
    "mode": "Walk (10–15 min)",
    "title": "Option B · Capsule Toy Fest",
    "status": "Optional",
    "orderAction": "Ask in Japanese",
    "orders": [
      {
        "label": "Find the change machine",
        "phrase": "すみません。りょうがえきは どこですか？",
        "meaning": "Where is the change machine?"
      }
    ],
    "details": [
      "Only if you’re on T3 Arrivals 2F by 21:00 and finished with any Customs checks. Follow the covered walkway to Airport Garden, Grand Foyer 1F. Leave the festival by 21:45."
    ],
    "links": [
      {
        "label": "Floors",
        "url": "https://www.shopping-sumitomo-rd.com/pdf/haneda/floor_guide_2601001.pdf"
      }
    ]
  },
  {
    "time": "≈21:20–21:25",
    "mode": "Walk (5 min)",
    "title": "Option A · Edo Koji",
    "status": "Optional",
    "details": [
      "Option A. T3 public lobby → Edo Koji, T3 4F."
    ],
    "links": [
      {
        "label": "T3 map",
        "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
      }
    ]
  },
  {
    "time": "≈21:45–21:50",
    "mode": "Walk (5 min)",
    "title": "Option A · Observation deck",
    "status": "Optional",
    "details": [
      "Edo Koji 4F → T3 observation deck 5F Option A. Follow Edo Market Place signs upstairs."
    ],
    "links": [
      {
        "label": "T3 map",
        "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
      }
    ]
  },
  {
    "time": "≈21:45–22:00",
    "mode": "Walk (10–15 min)",
    "title": "Option B · Return to Terminal 3",
    "status": "Optional",
    "details": [
      "Option B. Return from Airport Garden Grand Foyer 1F via the 2F walkway by 22:00. Stay in T3 and head to PAL check-in on Departures 3F by 22:55."
    ],
    "links": [
      {
        "label": "Floors",
        "url": "https://www.shopping-sumitomo-rd.com/pdf/haneda/floor_guide_2601001.pdf"
      }
    ]
  },
  {
    "time": "≈22:45–22:55",
    "mode": "Walk (10 min)",
    "title": "Option A · Walk to PAL check-in",
    "status": "Optional",
    "details": [
      "Option A. T3 observation deck 5F → PAL check-in, Departures 3F. Bring your bags."
    ],
    "links": [
      {
        "label": "T3 map",
        "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
      }
    ]
  },
  {
    "time": "≈23:05 until cleared",
    "mode": "Airport",
    "title": "PAL bag drop, security and immigration",
    "status": "Planned",
    "orderAction": "Ask in Japanese",
    "orders": [
      {
        "label": "Check your luggage",
        "phrase": "この にもつを あずけたいです。",
        "meaning": "I'd like to check this luggage."
      }
    ],
    "details": [
      "PAL bag drop on T3 Departures 3F. Clear security and departure immigration, then check the PR423 gate and boarding time before stopping for food.",
      "If you’re still waiting at 23:55, skip food and go straight to the gate after clearance."
    ],
    "links": [
      {
        "label": "T3 map",
        "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
      },
      {
        "label": "Rokurinsha",
        "url": "https://tabelog.com/en/tokyo/A1315/A131504/13167738/"
      },
      {
        "label": "Udon Stand",
        "url": "https://tokyo-haneda.com/en/shop_and_dine/detail/tenant_100132.html"
      }
    ]
  },
  {
    "time": "≈23:55–00:00 if airside",
    "mode": "Walk (5 min)",
    "title": "Late-night food if airside",
    "status": "Conditional",
    "orders": [
      {
        "label": "Rokurinsha dipping noodles",
        "phrase": "つけめんを 一つ おねがいします。",
        "meaning": "One serving of dipping noodles, please."
      },
      {
        "label": "Udon Stand Tokyo backup · Rice ball",
        "phrase": "おにぎりを 一つ おねがいします。",
        "meaning": "One rice ball, please."
      }
    ],
    "details": [
      "Only if airside by 23:55 and Tokyo Sky Kitchen is near your gate. Try Rokurinsha dipping noodles or a rice ball at Udon Stand Tokyo if busy. Leave by 00:10 JST on Dec 29, earlier if boarding requires it."
    ],
    "links": [
      {
        "label": "T3 map",
        "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
      }
    ]
  },
  {
    "time": "≈00:10–00:15 JST",
    "mode": "Walk (5 min)",
    "title": "Walk to the gate-area restroom",
    "status": "Planned",
    "details": [
      "Dec 29. Leave any food stop by 00:10 JST and use the restroom nearest your gate from 00:15 to 00:25. If short on time, go straight to the gate."
    ],
    "links": [
      {
        "label": "T3 map",
        "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
      }
    ]
  },
  {
    "time": "≈00:25–00:35 JST",
    "mode": "Walk (10 min)",
    "title": "Walk to the PR423 gate",
    "status": "Planned",
    "orderAction": "Ask in Japanese",
    "orders": [
      {
        "label": "Find the gate for PR423",
        "phrase": "ピーアール423びんの とうじょうぐちは どこですか？",
        "meaning": "Where is the boarding gate for flight PR423?"
      }
    ],
    "details": [
      "Gate-area restroom → PR423 gate. Leave by 00:25 JST and reach the gate by 00:35 JST, or earlier if your boarding pass requires it."
    ],
    "links": [
      {
        "label": "T3 map",
        "url": "https://tokyo-haneda.com/en/floor/floor-guide.html?area=9&tab=terminal3"
      }
    ]
  }
];
