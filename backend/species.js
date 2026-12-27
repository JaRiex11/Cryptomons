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
    name: 'Кустик',
    evolvedName: 'Фыпастик',
    element: Element.Earth,

    sprites: {
      base: '../frontend/src/assets/monsters/bush.png',
      evolved: '../frontend/src/assets/monsters/evolution/bush2.png',
    },

    baseHealth: 100,
    baseEnergy: 50,

    baseHealthStep: 10,
    baseEnergyStep: 5,

    abilityKit: [
      {
        name: 'Удар',
        baseDamage: 20,
        baseDamageStep: 2,
        energyCost: 25,
        energyCostStep: 0,
      },
      {
        name: 'Толчок',
        baseDamage: 30,
        baseDamageStep: 3,
        energyCost: 25,
        energyCostStep: 0,
      },
      {
        name: 'Фыпованный фквал',
        baseDamage: 50,
        baseDamageStep: 5,
        energyCost: 50,
        energyCostStep: 0,
      },
    ],
  },
  {
    id: 2,
    name: 'Лучик',
    evolvedName: 'Огневка',
    element: Element.Fire,

    sprites: {
      base: '../frontend/src/assets/monsters/beam.png',
      evolved: '../frontend/src/assets/monsters/evolution/beam2.png',
    },

    baseHealth: 80,
    baseEnergy: 60,

    baseHealthStep: 8,
    baseEnergyStep: 6,

    abilityKit: [
      {
        name: 'Оплеуха',
        baseDamage: 25,
        baseDamageStep: 3,
        energyCost: 10,
        energyCostStep: 0,
      },
      {
        name: 'Огненный снаряд',
        baseDamage: 40,
        baseDamageStep: 4,
        energyCost: 20,
        energyCostStep: 0,
      },
      {
        name: 'Огненный шар',
        baseDamage: 65,
        baseDamageStep: 7,
        energyCost: 55,
        energyCostStep: 0,
      },
    ],
  },
  {
    id: 3,
    name: 'Птица Брух',
    evolvedName: 'Громоптица',
    element: Element.Air,

    sprites: {
      base: '../frontend/src/assets/monsters/bruh.png',
      evolved: '../frontend/src/assets/monsters/evolution/bruh2.png',
    },

    baseHealth: 150,
    baseEnergy: 75,

    baseHealthStep: 15,
    baseEnergyStep: 8,

    abilityKit: [
      {
        name: 'Удар клювом',
        baseDamage: 30,
        baseDamageStep: 3,
        energyCost: 15,
        energyCostStep: 0,
      },
      {
        name: 'Удар молнии',
        baseDamage: 45,
        baseDamageStep: 5,
        energyCost: 25,
        energyCostStep: 0,
      },
      {
        name: 'Взмах грома',
        baseDamage: 75,
        baseDamageStep: 8,
        energyCost: 60,
        energyCostStep: 0,
      },
    ],
  },
  {
    id: 4,
    name: 'Пустозвон',
    evolvedName: 'Сверхкотовая',
    element: Element.Fire,

    sprites: {
      base: '../frontend/src/assets/monsters/cat.png',
      evolved: '../frontend/src/assets/monsters/evolution/cat2.png',
    },

    baseHealth: 120,
    baseEnergy: 90,

    baseHealthStep: 12,
    baseEnergyStep: 9,

    abilityKit: [
      {
        name: 'Цап-царап',
        baseDamage: 25,
        baseDamageStep: 3,
        energyCost: 10,
        energyCostStep: 0,
      },
      {
        name: 'Звон пустоты',
        baseDamage: 40,
        baseDamageStep: 4,
        energyCost: 20,
        energyCostStep: 0,
      },
      {
        name: 'Сверхновая',
        baseDamage: 100,
        baseDamageStep: 10,
        energyCost: 150,
        energyCostStep: 0,
      },
    ],
  },
  {
    id: 5,
    name: 'Лохозавр',
    evolvedName: 'Криптид',
    element: Element.Water,

    sprites: {
      base: '../frontend/src/assets/monsters/loh.png',
      evolved: '../frontend/src/assets/monsters/evolution/loh2.png',
    },

    baseHealth: 200,
    baseEnergy: 60,

    baseHealthStep: 20,
    baseEnergyStep: 6,

    abilityKit: [
      {
        name: 'Укус',
        baseDamage: 22,
        baseDamageStep: 2,
        energyCost: 15,
        energyCostStep: 0,
      },
      {
        name: 'Плевок',
        baseDamage: 35,
        baseDamageStep: 4,
        energyCost: 25,
        energyCostStep: 0,
      },
      {
        name: 'Водяные лучи',
        baseDamage: 70,
        baseDamageStep: 7,
        energyCost: 65,
        energyCostStep: 0,
      },
    ],
  },
  {
    id: 6,
    name: 'Осьмидор',
    evolvedName: 'Морской дьявол',
    element: Element.Water,

    sprites: {
      base: '../frontend/src/assets/monsters/octo.png',
      evolved: '../frontend/src/assets/monsters/evolution/octo2.png',
    },

    baseHealth: 150,
    baseEnergy: 60,

    baseHealthStep: 15,
    baseEnergyStep: 6,

    abilityKit: [
      {
        name: 'Удар щупальцем',
        baseDamage: 35,
        baseDamageStep: 4,
        energyCost: 10,
        energyCostStep: 0,
      },
      {
        name: 'Брызги',
        baseDamage: 55,
        baseDamageStep: 6,
        energyCost: 20,
        energyCostStep: 0,
      },
      {
        name: 'Водомёты',
        baseDamage: 90,
        baseDamageStep: 9,
        energyCost: 60,
        energyCostStep: 0,
      },
    ],
  },
  {
    id: 7,
    name: 'Жалокрыл',
    evolvedName: 'Мехокрыл',
    element: Element.Fire,

    sprites: {
      base: '../frontend/src/assets/monsters/wasp.png',
      evolved: '../frontend/src/assets/monsters/evolution/wasp2.png',
    },

    baseHealth: 130,
    baseEnergy: 80,

    baseHealthStep: 13,
    baseEnergyStep: 8,

    abilityKit: [
      {
        name: 'Укус',
        baseDamage: 30,
        baseDamageStep: 3,
        energyCost: 10,
        energyCostStep: 0,
      },
      {
        name: 'Жало',
        baseDamage: 50,
        baseDamageStep: 5,
        energyCost: 20,
        energyCostStep: 0,
      },
      {
        name: 'Адский напалм',
        baseDamage: 95,
        baseDamageStep: 10,
        energyCost: 110,
        energyCostStep: 0,
      },
    ],
  },
];