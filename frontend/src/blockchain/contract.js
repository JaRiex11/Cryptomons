import { publicClient, getWalletClient } from './clients';
import { CONTRACT_ADDRESS, CHAIN_ID } from './network';
import cryptomonAbi from './cryptomonAbi.json';

export async function readContract(functionName, args = []) {
    return publicClient.readContract({
        address: CONTRACT_ADDRESS,
        abi: cryptomonAbi,
        functionName,
        args
    });
}

export async function writeContract(functionName, args = []) {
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
        address: CONTRACT_ADDRESS,
        abi: cryptomonAbi,
        functionName,
        args,
        account
    });

    const hash = await walletClient.writeContract(request);

    const receipt =
        await publicClient.waitForTransactionReceipt({
            hash
        });

    if (receipt.status !== 'success') {
        throw new Error('Транзакция не выполнена');
    }

    return receipt;
}
