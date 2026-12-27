import { useState } from 'react'

import historyIcon from '../assets/history.svg'
import walletIcon from '../assets/wallet.svg'
import monsterIcon from '../assets/monster.svg'
import inventoryIcon from '../assets/inventory.svg'
import cryptoponIcon from '../assets/cryptopon.svg'
import fightIcon from '../assets/fight.svg'
import teamIcon from '../assets/team.svg'

import Profile from '../components/Profile'
import CryptoPon from '../components/CryptoPon'
import MonsterCollection from '../components/MonsterCollection'
import Team from '../components/Team'

import useGameData from '../hooks/useGameData'

function HomePage(props) {
    return (
        <HomePageContent
            key={`${props.walletAddress}-${props.chainId}`}
            {...props}
        />
    )
}

function HomePageContent({
    isWalletConnected,
    walletAddress,
    chainId,
    isConnecting,
    walletError,
    onConnect,
}) {
    const [activeTab, setActiveTab] = useState('team')

    const game = useGameData({
        isWalletConnected,
        walletAddress,
        chainId
    })

    const isBusy = game.isLoading || game.isTransacting

    const tabs = [
        { id: 'team', title: 'Активная команда', icon: teamIcon },
        { id: 'monsters', title: 'Монстры', icon: monsterIcon },
        { id: 'inventory', title: 'Инвентарь', icon: inventoryIcon },
        { id: 'fight', title: 'Бой', icon: fightIcon },
        { id: 'cryptopon', title: 'CryptoPon', icon: cryptoponIcon },
        { id: 'history', title: 'История матчей', icon: historyIcon },
        { id: 'profile', title: 'Профиль', icon: walletIcon },
    ]

    return (
        <main className="profile-page">
            <nav className="tabs">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`tab-button ${
                            activeTab === tab.id ? 'active' : ''
                        }`}
                        onClick={() => setActiveTab(tab.id)}
                        title={tab.title}
                        disabled={game.isTransacting}
                    >
                        <img src={tab.icon} alt="" />
                    </button>
                ))}
            </nav>

            <section className="tab-content">
                {!isWalletConnected && activeTab !== 'profile' ? (
                    <h1>Подключите кошелёк в профиле</h1>
                ) : (
                    <>
                        {activeTab === 'team' && (
                            <Team
                                monsters={game.monsters}
                                activeTeam={game.activeTeam}
                                isContractReady={game.isContractReady}
                                isLoading={isBusy}
                                onSaveTeam={game.handleSaveTeam}
                            />
                        )}

                        {activeTab === 'monsters' && (
                            <MonsterCollection
                                monsters={game.monsters}
                                isLoading={game.isLoading}
                                isTransacting={game.isTransacting}
                                isContractReady={game.isContractReady}
                                blockchainTime={game.blockchainTime}
                                onCompleteEvolution={game.handleCompleteEvolution}
                                error={game.error}
                            />
                        )}

                        {activeTab === 'inventory' && (
                            <h1>Инвентарь</h1>
                        )}

                        {activeTab === 'fight' && (
                            <h1>Бой</h1>
                        )}

                        {activeTab === 'cryptopon' && (
                            <CryptoPon
                                coins={game.coins}
                                canClaimCoins={game.canClaimCoins}
                                isLoading={isBusy}
                                isContractReady={game.isContractReady}
                                contractError={game.error}
                                onClaimCoins={game.handleClaimCoins}
                                onSpin={game.handleSpin}
                            />
                        )}

                        {activeTab === 'history' && (
                            <h1>История матчей</h1>
                        )}

                        {activeTab === 'profile' && (
                            <Profile
                                isWalletConnected={isWalletConnected}
                                walletAddress={walletAddress}
                                chainId={chainId}
                                isConnecting={isConnecting}
                                walletError={walletError}
                                onConnect={onConnect}
                                currentVersion={game.currentVersion}
                            />
                        )}
                    </>
                )}
            </section>
        </main>
    )
}

export default HomePage
