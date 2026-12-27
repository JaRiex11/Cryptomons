import { useState } from 'react';

export function isBattleMonsterAlive(monster) {
    return monster != null &&
        BigInt(monster.health ?? 0) > 0n;
}

export function isBattleAbilityAvailable(monster, abilityIndex) {
    if (!isBattleMonsterAlive(monster)) {
        return false;
    }

    const ability = monster.abilities?.[abilityIndex];

    if (!ability || !ability.isUnlocked) {
        return false;
    }

    return BigInt(monster.energy) >= BigInt(ability.energyCost);
}

export default function useBattlePlanning({
    allyTeam = [],
    enemyTeam = [],
    disabled = false
}) {
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [selectedAbilityIndex, setSelectedAbilityIndex] = useState(null);

    const [plannedActions, setPlannedActions] = useState([
        null,
        null,
        null
    ]);

    const firstAliveIndex = allyTeam.findIndex(isBattleMonsterAlive);

    const selectedMonsterIndex = isBattleMonsterAlive(
        allyTeam[selectedIndex]
    )
        ? selectedIndex
        : firstAliveIndex >= 0
            ? firstAliveIndex
            : null;

    const selectedMonster = selectedMonsterIndex !== null
        ? allyTeam[selectedMonsterIndex]
        : null;

    const selectedAction = selectedMonsterIndex !== null
        ? plannedActions[selectedMonsterIndex]
        : null;

    const activeAbilityIndex = selectedAbilityIndex
        ?? selectedAction?.ability
        ?? null;

    const isChoosingTarget = !disabled &&
        activeAbilityIndex !== null &&
        isBattleAbilityAvailable(
            selectedMonster,
            activeAbilityIndex
        );

    const isActionValid = (action, index) => {
        return action !== null &&
            isBattleAbilityAvailable(
                allyTeam[index],
                action.ability
            ) &&
            isBattleMonsterAlive(enemyTeam[action.target]);
    };

    const aliveCount = allyTeam.filter(
        isBattleMonsterAlive
    ).length;

    const plannedCount = allyTeam.filter((monster, index) => {
        return isBattleMonsterAlive(monster) &&
            isActionValid(plannedActions[index] ?? null, index);
    }).length;

    const canSubmit = !disabled &&
        aliveCount > 0 &&
        plannedCount === aliveCount;

    const selectMonster = (index) => {
        if (disabled || !isBattleMonsterAlive(allyTeam[index])) {
            return;
        }

        setSelectedIndex(index);
        setSelectedAbilityIndex(null);
    };

    const selectAbility = (index) => {
        if (
            disabled ||
            !isBattleAbilityAvailable(selectedMonster, index)
        ) {
            return;
        }

        setSelectedAbilityIndex(index);
    };

    const selectTarget = (targetIndex) => {
        if (
            !isChoosingTarget ||
            selectedMonsterIndex === null ||
            !isBattleMonsterAlive(enemyTeam[targetIndex])
        ) {
            return;
        }

        const newActions = [...plannedActions];

        newActions[selectedMonsterIndex] = {
            ability: activeAbilityIndex,
            target: targetIndex
        };

        setPlannedActions(newActions);

        // Ищем следующего живого криптомона без действия.
        for (let offset = 1; offset < 3; offset++) {
            const index = (selectedMonsterIndex + offset) % 3;

            if (
                isBattleMonsterAlive(allyTeam[index]) &&
                !isActionValid(newActions[index], index)
            ) {
                setSelectedIndex(index);
                setSelectedAbilityIndex(null);
                return;
            }
        }

        // Все действия назначены.
        setSelectedAbilityIndex(null);
    };

    const resetPlanning = () => {
        setSelectedIndex(null);
        setSelectedAbilityIndex(null);
        setPlannedActions([null, null, null]);
    };

    return {
        selectedMonster,
        selectedMonsterIndex,
        selectedAbilityIndex: activeAbilityIndex,
        selectedAction,

        plannedActions,
        plannedCount,
        aliveCount,

        isChoosingTarget,
        canSubmit,

        selectMonster,
        selectAbility,
        selectTarget,
        resetPlanning
    };
}