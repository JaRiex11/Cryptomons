import { speciesVisuals } from '../data/speciesVisuals';
import { getLevel } from '../utils/cryptomonStats';
import {
    isCryptomonDead,
    isCryptomonEvolving
} from '../utils/cryptomonStatus';

export default function TeamSlot({
    monster,
    onSelect,
    disabled = false,
}) {
    const cryptomon = monster?.cryptomon;
    const species = monster?.species;
    const isDead = isCryptomonDead(cryptomon);
    const isEvolving = isCryptomonEvolving(cryptomon);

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

            <div className={`team-slot ${
                isDead ? 'dead' : isEvolving ? 'evolving' : ''
            }`}>

                {monster ? (
                    <>
                        <h3>{name}</h3>

                        {sprite && (
                            <img src={sprite} alt={name} />
                        )}

                        <span>
                            Lv. {level.toString()}
                        </span>

                        {isDead ? (
                            <span className="team-monster-dead">
                                Погиб
                            </span>
                        ) : isEvolving ? (
                            <span className="team-monster-evolving">
                                Эволюционирует
                            </span>
                        ) : null}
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