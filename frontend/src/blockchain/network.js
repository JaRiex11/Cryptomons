import { foundry } from 'viem/chains';

export const RPC_URL = import.meta.env.VITE_RPC_URL;

export const CHAIN_ID = Number(
    import.meta.env.VITE_CHAIN_ID
);

export const CONTRACT_ADDRESS =
    import.meta.env.VITE_CRYPTOMON_CONTRACT_ADDRESS;

export const BATTLE_CONTRACT_ADDRESS =
    import.meta.env.VITE_BATTLE_CONTRACT_ADDRESS;

export const gameChain = foundry;