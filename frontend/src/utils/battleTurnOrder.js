export function getBattleTurnOrder(
    allyTeam,
    enemyTeam,
    isPlayerOne
) {
    // Восстанавливаем исходный порядок команд
    // относительно смарт-контракта.
    const team1 = isPlayerOne
        ? allyTeam
        : enemyTeam;

    const team2 = isPlayerOne
        ? enemyTeam
        : allyTeam;

    if (
        team1.length !== 3 ||
        team2.length !== 3
    ) {
        return [];
    }

    const levels1 = team1.map(
        monster => BigInt(monster.level)
    );

    const levels2 = team2.map(
        monster => BigInt(monster.level)
    );

    const sum1 = levels1.reduce(
        (sum, level) => sum + level,
        0n
    );

    const sum2 = levels2.reduce(
        (sum, level) => sum + level,
        0n
    );

    const isFirst =
        sum1 < sum2 ||
        (
            sum1 === sum2 &&
            levels1[0] <= levels2[0]
        );

    const order = [];

    // Особый случай из GameRules.sol:
    // все криптомоны имеют одинаковый уровень.
    if (
        levels1[0] === levels1[2] &&
        levels2[0] === levels2[2] &&
        levels1[0] === levels2[0]
    ) {
        order.push(0, 3, 1, 4, 2, 5);

    } else {
        let i = 0;
        let j = 0;

        for (let c = 0; c < 6; c++) {
            if (
                j === 3 ||
                (
                    i < 3 &&
                    (
                        levels1[i] < levels2[j] ||
                        (
                            levels1[i] === levels2[j] &&
                            isFirst
                        )
                    )
                )
            ) {
                order.push(i);
                i++;

            } else {
                order.push(j + 3);
                j++;
            }
        }
    }

    return order
        .map(index => {
            const fromTeam1 = index < 3;

            const monsterIndex = fromTeam1
                ? index
                : index - 3;

            const monster = fromTeam1
                ? team1[monsterIndex]
                : team2[monsterIndex];

            const isAlly =
                fromTeam1 === isPlayerOne;

            return {
                monster,
                monsterIndex,
                side: isAlly ? 'ally' : 'enemy'
            };
        })
        .filter(
            item => BigInt(item.monster.health) > 0n
        );
}