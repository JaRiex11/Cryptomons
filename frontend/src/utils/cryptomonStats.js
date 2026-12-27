export const EXP_PER_LEVEL = 100n;
export const EVOLUTION_LEVEL = 3n;

export function getLevel(exp) {
    return BigInt(exp) / EXP_PER_LEVEL + 1n;
}

export function getCurrentExp(exp) {
    return BigInt(exp) % EXP_PER_LEVEL;
}

export function calculateStat(baseValue, step, level) {
    return BigInt(baseValue) +
        BigInt(step) * (BigInt(level) - 1n);
}

export function getCryptomonStats(cryptomon, species) {
    const exp = BigInt(cryptomon.exp);
    const level = getLevel(exp);
    const currentExp = getCurrentExp(exp);

    const isEvolved =
        Number(cryptomon.evolutionStage) >= 2;

    const maxHealth = calculateStat(
        species.baseHealth,
        species.baseHealthStep,
        level
    );

    const maxEnergy = calculateStat(
        species.baseEnergy,
        species.baseEnergyStep,
        level
    );

    const abilities = species.abilityKit.map(
        (ability, index) => ({
            name: ability.name,

            damage: calculateStat(
                ability.baseDamage,
                ability.baseDamageStep,
                level
            ),

            energyCost: calculateStat(
                ability.energyCost,
                ability.energyCostStep,
                level
            ),

            isUnlocked: index < 2 || isEvolved
        })
    );

    return {
        exp,
        level,
        currentExp,
        maxHealth,
        maxEnergy,
        abilities,
        isEvolved
    };
}
