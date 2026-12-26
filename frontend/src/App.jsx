import './App.css'
import historyIcon from './assets/history.svg'
import walletIcon from './assets/wallet.svg'

function App() {
  return (
    <main className="profile-page">

      <h1>Profile</h1>
        <div className="header-actions">
        <button className="match-history" disabled>
            <img src={walletIcon} alt="" />
            Подключение кошелька
        </button>

        <button className="match-history" disabled>
            <img src={historyIcon} alt="" />
            История матчей
        </button>
        </div>
    </main>
  )
}

export default App
