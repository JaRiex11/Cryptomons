import fightIcon from '../../assets/fight.svg';

function BattleMatchmaking({
    matchmaking,
    isTeamReady,
    isGameLoading,
    onOpenTeam
}) {
    const {
        isContractReady,
        isSearching,
        hasActiveBattle,
        isLoading,
        isTransacting,
        error,
        handleJoinQueue,
        handleLeaveQueue
    } = matchmaking;

    const isBusy =
        isLoading ||
        isGameLoading ||
        isTransacting;

    let title = 'Поиск противника';
    let description = 'Ваша команда готова к сражению';

    if (!isContractReady) {
        title = 'Сеть недоступна';
        description = 'Подключитесь к локальной сети Anvil';
    } else if (hasActiveBattle) {
        title = 'Противник найден!';
        description = 'Переходим к сражению';
    } else if (isSearching) {
        title = 'Поиск противника...';
        description = 'Ожидаем другого игрока';
    } else if (isLoading || isGameLoading) {
        title = 'Загрузка';
        description = 'Получаем данные из блокчейна';
    } else if (!isTeamReady) {
        title = 'Команда не готова';
        description =
            'Соберите команду из трёх живых криптомонов, ' +
            'не находящихся в процессе эволюции';
    }

    return (
        <div className="battle-matchmaking">
            <div className="battle-matchmaking-card">
                <div className="battle-matchmaking-icon">
                    <img src={fightIcon} alt="" />

                    {isSearching && (
                        <div className="battle-search-spinner" />
                    )}
                </div>

                <h1>{title}</h1>

                <p>{description}</p>

                {isContractReady && !hasActiveBattle && (
                    <div className="battle-matchmaking-actions">
                        {isSearching ? (
                            <button
                                className="
                                    battle-matchmaking-button
                                    secondary
                                "
                                onClick={handleLeaveQueue}
                                disabled={isTransacting}
                            >
                                {isTransacting
                                    ? 'Подтверждение...'
                                    : 'Отменить поиск'}
                            </button>
                        ) : !isTeamReady && !isBusy ? (
                            <button
                                className="battle-matchmaking-button"
                                onClick={onOpenTeam}
                            >
                                Перейти к команде
                            </button>
                        ) : (
                            <button
                                className="battle-matchmaking-button"
                                onClick={handleJoinQueue}
                                disabled={isBusy || !isTeamReady}
                            >
                                {isTransacting
                                    ? 'Подтверждение...'
                                    : isLoading || isGameLoading
                                        ? 'Загрузка...'
                                        : 'Найти противника'}
                            </button>
                        )}
                    </div>
                )}

                {error && (
                    <div className="battle-matchmaking-error">
                        {error}
                    </div>
                )}
            </div>
        </div>
    );
}

export default BattleMatchmaking;