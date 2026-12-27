import { publicClient, getWalletClient } from './clients';
import {
    CONTRACT_ADDRESS,
    BATTLE_CONTRACT_ADDRESS,
    CHAIN_ID
} from './network';

import cryptomonAbi from './cryptomonAbi.json';
import battleAbi from './battleAbi.json';

async function readFromContract(address, abi, functionName, args = []) {
    return publicClient.readContract({
        address,
        abi,
        functionName,
        args
    });
}

async function writeToContract(address, abi, functionName, args = []) {
    const walletClient = getWalletClient();

    const chainId = await walletClient.getChainId();

    if (chainId !== CHAIN_ID) {
        throw new Error('Подключитесь к локальной сети Anvil');
    }

    const [account] = await walletClient.getAddresses();

    if (!account) {
        throw new Error('Кошелёк не подключён');
    }

    const { request } = await publicClient.simulateContract({
        address,
        abi,
        functionName,
        args,
        account
    });

    const hash = await walletClient.writeContract(request);

    const receipt = await publicClient.waitForTransactionReceipt({
        hash
    });

    if (receipt.status !== 'success') {
        throw new Error('Транзакция не выполнена');
    }

    return receipt;
}

export async function readContract(functionName, args = []) {
    return readFromContract(
        CONTRACT_ADDRESS,
        cryptomonAbi,
        functionName,
        args
    );
}

export async function writeContract(functionName, args = []) {
    return writeToContract(
        CONTRACT_ADDRESS,
        cryptomonAbi,
        functionName,
        args
    );
}

export async function readBattleContract(functionName, args = []) {
    return readFromContract(
        BATTLE_CONTRACT_ADDRESS,
        battleAbi,
        functionName,
        args
    );
}

export async function writeBattleContract(functionName, args = []) {
    return writeToContract(
        BATTLE_CONTRACT_ADDRESS,
        battleAbi,
        functionName,
        args
    );
}