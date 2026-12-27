import { useEffect, useState, useId } from 'react';

export default function BattleTargetLine({
    arenaRef,
    attackerIndex,
    targetIndex,
    isSelected = false,
    visible = false
}) {
    const [points, setPoints] = useState(null);

    const arrowId = useId();

    useEffect(() => {
        const arena = arenaRef.current;

        if (
            !arena ||
            !visible ||
            attackerIndex == null ||
            targetIndex == null
        ) {
            return;
        }

        const attacker = arena.querySelector(
            `.battle-team-ally .battle-position-${attackerIndex + 1} .battle-monster-platform`
        );

        const target = arena.querySelector(
            `.battle-team-enemy .battle-position-${targetIndex + 1} .battle-monster-platform`
        );

        if (!attacker || !target) {
            return;
        }

        const updatePoints = () => {
            const arenaRect = arena.getBoundingClientRect();
            const attackerRect = attacker.getBoundingClientRect();
            const targetRect = target.getBoundingClientRect();

            setPoints({
                x1: attackerRect.right - arenaRect.left,
                y1: attackerRect.top +
                    attackerRect.height / 2 -
                    arenaRect.top,

                x2: targetRect.left - arenaRect.left,
                y2: targetRect.top +
                    targetRect.height / 2 -
                    arenaRect.top
            });
        };

        updatePoints();

        const observer = new ResizeObserver(updatePoints);

        observer.observe(arena);
        observer.observe(attacker);
        observer.observe(target);

        return () => observer.disconnect();
    }, [
        arenaRef,
        attackerIndex,
        targetIndex,
        visible
    ]);

    if (!visible || !points) {
        return null;
    }

    return (
        <svg
            className={`battle-target-line ${
                isSelected ? 'selected' : ''
            }`}
            aria-hidden="true"
        >
            <defs>
                <marker
                    id={arrowId}
                    markerWidth="8"
                    markerHeight="8"
                    refX="7"
                    refY="4"
                    orient="auto"
                >
                    <path
                        d="M0 0 L8 4 L0 8 Z"
                        fill="#f2c45c"
                    />
                </marker>
            </defs>

            <line
                x1={points.x1}
                y1={points.y1}
                x2={points.x2}
                y2={points.y2}
                className="battle-target-line-path"
                markerEnd={`url(#${arrowId})`}
            />
        </svg>
    );
}