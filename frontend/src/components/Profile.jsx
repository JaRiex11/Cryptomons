import walletIcon from '../assets/wallet.svg'
import { CHAIN_ID } from '../blockchain/network'

function Profile({
    isWalletConnected,
    walletAddress,
    chainId,
    isConnecting,
    walletError,
    onConnect,
    currentVersion,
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
                        {isConnecting
                            ? 'Подключение...'
                            : 'Подключить кошелёк'}
                    </button>

                    {walletError && (
                        <p className="wallet-error">
                            {walletError}
                        </p>
                    )}
                </>
            ) : (
                <div className="wallet-info">
                    <p className="wallet-status">
                        Кошелёк подключён
                    </p>

                    <p className="wallet-address">
                        {walletAddress}
                    </p>

                    <div className="profile-information">
                        <div className="profile-info-row">
                            <span>Игровая версия</span>
                            <strong>
                                {currentVersion?.toString() ?? '—'}
                            </strong>
                        </div>

                        <div className="profile-info-row">
                            <span>Сеть</span>
                            <strong>
                                {chainId === CHAIN_ID
                                    ? 'Anvil Local'
                                    : 'Неподдерживаемая сеть'}
                            </strong>
                        </div>

                        <div className="profile-info-row">
                            <span>Chain ID</span>
                            <strong>{chainId ?? '—'}</strong>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Profile