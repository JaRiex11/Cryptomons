import { useState } from 'react';

import moneySprite from '../assets/items/money.png';
import fruitSprite from '../assets/items/fruit.png';

const SPIN_COST = 2n;

export default function CryptoPon({
    coins = null,
    canClaimCoins = false,
    isLoading = false,
    isContractReady = false,
    contractError = '',
    onClaimCoins,
    onSpin,
}) {
    const [pendingAction, setPendingAction] = useState(null);
    const [error, setError] = useState('');
    const [reward, setReward] = useState(null);
    const [claimReward, setClaimReward] = useState(null);

    const isBusy = pendingAction !== null;

    const canSpin =
        isContractReady &&
        coins !== null &&
        BigInt(coins) >= SPIN_COST &&
        !isLoading &&
        !isBusy &&
        typeof onSpin === 'function';

    const canClaim =
        isContractReady &&
        canClaimCoins &&
        !isLoading &&
        !isBusy &&
        typeof onClaimCoins === 'function';

    const handleSpin = async () => {
        if (!canSpin) return;

        setPendingAction('spin');
        setError('');
        setReward(null);
        setClaimReward(null);

        try {
            const result = await onSpin();
            setReward(result ?? null);
        } catch (err) {
            setError(err.message || 'Не удалось получить криптомона');
        } finally {
            setPendingAction(null);
        }
    };

    const handleClaimCoins = async () => {
        if (!canClaim) return;

        setPendingAction('claim');
        setError('');
        setReward(null);
        setClaimReward(null);

        try {
            const result = await onClaimCoins();

            setClaimReward(result ?? null);
        } catch (err) {
            setError(
                err.shortMessage ||
                err.message ||
                'Не удалось получить награду'
            );
        } finally {
            setPendingAction(null);
        }
    };

    return (
        <div className="cryptopon-content">
            <div className="cryptopon-header">
                <h1>CryptoPon</h1>

                    <div className="cryptopon-balance">
                        <img
                            className="cryptopon-currency-icon"
                            src={moneySprite}
                            alt="Монетка"
                        />

                        <strong>
                            {coins === null ? '—' : coins.toString()}
                        </strong>
                    </div>
            </div>

            <div className={`cryptopon-machine ${
                pendingAction === 'spin' ? 'spinning' : ''
            }`}>
                <div className="cryptopon-machine-top">
                    CRYPTOPON
                </div>

                <div className="cryptopon-machine-glass">
                    <div className="cryptopon-capsules">
                        {Array.from({ length: 7 }, (_, index) => (
                            <div
                                key={index}
                                className="cryptopon-capsule"
                            />
                        ))}
                    </div>
                </div>

                <div className="cryptopon-machine-body">
                    <div className="cryptopon-coin-slot" />

                    <div className="cryptopon-handle">
                        <div className="cryptopon-handle-grip" />
                    </div>

                    <div className="cryptopon-output" />
                </div>
            </div>

            <div className="cryptopon-controls">
                <span className="cryptopon-cost">
                    Стоимость:

                    <img
                        className="cryptopon-currency-icon"
                        src={moneySprite}
                        alt="Монетка"
                    />

                    {SPIN_COST.toString()}
                </span>

                <button
                    className="replace-team"
                    disabled={!canSpin}
                    onClick={handleSpin}
                >
                    {pendingAction === 'spin'
                        ? 'Получение криптомона...'
                        : 'Крутить автомат'}
                </button>

                <button
                    className="cryptopon-claim-button"
                    disabled={!canClaim}
                    onClick={handleClaimCoins}
                >
                    {pendingAction === 'claim'
                        ? 'Получение награды...'
                        : 'Получить награду'}
                </button>
            </div>

            {!isContractReady && (
                <p className="cryptopon-status">
                    Игровой контракт пока недоступен
                </p>
            )}

            {isLoading && (
                <p className="cryptopon-status">
                    Загрузка данных...
                </p>
            )}

            {(error || contractError) && (
                <p className="cryptopon-error">
                    {error || contractError}
                </p>
            )}

            {claimReward && (
                <div className="cryptopon-reward">

                    <h2>Награда получена!</h2>

                    <div className="cryptopon-claim-rewards">

                        <div className="cryptopon-claim-item">

                            <img
                                src={moneySprite}
                                alt="Монетка"
                            />

                            <strong>
                                +{claimReward.coins.toString()}
                            </strong>

                            <span>Монетка</span>

                        </div>

                        <div className="cryptopon-claim-item">

                            <img
                                src={fruitSprite}
                                alt="Фрукт"
                            />

                            <strong>
                                +{claimReward.fruits.toString()}
                            </strong>

                            <span>Фрукт</span>

                        </div>

                    </div>

                    <button
                        type="button"
                        className="replace-team"
                        onClick={() => setClaimReward(null)}
                    >
                        Закрыть
                    </button>

                </div>
            )}

            {reward && (
                <div className="cryptopon-reward">
                    <h2>{reward.isDuplicate ? 'Криптомон получил опыт!' : 'Криптомон получен!'}</h2>

                    {reward.sprite && (
                        <img
                            src={reward.sprite}
                            alt={reward.name}
                        />
                    )}

                    <h3>{reward.name}</h3>
                    {reward.isDuplicate && (<p>+50 опыта</p>)}

                    <button
                        className="replace-team"
                        onClick={() => setReward(null)}
                    >
                        Закрыть
                    </button>
                </div>
            )}
        </div>
    );
}