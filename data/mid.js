/* December 22–26 itinerary and appendix details from the trip document. */
window.tripDays = (window.tripDays || []).concat([
  {
    "day": 22,
    "title": "Tadami River Bridge and Takinoyu",
    "glance": {
      "route": [
        {
          "time": "06:08–07:29",
          "title": "Aizu-Wakamatsu → Aizu-Miyashita",
          "detail": "Platform 4. Cross the first bridge around 07:23."
        },
        {
          "time": "09:15–10:32",
          "title": "Return on the Tadami Line",
          "detail": "Stay near Aizu-Miyashita Station. The 12:57 is the first fallback."
        },
        {
          "time": "15:00–15:35",
          "title": "Aizu-Wakamatsu → Takinoyu-mae",
          "detail": "Green Haikara-san 383 from bay 4 after collecting your luggage. Check later options if delayed."
        },
        {
          "time": "08:14–14:08",
          "title": "Kitakata only if skipping Tadami",
          "detail": "08:14 outbound and 13:52 return. Use the local Aizu plan if weather or JR service makes either outing uncertain."
        }
      ],
      "timed": [
        {
          "time": "06:08",
          "title": "Cross the First Tadami River Bridge",
          "stop": 42,
          "detail": "Check JR service both ways.",
          "related": [
            {
              "stop": 69,
              "label": "Local backup if JR is disrupted"
            }
          ]
        },
        {
          "time": "08:10 · if safe",
          "title": "Mishima-juku and viewpoint",
          "status": "Conditional",
          "stop": 44,
          "detail": "Only if you accept the later return. Confirm the 10:20 return seat before climbing.",
          "related": [
            {
              "stop": 45,
              "label": "Return bus reservation"
            }
          ]
        },
        {
          "time": "09:15",
          "title": "Recommended return train",
          "stop": 68,
          "related": [
            {
              "stop": 55,
              "label": "12:57 fallback"
            },
            {
              "stop": 59,
              "label": "16:03 emergency return"
            }
          ]
        },
        {
          "time": "08:14 · alternative",
          "title": "Kitakata if skipping Tadami",
          "status": "Conditional",
          "stop": 7,
          "related": [
            {
              "stop": 23,
              "label": "13:52 return from Kitakata"
            }
          ]
        },
        {
          "time": "15:00",
          "title": "Bus to Takinoyu",
          "stop": 26
        },
        {
          "time": "15:55–16:35",
          "title": "Waterfall-view bath",
          "stop": 29
        },
        {
          "time": "18:00",
          "title": "Takinoyu kaiseki",
          "detail": "Use the assigned sitting once the inn confirms dinner.",
          "status": "Conditional",
          "stop": 34
        },
        {
          "time": "21:00",
          "title": "Riverfront Noh projection",
          "detail": "Confirm at check-in and reach the fourth-floor lounge by 20:50.",
          "status": "Conditional",
          "stop": 38
        }
      ],
      "reservations": [
        {
          "status": "Booked",
          "title": "Takinoyu ryokan",
          "detail": "One night in Higashiyama Onsen.",
          "stop": 27
        },
        {
          "status": "Conditional",
          "title": "Kaiseki and Noh projection",
          "detail": "Confirm both at check-in. If the room is booked without meals, arrange dinner before arrival.",
          "stop": 34,
          "related": [
            {
              "stop": 38,
              "label": "Noh projection"
            }
          ]
        },
        {
          "status": "Conditional",
          "title": "Mishima-juku return bus",
          "detail": "For the viewpoint only. Request the 10:20 bus by 09:00 in person.",
          "stop": 45
        }
      ],
      "stops": [
        {
          "title": "First Tadami River Bridge by train",
          "stop": 42,
          "detail": "See the river from your seat around 07:23.",
          "related": [
            {
              "stop": 47,
              "label": "Conditional viewpoint"
            }
          ]
        },
        {
          "title": "Kitakata as an alternative",
          "stop": 7,
          "status": "Conditional",
          "detail": "Use only if skipping Tadami. Keep your 13:52 return.",
          "related": [
            {
              "stop": 11,
              "label": "Kura no Sato"
            },
            {
              "stop": 16,
              "label": "Kikusui soba"
            }
          ]
        },
        {
          "title": "Takinoyu waterfall baths",
          "detail": "Barley tea and soft-serve afterward, then the Kotemari lounge.",
          "stop": 29,
          "related": [
            {
              "stop": 31,
              "label": "Tea and lounge"
            }
          ]
        }
      ]
    },
    "timeline": [
      {
        "time": "06:30 wake · 07:00 breakfast",
        "title": "Restroom, wash up and breakfast",
        "mode": "Personal",
        "status": "Conditional",
        "details": [
          "Use this later morning routine if skipping the 06:08 Tadami train.",
          "06:35–06:55 hotel restroom. Get a roll and coffee from the 7-Eleven next door. If visiting Kitakata, be ready to leave the hotel by 07:50 for platform 3 by 08:00."
        ],
        "links": [],
        "progressDay": 21,
        "weatherLocation": "aizu"
      },
      {
        "time": "≈06:58–07:00",
        "title": "Washington Hotel to 7-Eleven",
        "mode": "Walk · 1–3 min",
        "status": "Conditional",
        "details": [
          "Use this later morning routine if skipping the 06:08 Tadami train.",
          "Washington Hotel → 7-Eleven Aizu Byakkomachi Pick up a roll and coffee."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizuwakamatsu+Washington+Hotel%2C+201+Byakkomachi%2C+Aizuwakamatsu%2C+Fukushima%2C+Japan&destination=7-Eleven+Aizu+Byakkomachi%2C+213-3+Byakkomachi%2C+Aizuwakamatsu%2C+Fukushima%2C+Japan&travelmode=walking"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "aizu"
      },
      {
        "time": "≈07:07–07:09",
        "title": "7-Eleven to Washington Hotel",
        "mode": "Walk · 1–3 min",
        "status": "Conditional",
        "details": [
          "Use this later morning routine if skipping the 06:08 Tadami train.",
          "7-Eleven Aizu Byakkomachi → Washington Hotel. Return for breakfast and checkout."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=7-Eleven+Aizu+Byakkomachi%2C+213-3+Byakkomachi%2C+Aizuwakamatsu%2C+Fukushima%2C+Japan&destination=Aizuwakamatsu+Washington+Hotel%2C+201+Byakkomachi%2C+Aizuwakamatsu%2C+Fukushima%2C+Japan&travelmode=walking"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "aizu"
      },
      {
        "time": "≈05:30–05:40 · for Tadami",
        "title": "Check out and store bags at Washington Hotel",
        "mode": "Hotel",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Check out and leave your bags until the afternoon",
            "phrase": "チェックアウトを おねがいします。\n今日の 午後まで、にもつを あずかって いただけますか？",
            "meaning": "I’d like to check out. Could you hold my luggage until this afternoon?"
          }
        ],
        "details": [
          "For Tadami, check out and store your suitcase at Washington Hotel reception around 05:30. Confirm the early handoff on Dec 21. Take your day bag and leave by 05:45.",
          "If you choose Kitakata instead, use the original ≈07:40–07:50 checkout. If staying in town, hotel checkout is by 11:00. In all cases collect the bags before your bus to Takinoyu."
        ],
        "links": [
          {
            "label": "luggage storage",
            "url": "https://en.washington-hotels.jp/aizuwakamatsu/faq/"
          },
          {
            "label": "Tadami train at 06:08",
            "url": "#dec-22-stop-42"
          }
        ],
        "progressTime": "≈07:40–07:50",
        "afterStop": 0.2
      },
      {
        "time": "≈07:50–07:55",
        "title": "Washington Hotel to Aizu-Wakamatsu Station",
        "mode": "Walk · 3–6 min",
        "status": "Conditional",
        "details": [
          "Only for the Kitakata alternative, which replaces the Tadami outing.",
          "Washington Hotel → Aizu-Wakamatsu Station Enter JR and follow departures."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizuwakamatsu+Washington+Hotel%2C+201+Byakkomachi%2C+Aizuwakamatsu%2C+Fukushima%2C+Japan&destination=Aizu-Wakamatsu+Station%2C+Aizuwakamatsu%2C+Fukushima%2C+Japan&travelmode=walking"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "aizu"
      },
      {
        "time": "≈07:55–08:00",
        "title": "Aizu-Wakamatsu gates to platform 3",
        "mode": "Walk · 5 min",
        "status": "Conditional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Paper ticket to Kitakata",
            "phrase": "きたかたまで、かたみちの きっぷを 大人 1まい おねがいします。",
            "meaning": "One adult one-way ticket to Kitakata, please."
          }
        ],
        "details": [
          "Aizu-Wakamatsu ticket gates → Aizu-Wakamatsu P3 Check the Nozawa train."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/18.html"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "aizu"
      },
      {
        "time": "08:14–08:30",
        "title": "Ban-etsu West Line to Kitakata",
        "mode": "Train",
        "status": "Conditional",
        "details": [
          "Choose this 08:14 train only if skipping Tadami.",
          "Aizu-Wakamatsu P3 → Kitakata. Take the JR Ban-etsu West train for Nozawa."
        ],
        "links": [
          {
            "label": "Google Maps · transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizu-Wakamatsu%20Station%2C%20Aizuwakamatsu%2C%20Fukushima%2C%20Japan&destination=Kitakata%20Station%2C%20Kitakata%2C%20Fukushima%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Ban-etsu West for Nozawa",
            "url": "https://timetables.jreast.co.jp/en/2612/train/080/080091.html"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "≈08:30–08:45",
        "title": "Kitakata Station to Bannai Shokudō",
        "mode": "Walk · 15–20 min",
        "status": "Conditional",
        "details": [
          "Kitakata Station → Bannai Shokudō Optional morning ramen. Leave by 09:25."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kitakata+Station+%E5%96%9C%E5%A4%9A%E6%96%B9%E9%A7%85%2C+Kitakata%2C+Fukushima%2C+Japan&destination=Bannai+Shokudo+%E5%9D%82%E5%86%85%E9%A3%9F%E5%A0%82%2C+7230+Hosoda%2C+Kitakata%2C+Fukushima%2C+Japan&travelmode=walking"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "08:45",
        "title": "Morning ramen at Bannai Shokudō",
        "mode": "Meal",
        "status": "Conditional",
        "details": [
          "Optional chashu ramen at Bannai Shokudō. Bring cash and leave by 09:25.",
          "If the wait exceeds 10 min, skip ramen and continue to Kura no Sato. The original Menya Gen backup is closed on Tuesdays.",
          "For the Dec 17–Feb 17 stamp rally, register on your phone and scan at checkout."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kitakata+Station+%E5%96%9C%E5%A4%9A%E6%96%B9%E9%A7%85%2C+Kitakata%2C+Fukushima%2C+Japan&destination=Bannai+Shokudo+%E5%9D%82%E5%86%85%E9%A3%9F%E5%A0%82%2C+7230+Hosoda%2C+Kitakata%2C+Fukushima%2C+Japan&travelmode=walking"
          },
          {
            "label": "Bannai Shokudo",
            "url": "https://tabelog.com/en/fukushima/A0706/A070601/7000007/"
          },
          {
            "label": "Menya Gen Tuesday hours",
            "url": "https://tabelog.com/en/fukushima/A0706/A070601/7011399/"
          },
          {
            "label": "stamp rally",
            "url": "https://www.city.kitakata.fukushima.jp/soshiki/syoukan/59403.html"
          }
        ],
        "orders": [
          {
            "label": "Bannai Shokudō · chashu ramen",
            "phrase": "肉そばを 一つ おねがいします。",
            "meaning": "One bowl of chashu ramen, please."
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "≈09:25–09:44",
        "title": "Bannai Shokudō to Kura no Sato",
        "mode": "Walk · 12–20 min",
        "status": "Conditional",
        "details": [
          "Bannai Shokudō → Kura no Sato Cross town to the storehouses."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Bannai+Shokudo+%E5%9D%82%E5%86%85%E9%A3%9F%E5%A0%82%2C+7230+Hosoda%2C+Kitakata%2C+Fukushima%2C+Japan&destination=Kitakata+Kura+no+Sato+%E5%96%9C%E5%A4%9A%E6%96%B9%E8%94%B5%E3%81%AE%E9%87%8C%2C+2-109+Oshikiri%2C+Kitakata%2C+Fukushima%2C+Japan&travelmode=walking"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "09:45",
        "title": "Kura no Sato storehouses",
        "mode": "Visit",
        "status": "Conditional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Kura no Sato adult admission",
            "phrase": "入場けんを 大人 1まい おねがいします。",
            "meaning": "One adult admission ticket, please."
          }
        ],
        "details": [
          "Explore the Kura no Sato storehouses (¥400) until 10:20."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Bannai+Shokudo+%E5%9D%82%E5%86%85%E9%A3%9F%E5%A0%82%2C+7230+Hosoda%2C+Kitakata%2C+Fukushima%2C+Japan&destination=Kitakata+Kura+no+Sato+%E5%96%9C%E5%A4%9A%E6%96%B9%E8%94%B5%E3%81%AE%E9%87%8C%2C+2-109+Oshikiri%2C+Kitakata%2C+Fukushima%2C+Japan&travelmode=walking"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "≈10:20–10:24",
        "title": "Kura no Sato to the city art museum",
        "mode": "Walk · 2–5 min",
        "status": "Conditional",
        "details": [
          "Kura no Sato → Kitakata City Museum of Art Next door. Optional Hasegawa exhibition."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kitakata+Kura+no+Sato+%E5%96%9C%E5%A4%9A%E6%96%B9%E8%94%B5%E3%81%AE%E9%87%8C%2C+2-109+Oshikiri%2C+Kitakata%2C+Fukushima%2C+Japan&destination=Kitakata+City+Museum+of+Art+%E5%96%9C%E5%A4%9A%E6%96%B9%E5%B8%82%E7%BE%8E%E8%A1%93%E9%A4%A8%2C+2-2+Oshikiri%2C+Kitakata%2C+Fukushima%2C+Japan&travelmode=walking"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "10:25–10:50",
        "title": "Yūichi Hasegawa woodblock retrospective",
        "mode": "Visit",
        "status": "Conditional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Hasegawa woodblock print exhibition admission",
            "phrase": "はせがわ ゆういちの はんがてんを 見たいです。\n大人 1まい おねがいします。",
            "meaning": "I’d like to see the Yūichi Hasegawa woodblock print exhibition. One adult ticket, please."
          }
        ],
        "details": [
          "Optional Yūichi Hasegawa woodblock retrospective at Kitakata City Museum of Art (¥400, Dec 19–Jan 17). Stop at Wakaki Shoten afterward for barrel-aged soy sauce."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kitakata+Kura+no+Sato+%E5%96%9C%E5%A4%9A%E6%96%B9%E8%94%B5%E3%81%AE%E9%87%8C%2C+2-109+Oshikiri%2C+Kitakata%2C+Fukushima%2C+Japan&destination=Kitakata+City+Museum+of+Art+%E5%96%9C%E5%A4%9A%E6%96%B9%E5%B8%82%E7%BE%8E%E8%A1%93%E9%A4%A8%2C+2-2+Oshikiri%2C+Kitakata%2C+Fukushima%2C+Japan&travelmode=walking"
          },
          {
            "label": "Dec 19–Jan 17 exhibition",
            "url": "https://www.kcmofa.com/exhibit/5811/"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "≈10:50–11:07",
        "title": "City art museum to Wakaki Shoten",
        "mode": "Walk · 12–20 min",
        "status": "Conditional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Wakaki Shoten · barrel-aged soy sauce",
            "phrase": "きおけで じゅくせいさせた しょうゆは ありますか？",
            "meaning": "Do you have soy sauce aged in wooden barrels?"
          }
        ],
        "details": [
          "Kitakata City Museum of Art → Wakaki Shoten Browse the soy-sauce store."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kitakata+City+Museum+of+Art+%E5%96%9C%E5%A4%9A%E6%96%B9%E5%B8%82%E7%BE%8E%E8%A1%93%E9%A4%A8%2C+2-2+Oshikiri%2C+Kitakata%2C+Fukushima%2C+Japan&destination=Wakaki+Shoten+%E8%8B%A5%E5%96%9C%E5%95%86%E5%BA%97%2C+4786+Sanchome%2C+Kitakata%2C+Fukushima%2C+Japan&travelmode=walking"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "≈11:37–11:44",
        "title": "Wakaki Shoten to Kikusui",
        "mode": "Walk · 3–8 min",
        "status": "Conditional",
        "details": [
          "Wakaki Shoten → Kikusui Hand-cut soba for lunch."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Wakaki+Shoten+%E8%8B%A5%E5%96%9C%E5%95%86%E5%BA%97%2C+4786+Sanchome%2C+Kitakata%2C+Fukushima%2C+Japan&destination=Kikusui+%E3%81%8D%E3%81%8F%E3%81%99%E3%81%84%2C+5062-22+Teramachiminami%2C+Kitakata%2C+Fukushima%2C+Japan&travelmode=walking"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "11:45",
        "title": "Hand-cut soba at Kikusui",
        "mode": "Meal",
        "status": "Conditional",
        "details": [
          "Try the hand-cut zaru soba and scan the rally QR code. Still waiting at noon? Skip the peanut shop and walk straight to Renga opposite Kitakata Station for pizza toast."
        ],
        "links": [
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps/search/?api=1&query=Kikusui+%E3%81%8D%E3%81%8F%E3%81%99%E3%81%84%2C+5062-22+Teramachiminami%2C+Kitakata%2C+Fukushima"
          },
          {
            "label": "Walk to Renga · Google Maps",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kikusui%2C+5062-22+Teramachiminami%2C+Kitakata%2C+Fukushima&destination=Renga+Coffee+%E7%85%89%E7%93%A6%2C+8200-69-1+Machida%2C+Kitakata%2C+Fukushima&travelmode=walking"
          },
          {
            "label": "Kikusui",
            "url": "https://tabelog.com/fukushima/A0706/A070601/7000940/"
          },
          {
            "label": "Renga",
            "url": "https://tabelog.com/en/fukushima/A0706/A070601/7000130/"
          }
        ],
        "orders": [
          {
            "label": "Kikusui · zaru soba",
            "phrase": "ざるそばを 一つ おねがいします。",
            "meaning": "One order of zaru soba, please."
          },
          {
            "label": "Renga Coffee · pizza toast",
            "phrase": "ピザトーストを 一つ おねがいします。",
            "meaning": "One order of pizza toast, please."
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "≈12:16–12:29",
        "title": "Kikusui to Aizu Peanuts Mart",
        "mode": "Walk · 8–15 min",
        "status": "Conditional",
        "details": [
          "Kikusui → Aizu Peanuts Mart Walk toward the station for sweets."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kikusui+%E3%81%8D%E3%81%8F%E3%81%99%E3%81%84%2C+5062-22+Teramachiminami%2C+Kitakata%2C+Fukushima%2C+Japan&destination=Aizu+Peanuts+Mart%2C+8930+Tenmanmae%2C+Kitakata%2C+Fukushima%2C+Japan&travelmode=walking"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "12:30",
        "title": "Peanut sweets at Aizu Peanuts Mart",
        "mode": "Meal",
        "status": "Conditional",
        "details": [
          "Aizu Peanuts Mart. Try local peanut soft serve (about ¥450) or packaged peanut sweets."
        ],
        "links": [
          {
            "label": "Google Maps · directions",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kikusui%2C+5062-22+Teramachiminami%2C+Kitakata%2C+Fukushima&destination=Aizu+Peanuts+Mart%2C+8930+Tenmanmae%2C+Kitakata%2C+Fukushima&travelmode=walking"
          },
          {
            "label": "Aizu Peanuts Mart",
            "url": "https://tabelog.com/en/fukushima/A0706/A070601/7009690/"
          }
        ],
        "orders": [
          {
            "label": "Aizu Peanuts Mart · peanut soft serve",
            "phrase": "ピーナッツの ソフトクリームを 一つ おねがいします。",
            "meaning": "One peanut soft serve, please."
          },
          {
            "label": "Aizu Peanuts Mart · packaged peanut sweets",
            "phrase": "ふくろ入りの ピーナッツの おかしは ありますか？",
            "meaning": "Do you have any bagged peanut sweets?"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "≈13:05–13:13",
        "title": "Aizu Peanuts Mart to Renga Coffee",
        "mode": "Walk · 5–10 min",
        "status": "Conditional",
        "details": [
          "Aizu Peanuts Mart → Renga Coffee, opposite JR Kitakata. Allow up to 10 min in winter. Leave the café by 13:35 for the platform by 13:42."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizu+Peanuts+Mart%2C+8930+Tenmanmae%2C+Kitakata%2C+Fukushima%2C+Japan&destination=Renga+Coffee+%E7%8F%88%E7%90%B2%E5%B0%82%E9%96%80%E5%BA%97+%E7%85%89%E7%93%A6%2C+8200-69-1+Machida%2C+Kitakata%2C+Fukushima%2C+Japan&travelmode=walking"
          },
          {
            "label": "Google Maps · directions",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizu+Peanuts+Mart%2C+8930+Tenmanmae%2C+Kitakata%2C+Fukushima&destination=Kitakata+Station%2C+Fukushima&travelmode=walking"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "≈13:15–13:35",
        "title": "Renga Coffee and station restroom",
        "mode": "Visit",
        "status": "Conditional",
        "details": [
          "If you had lunch at Renga, go straight across to JR Kitakata. Otherwise leave the café by 13:35, earlier for the station restroom. Reach the platform by 13:42."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizu+Peanuts+Mart%2C+8930+Tenmanmae%2C+Kitakata%2C+Fukushima%2C+Japan&destination=Renga+Coffee+%E7%8F%88%E7%90%B2%E5%B0%82%E9%96%80%E5%BA%97+%E7%85%89%E7%93%A6%2C+8200-69-1+Machida%2C+Kitakata%2C+Fukushima%2C+Japan&travelmode=walking"
          }
        ],
        "orders": [
          {
            "label": "Renga Coffee · Dutch cold brew",
            "phrase": "ダッチコーヒーを 一つ おねがいします。",
            "meaning": "One Dutch cold-brew coffee, please."
          },
          {
            "label": "Renga Coffee · seated break",
            "phrase": "一人ですが、あいている せきは ありますか？\nおすすめの 飲み物は 何ですか？",
            "meaning": "Just one person. Is a seat available? What drink do you recommend?"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "≈13:35–13:37",
        "title": "Renga Coffee to Kitakata Station",
        "mode": "Walk · 1–3 min",
        "status": "Conditional",
        "details": [
          "Renga Coffee → Kitakata Station entrance Cross to JR."
        ],
        "links": [
          {
            "label": "Google Maps · walk",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Renga+Coffee+%E7%8F%88%E7%90%B2%E5%B0%82%E9%96%80%E5%BA%97+%E7%85%89%E7%93%A6%2C+8200-69-1+Machida%2C+Kitakata%2C+Fukushima%2C+Japan&destination=Kitakata+Station+%E5%96%9C%E5%A4%9A%E6%96%B9%E9%A7%85%2C+Kitakata%2C+Fukushima%2C+Japan&travelmode=walking"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "≈13:37–13:42",
        "title": "Kitakata Station entrance to the platform",
        "mode": "Walk · 5 min",
        "status": "Conditional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Paper ticket back to Aizu-Wakamatsu",
            "phrase": "あいづわかまつまで、かたみちの きっぷを 大人 1まい おねがいします。",
            "meaning": "One adult one-way ticket to Aizu-Wakamatsu, please."
          }
        ],
        "details": [
          "Kitakata Station entrance → Platform Use station restroom and check departure board."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/560.html"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "13:52–14:08",
        "title": "Ban-etsu West Line to Aizu-Wakamatsu",
        "mode": "Train",
        "status": "Conditional",
        "details": [
          "Kitakata → Aizu-Wakamatsu P2. Check the board for the JR Ban-etsu West train to Aizu.",
          "If you visit Kitakata, take this return to collect your bags and reach bay 4 by 14:50 for the 15:00 Takinoyu bus."
        ],
        "links": [
          {
            "label": "Google Maps · transit",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kitakata%20Station%2C%20Kitakata%2C%20Fukushima%2C%20Japan&destination=Aizu-Wakamatsu%20Station%2C%20Aizuwakamatsu%2C%20Fukushima%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Ban-etsu West for Aizu",
            "url": "https://timetables.jreast.co.jp/en/2612/train/080/080221.html"
          }
        ],
        "progressDay": 21,
        "weatherLocation": "kitakata"
      },
      {
        "time": "≈14:08–14:18",
        "title": "Aizu-Wakamatsu platform 2 → Washington Hotel",
        "mode": "Walk (5–10 min)",
        "status": "Conditional",
        "orders": [
          {
            "label": "Terminal Café backup · wappa-meshi bento",
            "phrase": "わっぱめしの おべんとうを 一つ おねがいします。",
            "meaning": "One wappa-meshi bento, please."
          },
          {
            "label": "Aizu Yamajio Shokudo backup · recommendation",
            "phrase": "おすすめは 何ですか？",
            "meaning": "What do you recommend?"
          }
        ],
        "details": [
          "On the Kitakata alternative, walk from platform 2 to Washington Hotel after returning at 14:08 and collect your bags.",
          "If Takinoyu cannot add dinner, eat at Terminal Café around 14:45 or try Aizu Yamajio Shokudo inside the station. Finish by 15:30 and take the 15:45 red Akabe 386 from bay 4."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E9%A7%85%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E3%83%AF%E3%82%B7%E3%83%B3%E3%83%88%E3%83%B3%E3%83%9B%E3%83%86%E3%83%AB%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          }
        ],
        "weatherLocation": "aizu"
      },
      {
        "time": "≈14:30–14:40",
        "title": "Washington Hotel → Aizu-Wakamatsu bay 4",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Dec 23 local through-ticket to Utsunomiya via Kōriyama",
            "phrase": "明日、12月23日に こおりやまを 通って、うつのみやまで ざいらいせんだけで 行きます。\nかたみちの きっぷを 今日 1まい 買えますか？",
            "meaning": "I’m going to Utsunomiya via Kōriyama tomorrow, Dec 23, using only conventional trains. Can I buy one one-way ticket today?"
          }
        ],
        "details": [
          "Leave Washington Hotel with your bags and reach bay 4 by 14:50 for the 15:00 bus. If the afternoon runs late, check the later bus and contact Takinoyu if your dinner could be affected.",
          "If the JR counter is clear, buy tomorrow’s ¥3,520 through-ticket to Utsunomiya via Kōriyama on local trains. If there’s a queue, buy it tomorrow at 11:05. Reach bay 4 by 14:50."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E3%83%AF%E3%82%B7%E3%83%B3%E3%83%88%E3%83%B3%E3%83%9B%E3%83%86%E3%83%AB%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E9%A7%85%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "15:00–15:35",
        "title": "Aizu-Wakamatsu → Takinoyu-mae",
        "mode": "Bus",
        "status": "Planned",
        "details": [
          "Take green Haikara-san 383 from Aizu-Wakamatsu Station (会津若松駅前), bay 4 to Takinoyu-mae (滝の湯前).",
          "Already at bay 4 with your bags by 14:35? The 14:45 red Akabe 386 gets you there at 15:02.",
          "The 15:30 green 383 reaches Takinoyu-mae at 16:05 if you miss the 15:00. If the 16:03 Tadami return gets you back at 17:24, go straight for your bags and contact the inn about dinner. Take a taxi if available or the 18:05 green bus."
        ],
        "links": [
          {
            "label": "Aizu Bus route map in English (PDF)",
            "url": "https://www.aizubus.com/rosen/pdf/machinaka-shuyu-bus_map_en.pdf?20261130_20_32_43="
          },
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E9%A7%85%E5%89%8D%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C%20%E7%A6%8F%E5%B3%B6%E7%9C%8C%2C%20Japan&destination=%E7%80%A7%E3%81%AE%E6%B9%AF%E5%89%8D%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E6%9D%B1%E5%B1%B1%E6%B8%A9%E6%B3%89%2C%20%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C%20%E7%A6%8F%E5%B3%B6%E7%9C%8C%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Operator timetable from bay 4",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_haikarasan.pdf#page=1"
          }
        ]
      },
      {
        "time": "≈15:35–15:38",
        "title": "Takinoyu-mae → ryokan reception",
        "mode": "Walk (1–3 min)",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Check in to the hotel",
            "phrase": "チェックインを おねがいします。\nこちらが よやくの かくにんがめんです。",
            "meaning": "I’d like to check in. Here’s my reservation confirmation."
          },
          {
            "label": "Confirm breakfast and checkout times",
            "phrase": "明日の 朝食の 時間と、チェックアウトの 時間を 教えて いただけますか？",
            "meaning": "Could you tell me my breakfast and checkout times for tomorrow?"
          },
          {
            "label": "Ask when the Noh-stage projection starts",
            "phrase": "今夜、のうぶたいで 上映は ありますか？\n何時からですか？",
            "meaning": "Is there a projection on the Noh stage tonight? What time does it start?"
          }
        ],
        "details": [
          "Check in at Takinoyu. Confirm your kaiseki sitting, evening show, Dec 23 breakfast time and the checkout deadline for your booked plan. If you want to see Lake Inawashiro after checkout, ask about a taxi now using the Dec 23 lake card."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E6%BB%9D%E3%81%AE%E6%B9%AF%E5%89%8D+%E3%83%90%E3%82%B9%E5%81%9C%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E5%BA%84%E5%8A%A9%E3%81%AE%E5%AE%BF+%E7%80%A7%E3%81%AE%E6%B9%AF%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          },
          {
            "label": "Dec 23 lake taxi · details and Japanese",
            "url": "#dec-23-stop-29"
          }
        ]
      },
      {
        "time": "≈15:50–15:55",
        "title": "Takinoyu → waterfall-view bath",
        "mode": "Walk (5 min)",
        "status": "Planned",
        "details": [
          "Takinoyu → waterfall-view bath."
        ],
        "links": []
      },
      {
        "time": "15:55–16:35",
        "title": "Waterfall-view bath",
        "mode": "Bath",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Ask for the waterfall-view open-air bath",
            "phrase": "たきが 見える ろてんぶろは どこですか？",
            "meaning": "Where is the open-air bath with a view of the waterfall?"
          }
        ],
        "details": [
          "Use the restroom, rinse and soak in the open-air bath facing the waterfall. Change before tea."
        ],
        "links": []
      },
      {
        "time": "≈16:35–16:40",
        "title": "Bath → first-floor tea corner",
        "mode": "Walk (5 min)",
        "status": "Planned",
        "details": [
          "Takinoyu bath → tea corner, 1F."
        ],
        "links": []
      },
      {
        "time": "16:40–18:00",
        "title": "Tea, soft-serve and time to rest",
        "mode": "Tea / Lounge",
        "status": "Planned",
        "orders": [
          {
            "label": "Barley tea and soft-serve",
            "phrase": "むぎ茶と ソフトクリームは どこで もらえますか？",
            "meaning": "Where can I get the barley tea and soft-serve?"
          }
        ],
        "details": [
          "16:40–17:10 barley tea and soft-serve at the 1F tea corner, served until 19:00. Then relax in the 4F Kotemari lounge overlooking Fushimi Falls. Inn facilities"
        ],
        "links": [
          {
            "label": "Inn facilities",
            "url": "https://hpdsp.jp/shousuke/facility"
          }
        ]
      },
      {
        "time": "≈17:10–17:15",
        "title": "Tea corner → Kotemari lounge",
        "mode": "Walk (5 min)",
        "status": "Optional",
        "details": [
          "Tea corner, 1F → Optional Kotemari lounge, 4F Fushimi Falls view."
        ],
        "links": []
      },
      {
        "time": "≈17:55–18:00",
        "title": "Tea corner or lounge → dining room",
        "mode": "Walk (5 min)",
        "status": "Conditional",
        "details": [
          "Tea corner or 4F lounge → Takinoyu dining room If dinner is arranged, use your assigned sitting."
        ],
        "links": []
      },
      {
        "time": "18:00",
        "title": "Takinoyu kaiseki dinner",
        "mode": "Dinner",
        "status": "Conditional",
        "orders": [
          {
            "label": "Optional add-on · Aizu jidori chicken",
            "phrase": "あいづじどりの ほおばやきを ついかできますか？",
            "meaning": "Could I add the Aizu jidori chicken grilled on a magnolia leaf?"
          },
          {
            "label": "Confirm your dinner sitting",
            "phrase": "夕食の 時間を 教えてください。",
            "meaning": "Could you tell me what time dinner is?"
          }
        ],
        "details": [
          "Takinoyu kaiseki at your assigned sitting. Optional Aizu jidori chicken grilled on a magnolia leaf, ¥1,100 extra. Room-only guests must arrange dinner before arrival. Ryokan menu"
        ],
        "links": [
          {
            "label": "Ryokan menu",
            "url": "https://shousuke.com/dining/"
          }
        ]
      },
      {
        "time": "≈19:55–20:00",
        "title": "Walk to the bath for a second soak",
        "mode": "Walk (5 min)",
        "status": "Optional",
        "details": [
          "Takinoyu → bath Optional second soak."
        ],
        "links": []
      },
      {
        "time": "20:00–20:40",
        "title": "Second soak and riverfront projection",
        "mode": "Bath",
        "status": "Optional",
        "details": [
          "Optional second soak until 20:40. If the projection is confirmed, reach the fourth-floor lounge by 20:50."
        ],
        "links": [
          {
            "label": "Stage program",
            "url": "https://hpdsp.jp/shousuke/facility"
          }
        ]
      },
      {
        "time": "≈20:40–20:45",
        "title": "Bath → fourth-floor lounge",
        "mode": "Walk (5 min)",
        "status": "Conditional",
        "details": [
          "Takinoyu bath → lounge, 4F 21:00 Noh-stage projection, if confirmed."
        ],
        "links": []
      },
      {
        "time": "21:00",
        "title": "Riverfront Noh-stage projection",
        "mode": "Show",
        "status": "Conditional",
        "details": [
          "Watch from Takinoyu’s fourth-floor lounge. Reach the lounge by 20:50 and confirm the program at check-in."
        ],
        "links": [
          {
            "label": "Takinoyu lounge",
            "url": "https://hpdsp.jp/shousuke/facility"
          }
        ]
      },
      {
        "time": "After 21:00 show",
        "title": "Lounge → guest room",
        "mode": "Walk (5 min)",
        "status": "Conditional",
        "details": [
          "4F lounge → Takinoyu guest room after the projection."
        ],
        "links": []
      },
      {
        "time": "04:55 wake · 05:15 breakfast",
        "title": "Early breakfast and wash-up",
        "mode": "Breakfast",
        "status": "Planned",
        "details": [
          "Have the bread, coffee and packed snack you bought on Dec 21. Bring the two Dec 22 tickets, cash, gloves and spare socks.",
          "Check JR service both ways before leaving. Use the Aizu city option if you cannot confirm a workable return. Check out and store your luggage before the station walk."
        ],
        "links": [
          {
            "label": "luggage storage",
            "url": "https://en.washington-hotels.jp/aizuwakamatsu/faq/"
          },
          {
            "label": "JR East train status",
            "url": "https://traininfo.jreast.co.jp/train_info/e/tohoku.aspx"
          },
          {
            "label": "Aizu city backup",
            "url": "#dec-22-stop-69"
          },
          {
            "label": "Hotel checkout and bag drop",
            "url": "#dec-22-stop-4"
          },
          {
            "label": "Stay in Aizu if service is disrupted",
            "url": "#dec-22-stop-69"
          },
          {
            "label": "JR East train status",
            "url": "https://traininfo.jreast.co.jp/train_info/e/tohoku.aspx"
          }
        ],
        "stopNumber": 40,
        "afterStop": 0.1,
        "progressDay": 21
      },
      {
        "time": "≈05:45–05:55",
        "title": "Washington Hotel → Aizu-Wakamatsu platform 4",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "After bag drop, leave Washington Hotel by 05:45 and aim to reach platform 4 by 05:55. Take only your day bag.",
          "If you still need the outbound ticket, leave earlier and use the station ticket machine, open from 05:00, before the 06:08 train."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E3%83%AF%E3%82%B7%E3%83%B3%E3%83%88%E3%83%B3%E3%83%9B%E3%83%86%E3%83%AB%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E9%A7%85%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          },
          {
            "label": "Aizu-Wakamatsu JR ticket office",
            "url": "https://www.jreast.co.jp/estation/station/info.aspx?StationCd=18"
          }
        ],
        "progressDay": 22,
        "stopNumber": 41,
        "afterStop": 0.3
      },
      {
        "time": "06:08–07:29",
        "title": "Aizu-Wakamatsu → Aizu-Miyashita",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Aizu-Wakamatsu P4 → Aizu-Miyashita. JR Tadami 423D toward Koide.",
          "First Tadami River Bridge around 07:23. After you get off at 07:29, stay near the station for the 09:15 train back. You’ve already seen the bridge from the train.",
          "Take the 09:15 train back as the default. Keep the 15:00 Takinoyu bus in mind if considering a later return."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizu-Wakamatsu%20Station%2C%20Aizuwakamatsu%2C%20Fukushima%2C%20Japan&destination=Aizu-Miyashita%20Station%2C%20Mishima%2C%20Fukushima%2C%20Japan&travelmode=transit"
          },
          {
            "label": "06:08 JR Tadami Line train",
            "url": "https://timetables.jreast.co.jp/en/2612/train/085/087401.html"
          },
          {
            "label": "Recommended 09:15 return",
            "url": "#dec-22-stop-68"
          },
          {
            "label": "Aizu city backup",
            "url": "#dec-22-stop-69"
          }
        ],
        "progressDay": 22,
        "stopNumber": 42,
        "afterStop": 0.4
      },
      {
        "time": "≈07:29–07:34",
        "title": "Aizu-Miyashita platform → station bus stop",
        "mode": "Walk (2–5 min)",
        "status": "Conditional",
        "details": [
          "For the optional viewpoint detour only, go to Aizu-Miyashita Ekimae. Exit the station and turn left. If taking the 09:15 train back, stay near JR."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E5%AE%AE%E4%B8%8B%E9%A7%85%2C+%E4%B8%89%E5%B3%B6%E7%94%BA%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E4%BC%9A%E6%B4%A5%E5%AE%AE%E4%B8%8B%E9%A7%85%E5%89%8D+%E3%83%90%E3%82%B9%E5%81%9C%2C+%E4%B8%89%E5%B3%B6%E7%94%BA%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          }
        ],
        "progressDay": 22,
        "stopNumber": 43,
        "afterStop": 4.1,
        "weatherLocation": "tadami",
        "weatherPlace": "Mishima area"
      },
      {
        "time": "08:10–08:15",
        "title": "Aizu-Miyashita → Mishima-juku",
        "mode": "Bus",
        "status": "Conditional",
        "details": [
          "The town bus is conditional. Board only if winter conditions look suitable and you are comfortable returning on the 12:57 train. Take ¥500 cash each way.",
          "At Mishima-juku, ask for the 10:20 return before leaving the roadside station. If the 08:10 bus does not run, stay near JR for the 09:15 return."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E5%AE%AE%E4%B8%8B%E9%A7%85%E5%89%8D%2C%20%E4%B8%89%E5%B3%B6%E7%94%BA%2C%20%E7%A6%8F%E5%B3%B6%E7%9C%8C%2C%20Japan&destination=%E9%81%93%E3%81%AE%E9%A7%85%20%E5%B0%BE%E7%80%AC%E8%A1%97%E9%81%93%E3%81%BF%E3%81%97%E3%81%BE%E5%AE%BF%2C%20%E4%B8%89%E5%B3%B6%E7%94%BA%2C%20%E7%A6%8F%E5%B3%B6%E7%9C%8C%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps/search/?api=1&query=%E4%BC%9A%E6%B4%A5%E5%AE%AE%E4%B8%8B%E9%A7%85%2C+1417+%E5%AE%AE%E4%B8%8B+%E4%B8%89%E5%B3%B6%E7%94%BA+%E7%A6%8F%E5%B3%B6%E7%9C%8C"
          },
          {
            "label": "Stop photo",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4182.html"
          },
          {
            "label": "Town timetable",
            "url": "https://www.town.mishima.fukushima.jp/uploaded/attachment/2353.pdf"
          },
          {
            "label": "Mishima Town bus and viewpoint guide",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4824.html"
          },
          {
            "label": "If the bus is cancelled · 09:15 return",
            "url": "#dec-22-stop-68"
          },
          {
            "label": "Go straight to the 09:15 return",
            "url": "#dec-22-stop-68"
          }
        ],
        "progressDay": 22,
        "stopNumber": 44,
        "afterStop": 6.5,
        "weatherLocation": "tadami"
      },
      {
        "time": "≈08:15–08:18",
        "title": "Mishima-juku bus reservation counter",
        "mode": "Walk / Reservation",
        "status": "Conditional",
        "details": [
          "Ask at the roadside station by 09:00 for the 10:20 return bus and confirm the pickup point before exploring.",
          "If the 10:20 is unavailable, skip the climb and ask staff for a taxi back to the station. Use the 13:20 bus only as a fallback if staff confirms a seat and no earlier ride works. It forces the 16:03 JR return and misses the 15:00 bus to Takinoyu."
        ],
        "links": [
          {
            "label": "Site",
            "url": "https://www.thr.mlit.go.jp/bumon/kisya/kisyah/images/11010_3_mishima.pdf"
          },
          {
            "label": "Mishima Town bus and viewpoint guide",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4824.html"
          },
          {
            "label": "Town bus instructions",
            "url": "https://www.town.mishima.fukushima.jp/uploaded/attachment/2351.pdf"
          }
        ],
        "progressDay": 22,
        "orders": [
          {
            "label": "Mishima-juku · reserve the 10:20 return bus",
            "phrase": "あいづみやした駅までの 帰りの バスを よやくしたいです。\n10時20分ごろの バスを 一人分 おねがいします。",
            "meaning": "I’d like to reserve one seat on the return bus to Aizu-Miyashita Station around 10:20."
          },
          {
            "label": "Mishima-juku · request the 13:20 backup",
            "phrase": "10時20分の バスが いっぱいなら、13時20分ごろに あいづみやした駅へ 行く バスを 一人分 よやくできますか？",
            "meaning": "If the 10:20 bus is full, can I reserve one seat on the bus to Aizu-Miyashita Station around 13:20?"
          },
          {
            "label": "Mishima-juku · confirm the pickup point",
            "phrase": "帰りの バスは どこから のりますか？",
            "meaning": "Where do I board the return bus?"
          }
        ],
        "orderAction": "Ask in Japanese",
        "stopNumber": 45,
        "afterStop": 7.3,
        "weatherLocation": "tadami"
      },
      {
        "time": "≈08:25–08:40",
        "title": "Mishima-juku → viewpoint B",
        "mode": "Walk (10–15 min)",
        "status": "Conditional",
        "details": [
          "Only climb after you have a confirmed return ride and staff say the trail is safe. If icy, stay at the roadside station and skip the trail."
        ],
        "links": [
          {
            "label": "Trail",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4242.html"
          }
        ],
        "progressDay": 22,
        "stopNumber": 46,
        "afterStop": 7.5,
        "weatherLocation": "tadami"
      },
      {
        "time": "08:40",
        "title": "First Tadami River Bridge crossings",
        "mode": "Visit",
        "status": "Conditional",
        "details": [
          "Optional photos from viewpoint B. Watch trains cross the First Tadami River Bridge (第1只見川橋梁) at ≈09:01 and ≈09:20 if path conditions and your return allow. Your 06:08 train already crosses around 07:23."
        ],
        "links": [
          {
            "label": "Trail",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4242.html"
          },
          {
            "label": "Tadami Line bridge crossings",
            "url": "https://tadami-line.jp/en/zekkei/"
          },
          {
            "label": "Cross the bridge by train",
            "url": "#dec-22-stop-42"
          }
        ],
        "progressDay": 22,
        "stopNumber": 47,
        "afterStop": 8.6,
        "weatherLocation": "tadami"
      },
      {
        "time": "≈09:21–09:35",
        "title": "Viewpoint B → Mishima-juku",
        "mode": "Walk (10–15 min)",
        "status": "Conditional",
        "details": [
          "Viewpoint B → Mishima-juku roadside station. Retrace the steps."
        ],
        "links": [
          {
            "label": "Trail",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4242.html"
          }
        ],
        "progressDay": 22,
        "stopNumber": 48,
        "afterStop": 9.4,
        "weatherLocation": "tadami"
      },
      {
        "time": "≈09:35–10:05",
        "title": "Restroom and warm-up",
        "mode": "Restroom / Break",
        "status": "Conditional",
        "details": [
          "Use the roadside station restroom and warm up indoors. Get a hot drink if the shop is open. For the 10:20 bus, reach the pickup point by 10:10."
        ],
        "links": [
          {
            "label": "Trail",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4242.html"
          }
        ],
        "progressDay": 22,
        "orders": [
          {
            "label": "Mishima-juku roadside station · ask about hot drinks",
            "phrase": "あたたかい 飲み物は 何が ありますか？",
            "meaning": "What hot drinks do you have?"
          }
        ],
        "orderAction": "Ask in Japanese",
        "stopNumber": 49,
        "afterStop": 9.7,
        "weatherLocation": "tadami"
      },
      {
        "time": "≈10:05–10:08",
        "title": "Walk to the reserved bus pickup",
        "mode": "Walk (1–3 min)",
        "status": "Conditional",
        "details": [
          "Go to the pickup point agreed at the counter. If you reserved the later bus, confirm when to return."
        ],
        "links": [
          {
            "label": "Site",
            "url": "https://www.thr.mlit.go.jp/bumon/kisya/kisyah/images/11010_3_mishima.pdf"
          }
        ],
        "progressDay": 22,
        "stopNumber": 50,
        "afterStop": 10.2,
        "weatherLocation": "tadami"
      },
      {
        "time": "≈10:20–10:30 or 13:20–13:30",
        "title": "Mishima-juku → Aizu-Miyashita",
        "mode": "Bus",
        "status": "Conditional",
        "details": [
          "Mishima-juku (道の駅 尾瀬街道みしま宿) → Aizu-Miyashita Station (会津宮下駅). Pay ¥500 cash on the reserved town bus. For the 10:20 bus, be at the pickup point by 10:10.",
          "Only use the 13:20 bus if it is your confirmed fallback. Take the 16:03 train, skip other stops, and contact Takinoyu if your booked meal may be affected."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%81%93%E3%81%AE%E9%A7%85%20%E5%B0%BE%E7%80%AC%E8%A1%97%E9%81%93%E3%81%BF%E3%81%97%E3%81%BE%E5%AE%BF%2C%20%E4%B8%89%E5%B3%B6%E7%94%BA%2C%20%E7%A6%8F%E5%B3%B6%E7%9C%8C%2C%20Japan&destination=%E4%BC%9A%E6%B4%A5%E5%AE%AE%E4%B8%8B%E9%A7%85%E5%89%8D%2C%20%E4%B8%89%E5%B3%B6%E7%94%BA%2C%20%E7%A6%8F%E5%B3%B6%E7%9C%8C%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps?cid=10252826772852122981"
          },
          {
            "label": "Route and service days",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/bus.html"
          },
          {
            "label": "Later bus · 16:03 backup train",
            "url": "#dec-22-stop-59"
          }
        ],
        "progressDay": 22,
        "progressTime": "≈10:20–10:30",
        "stopNumber": 51,
        "afterStop": 11.2,
        "weatherLocation": "tadami"
      },
      {
        "time": "≈11:25–11:30",
        "title": "Aizu-Miyashita → Futaba Shokudō",
        "mode": "Walk (2–5 min)",
        "status": "Conditional",
        "details": [
          "If waiting for the 12:57 train, check Futaba at 11:30 or eat your packed lunch. Karankoron opposite the station usually opens at 08:30 on Tuesdays."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E5%AE%AE%E4%B8%8B%E9%A7%85%2C+%E4%B8%89%E5%B3%B6%E7%94%BA%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E5%8F%8C%E8%91%89%E9%A3%9F%E5%A0%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C%E5%A4%A7%E6%B2%BC%E9%83%A1%E4%B8%89%E5%B3%B6%E7%94%BA%E5%AE%AE%E4%B8%8B%E5%AE%AE%E4%B8%8B209&travelmode=walking"
          },
          {
            "label": "Mishima dining hours",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/6160.html"
          },
          {
            "label": "Karankoron opening hours",
            "url": "https://www.town.mishima.fukushima.jp/ekisai/spot/visit-karankoron.html"
          }
        ],
        "progressDay": 22,
        "stopNumber": 52,
        "afterStop": 15.4,
        "weatherLocation": "tadami",
        "weatherPlace": "Mishima area"
      },
      {
        "time": "11:30",
        "title": "Yakisoba ramen at Futaba Shokudō",
        "mode": "Meal",
        "status": "Conditional",
        "orders": [
          {
            "label": "Futaba · yakisoba ramen",
            "phrase": "やきそばラーメンを 一つ おねがいします。",
            "meaning": "One yakisoba ramen, please."
          },
          {
            "label": "Nakanoya backup · chicken-and-egg rice bowl",
            "phrase": "あいづじどりの 親子どんを 一つ おねがいします。",
            "meaning": "One Aizu chicken-and-egg rice bowl, please."
          }
        ],
        "details": [
          "Try yakisoba ramen at Futaba. If full, try Nakanoya by the town hall for Aizu chicken-and-egg rice. Still waiting at noon? Eat your packed sandwich. Reach the platform by 12:40."
        ],
        "links": [
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps/search/?api=1&query=Futaba+Shokudo%2C+209+Miyashita%2C+Mishima%2C+Fukushima"
          },
          {
            "label": "Futaba",
            "url": "https://tabelog.com/fukushima/A0706/A070602/7005354/"
          },
          {
            "label": "Nakanoya",
            "url": "https://tabelog.com/fukushima/A0706/A070602/7003896/"
          }
        ],
        "progressDay": 22,
        "stopNumber": 53,
        "afterStop": 15.6,
        "weatherLocation": "tadami",
        "weatherPlace": "Mishima area"
      },
      {
        "time": "≈12:33–12:40",
        "title": "Futaba Shokudō → Aizu-Miyashita platform",
        "mode": "Walk (3–7 min)",
        "status": "Conditional",
        "details": [
          "Futaba Shokudō → Aizu-Miyashita platform Allow time for the platform and winter footing."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%8F%8C%E8%91%89%E9%A3%9F%E5%A0%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C%E5%A4%A7%E6%B2%BC%E9%83%A1%E4%B8%89%E5%B3%B6%E7%94%BA%E5%AE%AE%E4%B8%8B%E5%AE%AE%E4%B8%8B209&destination=%E4%BC%9A%E6%B4%A5%E5%AE%AE%E4%B8%8B%E9%A7%85%2C+%E4%B8%89%E5%B3%B6%E7%94%BA%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          }
        ],
        "progressDay": 22,
        "stopNumber": 54,
        "afterStop": 18.8,
        "weatherLocation": "tadami",
        "weatherPlace": "Mishima area"
      },
      {
        "time": "12:57–14:15",
        "title": "Aizu-Miyashita → Aizu-Wakamatsu",
        "mode": "Train",
        "status": "Conditional",
        "details": [
          "Use the 12:57 if you took the confirmed 10:20 bus or missed the 09:15 train. Be at the station by 12:40 and confirm the platform for JR Tadami 428D. Arrive at Aizu-Wakamatsu at 14:15.",
          "Go straight to Washington Hotel for your bags on arrival at 14:15. Aim for bay 4 by 14:50. Use the 15:30 bus if needed."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizu-Miyashita%20Station%2C%20Mishima%2C%20Fukushima%2C%20Japan&destination=Aizu-Wakamatsu%20Station%2C%20Aizuwakamatsu%2C%20Fukushima%2C%20Japan&travelmode=transit"
          },
          {
            "label": "12:57 JR Tadami Line train",
            "url": "https://timetables.jreast.co.jp/en/2612/train/010/011631.html"
          },
          {
            "label": "Aizu-Miyashita JR departures",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0015/0015020.html"
          },
          {
            "label": "Preferred 09:15 return",
            "url": "#dec-22-stop-68"
          },
          {
            "label": "16:03 backup train",
            "url": "#dec-22-stop-59"
          },
          {
            "label": "Collect bags after Tadami",
            "url": "#dec-22-stop-70"
          }
        ],
        "progressDay": 22,
        "stopNumber": 55,
        "afterStop": 18.9
      },
      {
        "time": "16:03–17:24",
        "title": "Backup Tadami train to Aizu-Wakamatsu",
        "status": "Conditional",
        "mode": "Train",
        "details": [
          "Emergency return only. The 16:03 train arrives at Aizu-Wakamatsu at 17:24 when on time. It misses the preferred 15:00 Takinoyu bus.",
          "Collect your bags, call the inn if dinner or check-in is at risk, and take a taxi if one is available. The 18:05 green bus reaches Takinoyu-mae at 18:27. Ask JR staff for help if this return is disrupted."
        ],
        "links": [
          {
            "label": "Aizu-Miyashita JR departures",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0015/0015020.html"
          },
          {
            "label": "JR East train status",
            "url": "https://traininfo.jreast.co.jp/train_info/e/tohoku.aspx"
          },
          {
            "label": "16:03 JR Tadami Line train",
            "url": "https://timetables.jreast.co.jp/en/2612/train/085/087441.html"
          },
          {
            "label": "Collect your bags",
            "url": "#dec-22-stop-70"
          },
          {
            "label": "Ryokan transfer",
            "url": "#dec-22-stop-26"
          }
        ],
        "stopNumber": 59,
        "afterStop": 27.1,
        "progressDay": 21
      },
      {
        "time": "09:15–10:32",
        "title": "Early Tadami return to Aizu-Wakamatsu",
        "mode": "Train",
        "status": "Planned",
        "afterStop": 9.2,
        "details": [
          "After crossing the bridge on the 06:08 train, stay near Aizu-Miyashita Station. Bring a hot drink and snack. Karankoron opposite the station usually opens at 08:30 on Tuesdays.",
          "Reach the JR platform by 09:00. Take Tadami Line 426D at 09:15 and arrive back at Aizu-Wakamatsu at 10:32. This keeps the rest of the day flexible.",
          "If this train is missed or cancelled, check the 12:57 return with JR. The 16:03 is an emergency option and misses the main ryokan bus."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizu-Miyashita%20Station%2C%20Mishima%2C%20Fukushima%2C%20Japan&destination=Aizu-Wakamatsu%20Station%2C%20Aizuwakamatsu%2C%20Fukushima%2C%20Japan&travelmode=transit"
          },
          {
            "label": "09:15 JR Tadami timetable · English",
            "url": "https://timetables.jreast.co.jp/en/2612/train/085/087431.html"
          },
          {
            "label": "JR East train status",
            "url": "https://traininfo.jreast.co.jp/train_info/e/tohoku.aspx"
          },
          {
            "label": "12:57 fallback",
            "url": "#dec-22-stop-55"
          },
          {
            "label": "16:03 backup",
            "url": "#dec-22-stop-59"
          },
          {
            "label": "Collect your bags",
            "url": "#dec-22-stop-70"
          },
          {
            "label": "Mishima dining hours",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/6160.html"
          }
        ],
        "stopNumber": 68,
        "progressDay": 21
      },
      {
        "stopNumber": 69,
        "afterStop": 0.9,
        "time": "If JR is disrupted",
        "title": "Stay in Aizu before the ryokan check-in",
        "mode": "Visit",
        "status": "Conditional",
        "details": [
          "If either Tadami direction looks unreliable, keep the morning near Aizu-Wakamatsu Station and transfer to Takinoyu as planned. Kitakata is a separate option only if its trains are running and the 13:52 return is safe."
        ],
        "links": [
          {
            "label": "JR service status",
            "url": "https://traininfo.jreast.co.jp/train_info/e/tohoku.aspx"
          },
          {
            "label": "Kitakata alternative",
            "url": "#dec-22-stop-7"
          },
          {
            "label": "15:00 Takinoyu bus",
            "url": "#dec-22-stop-26"
          }
        ]
      },
      {
        "stopNumber": 70,
        "afterStop": 24.5,
        "time": "After Tadami · by 14:30 if on time",
        "title": "Collect your bags at Washington Hotel",
        "mode": "Walk · 3–6 min",
        "status": "Planned",
        "details": [
          "On the 09:15 return, collect the bags when convenient before 14:30. On the 12:57 return, go straight from platform 4 after arriving at 14:15. Reach bay 4 by 14:50.",
          "If you stay in Aizu, collect bags before the same bus. If the 16:03 is your only return, collect bags as soon as you arrive and tell Takinoyu if dinner could be affected."
        ],
        "links": [
          {
            "label": "Station to hotel · Google Maps",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E9%A7%85%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E3%83%AF%E3%82%B7%E3%83%B3%E3%83%88%E3%83%B3%E3%83%9B%E3%83%86%E3%83%AB%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          },
          {
            "label": "15:00 bus and backups",
            "url": "#dec-22-stop-26"
          }
        ]
      }
    ],
    "notes": [
      {
        "title": "Kitakata alternative if skipping Tadami",
        "items": [
          "Choose one morning outing. If skipping Tadami and Kitakata trains are running, leave luggage at Washington Hotel, take the 08:14 from Aizu-Wakamatsu platform 3 and come back on the 13:52 to Aizu-Wakamatsu platform 2 at 14:08. Protect the 15:00 bus to Takinoyu.",
          "Leave the peanut shop by 13:05. If you stop at Renga opposite the station, leave by 13:35. Reach the JR platform by 13:42 for the 13:52 train.",
          "If JR is disrupted, the original bus alternatives are 08:31 bus 61 to Kitakata at 09:21 and 13:25 bus 304 back to Aizu-Wakamatsu at 14:17. Confirm Tuesday service before choosing the buses. The 14:15 return bus arrives at 15:04 and misses the main Takinoyu bus.",
          "If you miss the 13:52 train, the 15:53 arrives at 16:16 and requires a later onsen bus."
        ],
        "links": [
          {
            "label": "08:14 JR to Kitakata",
            "url": "https://timetables.jreast.co.jp/en/2612/train/080/080091.html"
          },
          {
            "label": "13:52 JR to Aizu-Wakamatsu",
            "url": "https://timetables.jreast.co.jp/en/2612/train/080/080221.html"
          },
          {
            "label": "15:53 backup train",
            "url": "https://timetables.jreast.co.jp/2612/train/080/080231.html"
          },
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps/search/?api=1&query=37.507638,139.931742"
          },
          {
            "label": "Platform diagram",
            "url": "https://www.fukushima-koutu.co.jp/route/platform/aizuwakamatsu.html"
          },
          {
            "label": "Weekday timetable",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_shiokawa-kitakata.pdf#page=1"
          },
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps/search/?api=1&query=37.644099,139.868424"
          },
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps/search/?api=1&query=37.507625,139.931263"
          },
          {
            "label": "Ban-etsu West live status",
            "url": "https://traininfo.jreast.co.jp/train_info/line.aspx?gid=4&lineid=ban-etsu-westline"
          },
          {
            "label": "Area map",
            "url": "https://www.aizukanko.com/downloads/media/44946#page=2"
          }
        ]
      },
      {
        "title": "Kitakata meals, storehouses and Tuesday hours",
        "items": [
          "If the Bannai wait exceeds 10 min, skip ramen and continue to Kura no Sato. Menya Gen closes on Tuesdays.",
          "Kura no Sato is ¥400. The optional Yūichi Hasegawa woodblock exhibition at the neighboring art museum is also ¥400. The art museum normally closes Wednesday.",
          "At 11:45 try Kikusui’s hand-cut soba. If you are still waiting at noon, go to Renga Coffee near Kitakata Station for pizza toast. Use the optional peanut sweets or café stop only if the 13:52 return is comfortable.",
          "Ohara Shuzo is an optional brewery stop instead of sweets. Leave the last stop by 13:05."
        ],
        "links": [
          {
            "label": "Bannai opening days",
            "url": "https://www.bannaisyokudou.jp/"
          },
          {
            "label": "Menya Gen Tuesday closure",
            "url": "https://tabelog.com/fukushima/A0706/A070601/7011399/"
          },
          {
            "label": "Kura no Sato hours",
            "url": "https://www.furusatosinkou.co.jp/sato/"
          },
          {
            "label": "Kitakata City Museum of Art",
            "url": "https://www.kcmofa.com/"
          },
          {
            "label": "Aizu Peanuts Mart weekday hours",
            "url": "https://sukusukuhiroba.com/shop/%E3%82%A2%E3%82%A4%E3%83%85%E3%83%94%E3%83%BC%E3%83%8A%E3%83%84%E3%83%9E%E3%83%BC%E3%83%88"
          },
          {
            "label": "Museum exhibition",
            "url": "https://www.kcmofa.com/exhibit/5811/"
          },
          {
            "label": "Bannai hours",
            "url": "https://www.bannaisyokudou.jp/calander/"
          },
          {
            "label": "Kikusui hours",
            "url": "https://www.city.kitakata.fukushima.jp/soshiki/hoken/737.html"
          },
          {
            "label": "Google Maps · café map",
            "url": "https://www.google.com/maps/search/?api=1&query=Renga+Coffee+%E7%8F%88%E7%90%B2%E5%B0%82%E9%96%80%E5%BA%97+%E7%85%89%E7%93%A6%2C+8200-69-1+Machida%2C+Kitakata%2C+Fukushima"
          },
          {
            "label": "Ohara Shuzo",
            "url": "https://tabelog.com/fukushima/A0706/A070601/7012345/"
          },
          {
            "label": "Google Maps · walking route",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Ohara+Shuzo%2C+2846+Minamimachi%2C+Kitakata&destination=Kitakata+Station%2C+Fukushima&travelmode=walking"
          },
          {
            "label": "Renga Coffee hours",
            "url": "https://tabelog.com/fukushima/A0706/A070601/7000130/"
          }
        ]
      },
      {
        "title": "Takinoyu dinner and check-in",
        "items": [
          "Overnight at Shousuke no Yado Takinoyu, Higashiyama Onsen · Room-only? Ask the inn to add dinner during reception hours on Dec 21. Meal arrangements",
          "Dec 22, 21:00 · Higashiyama Onsen. After your second soak, watch the inn’s riverfront Noh-stage projection from Takinoyu’s fourth-floor lounge. Confirm that evening’s program at check-in. Takinoyu lounge",
          "Arrange dinner with Takinoyu before arrival if your room is booked without meals. Phone during reception hours on Dec 21."
        ],
        "links": [
          {
            "label": "Meal arrangements",
            "url": "https://shousuke.com/"
          },
          {
            "label": "Takinoyu lounge",
            "url": "https://hpdsp.jp/shousuke/facility"
          }
        ]
      },
      {
        "title": "Earlier or later buses to Takinoyu",
        "items": [
          "If you have your bags at bay 4 by 14:35, take the 14:45 red Akabe 386 to Takinoyu-mae at 15:02. The usual bus is the 15:00 green 383. If using the station-meal fallback, take the 15:45 red Akabe 386.",
          "If you miss the 13:52 Kitakata return, the 15:53 train reaches Aizu-Wakamatsu at 16:16. Collect your bags and use the 17:00 green bus 383 to Takinoyu-mae at 17:35. If dinner is arranged, let the inn know you are arriving later.",
          "Public bus ¥250. For the free 18:00 hotel shuttle, reserve by 19:00 Dec 21 and ask when it reaches the ryokan.",
          "The 14:45 Akabe is the earlier option if you reach bay 4 in time."
        ],
        "links": [
          {
            "label": "15:53 JR backup from Kitakata",
            "url": "https://timetables.jreast.co.jp/en/2612/train/080/080231.html"
          },
          {
            "label": "Weekday bus timetable",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_haikarasan.pdf#page=1"
          },
          {
            "label": "Red timetable",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_akabe.pdf?t=2"
          },
          {
            "label": "Green timetable",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_haikarasan.pdf?t=2"
          },
          {
            "label": "English route map",
            "url": "https://www.aizubus.com/rosen/pdf/machinaka-shuyu-bus_map_en.pdf?20261130_20_32_43="
          },
          {
            "label": "Hotel shuttle",
            "url": "https://shousuke.com/access/"
          }
        ]
      },
      {
        "title": "Station meal if Takinoyu cannot add dinner",
        "items": [
          "Station meal if Takinoyu cannot add dinner. After collecting bags, eat a wappa-meshi rice bento at Terminal Café around 14:45. If sold out, try Aizu Yamajio Shokudo inside the station. Finish by 15:30. Bay 4, 15:45 red Akabe 386 → 16:02 Takinoyu-mae. Start your first soak around 16:20. The inn prohibits outside meals. Bus · Inn meal policy"
        ],
        "links": [
          {
            "label": "Terminal Café",
            "url": "https://tabelog.com/en/fukushima/A0705/A070501/7016146/"
          },
          {
            "label": "Aizu Yamajio Shokudo",
            "url": "https://tabelog.com/en/fukushima/A0705/A070501/7017727/"
          },
          {
            "label": "Bus",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_haikarasan.pdf#page=1"
          },
          {
            "label": "Inn meal policy",
            "url": "https://shousuke.com/dining/"
          }
        ]
      },
      {
        "title": "Aizu city loops and the earlier Akabe bus stops",
        "items": [
          "Main ride: 15:00 JR station → 15:35 Takinoyu-mae on green bus 383. The diagram shows the earlier 14:45 red bus.",
          "Depart 07:30 · Arrive 07:46 · Bus Red 387",
          "Depart 08:45 · Arrive 09:01 · Bus Red 387",
          "Depart 09:00 · Arrive 09:35 · Bus Green 383",
          "Depart 09:45 · Arrive 10:02 · Bus Red 386",
          "Depart 10:00 · Arrive 10:35 · Bus Green 383",
          "Depart 14:45 · Arrive 15:02 · Bus Red 386",
          "Depart 15:00 · Arrive 15:35 · Bus Green 383",
          "Depart 15:45 · Arrive 16:02 · Bus Red 386",
          "Depart 16:00 · Arrive 16:35 · Bus Green 383",
          "Depart 17:00 · Arrive 17:35 · Bus Green 383",
          "Depart 18:05 · Arrive 18:27 · Bus Green 384",
          "14:45 — Aizu-Wakamatsu Station",
          "14:46 — Itchu-mae",
          "14:47 — Kogai Jinja-mae",
          "14:48 — Aizutandai Minamiguchi",
          "14:50 — Iimoriyama-shita",
          "14:52 — Iimori Danchi",
          "14:53 — Wada",
          "14:54 — Keizan",
          "14:55 — Ishiyama",
          "14:55 — Yarogamae",
          "14:57 — Aizu Bukeyashiki-mae",
          "14:58 — Innai",
          "14:59 — Yukkura Inn-mae",
          "15:01 — Higashiyama Onsen Eki",
          "15:02 — Takinoyu-mae",
          "All departures Official all-stop timetable"
        ],
        "links": [
          {
            "label": "Official all-stop timetable",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_akabe.pdf?t=2"
          }
        ]
      },
      {
        "title": "Tadami tickets and boarding",
        "items": [
          "Take the two one-way tickets dated Dec 22 if you bought them on Dec 20. ¥910 each way. The 06:08 departure is from platform 4.",
          "If you still need the outbound ticket, buy it at the Aizu-Wakamatsu machine from 05:00 before the 06:08 train. For a missing return fare, take a numbered boarding slip at Aizu-Miyashita and pay on arrival in Aizu-Wakamatsu. Carry cash."
        ],
        "links": [
          {
            "label": "JR boarding guide",
            "url": "https://media.jreast.co.jp/articles/6249"
          },
          {
            "label": "Aizu-Wakamatsu JR ticket office",
            "url": "https://media.jreast.co.jp/articles/6596"
          },
          {
            "label": "Aizu-Wakamatsu JR ticket office",
            "url": "https://www.jreast.co.jp/estation/station/info.aspx?StationCd=18"
          }
        ]
      },
      {
        "title": "Mishima town-bus tickets and reservation",
        "items": [
          "Optional detour only. The 08:10 town bus is ¥500 cash each way. Reserve the 10:20 return at the roadside counter by 09:00. The 13:20 backup must be reserved by noon and requires a later JR train.",
          "Other bookings can change the return route and time. Confirm the pickup point at the counter.",
          "Mishima Town trail sign Town bus timetable Viewpoint access and map Boarding stop photo",
          "Confirm a seat and the pickup point before exploring. The train-only plan returns at 09:15 without using a bus."
        ],
        "links": [
          {
            "label": "Mishima bus instructions",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4242.html"
          },
          {
            "label": "Mishima Town trail sign",
            "url": "https://www.town.mishima.fukushima.jp/uploaded/image/5577.JPG"
          },
          {
            "label": "Town bus timetable",
            "url": "https://www.town.mishima.fukushima.jp/uploaded/attachment/2353.pdf"
          },
          {
            "label": "Viewpoint access and map",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4824.html"
          },
          {
            "label": "Boarding stop photo",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/bus.html"
          },
          {
            "label": "Official bus instructions",
            "url": "https://www.town.mishima.fukushima.jp/uploaded/attachment/2351.pdf"
          }
        ]
      },
      {
        "title": "Tadami departures and bridge crossings",
        "items": [
          "Train-only plan. Take 06:08 from Aizu-Wakamatsu platform 4, cross the First Tadami River Bridge around 07:23 and arrive at Aizu-Miyashita at 07:29. The 09:15 return reaches Aizu-Wakamatsu at 10:32.",
          "Viewpoint detour. The 08:10 bus only makes sense if a later return fits your day and conditions look good. Confirm a return seat and safe steps before climbing. From viewpoint B, crossings are around 09:01 and 09:20.",
          "Use 12:57 → 14:15 after the 10:20 bus or if you miss 09:15. Go straight for luggage. The 16:03 → 17:24 is an emergency only and needs a later ride to Takinoyu.",
          "If you see a JR disruption notice, check which trains are actually running in both directions. Use the local Aizu plan if you cannot confirm your return before departure."
        ],
        "links": [
          {
            "label": "06:08 JR Tadami Line train",
            "url": "https://timetables.jreast.co.jp/en/2612/train/085/087401.html"
          },
          {
            "label": "12:57 JR Tadami Line train",
            "url": "https://timetables.jreast.co.jp/en/2612/train/010/011631.html"
          },
          {
            "label": "Aizu-Miyashita JR departures",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0015/0015020.html"
          },
          {
            "label": "Tadami Line bridge crossings",
            "url": "https://tadami-line.jp/en/zekkei/"
          },
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/2612/timetable-v/262d1p.html"
          },
          {
            "label": "Station timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0018/0018010.html"
          },
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/2612/timetable-v/262u1p.html"
          },
          {
            "label": "09:15 return · English",
            "url": "https://timetables.jreast.co.jp/en/2612/train/085/087431.html"
          },
          {
            "label": "JR East train status",
            "url": "https://traininfo.jreast.co.jp/train_info/e/tohoku.aspx"
          }
        ]
      },
      {
        "title": "Town bus departures",
        "items": [
          "Direction Station → roadside · Depart 08:10 · Arrive 08:15 · Reserve by Fixed service",
          "Direction Roadside → station · Depart ~10:20 · Arrive ~10:30 · Reserve by 09:00",
          "Direction Roadside → station · Depart ~13:20 · Arrive ~13:30 · Reserve by 12:00"
        ],
        "links": []
      }
    ]
  },
  {
    "day": 23,
    "title": "Takinoyu morning and Utsunomiya",
    "glance": {
      "route": [
        {
          "time": "10:35–10:55",
          "title": "Takinoyu-mae → Aizu-Wakamatsu",
          "detail": "Stay until your checkout deadline. Standard checkout is 10:00. Then take green Haikara-san 383."
        },
        {
          "time": "11:30–12:36",
          "title": "Aizu-Wakamatsu → Kōriyama",
          "detail": "JR Rapid 3236M from platform 1 to platform 1."
        },
        {
          "time": "12:50–15:38",
          "title": "Kōriyama → Utsunomiya by local trains",
          "detail": "Change at Shin-Shirakawa and Kuroiso. Arrive at Utsunomiya platform 8."
        }
      ],
      "timed": [
        {
          "time": "≈07:00 · ≈08:00",
          "title": "Morning bath and breakfast",
          "detail": "Take your confirmed breakfast sitting after the bath.",
          "stop": 1,
          "related": [
            {
              "stop": 2,
              "label": "Takinoyu breakfast"
            }
          ]
        },
        {
          "time": "10:00",
          "title": "Standard checkout at Takinoyu",
          "detail": "Stay until the checkout time for your booked plan.",
          "stop": 4
        },
        {
          "time": "After checkout",
          "title": "Lake Inawashiro taxi detour",
          "detail": "If the taxi is confirmed, stop at Nagahama and board the same rapid train at Inawashiro at 11:58.",
          "status": "Conditional",
          "stop": 29
        },
        {
          "time": "15:38",
          "title": "Arrive in Utsunomiya",
          "detail": "Ask for the Wakayama pass at JR West Exit on your way to Smile Hotel. If there’s a queue, drop your bags first.",
          "stop": 16,
          "related": [
            {
              "stop": 18,
              "label": "Check in at Smile Hotel"
            },
            {
              "stop": 19,
              "label": "Buy the Wakayama pass"
            }
          ]
        },
        {
          "time": "≈16:10–17:20",
          "title": "Short stops near JR Utsunomiya",
          "detail": "Choose the Gyoza Statue, station market, coffee or a short lights walk if you have energy.",
          "status": "Optional",
          "stop": 20,
          "related": [
            {
              "stop": 21,
              "label": "PASEO market"
            },
            {
              "stop": 24,
              "label": "Miya Bridge lights"
            }
          ]
        },
        {
          "time": "17:45",
          "title": "Aogen gyoza dinner",
          "status": "Walk-in",
          "stop": 26
        },
        {
          "time": "After dinner",
          "title": "Shower and rest",
          "detail": "If you still need laundry after Washington Hotel, ask Smile reception first. Use the 2F washers only if the desk service won’t work for your clothes or schedule.",
          "stop": 28,
          "related": [
            {
              "stop": 18,
              "label": "Ask about hotel laundry at check-in"
            }
          ]
        }
      ],
      "reservations": [
        {
          "status": "Booked",
          "title": "Smile Hotel Utsunomiya",
          "detail": "Check in from 15:00. Go after the 15:38 arrival if convenient.",
          "stop": 18
        },
        {
          "status": "Planned",
          "title": "All-local JR through-ticket",
          "detail": "¥3,520 via Kōriyama.",
          "stop": 8
        },
        {
          "status": "Planned",
          "title": "Wakayama Farm pass for Dec 26",
          "detail": "¥1,720 at the JR West Exit tourist office.",
          "stop": 19
        }
      ],
      "stops": [
        {
          "title": "Takinoyu morning bath and breakfast",
          "detail": "Keep the room until checkout.",
          "stop": 1,
          "related": [
            {
              "stop": 2,
              "label": "Breakfast"
            }
          ]
        },
        {
          "title": "Gyoza Statue",
          "detail": "On the JR West Exit pedestrian deck.",
          "status": "Optional",
          "stop": 20
        },
        {
          "title": "Tochigi Grand Marché and Tully’s",
          "detail": "Both in PASEO 2F at the station.",
          "status": "Optional",
          "stop": 21,
          "related": [
            {
              "stop": 22,
              "label": "Tully’s coffee"
            }
          ]
        },
        {
          "title": "Miya Bridge lights",
          "detail": "Optional before dinner. Dec 25 is still the final-night option.",
          "status": "Optional",
          "stop": 24
        },
        {
          "title": "Aogen PASEO",
          "detail": "Scallion-miso gyoza, then back to the hotel to rest.",
          "stop": 26
        }
      ]
    },
    "timeline": [
      {
        "time": "≈07:00–07:45",
        "title": "First morning bath at Takinoyu",
        "mode": "Bath",
        "status": "Planned",
        "details": [
          "Enjoy a slow morning soak before breakfast. The inn publishes shared indoor and open-air bath hours of 05:30–09:30, subject to seasonal conditions and cleaning."
        ],
        "links": [
          {
            "label": "Takinoyu bath hours",
            "url": "https://shousuke.com/faq/"
          }
        ]
      },
      {
        "time": "≈08:00–08:45",
        "title": "Takinoyu breakfast",
        "mode": "Breakfast",
        "status": "Planned",
        "orders": [
          {
            "label": "Find the fresh mochi and Aizu imoni",
            "phrase": "つきたての おもちと、あいづの「いもに」は どこに ありますか？",
            "meaning": "Where can I find the fresh mochi and Aizu imoni stew?"
          }
        ],
        "details": [
          "Take the breakfast sitting assigned at check-in. The inn serves breakfast from 07:30 to 09:30, usually in Ohara-tei on 2F, with local offerings such as fresh mochi and Aizu imoni. Confirm breakfast is included or ask at check-in if on a room-only plan."
        ],
        "links": [
          {
            "label": "Takinoyu breakfast",
            "url": "https://shousuke.com/dining/"
          }
        ]
      },
      {
        "time": "After breakfast",
        "title": "Relax and pack at Takinoyu",
        "mode": "Personal",
        "status": "Planned",
        "details": [
          "Spend the rest of the morning at the inn. Pack at an easy pace and keep the room until your checkout deadline."
        ],
        "links": []
      },
      {
        "time": "10:00",
        "title": "Check out at Takinoyu",
        "mode": "Hotel",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Check out of Takinoyu",
            "phrase": "チェックアウトを おねがいします。",
            "meaning": "I’d like to check out, please."
          }
        ],
        "details": [
          "10:00 is the inn’s published standard checkout. Confirm the deadline for your booked plan at check-in and stay until that time. If your plan checks out later, use a later transfer."
        ],
        "links": [
          {
            "label": "Takinoyu checkout",
            "url": "https://shousuke.com/faq/"
          },
          {
            "label": "Optional lake stop after checkout",
            "url": "#dec-23-stop-29"
          }
        ]
      },
      {
        "time": "≈10:22–10:25",
        "progressTime": "≈10:25–10:28",
        "title": "Takinoyu → Takinoyu-mae",
        "mode": "Walk (1–3 min)",
        "status": "Planned",
        "details": [
          "After checkout, rest in the lobby if available. Leave reception around 10:22 and walk 1–3 min to Takinoyu-mae. Be at the stop by 10:25."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%BA%84%E5%8A%A9%E3%81%AE%E5%AE%BF+%E7%80%A7%E3%81%AE%E6%B9%AF%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E6%BB%9D%E3%81%AE%E6%B9%AF%E5%89%8D+%E3%83%90%E3%82%B9%E5%81%9C%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "10:35–10:55",
        "title": "Takinoyu-mae → Aizu-Wakamatsu Station",
        "mode": "Bus",
        "status": "Planned",
        "details": [
          "From Takinoyu-mae, take the green Haikara-san 383 to JR Aizu-Wakamatsu Station. Public fare ¥250. If the 10:35 bus is too early for your confirmed checkout, use a later public bus or the 11:30 reserved inn shuttle."
        ],
        "links": [
          {
            "label": "Aizu Bus route map in English (PDF)",
            "url": "https://www.aizubus.com/rosen/pdf/machinaka-shuyu-bus_map_en.pdf?20261130_20_32_43="
          },
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E7%80%A7%E3%81%AE%E6%B9%AF%E5%89%8D%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E6%9D%B1%E5%B1%B1%E6%B8%A9%E6%B3%89%2C%20%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C%20%E7%A6%8F%E5%B3%B6%E7%9C%8C%2C%20Japan&destination=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E9%A7%85%E5%89%8D%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C%20%E7%A6%8F%E5%B3%B6%E7%9C%8C%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Haikara-san timetable",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_haikarasan.pdf"
          },
          {
            "label": "Inn shuttle reservation",
            "url": "https://shousuke.com/access/"
          }
        ]
      },
      {
        "time": "≈10:55–11:05",
        "title": "Station bus stop → JR concourse",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "Enter Aizu-Wakamatsu Station with your bags. Use the JR ticket counter if you still need the through-ticket."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/18.html"
          }
        ]
      },
      {
        "time": "≈11:05–11:20",
        "title": "JR through-ticket and a bento to carry",
        "mode": "Errand",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Local through-ticket to Utsunomiya via Kōriyama",
            "phrase": "こおりやまを 通って、うつのみやまで ざいらいせんだけで 行きます。\nかたみちの きっぷを 1まい おねがいします。",
            "meaning": "One one-way ticket to Utsunomiya via Kōriyama, please. I’m taking conventional rail only."
          },
          {
            "label": "Ask the shop for a bento to take with you",
            "phrase": "おすすめの おべんとうは どれですか？\nでは、それを 一つ おねがいします。",
            "meaning": "Which bento do you recommend? I’ll take one, please."
          }
        ],
        "details": [
          "Buy the ¥3,520 JR through-ticket to Utsunomiya via Kōriyama if you still need it. Skip the bento queue at 11:20 and head to platform 1.",
          "Keep the 14 minutes at Kōriyama for changing platforms. Eat at Shin-Shirakawa during the 25-minute wait or after arrival."
        ],
        "links": [
          {
            "label": "NewDays",
            "url": "https://shop.jr-cross.co.jp/eki/spot/detail?code=1533054"
          },
          {
            "label": "concourse kiosk",
            "url": "https://shop.jr-cross.co.jp/eki/spot/detail?code=1532569"
          },
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/18.html"
          }
        ]
      },
      {
        "time": "≈11:20–11:25",
        "title": "JR concourse → Aizu-Wakamatsu platform 1",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "Reach platform 1 with your bags for the 11:30 Rapid."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/18.html"
          }
        ]
      },
      {
        "time": "11:30–12:36",
        "title": "Aizu-Wakamatsu → Kōriyama",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Aizu-Wakamatsu platform 1 → Kōriyama platform 1. JR Ban-etsu West Rapid 3236M."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizu-Wakamatsu%20Station%2C%20Aizuwakamatsu%2C%20Fukushima%2C%20Japan&destination=Koriyama%20Station%2C%20Koriyama%2C%20Fukushima%2C%20Japan&travelmode=transit"
          },
          {
            "label": "11:30 JR Rapid 3236M",
            "url": "https://timetables.jreast.co.jp/en/2612/train/025/025911.html"
          }
        ]
      },
      {
        "time": "≈12:36–12:45",
        "title": "Kōriyama platform 1 → platform 4",
        "mode": "Transfer",
        "status": "Planned",
        "details": [
          "You have 14 min. Check the departure board and head straight to platform 4 for the 12:50 local train."
        ],
        "links": [
          {
            "label": "Koriyama station map",
            "url": "https://www.jreast.co.jp/estation/stations/675.html"
          }
        ]
      },
      {
        "time": "12:50–13:30",
        "title": "Kōriyama → Shin-Shirakawa",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "JR Tōhoku Main Line local. Board at Kōriyama platform 4 and arrive at Shin-Shirakawa platform 7."
        ],
        "links": [
          {
            "label": "12:50 JR to Shin-Shirakawa",
            "url": "https://timetables.jreast.co.jp/en/2612/train/050/050931.html"
          },
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Koriyama%20Station%2C%20Koriyama%2C%20Fukushima%2C%20Japan&destination=Shin-Shirakawa%20Station%2C%20Nishigo%2C%20Fukushima%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈13:30–13:35",
        "title": "Shin-Shirakawa platform 7 → platform 6",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "Follow signs for Kuroiso. There are 25 min until the 13:55 departure."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/869.html"
          }
        ]
      },
      {
        "time": "13:55–14:18",
        "title": "Shin-Shirakawa → Kuroiso",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "JR Tōhoku Main Line local. Board at Shin-Shirakawa platform 6 and arrive at Kuroiso platform 4."
        ],
        "links": [
          {
            "label": "13:55 JR to Kuroiso",
            "url": "https://timetables.jreast.co.jp/en/2612/train/060/064991.html"
          },
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Shin-Shirakawa%20Station%2C%20Nishigo%2C%20Fukushima%2C%20Japan&destination=Kuroiso%20Station%2C%20Nasushiobara%2C%20Tochigi%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "After 14:18",
        "title": "Kuroiso platform 4 → platform 1",
        "mode": "Transfer",
        "status": "Planned",
        "details": [
          "Allow 27 min for the connection. Check the board and reach platform 1 for the 14:45 departure."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/638.html"
          }
        ]
      },
      {
        "time": "14:45–15:38",
        "title": "Kuroiso → Utsunomiya",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "JR Utsunomiya Line local. Board at Kuroiso platform 1 and arrive at Utsunomiya platform 8."
        ],
        "links": [
          {
            "label": "14:45 JR to Utsunomiya",
            "url": "https://timetables.jreast.co.jp/en/2612/train/040/042041.html"
          },
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kuroiso%20Station%2C%20Nasushiobara%2C%20Tochigi%2C%20Japan&destination=JR%20Utsunomiya%20Station%2C%20Utsunomiya%2C%20Tochigi%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈15:38–15:45",
        "title": "Utsunomiya platform 8 → West Exit",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "Follow the JR West Exit signs. Ask at the tourist office for the Dec 26 Wakayama Farm pass on your way out. If there’s a queue, drop your bags at Smile Hotel and try again when visiting PASEO."
        ],
        "links": [
          {
            "label": "Wakayama pass · ask in Japanese",
            "url": "#dec-23-stop-19"
          },
          {
            "label": "JR Utsunomiya station map",
            "url": "https://www.jreast.co.jp/estation/stations/248.html"
          }
        ]
      },
      {
        "time": "≈15:45–16:00",
        "title": "Check in at Smile Hotel",
        "mode": "Hotel",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Check in to the hotel",
            "phrase": "チェックインを おねがいします。\nこちらが よやくの かくにんがめんです。",
            "meaning": "I’d like to check in. Here’s my reservation confirmation."
          },
          {
            "label": "Ask to have your luggage held",
            "phrase": "にもつを あずかって いただけますか？",
            "meaning": "Could you hold my luggage?"
          },
          {
            "label": "Ask for paid laundry and the pickup time",
            "phrase": "服の クリーニングを おねがいしたいです。\n今日の 夜か、明日の 朝7時10分より 前に、ここに あずけても いいですか？\nいつ うけとれますか？ いくらですか？",
            "meaning": "I’d like to have my clothes cleaned. Can I leave them here tonight or tomorrow morning before 07:10? When can I pick them up and how much does it cost?"
          },
          {
            "label": "Check whether HEATTECH and socks are accepted",
            "phrase": "ヒートテックと くつ下も あらえますか？",
            "meaning": "Can you also wash HEATTECH and socks?"
          }
        ],
        "details": [
          "Smile Hotel Utsunomiya Nishiguchi Ekimae is a short walk from JR West Exit. Official check-in starts at 15:00. Check in when you arrive if convenient, or leave your bags at reception and check in later.",
          "If you still need laundry after Washington Hotel, ask reception about its paid clothes cleaning service. Confirm the price, which items they accept, and when you can drop off and collect your clothes.",
          "If staff confirms the timing, leave the bag tonight or hand it over before 07:10 on Dec 24 or 25. Arrange pickup within your Smile Hotel stay and check that you have clean layers for your next outing."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85+%E8%A5%BF%E5%8F%A3%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&destination=%E3%82%B9%E3%83%9E%E3%82%A4%E3%83%AB%E3%83%9B%E3%83%86%E3%83%AB%E5%AE%87%E9%83%BD%E5%AE%AE%E8%A5%BF%E5%8F%A3%E9%A7%85%E5%89%8D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&travelmode=walking"
          },
          {
            "label": "Smile Hotel check-in and access",
            "url": "https://smile-hotels.com/hotels/utsunomiyanishiguchiekimae/"
          }
        ]
      },
      {
        "time": "After arrival",
        "title": "Buy the Wakayama Farm pass",
        "mode": "Tickets",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Ask for a Wakayama Farm bus and entry pass dated Dec 26",
            "phrase": "わかやまのうじょうの バスと 入場けんの セットは、12月26日の分を 今日 買えますか？\n大人 一人分です。",
            "meaning": "Could I buy one Wakayama Farm bus and admission pass today for Dec 26?"
          }
        ],
        "details": [
          "At JR Utsunomiya West Exit, ask for the ¥1,720 Wakayama Farm bus and entry pass for Dec 26. The tourist office lists 08:30–20:00 with a possible 13:00–14:00 closure. If it cannot issue the pass in advance, pay the bus and farm separately on Dec 26."
        ],
        "links": [
          {
            "label": "Wakayama Farm pass sales",
            "url": "https://www.kantobus.co.jp/topics/topics.php?id=1318"
          },
          {
            "label": "West Exit tourist office",
            "url": "https://www.utsunomiya-cvb.org/spot/detail_30111.html"
          }
        ]
      },
      {
        "time": "≈16:10",
        "title": "Gyoza Statue at JR West Exit",
        "mode": "Visit",
        "status": "Optional",
        "details": [
          "See the statue on the JR West Exit pedestrian deck while you are already at the station."
        ],
        "links": [
          {
            "label": "Gyoza Statue · Google Maps",
            "url": "https://www.google.com/maps/search/?api=1&query=36.559207%2C139.897619"
          },
          {
            "label": "Gyoza Statue visitor information",
            "url": "https://www.utsunomiya-cvb.org/spot/detail_10016.html"
          }
        ]
      },
      {
        "time": "≈16:20–16:30",
        "title": "Tochigi Grand Marché and station souvenirs",
        "mode": "Shopping",
        "status": "Optional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Ask for a Tochigi souvenir recommendation",
            "phrase": "とちぎの おみやげで、おすすめは どれですか？",
            "meaning": "Which Tochigi souvenir do you recommend?"
          }
        ],
        "details": [
          "Browse Tochigi specialties and souvenirs in PASEO 2F, inside the JR station, if you feel like it."
        ],
        "links": [
          {
            "label": "Tochigi Grand Marché",
            "url": "https://www.utsunomiya-cvb.org/spot/detail_10029.html"
          },
          {
            "label": "PASEO shops and floors",
            "url": "https://www.utsunomiya-sk.com/paseo/shop/"
          }
        ]
      },
      {
        "time": "≈16:30–16:45",
        "title": "Tully’s coffee and station restroom",
        "mode": "Café",
        "status": "Optional",
        "orders": [
          {
            "label": "Tully’s · today's hot coffee, Short",
            "phrase": "本日の コーヒーを、ホットの ショートサイズで 一つ おねがいします。",
            "meaning": "A Short hot coffee of the day, please."
          },
          {
            "label": "Ask for a drink recommendation",
            "phrase": "おすすめの 飲み物を 教えてください。",
            "meaning": "What drink do you recommend?"
          }
        ],
        "details": [
          "If you want a seated break, have a drink at Tully’s on PASEO 2F and use the station restroom. Skip it if you would rather rest at the hotel."
        ],
        "links": [
          {
            "label": "Tully’s PASEO",
            "url": "https://www.utsunomiya-sk.com/paseo/shop/detail/435"
          },
          {
            "label": "Floors",
            "url": "https://www.utsunomiya-sk.com/paseo/floor/?f=2"
          }
        ],
        "progressTime": "If time allows"
      },
      {
        "time": "≈16:55–17:00",
        "title": "JR Utsunomiya West Exit → Miya Bridge",
        "mode": "Walk (3–6 min)",
        "status": "Optional",
        "details": [
          "Miya Bridge is about 3 min from JR West Exit. Take the short walk only if you want to see the Tagawa lights before dinner."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Utsunomiya+Station+West+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E5%AE%AE%E3%81%AE%E6%A9%8B%2C+%E7%94%B0%E5%B7%9D%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Smile Hotel to Miya Bridge · Google Maps",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%82%B9%E3%83%9E%E3%82%A4%E3%83%AB%E3%83%9B%E3%83%86%E3%83%AB%E5%AE%87%E9%83%BD%E5%AE%AE%E8%A5%BF%E5%8F%A3%E9%A7%85%E5%89%8D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&destination=%E5%AE%AE%E3%81%AE%E6%A9%8B+%E7%94%B0%E5%B7%9D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "17:00–17:20",
        "title": "Miya Bridge Christmas lights",
        "mode": "Visit",
        "status": "Optional",
        "details": [
          "See the free Tagawa display from Miya Bridge’s north sidewalk before dinner if you feel like a short walk. The display runs Dec 4–25, 17:00–21:00. Dec 25 remains the final-night option, so you can skip this visit if you prefer."
        ],
        "links": [
          {
            "label": "Tagawa lights dates and access",
            "url": "https://www.utsunomiya-cvb.org/event/detail_30205.html"
          },
          {
            "label": "Bridge to JR West Exit · Google Maps",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Miya+Bridge%2C+Utsunomiya&destination=JR+Utsunomiya+Station+West+Exit%2C+Tochigi&travelmode=walking"
          }
        ],
        "progressTime": "20:15–21:00"
      },
      {
        "time": "≈17:20–17:30",
        "title": "West Exit → Aogen PASEO",
        "mode": "Walk (3–5 min)",
        "status": "Planned",
        "details": [
          "From Tully’s or Grand Marché, stay inside PASEO and go down one floor to Aogen on 1F. From Miya Bridge, return via JR West Exit."
        ],
        "links": [
          {
            "label": "Bridge to JR West Exit · Google Maps",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Miya+Bridge%2C+Utsunomiya&destination=JR+Utsunomiya+Station+West+Exit%2C+Tochigi&travelmode=walking"
          },
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85+%E8%A5%BF%E5%8F%A3%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&destination=%E9%9D%92%E6%BA%90+%E3%83%91%E3%82%BB%E3%82%AA%E5%BA%97%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%E3%83%93%E3%83%AB+%E3%83%91%E3%82%BB%E3%82%AA%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&travelmode=walking"
          },
          {
            "label": "Gyoza",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Utsunomiya+Station+West+Exit&destination=%E9%A4%83%E5%A4%A9%E5%A0%82+%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%E8%A5%BF%E5%8F%A3%E5%BA%97+%E3%82%A2%E3%83%88%E3%83%A9%E3%82%B9%E3%82%BF%E3%83%AF%E3%83%BC&travelmode=walking"
          }
        ]
      },
      {
        "time": "17:45",
        "title": "Scallion-miso gyoza at Aogen PASEO",
        "mode": "Dinner",
        "status": "Planned",
        "orders": [
          {
            "label": "Aogen · scallion-miso gyoza with rice and miso soup",
            "phrase": "ねぎみそぎょうざと、ご飯と みそしるを おねがいします。",
            "meaning": "Scallion-miso gyoza, rice and miso soup, please."
          },
          {
            "label": "Ask about the wait for one",
            "phrase": "一人ですが、待ち時間は どのくらいですか？",
            "meaning": "I'm dining alone. How long is the wait?"
          },
          {
            "label": "Gyōtendō backup · round pan-fried gyoza",
            "phrase": "まるい やきぎょうざを おねがいします。",
            "meaning": "Round pan-fried gyoza, please."
          }
        ],
        "details": [
          "Aogen PASEO, 1F. Scallion-miso gyoza with rice and miso soup, ¥800–¥1,500. If the wait exceeds 20 min, walk to Gyōtendō, Atlas Tower 1F, for round pan-fried gyoza."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85+%E8%A5%BF%E5%8F%A3%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&destination=%E9%9D%92%E6%BA%90+%E3%83%91%E3%82%BB%E3%82%AA%E5%BA%97%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%E3%83%93%E3%83%AB+%E3%83%91%E3%82%BB%E3%82%AA%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&travelmode=walking"
          },
          {
            "label": "Aogen PASEO",
            "url": "https://tabelog.com/en/tochigi/A0901/A090101/9010290/"
          },
          {
            "label": "Gyōtendō",
            "url": "https://tabelog.com/en/tochigi/A0901/A090101/9024468/"
          }
        ]
      },
      {
        "time": "≈18:40–18:47",
        "title": "Aogen PASEO → Smile Hotel",
        "mode": "Walk (3–8 min)",
        "status": "Planned",
        "details": [
          "Walk back to Smile Hotel Nishiguchi Ekimae after dinner. If you left bags earlier, check in now and ask about staff laundry if you still need it."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%9D%92%E6%BA%90+%E3%83%91%E3%82%BB%E3%82%AA%E5%BA%97%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%E3%83%93%E3%83%AB+%E3%83%91%E3%82%BB%E3%82%AA%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&destination=%E3%82%B9%E3%83%9E%E3%82%A4%E3%83%AB%E3%83%9B%E3%83%86%E3%83%AB%E5%AE%87%E9%83%BD%E5%AE%AE%E8%A5%BF%E5%8F%A3%E9%A7%85%E5%89%8D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "After dinner",
        "progressTime": "21:10–22:40",
        "title": "Laundry and shower",
        "mode": "Laundry / Shower",
        "status": "Conditional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Ask for the second-floor laundry",
            "phrase": "二かいの コインランドリーは どこですか？",
            "meaning": "Where is the second-floor coin laundry?"
          }
        ],
        "details": [
          "Use the washers only if you still need laundry after Washington Hotel and Smile reception cannot take your items or return them in time. Otherwise, shower and rest.",
          "The coin laundry is open 24 hours on 2F by the elevators. Wash socks, underwear and base layers for ¥300 including detergent. Dry at ¥100 per 30 min. Allow 90 min and ¥400–¥500 total.",
          "If you use the dryer, shower during the cycle and collect everything before bed."
        ],
        "links": [
          {
            "label": "Hotel laundry",
            "url": "https://www.jalan.net/yad346554/qa/0005679292.html"
          },
          {
            "label": "Smile Hotel paid clothes cleaning",
            "url": "https://smile-hotels.com/hotels/utsunomiyanishiguchiekimae/"
          },
          {
            "label": "Check-in and paid laundry questions",
            "url": "#dec-23-stop-18"
          }
        ]
      },
      {
        "time": "After 10:00 checkout · 11:58 train",
        "title": "Lake Inawashiro via Nagahama",
        "mode": "Transfer",
        "status": "Conditional",
        "afterStop": 4.5,
        "details": [
          "Decide at Takinoyu check-in on Dec 22. If reception confirms the fare, the pickup just after 10:00 and clear winter access to Nagahama, ask the same taxi to wait during a short lakeside stop and then take you and your luggage to JR Inawashiro Station. Enjoy the ryokan until your checkout.",
          "Aim to reach JR Inawashiro by 11:40. Buy the ticket from Inawashiro and take the 11:58 Rapid 3236M to Kōriyama at 12:36. This is the same train you would have boarded at Aizu-Wakamatsu. Keep the 12:50 onward connection.",
          "If a taxi or winter access is uncertain, follow the 10:35 bus and 11:30 train as planned. If you miss the 11:58 after committing to the detour, check the later JR connections at Inawashiro."
        ],
        "links": [
          { "label": "Taxi via Nagahama · Google Maps", "url": "https://www.google.com/maps/dir/?api=1&origin=Shousuke+no+Yado+Takinoyu%2C+Aizuwakamatsu&destination=Inawashiro+Station%2C+Fukushima&waypoints=Lake+Inawashiro+Nagahama%2C+Fukushima&travelmode=driving" },
          { "label": "Lake Inawashiro access", "url": "https://www.bandaisan.or.jp/access-2/" },
          { "label": "11:58 JR train timetable", "url": "https://timetables.jreast.co.jp/en/2612/train/025/025911.html" },
          { "label": "Default 10:35 bus", "url": "#dec-23-stop-6" },
          { "label": "Resume at Kōriyama", "url": "#dec-23-stop-11" }
        ],
        "orders": [
          {
            "label": "Ask Takinoyu to arrange the lake taxi",
            "phrase": "明日の 朝10時すぎに タクシーを おねがいできますか？ いなわしろこの ながはまに 少し よってから、11時40分までに いなわしろ駅に つきたいです。いくらですか？",
            "meaning": "Could you arrange a taxi for shortly after 10 tomorrow morning? I’d like to stop briefly at Nagahama on Lake Inawashiro and reach Inawashiro Station by 11:40. How much would it cost?"
          }
        ],
        "orderAction": "Ask in Japanese"
      }
    ],
    "notes": [
      {
        "title": "Tickets for Dec 23 and Dec 26",
        "items": [
          "Buy a ¥3,520 JR through-ticket to Utsunomiya via Kōriyama for the all-local route. On Dec 22, buy it if there is time before the Takinoyu bus, or buy it at JR Aizu-Wakamatsu on Dec 23.",
          "Ask the JR Utsunomiya West Exit tourist office to issue the separate ¥1,720 Wakayama Farm bus and entry pass for Dec 26. If advance purchase is unavailable, pay for the bus and farm separately on Dec 26."
        ],
        "links": [
          {
            "label": "JR station",
            "url": "https://www.jreast.co.jp/estation/station/info.aspx?StationCd=18"
          },
          {
            "label": "Pass details",
            "url": "https://www.kantobus.co.jp/topics/topics.php?id=1390"
          },
          {
            "label": "Wakayama Farm pass sales",
            "url": "https://www.kantobus.co.jp/topics/topics.php?id=1318"
          },
          {
            "label": "Tourist office hours",
            "url": "https://www.utsunomiya-cvb.org/spot/detail_30111.html"
          }
        ]
      },
      {
        "title": "Takinoyu morning and your checkout",
        "items": [
          "The inn publishes morning shared bath hours of 05:30–09:30 and breakfast service from 07:30–09:30. The usual breakfast room is Ohara-tei (2F). Confirm your breakfast sitting and whether it is included when checking in.",
          "Standard checkout is 10:00, but your plan can differ. Keep the room until your confirmed deadline. The 10:35 green bus arrives at Aizu-Wakamatsu at 10:55.",
          "The free 11:30 station shuttle requires advance reservation by 19:00 the day before the stay. Confirm availability, arrival time and where you can wait after checkout. If taking the shuttle or a later public bus, recheck the later all-local train connections."
        ],
        "links": [
          {
            "label": "Takinoyu hours and checkout",
            "url": "https://shousuke.com/faq/"
          },
          {
            "label": "Breakfast details",
            "url": "https://shousuke.com/dining/"
          },
          {
            "label": "Shuttle and public transport",
            "url": "https://shousuke.com/access/"
          },
          {
            "label": "Haikara-san timetable",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_haikarasan.pdf"
          },
          {
            "label": "12:20 JR local",
            "url": "https://timetables.jreast.co.jp/2612/train/000/001781.html"
          }
        ]
      },
      {
        "title": "Takinoyu bus departures and Akabe stops",
        "items": [
          "Main public transfer after checkout: 10:35 green Haikara-san 383 from Takinoyu-mae, arriving at Aizu-Wakamatsu at 10:55. Other listed buses are alternatives if your checkout timing allows.",
          "Depart 07:46 · Arrive 08:10 · Bus Red 387",
          "Depart 09:01 · Arrive 09:25 · Bus Red 387",
          "Depart 09:35 · Arrive 09:55 · Bus Green 383",
          "Depart 10:02 · Arrive 10:40 · Bus Red 386",
          "Depart 10:35 · Arrive 10:55 · Bus Green 383",
          "Depart 15:02 · Arrive 15:40 · Bus Red 386",
          "Depart 15:35 · Arrive 15:55 · Bus Green 383",
          "Depart 16:02 · Arrive 16:40 · Bus Red 386",
          "Depart 16:35 · Arrive 16:55 · Bus Green 383",
          "Depart 17:35 · Arrive 17:55 · Bus Green 383",
          "Depart 18:27 · Arrive 18:45 · Bus Green 384",
          "Free hotel shuttle at 11:30. Reserve by Dec 21 at 19:00 and confirm arrival time with the hotel.",
          "Stops on your planned rides Red timetable Green timetable English route map Hotel shuttle",
          "07:46 — Takinoyu-mae",
          "07:47 — Innai",
          "07:48 — Aizu Bukeyashiki-mae",
          "07:49 — Yarogamae",
          "07:50 — Keizan Iriguchi",
          "07:51 — Oyakuen Iriguchi",
          "07:52 — Oyakuen Nishiguchi",
          "07:53 — Hanaharumachi",
          "07:54 — Odagaki Yubinkyoku-mae",
          "07:56 — Tsurugajo Iriguchi",
          "07:57 — Godo Chosha-mae",
          "07:58 — Sannocho",
          "08:00 — Shinmei-dori",
          "08:01 — Aizu-Wakamatsu Yubinkyoku-mae",
          "08:02 — Omachi Itchome",
          "08:03 — Omachi Chuo Koen",
          "08:04 — Omachi Nichome",
          "08:10 — Aizu-Wakamatsu Station",
          "All departures Official all-stop timetable"
        ],
        "links": [
          {
            "label": "Red timetable",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_akabe.pdf?t=2"
          },
          {
            "label": "Green timetable",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_haikarasan.pdf?t=2"
          },
          {
            "label": "English route map",
            "url": "https://www.aizubus.com/rosen/pdf/machinaka-shuyu-bus_map_en.pdf?20261130_20_32_43="
          },
          {
            "label": "Hotel shuttle",
            "url": "https://shousuke.com/access/"
          }
        ]
      },
      {
        "title": "JR connections from Kōriyama",
        "items": [
          "After the 11:30 Rapid reaches Kōriyama at 12:36, take 12:50 Kōriyama platform 4 → 13:30 Shin-Shirakawa platform 7.",
          "From Shin-Shirakawa platform 6, take 13:55 → 14:18 Kuroiso platform 4.",
          "Allow ample time to change in Kuroiso and take 14:45 from platform 1 → 15:38 Utsunomiya platform 8."
        ],
        "links": [
          {
            "label": "12:50 JR to Shin-Shirakawa",
            "url": "https://timetables.jreast.co.jp/en/2612/train/050/050931.html"
          },
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Koriyama%20Station%2C%20Koriyama%2C%20Fukushima%2C%20Japan&destination=Shin-Shirakawa%20Station%2C%20Nishigo%2C%20Fukushima%2C%20Japan&travelmode=transit"
          },
          {
            "label": "13:55 JR to Kuroiso",
            "url": "https://timetables.jreast.co.jp/en/2612/train/060/064991.html"
          },
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Shin-Shirakawa%20Station%2C%20Nishigo%2C%20Fukushima%2C%20Japan&destination=Kuroiso%20Station%2C%20Nasushiobara%2C%20Tochigi%2C%20Japan&travelmode=transit"
          },
          {
            "label": "14:45 JR to Utsunomiya",
            "url": "https://timetables.jreast.co.jp/en/2612/train/040/042041.html"
          },
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kuroiso%20Station%2C%20Nasushiobara%2C%20Tochigi%2C%20Japan&destination=JR%20Utsunomiya%20Station%2C%20Utsunomiya%2C%20Tochigi%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/869.html"
          },
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/638.html"
          }
        ]
      },
      {
        "title": "Station lunch options",
        "items": [
          "Carry a bento from Aizu-Wakamatsu if convenient. After arrival, Matsunoya’s chicken and pickled ginger bento is about ¥1,000–¥1,350. Try a sticky-rice bento at Tagosaku, PASEO 1F, if Matsunoya is sold out."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%82%B9%E3%83%9E%E3%82%A4%E3%83%AB%E3%83%9B%E3%83%86%E3%83%AB%E5%AE%87%E9%83%BD%E5%AE%AE%E8%A5%BF%E5%8F%A3%E9%A7%85%E5%89%8D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&destination=%E6%9D%BE%E5%BB%BC%E5%AE%B6+%E9%A7%85%E5%BC%81%E5%A3%B2%E5%BA%97%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&travelmode=walking"
          },
          {
            "label": "Matsunoya",
            "url": "https://tabelog.com/en/tochigi/A0901/A090101/9005408/"
          },
          {
            "label": "Tagosaku",
            "url": "https://tabelog.com/en/tochigi/A0901/A090101/9017320/"
          }
        ]
      },
      {
        "title": "Dinner and evening plans",
        "items": [
          "17:45 — Aogen PASEO Walk in at the station for Utsunomiya miso gyoza.",
          "Gyōtendō. One minute from JR West Exit. The house condiment for the dumplings is chili and mayonnaise.",
          "Aogen lists last entry at 20:00. Return to the hotel after dinner for a shower and rest.",
          "You can visit Miya Bridge briefly before dinner or save the lights for the final night on Dec 25."
        ],
        "links": [
          {
            "label": "Tagawa lights",
            "url": "https://www.utsunomiya-cvb.org/event/detail_30205.html"
          }
        ]
      },
      {
        "title": "Hotel laundry and coin laundry backup",
        "items": [
          "If you still need laundry after Washington Hotel, ask Smile Hotel reception about paid clothes cleaning at check-in. The hotel lists the service. Confirm the handover time, pickup time, accepted items and price with reception.",
          "For a confirmed Dec 24 or 25 service, drop the bag the evening before if accepted, or before leaving at 07:10. Collect it on an agreed evening before the Dec 27 departure.",
          "At reception. 「コインランドリーはどこですか？」 (Where is the coin laundry?)",
          "If staff laundry doesn’t fit, allow ¥400–¥500 and about 90 min for the 2F coin laundry. The washer costs ¥300 with detergent and the dryer is ¥100 per 30 min."
        ],
        "links": [
          {
            "label": "Smile Hotel facilities and paid clothes cleaning",
            "url": "https://smile-hotels.com/hotels/utsunomiyanishiguchiekimae/"
          }
        ]
      },
      {
        "title": "Ōya route reference for another day",
        "items": [
          "For a separate visit, use route 45 from JR Utsunomiya West Exit bay 6 to Shiryōkan Iriguchi and walk 10–15 min to the underground quarry. The original afternoon reference buses were 14:20–14:50 and 14:55–15:25.",
          "The museum lists winter last entry at 16:00 and closing at 16:30. The exhibit room is closed for repairs. For a return via Ōya Kannon-mae, use the original walking and transit links below.",
          "The archived underground quarry photo is by 掬茶 under CC BY-SA 4.0."
        ],
        "links": [
          {
            "label": "Ōya quarry photo source",
            "url": "https://commons.wikimedia.org/wiki/File:Inside_of_the_Oya_History_Museum_20251012c.jpg"
          },
          {
            "label": "CC BY-SA 4.0 license",
            "url": "https://creativecommons.org/licenses/by-sa/4.0/"
          },
          {
            "label": "Bays",
            "url": "https://kantobus.co.jp/route/pdf/jrutsunomiya.pdf"
          },
          {
            "label": "Station → Shiryōkan Iriguchi · Google Maps",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%E8%A5%BF%E5%8F%A3%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&destination=%E8%B3%87%E6%96%99%E9%A4%A8%E5%85%A5%E5%8F%A3%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E5%A4%A7%E8%B0%B7%E7%94%BA%2C%20%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Ōya weekday departures",
            "url": "https://www.navitime.co.jp/bus/diagram/timelist?arrival=00270935&date=2026-12-09&departure=00062614&hour=04&line=00051953"
          },
          {
            "label": "Bus stop → underground quarry · Google Maps",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E8%B3%87%E6%96%99%E9%A4%A8%E5%85%A5%E5%8F%A3+%E3%83%90%E3%82%B9%E5%81%9C%2C+%E5%A4%A7%E8%B0%B7%E7%94%BA%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&destination=%E5%A4%A7%E8%B0%B7%E8%B3%87%E6%96%99%E9%A4%A8%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&travelmode=walking"
          },
          {
            "label": "Quarry notice",
            "url": "https://www.oya909.co.jp/release/2026/10/20/2225/"
          },
          {
            "label": "Winter hours",
            "url": "https://www.oya909.co.jp/"
          },
          {
            "label": "Quarry → Ōya Kannon · Google Maps",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%A4%A7%E8%B0%B7%E8%B3%87%E6%96%99%E9%A4%A8%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&destination=%E5%A4%A7%E8%B0%B7%E5%AF%BA+%E5%A4%A7%E8%B0%B7%E8%A6%B3%E9%9F%B3%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&travelmode=walking"
          },
          {
            "label": "Heiwa",
            "url": "https://www.visit-tochigi.com/plan-your-trip/things-to-do/1883/"
          },
          {
            "label": "Ōya Kannon → citybound stop · Google Maps",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%A4%A7%E8%B0%B7%E5%AF%BA+%E5%A4%A7%E8%B0%B7%E8%A6%B3%E9%9F%B3%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&destination=%E5%A4%A7%E8%B0%B7%E8%A6%B3%E9%9F%B3%E5%89%8D+%E3%83%90%E3%82%B9%E5%81%9C%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&travelmode=walking"
          },
          {
            "label": "Citybound bus → Utsunomiya · Google Maps",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%A4%A7%E8%B0%B7%E8%A6%B3%E9%9F%B3%E5%89%8D%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E5%A4%A7%E8%B0%B7%E7%94%BA%2C%20%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&destination=%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%E8%A5%BF%E5%8F%A3%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&travelmode=transit"
          }
        ]
      }
    ]
  },
  {
    "day": 24,
    "title": "Nikkō shrines and Christmas steam train",
    "glance": {
      "route": [
        {
          "time": "07:38–08:20",
          "title": "Utsunomiya → JR Nikkō",
          "detail": "JR Nikkō Line from platform 5 to platform 1. Take the 08:42 shrine bus from bay 1A."
        },
        {
          "time": "13:03–14:06",
          "title": "Tobu-Nikkō → Kinugawa-Onsen",
          "detail": "Booked SL Taiju Futara 72. Stay aboard at Shimo-Imaichi from 13:20 to 13:30."
        },
        {
          "time": "15:06 · 16:26",
          "title": "Return via Shimo-Imaichi",
          "detail": "Take the 15:06 Tobu local. Walk 15–20 min from Tobu Shimo-Imaichi to the separate JR Imaichi station. The 16:26 JR train reaches Utsunomiya at 17:02."
        }
      ],
      "timed": [
        {
          "time": "11:20",
          "title": "Yuba ramen at Asaya",
          "status": "Walk-in",
          "stop": 15
        },
        {
          "time": "By 12:50",
          "title": "Tobu-Nikkō steam platform",
          "detail": "Have your reservation ready.",
          "stop": 18
        },
        {
          "time": "13:03–14:06",
          "title": "SL Taiju Futara 72",
          "detail": "Stay aboard at Shimo-Imaichi, 13:20–13:30.",
          "status": "Booked",
          "stop": 19
        },
        {
          "time": "14:15–14:45",
          "title": "Hachiya Café and restroom",
          "stop": 21
        },
        {
          "time": "15:35–15:45",
          "title": "Christmas photo display",
          "detail": "Inside Shimo-Imaichi's ticket gates, 2F.",
          "status": "Optional",
          "stop": 25
        },
        {
          "time": "19:30",
          "title": "Kamagawa lights walk",
          "stop": 31,
          "related": [
            {
              "stop": 33,
              "label": "Orion-dōri to Banba Square"
            }
          ]
        }
      ],
      "reservations": [
        {
          "status": "Booked",
          "title": "SL Taiju Futara 72",
          "detail": "¥1,150 reserved seat + ¥330 paper base fare = ¥1,480.",
          "stop": 19,
          "related": [
            {
              "stop": 18,
              "label": "Reach the steam platform"
            }
          ]
        },
        {
          "status": "Planned",
          "title": "Tōshōgū admission",
          "detail": "Pay ¥1,600 cash at the shrine gate or redeem the advance voucher at group counter ⑦.",
          "stop": 10
        }
      ],
      "stops": [
        {
          "title": "Nikkō Tōshōgū",
          "detail": "Prioritize the shrine if queues build.",
          "stop": 10
        },
        {
          "title": "Shinkyō and Asaya Rest House",
          "detail": "Bridge visit followed by yuba ramen.",
          "stop": 14,
          "related": [
            {
              "stop": 15,
              "label": "Yuba ramen at Asaya"
            }
          ]
        },
        {
          "title": "Hachiya Café",
          "detail": "Coffee and baumkuchen in Kinugawa-Onsen.",
          "stop": 21
        },
        {
          "title": "Kamagawa, Orion-dōri and Banba Square",
          "detail": "Follow the illuminated evening route.",
          "stop": 31,
          "related": [
            {
              "stop": 33,
              "label": "Orion-dōri to Banba Square"
            }
          ]
        }
      ]
    },
    "timeline": [
      {
        "time": "06:25 wake · 06:50 breakfast",
        "title": "Breakfast and morning wash-up",
        "mode": "Breakfast",
        "status": "Planned",
        "details": [
          "Use the hotel restroom and wash up 06:30–06:45. At the lobby 7-Eleven, have a butter roll and coffee. If needed, get a pastry and coffee at NewDays Utsunomiya Chūō, JR 2F outside the gates. Leave by 07:10 for P5 by 07:25.",
          "If reception agreed to take your laundry this morning, hand over your prepared bag before 07:10. If handover would delay you, leave for the train and arrange Dec 25 instead."
        ],
        "links": [
          {
            "label": "NewDays Utsunomiya Chūō",
            "url": "https://shop.jr-cross.co.jp/eki/spot/detail?code=1082521"
          }
        ]
      },
      {
        "time": "≈07:10–07:20",
        "title": "Smile Hotel → JR Utsunomiya West Exit",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Smile Hotel → JR Utsunomiya West Exit."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Smile+Hotel+Utsunomiya+Nishiguchi+Ekimae%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=JR+Utsunomiya+Station+West+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈07:20–07:25",
        "title": "JR West Exit → Utsunomiya platform 5",
        "mode": "Walk (3–5 min)",
        "status": "Planned",
        "details": [
          "JR West Exit → Utsunomiya P5 Follow the JR Nikkō Line signs."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/248.html"
          }
        ]
      },
      {
        "time": "07:38–08:20",
        "title": "Utsunomiya → JR Nikkō",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Utsunomiya P5 → JR Nikkō P1 on the JR Nikkō Line. JR Nikko Line"
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR%20Utsunomiya%20Station%2C%20Utsunomiya%2C%20Tochigi%2C%20Japan&destination=JR%20Nikko%20Station%2C%20Nikko%2C%20Tochigi%2C%20Japan&travelmode=transit"
          },
          {
            "label": "JR Nikko Line",
            "url": "https://timetables.jreast.co.jp/en/2612/train/110/113871.html"
          }
        ]
      },
      {
        "time": "≈08:20–08:25",
        "title": "JR Nikkō platform 1 → bus bay 1A",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "JR Nikkō P1 → forecourt, stop 1, bay 1A. Look for bus YK."
        ],
        "links": [
          {
            "label": "Bays",
            "url": "https://www.tobu-bus.com/pc/area/pdf/nikko_bus_stop2025.pdf"
          }
        ]
      },
      {
        "time": "08:42–08:51",
        "title": "JR Nikkō → Nishisandō Iriguchi",
        "mode": "Bus",
        "status": "Planned",
        "details": [
          "JR Nikkō, bay 1A → Nishisandō Iriguchi, stop 9. Take Tobu YK toward Yumoto Onsen. The 22-minute connection includes the walk."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR%E6%97%A5%E5%85%89%E9%A7%85%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E6%97%A5%E5%85%89%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&destination=%E8%A5%BF%E5%8F%82%E9%81%93%E5%85%A5%E5%8F%A3%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E6%97%A5%E5%85%89%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈08:51–09:05",
        "title": "Nishisandō Iriguchi → Taiyū-in",
        "mode": "Walk (10–15 min)",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Ask about combined Taiyū-in and Sanbutsudō admission",
            "phrase": "たいゆういんと さんぶつどうの セットけんは ありますか？",
            "meaning": "Is there a combined admission ticket for Taiyū-in and Sanbutsudō?"
          },
          {
            "label": "Taiyū-in adult admission",
            "phrase": "たいゆういんだけの はいかんけんを、大人 1まい おねがいします。",
            "meaning": "One adult admission ticket for Taiyū-in only, please."
          }
        ],
        "details": [
          "Nishisandō Iriguchi → Taiyū-in entrance. Follow the approach uphill. If queues build, prioritize Tōshōgū. Bishamonten exhibit"
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E8%A5%BF%E5%8F%82%E9%81%93%E5%85%A5%E5%8F%A3+%E3%83%90%E3%82%B9%E5%81%9C%2C+Nikko%2C+Tochigi%2C+Japan&destination=%E6%97%A5%E5%85%89%E5%B1%B1%E8%BC%AA%E7%8E%8B%E5%AF%BA+%E5%A4%A7%E7%8C%B7%E9%99%A2+%E4%BB%81%E7%8E%8B%E9%96%80%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Bishamonten exhibit",
            "url": "https://www.nikko-kankou.org/event/1727"
          }
        ]
      },
      {
        "time": "≈09:25–09:30",
        "title": "Taiyū-in → Futarasan Shrine",
        "mode": "Walk (3–5 min)",
        "status": "Planned",
        "details": [
          "Taiyū-in entrance → Futarasan Shrine Return to the shrine approach."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E6%97%A5%E5%85%89%E5%B1%B1%E8%BC%AA%E7%8E%8B%E5%AF%BA+%E5%A4%A7%E7%8C%B7%E9%99%A2+%E4%BB%81%E7%8E%8B%E9%96%80%2C+Nikko%2C+Tochigi%2C+Japan&destination=%E6%97%A5%E5%85%89%E4%BA%8C%E8%8D%92%E5%B1%B1%E7%A5%9E%E7%A4%BE+%E6%9C%AC%E7%A4%BE%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈09:40–09:48",
        "title": "Futarasan Shrine → Tōshōgū",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Futarasan Shrine → Tōshōgū entrance Follow the lantern-lined path. Prioritize Tōshōgū."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E6%97%A5%E5%85%89%E4%BA%8C%E8%8D%92%E5%B1%B1%E7%A5%9E%E7%A4%BE+%E6%9C%AC%E7%A4%BE%2C+Nikko%2C+Tochigi%2C+Japan&destination=%E6%97%A5%E5%85%89%E6%9D%B1%E7%85%A7%E5%AE%AE+%E8%A1%A8%E9%96%80%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈09:48",
        "title": "Nikkō Tōshōgū Shrine",
        "mode": "Visit",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Tōshōgū adult admission at the shrine",
            "phrase": "はいかんけんを 大人 1まい おねがいします。",
            "meaning": "One adult shrine admission ticket, please."
          },
          {
            "label": "Exchange an advance voucher",
            "phrase": "この ひきかえけんを はいかんけんに かえて いただけますか？",
            "meaning": "Could you exchange this voucher for a shrine admission ticket?"
          }
        ],
        "details": [
          "Cash admission ¥1,600 from 09:00. If using a KKday voucher, redeem it at the shrine’s group counter ⑦.",
          "Still at Tōshōgū at 10:30? Skip Sanbutsudō and start downhill by 10:45 for Shinkyō Bridge."
        ],
        "links": [
          {
            "label": "Shrine hours and fees",
            "url": "https://toshogu.jp/pages/25/"
          },
          {
            "label": "KKday shrine ticket",
            "url": "https://www.kkday.com/en/product/151083-nikko-toshogu-admission-ticket-reservation-historic-site-tochigi-prefecture?pkg_oid=414502"
          },
          {
            "label": "Shrine access",
            "url": "https://www.visitnikko.jp/en/spots/nikko-toshogu-shrine/"
          }
        ]
      },
      {
        "time": "≈10:27–10:35",
        "title": "Tōshōgū → Rinnōji Sanbutsudō",
        "mode": "Walk (5–10 min)",
        "status": "Optional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Ask for a combined Rinnōji ticket",
            "phrase": "さんぶつどうと たいゆういんの セットけんは ありますか？",
            "meaning": "Is there a combined ticket for Sanbutsudō and Taiyū-in?"
          }
        ],
        "details": [
          "Tōshōgū → Rinnōji Sanbutsudō. Optional 10:35–10:50 visit for the three Buddhas and the first public display of Bishamonten. Hall ¥400, or ¥950 with separate Taiyū-in admission."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E6%97%A5%E5%85%89%E6%9D%B1%E7%85%A7%E5%AE%AE+%E8%A1%A8%E9%96%80%2C+Nikko%2C+Tochigi%2C+Japan&destination=%E6%97%A5%E5%85%89%E5%B1%B1%E8%BC%AA%E7%8E%8B%E5%AF%BA+%E4%B8%89%E4%BB%8F%E5%A0%82%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈10:45–11:05",
        "title": "Direct alternative to Shinkyō Bridge",
        "mode": "Walk (15–20 min)",
        "status": "Conditional",
        "details": [
          "If you skip Sanbutsudō, follow the downhill approach straight from Tōshōgū to Shinkyō Bridge."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E6%97%A5%E5%85%89%E6%9D%B1%E7%85%A7%E5%AE%AE+%E8%A1%A8%E9%96%80%2C+Nikko%2C+Tochigi%2C+Japan&destination=Shinkyo+Bridge%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈10:50–11:05",
        "title": "Rinnōji Sanbutsudō → Shinkyō Bridge",
        "mode": "Walk (10–15 min)",
        "status": "Optional",
        "details": [
          "Rinnōji Sanbutsudō → Shinkyō Bridge Continue downhill along the approach."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E6%97%A5%E5%85%89%E5%B1%B1%E8%BC%AA%E7%8E%8B%E5%AF%BA+%E4%B8%89%E4%BB%8F%E5%A0%82%2C+Nikko%2C+Tochigi%2C+Japan&destination=Shinkyo+Bridge%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Shinkyō",
            "url": "https://www.visitnikko.jp/en/spots/shinkyo-bridge/"
          }
        ]
      },
      {
        "time": "≈11:17–11:20",
        "title": "Shinkyō Bridge → Asaya Rest House",
        "mode": "Walk (1–3 min)",
        "status": "Planned",
        "details": [
          "Shinkyō Bridge → Asaya Rest House."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Shinkyo+Bridge%2C+Nikko%2C+Tochigi%2C+Japan&destination=Asaya+Rest+House%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "11:20",
        "title": "Yuba ramen at Asaya Rest House",
        "mode": "Lunch",
        "status": "Planned",
        "orders": [
          {
            "label": "Asaya · yuba ramen",
            "phrase": "ゆばラーメンを 一つ おねがいします。",
            "meaning": "One yuba ramen, please."
          },
          {
            "label": "Tobu-Nikkō backup · inari sushi or a bento",
            "phrase": "いなりずしや おべんとうは ありますか？",
            "meaning": "Do you have inari sushi or a bento?"
          }
        ],
        "details": [
          "Yuba ramen at Asaya Rest House, ¥1,350. Finish lunch and your restroom stop by 12:05.",
          "Still waiting at 11:35? Use the Shinkyō restroom, then take the 11:49 or 11:59 bus from stop 7. Buy inari sushi or a bento at Tobu-Nikkō."
        ],
        "links": [
          {
            "label": "Asaya menu",
            "url": "https://www.nikko-asaya.jp/dining.html"
          },
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Shinkyo+Bridge%2C+Nikko%2C+Tochigi%2C+Japan&destination=Asaya+Rest+House%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈12:05–12:10",
        "title": "Asaya Rest House → Shinkyō bus stop",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "Asaya Rest House → Shinkyō, stop 7. Wait on the station-bound side."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Asaya+Rest+House%2C+Nikko%2C+Tochigi%2C+Japan&destination=%E7%A5%9E%E6%A9%8B+%E3%83%90%E3%82%B9%E5%81%9C%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "12:29–12:36",
        "title": "Shinkyō → Tobu-Nikkō",
        "mode": "Bus",
        "status": "Planned",
        "details": [
          "From Shinkyō stop 7, take the first bus serving Tobu-Nikkō stop 2. The 12:29 arrives at 12:36.",
          "The 12:39 arrives at 12:46, leaving only 4 minutes before your 12:50 platform target. The walk takes 5–10 minutes."
        ],
        "links": [
          {
            "label": "Tobu winter timetable",
            "url": "https://www.tobu-bus.com/pc/area/pdf/nikko_timetable_winter_en.pdf?20261118="
          },
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E7%A5%9E%E6%A9%8B%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E6%97%A5%E5%85%89%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&destination=%E6%9D%B1%E6%AD%A6%E6%97%A5%E5%85%89%E9%A7%85%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E6%97%A5%E5%85%89%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈12:36–12:46",
        "title": "Tobu-Nikkō bus stop → steam platform",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Paper base fare to Kinugawa-Onsen",
            "phrase": "エスエルの ざせきしていけんは 持っています。\nきぬがわおんせんまでの じょうしゃけんだけ、1まい おねがいします。",
            "meaning": "I already have my steam train seat reservation. Just one base-fare ticket to Kinugawa-Onsen, please."
          }
        ],
        "details": [
          "Tobu-Nikkō, stop 2 → steam platform by 12:50. Pay the base fare or tap IC and have the reservation ready."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.tobu.co.jp/railway/guide/station/insidemap/3215/"
          }
        ]
      },
      {
        "time": "13:03–14:06",
        "title": "SL Taiju Futara 72 · Tobu-Nikkō → Kinugawa-Onsen",
        "mode": "Steam train",
        "status": "Booked",
        "details": [
          "Tobu-Nikkō → Kinugawa-Onsen on booked SL Taiju Futara 72. Stay aboard at Shimo-Imaichi, 13:20–13:30. Look for the Christmas headmark, matching sticker and winter gift. Train timetable · Tobu Christmas train",
          "Reserved seat ¥1,150. Separate paper base fare ¥330 (¥1,480 total). Reach the steam platform at Tobu-Nikkō by 12:50."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tobu-Nikko%20Station%2C%20Nikko%2C%20Tochigi%2C%20Japan&destination=Kinugawa-Onsen%20Station%2C%20Nikko%2C%20Tochigi%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Train timetable",
            "url": "https://www.tobu.co.jp/sl/guide/"
          },
          {
            "label": "Tobu Christmas train",
            "url": "https://www.tobu.co.jp/file.jsp?id=129642"
          }
        ]
      },
      {
        "time": "≈14:06–14:11",
        "title": "Kinugawa-Onsen → Hachiya Café",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "Walk to Hachiya Café. Choose a long coffee break or a shorter one before the 14:30 turntable."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kinugawa-Onsen+Station%2C+Nikko%2C+Tochigi%2C+Japan&destination=%E3%81%AF%E3%81%A1%E3%82%84%E3%82%AB%E3%83%95%E3%82%A7+%E9%AC%BC%E6%80%92%E5%B7%9D%E6%B8%A9%E6%B3%89%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "14:15–14:45",
        "title": "Hachiya Café and station restroom",
        "mode": "Café",
        "status": "Planned",
        "orders": [
          {
            "label": "Hachiya Café · coffee and baumkuchen",
            "phrase": "コーヒーと バウムクーヘンを おねがいします。",
            "meaning": "Coffee and baumkuchen, please."
          }
        ],
        "details": [
          "For the 14:30 locomotive turntable, leave Hachiya Café by 14:27. Otherwise enjoy coffee and baumkuchen until 14:45. Use the station restroom and reach the platform by 14:55."
        ],
        "links": [
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps/search/?api=1&query=Hachiya+Cafe+Kinugawa+Onsen"
          },
          {
            "label": "Turntable time",
            "url": "https://www.tobu.co.jp/sl/guide/"
          }
        ]
      },
      {
        "time": "≈14:27–14:30",
        "title": "Hachiya Café → locomotive turntable",
        "mode": "Walk (1–3 min)",
        "status": "Optional",
        "details": [
          "Optional from Hachiya Café → station-square turntable Step outside to watch the steam locomotive turn."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%81%AF%E3%81%A1%E3%82%84%E3%82%AB%E3%83%95%E3%82%A7+%E9%AC%BC%E6%80%92%E5%B7%9D%E6%B8%A9%E6%B3%89%2C+Nikko%2C+Tochigi%2C+Japan&destination=%E9%AC%BC%E6%80%92%E5%B7%9D%E6%B8%A9%E6%B3%89%E9%A7%85%E5%89%8D%E5%BA%83%E5%A0%B4+%E8%BB%A2%E8%BB%8A%E5%8F%B0%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈14:45–14:52",
        "title": "Café or turntable → Kinugawa-Onsen platform",
        "mode": "Walk (3–7 min)",
        "status": "Planned",
        "details": [
          "Hachiya Café / square → Kinugawa-Onsen platform Return via the station restroom."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%81%AF%E3%81%A1%E3%82%84%E3%82%AB%E3%83%95%E3%82%A7+%E9%AC%BC%E6%80%92%E5%B7%9D%E6%B8%A9%E6%B3%89%2C+Nikko%2C+Tochigi%2C+Japan&destination=Kinugawa-Onsen+Station%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "15:06–15:33",
        "title": "Kinugawa-Onsen → Tobu Shimo-Imaichi",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Kinugawa-Onsen → Tobu Shimo-Imaichi by local train. JR Imaichi is a separate station, 15–20 minutes on foot. Kinugawa → Shimo-Imaichi local"
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kinugawa-Onsen%20Station%2C%20Nikko%2C%20Tochigi%2C%20Japan&destination=Shimo-Imaichi%20Station%2C%20Nikko%2C%20Tochigi%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Walking directions",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Shimo-Imaichi+Station&destination=JR+Imaichi+Station&travelmode=walking"
          },
          {
            "label": "Kinugawa → Shimo-Imaichi local",
            "url": "https://www.navitime.co.jp/diagram/depArrTimeList?arrival=00000924&date=2026-12-24&departure=00001516&hour=15&line=00000801&updown=0"
          }
        ]
      },
      {
        "time": "≈15:33–15:45",
        "title": "Shimo-Imaichi gates and Christmas photo corner",
        "mode": "Walk (2–5 min)",
        "status": "Optional",
        "details": [
          "Shimo-Imaichi platform → Shimo-Imaichi gates via SL Exhibition Hall Optional 2F Christmas display 15:35–15:45."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.tobu.co.jp/railway/guide/station/insidemap/3211/"
          }
        ]
      },
      {
        "time": "≈15:45–16:05",
        "title": "Tobu Shimo-Imaichi → JR Imaichi",
        "mode": "Walk (15–20 min)",
        "status": "Planned",
        "details": [
          "Tobu Shimo-Imaichi → JR Imaichi Exit Tobu and tap in separately at JR."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Shimo-Imaichi+Station%2C+Nikko%2C+Tochigi%2C+Japan&destination=JR+Imaichi+Station%2C+Nikko%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "16:26–17:02",
        "title": "JR Imaichi → Utsunomiya",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "JR Imaichi → Utsunomiya P5 on the JR Nikkō Line. Reach JR Imaichi by 16:05 and check the board. ¥715 IC or ¥720 paper. JR timetable"
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR%20Imaichi%20Station%2C%20Nikko%2C%20Tochigi%2C%20Japan&destination=JR%20Utsunomiya%20Station%2C%20Utsunomiya%2C%20Tochigi%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Imaichi → Utsunomiya",
            "url": "https://timetables.jreast.co.jp/en/2612/train/110/114071.html"
          }
        ]
      },
      {
        "time": "≈17:02–17:07",
        "title": "Utsunomiya platform 5 → JR West Exit",
        "mode": "Walk (3–5 min)",
        "status": "Planned",
        "details": [
          "Utsunomiya P5 → JR Utsunomiya West Exit Follow the West Exit signs."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/248.html"
          }
        ]
      },
      {
        "time": "≈17:20–17:45",
        "title": "JR Utsunomiya West Exit → Zonjiyasu",
        "mode": "Walk (20–25 min)",
        "status": "Optional",
        "details": [
          "JR Utsunomiya West Exit → Zonjiyasu Walk to dinner in Chūō."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Utsunomiya+Station+West+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E3%81%B3%E3%81%B5%E3%81%A6%E3%81%8D%E6%B4%8B%E9%A3%9F+%E5%AD%98%E3%81%98%E3%82%84%E3%81%99%2C+5-9-2+Chuo%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Kirasse",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%81%B3%E3%81%B5%E3%81%A6%E3%81%8D%E6%B4%8B%E9%A3%9F+%E5%AD%98%E3%81%98%E3%82%84%E3%81%99+%E5%AE%87%E9%83%BD%E5%AE%AE&destination=%E6%9D%A5%E3%82%89%E3%81%A3%E3%81%9B+%E6%9C%AC%E5%BA%97+%E5%AE%87%E9%83%BD%E5%AE%AE&travelmode=walking"
          }
        ]
      },
      {
        "time": "17:50",
        "title": "Hamburg steak at Zonjiyasu",
        "mode": "Dinner",
        "status": "Optional",
        "orders": [
          {
            "label": "Zonjiyasu · Tochigi wagyu and Yashio pork hamburg steak",
            "phrase": "とちぎわぎゅうと ヤシオポークの ハンバーグを おねがいします。",
            "meaning": "The Tochigi wagyu and Yashio pork hamburg steak, please."
          },
          {
            "label": "Kirasse Honten backup · gyoza",
            "phrase": "ぎょうざを 一人前 おねがいします。",
            "meaning": "One serving of gyoza, please."
          }
        ],
        "details": [
          "Try the Tochigi wagyu and Yashio pork hamburg steak at Zonjiyasu, ¥2,640. If full, try Kirasse Honten for gyoza on B1 of MEGA Don Quijote. From Kirasse, start the lights walk at Banba Square."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Utsunomiya+Station+West+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E3%81%B3%E3%81%B5%E3%81%A6%E3%81%8D%E6%B4%8B%E9%A3%9F+%E5%AD%98%E3%81%98%E3%82%84%E3%81%99%2C+5-9-2+Chuo%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈19:30–19:40",
        "title": "Zonjiyasu → Kamagawa Promenade",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Zonjiyasu → Kamagawa Promenade. Follow the Utsunomiya Illumination through Orion-dōri to Banba Square (Nov 19–Jan 17). Leave the square around 20:40. City event"
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%81%B3%E3%81%B5%E3%81%A6%E3%81%8D%E6%B4%8B%E9%A3%9F+%E5%AD%98%E3%81%98%E3%82%84%E3%81%99%2C+5-9-2+Chuo%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E9%87%9C%E5%B7%9D%E3%83%97%E3%83%AD%E3%83%A0%E3%83%8A%E3%83%BC%E3%83%89%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Walking directions",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%81%B3%E3%81%B5%E3%81%A6%E3%81%8D%E6%B4%8B%E9%A3%9F+%E5%AD%98%E3%81%98%E3%82%84%E3%81%99%2C+5-9-2+Chuo%2C+Utsunomiya&destination=Banba+Hiroba%2C+Utsunomiya&travelmode=walking&waypoints=Kamagawa+Promenade+Utsunomiya%7COrion-dori+Utsunomiya"
          },
          {
            "label": "City event",
            "url": "https://www.utsunomiya-cvb.org/event/detail_30068.html"
          }
        ]
      },
      {
        "time": "≈19:50–19:58",
        "title": "Kamagawa Promenade → Orion-dōri",
        "mode": "Walk (3–8 min)",
        "status": "Planned",
        "details": [
          "Kamagawa Promenade → Orion-dōri Continue through the illuminated shopping arcade."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%87%9C%E5%B7%9D%E3%83%97%E3%83%AD%E3%83%A0%E3%83%8A%E3%83%BC%E3%83%89%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E3%82%AA%E3%83%AA%E3%82%AA%E3%83%B3%E9%80%9A%E3%82%8A%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈20:10–20:18",
        "title": "Orion-dōri → Banba Square",
        "mode": "Walk (3–8 min)",
        "status": "Planned",
        "details": [
          "Orion-dōri → Banba Square View the lights beneath Futaarayama Shrine."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%82%AA%E3%83%AA%E3%82%AA%E3%83%B3%E9%80%9A%E3%82%8A%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E3%83%90%E3%83%B3%E3%83%90%E3%81%B2%E3%82%8D%E3%81%B0%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈20:40–21:00",
        "title": "Banba Square → Smile Hotel",
        "mode": "Walk (20–25 min)",
        "status": "Planned",
        "details": [
          "Banba Square → Smile Hotel Return toward the JR West Exit."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%83%90%E3%83%B3%E3%83%90%E3%81%B2%E3%82%8D%E3%81%B0%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=Smile+Hotel+Utsunomiya+Nishiguchi+Ekimae%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "21:05–21:35",
        "title": "Hotel shower and layers for Nasu",
        "mode": "Shower",
        "status": "Planned",
        "details": [
          "If you arranged laundry pickup tonight, collect it at reception when you get back. Warm up, shower and set out your layers for Nasu."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%83%90%E3%83%B3%E3%83%90%E3%81%B2%E3%82%8D%E3%81%B0%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=Smile+Hotel+Utsunomiya+Nishiguchi+Ekimae%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      }
    ],
    "notes": [
      {
        "title": "Booked steam-train ticket and base fare",
        "items": [
          "Dec 24, 13:03 · Christmas steam train (BOOKED). SL Taiju Futara 72 leaves Tobu-Nikkō at 13:03 and reaches Kinugawa-Onsen at 14:06. Bring your seat reservation (¥1,150). The base fare is separate (¥330 on paper). Tobu English booking guide Tobu seat fares",
          "13:03 — SL Taiju Futara 72 (BOOKED). Tobu-Nikkō to Kinugawa-Onsen. The ¥1,150 reserved seat and ¥330 paper base fare total ¥1,480. Tobu English booking guide",
          "Your steam-train reservation. Bring your paper ticket or open your digital ticket on the phone used for purchase. Check the car and seat on the booking and be on the platform at Tobu-Nikkō by 12:50. Tobu English booking guide",
          "Dec 24, 13:03–14:06 · Christmas steam train. Look for the seasonal headmark on your booked SL Taiju Futara 72. At Shimo-Imaichi on the return trip, the Christmas photo corner is inside the gates. Leave by 15:45 for the walk to JR Imaichi. Christmas rail program"
        ],
        "links": [
          {
            "label": "Tobu English booking guide",
            "url": "https://www.tobu.co.jp/en/sightseeing/nikko_kinugawa/sl/?version=en"
          },
          {
            "label": "Tobu seat fares",
            "url": "https://www.tobu.co.jp/sl/ticket/"
          },
          {
            "label": "Christmas rail program",
            "url": "https://www.nikko-kankou.org/event/1514"
          }
        ]
      },
      {
        "title": "Tōshōgū and Rinnōji tickets",
        "items": [
          "Morning — Tōshōgū, ¥1,600 cash Pay at the shrine gate from 09:00. Shrine hours and fees",
          "Morning — Rinnōji, up to ¥950 for both Taiyū-in ¥550 and Sanbutsudō ¥400. Ask at the gate about the ¥900 pair. Rinnōji tickets",
          "Tōshōgū admission. Pay ¥1,600 at the shrine or buy the ¥1,600 KKday voucher and redeem it at the shrine’s group counter ⑦. KKday shrine ticket · Shrine access"
        ],
        "links": [
          {
            "label": "Shrine hours and fees",
            "url": "https://toshogu.jp/pages/25/"
          },
          {
            "label": "Rinnōji tickets",
            "url": "https://www.rinnoji.or.jp/information.html"
          },
          {
            "label": "KKday shrine ticket",
            "url": "https://www.kkday.com/en/product/151083-nikko-toshogu-admission-ticket-reservation-historic-site-tochigi-prefecture?pkg_oid=414502"
          },
          {
            "label": "Shrine access",
            "url": "https://www.visitnikko.jp/en/spots/nikko-toshogu-shrine/"
          }
        ]
      },
      {
        "title": "Christmas photo corner and service-change backup",
        "items": [
          "15:35–15:45 — Shimo-Imaichi Christmas display. After the 15:33 arrival, visit the SL Exhibition Hall on 2F inside the station gates for the Christmas photo corner and message tree. Leave by 15:45 for the 15–20 min walk to JR Imaichi. Nikkō Christmas program",
          "If service changes — Ask Tobu staff about alternatives. Show your booking at Tobu-Nikkō and confirm which steam services are operating. The 15:43 departure from Kinugawa-Onsen requires a separate journey to its starting station and a later return to Utsunomiya. Tobu English booking guide Tobu Christmas train"
        ],
        "links": [
          {
            "label": "Nikkō Christmas program",
            "url": "https://www.nikko-kankou.org/event/1514"
          },
          {
            "label": "Tobu English booking guide",
            "url": "https://www.tobu.co.jp/en/sightseeing/nikko_kinugawa/sl/?version=en"
          },
          {
            "label": "Tobu Christmas train",
            "url": "https://www.tobu.co.jp/file.jsp?id=129642"
          }
        ]
      },
      {
        "title": "Lunch and dinner options",
        "items": [
          "11:20 — Asaya Rest House Walk in for Nikkō yuba ramen by Shinkyo.",
          "17:50 optional — Zonjiyasu. Walk in after the JR return or reserve for one.",
          "Evening access. Kirasse is on B1 of MEGA Don Quijote. From there, begin the lights walk at Banba Square. Steakhouse menu"
        ],
        "links": [
          {
            "label": "Steakhouse menu",
            "url": "https://tabelog.com/en/tochigi/A0901/A090101/9000029/dtlmenu/"
          }
        ]
      },
      {
        "title": "Transfers, fares and winter timetables",
        "items": [
          "Transfers. The 22-minute connection at JR Nikkō includes a 2–5 min walk to bay 1A. Allow 15–20 min to walk from Tobu Shimo-Imaichi to JR Imaichi. Be on the steam-train platform by 12:50. Route alternatives",
          "Tickets and timetables Tobu winter buses · JR Nikko bus bay · Rinnoji tickets · KKday Toshogu · Kanmangafuchi · JR Imaichi weekday timetable",
          "Estimated spend ¥9,700–¥11,800. Includes the full steam train, local return trains and dinner. An optional Rinnōji visit is in the upper estimate. Allow extra for your café stop in Kinugawa-Onsen."
        ],
        "links": [
          {
            "label": "Tobu winter buses",
            "url": "https://www.tobu-bus.com/pc/area/pdf/nikko_timetable_winter_en.pdf?20261118="
          },
          {
            "label": "JR Nikko bus bay",
            "url": "https://transfer-cloud.navitime.biz/tobubus/courses?busstop=00311621"
          },
          {
            "label": "Rinnoji tickets",
            "url": "https://www.rinnoji.or.jp/information.html"
          },
          {
            "label": "KKday Toshogu",
            "url": "https://www.kkday.com/en/product/151083-nikko-toshogu-admission-ticket-reservation-historic-site-tochigi-prefecture?pkg_oid=414502"
          },
          {
            "label": "Kanmangafuchi",
            "url": "https://www.visitnikko.jp/en/spots/kanmangafuchi-abyss/"
          },
          {
            "label": "JR Imaichi weekday timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0158/0158020.html"
          }
        ]
      },
      {
        "title": "Nikkō outward buses and earlier bus stops",
        "items": [
          "Main outward ride: 08:42 JR Nikkō, bay 1A → 08:51 Nishisando Iriguchi. The diagram shows the earlier 08:35 bus.",
          "All direct buses from JR Nikko to Nishisando Iriguchi",
          "Depart 06:06 · Arrive 06:15 · Bay / line 1A / Y",
          "Depart 06:27 · Arrive 06:36 · Bay / line 1A / C",
          "Depart 06:52 · Arrive 07:01 · Bay / line 1A / Y",
          "Depart 07:20 · Arrive 07:29 · Bay / line 1C / M",
          "Depart 07:50 · Arrive 07:59 · Bay / line 1C / M",
          "Depart 07:50 · Arrive 07:59 · Bay / line 1A / Y",
          "Depart 08:17 · Arrive 08:26 · Bay / line 1C / M",
          "Depart 08:27 · Arrive 08:36 · Bay / line 1C / M",
          "Depart 08:35 · Arrive 08:44 · Bay / line 1A / C",
          "Depart 08:42 · Arrive 08:51 · Bay / line 1A / YK",
          "Depart 09:32 · Arrive 09:41 · Bay / line 1A / YK",
          "Depart 09:42 · Arrive 09:51 · Bay / line 1A / YK",
          "Depart 10:32 · Arrive 10:41 · Bay / line 1A / C",
          "Depart 10:40 · Arrive 10:49 · Bay / line 1A / YK",
          "Depart 11:07 · Arrive 11:16 · Bay / line 1A / YK",
          "Depart 11:37 · Arrive 11:46 · Bay / line 1A / YK",
          "Depart 12:12 · Arrive 12:21 · Bay / line 1A / YK",
          "Depart 12:32 · Arrive 12:41 · Bay / line 1C / SP",
          "Depart 12:42 · Arrive 12:51 · Bay / line 1A / YK",
          "Depart 13:10 · Arrive 13:19 · Bay / line 1A / YK",
          "Depart 13:32 · Arrive 13:41 · Bay / line 1A / YK",
          "Depart 13:57 · Arrive 14:06 · Bay / line 1C / SP",
          "Depart 14:10 · Arrive 14:19 · Bay / line 1A / YK",
          "Depart 14:25 · Arrive 14:34 · Bay / line 1A / C",
          "Depart 14:30 · Arrive 14:39 · Bay / line 1A / YK",
          "Depart 15:10 · Arrive 15:19 · Bay / line 1A / YK",
          "Depart 15:27 · Arrive 15:36 · Bay / line 1C / SP",
          "Depart 15:30 · Arrive 15:39 · Bay / line 1A / C",
          "Depart 15:37 · Arrive 15:46 · Bay / line 1A / YK",
          "Depart 16:30 · Arrive 16:39 · Bay / line 1A / Y",
          "Depart 17:05 · Arrive 17:14 · Bay / line 1C / SP",
          "Depart 17:22 · Arrive 17:31 · Bay / line 1A / C",
          "Depart 17:30 · Arrive 17:39 · Bay / line 1C / SP",
          "Depart 18:02 · Arrive 18:11 · Bay / line 1A / Y",
          "Depart 18:17 · Arrive 18:26 · Bay / line 1C / M",
          "Depart 19:04 · Arrive 19:13 · Bay / line 1C / SP",
          "Depart 20:18 · Arrive 20:27 · Bay / line 1C / M",
          "Depart 21:19 · Arrive 21:28 · Bay / line 1C / M",
          "08:35 earlier option · every stop",
          "08:35 — JR Nikko (1), bay 1A",
          "08:38 — Tobu-Nikko (2)",
          "08:39 — Ishiyamachi (3)",
          "08:39 — Nikko Gyosei Center-mae (4)",
          "08:40 — Nikko Kyodo Center-mae (5)",
          "08:41 — Hatsuishimachi (6)",
          "08:42 — Shinkyo (7)",
          "08:43 — Yasukawacho (8)",
          "08:44 — Nishisando Iriguchi (9)",
          "All return buses Tobu winter timetable and route map JR Nikko bus bays Winter route map"
        ],
        "links": [
          {
            "label": "Tobu winter timetable and route map",
            "url": "https://www.tobu-bus.com/pc/area/pdf/nikko_timetable_winter_en.pdf?20261118="
          },
          {
            "label": "JR Nikko bus bays",
            "url": "https://transfer-cloud.navitime.biz/tobubus/courses?busstop=00311621"
          },
          {
            "label": "Winter route map",
            "url": "https://www.tobu-bus.com/pc/assets/pdf/nikko_rosen_winter_en.pdf?20261118="
          }
        ]
      },
      {
        "title": "Shinkyō return buses and 12:29 stops",
        "items": [
          "All return buses · Shinkyo → Tobu-Nikko → JR Nikko",
          "Shinkyo 07:05 · Tobu 07:12 · JR 07:14",
          "Shinkyo 07:30 · Tobu 07:37 · JR 07:39",
          "Shinkyo 07:54 · Tobu 08:01 · JR 08:05",
          "Shinkyo 08:34 · Tobu 08:41 · JR 08:45",
          "Shinkyo 08:41 · Tobu 08:48 · JR 08:52",
          "Shinkyo 08:46 · Tobu 08:53 · JR 08:57",
          "Shinkyo 09:06 · Tobu 09:13 · JR 09:17",
          "Shinkyo 09:16 · Tobu 09:23 · JR 09:27",
          "Shinkyo 09:26 · Tobu 09:33 · JR 09:37",
          "Shinkyo 09:32 · Tobu 09:39 · JR 09:43",
          "Shinkyo 09:34 · Tobu 09:41 · JR 09:45",
          "Shinkyo 09:46 · Tobu 09:53 · JR 09:57",
          "Shinkyo 09:56 · Tobu 10:03 · JR 10:07",
          "Shinkyo 10:02 · Tobu 10:09 · JR 10:13",
          "Shinkyo 10:06 · Tobu 10:13 · JR 10:17",
          "Shinkyo 10:16 · Tobu 10:23 · JR 10:27",
          "Shinkyo 10:26 · Tobu 10:33 · JR 10:37",
          "Shinkyo 10:29 · Tobu 10:36 · JR 10:40",
          "Shinkyo 10:39 · Tobu 10:46 · JR 10:50",
          "Shinkyo 10:46 · Tobu 10:53 · JR 10:57",
          "Shinkyo 10:51 · Tobu 10:58 · JR 11:02",
          "Shinkyo 10:56 · Tobu 11:03 · JR 11:07",
          "Shinkyo 10:59 · Tobu 11:06 · JR 11:10",
          "Shinkyo 11:06 · Tobu 11:13 · JR 11:17",
          "Shinkyo 11:19 · Tobu 11:26 · JR 11:30",
          "Shinkyo 11:29 · Tobu 11:36 · JR 11:40",
          "Shinkyo 11:31 · Tobu 11:38 · JR 11:42",
          "Shinkyo 11:46 · Tobu 11:53 · JR 11:57",
          "Shinkyo 11:49 · Tobu 11:56 · JR 12:00",
          "Shinkyo 11:51 · Tobu 11:58 · JR 12:02",
          "Shinkyo 11:59 · Tobu 12:06 · JR 12:10",
          "Shinkyo 12:01 · Tobu 12:08 · JR 12:12",
          "Shinkyo 12:16 · Tobu 12:23 · JR 12:27",
          "Shinkyo 12:29 · Tobu 12:36 · JR 12:40",
          "Shinkyo 12:29 · Tobu 12:36 · JR 12:40",
          "Shinkyo 12:39 · Tobu 12:46 · JR 12:50",
          "Shinkyo 12:54 · Tobu 13:01 · JR 13:05",
          "Shinkyo 12:54 · Tobu 13:01 · JR 13:05",
          "Shinkyo 13:09 · Tobu 13:16 · JR 13:20",
          "Shinkyo 13:11 · Tobu 13:18 · JR 13:22",
          "Shinkyo 13:14 · Tobu 13:21 · JR 13:23",
          "Shinkyo 13:24 · Tobu 13:31 · JR 13:35",
          "Shinkyo 13:26 · Tobu 13:33 · JR 13:37",
          "Shinkyo 13:41 · Tobu 13:48 · JR 13:52",
          "Shinkyo 13:44 · Tobu 13:51 · JR 13:55",
          "Shinkyo 13:56 · Tobu 14:03 · JR 14:07",
          "Shinkyo 14:04 · Tobu 14:11 · JR 14:15",
          "Shinkyo 14:11 · Tobu 14:18 · JR 14:22",
          "Shinkyo 14:26 · Tobu 14:33 · JR 14:37",
          "Shinkyo 14:39 · Tobu 14:46 · JR 14:48",
          "Shinkyo 14:39 · Tobu 14:46 · JR 14:50",
          "Shinkyo 14:41 · Tobu 14:48 · JR 14:52",
          "Shinkyo 14:54 · Tobu 15:01 · JR 15:05",
          "Shinkyo 14:59 · Tobu 15:06 · JR 15:10",
          "Shinkyo 15:11 · Tobu 15:18 · JR 15:22",
          "Shinkyo 15:14 · Tobu 15:21 · JR 15:25",
          "Shinkyo 15:26 · Tobu 15:33 · JR 15:37",
          "Shinkyo 15:29 · Tobu 15:36 · JR 15:40",
          "Shinkyo 15:41 · Tobu 15:48 · JR 15:52",
          "Shinkyo 15:54 · Tobu 16:01 · JR 16:05",
          "Shinkyo 15:59 · Tobu 16:06 · JR 16:10",
          "Shinkyo 16:05 · Tobu 16:12 · JR 16:14",
          "Shinkyo 16:09 · Tobu 16:16 · JR 16:18",
          "Shinkyo 16:11 · Tobu 16:18 · JR 16:22",
          "Shinkyo 16:19 · Tobu 16:26 · JR 16:30",
          "Shinkyo 16:26 · Tobu 16:33 · JR 16:37",
          "Shinkyo 16:41 · Tobu 16:48 · JR 16:52",
          "Shinkyo 16:54 · Tobu 17:01 · JR 17:05",
          "Shinkyo 16:59 · Tobu 17:06 · JR 17:10",
          "Shinkyo 17:04 · Tobu 17:11 · JR 17:15",
          "Shinkyo 17:47 · Tobu 17:54 · JR 17:56",
          "Shinkyo 17:49 · Tobu 17:56 · JR 18:00",
          "Shinkyo 18:12 · Tobu 18:19 · JR 18:21",
          "Shinkyo 18:16 · Tobu 18:23 · JR 18:27",
          "Shinkyo 18:44 · Tobu 18:51 · JR 18:55",
          "Shinkyo 19:01 · Tobu 19:08 · JR 19:12",
          "Shinkyo 19:44 · Tobu 19:51 · JR 19:53",
          "Shinkyo 20:31 · Tobu 20:38 · JR 20:42",
          "Identical departure times indicate separate buses.",
          "12:29 from Shinkyo · every stop",
          "12:29 — Shinkyo (7)",
          "12:30 — Hatsuishimachi (6)",
          "12:31 — Nikko Kyodo Center-mae (5)",
          "12:32 — Nikko Gyosei Center-mae (4)",
          "12:33 — Ishiyamachi (3)",
          "12:36 — Tobu-Nikko (2), get off",
          "12:40 — JR Nikko (1), terminus",
          "Outward timetable Official weekday departures All-stop source"
        ],
        "links": [
          {
            "label": "Official weekday departures",
            "url": "https://transfer-cloud.navitime.biz/tobubus/courses/timetables?busstop=00311627&external-destination=021"
          },
          {
            "label": "All-stop source",
            "url": "https://transfer-cloud.navitime.biz/tobubus/courses/timetables?busstop=00311623&external-destination=011"
          }
        ]
      },
      {
        "title": "JR Nikkō Line departures and fallback",
        "items": [
          "Utsunomiya → JR Nikko Dec 24 · Thu · Full timetable",
          "JR Nikko Line. Planned 07:38, platform 5 → 08:20. Kanuma-only trains excluded.",
          "Departures — 05:57, 06:30, 07:02, 07:38, 08:46, 09:36, 10:31, 11:22, 12:15, 13:07, 14:12, 15:15, 16:16, 17:16, 18:16, 19:16, 20:16, 21:02, 22:01, 22:48",
          "JR Imaichi → Utsunomiya Dec 24 · Thu JR Imaichi weekday timetable",
          "JR Nikkō Line. Main route from JR Imaichi 16:26 → Utsunomiya 17:02. Later fallback 17:26 → 18:02. Imaichi → Utsunomiya",
          "Departures — 05:14, 06:07, 06:53, 07:25, 07:59, 08:55, 09:46, 10:41, 11:32, 12:26, 13:17, 14:26, 15:26, 16:26, 17:26, 18:26, 19:26, 20:11, 21:11, 21:59"
        ],
        "links": [
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0248/0248070.html"
          },
          {
            "label": "JR Imaichi weekday timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0158/0158020.html"
          },
          {
            "label": "Imaichi → Utsunomiya",
            "url": "https://timetables.jreast.co.jp/en/2612/train/110/114071.html"
          }
        ]
      }
    ]
  },
  {
    "day": 25,
    "title": "Nasu Yumoto and Christmas yakiniku",
    "glance": {
      "route": [
        {
          "time": "07:38–08:31",
          "title": "Utsunomiya → Kuroiso",
          "detail": "JR Utsunomiya Line from platform 9 to platform 1."
        },
        {
          "time": "08:50–09:25",
          "title": "Kuroiso → Nasu Yumoto",
          "detail": "Kanto bus from the West Exit to the onsen terminus."
        },
        {
          "time": "13:43 / 13:46 · 14:45",
          "title": "Return via Kuroiso",
          "detail": "From Jinya, board at Nakamachi at 13:46. From Café Madoka, board the same bus at the terminus at 13:43. The 14:45 JR train reaches Utsunomiya at 15:38."
        }
      ],
      "timed": [
        {
          "time": "10:40–11:10",
          "title": "Bath or footbath",
          "detail": "Shika no Yu or Konbairo. If icy, stick to the terminus area.",
          "status": "Optional",
          "stop": 12,
          "related": [
            {
              "stop": 10,
              "label": "Walk to Shika no Yu"
            }
          ]
        },
        {
          "time": "11:45",
          "title": "Ginger pork at Jinya",
          "detail": "Walk 4–6 min to Nakamachi after lunch for the 13:46 bus.",
          "status": "Walk-in",
          "stop": 15
        },
        {
          "time": "16:15",
          "title": "Eki no Ichiba food market",
          "detail": "Leave PASEO 1F by 17:10 for the East Exit.",
          "stop": 24
        },
        {
          "time": "17:45",
          "title": "Christmas barbecue",
          "detail": "Shichirinbo Utsunomiya Shukugō.",
          "status": "Booked",
          "stop": 27
        },
        {
          "time": "20:15–21:00",
          "title": "Final Tagawa lights",
          "detail": "After Shichirinbo dinner, see the final-night display from Miya Bridge’s north sidewalk. The lights go off at 21:00.",
          "stop": 31
        }
      ],
      "reservations": [
        {
          "status": "Booked",
          "title": "Shichirinbo Shukugō",
          "detail": "17:45 dinner. Bring the confirmation.",
          "stop": 27
        },
        {
          "status": "Walk-in",
          "title": "Jinya lunch",
          "detail": "Ginger pork set at 11:45. Café Madoka is the backup.",
          "stop": 15
        },
        {
          "status": "Optional",
          "title": "Shika no Yu bath",
          "detail": "¥500 cash. Bring a towel.",
          "stop": 10
        }
      ],
      "stops": [
        {
          "title": "Nasu Onsen Shrine",
          "detail": "Continue via Sesshō-seki if paths are open.",
          "status": "Conditional",
          "stop": 9,
          "related": [
            {
              "stop": 8,
              "label": "Walk to Sesshō-seki"
            }
          ]
        },
        {
          "title": "Shika no Yu or Konbairo",
          "detail": "Choose the bath or footbath depending on conditions.",
          "status": "Optional",
          "stop": 12,
          "related": [
            {
              "stop": 10,
              "label": "Walk to Shika no Yu"
            }
          ]
        },
        {
          "title": "Eki no Ichiba",
          "detail": "Browse the food stalls at JR Utsunomiya.",
          "stop": 24
        },
        {
          "title": "Miya Bridge",
          "detail": "Final night of the Tagawa river lights.",
          "stop": 31
        }
      ]
    },
    "timeline": [
      {
        "time": "06:25 wake · 06:50 breakfast",
        "title": "Breakfast and morning wash-up",
        "mode": "Breakfast",
        "status": "Planned",
        "details": [
          "Use the hotel restroom 06:30–06:45. At the lobby 7-Eleven, have an egg sandwich and coffee. If needed, get a pastry and coffee at NewDays Utsunomiya Chūō, JR 2F outside the gates. Leave by 07:10 for P9 by 07:25.",
          "If you still need a wash and reception confirmed today’s service, hand over your prepared laundry before 07:10. Agree on pickup before the Dec 27 departure and leave on time for the train."
        ],
        "links": [
          {
            "label": "NewDays Utsunomiya Chūō",
            "url": "https://shop.jr-cross.co.jp/eki/spot/detail?code=1082521"
          }
        ]
      },
      {
        "time": "≈07:10–07:20",
        "title": "Smile Hotel → JR Utsunomiya West Exit",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Smile Hotel → JR Utsunomiya West Exit."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Smile+Hotel+Utsunomiya+Nishiguchi+Ekimae%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=JR+Utsunomiya+Station+West+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈07:20–07:25",
        "title": "JR West Exit → Utsunomiya platform 9",
        "mode": "Walk (3–5 min)",
        "status": "Planned",
        "details": [
          "JR Utsunomiya West Exit → Utsunomiya P9 Follow the JR Utsunomiya Line signs."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/248.html"
          }
        ]
      },
      {
        "time": "07:38–08:31",
        "title": "Utsunomiya → Kuroiso",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Utsunomiya P9 → Kuroiso P1 on the JR Utsunomiya Line."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR%20Utsunomiya%20Station%2C%20Utsunomiya%2C%20Tochigi%2C%20Japan&destination=Kuroiso%20Station%2C%20Nasushiobara%2C%20Tochigi%2C%20Japan&travelmode=transit"
          },
          {
            "label": "JR Utsunomiya Line",
            "url": "https://timetables.jreast.co.jp/en/2612/train/075/078771.html"
          }
        ]
      },
      {
        "time": "≈08:31–08:43",
        "title": "Kuroiso platform 1 → West Exit bus stop",
        "mode": "Walk (10–12 min)",
        "status": "Planned",
        "details": [
          "Kuroiso P1 → West Exit Kanto bus stop. Be there by 08:43."
        ],
        "links": [
          {
            "label": "Bays",
            "url": "https://www.city.nasushiobara.tochigi.jp/material/files/group/15/r8kuroisoekishuuhennchizu.pdf"
          }
        ]
      },
      {
        "time": "08:50–09:25",
        "title": "Kuroiso → Nasu Yumoto Onsen",
        "mode": "Bus",
        "status": "Planned",
        "details": [
          "Kuroiso West Exit → Nasu Yumoto Onsen terminus by Kanto bus."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%BB%92%E7%A3%AF%E9%A7%85%E8%A5%BF%E5%8F%A3%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E9%82%A3%E9%A0%88%E5%A1%A9%E5%8E%9F%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&destination=%E9%82%A3%E9%A0%88%E6%B9%AF%E6%9C%AC%E6%B8%A9%E6%B3%89%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E9%82%A3%E9%A0%88%E7%94%BA%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈09:25–09:35",
        "title": "Nasu Yumoto Onsen → visitor center",
        "mode": "Walk (10 min)",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Ask about the path to Sesshō-seki",
            "phrase": "せっしょうせきまでの 道は 今日 通れますか？\n道は こおっていますか？",
            "meaning": "Is the path to Sesshō-seki open today? Is it icy?"
          }
        ],
        "details": [
          "Nasu Yumoto Onsen → Nasu Kōgen Visitor Center. Walk uphill and use the restroom. Friday hours 09:00–16:30. Continue via Sesshō-seki and the shrine only if paths are open. Winter hours"
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%82%A3%E9%A0%88%E6%B9%AF%E6%9C%AC%E6%B8%A9%E6%B3%89+%E3%83%90%E3%82%B9%E5%81%9C%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E9%82%A3%E9%A0%88%E9%AB%98%E5%8E%9F%E3%83%93%E3%82%B8%E3%82%BF%E3%83%BC%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC%2C+207-2+Yumoto%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Winter hours",
            "url": "https://nasu-vc.jp/archives/5748"
          }
        ]
      },
      {
        "time": "≈09:45–10:00",
        "title": "Visitor center → Sesshō-seki",
        "mode": "Walk (10–15 min)",
        "status": "Conditional",
        "details": [
          "Nasu Kōgen Visitor Center → Sesshō-seki Use marked paths if open."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%82%A3%E9%A0%88%E9%AB%98%E5%8E%9F%E3%83%93%E3%82%B8%E3%82%BF%E3%83%BC%E3%82%BB%E3%83%B3%E3%82%BF%E3%83%BC%2C+207-2+Yumoto%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E6%AE%BA%E7%94%9F%E7%9F%B3%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈10:10–10:22",
        "title": "Sesshō-seki → Nasu Onsen Shrine",
        "mode": "Walk (10–15 min)",
        "status": "Conditional",
        "details": [
          "Sesshō-seki → Nasu Onsen Shrine Follow the open trail and shrine steps."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E6%AE%BA%E7%94%9F%E7%9F%B3%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E9%82%A3%E9%A0%88%E6%B8%A9%E6%B3%89%E7%A5%9E%E7%A4%BE%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈10:30–10:40",
        "title": "Nasu Onsen Shrine → Shika no Yu",
        "mode": "Walk (5–10 min)",
        "status": "Optional",
        "details": [
          "Nasu Onsen Shrine → Shika no Yu bath Bath until 11:10. Allow time to change."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%82%A3%E9%A0%88%E6%B8%A9%E6%B3%89%E7%A5%9E%E7%A4%BE%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E9%B9%BF%E3%81%AE%E6%B9%AF%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈10:35–10:40",
        "title": "Nasu Onsen Shrine → Konbairo footbath",
        "mode": "Walk (2–5 min)",
        "status": "Optional",
        "details": [
          "Footbath option from shrine → Konbairo footbath At the shrine approach. Use instead of bath."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%82%A3%E9%A0%88%E6%B8%A9%E6%B3%89%E7%A5%9E%E7%A4%BE%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E3%81%93%E3%82%93%E3%81%B0%E3%81%84%E3%82%8D%E3%81%AE%E6%B9%AF%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "10:40",
        "title": "Shika no Yu bath or Konbairo footbath",
        "mode": "Bath",
        "status": "Optional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Shika no Yu adult bath admission",
            "phrase": "にゅうよくけんを 大人 1まい おねがいします。",
            "meaning": "One adult bath ticket, please."
          }
        ],
        "details": [
          "Shika no Yu bath (opens 08:00) or Konbairo footbath (09:30). Bathe 10:40–11:10, change and leave by 11:15. If icy, choose Café Madoka by the terminus for lunch and tea. Footbath hours"
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%82%A3%E9%A0%88%E6%B8%A9%E6%B3%89%E7%A5%9E%E7%A4%BE%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E3%81%93%E3%82%93%E3%81%B0%E3%81%84%E3%82%8D%E3%81%AE%E6%B9%AF%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Footbath hours",
            "url": "https://www.nasukogen.org/news/detail.php?n=0579"
          }
        ]
      },
      {
        "time": "≈11:15–11:45",
        "title": "Shika no Yu or footbath → Jinya",
        "mode": "Walk (25–30 min)",
        "status": "Planned",
        "details": [
          "Walk downhill from the bath area to Jinya in Nakamachi. If the path is icy, stay near the terminus and eat at Café Madoka."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%B9%BF%E3%81%AE%E6%B9%AF%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E9%99%A3%E5%AE%B6%2C+%E6%B9%AF%E6%9C%AC199-26%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈11:15–11:25",
        "title": "Icy-route lunch at Café Madoka",
        "mode": "Walk (5–10 min)",
        "status": "Conditional",
        "orders": [
          {
            "label": "Café Madoka · egg hot sandwich",
            "phrase": "たまごの ホットサンドを おねがいします。",
            "meaning": "An egg hot sandwich, please."
          }
        ],
        "details": [
          "If icy, walk to Café Madoka near the terminus for an egg hot sandwich. Lunch starts at 11:00. Take the 13:43 bus across the road."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%B9%BF%E3%81%AE%E6%B9%AF%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E5%96%AB%E8%8C%B6%E5%BA%97+%E3%81%BE%E3%81%A9%E3%81%8B%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "11:45",
        "title": "Ginger pork at Jinya",
        "mode": "Lunch",
        "status": "Planned",
        "orders": [
          {
            "label": "Jinya · ginger pork set",
            "phrase": "ぶたの しょうがやき ていしょくを おねがいします。",
            "meaning": "The ginger pork set, please."
          },
          {
            "label": "Café Madoka backup · egg hot sandwich",
            "phrase": "たまごの ホットサンドを おねがいします。",
            "meaning": "An egg hot sandwich, please."
          },
          {
            "label": "Optional Juraku Honten lunch · diced Nasu wagyu",
            "phrase": "なすわぎゅうの サイコロステーキを おねがいします。",
            "meaning": "The diced Nasu wagyu steak, please."
          }
        ],
        "details": [
          "Try the ginger pork set at Jinya. After lunch, stay in Nakamachi for the 13:46 bus and save the uphill walk.",
          "Still waiting at noon? If the path is clear, walk up to Café Madoka for an egg hot sandwich and take the 13:43 bus at the terminus."
        ],
        "links": [
          {
            "label": "Short walk to Nakamachi",
            "url": "#dec-25-stop-19"
          },
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%B9%BF%E3%81%AE%E6%B9%AF%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E5%96%AB%E8%8C%B6%E5%BA%97+%E3%81%BE%E3%81%A9%E3%81%8B%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Jinya",
            "url": "https://tabelog.com/en/tochigi/A0905/A090501/9013186/"
          },
          {
            "label": "Café Madoka",
            "url": "https://www.kazenomori-madoka.com/?page_id=166"
          }
        ]
      },
      {
        "time": "≈12:00–12:30",
        "title": "Jinya → Café Madoka if full",
        "mode": "Walk (25–35 min)",
        "status": "Conditional",
        "details": [
          "If Jinya is full at noon, walk uphill to Café Madoka opposite the terminus. Leave the café by 13:27."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%99%A3%E5%AE%B6%2C+%E6%B9%AF%E6%9C%AC199-26%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E5%96%AB%E8%8C%B6%E5%BA%97+%E3%81%BE%E3%81%A9%E3%81%8B%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈12:45–13:15",
        "title": "Jinya → Nasu Yumoto Onsen terminus",
        "mode": "Walk (25–35 min)",
        "status": "Optional",
        "details": [
          "Only walk uphill if you want to browse near the terminus before the 13:43 bus. The same bus stops near Jinya at 13:46."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%99%A3%E5%AE%B6%2C+%E6%B9%AF%E6%9C%AC199-26%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E9%82%A3%E9%A0%88%E6%B9%AF%E6%9C%AC%E6%B8%A9%E6%B3%89+%E3%83%90%E3%82%B9%E5%81%9C%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈13:27–13:30",
        "title": "Café Madoka → Nasu Yumoto terminus",
        "mode": "Walk (1–3 min)",
        "status": "Conditional",
        "details": [
          "From Café Madoka, cross the road to the Kuroiso-bound stop at the terminus. Board at 13:43."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%96%AB%E8%8C%B6%E5%BA%97+%E3%81%BE%E3%81%A9%E3%81%8B%2C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E9%82%A3%E9%A0%88%E6%B9%AF%E6%9C%AC%E6%B8%A9%E6%B3%89+%E3%83%90%E3%82%B9%E5%81%9C%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈13:30–13:36",
        "title": "Jinya → Nakamachi bus stop",
        "mode": "Walk (4–6 min)",
        "status": "Planned",
        "details": [
          "From Jinya, walk 300 m to the Kuroiso-bound Nakamachi (仲町) stop by 13:36. Board at 13:46."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%99%A3%E5%AE%B6%2C+%E6%B9%AF%E6%9C%AC199-26%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E4%BB%B2%E7%94%BA+%E3%83%90%E3%82%B9%E5%81%9C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%99%A3%E5%AE%B6+%E9%82%A3%E9%A0%88%E7%94%BA%E6%B9%AF%E6%9C%AC199-26&destination=%E4%BB%B2%E7%94%BA+%E3%83%90%E3%82%B9%E5%81%9C+%E9%82%A3%E9%A0%88%E7%94%BA%E6%B9%AF%E6%9C%AC+%E6%A0%83%E6%9C%A8%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "13:43 / 13:46–14:18",
        "progressTime": "13:43–14:18",
        "title": "Nasu Yumoto Onsen → Kuroiso",
        "mode": "Bus",
        "status": "Planned",
        "details": [
          "Board the Kanto bus at Nakamachi at 13:46 after Jinya, or at the terminus at 13:43 after Café Madoka. Get off at Kuroiso West Exit at 14:18."
        ],
        "links": [
          {
            "label": "From Nakamachi",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BB%B2%E7%94%BA+%E3%83%90%E3%82%B9%E5%81%9C+%E6%B9%AF%E6%9C%AC%2C+Nasu%2C+Tochigi%2C+Japan&destination=%E9%BB%92%E7%A3%AF%E9%A7%85%E8%A5%BF%E5%8F%A3+%E3%83%90%E3%82%B9%E5%81%9C%2C+Nasushiobara%2C+Tochigi%2C+Japan&travelmode=transit"
          },
          {
            "label": "From the terminus",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%82%A3%E9%A0%88%E6%B9%AF%E6%9C%AC%E6%B8%A9%E6%B3%89%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E9%82%A3%E9%A0%88%E7%94%BA%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&destination=%E9%BB%92%E7%A3%AF%E9%A7%85%E8%A5%BF%E5%8F%A3%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E9%82%A3%E9%A0%88%E5%A1%A9%E5%8E%9F%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Winter timetable",
            "url": "https://www.kantobus.co.jp/common/sysfile/topics/ID00001550binary1.pdf"
          }
        ]
      },
      {
        "time": "≈14:18–14:28",
        "title": "Kuroiso West Exit → platform 1",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Kuroiso West Exit → Kuroiso P1 Enter JR and check the platform."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/638.html"
          }
        ]
      },
      {
        "time": "14:45–15:38",
        "title": "Kuroiso → Utsunomiya",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Kuroiso P1 → Utsunomiya P8 on the JR Utsunomiya Line. Be on P1 by 14:35."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kuroiso%20Station%2C%20Nasushiobara%2C%20Tochigi%2C%20Japan&destination=JR%20Utsunomiya%20Station%2C%20Utsunomiya%2C%20Tochigi%2C%20Japan&travelmode=transit"
          },
          {
            "label": "JR Utsunomiya Line",
            "url": "https://timetables.jreast.co.jp/en/2612/train/040/042041.html"
          }
        ]
      },
      {
        "time": "≈15:38–15:48",
        "title": "Utsunomiya platform 8 → Eki no Ichiba",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Utsunomiya P8 → Eki no Ichiba, PASEO 1F Exit the JR gates for the food market."
        ],
        "links": [
          {
            "label": "Floors",
            "url": "https://www.utsunomiya-sk.com/paseo/floor/?f=1"
          }
        ]
      },
      {
        "time": "16:15",
        "title": "Eki no Ichiba food market",
        "mode": "Shopping",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Eki no Ichiba · Tochigi strawberries",
            "phrase": "とちぎの いちごを 1パック おねがいします。",
            "meaning": "One pack of Tochigi strawberries, please."
          },
          {
            "label": "Tagosaku · chicken sticky rice",
            "phrase": "とりおこわを 一つ おねがいします。",
            "meaning": "One portion of chicken sticky rice, please."
          }
        ],
        "details": [
          "Browse the food stalls on PASEO 1F until 17:10. If you arrive on the later train at 17:09, skip the market and go straight to the East Exit."
        ],
        "links": [
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps/search/?api=1&query=Eki+no+Ichiba+%E3%81%88%E3%81%8D%E3%81%AE%E5%B8%82%E5%A0%B4+PASEO%2C+1-23+Kawamukocho%2C+Utsunomiya%2C+Tochigi&query_place_id=ChIJYYCT2CZnH2ARuetB61bAtA8"
          }
        ]
      },
      {
        "time": "≈17:10–17:20",
        "progressTime": "≈17:20–17:30",
        "title": "Eki no Ichiba → JR Utsunomiya East Exit",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Cross the station via the public passage to the East Exit. Aim to be outside by 17:20."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/248.html"
          }
        ]
      },
      {
        "time": "≈17:20–17:32",
        "progressTime": "≈17:30–17:42",
        "title": "JR Utsunomiya East Exit → Shichirinbo",
        "mode": "Walk (8–12 min)",
        "status": "Planned",
        "details": [
          "Walk to Shichirinbo Shukugō. Arriving at 17:32 gives you 13 minutes before your 17:45 reservation."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Utsunomiya+Station+East+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E7%82%AD%E7%81%AB%E7%84%BC%E8%82%89+%E4%B8%83%E8%BC%AA%E6%88%BF+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%AE%BF%E9%83%B7%E5%BA%97%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "17:45",
        "title": "Christmas barbecue at Shichirinbo",
        "mode": "Dinner",
        "status": "Booked",
        "orders": [
          {
            "label": "Short rib, loin and rice",
            "phrase": "カルビと ロースと ご飯を おねがいします。",
            "meaning": "Short rib, loin and rice, please."
          },
          {
            "label": "Check in for the 17:45 reservation",
            "phrase": "午後5時45分に 一人で よやくしています。",
            "meaning": "I have a 17:45 reservation for one."
          }
        ],
        "details": [
          "Reserved Christmas BBQ at Shichirinbo Shukugō. Order short rib, loin and rice."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Utsunomiya+Station+East+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E7%82%AD%E7%81%AB%E7%84%BC%E8%82%89+%E4%B8%83%E8%BC%AA%E6%88%BF+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%AE%BF%E9%83%B7%E5%BA%97%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈19:50–20:00",
        "title": "Shichirinbo → JR Utsunomiya East Exit",
        "mode": "Walk (8–12 min)",
        "status": "Planned",
        "details": [
          "Shichirinbo → JR Utsunomiya East Exit Return toward the station."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E7%82%AD%E7%81%AB%E7%84%BC%E8%82%89+%E4%B8%83%E8%BC%AA%E6%88%BF+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%AE%BF%E9%83%B7%E5%BA%97%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=JR+Utsunomiya+Station+East+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈20:00–20:10",
        "title": "JR Utsunomiya East Exit → West Exit",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "JR Utsunomiya East Exit → JR Utsunomiya West Exit Cross the public passage. Remain outside ticket gates."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/248.html"
          }
        ]
      },
      {
        "time": "≈20:10–20:15",
        "title": "JR Utsunomiya West Exit → Miya Bridge",
        "mode": "Walk (3–6 min)",
        "status": "Planned",
        "details": [
          "JR Utsunomiya West Exit → Miya Bridge View Tagawa lights from the north sidewalk."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Utsunomiya+Station+West+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E5%AE%AE%E3%81%AE%E6%A9%8B%2C+%E7%94%B0%E5%B7%9D%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "20:15–21:00",
        "title": "Final night of the Tagawa lights",
        "mode": "Visit",
        "status": "Planned",
        "details": [
          "After Shichirinbo dinner, watch the free final-night Tagawa lights from Miya Bridge’s north sidewalk. The lights go off at 21:00."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Utsunomiya+Station+West+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E5%AE%AE%E3%81%AE%E6%A9%8B%2C+%E7%94%B0%E5%B7%9D%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Tagawa lights",
            "url": "https://www.utsunomiya-cvb.org/event/detail_30205.html"
          }
        ]
      },
      {
        "time": "≈20:59–21:05",
        "title": "Miya Bridge → Smile Hotel",
        "mode": "Walk (3–7 min)",
        "status": "Planned",
        "details": [
          "Miya Bridge → Smile Hotel Head toward the JR West Exit."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%AE%AE%E3%81%AE%E6%A9%8B%2C+%E7%94%B0%E5%B7%9D%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=Smile+Hotel+Utsunomiya+Nishiguchi+Ekimae%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "21:05–21:30",
        "title": "Hotel wash-up",
        "mode": "Wash-up",
        "status": "Planned",
        "details": [
          "If you arranged laundry pickup tonight, collect it at reception when you return. Shower if you skipped Shika no Yu or chose the footbath. Otherwise wash up and change."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%AE%AE%E3%81%AE%E6%A9%8B%2C+%E7%94%B0%E5%B7%9D%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=Smile+Hotel+Utsunomiya+Nishiguchi+Ekimae%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      }
    ],
    "notes": [
      {
        "title": "Bath, lunch and dinner information",
        "items": [
          "10:40 — Shika no Yu bath, ¥500 cash Optional. Pay at the bathhouse. Bring a towel. Hours and fees",
          "11:45 — Jinya Walk in for ginger pork at Nasu Yumoto.",
          "17:45 — Shichirinbo Utsunomiya Shukugō reserved. Bring your 17:45 reservation confirmation.",
          "BBQ dinner costs. Allow ¥2,000–¥3,200 at Shichirinbo. Your table is reserved for 17:45."
        ],
        "links": [
          {
            "label": "Hours and fees",
            "url": "https://www.shikanoyu.jp/time-charge/"
          }
        ]
      },
      {
        "title": "Transit card, bus connections and timetables",
        "items": [
          "Before leaving. Keep ¥5,000 on your transit card (round trip about ¥4,000).",
          "Nasu bus. The 19-minute connection at Kuroiso includes a 10–12 min walk to the West Exit bus stop. Route alternatives",
          "Tickets and timetables Kanto winter buses · Shika no Yu hours and fees · Sessho-seki · Kuroiso station map · Kuroiso bus stop map · Visitor center access",
          "Estimated spend ¥7,900–¥10,400 with lunch at Jinya, your reserved BBQ dinner and the optional bath. The wagyu lunch alternative costs extra."
        ],
        "links": [
          {
            "label": "Kanto winter buses",
            "url": "https://www.kantobus.co.jp/common/sysfile/topics/ID00001550binary1.pdf"
          },
          {
            "label": "Shika no Yu hours and fees",
            "url": "https://www.shikanoyu.jp/time-charge/"
          },
          {
            "label": "Sessho-seki",
            "url": "https://www.tochigiji.or.jp/spot/s9488"
          },
          {
            "label": "Kuroiso station map",
            "url": "https://www.jreast.co.jp/estation/stations/638.html"
          },
          {
            "label": "Kuroiso bus stop map",
            "url": "https://www.city.nasushiobara.tochigi.jp/material/files/group/15/r8kuroisoekishuuhennchizu.pdf"
          },
          {
            "label": "Visitor center access",
            "url": "https://nasu-vc.jp/archives/68"
          }
        ]
      },
      {
        "title": "Later buses and JR train",
        "items": [
          "Later buses — If delayed. The next bus from Kuroiso West Exit is 09:58 → 10:33. Later return from Nasu Yumoto Onsen is 15:25 → Kuroiso 16:00. Take 16:16 JR from platform 1 → Utsunomiya 17:09, platform 9."
        ],
        "links": [
          {
            "label": "16:16 JR",
            "url": "https://timetables.jreast.co.jp/en/2612/train/040/042051.html"
          }
        ]
      },
      {
        "title": "Optional Nasu wagyu lunch at Juraku",
        "items": [
          "Nasu wagyu lunch — For diced Nasu wagyu, take the 11:43 bus to Juraku Honten (Steakhouse map). Get off at Juraku Honten-mae at 11:48. Reboard there at 13:48 or 15:30."
        ],
        "links": [
          {
            "label": "Steakhouse map",
            "url": "https://www.google.com/maps/search/?api=1&query=%E3%82%B9%E3%83%86%E3%83%BC%E3%82%AD%E3%83%8F%E3%82%A6%E3%82%B9%E5%AF%BF%E6%A5%BD+%E6%9C%AC%E5%BA%97+%E6%B9%AF%E6%9C%AC379-1+%E9%82%A3%E9%A0%88%E7%94%BA+%E6%A0%83%E6%9C%A8%E7%9C%8C"
          },
          {
            "label": "Juraku Honten",
            "url": "https://tabelog.com/tochigi/A0905/A090501/9002608/"
          }
        ]
      },
      {
        "title": "Eki no Ichiba shopping and the final Tagawa lights",
        "items": [
          "Eki no Ichiba food market. Open 10:00–20:00. Try Tochigi strawberries or Tagosaku’s chicken okowa (steamed sticky rice). Tagosaku Tabelog PASEO map",
          "20:15–21:00 · Miya Bridge Christmas lights. After your 17:45 Shichirinbo dinner, watch the Tagawa river lights from the north sidewalk on Miya Bridge. Dec 25 is the final night. Free entry, lights off at 21:00. City event"
        ],
        "links": [
          {
            "label": "Tagosaku Tabelog",
            "url": "https://tabelog.com/tochigi/A0901/A090101/9017320/"
          },
          {
            "label": "PASEO map",
            "url": "https://www.utsunomiya-sk.com/paseo/floor/?f=1"
          },
          {
            "label": "City event",
            "url": "https://www.utsunomiya-cvb.org/event/detail_30205.html"
          }
        ]
      },
      {
        "title": "Kanto bus departures",
        "items": [
          "Kuroiso → Juraku Honten-mae → Nasu Yumoto",
          "Kuroiso 06:25 · Juraku 06:46 · Nasu 07:00",
          "Kuroiso 07:20 · Juraku 07:41 · Nasu 07:55",
          "Kuroiso 08:05 · Juraku 08:26 · Nasu 08:42",
          "Kuroiso 08:50 · Juraku 09:11 · Nasu 09:25",
          "Kuroiso 09:58 · Juraku 10:19 · Nasu 10:33",
          "Kuroiso 10:58 · Juraku 11:19 · Nasu 11:33",
          "Kuroiso 11:58 · Juraku 12:19 · Nasu 12:33",
          "Kuroiso 12:58 · Juraku 13:19 · Nasu 13:33",
          "Kuroiso 13:58 · Juraku 14:19 · Nasu 14:35",
          "Kuroiso 14:58 · Juraku 15:19 · Nasu 15:35",
          "Kuroiso 15:58 · Juraku 16:19 · Nasu 16:33",
          "Kuroiso 16:58 · Juraku 17:19 · Nasu 17:33",
          "Kuroiso 18:20 · Juraku 18:41 · Nasu 18:55",
          "Nasu Yumoto → Juraku Honten-mae → Kuroiso",
          "Nasu 07:05 · Juraku 07:10 · Kuroiso 07:40",
          "Nasu 08:25 · Juraku 08:30 · Kuroiso 09:00",
          "Nasu 09:35 · Juraku 09:40 · Kuroiso 10:10",
          "Nasu 09:43 · Juraku 09:48 · Kuroiso 10:18",
          "Nasu 10:43 · Juraku 10:48 · Kuroiso 11:18",
          "Nasu 11:43 · Juraku 11:48 · Kuroiso 12:18",
          "Nasu 12:43 · Juraku 12:48 · Kuroiso 13:18",
          "Nasu 13:43 · Juraku 13:48 · Kuroiso 14:18",
          "Nasu 15:25 · Juraku 15:30 · Kuroiso 16:00",
          "Nasu 16:25 · Juraku 16:30 · Kuroiso 17:00",
          "Nasu 16:43 · Juraku 16:48 · Kuroiso 17:18",
          "Nasu 17:43 · Juraku 17:48 · Kuroiso 18:18",
          "Nasu 19:05 · Juraku 19:10 · Kuroiso 19:40",
          "Stops on your planned rides Kanto winter timetable"
        ],
        "links": [
          {
            "label": "Kanto winter timetable",
            "url": "https://www.kantobus.co.jp/common/sysfile/topics/ID00001550binary1.pdf"
          }
        ]
      },
      {
        "title": "Kanto bus stops between Kuroiso and Nasu Yumoto",
        "items": [
          "08:50 outward: read down the left half, then the right. For the 13:43 return, reverse the order.",
          "Stop Kuroiso Station West Exit · Out ↓ 08:50 · Back ↑ 14:18",
          "Stop Chuocho · Out ↓ 08:50 · Back ↑ 14:10",
          "Stop Miyacho · Out ↓ 08:51 · Back ↑ 14:10",
          "Stop Bansuikyo · Out ↓ 08:52 · Back ↑ 14:09",
          "Stop Nakagawa · Out ↓ 08:52 · Back ↑ 14:09",
          "Stop Shin-Takaku · Out ↓ 08:55 · Back ↑ 14:06",
          "Stop Koshikakematsu · Out ↓ 08:56 · Back ↑ 14:05",
          "Stop Shita-Matsugo · Out ↓ 08:58 · Back ↑ 14:03",
          "Stop Ue-Matsugo · Out ↓ 08:59 · Back ↑ 14:02",
          "Stop Okashi no Shiro · Out ↓ 09:00 · Back ↑ 14:01",
          "Stop Tashiro Yuai Elementary School · Out ↓ 09:00 · Back ↑ 14:01",
          "Stop Tashiro · Out ↓ 09:01 · Back ↑ 14:00",
          "Stop Cheese Garden-mae · Out ↓ 09:02 · Back ↑ 13:59",
          "Stop Kami-Shirasawabashi · Out ↓ 09:03 · Back ↑ 13:57",
          "Stop Yuai no Mori · Out ↓ 09:04 · Back ↑ 13:57",
          "Stop Hiroyaji · Out ↓ 09:04 · Back ↑ 13:56",
          "Stop Shinya · Out ↓ 09:05 · Back ↑ 13:55",
          "Stop Kami-Shinya · Out ↓ 09:06 · Back ↑ 13:54",
          "Stop Nasu Safari Park entrance · Out ↓ 09:07 · Back ↑ 13:53",
          "Stop Morikozaka · Out ↓ 09:08 · Back ↑ 13:53",
          "Stop Gioia Mia-mae · Out ↓ 09:08 · Back ↑ 13:51",
          "Stop Takayu entrance · Out ↓ 09:10 · Back ↑ 13:51",
          "Stop Nasu Kogen Nursery entrance · Out ↓ 09:11 · Back ↑ 13:50",
          "Stop Juraku Honten-mae · Out ↓ 09:11 · Back ↑ 13:48",
          "Stop Ikkenchaya · Out ↓ 09:13 · Back ↑ 13:48",
          "Stop Sansuikaku entrance · Out ↓ 09:13 · Back ↑ 13:48",
          "Stop Shin-Nasu · Out ↓ 09:14 · Back ↑ 13:47",
          "Stop Nakamachi · Out ↓ 09:15 · Back ↑ 13:46",
          "Stop Yumoto Asahicho · Out ↓ 09:16 · Back ↑ 13:45",
          "Stop Yumoto 1-chome · Out ↓ 09:17 · Back ↑ 13:44",
          "Stop Yumoto 2-chome · Out ↓ 09:18 · Back ↑ 13:43",
          "Stop Nasu Yumoto Onsen · Out ↓ 09:25 · Back ↑ 13:43",
          "All departures All-stop timetable"
        ],
        "links": [
          {
            "label": "All-stop timetable",
            "url": "https://www.kantobus.co.jp/common/sysfile/topics/ID00001550binary1.pdf"
          }
        ]
      },
      {
        "title": "JR Utsunomiya Line departures",
        "items": [
          "Utsunomiya → Nasushiobara → Kuroiso Dec 25 · Fri · Full timetable",
          "These trains stop at Nasushiobara and Kuroiso. Take the 07:38 from platform 9 to reach Kuroiso at 08:31.",
          "05:00 hour — 05:16, 05:50",
          "06:00 hour — 06:11, 06:57",
          "07:00 hour — 07:21, 07:38",
          "08:00 hour — 08:03, 08:35",
          "09:00 hour — 09:12, 09:49",
          "10:00 hour — 10:21, 10:48",
          "11:00 hour — 11:23, 11:46",
          "12:00 hour — 12:20, 12:50",
          "13:00 hour — 13:21, 13:45",
          "14:00 hour — 14:18, 14:45",
          "15:00 hour — 15:19, 15:46",
          "16:00 hour — 16:10, 16:42",
          "17:00 hour — 17:12, 17:35, 17:54",
          "18:00 hour — 18:12, 18:34, 18:51",
          "19:00 hour — 19:20, 19:45",
          "20:00 hour — 20:18, 20:40",
          "21:00 hour — 21:00, 21:40",
          "22:00 hour — 22:11, 22:51",
          "Kuroiso → Utsunomiya Dec 25 · Fri · Full timetable",
          "JR Utsunomiya Line. Planned 14:45, platform 1 → 15:38.",
          "05:00 hour — 05:27, 05:53",
          "06:00 hour — 06:17, 06:31, 06:49",
          "07:00 hour — 07:08, 07:32, 07:57",
          "08:00 hour — 08:16, 08:47",
          "09:00 hour — 09:15, 09:48",
          "10:00 hour — 10:21, 10:48",
          "11:00 hour — 11:23, 11:46",
          "12:00 hour — 12:23, 12:48",
          "13:00 hour — 13:21, 13:47",
          "14:00 hour — 14:23, 14:45",
          "15:00 hour — 15:14, 15:42",
          "16:00 hour — 16:16, 16:47",
          "17:00 hour — 17:15, 17:42",
          "18:00 hour — 18:15, 18:34",
          "19:00 hour — 19:00, 19:13, 19:36",
          "20:00 hour — 20:00, 20:29, 20:53",
          "21:00 hour — 21:16, 21:51"
        ],
        "links": [
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0248/0248050.html"
          },
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0638/0638020.html"
          }
        ]
      }
    ]
  },
  {
    "day": 26,
    "title": "Wakayama bamboo forest and Ashikaga lights",
    "glance": {
      "route": [
        {
          "time": "08:25–08:49",
          "title": "Utsunomiya → Wakayama Farm",
          "detail": "Kanto bus 56 from JR West Exit bay 8."
        },
        {
          "time": "11:20–12:42",
          "title": "Tobu-Utsunomiya → JR Ashikaga",
          "detail": "Get off at Tobu-Ekimae by 11:05 for this train. Change at Shin-Tochigi and Tochigi."
        },
        {
          "time": "19:50–21:13",
          "title": "Flower Park → Utsunomiya",
          "detail": "Change trains at Oyama. The earlier return leaves Flower Park at 19:18."
        }
      ],
      "timed": [
        {
          "time": "10:00–10:20",
          "title": "Bamboo-cup matcha",
          "detail": "Wakayama Farm tea house, ¥900.",
          "stop": 7
        },
        {
          "time": "13:00",
          "title": "Herring soba at Nakagawa",
          "status": "Walk-in",
          "stop": 17
        },
        {
          "time": "14:05–14:30",
          "title": "Dainichi Chaya tea break",
          "detail": "Restroom available in the Bannaji temple grounds.",
          "stop": 19
        },
        {
          "time": "15:10–15:35",
          "title": "Ashikaga Gakkō library exhibition",
          "detail": "Japan in early Chinese texts.",
          "status": "Optional",
          "stop": 22
        },
        {
          "time": "≈16:30",
          "title": "Flower Fantasy lights",
          "detail": "Enter by the West Gate.",
          "stop": 26
        },
        {
          "time": "19:00",
          "title": "Wisteria drone show",
          "detail": "Find a spot by 18:50. Weather permitting.",
          "status": "Conditional",
          "stop": 30
        }
      ],
      "reservations": [
        {
          "status": "Planned",
          "title": "Wakayama Farm bus and entry pass",
          "detail": "On Dec 23, ask the JR Utsunomiya West Exit tourist office for the ¥1,720 pass dated Dec 26. If advance purchase is unavailable, pay separately for the bus and farm.",
          "stop": 3,
          "related": [{"day": 23, "stop": 19, "label": "Buy the pass on Dec 23"}]
        },
        {
          "status": "Planned",
          "title": "Flower Park evening ticket",
          "detail": "Pay ¥1,450 in advance at 7-Eleven or Lawson, or ¥1,500 at the gate.",
          "stop": 26
        },
        {
          "status": "Walk-in",
          "title": "Nakagawa and Wisteria",
          "detail": "Herring soba for lunch and a park dinner opposite the Flower Stage.",
          "stop": 17,
          "related": [
            {
              "stop": 28,
              "label": "Wisteria dinner"
            }
          ]
        }
      ],
      "stops": [
        {
          "title": "Wakayama bamboo grove",
          "detail": "Explore the grove before the matcha break.",
          "stop": 5,
          "related": [
            {
              "stop": 7,
              "label": "Bamboo-cup matcha"
            }
          ]
        },
        {
          "title": "Nakagawa and Dainichi Chaya",
          "detail": "Herring soba followed by tea.",
          "stop": 17,
          "related": [
            {
              "stop": 19,
              "label": "Dainichi Chaya tea break"
            }
          ]
        },
        {
          "title": "Bannaji temple",
          "detail": "Visit the temple hall before the school.",
          "stop": 20
        },
        {
          "title": "Ashikaga Gakkō",
          "detail": "Historic school and library exhibition.",
          "status": "Optional",
          "stop": 22
        },
        {
          "title": "Ashikaga Flower Park",
          "detail": "Illuminated wisteria and the weather-dependent drone show.",
          "stop": 26,
          "related": [
            {
              "stop": 30,
              "label": "Drone show if weather permits"
            }
          ]
        }
      ]
    },
    "timeline": [
      {
        "time": "06:30 wake · 07:00 breakfast",
        "title": "Breakfast and morning wash-up",
        "mode": "Breakfast",
        "status": "Planned",
        "details": [
          "Use the hotel restroom and wash up 06:35–06:55. Have melon bread and coffee at the 7-Eleven by the lobby."
        ],
        "links": [
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps/search/?api=1&query=7-Eleven%203-4-9%20Ekimaedori%20Utsunomiya%20Tochigi%20Japan"
          }
        ]
      },
      {
        "time": "≈08:00–08:10",
        "title": "Smile Hotel → JR Utsunomiya West Exit bay 8",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Smile Hotel → JR Utsunomiya West Exit, bay 8 Use the West Exit bus terminal."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Smile+Hotel+Utsunomiya+Nishiguchi+Ekimae%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=JR+Utsunomiya+Station+West+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "08:25–08:49",
        "title": "JR Utsunomiya → Wakayama Farm",
        "mode": "Bus",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Ask the Wakayama Farm bus fare if paying separately",
            "phrase": "わかやまのうじょうまでの バス代は、大人 一人 いくらですか？",
            "meaning": "How much is the bus fare to Wakayama Farm for one adult?"
          }
        ],
        "details": [
          "JR Utsunomiya West Exit, bay 8 → Wakayama Farm. Reach the bay by 08:10 for Kanto bus 56 toward Imaichi Garage."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%E8%A5%BF%E5%8F%A3%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&destination=%E8%8B%A5%E7%AB%B9%E3%81%AE%E6%9D%9C%E8%8B%A5%E5%B1%B1%E8%BE%B2%E5%A0%B4%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈08:49–08:54",
        "title": "Wakayama Farm stop → entrance",
        "mode": "Walk (5 min)",
        "status": "Planned",
        "details": [
          "Wakayama Farm stop → Wakayama Farm entrance Follow signs for the bamboo grove."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E8%8B%A5%E7%AB%B9%E3%81%AE%E6%9D%9C%E8%8B%A5%E5%B1%B1%E8%BE%B2%E5%A0%B4+%E3%83%90%E3%82%B9%E5%81%9C%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E8%8B%A5%E7%AB%B9%E3%81%AE%E6%9D%9C+%E8%8B%A5%E5%B1%B1%E8%BE%B2%E5%A0%B4%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "09:00",
        "title": "Explore Wakayama’s bamboo grove",
        "mode": "Visit",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Wakayama Farm adult admission if paying separately",
            "phrase": "入場けんを 大人 1まい おねがいします。",
            "meaning": "One adult farm admission ticket, please."
          }
        ],
        "details": [
          "Enter Wakayama’s bamboo grove at 09:00. Bamboo-cup matcha 10:00–10:20, ¥900. Leave by 10:23 for the citybound stop by 10:31. Farm hours"
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E8%8B%A5%E7%AB%B9%E3%81%AE%E6%9D%9C%E8%8B%A5%E5%B1%B1%E8%BE%B2%E5%A0%B4+%E3%83%90%E3%82%B9%E5%81%9C%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E8%8B%A5%E7%AB%B9%E3%81%AE%E6%9D%9C+%E8%8B%A5%E5%B1%B1%E8%BE%B2%E5%A0%B4%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Farm hours",
            "url": "https://www.wakayamafarm.com/"
          }
        ]
      },
      {
        "time": "≈09:30–10:00",
        "title": "Bamboo grove → tea house",
        "mode": "Walk (20–30 min)",
        "status": "Planned",
        "details": [
          "Wakayama Farm entrance → Grove tea house Explore the grove first. Matcha break 10:00–10:20."
        ],
        "links": [
          {
            "label": "Farm",
            "url": "https://www.wakayamafarm.com/3%E6%96%BD%E8%A8%AD%E6%83%85%E5%A0%B1"
          }
        ]
      },
      {
        "time": "10:00–10:20",
        "title": "Matcha served in a bamboo cup",
        "mode": "Tea",
        "status": "Planned",
        "orders": [
          {
            "label": "Matcha in a bamboo cup",
            "phrase": "まっちゃを たけの うつわで おねがいします。",
            "meaning": "Matcha in a bamboo cup, please."
          }
        ],
        "details": [
          "Take the ¥900 matcha break in the grove. Leave by 10:23 for the citybound bus stop by 10:31."
        ],
        "links": [
          {
            "label": "Farm hours",
            "url": "https://www.wakayamafarm.com/"
          }
        ]
      },
      {
        "time": "≈10:23–10:31",
        "title": "Wakayama Farm → citybound bus stop",
        "mode": "Walk (5–8 min)",
        "status": "Planned",
        "details": [
          "Wakayama Farm → Wakayama Farm, citybound stop Check the Utsunomiya-bound bus sign."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E8%8B%A5%E7%AB%B9%E3%81%AE%E6%9D%9C+%E8%8B%A5%E5%B1%B1%E8%BE%B2%E5%A0%B4%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E8%8B%A5%E7%AB%B9%E3%81%AE%E6%9D%9C%E8%8B%A5%E5%B1%B1%E8%BE%B2%E5%A0%B4+%E3%83%90%E3%82%B9%E5%81%9C%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "10:41–11:02",
        "title": "Wakayama Farm → Tobu-Ekimae",
        "mode": "Bus",
        "status": "Planned",
        "details": [
          "Take Kanto bus 01 toward Utsunomiya. Get off at Tobu-Ekimae at 11:02 for the 11:20 train.",
          "Still on the way to Tobu-Ekimae at 11:05? Stay aboard to JR Utsunomiya. Take the 11:52 from platform 7 via Oyama for Ashikaga at 13:42."
        ],
        "links": [
          {
            "label": "Later trains via Oyama",
            "url": "#dec-26-notes-5"
          },
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E8%8B%A5%E7%AB%B9%E3%81%AE%E6%9D%9C%E8%8B%A5%E5%B1%B1%E8%BE%B2%E5%A0%B4%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&destination=%E6%9D%B1%E6%AD%A6%E9%A7%85%E5%89%8D%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈11:02–11:17",
        "title": "Tobu-Ekimae → Tobu-Utsunomiya platform",
        "mode": "Walk (12–15 min)",
        "status": "Planned",
        "details": [
          "Walk about 300 m straight to Tobu-Utsunomiya and follow the platform signs. Aim to reach the platform by 11:17."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E6%9D%B1%E6%AD%A6%E9%A7%85%E5%89%8D+%E3%83%90%E3%82%B9%E5%81%9C%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=%E6%9D%B1%E6%AD%A6%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "11:20–11:55",
        "title": "Tobu-Utsunomiya → Shin-Tochigi",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Tobu-Utsunomiya → Shin-Tochigi on the Tobu Utsunomiya Line. Check the board and reach the platform by 11:17."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tobu-Utsunomiya%20Station%2C%20Utsunomiya%2C%20Tochigi%2C%20Japan&destination=Shin-Tochigi%20Station%2C%20Tochigi%20City%2C%20Tochigi%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈11:55–11:58",
        "title": "Shin-Tochigi same-island transfer",
        "mode": "Walk (1–3 min)",
        "status": "Planned",
        "details": [
          "Shin-Tochigi → Shin-Tochigi, Tobu Nikkō Line platform Change across the same island."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.tobu.co.jp/railway/guide/station/insidemap/3116/"
          }
        ]
      },
      {
        "time": "12:00–12:03",
        "title": "Shin-Tochigi → Tobu Tochigi",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Shin-Tochigi → Tobu Tochigi on the Tobu Nikkō Line. Change to JR at Tochigi."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Shin-Tochigi%20Station%2C%20Tochigi%20City%2C%20Tochigi%2C%20Japan&destination=Tochigi%20Station%2C%20Tochigi%20City%2C%20Tochigi%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈12:03–12:11",
        "title": "Tobu Tochigi → JR Tochigi platform",
        "mode": "Walk (5–8 min)",
        "status": "Planned",
        "details": [
          "Exit Tobu, enter JR and check the Ryōmō Line board. The walk takes 5–8 minutes of the 10-minute connection. If you miss the 12:13, the next listed train leaves at 13:13."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/1056.html"
          }
        ]
      },
      {
        "time": "12:13–12:42",
        "title": "JR Tochigi → JR Ashikaga",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "JR Tochigi → JR Ashikaga on the Ryōmō Line toward Takasaki."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Tochigi%20Station%2C%20Tochigi%20City%2C%20Tochigi%2C%20Japan&destination=JR%20Ashikaga%20Station%2C%20Ashikaga%2C%20Tochigi%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Walking directions",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Ashikaga+Station+Tochigi&destination=%E3%82%81%E3%82%93%E5%89%B2%E7%83%B9+%E3%81%AA%E3%81%8B%E5%B7%9D+%E8%B6%B3%E5%88%A9%E5%B8%82&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈12:45–13:00",
        "title": "JR Ashikaga North Exit → Nakagawa",
        "mode": "Walk (10–15 min)",
        "status": "Planned",
        "details": [
          "Take the North Exit for Men Kappou Nakagawa. If you arrive on the later train at 13:42, walk straight to Dainichi Chaya for lunch."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Ashikaga+Station+North+Exit%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E3%82%81%E3%82%93%E5%89%B2%E7%83%B9+%E3%81%AA%E3%81%8B%E5%B7%9D%2C+%E9%80%9A2-2659%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Direct to Dainichi Chaya",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Ashikaga+Station+North+Exit%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E5%A4%A7%E6%97%A5%E8%8C%B6%E5%B1%8B%2C+%E9%91%81%E9%98%BF%E5%AF%BA%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "13:00",
        "title": "Herring soba at Nakagawa",
        "mode": "Lunch",
        "status": "Planned",
        "orders": [
          {
            "label": "Nakagawa · herring soba",
            "phrase": "にしんそばを 一つ おねがいします。",
            "meaning": "One herring soba, please."
          },
          {
            "label": "Dainichi Chaya backup · potato yakisoba and onion shumai",
            "phrase": "ポテト入りの やきそばと、あしかがシュウマイを おねがいします。",
            "meaning": "Potato yakisoba and Ashikaga onion shumai, please."
          }
        ],
        "details": [
          "Order the herring soba at Nakagawa, a favorite of local poet Mitsuo Aida. If Nakagawa is full, continue to Dainichi Chaya for potato yakisoba and onion shumai."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Ashikaga+Station+North+Exit%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E3%82%81%E3%82%93%E5%89%B2%E7%83%B9+%E3%81%AA%E3%81%8B%E5%B7%9D%2C+%E9%80%9A2-2659%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Dainichi Chaya",
            "url": "https://tabelog.com/tochigi/A0902/A090202/9012705/"
          },
          {
            "label": "Tabelog",
            "url": "https://tabelog.com/tochigi/A0902/A090202/9001723/"
          }
        ]
      },
      {
        "time": "≈13:55–14:05",
        "title": "Nakagawa → Dainichi Chaya",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Nakagawa → Dainichi Chaya Tea break inside the Bannaji temple grounds."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%82%81%E3%82%93%E5%89%B2%E7%83%B9+%E3%81%AA%E3%81%8B%E5%B7%9D%2C+%E9%80%9A2-2659%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E5%A4%A7%E6%97%A5%E8%8C%B6%E5%B1%8B%2C+%E9%91%81%E9%98%BF%E5%AF%BA%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "14:05–14:30",
        "title": "Tea and restroom at Dainichi Chaya",
        "mode": "Tea / Restroom",
        "status": "Planned",
        "orders": [
          {
            "label": "Dainichi Chaya · tea",
            "phrase": "お茶を おねがいします。",
            "meaning": "Tea, please."
          },
          {
            "label": "Dainichi Chaya · potato yakisoba and onion shumai",
            "phrase": "ポテト入りの やきそばと、あしかがシュウマイを おねがいします。",
            "meaning": "Potato yakisoba and Ashikaga onion shumai, please."
          }
        ],
        "details": [
          "Tea and restroom break at Dainichi Chaya, in the Bannaji temple grounds. If you ate lunch here, stay and rest."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%82%81%E3%82%93%E5%89%B2%E7%83%B9+%E3%81%AA%E3%81%8B%E5%B7%9D%2C+%E9%80%9A2-2659%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E5%A4%A7%E6%97%A5%E8%8C%B6%E5%B1%8B%2C+%E9%91%81%E9%98%BF%E5%AF%BA%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈14:30–14:33",
        "title": "Dainichi Chaya → Bannaji temple hall",
        "mode": "Walk (1–3 min)",
        "status": "Planned",
        "details": [
          "Dainichi Chaya → Bannaji temple hall Explore the temple before the school visit."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%A4%A7%E6%97%A5%E8%8C%B6%E5%B1%8B%2C+%E9%91%81%E9%98%BF%E5%AF%BA%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E9%91%81%E9%98%BF%E5%AF%BA+%E6%9C%AC%E5%A0%82%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈14:50–15:00",
        "title": "Bannaji → Ashikaga Gakkō",
        "mode": "Walk (5–10 min)",
        "status": "Optional",
        "details": [
          "Walk to Ashikaga Gakkō for the 15:10 library exhibit. If running late, skip the school and walk directly to JR Ashikaga for the 16:16 train."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%91%81%E9%98%BF%E5%AF%BA+%E6%9C%AC%E5%A0%82%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E5%8F%B2%E8%B7%A1%E8%B6%B3%E5%88%A9%E5%AD%A6%E6%A0%A1%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Direct to JR Ashikaga",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%91%81%E9%98%BF%E5%AF%BA+%E6%9C%AC%E5%A0%82%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=JR+Ashikaga+Station+North+Exit%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "15:00",
        "title": "Ashikaga Gakkō and library exhibition",
        "mode": "Visit",
        "status": "Optional",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Ashikaga Gakkō adult admission",
            "phrase": "入場けんを 大人 1まい おねがいします。",
            "meaning": "One adult entry ticket, please."
          }
        ],
        "details": [
          "Ashikaga Gakkō, ¥480. Visit the library exhibit on Japan in early Chinese texts, 15:10–15:35. The Hōjō interior and part of the south-garden path are closed.",
          "If running late, skip the school. Leave by 15:45 to reach JR platform 1 by 16:00 for the 16:16 train. The backup leaves at 16:56."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%91%81%E9%98%BF%E5%AF%BA+%E6%9C%AC%E5%A0%82%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E5%8F%B2%E8%B7%A1%E8%B6%B3%E5%88%A9%E5%AD%A6%E6%A0%A1%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "library exhibit",
            "url": "https://www.city.ashikaga.tochigi.jp/education/000031/001162/p008871.html"
          },
          {
            "label": "School notice",
            "url": "https://www.city.ashikaga.tochigi.jp/education/000031/"
          }
        ]
      },
      {
        "time": "≈15:45–16:00",
        "title": "Ashikaga Gakkō → JR Ashikaga platform 1",
        "mode": "Walk (10–15 min)",
        "status": "Planned",
        "details": [
          "Ashikaga Gakkō → JR Ashikaga P1 Walk back via the North Exit."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%8F%B2%E8%B7%A1%E8%B6%B3%E5%88%A9%E5%AD%A6%E6%A0%A1%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=JR+Ashikaga+Station+North+Exit%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "16:16–16:22",
        "title": "JR Ashikaga → Ashikaga Flower Park",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "JR Ashikaga P1 → Ashikaga Flower Park on the Ryōmō Line toward Oyama. Ryomo Line for Oyama"
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR%20Ashikaga%20Station%2C%20Ashikaga%2C%20Tochigi%2C%20Japan&destination=Ashikaga%20Flower%20Park%20Station%2C%20Ashikaga%2C%20Tochigi%2C%20Japan&travelmode=transit"
          },
          {
            "label": "Ryomo Line for Oyama",
            "url": "https://timetables.jreast.co.jp/en/2612/train/010/012431.html"
          }
        ]
      },
      {
        "time": "≈16:22–16:27",
        "title": "Flower Park Station → West Gate",
        "mode": "Walk (3–5 min)",
        "status": "Planned",
        "details": [
          "Flower Park Station → Flower Park West Gate Follow entrance signs. Lights from about 16:30."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%81%82%E3%81%97%E3%81%8B%E3%81%8C%E3%83%95%E3%83%A9%E3%83%AF%E3%83%BC%E3%83%91%E3%83%BC%E3%82%AF%E9%A7%85%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E3%81%82%E3%81%97%E3%81%8B%E3%81%8C%E3%83%95%E3%83%A9%E3%83%AF%E3%83%BC%E3%83%91%E3%83%BC%E3%82%AF+%E8%A5%BF%E3%82%B2%E3%83%BC%E3%83%88%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈16:30",
        "title": "Flower Fantasy wisteria lights",
        "mode": "Visit",
        "status": "Planned",
        "orderAction": "Ask in Japanese",
        "orders": [
          {
            "label": "Ashikaga Flower Park evening admission",
            "phrase": "夜の にゅうえんけんを 大人 1まい おねがいします。",
            "meaning": "One adult evening admission ticket, please."
          }
        ],
        "details": [
          "See the wisteria lights at Flower Fantasy from about 16:30. Evening entry 15:30–21:30. ¥1,450 in advance at 7-Eleven or Lawson, ¥1,500 at the gate. Event"
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%81%82%E3%81%97%E3%81%8B%E3%81%8C%E3%83%95%E3%83%A9%E3%83%AF%E3%83%BC%E3%83%91%E3%83%BC%E3%82%AF%E9%A7%85%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E3%81%82%E3%81%97%E3%81%8B%E3%81%8C%E3%83%95%E3%83%A9%E3%83%AF%E3%83%BC%E3%83%91%E3%83%BC%E3%82%AF+%E8%A5%BF%E3%82%B2%E3%83%BC%E3%83%88%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          },
          {
            "label": "Event",
            "url": "https://www.ashikaga.co.jp/flowerfantasy_special2026/jp/index.html"
          }
        ]
      },
      {
        "time": "≈17:00–17:20",
        "progressTime": "≈17:10–17:30",
        "title": "West Gate → Wisteria restaurant",
        "mode": "Walk (10–20 min)",
        "status": "Planned",
        "details": [
          "Follow the illuminated route to the Flower Stage. Join the Wisteria line by 17:20 to allow 60–75 minutes for the queue and dinner before the drone show."
        ],
        "links": [
          {
            "label": "Park",
            "url": "https://www.ashikaga.co.jp/guide/"
          }
        ]
      },
      {
        "time": "17:20",
        "progressTime": "17:30",
        "title": "Dinner at Wisteria",
        "mode": "Dinner",
        "status": "Planned",
        "orders": [
          {
            "label": "Wisteria · Shimotsuke beef hamburg steak",
            "phrase": "しもつけぎゅうの ハンバーグを、トリュフソースで おねがいします。",
            "meaning": "The Shimotsuke beef hamburg steak with truffle sauce, please."
          },
          {
            "label": "Wisteria · black-truffle omelet rice gratin",
            "phrase": "黒トリュフの オムドリアを おねがいします。",
            "meaning": "The black-truffle omelet rice gratin, please."
          },
          {
            "label": "Soup & Food Corner backup · Sano ramen",
            "phrase": "さのラーメンを 一つ おねがいします。",
            "meaning": "One Sano ramen, please."
          }
        ],
        "details": [
          "At Wisteria opposite the Flower Stage, choose Shimotsuke beef hamburg steak (¥2,420) or black-truffle omelet rice gratin (¥1,958).",
          "Still waiting at 17:50? Get Sano ramen at the Soup & Food Corner near the Main Gate, ¥850. Leave dinner by 18:35 for the drone viewing area."
        ],
        "links": [
          {
            "label": "Park menu",
            "url": "https://www.ashikaga.co.jp/guide/restaurant.php"
          },
          {
            "label": "Park",
            "url": "https://www.ashikaga.co.jp/guide/"
          }
        ]
      },
      {
        "time": "≈18:35–18:50",
        "title": "Wisteria → drone viewing area",
        "mode": "Walk (5–15 min)",
        "status": "Conditional",
        "details": [
          "Wisteria → drone viewing area Follow staff directions. 19:00 show, weather permitting."
        ],
        "links": [
          {
            "label": "Park",
            "url": "https://www.ashikaga.co.jp/guide/"
          }
        ]
      },
      {
        "time": "18:50",
        "title": "Ashikaga Flower Park drone show",
        "mode": "Drone show",
        "status": "Conditional",
        "details": [
          "Find a spot by 18:50 for the 19:00 show with 600 drones, weather permitting. Take the 19:50 train afterward. For cancellation or an early return, leave by 18:50 for 19:18 → Oyama 19:53, then 20:10 → Utsunomiya 20:36."
        ],
        "links": [
          {
            "label": "Ashikaga drone schedule",
            "url": "https://www.ashikaga.co.jp/sp/news/details.php?id=875&type=news"
          },
          {
            "label": "Park",
            "url": "https://www.ashikaga.co.jp/guide/"
          }
        ]
      },
      {
        "time": "≈19:20–19:35",
        "title": "Drone viewing area → West Gate",
        "mode": "Walk (5–15 min)",
        "status": "Conditional",
        "details": [
          "Flower Park drone viewing area → Flower Park West Gate Leave after the show. Allow time for the 19:50 train."
        ],
        "links": [
          {
            "label": "Park",
            "url": "https://www.ashikaga.co.jp/guide/"
          }
        ]
      },
      {
        "time": "≈19:35–19:40",
        "title": "West Gate → Ashikaga Flower Park Station",
        "mode": "Walk (3–5 min)",
        "status": "Planned",
        "details": [
          "Flower Park West Gate → Ashikaga Flower Park Station Allow extra time for post-show crowds."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%81%82%E3%81%97%E3%81%8B%E3%81%8C%E3%83%95%E3%83%A9%E3%83%AF%E3%83%BC%E3%83%91%E3%83%BC%E3%82%AF+%E8%A5%BF%E3%82%B2%E3%83%BC%E3%83%88%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E3%81%82%E3%81%97%E3%81%8B%E3%81%8C%E3%83%95%E3%83%A9%E3%83%AF%E3%83%BC%E3%83%91%E3%83%BC%E3%82%AF%E9%A7%85%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "19:50–20:28",
        "title": "Ashikaga Flower Park → Oyama",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Take the JR Ryōmō Line to Oyama platform 8. If crowds delay you, the next listed train leaves at 20:22. Check the board at Oyama for the next Utsunomiya train."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Ashikaga%20Flower%20Park%20Station%2C%20Ashikaga%2C%20Tochigi%2C%20Japan&destination=Oyama%20Station%2C%20Oyama%2C%20Tochigi%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈20:28–20:38",
        "title": "Oyama platform 8 → Utsunomiya Line platform",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Oyama P8 → Oyama, JR Utsunomiya Line platform Check the departure board. Allow 17 minutes."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/401.html"
          }
        ]
      },
      {
        "time": "20:45–21:13",
        "title": "Oyama → Utsunomiya",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Oyama → Utsunomiya P8 by JR local after a 17-minute connection."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Oyama%20Station%2C%20Oyama%2C%20Tochigi%2C%20Japan&destination=JR%20Utsunomiya%20Station%2C%20Utsunomiya%2C%20Tochigi%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈21:13–21:15",
        "title": "Utsunomiya platform 8 → West Exit",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "Utsunomiya P8 → JR Utsunomiya West Exit Follow the West Exit signs."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/248.html"
          }
        ]
      },
      {
        "time": "≈21:15–21:25",
        "title": "JR Utsunomiya West Exit → Smile Hotel",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "JR Utsunomiya West Exit → Smile Hotel."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Utsunomiya+Station+West+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=Smile+Hotel+Utsunomiya+Nishiguchi+Ekimae%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "21:25–21:55",
        "title": "Hotel shower and clothes for tomorrow",
        "mode": "Shower",
        "status": "Planned",
        "details": [
          "Hotel shower and clothes for tomorrow. If you returned early, use 21:05–21:35."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Utsunomiya+Station+West+Exit%2C+Utsunomiya%2C+Tochigi%2C+Japan&destination=Smile+Hotel+Utsunomiya+Nishiguchi+Ekimae%2C+Utsunomiya%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      }
    ],
    "notes": [
      {
        "title": "Farm pass, admission and official park tickets",
        "items": [
          "08:25 — Wakayama Farm bus and entry pass, ¥1,720. The tourist office opens at 08:30, so ask on Dec 23 for a pass dated Dec 26. If advance purchase is unavailable, take the 08:25 bus and pay the bus fare and farm admission separately.",
          "15:00 — Ashikaga Gakkō, ¥480 Optional. Pay on site. School access",
          "16:22 — Ashikaga Flower Park lights ¥1,450 ahead at 7-Eleven or Lawson. Gate ¥1,500. Lawson evening ticket",
          "Dec 26, evening · Ashikaga Flower Park. Buy an evening ticket after arrival at a Lawson or 7-Eleven before your visit, or pay ¥1,500 at the gate. The advance adult fare is ¥1,450. For Lawson, use L-code 34459. Lawson ticket Flower Park event",
          "Lawson L-code 34459 is the published ticket event code. The evening ticket is ¥1,450 in advance or ¥1,500 at the gate."
        ],
        "links": [
          {
            "label": "Pass details",
            "url": "https://www.kantobus.co.jp/topics/topics.php?id=1464"
          },
          {
            "label": "School access",
            "url": "https://www.city.ashikaga.tochigi.jp/education/000031/"
          },
          {
            "label": "Lawson evening ticket",
            "url": "https://l-tike.com/order/?gLcode=34459"
          },
          {
            "label": "Flower Park event",
            "url": "https://www.ashikaga.co.jp/flowerfantasy_special2026/jp/"
          }
        ]
      },
      {
        "title": "Lunch, tea and snack options",
        "items": [
          "13:00 — Men Kappou Nakagawa Walk in after the 12:42 JR arrival; bring cash.",
          "If Nakagawa is full. When the wait is over 15–20 min or soba has sold out, walk about 5 min to Dainichi Chaya inside Bannaji. It normally serves until 16:00. Hours",
          "Ashikaga snack. At Bannaji, look for Dainichi Chaya’s potato yakisoba (about ¥500) and onion shumai (about ¥250). Cash. Tabelog",
          "See the bamboo groves on Wakayama Farm’s site"
        ],
        "links": [
          {
            "label": "Hours",
            "url": "https://www.ashikaga-kankou.jp/eat/dainichijaya"
          },
          {
            "label": "Tabelog",
            "url": "https://tabelog.com/tochigi/A0902/A090202/9012705/"
          },
          {
            "label": "See the bamboo groves on Wakayama Farm’s site",
            "url": "https://www.wakayamafarm.com/en"
          }
        ]
      },
      {
        "title": "Dinner, drone show and early-return backup",
        "items": [
          "17:20 — Join the line at Wisteria opposite the Flower Stage for local Shimotsuke beef.",
          "Dinner backup — Soup & Food Corner. Inside the Main Gate, on the right as you enter. Check service on arrival and allow time to find a viewing spot by 18:50. If leaving before the show, take 19:18 → Oyama 19:53 and 20:10 → Utsunomiya 20:36. Menu Drone show",
          "Wisteria. The park restaurant takes evening walk-ins. Allow 60–75 minutes from joining the line to finishing dinner. Head for the station by 18:50 if taking the first train. Wisteria on Tabelog",
          "19:00 · Ashikaga Flower Park drone show. Dec 26 is the first night of the revised program. Watch for the giant wisteria and flower blossoms formed by 600 drones. The park may change the time or cancel for weather. Park program",
          "Dec 26 · Ashikaga Gakkō and Flower Park. At 15:10, visit the school library’s exhibition on Japan in early Chinese texts. At the park, find a spot by 18:50 for the 19:00 wisteria-themed show with 600 drones, weather permitting. Your return train leaves at 19:50. Library exhibition Drone show",
          "Early return platforms from the rail overview: arrive at Oyama P8 and check P9 or P10 for the 20:10 Utsunomiya train."
        ],
        "links": [
          {
            "label": "Menu",
            "url": "https://www.ashikaga.co.jp/guide/restaurant.php"
          },
          {
            "label": "Drone show",
            "url": "https://www.ashikaga.co.jp/sp/news/details.php?id=875&type=news"
          },
          {
            "label": "Wisteria on Tabelog",
            "url": "https://tabelog.com/en/tochigi/A0902/A090202/9005859/"
          },
          {
            "label": "Library exhibition",
            "url": "https://www.city.ashikaga.tochigi.jp/education/000031/001162/p008871.html"
          }
        ]
      },
      {
        "title": "Tobu transfer, timetables and budget",
        "items": [
          "Tobu to JR. Allow 18 min from bus to Tobu, 5 min across the island at Shin-Tochigi and 10 min between gates at Tochigi. Route alternatives",
          "Tickets and timetables Farm bus pass · Farm stop timetable · Ryomo Line · Advance tickets · School roof work · West Exit bays · 11:52 to Oyama · Oyama station map · Farm bus to JR · Tobu station access · 11:20 Tobu · 12:00 Tobu · 12:13 JR · Shin-Tochigi · Tochigi gates",
          "Dec 26 estimate ¥10,300–¥12,000 for the farm, trains, park lights, soba lunch and an early dinner. Allow up to ¥3,000 extra if choosing a premium lunch."
        ],
        "links": [
          {
            "label": "Farm bus pass",
            "url": "https://www.kantobus.co.jp/topics/topics.php?id=1464"
          },
          {
            "label": "Farm stop timetable",
            "url": "https://www.navitime.co.jp/diagram/bus/00381898/00051909/0/"
          },
          {
            "label": "Ryomo Line",
            "url": "https://timetables.jreast.co.jp/en/2612/train/020/023881.html"
          },
          {
            "label": "Advance tickets",
            "url": "https://www.ashikaga.co.jp/news/details.php?id=679"
          },
          {
            "label": "School roof work",
            "url": "https://www.city.ashikaga.tochigi.jp/education/000031/"
          },
          {
            "label": "West Exit bays",
            "url": "https://www.kantobus.co.jp/route/route.html"
          },
          {
            "label": "11:52 to Oyama",
            "url": "https://timetables.jreast.co.jp/en/2612/train/035/036031.html"
          },
          {
            "label": "Oyama station map",
            "url": "https://www.jreast.co.jp/estation/stations/401.html"
          },
          {
            "label": "Farm bus to JR",
            "url": "https://www.navitime.co.jp/diagram/stops/00051909/2ae3005e/?day=26&month=12&node=00381898&year=2026"
          },
          {
            "label": "Tobu station access",
            "url": "https://www.tobu.co.jp/railway/guide/station/info/4112.html"
          },
          {
            "label": "11:20 Tobu",
            "url": "https://transit.yahoo.co.jp/timetable/21797/2750/115965?hh=11&kind=2&mm=20"
          },
          {
            "label": "12:00 Tobu",
            "url": "https://transit.yahoo.co.jp/timetable/21781/2740?kind=2"
          },
          {
            "label": "12:13 JR",
            "url": "https://timetables.jreast.co.jp/en/2612/train/045/049411.html"
          },
          {
            "label": "Shin-Tochigi",
            "url": "https://www.ecomo-rakuraku.jp/en/station/Shin-Tochigi/"
          },
          {
            "label": "Tochigi gates",
            "url": "https://www.jreast.co.jp/estation/stations/1056.html"
          }
        ]
      },
      {
        "title": "Later JR route via Oyama",
        "items": [
          "Later JR route — Alternative via Oyama. Stay on bus 01 to JR Utsunomiya 11:15. Take 11:52 P7 → Oyama 12:23, then 13:02 P8 → JR Ashikaga 13:42 (¥1,221 by IC). Walk to Nakagawa about 13:55, or go directly to Dainichi Chaya.",
          "Utsunomiya → Oyama Dec 26 · Sat · Full timetable",
          "Late farm bus backup. 11:52, platform 7 → 12:23. Koganei-only services excluded.",
          "04:00 hour — 04:37",
          "05:00 hour — 05:15, 05:40, 05:58",
          "06:00 hour — 06:14, 06:33, 06:49",
          "07:00 hour — 07:02, 07:18, 07:37, 07:45",
          "08:00 hour — 08:07, 08:21, 08:29, 08:36, 08:55",
          "09:00 hour — 09:23, 09:38, 09:56",
          "10:00 hour — 10:06, 10:21, 10:35, 10:45",
          "11:00 hour — 11:03, 11:19, 11:35, 11:52",
          "12:00 hour — 12:12, 12:35, 12:55",
          "13:00 hour — 13:18, 13:33, 13:48",
          "14:00 hour — 14:16, 14:35, 14:54",
          "15:00 hour — 15:12, 15:34, 15:54",
          "16:00 hour — 16:12, 16:37, 16:57",
          "17:00 hour — 17:15, 17:35, 17:56",
          "18:00 hour — 18:15, 18:36, 18:59",
          "19:00 hour — 19:13, 19:30, 19:42, 19:59",
          "20:00 hour — 20:22, 20:37, 20:47",
          "21:00 hour — 21:09, 21:35, 21:49",
          "22:00 hour — 22:18, 22:42",
          "Oyama → JR Ashikaga Dec 26 · Sat · Full timetable",
          "Late farm bus backup. 13:02, platform 8 → 13:42.",
          "Departures — 05:53, 06:30, 07:00, 07:18, 07:36, 08:09, 08:56, 09:28, 10:13, 11:02, 12:02, 13:02, 14:02, 15:02, 16:02, 16:45, 17:25, 18:00, 18:30, 19:01, 19:32, 20:06, 20:45, 21:30, 22:15, 23:12"
        ],
        "links": [
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0248/0248061.html"
          },
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0401/0401061.html"
          }
        ]
      },
      {
        "title": "Farm bus departures",
        "items": [
          "To the farm, use route 52, 56 or 58. Return on route 01.",
          "JR Utsunomiya → Wakayama Farm",
          "Depart 07:10 · Arrive 07:34 · Bus 56",
          "Depart 07:48 · Arrive 08:12 · Bus 52",
          "Depart 08:25 · Arrive 08:49 · Bus 56",
          "Depart 09:00 · Arrive 09:24 · Bus 52",
          "Depart 09:30 · Arrive 09:54 · Bus 52",
          "Depart 10:00 · Arrive 10:24 · Bus 56",
          "Depart 10:30 · Arrive 10:54 · Bus 52",
          "Depart 11:00 · Arrive 11:24 · Bus 52",
          "Depart 11:25 · Arrive 11:49 · Bus 56",
          "Depart 11:50 · Arrive 12:14 · Bus 52",
          "Depart 12:15 · Arrive 12:39 · Bus 52",
          "Depart 12:40 · Arrive 13:04 · Bus 56",
          "Depart 13:05 · Arrive 13:29 · Bus 52",
          "Depart 13:30 · Arrive 13:54 · Bus 56",
          "Depart 13:55 · Arrive 14:19 · Bus 52",
          "Depart 14:20 · Arrive 14:44 · Bus 52",
          "Depart 14:45 · Arrive 15:09 · Bus 56",
          "Depart 15:10 · Arrive 15:34 · Bus 58",
          "Depart 15:35 · Arrive 15:59 · Bus 56",
          "Depart 16:00 · Arrive 16:24 · Bus 52",
          "Depart 16:25 · Arrive 16:49 · Bus 56",
          "Depart 16:50 · Arrive 17:17 · Bus 58",
          "Depart 17:15 · Arrive 17:39 · Bus 52",
          "Depart 17:40 · Arrive 18:04 · Bus 56",
          "Depart 18:05 · Arrive 18:29 · Bus 52",
          "Depart 18:30 · Arrive 18:54 · Bus 56",
          "Depart 18:55 · Arrive 19:19 · Bus 58",
          "Depart 19:25 · Arrive 19:49 · Bus 52",
          "Depart 19:55 · Arrive 20:16 · Bus 56",
          "Depart 20:25 · Arrive 20:49 · Bus 52",
          "Depart 20:55 · Arrive 21:16 · Bus 58",
          "Depart 22:00 · Arrive 22:20 · Bus 52",
          "Wakayama Farm → Tobu-Ekimae",
          "Depart 06:01 · Arrive 06:21",
          "Depart 06:38 · Arrive 06:57",
          "Depart 07:09 · Arrive 07:30",
          "Depart 07:38 · Arrive 07:58",
          "Depart 08:08 · Arrive 08:28",
          "Depart 08:33 · Arrive 08:53",
          "Depart 08:58 · Arrive 09:18",
          "Depart 09:23 · Arrive 09:43",
          "Depart 09:48 · Arrive 10:08",
          "Depart 10:13 · Arrive 10:33",
          "Depart 10:41 · Arrive 11:02",
          "Depart 11:03 · Arrive 11:23",
          "Depart 11:28 · Arrive 11:48",
          "Depart 11:53 · Arrive 12:13",
          "Depart 12:18 · Arrive 12:38",
          "Depart 12:46 · Arrive 13:07",
          "Depart 13:08 · Arrive 13:28",
          "Depart 13:33 · Arrive 13:53",
          "Depart 14:01 · Arrive 14:22",
          "Depart 14:23 · Arrive 14:43",
          "Depart 14:48 · Arrive 15:08",
          "Depart 15:13 · Arrive 15:33",
          "Depart 15:38 · Arrive 15:58",
          "Depart 16:03 · Arrive 16:23",
          "Depart 16:28 · Arrive 16:49",
          "Depart 16:53 · Arrive 17:13",
          "Depart 17:18 · Arrive 17:39",
          "Depart 17:48 · Arrive 18:08",
          "Depart 18:08 · Arrive 18:28",
          "Depart 18:41 · Arrive 19:01",
          "Depart 19:24 · Arrive 19:43",
          "Depart 20:16 · Arrive 20:36",
          "Look for “Wakatake no Mori Wakayama Nojo” on the farm stop sign.",
          "Stops on your planned rides Outward timetable Return timetable"
        ],
        "links": [
          {
            "label": "Outward timetable",
            "url": "https://kantobus.info/fromto/result/?from_type=B&from_no=1&to_type=B&to_no=1871&week=2"
          },
          {
            "label": "Return timetable",
            "url": "https://kantobus.info/fromto/result/?from_type=B&from_no=1871&to_type=B&to_no=28&week=2"
          }
        ]
      },
      {
        "title": "Farm bus stop-by-stop schedules",
        "items": [
          "08:25 · JR Utsunomiya → Wakayama Farm",
          "08:25 — JR Utsunomiya West Exit",
          "08:25 — Kamigawara",
          "08:26 — Daikuchō",
          "08:27 — Miyajimachō Jūmonji",
          "08:28 — Babachō",
          "08:29 — Kenchō-mae",
          "08:30 — Tōbu-Ekimae",
          "08:32 — Denmachō",
          "08:33 — Saibansho-mae",
          "08:34 — Shinkawa",
          "08:35 — Sakura Shōgakkō Iriguchi",
          "08:36 — Sakura-dōri Jūmonji",
          "08:36 — Bunsei Joshi-kō Iriguchi",
          "08:37 — Sakura 4-chōme",
          "08:38 — Tomatsuri 1-chōme",
          "08:39 — Niratsuka Kaidō Iriguchi",
          "08:40 — Bussho Gonen-kai Iriguchi",
          "08:40 — Taiikukan-mae",
          "08:40 — Tochigi Iryō Center-mae",
          "08:41 — Nakatomatsuri",
          "08:42 — Nagaoka Kaidō Iriguchi",
          "08:43 — Kamitomatsuri-shō Iriguchi",
          "08:44 — Hosoya Shindōguchi",
          "08:45 — Kamitomatsuri 4-chōme",
          "08:46 — Bunsei Daigaku-mae",
          "08:47 — Tochigi Danjo Kyōdō Sankaku Center",
          "08:48 — Bentenbashi",
          "08:49 — Nozawa Tera-mae",
          "08:49 — Wakatake no Mori Wakayama Nōjō",
          "10:41 · Wakayama Farm → JR Utsunomiya West Exit",
          "10:41 — Wakatake no Mori Wakayama Nōjō",
          "10:42 — Nozawa Tera-mae",
          "10:43 — Bentenbashi",
          "10:44 — Tochigi Danjo Kyōdō Sankaku Center",
          "10:44 — Bunsei Daigaku-mae",
          "10:45 — Kamitomatsuri 4-chōme",
          "10:46 — Hosoya Shindōguchi",
          "10:47 — Kamitomatsuri-shō Iriguchi",
          "10:48 — Nagaoka Kaidō Iriguchi",
          "10:49 — Nakatomatsuri",
          "10:50 — Tochigi Iryō Center-mae",
          "10:51 — Taiikukan-mae",
          "10:52 — Niratsuka Kaidō Iriguchi",
          "10:53 — Tomatsuri 1-chōme",
          "10:54 — Sakura 4-chōme",
          "10:55 — Bunsei Joshi-kō Iriguchi",
          "10:57 — Sakura-dōri Jūmonji",
          "10:58 — Sakura Shōgakkō Iriguchi",
          "10:59 — Shinkawa",
          "11:00 — Saibansho-mae",
          "11:01 — Denmachō",
          "11:02 — Tōbu-Ekimae",
          "11:03 — Kenchō-mae",
          "11:04 — Babachō",
          "11:05 — Miyajimachō Jūmonji",
          "11:06 — Daikuchō",
          "11:07 — Kamigawara (Ōdōri)",
          "11:11 — Miyanohashi",
          "11:15 — JR Utsunomiya West Exit",
          "All departures Outward stop list Return stop list"
        ],
        "links": [
          {
            "label": "Outward stop list",
            "url": "https://www.navitime.co.jp/diagram/stops/00051909/aae30010/?node=00062614&year=2026&month=12&day=26"
          },
          {
            "label": "Return stop list",
            "url": "https://www.navitime.co.jp/diagram/stops/00051909/2ae3005e/?node=00381898&year=2026&month=12&day=26"
          }
        ]
      },
      {
        "title": "Rail departures to Ashikaga and Flower Park",
        "items": [
          "Tobu-Utsunomiya → Shin-Tochigi Dec 26 · Sat · Full timetable",
          "Main route to reach Ashikaga before the lunch rush ends. The 11:20 Tobu arrives at Shin-Tochigi at 11:55.",
          "04:00 hour — 04:55",
          "05:00 hour — 05:39",
          "06:00 hour — 06:04, 06:21, 06:38",
          "07:00 hour — 07:02, 07:22, 07:41",
          "08:00 hour — 08:00, 08:19, 08:36, 08:53",
          "09:00 hour — 09:17, 09:53",
          "10:00 hour — 10:20, 10:49",
          "11:00 hour — 11:20, 11:50",
          "12:00 hour — 12:20, 12:50",
          "13:00 hour — 13:20, 13:50",
          "14:00 hour — 14:20, 14:50",
          "15:00 hour — 15:10, 15:39",
          "16:00 hour — 16:02, 16:26, 16:47",
          "17:00 hour — 17:07, 17:26, 17:48",
          "18:00 hour — 18:11, 18:33, 18:53",
          "19:00 hour — 19:12, 19:35",
          "20:00 hour — 20:09, 20:39",
          "21:00 hour — 21:04, 21:32",
          "22:00 hour — 22:17",
          "23:00 hour — 23:07",
          "Shin-Tochigi → Tochigi Dec 26 · Sat · Full timetable",
          "The 12:00 uses the same island at Shin-Tochigi. Allow 10 min at Tochigi to exit Tobu and enter JR.",
          "04:00 hour — 04:58",
          "05:00 hour — 05:19, 05:32, 05:39, 05:42, 05:52",
          "06:00 hour — 06:12, 06:32, 06:45",
          "07:00 hour — 07:00, 07:12, 07:38, 07:50",
          "08:00 hour — 08:00, 08:16, 08:43",
          "09:00 hour — 09:10, 09:30, 09:56",
          "10:00 hour — 10:30, 10:57",
          "11:00 hour — 11:24",
          "12:00 hour — 12:00, 12:30",
          "13:00 hour — 13:00, 13:30, 13:55",
          "14:00 hour — 14:30",
          "15:00 hour — 15:00, 15:28, 15:46",
          "16:00 hour — 16:16, 16:41, 16:59",
          "17:00 hour — 17:25, 17:45, 17:59",
          "18:00 hour — 18:30, 18:45",
          "19:00 hour — 19:10, 19:30, 19:45",
          "20:00 hour — 20:00, 20:10, 20:45",
          "21:00 hour — 21:20, 21:43",
          "22:00 hour — 22:08, 22:51",
          "JR Tochigi → JR Ashikaga Dec 26 · Sat · Full timetable",
          "Take the 12:13 JR train at Tochigi for Ashikaga at 12:42. The later route via Oyama arrives at 13:42.",
          "Departures — 06:08, 06:41, 07:16, 07:30, 07:50, 08:21, 09:10, 09:41, 10:27, 11:14, 12:13, 13:13, 14:13, 15:13, 16:13, 16:57, 17:38, 18:11, 18:42, 19:12, 19:44, 20:18, 20:57, 21:42, 22:29, 23:23",
          "JR Ashikaga → Ashikaga Flower Park Dec 26 · Sat · Full timetable",
          "JR Ryomo Line. Planned 16:16, platform 1 → 16:22.",
          "Departures — 05:33, 06:08, 06:28, 06:46, 07:21, 07:59, 08:20, 09:11, 09:45, 10:44, 11:43, 12:43, 13:43, 14:43, 15:43, 16:16, 16:56, 17:39, 18:08, 18:41, 19:12, 19:43, 20:16, 20:51, 21:39, 22:44"
        ],
        "links": [
          {
            "label": "Full timetable",
            "url": "https://www.navitime.co.jp/diagram/timetable?lineId=00000799&node=00006832&updown=0&time=2026-12-26"
          },
          {
            "label": "Full timetable",
            "url": "https://www.navitime.co.jp/diagram/timetable?lineId=00000809&node=00004337&updown=0&time=2026-12-26"
          },
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt1056/1056021.html"
          },
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0052/0052011.html"
          }
        ]
      },
      {
        "title": "Rail departures from Flower Park and Oyama",
        "items": [
          "Ashikaga Flower Park → Oyama Dec 26 · Sat · Full timetable",
          "After the evening show, take the 19:50 to Oyama, arriving 20:28. Early return 19:18 → 19:53.",
          "Departures — 05:40, 06:14, 06:34, 06:52, 07:27, 08:06, 08:26, 09:17, 09:51, 10:51, 11:50, 12:49, 13:49, 14:49, 15:49, 16:22, 17:02, 17:46, 18:14, 18:47, 19:18, 19:50, 20:22, 20:58, 21:45, 22:50",
          "Oyama → Utsunomiya Dec 26 · Sat · Full timetable",
          "After the evening show, take the 20:45 to Utsunomiya, arriving 21:13. Early return 20:10 → 20:36. Confirm the platform at Oyama.",
          "05:00 hour — 05:43",
          "06:00 hour — 06:25",
          "07:00 hour — 07:02, 07:25, 07:45, 07:55",
          "08:00 hour — 08:17, 08:32, 08:48",
          "09:00 hour — 09:05, 09:17, 09:24, 09:34, 09:48",
          "10:00 hour — 10:08, 10:26, 10:40",
          "11:00 hour — 11:02, 11:21, 11:32, 11:50",
          "12:00 hour — 12:02, 12:21, 12:42",
          "13:00 hour — 13:01, 13:27, 13:38",
          "14:00 hour — 14:03, 14:28, 14:40",
          "15:00 hour — 15:01, 15:27, 15:37",
          "16:00 hour — 16:01, 16:22, 16:40",
          "17:00 hour — 17:22, 17:51",
          "18:00 hour — 18:14, 18:27, 18:44",
          "19:00 hour — 19:04, 19:14, 19:35, 19:49",
          "20:00 hour — 20:10, 20:32, 20:45",
          "21:00 hour — 21:00, 21:27, 21:40, 21:57",
          "22:00 hour — 22:10, 22:38",
          "23:00 hour — 23:06, 23:16, 23:36",
          "00:00 hour — 00:03, 00:33"
        ],
        "links": [
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt1742/1742011.html"
          },
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0401/0401031.html"
          }
        ]
      }
    ]
  }
]);

// Keep existing links to the moved Tadami activities working.
window.tripStopRedirects = new Map([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 20, 29].map(stop => [`dec-21-stop-${stop}`, `dec-22-stop-${stop + 39}`]));
