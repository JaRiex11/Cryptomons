import { useState, useEffect, useCallback, useRef } from 'react';
import { parseEventLogs } from 'viem';

import { CHAIN_ID } from '../blockchain/network';
import cryptomonAbi from '../blockchain/cryptomonAbi.json';
import { speciesVisuals } from '../data/speciesVisuals';
import { publicClient } from '../blockchain/clients';

import {
    getPlayer,
    getCollection,
    getCurrentVersion,
    claimCoins,
    spin,
    setActiveTeam,
    completeEvolution,
    reviveCryptomon,
    watchEvolutionEvents
} from '../blockchain/cryptomonService';

export default function useGameData({
    isWalletConnected,
    walletAddress,
    chainId
}) {
    const [gameData, setGameData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isTransacting, setIsTransacting] = useState(false);
    const [error, setError] = useState('');

    const requestId = useRef(0);
    const transactionPending = useRef(false);
    const ownedIds = useRef(null);
    const syncedBlock = useRef(null);

    const invalidateRequests = useCallback(() => {
        requestId.current++;
    }, []);

    const isContractReady =
        isWalletConnected &&
        !!walletAddress &&
        chainId === CHAIN_ID;

    const refreshGameData = useCallback(async (silent = false) => {
        if (!isContractReady) return null;

        const currentRequest = ++requestId.current;

        if (!silent) {
            setIsLoading(true);
        }

        setError('');

        try {
            const [player, monsters, currentVersion, block] =
                await Promise.all([
                    getPlayer(walletAddress),
                    getCollection(walletAddress),
                    getCurrentVersion(),
                    publicClient.getBlock({
                        blockTag: 'latest'
                    })
                ]);

            const data = {
                player,
                monsters,
                currentVersion,
                blockchainTime: block.timestamp
            };

            if (currentRequest === requestId.current) {
                ownedIds.current = new Set(player.cryptomonIds);
                syncedBlock.current = block.number;
                setGameData(data);
            }

            return data;
        } catch (err) {
            if (currentRequest === requestId.current) {
                setError(err.shortMessage || err.message);
            }

            return null;
        } finally {
            if (currentRequest === requestId.current) {
                setIsLoading(false);
            }
        }
    }, [isContractReady, walletAddress]);

    // Ивенты эволюции и резервная синхронизация по блокам
    useEffect(() => {
        if (!isContractReady) return;

        let active = true;
        let fallbackTimer = null;
        let pendingBlock = null;
        ownedIds.current = null;
        syncedBlock.current = null;

        const isSynced = blockNumber =>
            blockNumber != null &&
            syncedBlock.current != null &&
            blockNumber <= syncedBlock.current;

        const flush = () => {
            if (fallbackTimer !== null) {
                clearTimeout(fallbackTimer);
                fallbackTimer = null;
            }
            const blockNumber = pendingBlock;
            pendingBlock = null;
            if (!active || transactionPending.current ||
                isSynced(blockNumber)) return;
            refreshGameData(true);
        };

        const unwatchEvolution = watchEvolutionEvents(
            logs => {
                if (!active || transactionPending.current) return;

                const relevant = logs.filter(log =>
                    !isSynced(log.blockNumber) &&
                    (ownedIds.current === null ||
                        ownedIds.current.has(log.args.cryptomonId))
                );
                if (relevant.length === 0) return;

                for (const log of relevant) {
                    if (log.blockNumber != null &&
                        (pendingBlock === null || log.blockNumber > pendingBlock)) {
                        pendingBlock = log.blockNumber;
                    }
                }
                // Ивент запускает обновление без ожидания резервного таймера.
                flush();
            },
            err => console.error('Ошибка отслеживания эволюции:', err)
        );

        const unwatchBlock = publicClient.watchBlockNumber({
            pollingInterval: 1000,
            emitOnBegin: false,
            onBlockNumber: blockNumber => {
                if (!active || transactionPending.current ||
                    isSynced(blockNumber)) return;
                pendingBlock = blockNumber;
                // Даём подписке на ивенты возможность обновить данные первой.
                if (fallbackTimer === null) {
                    fallbackTimer = setTimeout(flush, 1100);
                }
            },
            onError: err => console.error(
                'Ошибка отслеживания блокчейна:', err
            )
        });

    const initialLoadTimer = setTimeout(() => {
        if (active) {
            refreshGameData();
        }
    }, 0);

    return () => {
        active = false;

        clearTimeout(initialLoadTimer);

        if (fallbackTimer !== null) {
            clearTimeout(fallbackTimer);
        }

        unwatchEvolution();
        unwatchBlock();
        invalidateRequests();
        };
    }, [isContractReady, refreshGameData, invalidateRequests]);

    // Выполнение игровой транзакции
    const executeTransaction = async (action) => {
        if (!isContractReady) {
            throw new Error('Игровой контракт недоступен');
        }

        if (transactionPending.current) {
            throw new Error('Дождитесь завершения транзакции');
        }

        transactionPending.current = true;
        setIsTransacting(true);
        setError('');

        try {
            const receipt = await action();
            const data = await refreshGameData();

            return { receipt, data };
        } finally {
            transactionPending.current = false;
            setIsTransacting(false);
        }
    };

    // Получение награды
    const handleClaimCoins = async () => {
        const isFirstClaim =
            gameData?.player?.lastClaimedCoinsVersion === 0n;

        await executeTransaction(claimCoins);

        return {
            coins: isFirstClaim ? 6n : 2n,
            fruits: 1n
        };
    };

    // Получение криптомона
    const handleSpin = async () => {
        const { receipt, data } =
            await executeTransaction(spin);

        if (!data) return null;

        const events = parseEventLogs({
            abi: cryptomonAbi,
            logs: receipt.logs,
            eventName: [
                'CryptomonCreated',
                'CryptomonExperienceChanged'
            ]
        });

        const rewardEvent = events.find(event =>
            event.eventName === 'CryptomonCreated' ||
            event.eventName === 'CryptomonExperienceChanged'
        );

        if (!rewardEvent) return null;

        const cryptomonId = rewardEvent.args.cryptomonId;

        const monster = data.monsters.find(item =>
            item.id === cryptomonId
        );

        if (!monster) return null;

        const visuals = speciesVisuals[
            Number(monster.cryptomon.speciesId)
        ];

        const isEvolved =
            Number(monster.cryptomon.evolutionStage) >= 2;

        return {
            id: monster.id,
            name: isEvolved
                ? visuals?.evolvedName || monster.species.name
                : monster.species.name,
            sprite: isEvolved
                ? visuals?.sprites.evolved
                : visuals?.sprites.base,
            isDuplicate:
                rewardEvent.eventName ===
                'CryptomonExperienceChanged'
        };
    };

    // Сохранение активной команды
    const handleSaveTeam = async (ids) => {
        await executeTransaction(() => setActiveTeam(ids));
    };

    // Завершение эволюции криптомона
    const handleCompleteEvolution = async (id) => {
        await executeTransaction(
            () => completeEvolution(id)
        );
    };

    // Воскрешение криптомона
    const handleReviveCryptomon = async (id) => {
        try {
            await executeTransaction(
                () => reviveCryptomon(id)
            );

            return true;
        } catch (err) {
            setError(
                err.shortMessage ||
                err.message ||
                'Не удалось воскресить криптомона'
            );

            return false;
        }
    };

    const player = gameData?.player ?? null;

    const canClaimCoins =
        player !== null &&
        gameData !== null &&
        player.lastClaimedCoinsVersion <
            gameData.currentVersion;

    return {
        player,
        monsters: gameData?.monsters ?? [],
        coins: player?.coins ?? null,
        fruits: player?.fruits ?? null,
        activeTeam: player?.activeTeam ?? null,
        currentVersion: gameData?.currentVersion ?? null,
        blockchainTime: gameData?.blockchainTime ?? null,
        canClaimCoins,
        isContractReady,
        isLoading,
        isTransacting,
        error,
        refreshGameData,
        handleClaimCoins,
        handleSpin,
        handleSaveTeam,
        handleCompleteEvolution,
        handleReviveCryptomon
    };
}