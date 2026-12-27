import MonsterCard from './MonsterCard';

export default function MonsterSelection({
    monsters = [],
    selectedIds = [],
    onSelect,
    onClose,
}) {
    const availableMonsters = monsters.filter(monster =>
        !selectedIds.some(
            id => String(id) === String(monster.id)
        )
    );

    return (
        <div
            className="monster-selection-overlay"
            onClick={onClose}
        >
            <div
                className="monster-selection-modal"
                onClick={event => event.stopPropagation()}
            >
                <div className="monster-selection-header">
                    <h2>Выбор криптомона</h2>

                    <button
                        className="monster-selection-close"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                {availableMonsters.length === 0 ? (
                    <p className="monster-selection-empty">
                        Нет доступных криптомонов
                    </p>
                ) : (
                    <div className="monster-selection-grid">

                        {availableMonsters.map(monster => (
                            <div
                                className="monster-selection-item"
                                key={monster.id.toString()}
                            >
                                <MonsterCard
                                    cryptomon={monster.cryptomon}
                                    species={monster.species}
                                />

                                <button
                                    className="replace-team"
                                    onClick={() => onSelect(monster.id)}
                                >
                                    Выбрать
                                </button>
                            </div>
                        ))}

                    </div>
                )}

                <button
                    className="replace-team"
                    onClick={onClose}
                >
                    Отмена
                </button>

            </div>
        </div>
    );
}