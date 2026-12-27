export default function BattleHeader({
    round = null
}) {
    return (
        <header className="battle-header">
            <div className="battle-player battle-player-ally">
                <h2>Ваша команда</h2>
            </div>

            <div className="battle-round">
                <span>Раунд</span>
                <strong>{round?.toString() ?? '—'}</strong>
            </div>

            <div className="battle-player battle-player-enemy">
                <h2>Противник</h2>
            </div>
        </header>
    );
}