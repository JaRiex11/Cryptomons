export default function EvolutionStatus({
    cryptomon,
    level,
    blockchainTime,
    onCompleteEvolution,
    disabled = false
}) {
    const isEvolved =
        Number(cryptomon.evolutionStage) >= 2;

    const endsAt = BigInt(cryptomon.evolutionEndsAt);
    const isEvolving = !isEvolved && endsAt > 0n;

    if (isEvolved) {
        return (
            <div className="evolution-status evolved">
                Эволюционировал
            </div>
        );
    }

    if (!isEvolving) {
        return (
            <div className="evolution-status">
                {level < 3n
                    ? 'Эволюция с 3-го уровня'
                    : 'Эволюция не начата'}
            </div>
        );
    }

    if (blockchainTime == null) {
        return (
            <div className="evolution-status">
                Эволюция началась
            </div>
        );
    }

    const remaining = endsAt - BigInt(blockchainTime);
    const isReady = remaining <= 0n;

    if (isReady) {
        return (
            <div className="evolution-status evolving">
                {onCompleteEvolution ? (
                    <button
                        className="replace-team"
                        disabled={disabled}
                        onClick={onCompleteEvolution}
                    >
                        Завершить эволюцию
                    </button>
                ) : (
                    <strong>Готов к эволюции</strong>
                )}
            </div>
        );
    }

    const seconds = Number(isReady ? 0n : remaining);

    const days = Math.floor(seconds / 86400);
    const hours = Math.floor(seconds % 86400 / 3600);
    const minutes = Math.floor(seconds % 3600 / 60);
    const secs = seconds % 60;

    const progress = Math.min(
        100,
        Math.max(0, (1 - seconds / 259200) * 100)
    );

    return (
        <div className="evolution-status evolving">
            <strong>Эволюционирует</strong>

            <span>
                {days}д {hours}ч {minutes}м {secs}с
            </span>

            <div className="evolution-progress">
                <div
                    className="evolution-progress-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    );
}
