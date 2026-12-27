import {
    createPublicClient,
    createWalletClient,
    custom,
    http
} from 'viem';

import { gameChain, RPC_URL } from './network';

export const publicClient = createPublicClient({
    chain: gameChain,
    transport: http(RPC_URL)
});

export function getWalletClient() {
    if (!window.ethereum) {
        throw new Error('MetaMask не обнаружен');
    }

    return createWalletClient({
        chain: gameChain,
        transport: custom(window.ethereum)
    });
}
