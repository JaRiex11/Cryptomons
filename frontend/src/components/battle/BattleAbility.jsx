export default function BattleAbility({
    ability = null,
    label,
    isSelected = false,
    disabled = false,
    onSelect
}) {
    return (
        <button
            type="button"
            className={`battle-ability ${isSelected ? 'selected' : ''}`}
            disabled={disabled}
            onClick={onSelect}
        >
            <strong>
                {ability?.name ?? label}
            </strong>

            {ability && (
                <div className="battle-ability-stats">
                    <span>
                        Урон: {ability.damage.toString()}
                    </span>

                    <span>
                        EN: {ability.energyCost.toString()}
                    </span>
                </div>
            )}

            {ability && !ability.isUnlocked && (
                <small>
                    Требуется эволюция
                </small>
            )}

            {ability?.isUnlocked && disabled && (
                <small>
                    Недоступно
                </small>
            )}
        </button>
    );
}