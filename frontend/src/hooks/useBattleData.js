import {
    useState,
    useEffect,
    useCallback,
    useRef
} from 'react';

import {
    CHAIN_ID,
    BATTLE_CONTRACT_ADDRESS
} from '../blockchain/network';

import {
    BattleStatus,
    getPlayerBattleId,
    getBattle,
    submitActions,
    watchBattleEvents
} from '../blockchain/battleService';

import {
    getBattleTeamData,
    applyBattleTeamState
} from '../blockchain/battleMonsterData';

export default function useBattleData({
    isWalletConnected,
    walletAddress,
    chainId
}) {
    const [battleId, setBattleId] = useState(0n);
    const [battle, setBattle] = useState(null);

    const [allyTeam, setAllyTeam] = useState([]);
    const [enemyTeam, setEnemyTeam] = useState([]);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    const [isTransacting, setIsTransacting] = useState(false);
    const [transactionError, setTransactionError] = useState('');

    const [confirmedRound, setConfirmedRound] = useState(null);

    const transactionPending = useRef(false);

    const isMounted = useRef(false);

    const battleIdRef = useRef(0n);
    const teamDataRef = useRef(null);

    const isRefreshing = useRef(false);
    const refreshPending = useRef(false);

    const lifecycleId = useRef(0);

    const isContractReady =
        isWalletConnected &&
        !!walletAddress &&
        chainId === CHAIN_ID;

    const battleStorageKey =
        `cryptomon-battle:${chainId}:` +
        `${BATTLE_CONTRACT_ADDRESS}:` +
        `${walletAddress?.toLowerCase()}`;

    // Получение актуального состояния сражения
    const refreshBattle = useCallback(async () => {
        if (!isContractReady || !isMounted.current) {
            return;
        }

        // Не запускаем несколько запросов одновременно.
        if (isRefreshing.current) {
            refreshPending.current = true;
            return;
        }

        const currentLifecycle = lifecycleId.current;

        const isCurrent = () =>
            isMounted.current &&
            lifecycleId.current === currentLifecycle;

        isRefreshing.current = true;

        try {
            do {
                refreshPending.current = false;

                let currentBattleId = battleIdRef.current;

                // При первом входе получаем ID боя игрока.
                if (currentBattleId === 0n) {
                    currentBattleId = BigInt(
                        await getPlayerBattleId(walletAddress)
                    );

                    if (!isCurrent()) return;

                    // Если активного боя нет, проверяем
                    // сохранённый идентификатор.
                    if (currentBattleId === 0n) {
                        const savedBattleId =
                            sessionStorage.getItem(battleStorageKey);

                        if (
                            savedBattleId &&
                            /^\d+$/.test(savedBattleId)
                        ) {
                            currentBattleId = BigInt(savedBattleId);
                        }
                    }
                }

                if (!isCurrent()) return;

                // У игрока нет активного сражения.
                if (currentBattleId === 0n) {
                    setBattleId(0n);
                    setBattle(null);

                    setAllyTeam([]);
                    setEnemyTeam([]);

                    setIsLoading(false);
                    setError('');

                    return;
                }

                // Сохраняем ID, чтобы не потерять бой
                // после его завершения.
                battleIdRef.current = currentBattleId;

                const currentBattle = await getBattle(
                    currentBattleId
                );

                if (!isCurrent()) return;

                const address = walletAddress.toLowerCase();

                const isPlayerOne =
                    currentBattle.player1.toLowerCase() ===
                    address;

                const isPlayerTwo =
                    currentBattle.player2.toLowerCase() ===
                    address;

                if (
                    (!isPlayerOne && !isPlayerTwo) ||
                    Number(currentBattle.status) === BattleStatus.None
                ) {
                    sessionStorage.removeItem(battleStorageKey);

                    battleIdRef.current = 0n;
                    teamDataRef.current = null;

                    setBattleId(0n);
                    setBattle(null);

                    setAllyTeam([]);
                    setEnemyTeam([]);

                    setError('');
                    setIsLoading(false);

                    return;
                }

                // Сохраняем только проверенный идентификатор.
                sessionStorage.setItem(
                    battleStorageKey,
                    currentBattleId.toString()
                );

                // Загружаем постоянные характеристики
                // только при первом получении боя.
                if (
                    !teamDataRef.current ||
                    teamDataRef.current.battleId !== currentBattleId
                ) {
                    const [team1, team2] = await Promise.all([
                        getBattleTeamData(currentBattle.team1),
                        getBattleTeamData(currentBattle.team2)
                    ]);

                    if (!isCurrent()) return;

                    teamDataRef.current = {
                        battleId: currentBattleId,
                        team1,
                        team2
                    };
                }

                const team1 = applyBattleTeamState(
                    teamDataRef.current.team1,
                    currentBattle.health1,
                    currentBattle.energy1
                );

                const team2 = applyBattleTeamState(
                    teamDataRef.current.team2,
                    currentBattle.health2,
                    currentBattle.energy2
                );

                // Собственная команда всегда слева.
                setAllyTeam(
                    isPlayerOne ? team1 : team2
                );

                setEnemyTeam(
                    isPlayerOne ? team2 : team1
                );

                setBattleId(currentBattleId);
                setBattle(currentBattle);

                setError('');
                setIsLoading(false);

            } while (
                refreshPending.current &&
                isCurrent()
            );

        } catch (err) {
            if (isCurrent()) {
                setError(err.shortMessage || err.message);
                setIsLoading(false);
            }
        } finally {
            if (isCurrent()) {
                isRefreshing.current = false;
            }
        }
    }, [isContractReady,
        walletAddress,
        battleStorageKey
    ]);

    // Подписка на боевые события
    useEffect(() => {
        if (!isContractReady) return;

        isMounted.current = true;
        lifecycleId.current++;

        isRefreshing.current = false;
        refreshPending.current = false;

        const initialTimer = setTimeout(() => {
            refreshBattle();
        }, 0);

        const handleBattleEvent = log => {
            if (!isMounted.current) return;

            const eventBattleId = log.args.battleId;

            if (eventBattleId == null) return;

            if (
                BigInt(eventBattleId) === battleIdRef.current
            ) {
                refreshBattle();
            }
        };

        const unwatch = watchBattleEvents({
            onActionsSubmitted: handleBattleEvent,
            onBattleFinished: handleBattleEvent,

            onError: err => {
                console.error(
                    'Ошибка отслеживания событий боя:',
                    err
                );
            }
        });

        // Резервная синхронизация состояния.
        const syncTimer = setInterval(() => {
            refreshBattle();
        }, 1500);

        return () => {
            isMounted.current = false;
            lifecycleId.current++;

            clearTimeout(initialTimer);
            clearInterval(syncTimer);

            unwatch();
        };
    }, [isContractReady, refreshBattle]);

    const status = battle
        ? Number(battle.status)
        : BattleStatus.None;

    const isPlayerOne =
        !!battle &&
        battle.player1.toLowerCase() ===
            walletAddress?.toLowerCase();

    const isBattleActive =
        status === BattleStatus.Active;

    const isBattleFinished =
        status === BattleStatus.Finished;

    const isPlayerOneWinner =
        isBattleFinished &&
        battle.health1.some(
            health => BigInt(health) > 0n
        );

    const isVictory =
        isBattleFinished &&
        isPlayerOneWinner === isPlayerOne;

    const isSubmitted = battle
        ? isPlayerOne
            ? battle.submitted1
            : battle.submitted2
        : false;

    const isEnemySubmitted = battle
        ? isPlayerOne
            ? battle.submitted2
            : battle.submitted1
        : false;

    // Дополнительная блокировка между подтверждением
    // транзакции и получением обновлённого состояния боя.
    const isRoundConfirmed =
        confirmedRound !== null &&
        confirmedRound === battle?.round;

    // Отправка запланированных действий
    const handleSubmitActions = async actions => {
        if (
            !isContractReady ||
            !isMounted.current ||
            !isBattleActive ||
            isSubmitted ||
            isRoundConfirmed ||
            transactionPending.current ||
            error
        ) {
            return;
        }

        const currentLifecycle = lifecycleId.current;
        const submittedRound = battle.round;

        const isCurrent = () =>
            isMounted.current &&
            lifecycleId.current === currentLifecycle;

        transactionPending.current = true;

        setIsTransacting(true);
        setTransactionError('');

        try {
            if (
                !Array.isArray(actions) ||
                actions.length !== 3
            ) {
                throw new Error(
                    'Необходимо передать три действия'
                );
            }

            // Проверяем действия всех живых криптомонов.
            for (let index = 0; index < 3; index++) {
                const monster = allyTeam[index];

                if (!monster) {
                    throw new Error(
                        'Не удалось получить криптомона'
                    );
                }

                // Действие погибшего криптомона
                // не проверяется контрактом.
                if (BigInt(monster.health) === 0n) {
                    continue;
                }

                const action = actions[index];

                if (!action) {
                    throw new Error(
                        'Не все действия запланированы'
                    );
                }

                const { ability, target } = action;

                if (
                    !Number.isInteger(ability) ||
                    ability < 0 ||
                    ability > 2 ||
                    !Number.isInteger(target) ||
                    target < 0 ||
                    target > 2
                ) {
                    throw new Error(
                        'Некорректное действие'
                    );
                }

                const selectedAbility =
                    monster.abilities[ability];

                if (!selectedAbility?.isUnlocked) {
                    throw new Error(
                        'Способность недоступна'
                    );
                }

                if (
                    BigInt(monster.energy) <
                    BigInt(selectedAbility.energyCost)
                ) {
                    throw new Error(
                        'Недостаточно энергии'
                    );
                }

                const targetMonster = enemyTeam[target];

                if (
                    !targetMonster ||
                    BigInt(targetMonster.health) === 0n
                ) {
                    throw new Error(
                        'Выбранная цель недоступна'
                    );
                }
            }

            // Отправляем действия и ожидаем receipt.
            await submitActions(actions);

            if (!isCurrent()) return;

            // Не разрешаем повторную отправку, даже если
            // обновлённое состояние ещё не получено.
            setConfirmedRound(submittedRound);

            await refreshBattle();

        } catch (err) {
            if (isCurrent()) {
                setTransactionError(
                    err.shortMessage ||
                    err.message ||
                    'Не удалось отправить действия'
                );

                await refreshBattle();
            }
        } finally {
            if (isCurrent()) {
                transactionPending.current = false;
                setIsTransacting(false);
            }
        }
    };

    const handleExitBattle = () => {
        if (!isBattleFinished) return;

        sessionStorage.removeItem(battleStorageKey);
    };

    return {
        battleId,

        allyTeam,
        enemyTeam,

        round: battle?.round ?? null,
        status,

        isPlayerOne,
        isBattleActive,
        isBattleFinished,
        isVictory,

        isSubmitted: isSubmitted || isRoundConfirmed,
        isEnemySubmitted,

        isContractReady,
        isLoading: isContractReady && isLoading,

        isTransacting,

        error,
        transactionError,

        refreshBattle,
        handleSubmitActions,
        handleExitBattle
    };
}