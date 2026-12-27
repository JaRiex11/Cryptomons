import BattleMonster from './BattleMonster';

import {
    isBattleMonsterAlive
} from '../../hooks/useBattlePlanning';

export default function BattleTeam({
    monsters = [],
    side = 'ally',

    selectedIndex = null,
    plannedActions = [],

    isChoosingTarget = false,
    disabled = false,

    effects = [],

    onSelect
}) {
    const isAlly = side === 'ally';

    return (
        <div className={`battle-team battle-team-${side}`}>
            {[0, 1, 2].map(index => {
                const monster = monsters[index] ?? null;
                const isAlive = isBattleMonsterAlive(monster);

                const isSelectable = !disabled &&
                    isAlive &&
                    (isAlly || isChoosingTarget);

                return (
                    <div
                        key={index}
                        className={`battle-position battle-position-${index + 1}`}
                    >
                        <BattleMonster
                            monster={monster}
                            side={side}
                            effect={effects[index] ?? null}
                            isSelected={selectedIndex === index}
                            isSelectable={isSelectable}
                            isTarget={!isAlly && isSelectable}
                            hasAction={
                                isAlly &&
                                isAlive &&
                                plannedActions[index] != null
                            }
                            onSelect={() => onSelect?.(index)}
                        />
                    </div>
                );
            })}
        </div>
    );
}