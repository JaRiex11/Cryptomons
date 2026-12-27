import { readContract, writeContract } from './contract';

// Получение данных игрока
export async function getPlayer(address) {
    return readContract('getPlayer', [address]);
}

// Получение данных криптомона
export async function getCryptomon(id) {
    return readContract('getCryptomon', [BigInt(id)]);
}

// Получение характеристик вида
export async function getSpecies(id) {
    return readContract('getSpecies', [Number(id)]);
}

// Получение текущей версии игры
export async function getCurrentVersion() {
    return readContract('currentVersion');
}

// Проверка доступности получения монет
export async function canClaimCoins(address) {
    const [player, currentVersion] = await Promise.all([
        getPlayer(address),
        getCurrentVersion()
    ]);

    return player.lastClaimedCoinsVersion < currentVersion;
}

// Получение монет
export async function claimCoins() {
    return writeContract('claimCoins');
}

// Прокрутка автомата
export async function spin() {
    return writeContract('spin');
}

// Получение коллекции игрока
export async function getCollection(address) {
    const player = await getPlayer(address);

    return Promise.all(
        player.cryptomonIds.map(async id => {
            const cryptomon = await getCryptomon(id);

            const species = await getSpecies(
                cryptomon.speciesId
            );

            return {
                id,
                cryptomon,
                species
            };
        })
    );
}

// Получение активной команды
export async function getActiveTeam(address) {
    const player = await getPlayer(address);

    return player.activeTeam;
}

// Сохранение активной команды
export async function setActiveTeam(ids) {
    return writeContract('setActiveTeam', [
        ids.map(id => BigInt(id))
    ]);
}

// Завершение эволюции
export async function completeEvolution(id) {
    return writeContract('completeEvolution', [
        BigInt(id)
    ]);
}
