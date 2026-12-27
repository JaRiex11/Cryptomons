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
import MonsterCollection from '../components/MonsterCollection';
import Team from '../components/Team';

function HomePage({
      isWalletConnected,
      walletAddress,
      chainId,
      isConnecting,
      walletError,
      onConnect,
    }) {
  const [activeTab, setActiveTab] = useState('team')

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
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
            title={tab.title}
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
          {activeTab === 'team' && <Team />}

        {activeTab === 'monsters' && <MonsterCollection />}
        {activeTab === 'inventory' && <h1>Инвентарь</h1>}
        {activeTab === 'fight' && <h1>Бой</h1>}
        {activeTab === 'cryptopon' && <CryptoPon />}
        {activeTab === 'history' && <h1>История матчей</h1>}
        {activeTab === 'profile' && (
          <Profile
            isWalletConnected={isWalletConnected}
            walletAddress={walletAddress}
            chainId={chainId}
            isConnecting={isConnecting}
            walletError={walletError}
            onConnect={onConnect}
          />
        )}
      </>
      )}
      </section>
    </main>
  )
}

export default HomePage
