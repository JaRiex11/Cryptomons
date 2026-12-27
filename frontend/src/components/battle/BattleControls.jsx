import BattleAbility from './BattleAbility';

import {
    isBattleAbilityAvailable
} from '../../hooks/useBattlePlanning';

const abilityLabels = [
    'Базовая атака',
    'Стихийная атака',
    'Ультимативная способность'
];

export default function BattleControls({
    monster = null,

    selectedAbilityIndex = null,
    plannedCount = 0,
    aliveCount = 0,

    onSelectAbility,
    onSubmit,

    canSubmit = false,
    disabled = false,

    isTransacting = false,
    isSubmitted = false,
    isBattleFinished = false
}) {
    let submitLabel = 'Подтвердить действия';

    if (isBattleFinished) {
        submitLabel = 'Бой завершён';

    } else if (isTransacting) {
        submitLabel = 'Отправка действий...';

    } else if (isSubmitted) {
        submitLabel = 'Ожидание противника';
    }

    return (
        <section className="battle-controls">
            <div className="battle-controls-main">
                <div className="battle-controls-heading">
                    <h3>
                        {monster
                            ? `Способности: ${monster.name}`
                            : 'Способности'}
                    </h3>

                    {aliveCount > 0 && (
                        <span className="battle-planning-progress">
                            Действия: {plannedCount} / {aliveCount}
                        </span>
                    )}
                </div>

                <div className="battle-abilities">
                    {abilityLabels.map((label, index) => (
                        <BattleAbility
                            key={index}
                            label={label}
                            ability={monster?.abilities?.[index]}
                            isSelected={selectedAbilityIndex === index}
                            disabled={
                                disabled ||
                                !isBattleAbilityAvailable(monster, index)
                            }
                            onSelect={() => onSelectAbility?.(index)}
                        />
                    ))}
                </div>
            </div>

            <div className="battle-controls-submit">
                <button
                    type="button"
                    className="battle-submit-button"
                    disabled={
                        disabled ||
                        !canSubmit ||
                        typeof onSubmit !== 'function'
                    }
                    onClick={onSubmit}
                >
                    {submitLabel}
                </button>
            </div>
        </section>
    );
}