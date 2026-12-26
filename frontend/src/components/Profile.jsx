
import walletIcon from '../assets/wallet.svg'

function Profile({
  isWalletConnected,
  walletAddress,
  chainId,
  isConnecting,
  walletError,
  onConnect,
}) {
  return (
    <div className="profile-content">
      <h1>Профиль</h1>

      {!isWalletConnected ? (
        <>
          <button
            className="replace-team connect-wallet-button"
            onClick={onConnect}
            disabled={isConnecting}
          >
            <img src={walletIcon} alt="" />
            {isConnecting ? 'Подключение...' : 'Подключить кошелёк'}
          </button>

          {walletError && (
            <p className="wallet-error">{walletError}</p>
          )}
        </>
      ) : (
        <div className="wallet-info">
          <p className="wallet-status">Кошелёк подключён</p>

          <p className="wallet-address">
            {walletAddress}
          </p>

          <p className="wallet-network">
            Chain ID: {chainId}
          </p>
        </div>
      )}
    </div>
  )
}

export default Profile
