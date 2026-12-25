// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

library GameRules {
    enum Element {
        None,
        Fire,
        Air,
        Earth,
        Water
    }

    function sumArray(uint256[3] memory array) internal pure returns (uint256) {
        uint256 total = 0;
        for (uint256 i; i < array.length; i++) {
            total += array[i];
        }
        return total;
    }

    function calculateDamage(uint256 baseDamage, Element attack, Element defense) internal pure returns (uint256) {
        if (
            (attack == Element.Fire && defense == Element.Air) || (attack == Element.Air && defense == Element.Earth)
                || (attack == Element.Earth && defense == Element.Water)
                || (attack == Element.Water && defense == Element.Fire)
        ) {
            return baseDamage * 12 / 10;
        } else if (attack == defense && attack != Element.None) {
            return baseDamage * 8 / 10;
        } else {
            return baseDamage;
        }
    }

    function isPlayerOneFirst(uint256[3] memory levels1, uint256[3] memory levels2) internal pure returns (bool) {
        if (sumArray(levels1) < sumArray(levels2)) {
            return true;
        } else if (sumArray(levels2) < sumArray(levels1)) {
            return false;
        } else {
            if (levels1[0] <= levels2[0]) {
                return true;
            } else {
                return false;
            }
        }
    }

    function cryptomonBattleOrder(uint256[3] memory levels1, uint256[3] memory levels2)
        internal
        pure
        returns (uint256[6] memory)
    {
        uint256[6] memory order;
        uint256 i = 0;
        uint256 j = 0;

        if (levels1[0] == levels1[2] && levels2[0] == levels2[2] && levels1[0] == levels2[0]) {
            order[0] = 0;
            order[1] = 3;
            order[2] = 1;
            order[3] = 4;
            order[4] = 2;
            order[5] = 5;
            return order;
        }
        bool isFirst = isPlayerOneFirst(levels1, levels2);
        for (uint256 c = 0; c < 6; c++) {
            if (j == 3 || i < 3 && (levels1[i] < levels2[j] || (levels1[i] == levels2[j] && isFirst))) {
                order[c] = i;
                i++;
            } else {
                order[c] = j + 3;
                j++;
            }
        }

        return order;
    }
}
