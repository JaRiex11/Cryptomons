import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import HomePage from './pages/HomePage'
import BattlePage from './pages/BattlePage'

function App() {
  const [isWalletConnected, setIsWalletConnected] = useState(
    localStorage.getItem('walletConnected') === 'true'
  )

  const [walletAddress, setWalletAddress] = useState(
    localStorage.getItem('walletAddress') || ''
  )

  // Временная имитация подключения кошелька
  const connectWallet = () => {
    const mockAddress = '0x1234...5678'

    localStorage.setItem('walletConnected', 'true')
    localStorage.setItem('walletAddress', mockAddress)

    setWalletAddress(mockAddress)
    setIsWalletConnected(true)
  }

  const disconnectWallet = () => {
    localStorage.removeItem('walletConnected')
    localStorage.removeItem('walletAddress')

    setWalletAddress('')
    setIsWalletConnected(false)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              isWalletConnected={isWalletConnected}
              walletAddress={walletAddress}
              onConnect={connectWallet}
              onDisconnect={disconnectWallet}
            />
          }
        />

        <Route
          path="/battle"
          element={
            <BattlePage
              isWalletConnected={isWalletConnected}
              walletAddress={walletAddress}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
