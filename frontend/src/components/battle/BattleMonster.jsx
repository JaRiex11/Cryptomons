function getPercentage(current, max) {
    if (current == null || max == null || Number(max) <= 0) {
        return 0;
    }

    return Math.max(
        0,
        Math.min(100, Number(current) / Number(max) * 100)
    );
}

export default function BattleMonster({
    monster = null,

    side = 'ally',
    effect = null,

    isSelected = false,
    isSelectable = false,
    isTarget = false,
    hasAction = false,

    onSelect
}) {
    const isDead = monster !== null &&
        BigInt(monster.health ?? 0) === 0n;

    const healthPercentage = getPercentage(
        monster?.health,
        monster?.maxHealth
    );

    const energyPercentage = getPercentage(
        monster?.energy,
        monster?.maxEnergy
    );

    const className = [
        'battle-monster',
        !monster && 'empty',
        isDead && 'dead',
        isSelected && !isDead && 'selected',
        isSelectable && 'selectable',
        isTarget && 'targetable',
        hasAction && 'action-planned',

        effect?.type === 'attack' && 'attacking',
        effect?.type === 'hit' && 'taking-damage',
        effect?.type === 'death' && 'dying'
    ].filter(Boolean).join(' ');

    return (
        <button
            type="button"
            className={className}
            onClick={onSelect}
            disabled={!isSelectable}
        >
            <div className="battle-monster-info">
                <div className="battle-monster-title">
                    {monster?.elementIcon && (
                        <img
                            className="battle-element-icon"
                            src={monster.elementIcon}
                            alt={monster.elementName ?? ''}
                        />
                    )}

                    <strong>
                        {monster?.name ?? 'Пустой слот'}
                    </strong>

                    {monster?.level != null && (
                        <span>
                            Lv. {monster.level.toString()}
                        </span>
                    )}

                    {hasAction && (
                        <span className="battle-action-check">
                            ✓
                        </span>
                    )}
                </div>

                <div className="battle-stat">
                    <span>HP</span>

                    <div className="battle-stat-bar">
                        <div
                            className="battle-health-fill"
                            style={{ width: `${healthPercentage}%` }}
                        />
                    </div>

                    <span>
                        {monster
                            ? `${monster.health} / ${monster.maxHealth}`
                            : '—'}
                    </span>
                </div>

                <div className="battle-stat">
                    <span>EN</span>

                    <div className="battle-stat-bar">
                        <div
                            className="battle-energy-fill"
                            style={{ width: `${energyPercentage}%` }}
                        />
                    </div>

                    <span>
                        {monster
                            ? `${monster.energy} / ${monster.maxEnergy}`
                            : '—'}
                    </span>
                </div>
            </div>

            <div className="battle-monster-body">
                <div className="battle-monster-platform" />

                {monster?.sprite && (
                    <div className="battle-monster-motion">
                        <img
                            key={effect?.id ?? 'idle'}
                            className="battle-monster-sprite"
                            src={monster.sprite}
                            alt={monster.name}
                            draggable={false}
                            style={{
                                '--attack-direction': side === 'ally' ? 1 : -1
                            }}
                        />
                    </div>
                )}

                {effect?.damage != null && BigInt(effect.damage) > 0n && (
                    <span
                        key={`damage-${effect.id}`}
                        className="battle-damage-number"
                    >
                        -{effect.damage.toString()}
                    </span>
                )}

                {isDead && (
                    <span className="battle-monster-dead-label">
                        Погиб
                    </span>
                )}
            </div>
        </button>
    );
}