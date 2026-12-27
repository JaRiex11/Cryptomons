import {
    readBattleContract,
    writeBattleContract
} from './contract';

import { publicClient } from './clients';
import { BATTLE_CONTRACT_ADDRESS } from './network';

import battleAbi from './battleAbi.json';

export const BattleStatus = Object.freeze({
    None: 0,
    Active: 1,
    Finished: 2
});

export async function getWaitingPlayer() {
    return readBattleContract('waitingPlayer');
}

export async function getPlayerBattleId(address) {
    return readBattleContract('playersBattle', [address]);
}

export async function getBattle(battleId) {
    return readBattleContract('getBattle', [
        BigInt(battleId)
    ]);
}

export async function joinQueue() {
    return writeBattleContract('joinQueue');
}

export async function leaveQueue() {
    return writeBattleContract('leaveQueue');
}

export async function submitActions(actions) {
    if (!Array.isArray(actions) || actions.length !== 3) {
        throw new Error('Необходимо передать три действия');
    }

    const formattedActions = actions.map(action => ({
        ability: BigInt(action?.ability ?? 0),
        target: BigInt(action?.target ?? 0)
    }));

    return writeBattleContract('submitActions', [
        formattedActions
    ]);
}

export function watchBattleEvents({
    onBattleCreated,
    onActionsSubmitted,
    onBattleFinished,
    onError
} = {}) {
    const unwatchCreated = publicClient.watchContractEvent({
        address: BATTLE_CONTRACT_ADDRESS,
        abi: battleAbi,
        eventName: 'BattleCreated',
        onLogs: logs => {
            logs.forEach(log => onBattleCreated?.(log));
        },
        onError
    });

    const unwatchSubmitted = publicClient.watchContractEvent({
        address: BATTLE_CONTRACT_ADDRESS,
        abi: battleAbi,
        eventName: 'ActionsSubmitted',
        onLogs: logs => {
            logs.forEach(log => onActionsSubmitted?.(log));
        },
        onError
    });

    const unwatchFinished = publicClient.watchContractEvent({
        address: BATTLE_CONTRACT_ADDRESS,
        abi: battleAbi,
        eventName: 'BattleFinished',
        onLogs: logs => {
            logs.forEach(log => onBattleFinished?.(log));
        },
        onError
    });

    return () => {
        unwatchCreated();
        unwatchSubmitted();
        unwatchFinished();
    };
}