import { useState } from 'react';
import { speciesVisuals } from '../data/speciesVisuals';
import { getCryptomonStats } from '../utils/cryptomonStats';
import EvolutionStatus from './EvolutionStatus';
import { isCryptomonDead } from '../utils/cryptomonStatus';

import fireIcon from '../assets/fire.svg';
import waterIcon from '../assets/water.svg';
import earthIcon from '../assets/earth.svg';
import windIcon from '../assets/wind.svg';

import fruitSprite from '../assets/items/fruit.png';

const elements = {
    0: 'Без стихии',
    1: 'Огонь',
    2: 'Воздух',
    3: 'Земля',
    4: 'Вода'
};

const elementIcons = {
    1: fireIcon,
    2: windIcon,
    3: earthIcon,
    4: waterIcon
};

const abilityTypes = [
    'Базовая атака',
    'Стихийная атака',
    'Ультимативная способность'
];

export default function MonsterCard({
    cryptomon,
    species,
    fruits = null,
    blockchainTime = null,
    onCompleteEvolution,
    onReviveCryptomon,
    disabled = false
}) {
    const [isExpanded, setIsExpanded] = useState(false);
    const [isCompleting, setIsCompleting] = useState(false);
    const [error, setError] = useState('');

    const [isReviving, setIsReviving] = useState(false);
    const [isReviveConfirming, setIsReviveConfirming] = useState(false);

    const stats = getCryptomonStats(cryptomon, species);

    const isDead = isCryptomonDead(cryptomon);

    const hasHealingFruit =
        fruits !== null &&
        BigInt(fruits) >= 1n;

    const canRevive =
        isDead &&
        hasHealingFruit &&
        !disabled &&
        !isReviving &&
        typeof onReviveCryptomon === 'function';

    const visuals = speciesVisuals[
        Number(cryptomon.speciesId)
    ];

    const name = stats.isEvolved
        ? visuals?.evolvedName || species.name
        : species.name;

    const sprite = stats.isEvolved
        ? visuals?.sprites?.evolved
        : visuals?.sprites?.base;

    const handleCompleteEvolution = async () => {
        if (isDead || disabled || !onCompleteEvolution || isCompleting) return;

        setIsCompleting(true);
        setError('');

        try {
            await onCompleteEvolution();
        } catch (err) {
            setError(
                err.shortMessage ||
                err.message ||
                'Не удалось завершить эволюцию'
            );
        } finally {
            setIsCompleting(false);
        }
    };

    const handleRevive = async () => {
        if (!canRevive) return;

        setIsReviving(true);
        setIsReviveConfirming(false);
        setError('');

        try {
            await onReviveCryptomon();
        } catch (err) {
            setError(
                err.shortMessage ||
                err.message ||
                'Не удалось воскресить криптомона'
            );
        } finally {
            setIsReviving(false);
        }
    };

    return (<div className={`monster-card ${isDead ? 'dead' : ''}`}>

            <div className="monster-card-header">
                <div className="monster-card-title">
                    <h3>{name}</h3>

                    {elementIcons[Number(species.element)] && (
                        <img
                            className="monster-element-icon"
                            src={elementIcons[Number(species.element)]}
                            alt={elements[Number(species.element)]}
                            title={elements[Number(species.element)]}
                        />
                    )}
                </div>

                <span className="monster-level">
                    Lv. {stats.level.toString()}
                </span>
            </div>

            <div className="monster-image">
                {sprite && (
                    <img src={sprite} alt={name} />
                )}
            </div>

            <div className="monster-stats">
                <span>
                    HP: {stats.maxHealth.toString()}
                </span>

                <span>
                    EN: {stats.maxEnergy.toString()}
                </span>
            </div>

            <div className="monster-exp">
                <span>
                    Опыт: {stats.currentExp.toString()} / 100
                </span>

                <div className="monster-exp-bar">
                    <div
                        className="monster-exp-fill"
                        style={{
                            width: `${Number(stats.currentExp)}%`
                        }}
                    />
                </div>
            </div>

            {isDead ? (
                <div className="monster-dead-section">

                    <div className="monster-dead">
                        Погиб
                    </div>

                    {typeof onReviveCryptomon === 'function' && (
                        <div className="monster-revive">

                            {isReviveConfirming ? (
                                <>
                                    <span className="monster-revive-message">
                                        Потратить 1 фрукт?
                                    </span>

                                    <div className="monster-revive-actions">
                                        <button
                                            type="button"
                                            className="monster-revive-cancel"
                                            onClick={() =>
                                                setIsReviveConfirming(false)
                                            }
                                        >
                                            Отмена
                                        </button>

                                        <button
                                            type="button"
                                            className="replace-team"
                                            disabled={!canRevive}
                                            onClick={handleRevive}
                                        >
                                            Да
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <button
                                    type="button"
                                    className="replace-team monster-revive-button"
                                    disabled={!canRevive}
                                    onClick={() =>
                                        setIsReviveConfirming(true)
                                    }
                                >
                                    {isReviving ? (
                                        'Воскрешение...'
                                    ) : (
                                        <>
                                            Воскресить
                                            <img
                                                src={fruitSprite}
                                                alt="Фрукт"
                                            />
                                            <span>1</span>
                                        </>
                                    )}
                                </button>
                            )}

                            <span className="monster-revive-message">
                                {fruits === null
                                    ? 'Загрузка фруктов...'
                                    : hasHealingFruit
                                        ? `Фруктов в наличии: ${fruits.toString()}`
                                        : 'Недостаточно фруктов'}
                            </span>

                        </div>
                    )}

                </div>
            ) : (
                <EvolutionStatus
                    cryptomon={cryptomon}
                    level={stats.level}
                    blockchainTime={blockchainTime}
                    disabled={disabled || isCompleting}
                    onCompleteEvolution={
                        onCompleteEvolution
                            ? handleCompleteEvolution
                            : undefined
                    }
                />
            )}

            {error && (
                <p className="monster-card-error">
                    {error}
                </p>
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
                        Общий опыт: {stats.exp.toString()}
                    </p>

                    <h4>Способности</h4>

                    {stats.abilities.map((ability, index) => (
                        <div
                            className={`monster-ability ${
                                !ability.isUnlocked
                                    ? 'ability-locked'
                                    : ''
                            }`}
                            key={index}
                        >
                            <small>
                                {abilityTypes[index]}
                            </small>

                            <strong>{ability.name}</strong>

                            <span>
                                Урон: {ability.damage.toString()}
                            </span>

                            <span>
                                Энергия: {
                                    ability.energyCost.toString()
                                }
                            </span>

                            {!ability.isUnlocked && (
                                <small>
                                    Доступно после эволюции
                                </small>
                            )}
                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}
