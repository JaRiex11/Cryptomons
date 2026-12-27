import { useRef } from 'react';

import BattleTeam from './BattleTeam';
import BattleTargetLine from './BattleTargetLine';
import BattleRoundBanner from './BattleRoundBanner';

export default function BattleArena({
    allyTeam = [],
    enemyTeam = [],

    selectedMonsterIndex = null,
    selectedTargetIndex = null,
    plannedActions = [],

    isChoosingTarget = false,
    disabled = false,

    onSelectMonster,
    onSelectTarget,

    status = 'Бой не начат',

    allyEffects = [],
    enemyEffects = [],
    round = null,
    showRoundBanner = false
}) {
    const arenaRef = useRef(null);

    return (
        <section
            className="battle-arena"
            ref={arenaRef}
        >
        {!disabled && plannedActions.map((action, index) => {
            if (!action || action.target == null) {
                return null;
            }

            const attacker = allyTeam[index];
            const target = enemyTeam[action.target];

            if (
                !attacker ||
                !target ||
                BigInt(attacker.health) <= 0n ||
                BigInt(target.health) <= 0n
            ) {
                return null;
            }

            return (
                <BattleTargetLine
                    key={`${index}-${action.target}`}
                    arenaRef={arenaRef}
                    attackerIndex={index}
                    targetIndex={action.target}
                    isSelected={index === selectedMonsterIndex}
                    visible={true}
                />
            );
        })}

            <BattleRoundBanner
                round={round}
                visible={showRoundBanner}
            />

            <BattleTeam
                monsters={allyTeam}
                side="ally"
                selectedIndex={selectedMonsterIndex}
                plannedActions={plannedActions}
                onSelect={onSelectMonster}
                disabled={disabled}
                effects={allyEffects}
            />

            <div className="battle-arena-center">
                {status && <h2>{status}</h2>}
            </div>

            <BattleTeam
                monsters={enemyTeam}
                side="enemy"
                selectedIndex={selectedTargetIndex}
                isChoosingTarget={isChoosingTarget}
                onSelect={onSelectTarget}
                disabled={disabled}
                effects={enemyEffects}
            />
        </section>
    );
}