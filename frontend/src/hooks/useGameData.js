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
    completeEvolution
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

    // Загружаем и обновляем данные при появлении новых блоков
    useEffect(() => {
        if (!isContractReady) return;

        let isInitialLoad = true;

        const unwatch = publicClient.watchBlockNumber({
            pollingInterval: 1000,
            emitOnBegin: true,

            onBlockNumber: () => {
                if (transactionPending.current) return;

                refreshGameData(!isInitialLoad);
                isInitialLoad = false;
            },

            onError: (err) => {
                console.error(
                    'Ошибка отслеживания блокчейна:',
                    err
                );
            }
        });

        return () => {
            unwatch();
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

    // Получение монет
    const handleClaimCoins = async () => {
        await executeTransaction(claimCoins);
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
        handleCompleteEvolution
    };
}
