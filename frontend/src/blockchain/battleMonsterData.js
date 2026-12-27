import {
    getCryptomon,
    getSpecies
} from './cryptomonService';

import { getCryptomonStats } from '../utils/cryptomonStats';
import { speciesVisuals } from '../data/speciesVisuals';

import fireIcon from '../assets/fire.svg';
import windIcon from '../assets/wind.svg';
import earthIcon from '../assets/earth.svg';
import waterIcon from '../assets/water.svg';

const elementVisuals = {
    1: {
        name: 'Огонь',
        icon: fireIcon
    },
    2: {
        name: 'Воздух',
        icon: windIcon
    },
    3: {
        name: 'Земля',
        icon: earthIcon
    },
    4: {
        name: 'Вода',
        icon: waterIcon
    }
};

// Получение постоянных характеристик боевого криптомона
export async function getBattleMonsterData(id) {
    const cryptomon = await getCryptomon(id);

    const species = await getSpecies(
        cryptomon.speciesId
    );

    const stats = getCryptomonStats(
        cryptomon,
        species
    );

    const visuals = speciesVisuals[
        Number(cryptomon.speciesId)
    ];

    const element = Number(species.element);
    const elementVisual = elementVisuals[element];

    const name = stats.isEvolved
        ? visuals?.evolvedName ?? species.name
        : species.name;

    const sprite = stats.isEvolved
        ? visuals?.sprites.evolved
        : visuals?.sprites.base;

    return {
        id: BigInt(id),

        name,
        sprite,

        element,
        elementName: elementVisual?.name ?? '',
        elementIcon: elementVisual?.icon ?? null,

        level: stats.level,

        maxHealth: stats.maxHealth,
        maxEnergy: stats.maxEnergy,

        abilities: stats.abilities,

        isEvolved: stats.isEvolved
    };
}

// Получение постоянных характеристик всей команды
export async function getBattleTeamData(teamIds) {
    return Promise.all(
        teamIds.map(id => getBattleMonsterData(id))
    );
}

// Добавление текущего состояния криптомонов в бою
export function applyBattleTeamState(
    team,
    health,
    energy
) {
    return team.map((monster, index) => ({
        ...monster,

        health: BigInt(health[index]),
        energy: BigInt(energy[index])
    }));
}