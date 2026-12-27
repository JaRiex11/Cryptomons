export const Element = {
  None: 0,
  Fire: 1,
  Air: 2,
  Earth: 3,
  Water: 4,
};

export const monsters = [
  {
    id: 1,
    name: "Кустик",
    evolvedName: "Фыпастик",
    element: Element.Earth,
    baseHealth: 276,
    baseEnergy: 40,
    baseHealthStep: 55,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Удар",
        baseDamage: 20,
        baseDamageStep: 4,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Толчок",
        baseDamage: 33,
        baseDamageStep: 7,
        energyCost: 18,
        energyCostStep: 4
      },
      {
        name: "Фыпованный фквал",
        baseDamage: 51,
        baseDamageStep: 10,
        energyCost: 30,
        energyCostStep: 6
      }
    ]
  },
  {
    id: 2,
    name: "Лучик",
    evolvedName: "Огнёвка",
    element: Element.Fire,
    baseHealth: 122,
    baseEnergy: 42,
    baseHealthStep: 24,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Оплеуха",
        baseDamage: 41,
        baseDamageStep: 8,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Огненный снаряд",
        baseDamage: 66,
        baseDamageStep: 13,
        energyCost: 22,
        energyCostStep: 4
      },
      {
        name: "Огненный шар",
        baseDamage: 102,
        baseDamageStep: 20,
        energyCost: 36,
        energyCostStep: 7
      }
    ]
  },
  {
    id: 3,
    name: "Птица Брух",
    evolvedName: "Громоптица",
    element: Element.Air,
    baseHealth: 116,
    baseEnergy: 40,
    baseHealthStep: 23,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Удар клювом",
        baseDamage: 39,
        baseDamageStep: 8,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Удар молнии",
        baseDamage: 64,
        baseDamageStep: 13,
        energyCost: 16,
        energyCostStep: 3
      },
      {
        name: "Взмах грома",
        baseDamage: 98,
        baseDamageStep: 20,
        energyCost: 29,
        energyCostStep: 6
      }
    ]
  },
  {
    id: 4,
    name: "Пустозвон",
    evolvedName: "Сверхкотовая",
    element: Element.Fire,
    baseHealth: 94,
    baseEnergy: 44,
    baseHealthStep: 19,
    baseEnergyStep: 9,
    abilityKit: [
      {
        name: "Цап-царап",
        baseDamage: 47,
        baseDamageStep: 9,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Звон пустоты",
        baseDamage: 76,
        baseDamageStep: 15,
        energyCost: 20,
        energyCostStep: 4
      },
      {
        name: "Сверхновая",
        baseDamage: 151,
        baseDamageStep: 30,
        energyCost: 44,
        energyCostStep: 9
      }
    ]
  },
  {
    id: 5,
    name: "Лохозавр",
    evolvedName: "Криптид",
    element: Element.Water,
    baseHealth: 252,
    baseEnergy: 42,
    baseHealthStep: 50,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Укус",
        baseDamage: 22,
        baseDamageStep: 4,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Плевок",
        baseDamage: 35,
        baseDamageStep: 7,
        energyCost: 13,
        energyCostStep: 3
      },
      {
        name: "Водяные лучи",
        baseDamage: 56,
        baseDamageStep: 11,
        energyCost: 24,
        energyCostStep: 5
      }
    ]
  },
  {
    id: 6,
    name: "Осьмидор",
    evolvedName: "Морской дьявол",
    element: Element.Water,
    baseHealth: 112,
    baseEnergy: 42,
    baseHealthStep: 22,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Удар щупальцем",
        baseDamage: 37,
        baseDamageStep: 7,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Брызги",
        baseDamage: 60,
        baseDamageStep: 12,
        energyCost: 13,
        energyCostStep: 3
      },
      {
        name: "Водомёты",
        baseDamage: 132,
        baseDamageStep: 26,
        energyCost: 34,
        energyCostStep: 7
      }
    ]
  },
  {
    id: 7,
    name: "Жалокрыл",
    evolvedName: "Мехокрыл",
    element: Element.Fire,
    baseHealth: 108,
    baseEnergy: 42,
    baseHealthStep: 22,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Укус",
        baseDamage: 40,
        baseDamageStep: 8,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Жало",
        baseDamage: 64,
        baseDamageStep: 13,
        energyCost: 19,
        energyCostStep: 4
      },
      {
        name: "Адский напалм",
        baseDamage: 130,
        baseDamageStep: 26,
        energyCost: 37,
        energyCostStep: 7
      }
    ]
  },
  {
    id: 8,
    name: "Слизнекотёнок",
    evolvedName: "Охотник",
    element: Element.Water,
    baseHealth: 158,
    baseEnergy: 40,
    baseHealthStep: 32,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Царапина",
        baseDamage: 31,
        baseDamageStep: 6,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Тьфу!",
        baseDamage: 49,
        baseDamageStep: 10,
        energyCost: 14,
        energyCostStep: 3
      },
      {
        name: "Охота началась!",
        baseDamage: 74,
        baseDamageStep: 15,
        energyCost: 24,
        energyCostStep: 5
      }
    ]
  },
  {
    id: 9,
    name: "Кусьжопик",
    evolvedName: "Хватун",
    element: Element.Water,
    baseHealth: 166,
    baseEnergy: 42,
    baseHealthStep: 33,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Укус",
        baseDamage: 29,
        baseDamageStep: 6,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Водяная хватка",
        baseDamage: 47,
        baseDamageStep: 9,
        energyCost: 13,
        energyCostStep: 3
      },
      {
        name: "Мир дождей",
        baseDamage: 78,
        baseDamageStep: 16,
        energyCost: 25,
        energyCostStep: 5
      }
    ]
  },
  {
    id: 10,
    name: "Тихоход",
    evolvedName: "Водоплюй",
    element: Element.Water,
    baseHealth: 138,
    baseEnergy: 38,
    baseHealthStep: 28,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Перепрыжка",
        baseDamage: 35,
        baseDamageStep: 7,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Струя воды",
        baseDamage: 59,
        baseDamageStep: 12,
        energyCost: 14,
        energyCostStep: 3
      },
      {
        name: "Потоп",
        baseDamage: 89,
        baseDamageStep: 18,
        energyCost: 23,
        energyCostStep: 5
      }
    ]
  },
  {
    id: 11,
    name: "Бутон",
    evolvedName: "Ветролёт",
    element: Element.Air,
    baseHealth: 110,
    baseEnergy: 38,
    baseHealthStep: 22,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Удар листом",
        baseDamage: 40,
        baseDamageStep: 8,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Порыв",
        baseDamage: 65,
        baseDamageStep: 13,
        energyCost: 16,
        energyCostStep: 3
      },
      {
        name: "ЧЕРТОЛЁТ!",
        baseDamage: 96,
        baseDamageStep: 19,
        energyCost: 27,
        energyCostStep: 5
      }
    ]
  },
  {
    id: 12,
    name: "Жуткий наблюдатель",
    evolvedName: "Могильный ветер",
    element: Element.Air,
    baseHealth: 120,
    baseEnergy: 42,
    baseHealthStep: 24,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Взгляд",
        baseDamage: 38,
        baseDamageStep: 8,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Истощение",
        baseDamage: 67,
        baseDamageStep: 13,
        energyCost: 17,
        energyCostStep: 3
      },
      {
        name: "Могильный пробудитель",
        baseDamage: 101,
        baseDamageStep: 20,
        energyCost: 29,
        energyCostStep: 6
      }
    ]
  },
  {
    id: 13,
    name: "Пьющий облака",
    evolvedName: "Пожиратель неба",
    element: Element.Air,
    baseHealth: 238,
    baseEnergy: 46,
    baseHealthStep: 48,
    baseEnergyStep: 9,
    abilityKit: [
      {
        name: "Удар хвостом",
        baseDamage: 24,
        baseDamageStep: 5,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Воздушный поток",
        baseDamage: 38,
        baseDamageStep: 8,
        energyCost: 19,
        energyCostStep: 4
      },
      {
        name: "ДА СВЕРШИТСЯ ПРАВОСУДИЕ И РУХНУТ НЕБЕСА!",
        baseDamage: 115,
        baseDamageStep: 23,
        energyCost: 35,
        energyCostStep: 7
      }
    ]
  },
  {
    id: 14,
    name: "Шипохвост",
    evolvedName: "Тайфун",
    element: Element.Air,
    baseHealth: 174,
    baseEnergy: 44,
    baseHealthStep: 35,
    baseEnergyStep: 9,
    abilityKit: [
      {
        name: "Удар хвостом",
        baseDamage: 43,
        baseDamageStep: 9,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Ветряное лезвие",
        baseDamage: 70,
        baseDamageStep: 14,
        energyCost: 20,
        energyCostStep: 4
      },
      {
        name: "Ураган",
        baseDamage: 112,
        baseDamageStep: 22,
        energyCost: 34,
        energyCostStep: 7
      }
    ]
  },
  {
    id: 15,
    name: "Тыковка",
    evolvedName: "Пугало",
    element: Element.Earth,
    baseHealth: 184,
    baseEnergy: 40,
    baseHealthStep: 37,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Толчок",
        baseDamage: 27,
        baseDamageStep: 5,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Корни",
        baseDamage: 44,
        baseDamageStep: 9,
        energyCost: 18,
        energyCostStep: 4
      },
      {
        name: "Тыквенный ужас",
        baseDamage: 69,
        baseDamageStep: 14,
        energyCost: 30,
        energyCostStep: 6
      }
    ]
  },
  {
    id: 16,
    name: "Отшельник",
    evolvedName: "Прометеец",
    element: Element.Earth,
    baseHealth: 270,
    baseEnergy: 38,
    baseHealthStep: 54,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Удар клешнёй",
        baseDamage: 21,
        baseDamageStep: 4,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Осколок",
        baseDamage: 31,
        baseDamageStep: 6,
        energyCost: 17,
        energyCostStep: 3
      },
      {
        name: "Обвал",
        baseDamage: 49,
        baseDamageStep: 10,
        energyCost: 29,
        energyCostStep: 6
      }
    ]
  },
  {
    id: 17,
    name: "Угвей",
    evolvedName: "Землерой",
    element: Element.Earth,
    baseHealth: 288,
    baseEnergy: 42,
    baseHealthStep: 58,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Крученный панцирь",
        baseDamage: 19,
        baseDamageStep: 4,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Земляной вал",
        baseDamage: 32,
        baseDamageStep: 6,
        energyCost: 18,
        energyCostStep: 4
      },
      {
        name: "Землетрясение",
        baseDamage: 52,
        baseDamageStep: 10,
        energyCost: 31,
        energyCostStep: 6
      }
    ]
  },
  {
    id: 18,
    name: "Дюнный ползун",
    evolvedName: "Железолом",
    element: Element.Earth,
    baseHealth: 156,
    baseEnergy: 40,
    baseHealthStep: 31,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Жало",
        baseDamage: 33,
        baseDamageStep: 7,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Песчаный удар",
        baseDamage: 53,
        baseDamageStep: 11,
        energyCost: 18,
        energyCostStep: 4
      },
      {
        name: "Стальная хватка",
        baseDamage: 83,
        baseDamageStep: 17,
        energyCost: 30,
        energyCostStep: 6
      }
    ]
  },
  {
    id: 19,
    name: "Воронёнок",
    evolvedName: "Ворон тёмного огня",
    element: Element.Fire,
    baseHealth: 91,
    baseEnergy: 40,
    baseHealthStep: 18,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Удар клювом",
        baseDamage: 51,
        baseDamageStep: 10,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Тёмное пламя",
        baseDamage: 81,
        baseDamageStep: 16,
        energyCost: 22,
        energyCostStep: 4
      },
      {
        name: "Чёрный пожар",
        baseDamage: 125,
        baseDamageStep: 25,
        energyCost: 35,
        energyCostStep: 7
      }
    ]
  },
  {
    id: 20,
    name: "Взрывной орех",
    evolvedName: "Стоерос",
    element: Element.Fire,
    baseHealth: 98,
    baseEnergy: 42,
    baseHealthStep: 20,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Искра",
        baseDamage: 49,
        baseDamageStep: 10,
        energyCost: 0,
        energyCostStep: 0
      },
      {
        name: "Взрыв",
        baseDamage: 79,
        baseDamageStep: 16,
        energyCost: 23,
        energyCostStep: 5
      },
      {
        name: "Мегавзрыв",
        baseDamage: 128,
        baseDamageStep: 26,
        energyCost: 37,
        energyCostStep: 7
      }
    ]
  }
];
