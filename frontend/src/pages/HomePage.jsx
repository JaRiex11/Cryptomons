import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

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
import Inventory from '../components/Inventory'

import useGameData from '../hooks/useGameData'
import useBattleMatchmaking from '../hooks/useBattleMatchmaking'
import BattleMatchmaking from '../components/battle/BattleMatchmaking'

import '../Battle.css'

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

    const navigate = useNavigate()

    const matchmaking = useBattleMatchmaking({
        isWalletConnected,
        walletAddress,
        chainId
    })

    const isBusy =
        game.isLoading ||
        game.isTransacting ||
        matchmaking.isTransacting

    // Проверка готовности сохранённой команды
    const activeTeam = game.activeTeam ?? []

    const isTeamReady =
        activeTeam.length === 3 &&
        new Set(activeTeam.map(id => BigInt(id))).size === 3 &&
        activeTeam.every(id => {
            if (BigInt(id) === 0n) return false

            const monster = game.monsters.find(
                item => BigInt(item.id) === BigInt(id)
            )

            if (!monster) return false

            return (
                !monster.cryptomon.isDead &&
                BigInt(monster.cryptomon.evolutionEndsAt) === 0n
            )
        })

    // Автоматический переход к активному бою
    useEffect(() => {
        if (matchmaking.hasActiveBattle) {
            navigate('/battle', { replace: true })
        }
    }, [matchmaking.hasActiveBattle, navigate])

    const displayedTab = matchmaking.isSearching
        ? 'fight'
        : activeTab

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
                        disabled={
                            game.isTransacting ||
                            matchmaking.isTransacting ||
                            (matchmaking.isSearching && tab.id !== 'fight')
                        }
                    >
                        <img src={tab.icon} alt="" />
                    </button>
                ))}
            </nav>

            <section className="tab-content">
                {!isWalletConnected && displayedTab !== 'profile' ? (
                    <h1>Подключите кошелёк в профиле</h1>
                ) : (
                    <>
                        {displayedTab === 'team' && (
                            <Team
                                monsters={game.monsters}
                                activeTeam={game.activeTeam}
                                isContractReady={game.isContractReady}
                                isLoading={isBusy}
                                onSaveTeam={game.handleSaveTeam}
                            />
                        )}

                        {displayedTab === 'monsters' && (
                            <MonsterCollection
                                monsters={game.monsters}
                                fruits={game.fruits}
                                isLoading={game.isLoading}
                                isTransacting={game.isTransacting}
                                isContractReady={game.isContractReady}
                                blockchainTime={game.blockchainTime}
                                onCompleteEvolution={game.handleCompleteEvolution}
                                onReviveCryptomon={game.handleReviveCryptomon}
                                error={game.error}
                            />
                        )}

                        {displayedTab === 'inventory' && (
                            <Inventory
                                coins={game.coins}
                                fruits={game.fruits}
                                isLoading={game.isLoading}
                                isContractReady={game.isContractReady}
                                error={game.error}
                            />
                        )}

                        {displayedTab === 'fight' && (
                            <BattleMatchmaking
                                matchmaking={matchmaking}
                                isTeamReady={isTeamReady}
                                isGameLoading={
                                    game.isLoading ||
                                    game.isTransacting ||
                                    (game.isContractReady && game.player === null)
                                }
                                onOpenTeam={() => setActiveTab('team')}
                            />
                        )}

                        {displayedTab === 'cryptopon' && (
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

                        {displayedTab === 'history' && (
                            <h1>История матчей</h1>
                        )}

                        {displayedTab === 'profile' && (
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
