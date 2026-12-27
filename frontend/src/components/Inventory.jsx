import InventoryItem from './InventoryItem';

import moneySprite from '../assets/items/money.png';
import fruitSprite from '../assets/items/fruit.png';

import '../Inventory.css';

export default function Inventory({
    coins = null,
    fruits = null,
    isLoading = false,
    isContractReady = false,
    error = ''
}) {
    return (
        <div className="inventory">

            <h1>Инвентарь</h1>

            {!isContractReady ? (
                <p className="inventory-message">
                    Игровой контракт пока недоступен
                </p>
            ) : isLoading && coins === null ? (
                <p className="inventory-message">
                    Загрузка инвентаря...
                </p>
            ) : (
                <>
                    {error && (
                        <p className="inventory-error">
                            {error}
                        </p>
                    )}

                    <div className="inventory-grid">

                        <InventoryItem
                            name="Монетка"
                            sprite={moneySprite}
                            amount={coins}
                        />

                        <InventoryItem
                            name="Фрукт"
                            sprite={fruitSprite}
                            amount={fruits}
                        />

                    </div>
                </>
            )}

        </div>
    );
}