import { readFileSync } from 'node:fs';
import {
    createPublicClient,
    createWalletClient,
    http
} from 'viem';
import { foundry } from 'viem/chains';
import { monsters } from './species.js';

const RPC_URL = 'http://127.0.0.1:8545';

const CONTRACT_ADDRESS =
    '0x5FbDB2315678afecb367f032d93F642f64180aa3';

const ADMIN_ADDRESS =
    '0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266';

// Загружаем ABI смарт-контракта
const artifact = JSON.parse(
    readFileSync(
        new URL(
            '../contracts/out/CryptomonContract.sol/CryptomonContract.json',
            import.meta.url
        ),
        'utf8'
    )
);

const abi = artifact.abi;

// Клиент для чтения данных
const publicClient = createPublicClient({
    chain: foundry,
    transport: http(RPC_URL)
});

// Клиент для отправки транзакций
const walletClient = createWalletClient({
    account: ADMIN_ADDRESS,
    chain: foundry,
    transport: http(RPC_URL)
});

// Чтение данных контракта
async function readContract(functionName, args = []) {
    return publicClient.readContract({
        address: CONTRACT_ADDRESS,
        abi,
        functionName,
        args
    });
}

// Выполнение транзакции
async function writeContract(functionName, args = []) {
    const hash = await walletClient.writeContract({
        address: CONTRACT_ADDRESS,
        abi,
        functionName,
        args
    });

    const receipt =
        await publicClient.waitForTransactionReceipt({
            hash
        });

    if (receipt.status !== 'success') {
        throw new Error(`Ошибка транзакции: ${functionName}`);
    }

    return receipt;
}

// Наполнение контракта
async function seedSpecies() {
    console.log('Подключение к Anvil...');

    const chainId = await publicClient.getChainId();

    if (chainId !== 31337) {
        throw new Error('Неверная сеть');
    }

    const admin = await readContract('admin');

    if (admin.toLowerCase() !== ADMIN_ADDRESS.toLowerCase()) {
        throw new Error('Аккаунт не является администратором');
    }

    const sortedMonsters = [...monsters].sort(
        (a, b) => a.id - b.id
    );

    const registeredCount = Number(
        await readContract('nextSpeciesId')
    );

    console.log(`Зарегистрировано видов: ${registeredCount}`);
    console.log(`Видов в species.js: ${sortedMonsters.length}`);

    if (registeredCount !== 0) {
        throw new Error(
            'Контракт уже содержит виды. Повторная регистрация отменена.'
        );
    }

    // Проверяем последовательность ID
    sortedMonsters.forEach((monster, index) => {
        if (monster.id !== index + 1) {
            throw new Error(`Некорректный ID: ${monster.id}`);
        }

        if (monster.abilityKit.length !== 3) {
            throw new Error(
                `Некорректное количество способностей: ${monster.name}`
            );
        }
    });

    // Регистрируем виды криптомонов
    for (const monster of sortedMonsters) {
        const abilityKit = monster.abilityKit.map(ability => ({
            name: ability.name,
            baseDamage: BigInt(ability.baseDamage),
            baseDamageStep: BigInt(ability.baseDamageStep),
            energyCost: BigInt(ability.energyCost),
            energyCostStep: BigInt(ability.energyCostStep)
        }));

        await writeContract('addSpecies', [
            monster.name,
            monster.element,
            BigInt(monster.baseHealth),
            BigInt(monster.baseEnergy),
            BigInt(monster.baseHealthStep),
            BigInt(monster.baseEnergyStep),
            abilityKit
        ]);

        const speciesId = Number(
            await readContract('nextSpeciesId')
        );

        if (speciesId !== monster.id) {
            throw new Error(`Несовпадение ID: ${monster.name}`);
        }

        console.log(`[${speciesId}] ${monster.name} — добавлен`);
    }

    // Настраиваем последовательность CryptoPon
    const reel = sortedMonsters.map(monster => monster.id);

    await writeContract('setReel', [reel]);

    console.log('Reel настроен:', reel);

    const total = await readContract('nextSpeciesId');

    console.log('Наполнение завершено!');
    console.log(`Всего видов: ${total}`);
}

seedSpecies().catch(error => {
    console.error(error.shortMessage || error.message);
    process.exitCode = 1;
});
