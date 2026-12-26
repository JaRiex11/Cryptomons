import "dotenv/config";
import {
    createPublicClient,
    createWalletClient,
    defineChain,
    http
} from "viem";

import { privateKeyToAccount } from "viem/accounts";

import { viemDemoAbi } from "./abi.js";
import { contractAddress, rpcUrl } from "./config.js";

// Проверяем наличие приватного ключа
const privateKey = process.env.ANVIL_PRIVATE_KEY;

if (!privateKey) {
    throw new Error("ANVIL_PRIVATE_KEY is not set");
}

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

// Создаём аккаунт из приватного ключа
const account = privateKeyToAccount(privateKey);

// Клиент для чтения данных
const publicClient = createPublicClient({
    chain: anvil,
    transport: http(rpcUrl)
});

// Клиент для отправки транзакций
const walletClient = createWalletClient({
    account,
    chain: anvil,
    transport: http(rpcUrl)
});

// Отправляем транзакцию setNumber(42)
console.log("Sending transaction...");

const hash = await walletClient.writeContract({
    address: contractAddress,
    abi: viemDemoAbi,
    functionName: "setNumber",
    args: [42n]
});

console.log("Transaction hash:", hash);

// Ждём завершения транзакции
const receipt = await publicClient.waitForTransactionReceipt({
    hash
});

console.log("Transaction status:", receipt.status);

if (receipt.status !== "success") {
    throw new Error("Transaction failed");
}

// Проверяем новое значение в контракте
const number = await publicClient.readContract({
    address: contractAddress,
    abi: viemDemoAbi,
    functionName: "number"
});

console.log("Updated number:", number.toString());

// Вызываем increment()
console.log("\nSending increment transaction...");

const incrementHash = await walletClient.writeContract({
    address: contractAddress,
    abi: viemDemoAbi,
    functionName: "increment"
});

console.log("Transaction hash:", incrementHash);

const incrementReceipt = await publicClient.waitForTransactionReceipt({
    hash: incrementHash
});

console.log("Transaction status:", incrementReceipt.status);

if (incrementReceipt.status !== "success") {
    throw new Error("Increment transaction failed");
}

// Читаем обновлённое значение
const updatedNumber = await publicClient.readContract({
    address: contractAddress,
    abi: viemDemoAbi,
    functionName: "number"
});

console.log("Number after increment:", updatedNumber.toString());