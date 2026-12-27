import { speciesVisuals } from '../data/speciesVisuals';
import { getLevel } from '../utils/cryptomonStats';

export default function TeamSlot({
    monster,
    onSelect,
    disabled = false,
}) {
    const cryptomon = monster?.cryptomon;
    const species = monster?.species;

    const visuals = cryptomon
        ? speciesVisuals[Number(cryptomon.speciesId)]
        : null;

    const isEvolved = Number(cryptomon?.evolutionStage) >= 2;

    const name = isEvolved
        ? visuals?.evolvedName || species?.name
        : species?.name;

    const sprite = isEvolved
        ? visuals?.sprites.evolved
        : visuals?.sprites.base;

    const level = cryptomon
        ? getLevel(cryptomon.exp)
        : null;

    return (
        <div className="team-member">

            <div className="team-slot">

                {monster ? (
                    <>
                        <h3>{name}</h3>

                        {sprite && (
                            <img src={sprite} alt={name} />
                        )}

                        <span>
                            Lv. {level.toString()}
                        </span>
                    </>
                ) : (
                    <div className="team-slot-empty">
                        <span>+</span>
                        <p>Пустой слот</p>
                    </div>
                )}

            </div>

            <button
                className="replace-team"
                onClick={onSelect}
                disabled={disabled}
            >
                {monster ? 'Заменить' : 'Выбрать'}
            </button>

        </div>
    );
}