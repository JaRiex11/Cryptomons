import {
    createPublicClient,
    defineChain,
    http
} from "viem";

import { viemDemoAbi } from "./abi.js";
import { contractAddress, rpcUrl } from "./config.js";

// Описываем локальную сеть Anvil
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

// Создаём клиента для чтения блокчейна
const publicClient = createPublicClient({
    chain: anvil,
    transport: http(rpcUrl)
});

// Читаем значение переменной number
const number = await publicClient.readContract({
    address: contractAddress,
    abi: viemDemoAbi,
    functionName: "number"
});

console.log("Текущее значение number:", number.toString());