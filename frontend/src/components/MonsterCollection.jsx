import MonsterCard from './MonsterCard';

export default function MonsterCollection({
    monsters = [],
    isLoading = false,
    isContractReady = false,
    error = '',
}) {
    return (
        <div className="monster-collection">

            <div className="monster-collection-header">
                <h1>Монстры</h1>

                <div className="monster-collection-count">
                    <span>Количество</span>

                    <strong>
                        {isContractReady && !isLoading && !error
                            ? monsters.length
                            : '—'}
                    </strong>
                </div>
            </div>

            {!isContractReady ? (
                <p className="monster-collection-message">
                    Игровой контракт пока недоступен
                </p>
            ) : isLoading ? (
                <p className="monster-collection-message">
                    Загрузка коллекции...
                </p>
            ) : error ? (
                <p className="monster-collection-error">
                    {error}
                </p>
            ) : monsters.length === 0 ? (
                <p className="monster-collection-message">
                    У вас пока нет криптомонов.
                    Получить их можно в CryptoPon.
                </p>
            ) : (
                <div className="monster-collection-grid">
                    {monsters.map(monster => (
                        <MonsterCard
                            key={monster.id.toString()}
                            cryptomon={monster.cryptomon}
                            species={monster.species}
                        />
                    ))}
                </div>
            )}

        </div>
    );
}