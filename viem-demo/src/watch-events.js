import {
    createPublicClient,
    defineChain,
    http
} from "viem";

import { viemDemoAbi } from "./abi.js";
import { contractAddress, rpcUrl } from "./config.js";

const anvil = defineChain({
    id: 31337,
    name: "Anvil",
    nativeCurrency: {
        decimals: 18,
        name: "Ether",
        symbol: "ETH"
    },
    rpcUrls: {
        default: {
            http: [rpcUrl]
        }
    }
});

const publicClient = createPublicClient({
    chain: anvil,
    transport: http(rpcUrl)
});

console.log("Listening for NumberChanged events...");
console.log("Press Ctrl+C to stop.\n");

const unwatch = publicClient.watchContractEvent({
    address: contractAddress,
    abi: viemDemoAbi,
    eventName: "NumberChanged",

    onLogs(logs) {
        for (const log of logs) {
            console.log("New NumberChanged event:");

            console.log({
                newNumber: log.args.newNumber.toString(),
                blockNumber: log.blockNumber,
                transactionHash: log.transactionHash
            });
        }
    },

    onError(error) {
        console.error("Event watcher error:", error);
    }
});