import 'dotenv/config';

import { readFileSync } from 'node:fs';
import {
    createPublicClient,
    createWalletClient,
    defineChain,
    getAddress,
    http,
} from 'viem';
import { privateKeyToAccount } from 'viem/accounts';

// Конфигурация
const RPC_URL = process.env.RPC_URL;
const CONTRACT_ADDRESS = process.env.CONTRACT_ADDRESS;
const PRIVATE_KEY = process.env.PRIVATE_KEY;

if (!RPC_URL || !CONTRACT_ADDRESS || !PRIVATE_KEY) {
    throw new Error('Проверь RPC_URL, CONTRACT_ADDRESS и PRIVATE_KEY в .env');
}

// Локальная сеть Anvil
const anvil = defineChain({
    id: 31337,
    name: 'Anvil',
    nativeCurrency: {
        name: 'Ether',
        symbol: 'ETH',
        decimals: 18,
    },
    rpcUrls: {
        default: {
            http: [RPC_URL],
        },
    },
});

// ABI из Foundry
const artifactPath = new URL(
    '../../contracts/out/CryptomonContract.sol/CryptomonContract.json',
    import.meta.url,
);

const artifact = JSON.parse(readFileSync(artifactPath, 'utf8'));
const contractAbi = artifact.abi;

const contractAddress = getAddress(CONTRACT_ADDRESS);
const account = privateKeyToAccount(PRIVATE_KEY);

// Клиент для чтения блокчейна
const publicClient = createPublicClient({
    chain: anvil,
    transport: http(RPC_URL),
});

// Клиент для отправки транзакций
const walletClient = createWalletClient({
    account,
    chain: anvil,
    transport: http(RPC_URL),
});

async function main() {
    console.log('Подключение к Anvil...');

    const chainId = await publicClient.getChainId();

    if (chainId !== anvil.id) {
        throw new Error(`Неверный Chain ID: ${chainId}`);
    }

    console.log(`Подключено к Anvil (Chain ID: ${chainId})`);
    console.log(`Контракт: ${contractAddress}`);
    console.log(`Отправитель: ${account.address}`);

    // Проверяем администратора
    const admin = await publicClient.readContract({
        address: contractAddress,
        abi: contractAbi,
        functionName: 'admin',
    });

    if (getAddress(admin) !== account.address) {
        throw new Error('Тестовый аккаунт не является администратором контракта');
    }

    console.log('Права администратора подтверждены.');

    let nextSpeciesId = await publicClient.readContract({
        address: contractAddress,
        abi: contractAbi,
        functionName: 'nextSpeciesId',
    });

    // Добавляем тестовый вид, если список видов пока пуст
    if (nextSpeciesId === 0) {
        console.log('\nРегистрируем новый вид...');

        const abilityKit = [
            {
                name: 'Fireball',
                baseDamage: 20n,
                baseDamageStep: 3n,
                energyCost: 10n,
                energyCostStep: 1n,
            },
            {
                name: 'Flame Strike',
                baseDamage: 30n,
                baseDamageStep: 4n,
                energyCost: 15n,
                energyCostStep: 2n,
            },
            {
                name: 'Inferno',
                baseDamage: 40n,
                baseDamageStep: 5n,
                energyCost: 20n,
                energyCostStep: 2n,
            },
        ];

        // Сначала проверяем возможность выполнения транзакции
        const { request } = await publicClient.simulateContract({
            account,
            address: contractAddress,
            abi: contractAbi,
            functionName: 'addSpecies',
            args: [
                'Flameling',
                1,      // Fire
                100n,   // Base health
                50n,    // Base energy
                10n,    // Base health step
                5n,     // Base energy step
                abilityKit,
            ],
        });

        // Отправляем транзакцию
        const hash = await walletClient.writeContract(request);

        console.log('Транзакция отправлена:', hash);
        console.log('Ожидаем подтверждения...');

        const receipt = await publicClient.waitForTransactionReceipt({
            hash,
        });

        console.log('Транзакция подтверждена.');
        console.log('Статус:', receipt.status);
        console.log('Блок:', receipt.blockNumber.toString());

        if (receipt.status !== 'success') {
            throw new Error('Транзакция завершилась неуспешно');
        }

        nextSpeciesId = await publicClient.readContract({
            address: contractAddress,
            abi: contractAbi,
            functionName: 'nextSpeciesId',
        });
    } else {
        console.log('\nВиды уже зарегистрированы. Повторную регистрацию пропускаем.');
    }

    // Читаем последний зарегистрированный вид
    if (nextSpeciesId === 0) {
        throw new Error('В контракте пока нет зарегистрированных видов');
    }

    const speciesId = nextSpeciesId;

    const species = await publicClient.readContract({
        address: contractAddress,
        abi: contractAbi,
        functionName: 'getSpecies',
        args: [speciesId],
    });

    console.log(`\nИнформация о виде (ID: ${speciesId}):`);
    console.log(
        JSON.stringify(
            species,
            (_, value) => typeof value === 'bigint' ? value.toString() : value,
            2,
        ),
    );
}

main().catch((error) => {
    console.error('\nОшибка интеграции:', error);
    process.exitCode = 1;
});