import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'

import HomePage from './pages/HomePage'
import BattlePage from './pages/BattlePage'

import {
  connectWallet,
  getWalletState,
  subscribeToWallet,
} from './blockchain/wallet'

function App() {
  const [isWalletConnected, setIsWalletConnected] = useState(false)
  const [walletAddress, setWalletAddress] = useState(null)
  const [chainId, setChainId] = useState(null)

  const [isConnecting, setIsConnecting] = useState(false)
  const [walletError, setWalletError] = useState('')

  // Проверяем кошелёк при запуске и подписываемся на его изменения
  useEffect(() => {
    let isMounted = true

    const unsubscribe = (() => {
      try {
        return subscribeToWallet((event) => {
          if (!isMounted) return

          if (event.type === 'accountsChanged') {
            setIsWalletConnected(event.isConnected)
            setWalletAddress(event.address)
            setWalletError('')
          }

          if (event.type === 'chainChanged') {
            setChainId(event.chainId)
          }

          if (event.type === 'disconnect') {
            setIsWalletConnected(false)
            setWalletAddress(null)
            setChainId(null)
          }
        })
      } catch {
        return () => {}
      }
    })()

    const checkWallet = async () => {
      try {
        const wallet = await getWalletState()

        if (!isMounted) return

        setIsWalletConnected(wallet.isConnected)
        setWalletAddress(wallet.address)
        setChainId(wallet.chainId)
        setWalletError('')
      } catch (error) {
        if (!isMounted) return

        setIsWalletConnected(false)
        setWalletAddress(null)
        setChainId(null)
        setWalletError(error.message)
      }
    }

    checkWallet()

    return () => {
      isMounted = false
      unsubscribe()
    }
  }, [])

  // Настоящее подключение MetaMask
  const handleConnectWallet = async () => {
    try {
      setIsConnecting(true)
      setWalletError('')

      const wallet = await connectWallet()

      setWalletAddress(wallet.address)
      setChainId(wallet.chainId)
      setIsWalletConnected(true)
    } catch (error) {
      setWalletError(error.message || 'Ошибка подключения кошелька')
    } finally {
      setIsConnecting(false)
    }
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
              chainId={chainId}
              isConnecting={isConnecting}
              walletError={walletError}
              onConnect={handleConnectWallet}
            />
          }
        />

        <Route
          path="/battle"
          element={
            <BattlePage
                key={`${walletAddress}-${chainId}`}
                isWalletConnected={isWalletConnected}
                walletAddress={walletAddress}
                chainId={chainId}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
