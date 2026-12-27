import {
    useState,
    useEffect,
    useCallback,
    useRef
} from 'react';

import { zeroAddress } from 'viem';
import { CHAIN_ID } from '../blockchain/network';

import {
    getWaitingPlayer,
    getPlayerBattleId,
    joinQueue,
    leaveQueue,
    watchBattleEvents
} from '../blockchain/battleService';

export default function useBattleMatchmaking({
    isWalletConnected,
    walletAddress,
    chainId
}) {
    const [waitingPlayer, setWaitingPlayer] =
        useState(zeroAddress);

    const [battleId, setBattleId] = useState(0n);

    const [isLoading, setIsLoading] = useState(true);
    const [isTransacting, setIsTransacting] = useState(false);

    const [error, setError] = useState('');

    const requestId = useRef(0);
    const transactionPending = useRef(false);
    const isMounted = useRef(false);

    const isContractReady =
        isWalletConnected &&
        !!walletAddress &&
        chainId === CHAIN_ID;

    // Получение актуального состояния матчмейкинга
    const refreshMatchmaking = useCallback(async () => {
        if (!isContractReady) return;

        const currentRequest = ++requestId.current;

        try {
            const [waiting, currentBattleId] =
                await Promise.all([
                    getWaitingPlayer(),
                    getPlayerBattleId(walletAddress)
                ]);

            if (
                !isMounted.current ||
                currentRequest !== requestId.current
            ) return;

            setWaitingPlayer(waiting);
            setBattleId(currentBattleId);
            setIsLoading(false);
        } catch (err) {
            if (
                !isMounted.current ||
                currentRequest !== requestId.current
            ) return;

            setError(err.shortMessage || err.message);
            setIsLoading(false);
        }
    }, [isContractReady, walletAddress]);

    // Подписка на создание боя и резервная синхронизация
    useEffect(() => {
        if (!isContractReady) return;

        isMounted.current = true;

        const initialTimer = setTimeout(() => {
            refreshMatchmaking();
        }, 0);

        const unwatch = watchBattleEvents({
            onBattleCreated: log => {
                if (!isMounted.current) return;

                const { player1, player2 } = log.args;

                const address = walletAddress.toLowerCase();

                const isParticipant =
                    player1?.toLowerCase() === address ||
                    player2?.toLowerCase() === address;

                if (isParticipant) {
                    refreshMatchmaking();
                }
            },

            onError: err => {
                console.error(
                    'Ошибка отслеживания боевых событий:',
                    err
                );
            }
        });

        const syncTimer = setInterval(() => {
            if (!transactionPending.current) {
                refreshMatchmaking();
            }
        }, 1500);

        return () => {
            isMounted.current = false;
            requestId.current++;

            clearTimeout(initialTimer);
            clearInterval(syncTimer);

            unwatch();
        };
    }, [
        isContractReady,
        walletAddress,
        refreshMatchmaking
    ]);

    // Выполнение транзакции матчмейкинга
    const executeTransaction = async action => {
        if (!isContractReady) return;
        if (transactionPending.current) return;

        transactionPending.current = true;

        setIsTransacting(true);
        setError('');

        try {
            await action();

            if (isMounted.current) {
                await refreshMatchmaking();
            }
        } catch (err) {
            if (isMounted.current) {
                setError(err.shortMessage || err.message);
                await refreshMatchmaking();
            }
        } finally {
            transactionPending.current = false;

            if (isMounted.current) {
                setIsTransacting(false);
            }
        }
    };

    // Вход в очередь
    const handleJoinQueue = async () => {
        await executeTransaction(joinQueue);
    };

    // Выход из очереди
    const handleLeaveQueue = async () => {
        await executeTransaction(leaveQueue);
    };

    const isSearching =
        isContractReady &&
        battleId === 0n &&
        waitingPlayer.toLowerCase() ===
            walletAddress?.toLowerCase();

    const hasActiveBattle =
        isContractReady && battleId > 0n;

    return {
        battleId,
        waitingPlayer,
        isContractReady,
        isSearching,
        hasActiveBattle,
        isLoading: isContractReady && isLoading,
        isTransacting,
        error,
        refreshMatchmaking,
        handleJoinQueue,
        handleLeaveQueue
    };
}