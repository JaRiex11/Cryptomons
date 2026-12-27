import { useState } from 'react';
import TeamSlot from './TeamSlot';
import MonsterSelection from './MonsterSelection';
import { isCryptomonReady } from '../utils/cryptomonStatus';

export default function Team({
    monsters = [],
    activeTeam = null,
    isContractReady = false,
    isLoading = false,
    onSaveTeam,
}) {
    const [draftTeam, setDraftTeam] = useState(null);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState('');

    const team = draftTeam ?? activeTeam ?? [0n, 0n, 0n];

    const isReady =
        isContractReady &&
        !isLoading &&
        activeTeam !== null;

    const isTeamFull = team.every(
        id => BigInt(id) !== 0n
    );

    const isTeamUnique =
        new Set(team.map(String)).size === 3;

    const isTeamReady = isTeamFull &&
        isTeamUnique &&
        team.every(id => {
            const monster = monsters.find(
                item => String(item.id) === String(id)
            );

            return isCryptomonReady(monster?.cryptomon);
        });

    const hasChanges = activeTeam !== null &&
        team.some(
            (id, index) =>
                String(id) !== String(activeTeam[index])
        );

    const canSave =
        isReady &&
        isTeamReady &&
        hasChanges &&
        !isSaving &&
        typeof onSaveTeam === 'function';

    const handleSelectMonster = (monsterId) => {
        if (selectedSlot === null) return;

        const monster = monsters.find(
            item => String(item.id) === String(monsterId)
        );

        if (!isCryptomonReady(monster?.cryptomon)) {
            setError('Этот криптомон недоступен для команды');
            return;
        }

        const newTeam = [...team];
        newTeam[selectedSlot] = monsterId;

        setDraftTeam(newTeam);
        setSelectedSlot(null);
        setError('');
    };

    const handleSaveTeam = async () => {
        if (!canSave) return;

        setIsSaving(true);
        setError('');

        try {
            await onSaveTeam(team.map(id => BigInt(id)));

            setDraftTeam(null);
        } catch (err) {
            setError(
                err.message || 'Не удалось сохранить команду'
            );
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="team-content">

            <h1>Активная команда</h1>

            <div className="team-slots">

                {team.map((monsterId, index) => {
                    const monster = monsters.find(
                        item =>
                            String(item.id) === String(monsterId)
                    );

                    return (
                        <TeamSlot
                            key={index}
                            monster={monster}
                            onSelect={() => setSelectedSlot(index)}
                            disabled={!isReady || isSaving}
                        />
                    );
                })}

            </div>

            <button
                className="replace-team team-save-button"
                onClick={handleSaveTeam}
                disabled={!canSave}
            >
                {isSaving
                    ? 'Сохранение...'
                    : 'Сохранить команду'}
            </button>

            {isReady && isTeamFull && !isTeamReady && (
                <p className="team-error">
                    Команда не готова к бою.
                    Замените погибших криптомонов или
                    завершите эволюцию.
                </p>
            )}


            {!isContractReady && (
                <p className="team-status">
                    Игровой контракт пока недоступен
                </p>
            )}

            {isContractReady && !isReady && (
                <p className="team-status">
                    Загрузка команды...
                </p>
            )}

            {error && (
                <p className="team-error">
                    {error}
                </p>
            )}

            {selectedSlot !== null && (
                <MonsterSelection
                    monsters={monsters.filter(
                        monster => isCryptomonReady(monster.cryptomon)
                    )}
                    selectedIds={team.filter(
                        (_, index) => index !== selectedSlot
                    )}
                    onSelect={handleSelectMonster}
                    onClose={() => setSelectedSlot(null)}
                />
            )}

        </div>
    );
}