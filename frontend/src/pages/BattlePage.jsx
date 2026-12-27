import {
    Navigate,
    Link,
    useNavigate
} from 'react-router-dom';

import BattleHeader from '../components/battle/BattleHeader';
import BattleArena from '../components/battle/BattleArena';
import BattleControls from '../components/battle/BattleControls';
import BattleTurnOrder from '../components/battle/BattleTurnOrder';
import BattleResult from '../components/battle/BattleResult';

import useBattlePlanning from '../hooks/useBattlePlanning';
import useBattleData from '../hooks/useBattleData';

import '../Battle.css';

function BattlePage({
    isWalletConnected,
    walletAddress,
    chainId
}) {
    const game = useBattleData({
        isWalletConnected,
        walletAddress,
        chainId
    });

    if (!isWalletConnected) {
        return (
            <BattleMessage
                title="Подключите кошелёк"
            />
        );
    }

    if (!game.isContractReady) {
        return (
            <BattleMessage
                title="Подключитесь к локальной сети Anvil"
            />
        );
    }

    if (game.isLoading) {
        return (
            <BattleMessage
                title="Загрузка сражения..."
                showBackButton={false}
            />
        );
    }

    if (game.error && game.battleId === 0n) {
        return (
            <BattleMessage
                title="Ошибка загрузки сражения"
                description={game.error}
                onRetry={game.refreshBattle}
            />
        );
    }

    if (game.battleId === 0n) {
        return <Navigate to="/" replace />;
    }

    return (
        <BattlePageContent
            key={`${game.battleId}-${game.round}`}
            game={game}
        />
    );
}

function BattlePageContent({ game }) {
    const navigate = useNavigate();

    const {
        allyTeam,
        enemyTeam,
        round,
        isPlayerOne,

        isBattleActive,
        isBattleFinished,
        isVictory,

        isSubmitted,
        isEnemySubmitted,
        isTransacting,

        error,
        transactionError,

        handleSubmitActions,
        handleExitBattle
    } = game;

    const isPlanningDisabled =
        !isBattleActive ||
        isSubmitted ||
        isTransacting ||
        !!error;

    const planning = useBattlePlanning({
        allyTeam,
        enemyTeam,

        disabled: isPlanningDisabled
    });

    const handleConfirmActions = async () => {
        if (
            isPlanningDisabled ||
            !planning.canSubmit
        ) {
            return;
        }

        await handleSubmitActions(
            planning.plannedActions
        );
    };

    const handleReturnToMenu = () => {
        handleExitBattle();

        navigate('/', {
            replace: true
        });
    };

    let arenaStatus = '';

    if (isBattleFinished) {
        arenaStatus = 'Бой завершён';

    } else if (error) {
        arenaStatus = 'Ошибка синхронизации';

    } else if (isTransacting) {
        arenaStatus = 'Отправка действий...';

    } else if (isSubmitted) {
        arenaStatus = 'Ожидание противника';

    } else if (isEnemySubmitted) {
        arenaStatus = 'Противник готов';
    }

    return (
        <main className="battle-page">
            <BattleHeader round={round} />

            {isBattleActive && (
                <BattleTurnOrder
                    allyTeam={allyTeam}
                    enemyTeam={enemyTeam}
                    isPlayerOne={isPlayerOne}
                />
            )}

            <BattleArena
                allyTeam={allyTeam}
                enemyTeam={enemyTeam}

                selectedMonsterIndex={
                    isPlanningDisabled
                        ? null
                        : planning.selectedMonsterIndex
                }

                selectedTargetIndex={
                    isPlanningDisabled
                        ? null
                        : planning.selectedAction?.target
                }

                plannedActions={planning.plannedActions}

                isChoosingTarget={planning.isChoosingTarget}

                onSelectMonster={planning.selectMonster}
                onSelectTarget={planning.selectTarget}

                disabled={isPlanningDisabled}

                status={arenaStatus}

                round={round}
                showRoundBanner={isBattleActive}
            />

            {(error || transactionError) && (
                <div className="battle-matchmaking-error">
                    {error || transactionError}
                </div>
            )}

            <BattleControls
                monster={planning.selectedMonster}

                selectedAbilityIndex={
                    planning.selectedAbilityIndex
                }

                plannedCount={planning.plannedCount}
                aliveCount={planning.aliveCount}

                onSelectAbility={planning.selectAbility}
                onSubmit={handleConfirmActions}

                canSubmit={planning.canSubmit}
                disabled={isPlanningDisabled}

                isTransacting={isTransacting}
                isSubmitted={isSubmitted}
                isBattleFinished={isBattleFinished}
            />

            {isBattleFinished && (
                <BattleResult
                    allyTeam={allyTeam}
                    isVictory={isVictory}
                    onExit={handleReturnToMenu}
                />
            )}
        </main>
    );
}

function BattleMessage({
    title,
    description,
    onRetry,
    showBackButton = true
}) {
    return (
        <main className="battle-page">
            <div className="battle-message">
                <div className="battle-message-content">
                    <h1>{title}</h1>

                    {description && (
                        <p>{description}</p>
                    )}

                    {onRetry && (
                        <button
                            className="battle-matchmaking-button"
                            onClick={onRetry}
                        >
                            Повторить загрузку
                        </button>
                    )}

                    {showBackButton && (
                        <Link
                            className="battle-back-link"
                            to="/"
                        >
                            Вернуться в главное меню
                        </Link>
                    )}
                </div>
            </div>
        </main>
    );
}

export default BattlePage;