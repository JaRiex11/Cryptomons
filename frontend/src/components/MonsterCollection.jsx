import MonsterCard from './MonsterCard';

export default function MonsterCollection({
    monsters = [],
    fruits = null,
    isLoading = false,
    isTransacting = false,
    isContractReady = false,
    blockchainTime = null,
    onCompleteEvolution,
    onReviveCryptomon,
    error = '',
}) {
    return (
        <div className="monster-collection">

            <div className="monster-collection-header">
                <h1>Монстры</h1>

                <div className="monster-collection-count">
                    <span>Количество</span>

                    <strong>
                        {isContractReady &&
                        (!isLoading || monsters.length > 0) &&
                        (!error || monsters.length > 0)
                            ? monsters.length
                            : '—'}
                    </strong>
                </div>
            </div>

            {!isContractReady ? (
                <p className="monster-collection-message">
                    Игровой контракт пока недоступен
                </p>
            ) : isLoading && monsters.length === 0 ? (
                <p className="monster-collection-message">
                    Загрузка коллекции...
                </p>
            ) : error && monsters.length === 0 ? (
                <p className="monster-collection-error">
                    {error}
                </p>
            ) : monsters.length === 0 ? (
                <p className="monster-collection-message">
                    У вас пока нет криптомонов.
                    Получить их можно в CryptoPon.
                </p>
            ) : (
                <>
                    {error && (
                        <p className="monster-collection-error">
                            {error}
                        </p>
                    )}

                    <div className="monster-collection-grid">
                        {monsters.map(monster => (
                            <MonsterCard
                                key={monster.id.toString()}
                                cryptomon={monster.cryptomon}
                                species={monster.species}
                                fruits={fruits}
                                blockchainTime={blockchainTime}
                                disabled={
                                    isLoading ||
                                    isTransacting ||
                                    !isContractReady
                                }
                                onCompleteEvolution={
                                    onCompleteEvolution
                                        ? () => onCompleteEvolution(monster.id)
                                        : undefined
                                }
                                onReviveCryptomon={
                                    onReviveCryptomon
                                        ? () => onReviveCryptomon(monster.id)
                                        : undefined
                                }
                            />
                        ))}
                    </div>
                </>
            )}

        </div>
    );
}