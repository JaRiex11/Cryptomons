export default function BattleRoundBanner({
    round = null,
    visible = false
}) {
    if (!visible || round == null) {
        return null;
    }

    return (
        <div
            key={round.toString()}
            className="battle-round-banner"
            role="status"
        >
            <span>Раунд</span>
            <strong>{round.toString()}</strong>
        </div>
    );
}