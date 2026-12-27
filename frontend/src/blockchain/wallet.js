import { createWalletClient, custom } from 'viem'

// Получаем провайдер MetaMask
function getProvider() {
    if (typeof window === 'undefined' || !window.ethereum) {
        throw new Error('MetaMask не обнаружен. Установи расширение MetaMask.')
    }

    return window.ethereum
}

// Подключаем кошелёк и запрашиваем доступ к аккаунту
export async function connectWallet() {
    const provider = getProvider()

    const walletClient = createWalletClient({
        transport: custom(provider),
    })

    const accounts = await walletClient.requestAddresses()

    if (accounts.length === 0) {
        throw new Error('Не удалось получить адрес аккаунта.')
    }

    const chainId = await walletClient.getChainId()

    return {
        address: accounts[0],
        chainId,
        walletClient,
    }
}

// Получаем текущее состояние без запроса разрешения на подключение
export async function getWalletState() {
    const provider = getProvider()

    const walletClient = createWalletClient({
        transport: custom(provider),
    })

    const accounts = await provider.request({
        method: 'eth_accounts',
    })

    const chainId = await walletClient.getChainId()

    return {
        isConnected: accounts.length > 0,
        address: accounts[0] ?? null,
        chainId,
    }
}

// Подписываемся на изменения кошелька
export function subscribeToWallet(callback) {
    const provider = getProvider()

    const handleAccountsChanged = (accounts) => {
        callback({
            type: 'accountsChanged',
            address: accounts[0] ?? null,
            isConnected: accounts.length > 0,
        })
    }

    const handleChainChanged = (chainId) => {
        callback({
            type: 'chainChanged',
            chainId: Number(chainId),
        })
    }

    const handleDisconnect = () => {
        callback({
            type: 'disconnect',
            address: null,
            isConnected: false,
        })
    }

    provider.on('accountsChanged', handleAccountsChanged)
    provider.on('chainChanged', handleChainChanged)
    provider.on('disconnect', handleDisconnect)

    // Возвращаем функцию для удаления обработчиков
    return () => {
        provider.removeListener('accountsChanged', handleAccountsChanged)
        provider.removeListener('chainChanged', handleChainChanged)
        provider.removeListener('disconnect', handleDisconnect)
    }
}