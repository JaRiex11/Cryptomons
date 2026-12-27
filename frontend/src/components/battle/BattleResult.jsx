export default function BattleResult({
    allyTeam = [],
    isVictory = false,
    onExit
}) {
    return (
        <div className="battle-result-overlay">
            <section
                className="battle-result"
                role="dialog"
                aria-modal="true"
                aria-labelledby="battle-result-title"
            >
                <div className="battle-result-heading">
                    <h1
                        id="battle-result-title"
                        className={
                            isVictory
                                ? 'battle-result-victory'
                                : 'battle-result-defeat'
                        }
                    >
                        {isVictory
                            ? 'Победа!'
                            : 'Поражение'}
                    </h1>

                    <p>Сражение завершено</p>
                </div>

                <h3>Награды криптомонов</h3>

                <div className="battle-result-team">
                    {allyTeam.map(monster => {
                        const isAlive =
                            BigInt(monster.health) > 0n;

                        const reward = isVictory
                            ? isAlive ? 25 : 15
                            : 10;

                        return (
                            <div
                                key={monster.id.toString()}
                                className={
                                    `battle-result-monster ${
                                        isAlive ? 'alive' : 'dead'
                                    }`
                                }
                            >
                                <img
                                    className="battle-result-sprite"
                                    src={monster.sprite}
                                    alt={monster.name}
                                    draggable={false}
                                />

                                <strong>
                                    {monster.name}
                                </strong>

                                <span
                                    className="battle-result-monster-status"
                                >
                                    {isAlive
                                        ? 'Выжил'
                                        : 'Погиб'}
                                </span>

                                <span
                                    className="battle-result-reward"
                                >
                                    +{reward} XP
                                </span>
                            </div>
                        );
                    })}
                </div>

                <button
                    type="button"
                    className="battle-matchmaking-button"
                    onClick={onExit}
                    autoFocus
                >
                    Вернуться в главное меню
                </button>
            </section>
        </div>
    );
}