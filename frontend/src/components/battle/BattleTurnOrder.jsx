import {
    getBattleTurnOrder
} from '../../utils/battleTurnOrder';

export default function BattleTurnOrder({
    allyTeam = [],
    enemyTeam = [],
    isPlayerOne = false
}) {
    const turnOrder = getBattleTurnOrder(
        allyTeam,
        enemyTeam,
        isPlayerOne
    );

    if (turnOrder.length === 0) {
        return null;
    }

    return (
        <section className="battle-turn-order">
            <span className="battle-turn-order-title">
                Очерёдность атак
            </span>

            <div className="battle-turn-order-list">
                {turnOrder.map((item, index) => (
                    <div
                        key={`${item.side}-${item.monster.id}`}
                        className={
                            `battle-turn-order-item ${item.side}`
                        }
                        title={
                            `${item.monster.name} — ` +
                            `Ур. ${item.monster.level}`
                        }
                    >
                        <span className="battle-turn-order-number">
                            {index + 1}
                        </span>

                        <img
                            className="battle-turn-order-sprite"
                            src={item.monster.sprite}
                            alt={item.monster.name}
                            draggable={false}
                        />

                        <span className="battle-turn-order-level">
                            Ур. {item.monster.level.toString()}
                        </span>
                    </div>
                ))}
            </div>
        </section>
    );
}