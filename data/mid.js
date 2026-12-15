/* December 22–26 itinerary and appendix details from the trip document. */
window.tripDays = (window.tripDays || []).concat([
  {
    "day": 22,
    "title": "Tadami River Bridge and Higashiyama Onsen",
    "glance": {
      "route": [
        {
          "time": "06:08–07:29",
          "title": "Aizu-Wakamatsu → Aizu-Miyashita",
          "detail": "JR Tadami 423D from platform 4."
        },
        {
          "time": "08:10–08:15",
          "title": "Town bus to Mishima-juku",
          "detail": "Board at Aizu-Miyashita Ekimae. Book the ≈10:20 return bus at the roadside station."
        },
        {
          "time": "12:57 · 15:00",
          "title": "Aizu-Miyashita → Takinoyu",
          "detail": "JR 428D reaches Aizu-Wakamatsu at 14:15. Green bus 383 leaves bay 4 at 15:00 and reaches Takinoyu-mae at 15:35."
        }
      ],
      "timed": [
        {
          "time": "By 09:00",
          "title": "Reserve the return bus",
          "detail": "Request the ≈10:20 departure in person before climbing.",
          "status": "Planned",
          "stop": 6
        },
        {
          "time": "≈09:01 & ≈09:20",
          "title": "Tadami bridge crossings",
          "detail": "Watch from viewpoint B if the steps are safe.",
          "status": "Conditional",
          "stop": 8
        },
        {
          "time": "11:30",
          "title": "Yakisoba ramen at Futaba",
          "stop": 14,
          "backups": [
            {
              "title": "Nakanoya",
              "detail": "If Futaba is full, try the Aizu chicken-and-egg rice by the town hall."
            },
            {
              "title": "Packed sandwich",
              "detail": "If you’re still waiting at noon, eat your packed sandwich. Reach the platform by 12:40."
            }
          ]
        },
        {
          "time": "15:55–16:35",
          "title": "Waterfall-view bath",
          "stop": 22
        },
        {
          "time": "18:00",
          "title": "Takinoyu kaiseki",
          "detail": "Use the assigned sitting once the inn confirms dinner.",
          "status": "Conditional",
          "stop": 27
        },
        {
          "time": "21:00",
          "title": "Riverfront Noh projection",
          "detail": "Confirm at check-in and reach the fourth-floor lounge by 20:50.",
          "status": "Conditional",
          "stop": 31
        }
      ],
      "reservations": [
        {
          "status": "Booked",
          "title": "Takinoyu ryokan",
          "detail": "One night in Higashiyama Onsen.",
          "stop": 20
        },
        {
          "status": "Planned",
          "title": "Mishima-juku return bus",
          "detail": "Ask the counter by 09:00 for the ≈10:20 bus. Pay ¥500 cash aboard.",
          "stop": 6,
          "related": [
            {
              "stop": 12,
              "label": "Take the return bus"
            }
          ]
        },
        {
          "status": "Conditional",
          "title": "Kaiseki and Noh projection",
          "detail": "Confirm both at check-in. If the room is booked without meals, arrange dinner before arrival.",
          "stop": 27,
          "related": [
            {
              "stop": 31,
              "label": "Noh projection"
            }
          ]
        }
      ],
      "stops": [
        {
          "title": "First Tadami River Bridge",
          "detail": "Use viewpoint B if the trail is safe. If icy, view the gorge from the roadside station.",
          "status": "Conditional",
          "stop": 8
        },
        {
          "title": "Futaba Shokudō",
          "detail": "Lunch near Aizu-Miyashita Station.",
          "stop": 14
        },
        {
          "title": "Takinoyu waterfall baths",
          "detail": "Barley tea and soft-serve afterward, then the Kotemari lounge.",
          "stop": 22,
          "related": [
            {
              "stop": 24,
              "label": "Tea and lounge"
            }
          ]
        }
      ]
    },
    "timeline": [
      {
        "time": "04:55 wake · 05:15 breakfast",
        "title": "Early breakfast and checkout",
        "mode": "Breakfast",
        "status": "Planned",
        "details": [
          "Arrange early checkout and luggage storage the night before. Use the restroom and wash up 05:00–05:12. At 05:15, have the bread and coffee bought last night. Bring both tickets, gloves and spare socks. Ticket machines open at 05:00."
        ],
        "links": [
          {
            "label": "luggage storage",
            "url": "https://en.washington-hotels.jp/aizuwakamatsu/faq/"
          }
        ]
      },
      {
        "time": "≈05:45–05:55",
        "title": "Washington Hotel → Aizu-Wakamatsu platform 4",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Washington Hotel → Aizu-Wakamatsu P4. Store bags at reception and leave by 05:45 for P4 by 05:55."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E3%83%AF%E3%82%B7%E3%83%B3%E3%83%88%E3%83%B3%E3%83%9B%E3%83%86%E3%83%AB%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E9%A7%85%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "06:08–07:29",
        "title": "Aizu-Wakamatsu → Aizu-Miyashita",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Aizu-Wakamatsu P4 → Aizu-Miyashita. JR Tadami 423D toward Koide."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizu-Wakamatsu%20Station%2C%20Aizuwakamatsu%2C%20Fukushima%2C%20Japan&destination=Aizu-Miyashita%20Station%2C%20Mishima%2C%20Fukushima%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈07:29–07:34",
        "title": "Aizu-Miyashita platform → station bus stop",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "Aizu-Miyashita platform → Aizu-Miyashita Ekimae stop Exit the station and turn left."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E5%AE%AE%E4%B8%8B%E9%A7%85%2C+%E4%B8%89%E5%B3%B6%E7%94%BA%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E4%BC%9A%E6%B4%A5%E5%AE%AE%E4%B8%8B%E9%A7%85%E5%89%8D+%E3%83%90%E3%82%B9%E5%81%9C%2C+%E4%B8%89%E5%B3%B6%E7%94%BA%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "08:10–08:15",
        "title": "Aizu-Miyashita → Mishima-juku",
        "mode": "Bus",
        "status": "Planned",
        "details": [
          "Aizu-Miyashita Ekimae (会津宮下駅前) → Mishima-juku (道の駅 尾瀬街道みしま宿). Find the stop left of the JR exit by 07:55. Only outward town bus, Mon–Sat. Pay ¥500 cash on exit. Stop photo · Town timetable"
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
          }
        ]
      },
      {
        "time": "≈08:15–08:18",
        "title": "Mishima-juku bus reservation counter",
        "mode": "Walk / Reservation",
        "status": "Planned",
        "details": [
          "Mishima-juku stop → reservation counter. Before climbing, reserve the ≈10:20 return by 09:00. If full, book the ≈13:20 by noon for Miyashita ≈13:30 and the 16:03 JR. If the 08:10 bus is cancelled, lunch in Miyashita and take the 12:57 JR."
        ],
        "links": [
          {
            "label": "Site",
            "url": "https://www.thr.mlit.go.jp/bumon/kisya/kisyah/images/11010_3_mishima.pdf"
          }
        ]
      },
      {
        "time": "≈08:25–08:40",
        "title": "Mishima-juku → viewpoint B",
        "mode": "Walk (10–15 min)",
        "status": "Planned",
        "details": [
          "Mishima-juku counter → First Tadami Bridge viewpoint B via the Kawai Tunnel steps."
        ],
        "links": [
          {
            "label": "Trail",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4242.html"
          }
        ]
      },
      {
        "time": "08:40",
        "title": "First Tadami River Bridge crossings",
        "mode": "Visit",
        "status": "Planned",
        "details": [
          "Watch trains cross the First Tadami River Bridge (第1只見川橋梁) at ≈09:01 and ≈09:20. Your morning train crosses at ≈07:23. If the trail is icy, view the gorge from the roadside station."
        ],
        "links": [
          {
            "label": "Trail",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4242.html"
          }
        ]
      },
      {
        "time": "≈09:21–09:35",
        "title": "Viewpoint B → Mishima-juku",
        "mode": "Walk (10–15 min)",
        "status": "Planned",
        "details": [
          "Viewpoint B → Mishima-juku roadside station. Retrace the steps."
        ],
        "links": [
          {
            "label": "Trail",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4242.html"
          }
        ]
      },
      {
        "time": "≈09:35–10:05",
        "title": "Restroom and warm-up",
        "mode": "Restroom / Break",
        "status": "Planned",
        "details": [
          "Use the roadside station restroom and warm up indoors. Get a hot drink if the shop is open. Reach the pickup by 10:10."
        ],
        "links": [
          {
            "label": "Trail",
            "url": "https://www.town.mishima.fukushima.jp/site/kankou/4242.html"
          }
        ]
      },
      {
        "time": "≈10:05–10:08",
        "title": "Walk to the reserved bus pickup",
        "mode": "Walk (1–3 min)",
        "status": "Conditional",
        "details": [
          "Mishima-juku → reserved bus pickup Confirm the exact bay at the reservation counter."
        ],
        "links": [
          {
            "label": "Site",
            "url": "https://www.thr.mlit.go.jp/bumon/kisya/kisyah/images/11010_3_mishima.pdf"
          }
        ]
      },
      {
        "time": "≈10:20–10:30",
        "title": "Mishima-juku → Aizu-Miyashita",
        "mode": "Bus",
        "status": "Conditional",
        "details": [
          "Mishima-juku (道の駅 尾瀬街道みしま宿) → Aizu-Miyashita Station (会津宮下駅). Be at the agreed pickup by 10:10. Pay ¥500 cash on the reserved town bus. Route and service days"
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
          }
        ]
      },
      {
        "time": "≈11:25–11:30",
        "title": "Aizu-Miyashita → Futaba Shokudō",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "Aizu-Miyashita → lunch at Futaba Shokudō Wait near station until lunch opens."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E5%AE%AE%E4%B8%8B%E9%A7%85%2C+%E4%B8%89%E5%B3%B6%E7%94%BA%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E5%8F%8C%E8%91%89%E9%A3%9F%E5%A0%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C%E5%A4%A7%E6%B2%BC%E9%83%A1%E4%B8%89%E5%B3%B6%E7%94%BA%E5%AE%AE%E4%B8%8B%E5%AE%AE%E4%B8%8B209&travelmode=walking"
          },
          {
            "label": "Coffee",
            "url": "https://www.google.com/maps/search/?api=1&query=Karankoron%2C+214-5+Miyashita%2C+Mishima%2C+Fukushima"
          }
        ]
      },
      {
        "time": "11:30",
        "title": "Yakisoba ramen at Futaba Shokudō",
        "mode": "Meal",
        "status": "Planned",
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
        ]
      },
      {
        "time": "≈12:33–12:40",
        "title": "Futaba Shokudō → Aizu-Miyashita platform",
        "mode": "Walk (3–7 min)",
        "status": "Planned",
        "details": [
          "Futaba Shokudō → Aizu-Miyashita platform Allow time for the platform and winter footing."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%8F%8C%E8%91%89%E9%A3%9F%E5%A0%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C%E5%A4%A7%E6%B2%BC%E9%83%A1%E4%B8%89%E5%B3%B6%E7%94%BA%E5%AE%AE%E4%B8%8B%E5%AE%AE%E4%B8%8B209&destination=%E4%BC%9A%E6%B4%A5%E5%AE%AE%E4%B8%8B%E9%A7%85%2C+%E4%B8%89%E5%B3%B6%E7%94%BA%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "12:57–14:15",
        "title": "Aizu-Miyashita → Aizu-Wakamatsu",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Aizu-Miyashita → Aizu-Wakamatsu P4. Confirm the platform by 12:40 for JR Tadami 428D."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizu-Miyashita%20Station%2C%20Mishima%2C%20Fukushima%2C%20Japan&destination=Aizu-Wakamatsu%20Station%2C%20Aizuwakamatsu%2C%20Fukushima%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈14:15–14:25",
        "title": "Aizu-Wakamatsu platform 4 → Washington Hotel",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Aizu-Wakamatsu P4 → Washington Hotel reception. Collect your bags. If the inn cannot provide dinner, use the station meal option below."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E9%A7%85%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E3%83%AF%E3%82%B7%E3%83%B3%E3%83%88%E3%83%B3%E3%83%9B%E3%83%86%E3%83%AB%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈14:30–14:40",
        "title": "Washington Hotel → Aizu-Wakamatsu bay 4",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Washington Hotel → Aizu-Wakamatsu bay 4. With dinner arranged, buy tomorrow’s ¥3,520 JR ticket if time allows. Reach bay 4 by 14:50."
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
          "Aizu-Wakamatsu Station (会津若松駅前), bay 4 → Takinoyu-mae (滝の湯前). Green Haikara-san 383."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E9%A7%85%E5%89%8D%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C%20%E7%A6%8F%E5%B3%B6%E7%9C%8C%2C%20Japan&destination=%E7%80%A7%E3%81%AE%E6%B9%AF%E5%89%8D%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E6%9D%B1%E5%B1%B1%E6%B8%A9%E6%B3%89%2C%20%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C%20%E7%A6%8F%E5%B3%B6%E7%9C%8C%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈15:35–15:38",
        "title": "Takinoyu-mae → ryokan reception",
        "mode": "Walk (1–3 min)",
        "status": "Planned",
        "details": [
          "Takinoyu-mae → Takinoyu ryokan reception Check in. Confirm kaiseki sitting and evening show."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E6%BB%9D%E3%81%AE%E6%B9%AF%E5%89%8D+%E3%83%90%E3%82%B9%E5%81%9C%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E5%BA%84%E5%8A%A9%E3%81%AE%E5%AE%BF+%E7%80%A7%E3%81%AE%E6%B9%AF%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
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
      }
    ],
    "notes": [
      {
        "title": "Tadami tickets and boarding",
        "items": [
          "06:08 — Tadami Line, ¥910 each way. Take the two Dec 22 tickets requested yesterday. If the counter could not issue the outbound fare, buy it at the station machine before the 06:08 train. For a missing return fare, take a numbered boarding slip at Aizu-Miyashita and pay on arrival in Aizu-Wakamatsu. Carry cash. JR boarding guide Aizu-Wakamatsu JR ticket office"
        ],
        "links": [
          {
            "label": "JR boarding guide",
            "url": "https://media.jreast.co.jp/articles/6249"
          },
          {
            "label": "Aizu-Wakamatsu JR ticket office",
            "url": "https://media.jreast.co.jp/articles/6596"
          }
        ]
      },
      {
        "title": "Mishima town-bus tickets and reservation",
        "items": [
          "08:10 — Mishima town bus, ¥500 cash each way. Reserve the 10:20 return in person at the roadside counter by 09:00. The 13:20 backup must be reserved by noon. Mishima bus instructions",
          "Other bookings can change the return route and time. Confirm the pickup point at the counter.",
          "Mishima Town trail sign Town bus timetable Viewpoint access and map Boarding stop photo"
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
          }
        ]
      },
      {
        "title": "Takinoyu dinner and check-in",
        "items": [
          "Overnight at Shousuke no Yado Takinoyu, Higashiyama Onsen · Room-only? Ask the inn to add dinner during reception hours on Dec 21. Meal arrangements",
          "Dec 22, 21:00 · Higashiyama Onsen. After your second soak, watch the inn’s riverfront Noh-stage projection from Takinoyu’s fourth-floor lounge. Confirm that evening’s program at check-in. Takinoyu lounge",
          "Estimated spend ¥4,500–¥6,300, including ¥2,820 for the Tadami trip. Assumes half-board. For a room-only booking, arrange dinner with Takinoyu before arrival."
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
          "Earlier onsen bus — Early option if you are already at bay 4 with bags by 14:35. Take the 14:45 red Akabe 386 → Takinoyu 15:02. If you take the 16:03 train from Aizu-Miyashita → Aizu 17:24, collect bags, then take the 18:05 green bus 384 → Takinoyu 18:27. Call ahead for a later dinner. Weekday bus timetable",
          "Public bus ¥250. For the free 18:00 hotel shuttle, reserve by 19:00 Dec 21 and ask when it reaches the ryokan.",
          "Earlier 14:45 all stops Red timetable Green timetable English route map Hotel shuttle"
        ],
        "links": [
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
        "title": "Winter backup in Aizu",
        "items": [
          "Winter backup — If Tadami is snowed out. Start at 07:00 in Aizu. Choose the 09:45 Akabe to Sazaedo or the 11:00 Suehiro Kaeigura brewery tour (30 minutes, individual walk-ins welcome). At noon, try Takino’s wappa-meshi. If full, walk toward the station for Marumo Shokudo and take the 15:00 green 383 to the inn. Winter tour times"
        ],
        "links": [
          {
            "label": "Marumo Shokudo",
            "url": "https://tabelog.com/en/fukushima/A0705/A070501/7000128/"
          },
          {
            "label": "Winter tour times",
            "url": "https://sake-suehiro.co.jp/museum/"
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
        "title": "Train departures and trail links",
        "items": [
          "Timetables 06:08 JR · Bridge crossings · 12:57 JR · Akabe timetable · Check-in",
          "Aizu-Wakamatsu → Aizu-Miyashita Dec 22 · Tue · Full timetable Station timetable",
          "Tadami Line. Planned 06:08 from platform 4 → 07:29 for the 08:10 town bus.",
          "Departures — 06:08, 07:41, 13:05, 17:00, 19:42, 21:46",
          "Aizu-Miyashita → Aizu-Wakamatsu Dec 22 · Tue · Full timetable Station timetable",
          "Tadami Line. Planned 12:57 → 14:15. Fallback 16:03 → 17:24.",
          "Departures — 06:00, 07:36, 09:15, 12:57, 16:03, 19:36"
        ],
        "links": [
          {
            "label": "06:08 JR",
            "url": "https://timetables.jreast.co.jp/en/2612/train/085/087401.html"
          },
          {
            "label": "Bridge crossings",
            "url": "https://tadami-line.jp/en/zekkei/"
          },
          {
            "label": "12:57 JR",
            "url": "https://timetables.jreast.co.jp/en/2612/train/010/011631.html"
          },
          {
            "label": "Akabe timetable",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_akabe.pdf#page=1"
          },
          {
            "label": "Check-in",
            "url": "https://shousuke.com/faq/"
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
            "label": "Station timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0015/0015020.html"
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
      }
    ]
  },
  {
    "day": 23,
    "title": "Utsunomiya and Ōya",
    "glance": {
      "route": [
        {
          "time": "07:46–08:10",
          "title": "Takinoyu-mae → Aizu-Wakamatsu",
          "detail": "Red Akabe 387. If taking the inn breakfast, arrange it at check-in and use the 09:01 backup bus."
        },
        {
          "time": "08:30–12:40",
          "title": "Aizu-Wakamatsu → Utsunomiya",
          "detail": "Board at platform 1. Change at Kōriyama, Shin-Shirakawa and Kuroiso. Arrive at platform 9."
        },
        {
          "time": "14:20 · 16:36",
          "title": "Ōya quarry buses",
          "detail": "Board at Utsunomiya West Exit bay 6 at 14:20. Return from Ōya Kannon-mae at 16:36."
        }
      ],
      "timed": [
        {
          "time": "13:40–13:55",
          "title": "Buy the Ōya day pass",
          "detail": "The ¥2,200 pass covers the bus, quarry and temple. Buy the Dec 26 Wakayama Farm pass at the same counter.",
          "status": "Planned",
          "stop": 20
        },
        {
          "time": "≈15:00–15:05",
          "title": "Reach the underground quarry",
          "detail": "Last entry is 16:00.",
          "stop": 23
        },
        {
          "time": "By 16:10",
          "title": "Ōya Kannon last admission",
          "detail": "Reach the citybound bus stop by 16:25.",
          "stop": 24
        },
        {
          "time": "17:45",
          "title": "Aogen gyoza dinner",
          "status": "Walk-in",
          "stop": 28,
          "backups": [
            {
              "title": "Gyōtendō",
              "detail": "If the wait at Aogen exceeds 20 min, walk to Atlas Tower 1F for round pan-fried gyoza."
            }
          ]
        },
        {
          "time": "20:15–21:00",
          "title": "Miya Bridge lights",
          "detail": "Watch the free Tagawa display from the north sidewalk.",
          "stop": 31
        },
        {
          "time": "21:10–22:40",
          "title": "Laundry and shower",
          "detail": "Self-service laundry is on the hotel’s second floor.",
          "stop": 33
        }
      ],
      "reservations": [
        {
          "status": "Booked",
          "title": "Smile Hotel Utsunomiya",
          "detail": "Bag drop after arriving at JR Utsunomiya. Check in after dinner.",
          "stop": 29,
          "related": [
            {
              "stop": 14,
              "label": "Hotel bag drop"
            }
          ]
        },
        {
          "status": "Planned",
          "title": "Ōya and Wakayama Farm passes",
          "detail": "Buy at the JR West Exit tourist office by 13:55. The Ōya day pass costs ¥2,200 and the Wakayama Farm bus and entry pass costs ¥1,720.",
          "stop": 20
        },
        {
          "status": "Walk-in",
          "title": "Aogen PASEO",
          "detail": "Try Gyōtendō if the wait exceeds 20 minutes.",
          "stop": 28
        }
      ],
      "stops": [
        {
          "title": "Ōya History Museum",
          "detail": "The underground quarry is the priority. The exhibit room is closed for repairs.",
          "stop": 23
        },
        {
          "title": "Ōya Kannon at Ōya-ji",
          "detail": "Heiwa Kannon is the alternative.",
          "stop": 24
        },
        {
          "title": "Aogen PASEO",
          "detail": "Scallion-miso gyoza at JR Utsunomiya.",
          "stop": 28
        },
        {
          "title": "Miya Bridge",
          "detail": "The last night of the Tagawa lights is Dec 25.",
          "stop": 31
        }
      ]
    },
    "timeline": [
      {
        "time": "06:25 wake",
        "title": "Wash up and check out",
        "mode": "Restroom / Checkout",
        "status": "Planned",
        "details": [
          "06:30–06:50 restroom and wash-up, then check out for the 07:46 bus. Breakfast at Aizu-Wakamatsu Station. For the inn’s 07:30 breakfast, arrange it at check-in and take the 09:01 bus and backup trains."
        ],
        "links": []
      },
      {
        "time": "≈07:35–07:38",
        "title": "Takinoyu → Takinoyu-mae",
        "mode": "Walk (1–3 min)",
        "status": "Planned",
        "details": [
          "Takinoyu reception → Takinoyu-mae Check out. Take all luggage."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%BA%84%E5%8A%A9%E3%81%AE%E5%AE%BF+%E7%80%A7%E3%81%AE%E6%B9%AF%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&destination=%E6%BB%9D%E3%81%AE%E6%B9%AF%E5%89%8D+%E3%83%90%E3%82%B9%E5%81%9C%2C+%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C+%E7%A6%8F%E5%B3%B6%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "07:46–08:10",
        "title": "Takinoyu-mae → Aizu-Wakamatsu Station",
        "mode": "Bus",
        "status": "Planned",
        "details": [
          "Takinoyu-mae (瀧の湯前) → Aizu-Wakamatsu Station. Be outside by 07:38. Red Akabe 387, ¥250."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E7%80%A7%E3%81%AE%E6%B9%AF%E5%89%8D%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E6%9D%B1%E5%B1%B1%E6%B8%A9%E6%B3%89%2C%20%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C%20%E7%A6%8F%E5%B3%B6%E7%9C%8C%2C%20Japan&destination=%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E9%A7%85%E5%89%8D%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E4%BC%9A%E6%B4%A5%E8%8B%A5%E6%9D%BE%E5%B8%82%2C%20%E7%A6%8F%E5%B3%B6%E7%9C%8C%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈08:10–08:12",
        "title": "Station bus stop → NewDays or kiosk",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "station bus stop → NewDays or station kiosk Outside gates. Pick up breakfast."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/18.html"
          }
        ]
      },
      {
        "time": "≈08:12–08:15",
        "title": "Bread and coffee at Aizu-Wakamatsu",
        "mode": "Breakfast",
        "status": "Planned",
        "details": [
          "Buy bread and bottled coffee at NewDays or the concourse kiosk by 08:15. If you missed buying the ¥3,520 through-ticket on Dec 22, buy it first. Reach P1 by 08:20 and eat on the train."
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
        "time": "≈08:15–08:20",
        "title": "Kiosk → Aizu-Wakamatsu platform 1",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "NewDays or station kiosk → Aizu-Wakamatsu P1. Use your through-ticket."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/18.html"
          }
        ]
      },
      {
        "time": "08:30–09:34",
        "title": "Aizu-Wakamatsu → Kōriyama",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Aizu-Wakamatsu P1 → Kōriyama P1. JR Ban-etsu West Rapid Aizu 2 (3232M). Use the non-reserved section (自由席)."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Aizu-Wakamatsu%20Station%2C%20Aizuwakamatsu%2C%20Fukushima%2C%20Japan&destination=Koriyama%20Station%2C%20Koriyama%2C%20Fukushima%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈09:34–09:40",
        "title": "Kōriyama platform 1 → platform 2",
        "mode": "Walk (3–7 min)",
        "status": "Planned",
        "details": [
          "Kōriyama P1 → P2. Check the board and stay inside the gates for this 16-minute transfer. Save Fukumameya for a longer stop and have lunch in Utsunomiya. Koriyama station map"
        ],
        "links": [
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps/search/?api=1&query=%E7%A6%8F%E8%B1%86%E5%B1%8B+%E9%83%A1%E5%B1%B1%E9%A7%85%E5%BA%97+%E5%9C%A8%E6%9D%A5%E7%B7%9A%E6%94%B9%E6%9C%AD%E5%86%85+JR+Koriyama+Station+Fukushima"
          },
          {
            "label": "Fukumameya",
            "url": "https://tabelog.com/fukushima/A0702/A070201/7001758/"
          },
          {
            "label": "Koriyama station map",
            "url": "https://www.jreast.co.jp/estation/stations/675.html"
          }
        ]
      },
      {
        "time": "09:50–10:30",
        "title": "Kōriyama → Shin-Shirakawa",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Kōriyama P2 → Shin-Shirakawa (新白河) P7. JR Tōhoku Main Line local 2130M. Stay inside the gates."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Koriyama%20Station%2C%20Koriyama%2C%20Fukushima%2C%20Japan&destination=Shin-Shirakawa%20Station%2C%20Nishigo%2C%20Fukushima%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈10:30–10:35",
        "title": "Shin-Shirakawa platform 7 → platform 6",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "Shin-Shirakawa P7 → Shin-Shirakawa P6 Follow Kuroiso signs. 25-minute connection."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/869.html"
          }
        ]
      },
      {
        "time": "10:55–11:18",
        "title": "Shin-Shirakawa → Kuroiso",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Shin-Shirakawa P6 → Kuroiso (黒磯) P4. JR Tōhoku local 4132M. Stay inside the JR gates."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Shin-Shirakawa%20Station%2C%20Nishigo%2C%20Fukushima%2C%20Japan&destination=Kuroiso%20Station%2C%20Nasushiobara%2C%20Tochigi%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈11:18–11:23",
        "title": "Kuroiso platform 4 → platform 3",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "Kuroiso P4 → Kuroiso P3 Check the boards. 28-minute connection."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/638.html"
          }
        ]
      },
      {
        "time": "11:46–12:40",
        "title": "Kuroiso → Utsunomiya",
        "mode": "Train",
        "status": "Planned",
        "details": [
          "Kuroiso P3 → Utsunomiya P9. Reach P3 by 11:36 for JR Utsunomiya Line local 654M."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=Kuroiso%20Station%2C%20Nasushiobara%2C%20Tochigi%2C%20Japan&destination=JR%20Utsunomiya%20Station%2C%20Utsunomiya%2C%20Tochigi%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈12:40–12:47",
        "title": "Utsunomiya platform 9 → hotel bag drop",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Utsunomiya P9 → Smile Hotel Nishiguchi Ekimae Exit west, then south. Leave bags at reception."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85+%E8%A5%BF%E5%8F%A3%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&destination=%E3%82%B9%E3%83%9E%E3%82%A4%E3%83%AB%E3%83%9B%E3%83%86%E3%83%AB%E5%AE%87%E9%83%BD%E5%AE%AE%E8%A5%BF%E5%8F%A3%E9%A7%85%E5%89%8D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈12:52–12:56",
        "title": "Hotel → Matsunoya in the station concourse",
        "mode": "Walk (3–8 min)",
        "status": "Planned",
        "details": [
          "Smile Hotel → Matsunoya, JR Utsunomiya concourse outside the gates."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%82%B9%E3%83%9E%E3%82%A4%E3%83%AB%E3%83%9B%E3%83%86%E3%83%AB%E5%AE%87%E9%83%BD%E5%AE%AE%E8%A5%BF%E5%8F%A3%E9%A7%85%E5%89%8D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&destination=%E6%9D%BE%E5%BB%BC%E5%AE%B6+%E9%A7%85%E5%BC%81%E5%A3%B2%E5%BA%97%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈12:56–13:12",
        "title": "Bento lunch at Matsunoya",
        "mode": "Lunch",
        "status": "Planned",
        "details": [
          "Matsunoya chicken and pickled ginger bento, about ¥1,000–¥1,350. If sold out, try a sticky-rice bento at Tagosaku, PASEO 1F."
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
        "time": "≈13:12–13:15",
        "title": "Station concourse → Tully’s",
        "mode": "Walk (2–5 min)",
        "status": "Optional",
        "details": [
          "station concourse → Tully’s, PASEO 2F Optional seated break if on time."
        ],
        "links": [
          {
            "label": "Floors",
            "url": "https://www.utsunomiya-sk.com/paseo/floor/?f=2"
          }
        ]
      },
      {
        "time": "13:15–13:35",
        "title": "Tully’s coffee and station restroom",
        "mode": "Café",
        "status": "Optional",
        "details": [
          "Rest at Tully’s, PASEO 2F, and use the station restroom. If time is short, head straight to buy the Ōya pass and reach bay 6 by 14:05. Tully’s PASEO"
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
        ]
      },
      {
        "time": "≈13:35–13:40",
        "title": "PASEO → JR West Exit tourist office",
        "mode": "Walk (2–5 min)",
        "status": "Planned",
        "details": [
          "PASEO 2F or lunch counter → JR West Exit tourist office. Buy the Ōya day pass 13:40–13:55, then leave for bay 6."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/248.html"
          }
        ]
      },
      {
        "time": "13:40–13:55",
        "title": "Buy the Ōya and Wakayama Farm passes",
        "mode": "Tickets",
        "status": "Planned",
        "details": [
          "At the JR Utsunomiya West Exit tourist office, buy the ¥2,200 Ōya day pass. It covers the bus, quarry and temple. Buy the Dec 26 Wakayama Farm bus and entry pass at the same time (¥1,720). Reach bay 6 by 14:05."
        ],
        "links": [
          {
            "label": "Ōya day pass",
            "url": "https://www.kantobus.co.jp/topics/topics.php?id=1390"
          },
          {
            "label": "Wakayama Farm pass",
            "url": "https://www.kantobus.co.jp/topics/topics.php?id=1464"
          }
        ]
      },
      {
        "time": "≈13:55–14:00",
        "title": "Tourist office → West Exit bay 6",
        "mode": "Walk (3–5 min)",
        "status": "Planned",
        "details": [
          "tourist office → Utsunomiya West Exit bay 6 Be at bay 6 by 14:05 for the 14:20 bus."
        ],
        "links": [
          {
            "label": "Bays",
            "url": "https://kantobus.co.jp/route/pdf/jrutsunomiya.pdf"
          }
        ]
      },
      {
        "time": "14:20–14:50",
        "title": "Utsunomiya → Shiryōkan Iriguchi",
        "mode": "Bus",
        "status": "Planned",
        "details": [
          "JR Utsunomiya West Exit (西口), bay 6 → Shiryōkan Iriguchi (資料館入口). Kanto bus 45 toward Tateiwa (立岩)."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%E8%A5%BF%E5%8F%A3%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&destination=%E8%B3%87%E6%96%99%E9%A4%A8%E5%85%A5%E5%8F%A3%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E5%A4%A7%E8%B0%B7%E7%94%BA%2C%20%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈14:50–15:05",
        "title": "Bus stop → Ōya History Museum quarry",
        "mode": "Walk (10–15 min)",
        "status": "Planned",
        "details": [
          "Shiryōkan Iriguchi → Ōya History Museum. Reach the underground quarry ≈15:00–15:05, last entry 16:00. The exhibit room is closed for repairs. Choose one temple or statue stop and reach the return bus stop by 16:25. Quarry notice"
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E8%B3%87%E6%96%99%E9%A4%A8%E5%85%A5%E5%8F%A3+%E3%83%90%E3%82%B9%E5%81%9C%2C+%E5%A4%A7%E8%B0%B7%E7%94%BA%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&destination=%E5%A4%A7%E8%B0%B7%E8%B3%87%E6%96%99%E9%A4%A8%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&travelmode=walking"
          },
          {
            "label": "Quarry notice",
            "url": "https://www.oya909.co.jp/release/2026/10/20/2225/"
          }
        ]
      },
      {
        "time": "≈15:48–16:00",
        "title": "Ōya History Museum → Ōya Kannon",
        "mode": "Walk (10–15 min)",
        "status": "Planned",
        "details": [
          "After quarry, Ōya History Museum → Ōya Kannon at Ōya-ji Temple last entry 16:10. Heiwa Kannon is alternative."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%A4%A7%E8%B0%B7%E8%B3%87%E6%96%99%E9%A4%A8%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&destination=%E5%A4%A7%E8%B0%B7%E5%AF%BA+%E5%A4%A7%E8%B0%B7%E8%A6%B3%E9%9F%B3%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&travelmode=walking"
          },
          {
            "label": "Heiwa",
            "url": "https://www.visit-tochigi.com/plan-your-trip/things-to-do/1883/"
          }
        ]
      },
      {
        "time": "≈16:20–16:25",
        "title": "Ōya Kannon → citybound bus stop",
        "mode": "Walk (3–5 min)",
        "status": "Planned",
        "details": [
          "Ōya-ji / Ōya Kannon → Ōya Kannon-mae stop Find the citybound side."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%A4%A7%E8%B0%B7%E5%AF%BA+%E5%A4%A7%E8%B0%B7%E8%A6%B3%E9%9F%B3%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&destination=%E5%A4%A7%E8%B0%B7%E8%A6%B3%E9%9F%B3%E5%89%8D+%E3%83%90%E3%82%B9%E5%81%9C%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&travelmode=walking"
          }
        ]
      },
      {
        "time": "16:36–17:06",
        "title": "Ōya Kannon-mae → Utsunomiya",
        "mode": "Bus",
        "status": "Planned",
        "details": [
          "Ōya Kannon-mae → Utsunomiya Station West Exit. Kanto bus 01. The 17:31–18:01 backup leaves time for a later dinner."
        ],
        "links": [
          {
            "label": "Transit map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%A4%A7%E8%B0%B7%E8%A6%B3%E9%9F%B3%E5%89%8D%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E5%A4%A7%E8%B0%B7%E7%94%BA%2C%20%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&destination=%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%E8%A5%BF%E5%8F%A3%20%E3%83%90%E3%82%B9%E5%81%9C%2C%20%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C%20%E6%A0%83%E6%9C%A8%E7%9C%8C%2C%20Japan&travelmode=transit"
          }
        ]
      },
      {
        "time": "≈17:06–17:11",
        "title": "West Exit → Aogen PASEO",
        "mode": "Walk (3–5 min)",
        "status": "Planned",
        "details": [
          "Utsunomiya West Exit → Aogen, PASEO 1F."
        ],
        "links": [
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
        "title": "Aogen PASEO → hotel check-in",
        "mode": "Walk (3–8 min)",
        "status": "Planned",
        "details": [
          "Aogen PASEO → Smile Hotel Nishiguchi Ekimae Collect bags and check in."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%9D%92%E6%BA%90+%E3%83%91%E3%82%BB%E3%82%AA%E5%BA%97%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E9%A7%85%E3%83%93%E3%83%AB+%E3%83%91%E3%82%BB%E3%82%AA%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82&destination=%E3%82%B9%E3%83%9E%E3%82%A4%E3%83%AB%E3%83%9B%E3%83%86%E3%83%AB%E5%AE%87%E9%83%BD%E5%AE%AE%E8%A5%BF%E5%8F%A3%E9%A7%85%E5%89%8D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "≈20:05–20:15",
        "title": "Smile Hotel → Miya Bridge",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Smile Hotel → Miya Bridge, north sidewalk."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%82%B9%E3%83%9E%E3%82%A4%E3%83%AB%E3%83%9B%E3%83%86%E3%83%AB%E5%AE%87%E9%83%BD%E5%AE%AE%E8%A5%BF%E5%8F%A3%E9%A7%85%E5%89%8D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&destination=%E5%AE%AE%E3%81%AE%E6%A9%8B+%E7%94%B0%E5%B7%9D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "20:15–21:00",
        "title": "Miya Bridge Christmas lights",
        "mode": "Visit",
        "status": "Planned",
        "details": [
          "Miya Bridge Christmas lights. View the free Tagawa display from the north sidewalk, lit 17:00–21:00 through Dec 25. Event"
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E3%82%B9%E3%83%9E%E3%82%A4%E3%83%AB%E3%83%9B%E3%83%86%E3%83%AB%E5%AE%87%E9%83%BD%E5%AE%AE%E8%A5%BF%E5%8F%A3%E9%A7%85%E5%89%8D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&destination=%E5%AE%AE%E3%81%AE%E6%A9%8B+%E7%94%B0%E5%B7%9D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&travelmode=walking"
          },
          {
            "label": "Event",
            "url": "https://www.utsunomiya-cvb.org/event/detail_30205.html"
          }
        ]
      },
      {
        "time": "≈21:00–21:10",
        "title": "Miya Bridge → Smile Hotel",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Miya Bridge → Smile Hotel Return for laundry, shower and overnight."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%AE%AE%E3%81%AE%E6%A9%8B+%E7%94%B0%E5%B7%9D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&destination=%E3%82%B9%E3%83%9E%E3%82%A4%E3%83%AB%E3%83%9B%E3%83%86%E3%83%AB%E5%AE%87%E9%83%BD%E5%AE%AE%E8%A5%BF%E5%8F%A3%E9%A7%85%E5%89%8D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&travelmode=walking"
          }
        ]
      },
      {
        "time": "21:10–22:40",
        "title": "Laundry and shower",
        "mode": "Laundry / Shower",
        "status": "Planned",
        "details": [
          "Smile Hotel laundry, 2F by the elevators. Wash socks, underwear and base layers for ¥300 including detergent. Dry at ¥100 per 30 min. Allow 90 min and ¥400–500 total. Shower 21:45–22:15 during the dryer cycle, then collect clothes. If skipping laundry, shower on return."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E5%AE%AE%E3%81%AE%E6%A9%8B+%E7%94%B0%E5%B7%9D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&destination=%E3%82%B9%E3%83%9E%E3%82%A4%E3%83%AB%E3%83%9B%E3%83%86%E3%83%AB%E5%AE%87%E9%83%BD%E5%AE%AE%E8%A5%BF%E5%8F%A3%E9%A7%85%E5%89%8D%2C+%E5%AE%87%E9%83%BD%E5%AE%AE%E5%B8%82%2C+%E6%A0%83%E6%9C%A8%E7%9C%8C&travelmode=walking"
          },
          {
            "label": "Hotel laundry",
            "url": "https://www.jalan.net/yad346554/qa/0005679292.html"
          }
        ]
      }
    ],
    "notes": [
      {
        "title": "JR through-ticket and Ōya day pass",
        "items": [
          "08:30 — JR through-ticket to Utsunomiya, ¥3,520 Buy Dec 22 at Aizu-Wakamatsu. Route via Kōriyama. JR station",
          "13:40–13:55 — Ōya day pass, ¥2,200 Buy at the West Exit tourist office, then reach bay 6 by 14:05. Bus, quarry and temple included. Pass details"
        ],
        "links": [
          {
            "label": "JR station",
            "url": "https://www.jreast.co.jp/estation/station/info.aspx?StationCd=18"
          },
          {
            "label": "Pass details",
            "url": "https://www.kantobus.co.jp/topics/topics.php?id=1390"
          }
        ]
      },
      {
        "title": "Dinner options and the lights",
        "items": [
          "17:45 — Aogen PASEO Walk in at the station for Utsunomiya miso gyoza.",
          "Gyōtendō. One minute from JR West Exit. The house condiment for the dumplings is chili and mayonnaise.",
          "Later dinner. Aogen lists last entry at 20:00. Visit before the Miya Bridge lights.",
          "Dec 23–25 · Utsunomiya evening walks. On Dec 23 or on the final night, Dec 25, see the Tagawa River lights from Miya Bridge, 20:15–21:00. On Dec 24, follow the Kamagawa lights to Orion-dōri and Banba Square after dinner, from 19:30. Tagawa lights Downtown lights"
        ],
        "links": [
          {
            "label": "Tagawa lights",
            "url": "https://www.utsunomiya-cvb.org/event/detail_30205.html"
          },
          {
            "label": "Downtown lights",
            "url": "https://www.fusionproject.jp/gaiyo.html"
          }
        ]
      },
      {
        "title": "Laundry instructions and budget",
        "items": [
          "At reception. 「コインランドリーはどこですか？」 (Where is the coin laundry?)",
          "Estimated spend ¥8,200–¥9,600 by local train, including ¥5,970 for transport and the Oya pass. With the backup Shinkansen, allow ¥10,750–¥12,150. Laundry is extra."
        ],
        "links": []
      },
      {
        "title": "Transfers, tickets and timetable links",
        "items": [
          "At Kuroiso, allow 28 min to go from P4 at 11:18 to P3 for the 11:46 departure. · Kuroiso station map Route alternatives",
          "From the 12:40 arrival, allow 85 min for bag drop, lunch, the Ōya pass and the walk to bay 6 by 14:05. The bus leaves at 14:20.",
          "Tickets and timetables Winter Akabe · ¥250 bus fare · 08:30 JR · 09:50 JR · 10:55 JR · 11:23 earlier JR · 11:46 planned JR · Oya pass · Oya bus times · Oya return · 12:06 Yamabiko"
        ],
        "links": [
          {
            "label": "Kuroiso station map",
            "url": "https://www.jreast.co.jp/estation/stations/638.html"
          },
          {
            "label": "Winter Akabe",
            "url": "https://www.fukushima-koutu.co.jp/route/data/paper-timetable-aizu/01_akabe.pdf"
          },
          {
            "label": "¥250 bus fare",
            "url": "https://www.e-aizu.jp/docs/2025092900029/"
          },
          {
            "label": "08:30 JR",
            "url": "https://timetables.jreast.co.jp/en/2612/train/010/010181.html"
          },
          {
            "label": "09:50 JR",
            "url": "https://timetables.jreast.co.jp/en/2612/train/090/090121.html"
          },
          {
            "label": "10:55 JR",
            "url": "https://timetables.jreast.co.jp/en/2612/train/055/055081.html"
          },
          {
            "label": "11:23 earlier JR",
            "url": "https://timetables.jreast.co.jp/en/2612/train/040/041971.html"
          },
          {
            "label": "11:46 planned JR",
            "url": "https://timetables.jreast.co.jp/en/2612/train/040/041981.html"
          },
          {
            "label": "Oya pass",
            "url": "https://www.kantobus.co.jp/topics/topics.php?id=1390"
          },
          {
            "label": "Oya bus times",
            "url": "https://www.navitime.co.jp/bus/diagram/timelist?arrival=00270935&departure=00062614&line=00051953"
          },
          {
            "label": "Oya return",
            "url": "https://kantobus.info/timetable/print/?de=1&no=276&week=1"
          },
          {
            "label": "12:06 Yamabiko",
            "url": "https://timetables.jreast.co.jp/en/2612/train/010/013241.html"
          }
        ]
      },
      {
        "title": "Delay backup and optional Shinkansen",
        "items": [
          "If delayed — If you miss an earlier train, check the JR board. If you miss the 14:20 bus, the 14:55 arrives 15:25. Go straight to the quarry before the 16:00 last entry.",
          "09:01 bus + rail — Akabe 09:01 → station 09:25. JR 10:20 P1 → Koriyama 11:36. Allow 30 min to buy/collect the Shinkansen ticket and find P13 for 12:06 Yamabiko 52 → Utsunomiya 12:34 P4. Take the 14:20 Oya bus.",
          "Backup Shinkansen. Check the 12:06 Yamabiko when you purchase. If you already hold the through-ticket, ask JR for the Shinkansen supplement only. Klook rail",
          "Koriyama → Utsunomiya Dec 23 · Wed · Full timetable Station timetable",
          "Optional Tohoku/Yamagata Shinkansen. Yamabiko 52 at 12:06 platform 13 → 12:34 platform 4. Separate Shinkansen ticket.",
          "06:00 hour — 06:13, 06:47",
          "07:00 hour — 07:02, 07:32, 07:54",
          "08:00 hour — 08:20, 08:50, 08:56",
          "09:00 hour — 09:30, 09:37",
          "10:00 hour — 10:04, 10:28, 10:37",
          "11:00 hour — 11:00, 11:30, 11:37",
          "12:00 hour — 12:06, 12:30, 12:37",
          "13:00 hour — 13:06, 13:30, 13:37",
          "14:00 hour — 14:06, 14:30, 14:37",
          "15:00 hour — 15:06, 15:30, 15:37",
          "16:00 hour — 16:06, 16:30, 16:38",
          "17:00 hour — 17:06, 17:16, 17:31, 17:37",
          "18:00 hour — 18:06, 18:30",
          "19:00 hour — 19:00, 19:31, 19:49",
          "20:00 hour — 20:06, 20:42",
          "21:00 hour — 21:05, 21:15, 21:45",
          "22:00 hour — 22:10, 22:25"
        ],
        "links": [
          {
            "label": "Klook rail",
            "url": "https://www.klook.com/en-PH/japan-rail/shinkansen/"
          },
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/2612/timetable-v/003u1p.html"
          },
          {
            "label": "Station timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0675/0675030.html"
          }
        ]
      },
      {
        "title": "Takinoyu bus departures and Akabe stops",
        "items": [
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
        "title": "Ōya bus departures",
        "items": [
          "Main outward ride: 14:20 JR Utsunomiya → 14:50 Shiryokan Iriguchi. The diagram pairs the earlier 13:11 option with the planned 16:36 return.",
          "JR Utsunomiya → Shiryokan Iriguchi",
          "Depart 06:59 · Arrive 07:22",
          "Depart 07:51 · Arrive 08:21",
          "Depart 08:51 · Arrive 09:21",
          "Depart 09:10 · Arrive 09:40",
          "Depart 09:59 · Arrive 10:29",
          "Depart 10:26 · Arrive 10:56",
          "Depart 11:00 · Arrive 11:30",
          "Depart 11:22 · Arrive 11:52",
          "Depart 11:46 · Arrive 12:16",
          "Depart 12:21 · Arrive 12:51",
          "Depart 12:44 · Arrive 13:14",
          "Depart 13:11 · Arrive 13:41",
          "Depart 14:20 · Arrive 14:50",
          "Depart 14:55 · Arrive 15:25",
          "Depart 15:50 · Arrive 16:20",
          "Depart 16:40 · Arrive 17:10",
          "Depart 17:15 · Arrive 17:45",
          "Depart 18:11 · Arrive 18:41",
          "Depart 19:38 · Arrive 20:08",
          "Depart 20:18 · Arrive 20:42",
          "Depart 21:07 · Arrive 21:31",
          "Depart 22:20 · Arrive 22:44",
          "Oya Kannon-mae → JR Utsunomiya",
          "Depart 06:23 · Arrive 06:51",
          "Depart 06:56 · Arrive 07:28",
          "Depart 07:49 · Arrive 08:28",
          "Depart 08:48 · Arrive 09:18",
          "Depart 09:37 · Arrive 10:07",
          "Depart 10:07 · Arrive 10:37",
          "Depart 10:52 · Arrive 11:22",
          "Depart 11:28 · Arrive 11:58",
          "Depart 12:13 · Arrive 12:43",
          "Depart 13:24 · Arrive 13:54",
          "Depart 14:13 · Arrive 14:43",
          "Depart 14:35 · Arrive 15:05",
          "Depart 15:10 · Arrive 15:40",
          "Depart 15:44 · Arrive 16:14",
          "Depart 16:06 · Arrive 16:36",
          "Depart 16:36 · Arrive 17:06",
          "Depart 17:31 · Arrive 18:01",
          "Depart 18:20 · Arrive 18:50",
          "Depart 19:18 · Arrive 19:48",
          "Depart 20:58 · Arrive 21:25",
          "Earlier outward and planned return stops Outward timetable Return timetable"
        ],
        "links": [
          {
            "label": "Outward timetable",
            "url": "https://kantobus.info/fromto/result/?from_type=B&from_no=1&to_type=B&to_no=277&week=1"
          },
          {
            "label": "Return timetable",
            "url": "https://kantobus.info/fromto/result/?from_type=B&from_no=276&to_type=B&to_no=1&week=1"
          }
        ]
      },
      {
        "title": "Ōya bus stop-by-stop schedules",
        "items": [
          "13:11 earlier option · JR Utsunomiya → Shiryokan Iriguchi",
          "13:11 — JR Utsunomiya West Exit",
          "13:11 — Kamigawara",
          "13:12 — Daikuchō",
          "13:13 — Miyajimachō Jūmonji",
          "13:14 — Babachō",
          "13:15 — Kenchō-mae",
          "13:16 — Tōbu-Ekimae",
          "13:18 — Denmachō",
          "13:19 — Saibansho-mae",
          "13:20 — Shinkawa",
          "13:21 — Sakura Shōgakkō Iriguchi",
          "13:23 — Sakura-dōri Jūmonji",
          "13:24 — Kantō Jidōsha Seibi-mae",
          "13:26 — Sakushin Gakuin-mae",
          "13:27 — Yōsai Chūnishi",
          "13:28 — Higashi-Nakamaru",
          "13:29 — Nakamaru",
          "13:30 — Nishi-Nakamaru",
          "13:31 — Komanyūmachi",
          "13:32 — Nakamaru Kōen-mae",
          "13:34 — Yamazaki Kaidō Iriguchi",
          "13:35 — Yoroigawa",
          "13:36 — JA Shiroyama Shisho",
          "13:37 — Shiroyama Chiku Shimin Center",
          "13:38 — Ōyabashi",
          "13:39 — Kiridōshi",
          "13:40 — Ōya Kannon-mae",
          "13:41 — Ōya Keikan Kōen",
          "13:41 — Shiryōkan Iriguchi",
          "16:36 · Oya Kannon-mae → JR Utsunomiya",
          "16:36 — Ōya Kannon-mae",
          "16:37 — Kiridōshi",
          "16:37 — Ōyabashi",
          "16:38 — Shiroyama Chiku Shimin Center",
          "16:38 — JA Shiroyama Shisho",
          "16:39 — Yoroigawa",
          "16:40 — Yamazaki Kaidō Iriguchi",
          "16:41 — Nakamaru Kōen-mae",
          "16:42 — Komanyūmachi",
          "16:43 — Nishi-Nakamaru",
          "16:44 — Nakamaru",
          "16:45 — Higashi-Nakamaru",
          "16:46 — Yōsai Chūnishi",
          "16:47 — Sakushin Gakuin-mae",
          "16:48 — Kantō Jidōsha Seibi-mae",
          "16:49 — Sakura-dōri Jūmonji",
          "16:51 — Sakura Shōgakkō Iriguchi",
          "16:52 — Shinkawa",
          "16:53 — Saibansho-mae",
          "16:54 — Denmachō",
          "16:55 — Tōbu-Ekimae",
          "16:56 — Kenchō-mae",
          "16:57 — Babachō",
          "16:58 — Miyajimachō Jūmonji",
          "16:59 — Daikuchō",
          "17:00 — Kamigawara",
          "17:01 — Miya-no-hashi",
          "17:06 — JR Utsunomiya West Exit",
          "All departures Outward stop list Return stop list"
        ],
        "links": [
          {
            "label": "Outward stop list",
            "url": "https://www.navitime.co.jp/diagram/stops/00051953/ab01000b/?node=00062614&year=2026&month=12&day=23"
          },
          {
            "label": "Return stop list",
            "url": "https://www.navitime.co.jp/diagram/stops/00051953/2b01000f/?node=00270934&year=2026&month=12&day=23"
          }
        ]
      },
      {
        "title": "Local rail departures",
        "items": [
          "Read across each hour for the departure minutes. 00:xx is after midnight on the next calendar day.",
          "Aizu-Wakamatsu → Koriyama Dec 23 · Wed · Full timetable Station timetable",
          "Ban-etsu West. Planned 08:30 platform 1 → 09:34. Backup 10:20 → 11:36.",
          "Departures — 05:53, 06:36, 07:35, 08:30, 09:30, 10:20, 11:30, 12:20, 13:30, 14:20, 15:30, 16:21, 17:30, 18:18, 19:23, 20:18, 21:01",
          "Koriyama → Shin-Shirakawa Dec 23 · Wed · Full timetable Station timetable",
          "Tohoku Main Line. Planned 09:50 from platform 2 → 10:30.",
          "Departures — 06:20, 06:53, 07:45, 09:02, 09:50, 10:52, 11:50, 12:50, 13:50, 14:51, 15:50, 16:30, 17:05, 17:50, 18:32, 19:49, 20:42, 21:29",
          "Shin-Shirakawa → Kuroiso Dec 23 · Wed · Full timetable Station timetable",
          "Tohoku Main Line. Planned 10:55 from platform 6 → Kuroiso platform 4 at 11:18.",
          "Departures — 05:25, 06:20, 07:04, 07:40, 08:38, 09:51, 10:55, 12:35, 13:55, 15:47, 17:12, 18:32, 19:55, 21:23",
          "Kuroiso → Utsunomiya Dec 23 · Wed · Full timetable Station timetable",
          "Planned 11:46 from P3 → 12:40. Earlier 11:23 gives only 5 min at Kuroiso. Weekday Nasu return times for Dec 25 are also shown here.",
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
            "url": "https://timetables.jreast.co.jp/2612/timetable-v/261u1p.html"
          },
          {
            "label": "Station timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0018/0018030.html"
          },
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/2612/timetable-v/247u1p.html"
          },
          {
            "label": "Station timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0675/0675060.html"
          },
          {
            "label": "Station timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0869/0869040.html"
          },
          {
            "label": "Full timetable",
            "url": "https://timetables.jreast.co.jp/2612/timetable-v/239u1p.html"
          },
          {
            "label": "Station timetable",
            "url": "https://timetables.jreast.co.jp/en/2612/timetable/tt0638/0638020.html"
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
          "stop": 15,
          "backups": [
            {
              "title": "Inari sushi or a bento",
              "detail": "If unseated at Asaya by 11:35, use the Shinkyō restroom around 11:55 and buy food at Tobu-Nikkō."
            }
          ]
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
          "Use the hotel restroom and wash up 06:30–06:45. At the lobby 7-Eleven, have a butter roll and coffee. If needed, get a pastry and coffee at NewDays Utsunomiya Chūō, JR 2F outside the gates. Leave by 07:10 for P5 by 07:25."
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
        "details": [
          "Prioritize Tōshōgū if queues build. Cash admission ¥1,600 from 09:00. If using a KKday voucher, redeem it at the shrine’s group counter ⑦."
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
          "If skipping Sanbutsudō, Tōshōgū → Shinkyō Bridge Follow the downhill approach directly."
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
        "details": [
          "Yuba ramen at Asaya Rest House, ¥1,300. If unseated by 11:35, use the Shinkyō restroom around 11:55 and buy inari sushi or a bento at Tobu-Nikkō. Finish lunch and restroom by 12:05."
        ],
        "links": [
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
          "Shinkyō, stop 7 → Tobu-Nikkō, stop 2. Backup bus 12:39–12:46."
        ],
        "links": [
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
          "Kinugawa-Onsen → Hachiya Café Rest here until 14:45."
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
        "details": [
          "Rest over coffee and baumkuchen at Hachiya Café. Optional locomotive turntable around 14:30. Use the station restroom and reach the platform by 14:55. Turntable time"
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
        "details": [
          "Try the Tochigi wagyu and Yashio pork hamburg steak at Zonjiyasu, ¥2,640. If full, try Kirasse Honten for gyoza."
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
          "Hotel shower. Warm up, shower and set out your layers for Nasu."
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
          "time": "13:43 · 14:45",
          "title": "Return via Kuroiso",
          "detail": "Board at the terminus at 13:43 or Nakamachi at 13:46. The 14:45 JR train reaches Utsunomiya at 15:38."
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
          "detail": "Café Madoka is the lunch backup.",
          "status": "Walk-in",
          "stop": 15,
          "backups": [
            {
              "title": "Café Madoka",
              "detail": "If Jinya is full by noon, walk uphill for an egg hot sandwich. Allow about 25–35 min.",
              "stop": 16
            }
          ]
        },
        {
          "time": "16:15",
          "title": "Eki no Ichiba food market",
          "detail": "PASEO 1F.",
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
          "detail": "Miya Bridge north sidewalk.",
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
          "Use the hotel restroom 06:30–06:45. At the lobby 7-Eleven, have an egg sandwich and coffee. If needed, get a pastry and coffee at NewDays Utsunomiya Chūō, JR 2F outside the gates. Leave by 07:10 for P9 by 07:25."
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
          "Shika no Yu / footbath → Jinya, Nakamachi Walk downhill from the bath area for lunch."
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
        "details": [
          "If icy, Shika no Yu / footbath → Café Madoka by the terminus Take lunch here from 11:00."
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
        "details": [
          "Try the ginger pork set at Jinya in Nakamachi. If full by noon, walk uphill to Café Madoka for an egg hot sandwich. Finish at Jinya around 12:45 for the main return, or board at Nakamachi at 13:46."
        ],
        "links": [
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
          "If Jinya full by noon, Jinya → Café Madoka, opposite terminus Walk uphill for lunch."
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
        "status": "Planned",
        "details": [
          "Jinya → Nasu Yumoto Onsen terminus. Walk uphill and browse near the stop. For the shorter route, stay near Jinya and board at Nakamachi."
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
          "If lunch at Café Madoka → Nasu Yumoto terminus Use the Kuroiso-bound stop across the road."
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
        "status": "Optional",
        "details": [
          "If staying near Jinya, walk 300 m to the Kuroiso-bound Nakamachi stop. Board at 13:46."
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
        "time": "13:43–14:18",
        "title": "Nasu Yumoto Onsen → Kuroiso",
        "mode": "Bus",
        "status": "Planned",
        "details": [
          "Nasu Yumoto Onsen → Kuroiso West Exit by Kanto bus. Board at the terminus at 13:43 or at Nakamachi at 13:46. Winter timetable"
        ],
        "links": [
          {
            "label": "Transit map",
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
        "details": [
          "Browse the food stalls at Eki no Ichiba, PASEO 1F."
        ],
        "links": [
          {
            "label": "Google Maps",
            "url": "https://www.google.com/maps/search/?api=1&query=Eki+no+Ichiba+%E3%81%88%E3%81%8D%E3%81%AE%E5%B8%82%E5%A0%B4+PASEO%2C+1-23+Kawamukocho%2C+Utsunomiya%2C+Tochigi&query_place_id=ChIJYYCT2CZnH2ARuetB61bAtA8"
          }
        ]
      },
      {
        "time": "≈17:20–17:30",
        "title": "Eki no Ichiba → JR Utsunomiya East Exit",
        "mode": "Walk (5–10 min)",
        "status": "Planned",
        "details": [
          "Eki no Ichiba → JR Utsunomiya East Exit Cross the station via the public passage."
        ],
        "links": [
          {
            "label": "Station",
            "url": "https://www.jreast.co.jp/estation/stations/248.html"
          }
        ]
      },
      {
        "time": "≈17:30–17:42",
        "title": "JR Utsunomiya East Exit → Shichirinbo",
        "mode": "Walk (8–12 min)",
        "status": "Planned",
        "details": [
          "JR Utsunomiya East Exit → Shichirinbo Shukugō Reserved Christmas BBQ dinner."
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
          "Watch the final night of the Tagawa river lights from Miya Bridge until 21:00. If needed, the hotel's 2F laundry is open 24 hours. Tagawa lights"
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
          "Hotel wash-up. Shower if you skipped Shika no Yu or chose the footbath. Otherwise wash up and change."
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
          "detail": "Change at Shin-Tochigi and Tochigi."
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
          "stop": 17,
          "backups": [
            {
              "title": "Dainichi Chaya",
              "detail": "If the wait exceeds 15–20 min or herring soba has sold out, walk about 5 min for potato yakisoba and onion shumai. The café normally serves until 16:00.",
              "stop": 18
            }
          ]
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
          "detail": "Buy for ¥1,720 with the Ōya day pass on Dec 23.",
          "stop": 3,
          "related": [{"day": 23, "stop": 20, "label": "Buy the pass on Dec 23"}]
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
          "Wakayama Farm → Tobu-Ekimae on Kanto bus 01 toward Utsunomiya."
        ],
        "links": [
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
          "Tobu-Ekimae → Tobu-Utsunomiya platform Walk about 300 m, then follow platform signs."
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
          "Tobu Tochigi → JR Tochigi, Ryōmō Line platform Exit Tobu, enter JR and check the board."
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
          "JR Ashikaga, North Exit → Men Kappou Nakagawa If full, continue to Dainichi Chaya for lunch."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=JR+Ashikaga+Station+North+Exit%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E3%82%81%E3%82%93%E5%89%B2%E7%83%B9+%E3%81%AA%E3%81%8B%E5%B7%9D%2C+%E9%80%9A2-2659%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "13:00",
        "title": "Herring soba at Nakagawa",
        "mode": "Lunch",
        "status": "Planned",
        "details": [
          "Order the herring soba at Nakagawa, a favorite of local poet Mitsuo Aida. If full, try potato yakisoba and onion shumai at Dainichi Chaya. Tabelog"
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
          "Bannaji temple hall → Ashikaga Gakkō Library exhibit, 15:10–15:35."
        ],
        "links": [
          {
            "label": "Walking map",
            "url": "https://www.google.com/maps/dir/?api=1&origin=%E9%91%81%E9%98%BF%E5%AF%BA+%E6%9C%AC%E5%A0%82%2C+Ashikaga%2C+Tochigi%2C+Japan&destination=%E5%8F%B2%E8%B7%A1%E8%B6%B3%E5%88%A9%E5%AD%A6%E6%A0%A1%2C+Ashikaga%2C+Tochigi%2C+Japan&travelmode=walking"
          }
        ]
      },
      {
        "time": "15:00",
        "title": "Ashikaga Gakkō and library exhibition",
        "mode": "Visit",
        "status": "Optional",
        "details": [
          "Ashikaga Gakkō, ¥480. Visit the library exhibit on Japan in early Chinese texts, 15:10–15:35. The Hōjō interior and part of the south-garden path are closed. Leave by 15:45 for JR P1. Backup train 16:56. School notice"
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
        "time": "≈17:10–17:30",
        "title": "West Gate → Wisteria restaurant",
        "mode": "Walk (10–20 min)",
        "status": "Planned",
        "details": [
          "Flower Park West Gate → Wisteria restaurant Follow the illuminated route to the Flower Stage."
        ],
        "links": [
          {
            "label": "Park",
            "url": "https://www.ashikaga.co.jp/guide/"
          }
        ]
      },
      {
        "time": "17:30",
        "title": "Dinner at Wisteria",
        "mode": "Dinner",
        "status": "Planned",
        "details": [
          "At Wisteria opposite the Flower Stage, choose Shimotsuke beef hamburg steak (¥2,420) or black-truffle omelet rice gratin (¥1,958). Still waiting at 17:50? Get Sano ramen at the Soup & Food Corner, ¥850. Park menu"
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
          "Ashikaga Flower Park → Oyama P8 on the JR Ryōmō Line. At Oyama, check the board for the Utsunomiya train."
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
          "08:25 — Wakayama Farm bus + entry pass, ¥1,720 Buy with the Ōya pass on Dec 23 at JR Utsunomiya. Pass details",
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
          "17:30 — Wisteria, Flower Park Walk in opposite the Flower Stage for local Shimotsuke beef.",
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
