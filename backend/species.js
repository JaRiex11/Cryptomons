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
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 100,
    baseEnergy: 15,
    baseHealthStep: 25,
    baseEnergyStep: 3,
    abilityKit: [
      {
        name: "Удар",
        baseDamage: 34,
        baseDamageStep: 7,
        energyCost: 4,
        energyCostStep: 1
      },
      {
        name: "Толчок",
        baseDamage: 54,
        baseDamageStep: 11,
        energyCost: 8,
        energyCostStep: 2
      },
      {
        name: "Фыпованный фквал",
        baseDamage: 85,
        baseDamageStep: 18,
        energyCost: 13,
        energyCostStep: 3
      }
    ]
  },
  {
    id: 2,
    name: "Лучик",
    evolvedName: "Огнёвка",
    element: Element.Fire,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 80,
    baseEnergy: 15,
    baseHealthStep: 15,
    baseEnergyStep: 3,
    abilityKit: [
      {
        name: "Оплеуха",
        baseDamage: 36,
        baseDamageStep: 7,
        energyCost: 4,
        energyCostStep: 1
      },
      {
        name: "Огненный снаряд",
        baseDamage: 58,
        baseDamageStep: 11,
        energyCost: 8,
        energyCostStep: 2
      },
      {
        name: "Огненный шар",
        baseDamage: 90,
        baseDamageStep: 18,
        energyCost: 13,
        energyCostStep: 3
      }
    ]
  },
  {
    id: 3,
    name: "Птица Брух",
    evolvedName: "Громоптица",
    element: Element.Air,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 150,
    baseEnergy: 30,
    baseHealthStep: 20,
    baseEnergyStep: 6,
    abilityKit: [
      {
        name: "Удар клювом",
        baseDamage: 30,
        baseDamageStep: 6,
        energyCost: 8,
        energyCostStep: 2
      },
      {
        name: "Удар молнии",
        baseDamage: 48,
        baseDamageStep: 10,
        energyCost: 15,
        energyCostStep: 3
      },
      {
        name: "Взмах грома",
        baseDamage: 75,
        baseDamageStep: 15,
        energyCost: 26,
        energyCostStep: 5
      }
    ]
  },
  {
    id: 4,
    name: "Пустозвон",
    evolvedName: "Сверхкотовая",
    element: Element.Fire,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 150,
    baseEnergy: 20,
    baseHealthStep: 20,
    baseEnergyStep: 4,
    abilityKit: [
      {
        name: "Цап-царап",
        baseDamage: 30,
        baseDamageStep: 6,
        energyCost: 5,
        energyCostStep: 1
      },
      {
        name: "Звон пустоты",
        baseDamage: 48,
        baseDamageStep: 10,
        energyCost: 10,
        energyCostStep: 2
      },
      {
        name: "Сверхновая",
        baseDamage: 75,
        baseDamageStep: 15,
        energyCost: 17,
        energyCostStep: 3
      }
    ]
  },
  {
    id: 5,
    name: "Лохозавр",
    evolvedName: "Криптид",
    element: Element.Water,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 200,
    baseEnergy: 50,
    baseHealthStep: 35,
    baseEnergyStep: 10,
    abilityKit: [
      {
        name: "Укус",
        baseDamage: 26,
        baseDamageStep: 5,
        energyCost: 12,
        energyCostStep: 2
      },
      {
        name: "Плевок",
        baseDamage: 42,
        baseDamageStep: 8,
        energyCost: 25,
        energyCostStep: 5
      },
      {
        name: "Водяные лучи",
        baseDamage: 65,
        baseDamageStep: 12,
        energyCost: 42,
        energyCostStep: 8
      }
    ]
  },
  {
    id: 6,
    name: "Осьмидор",
    evolvedName: "Морской дьявол",
    element: Element.Water,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 150,
    baseEnergy: 40,
    baseHealthStep: 25,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Удар щупальцем",
        baseDamage: 30,
        baseDamageStep: 6,
        energyCost: 10,
        energyCostStep: 2
      },
      {
        name: "Брызги",
        baseDamage: 48,
        baseDamageStep: 10,
        energyCost: 20,
        energyCostStep: 4
      },
      {
        name: "Водомёты",
        baseDamage: 75,
        baseDamageStep: 15,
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
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 120,
    baseEnergy: 20,
    baseHealthStep: 15,
    baseEnergyStep: 4,
    abilityKit: [
      {
        name: "Укус",
        baseDamage: 33,
        baseDamageStep: 7,
        energyCost: 5,
        energyCostStep: 1
      },
      {
        name: "Жало",
        baseDamage: 53,
        baseDamageStep: 11,
        energyCost: 10,
        energyCostStep: 2
      },
      {
        name: "Адский напалм",
        baseDamage: 82,
        baseDamageStep: 18,
        energyCost: 17,
        energyCostStep: 3
      }
    ]
  },
  {
    id: 8,
    name: "Слизнекотёнок",
    evolvedName: "Охотник",
    element: Element.Water,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 100,
    baseEnergy: 20,
    baseHealthStep: 15,
    baseEnergyStep: 4,
    abilityKit: [
      {
        name: "Царапина",
        baseDamage: 34,
        baseDamageStep: 7,
        energyCost: 5,
        energyCostStep: 1
      },
      {
        name: "Водяной коготь",
        baseDamage: 54,
        baseDamageStep: 11,
        energyCost: 10,
        energyCostStep: 2
      },
      {
        name: "Прилив",
        baseDamage: 85,
        baseDamageStep: 18,
        energyCost: 17,
        energyCostStep: 3
      }
    ]
  },
  {
    id: 9,
    name: "Кусьжопик",
    evolvedName: "Хватун",
    element: Element.Water,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 150,
    baseEnergy: 25,
    baseHealthStep: 25,
    baseEnergyStep: 5,
    abilityKit: [
      {
        name: "Захват",
        baseDamage: 30,
        baseDamageStep: 6,
        energyCost: 6,
        energyCostStep: 1
      },
      {
        name: "Водяная хватка",
        baseDamage: 48,
        baseDamageStep: 10,
        energyCost: 12,
        energyCostStep: 2
      },
      {
        name: "Водоворот",
        baseDamage: 75,
        baseDamageStep: 15,
        energyCost: 21,
        energyCostStep: 4
      }
    ]
  },
  {
    id: 10,
    name: "Тихоход",
    evolvedName: "Водоплюй",
    element: Element.Water,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 120,
    baseEnergy: 20,
    baseHealthStep: 15,
    baseEnergyStep: 4,
    abilityKit: [
      {
        name: "Толчок",
        baseDamage: 33,
        baseDamageStep: 7,
        energyCost: 5,
        energyCostStep: 1
      },
      {
        name: "Струя воды",
        baseDamage: 53,
        baseDamageStep: 11,
        energyCost: 10,
        energyCostStep: 2
      },
      {
        name: "Потоп",
        baseDamage: 82,
        baseDamageStep: 18,
        energyCost: 17,
        energyCostStep: 3
      }
    ]
  },
  {
    id: 11,
    name: "Бутон",
    evolvedName: "Ветролёт",
    element: Element.Air,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 80,
    baseEnergy: 15,
    baseHealthStep: 15,
    baseEnergyStep: 3,
    abilityKit: [
      {
        name: "Удар листом",
        baseDamage: 36,
        baseDamageStep: 7,
        energyCost: 4,
        energyCostStep: 1
      },
      {
        name: "Порыв ветра",
        baseDamage: 58,
        baseDamageStep: 11,
        energyCost: 8,
        energyCostStep: 2
      },
      {
        name: "Ураган",
        baseDamage: 90,
        baseDamageStep: 18,
        energyCost: 13,
        energyCostStep: 3
      }
    ]
  },
  {
    id: 12,
    name: "Жуткий наблюдатель",
    evolvedName: "Могильный ветер",
    element: Element.Air,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 175,
    baseEnergy: 30,
    baseHealthStep: 20,
    baseEnergyStep: 6,
    abilityKit: [
      {
        name: "Касание",
        baseDamage: 28,
        baseDamageStep: 6,
        energyCost: 8,
        energyCostStep: 2
      },
      {
        name: "Призрачный вихрь",
        baseDamage: 45,
        baseDamageStep: 10,
        energyCost: 15,
        energyCostStep: 3
      },
      {
        name: "Могильная буря",
        baseDamage: 70,
        baseDamageStep: 15,
        energyCost: 26,
        energyCostStep: 5
      }
    ]
  },
  {
    id: 13,
    name: "Пьющий облака",
    evolvedName: "Пожиратель неба",
    element: Element.Air,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 250,
    baseEnergy: 60,
    baseHealthStep: 50,
    baseEnergyStep: 12,
    abilityKit: [
      {
        name: "Укус",
        baseDamage: 21,
        baseDamageStep: 4,
        energyCost: 15,
        energyCostStep: 3
      },
      {
        name: "Воздушный поток",
        baseDamage: 34,
        baseDamageStep: 6,
        energyCost: 30,
        energyCostStep: 6
      },
      {
        name: "Поглощение небес",
        baseDamage: 52,
        baseDamageStep: 10,
        energyCost: 51,
        energyCostStep: 10
      }
    ]
  },
  {
    id: 14,
    name: "Шипохвост",
    evolvedName: "Тайфун",
    element: Element.Air,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 150,
    baseEnergy: 40,
    baseHealthStep: 35,
    baseEnergyStep: 8,
    abilityKit: [
      {
        name: "Удар хвостом",
        baseDamage: 30,
        baseDamageStep: 6,
        energyCost: 10,
        energyCostStep: 2
      },
      {
        name: "Ветряное лезвие",
        baseDamage: 48,
        baseDamageStep: 10,
        energyCost: 20,
        energyCostStep: 4
      },
      {
        name: "Тайфун",
        baseDamage: 75,
        baseDamageStep: 15,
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
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 150,
    baseEnergy: 20,
    baseHealthStep: 30,
    baseEnergyStep: 4,
    abilityKit: [
      {
        name: "Удар лозой",
        baseDamage: 30,
        baseDamageStep: 6,
        energyCost: 5,
        energyCostStep: 1
      },
      {
        name: "Корни",
        baseDamage: 48,
        baseDamageStep: 10,
        energyCost: 10,
        energyCostStep: 2
      },
      {
        name: "Тыквенный обвал",
        baseDamage: 75,
        baseDamageStep: 15,
        energyCost: 17,
        energyCostStep: 3
      }
    ]
  },
  {
    id: 16,
    name: "Отшельник",
    evolvedName: "Прометеец",
    element: Element.Earth,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 200,
    baseEnergy: 25,
    baseHealthStep: 35,
    baseEnergyStep: 5,
    abilityKit: [
      {
        name: "Удар клешнёй",
        baseDamage: 26,
        baseDamageStep: 5,
        energyCost: 6,
        energyCostStep: 1
      },
      {
        name: "Каменный осколок",
        baseDamage: 42,
        baseDamageStep: 8,
        energyCost: 12,
        energyCostStep: 2
      },
      {
        name: "Обвал",
        baseDamage: 65,
        baseDamageStep: 12,
        energyCost: 21,
        energyCostStep: 4
      }
    ]
  },
  {
    id: 17,
    name: "Угвей",
    evolvedName: "Землерой",
    element: Element.Earth,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 200,
    baseEnergy: 30,
    baseHealthStep: 35,
    baseEnergyStep: 6,
    abilityKit: [
      {
        name: "Удар панцирем",
        baseDamage: 26,
        baseDamageStep: 5,
        energyCost: 8,
        energyCostStep: 2
      },
      {
        name: "Земляной вал",
        baseDamage: 42,
        baseDamageStep: 8,
        energyCost: 15,
        energyCostStep: 3
      },
      {
        name: "Землетрясение",
        baseDamage: 65,
        baseDamageStep: 12,
        energyCost: 26,
        energyCostStep: 5
      }
    ]
  },
  {
    id: 18,
    name: "Дюнный ползун",
    evolvedName: "Железолом",
    element: Element.Earth,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 130,
    baseEnergy: 20,
    baseHealthStep: 30,
    baseEnergyStep: 4,
    abilityKit: [
      {
        name: "Укус",
        baseDamage: 32,
        baseDamageStep: 6,
        energyCost: 5,
        energyCostStep: 1
      },
      {
        name: "Песчаный удар",
        baseDamage: 51,
        baseDamageStep: 10,
        energyCost: 10,
        energyCostStep: 2
      },
      {
        name: "Железный пролом",
        baseDamage: 80,
        baseDamageStep: 15,
        energyCost: 17,
        energyCostStep: 3
      }
    ]
  },
  {
    id: 19,
    name: "Воронёнок",
    evolvedName: "Ворон тёмного огня",
    element: Element.Fire,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 150,
    baseEnergy: 30,
    baseHealthStep: 25,
    baseEnergyStep: 6,
    abilityKit: [
      {
        name: "Удар клювом",
        baseDamage: 30,
        baseDamageStep: 6,
        energyCost: 8,
        energyCostStep: 2
      },
      {
        name: "Тёмное пламя",
        baseDamage: 48,
        baseDamageStep: 10,
        energyCost: 15,
        energyCostStep: 3
      },
      {
        name: "Чёрный пожар",
        baseDamage: 75,
        baseDamageStep: 15,
        energyCost: 26,
        energyCostStep: 5
      }
    ]
  },
  {
    id: 20,
    name: "Взрывной орех",
    evolvedName: "Стоерос",
    element: Element.Fire,
    sprites: {
      base: "../frontend/src/assets/monsters/bush.png",
      evolved: "../frontend/src/assets/monsters/evolution/bush2.png"
    },
    baseHealth: 50,
    baseEnergy: 10,
    baseHealthStep: 10,
    baseEnergyStep: 2,
    abilityKit: [
      {
        name: "Щелчок",
        baseDamage: 39,
        baseDamageStep: 8,
        energyCost: 2,
        energyCostStep: 1
      },
      {
        name: "Искра",
        baseDamage: 62,
        baseDamageStep: 13,
        energyCost: 5,
        energyCostStep: 1
      },
      {
        name: "Мегавзрыв",
        baseDamage: 98,
        baseDamageStep: 20,
        energyCost: 8,
        energyCostStep: 2
      }
    ]
  }
];
