import { useState } from 'react';
import { speciesVisuals } from '../data/speciesVisuals';

const elements = {
    0: 'Без стихии',
    1: 'Огонь',
    2: 'Воздух',
    3: 'Земля',
    4: 'Вода',
};

const EXP_PER_LEVEL = 100n;

export default function MonsterCard({ cryptomon, species }) {
    const [isExpanded, setIsExpanded] = useState(false);

    const speciesId = Number(cryptomon.speciesId);
    const visuals = speciesVisuals[speciesId];

    const isEvolved = Number(cryptomon.evolutionStage) >= 2;

    const name = isEvolved
        ? visuals?.evolvedName || species.name
        : species.name;

    const sprite = isEvolved
        ? visuals?.sprites.evolved
        : visuals?.sprites.base;

    const exp = BigInt(cryptomon.exp);
    const level = exp / EXP_PER_LEVEL + 1n;
    const currentExp = exp % EXP_PER_LEVEL;

    return (
        <div className="monster-card">

            <div className="monster-card-header">
                <h3>{name}</h3>

                <span className="monster-level">
                    Lv. {level.toString()}
                </span>
            </div>

            <div className="monster-image">
                {sprite && (
                    <img src={sprite} alt={name} />
                )}
            </div>

            <div className="monster-element">
                {elements[Number(species.element)]}
            </div>

            <div className="monster-stats">
                <span>
                    HP: {species.baseHealth.toString()}
                </span>

                <span>
                    EN: {species.baseEnergy.toString()}
                </span>
            </div>

            <div className="monster-exp">
                <span>
                    Опыт: {currentExp.toString()} / 100
                </span>

                <div className="monster-exp-bar">
                    <div
                        className="monster-exp-fill"
                        style={{
                            width: `${Number(currentExp)}%`
                        }}
                    />
                </div>
            </div>

            {cryptomon.isDead && (
                <span className="monster-dead">
                    Криптомон погиб
                </span>
            )}

            <button
                className="replace-team"
                onClick={() => setIsExpanded(!isExpanded)}
            >
                {isExpanded ? 'Скрыть' : 'Подробнее'}
            </button>

            {isExpanded && (
                <div className="monster-details">

                    <p>
                        Стадия эволюции: {
                            cryptomon.evolutionStage.toString()
                        }
                    </p>

                    <p>
                        Общий опыт: {exp.toString()}
                    </p>

                    <h4>Способности</h4>

                    {species.abilityKit.map((ability, index) => (
                        <div
                            className="monster-ability"
                            key={index}
                        >
                            <strong>{ability.name}</strong>

                            <span>
                                Урон: {
                                    ability.baseDamage.toString()
                                }
                            </span>

                            <span>
                                Энергия: {
                                    ability.energyCost.toString()
                                }
                            </span>
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}