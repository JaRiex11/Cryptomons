export default function InventoryItem({
    name,
    sprite,
    amount = null
}) {
    return (
        <div className="inventory-item">

            <div className="inventory-item-slot">

                <img
                    className="inventory-item-sprite"
                    src={sprite}
                    alt={name}
                    draggable={false}
                />

                <span className="inventory-item-amount">
                    {amount !== null
                        ? `×${amount.toString()}`
                        : '—'}
                </span>

            </div>

            <span className="inventory-item-name">
                {name}
            </span>

        </div>
    );
}