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

// Получаем все события NumberChanged
const events = await publicClient.getContractEvents({
    address: contractAddress,
    abi: viemDemoAbi,
    eventName: "NumberChanged",
    fromBlock: 0n,
    toBlock: "latest"
});

console.log("Found events:", events.length);

for (const event of events) {
    console.log({
        newNumber: event.args.newNumber.toString(),
        blockNumber: event.blockNumber,
        transactionHash: event.transactionHash
    });
}