import walletIcon from '../assets/wallet.svg'

function Profile({ isWalletConnected, walletAddress, onConnect, onDisconnect }) {
  return (
    <div className="profile-content">
      <h1>Профиль</h1>

      {!isWalletConnected ? (
        <button
          className="replace-team connect-wallet-button"
          onClick={onConnect}
        >
          <img src={walletIcon} alt="" />
          Подключить кошелёк
        </button>
      ) : (
        <div className="wallet-info">
          <p className="wallet-status">Кошелёк подключён</p>

          <p className="wallet-address">{walletAddress}</p>

          <button className="replace-team" onClick={onDisconnect}>
            Имитировать отключение
          </button>
        </div>
      )}
    </div>
  )
}

export default Profile
