window.tripWeather = {
  locations: {
    manila: {
      name: 'Manila · NAIA T1',
      latitude: 14.5054,
      longitude: 121.0051,
      timeZone: 'Asia/Manila',
      region: 'PH'
    },
    tokyo: {
      name: 'Central Tokyo',
      latitude: 35.6813,
      longitude: 139.7667,
      region: 'JP',
      forecastArea: '130000'
    },
    yokohama: {
      name: 'Yokohama waterfront',
      latitude: 35.4458,
      longitude: 139.6498,
      region: 'JP',
      forecastArea: '140000'
    },
    aizu: {
      name: 'Aizu-Wakamatsu',
      latitude: 37.4878,
      longitude: 139.9297,
      region: 'JP',
      forecastArea: '070000'
    },
    ouchiJuku: {
      name: 'Ōuchi-juku',
      latitude: 37.3337,
      longitude: 139.8609,
      region: 'JP',
      forecastArea: '070000'
    },
    tadami: {
      name: 'Tadami Bridge viewpoint',
      latitude: 37.4783,
      longitude: 139.6721,
      region: 'JP',
      forecastArea: '070000'
    },
    kitakata: {
      name: 'Kitakata',
      latitude: 37.6522,
      longitude: 139.8614,
      region: 'JP',
      forecastArea: '070000'
    },
    higashiyama: {
      name: 'Higashiyama Onsen',
      latitude: 37.4800,
      longitude: 139.9602,
      region: 'JP',
      forecastArea: '070000'
    },
    utsunomiya: {
      name: 'Utsunomiya',
      latitude: 36.5595,
      longitude: 139.8985,
      region: 'JP',
      forecastArea: '090000'
    },
    nikko: {
      name: 'Nikkō shrines',
      latitude: 36.7581,
      longitude: 139.5990,
      region: 'JP',
      forecastArea: '090000'
    },
    kinugawa: {
      name: 'Kinugawa Onsen',
      latitude: 36.8227,
      longitude: 139.7163,
      region: 'JP',
      forecastArea: '090000'
    },
    nasu: {
      name: 'Nasu Yumoto',
      latitude: 37.1000,
      longitude: 139.9990,
      region: 'JP',
      forecastArea: '090000'
    },
    wakayamaFarm: {
      name: 'Wakayama Farm',
      latitude: 36.6142,
      longitude: 139.8506,
      region: 'JP',
      forecastArea: '090000'
    },
    ashikagaFlowerPark: {
      name: 'Ashikaga Flower Park',
      latitude: 36.3144,
      longitude: 139.5205,
      region: 'JP',
      forecastArea: '090000'
    },
    haneda: {
      name: 'Haneda Terminal 3',
      latitude: 35.5447,
      longitude: 139.7676,
      region: 'JP',
      forecastArea: '130000'
    }
  },
  // Dated regional outlooks are used when a location forecast cannot be loaded.
  regionalOutlook: {
    PH: {
      name: 'Metro Manila',
      issued: '2026-12-16T09:00:00+08:00',
      days: {
        '2026-12-17': { min: 23, max: 32, condition: 'Partly cloudy with isolated showers' }
      }
    },
    '130000': {
      name: 'Tokyo',
      issued: '2026-12-16T11:00:00+09:00',
      days: {
        '2026-12-17': {
          min: 5, max: 7, condition: 'Cloudy, with rain from morning to early afternoon',
          probability: 80, peakProbability: true
        }
      }
    },
    '140000': {
      name: 'Eastern Kanagawa',
      issued: '2026-12-16T11:00:00+09:00',
      days: {
        '2026-12-18': { min: 8, max: 17, condition: 'Sunny', probability: 0 }
      }
    },
    '070000': {
      name: 'Aizu',
      temperatureLocation: 'Aizu-Wakamatsu',
      issued: '2026-12-16T11:00:00+09:00',
      days: {
        '2026-12-19': { min: 2, max: 7, condition: 'Cloudy with occasional rain or snow', probability: 60 },
        '2026-12-20': { min: 0, max: 3, condition: 'Cloudy with brief snow', probability: 50 },
        '2026-12-21': { min: 0, max: 4, condition: 'Cloudy with brief rain or snow', probability: 50 },
        '2026-12-22': { min: 0, max: 6, condition: 'Cloudy with brief rain', probability: 50 },
        '2026-12-23': { min: 0, max: 7, condition: 'Cloudy with sunny intervals', probability: 30 }
      }
    },
    '090000': {
      name: 'Tochigi',
      temperatureLocation: 'Utsunomiya',
      issued: '2026-12-16T11:00:00+09:00',
      days: {
        '2026-12-23': { min: 1, max: 11, condition: 'Cloudy with sunny intervals', probability: 30 }
      }
    }
  },
  days: {
    17: ['manila', 'tokyo'],
    18: ['yokohama'],
    19: ['aizu'],
    20: ['ouchiJuku', 'aizu'],
    21: ['tadami', 'aizu'],
    22: ['kitakata', 'higashiyama'],
    23: ['higashiyama', 'utsunomiya'],
    24: ['nikko', 'kinugawa'],
    25: ['nasu', 'utsunomiya'],
    26: ['wakayamaFarm', 'ashikagaFlowerPark'],
    27: ['tokyo'],
    28: ['tokyo', 'haneda'],
    29: ['haneda', 'manila']
  }
};
