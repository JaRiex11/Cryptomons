// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {GameRules} from "../src/GameRules.sol";

contract GameRulesTest is Test {
    function test_FireVsEarth() public pure {
        assertEq(GameRules.calculateDamage(35, GameRules.Element.Fire, GameRules.Element.Earth), 35);
    }

    function test_FireVsAir() public pure {
        assertEq(GameRules.calculateDamage(35, GameRules.Element.Fire, GameRules.Element.Air), 42);
    }

    function test_FireVsFire() public pure {
        assertEq(GameRules.calculateDamage(35, GameRules.Element.Fire, GameRules.Element.Fire), 28);
    }

    function test_NoneVsFire() public pure {
        assertEq(GameRules.calculateDamage(35, GameRules.Element.None, GameRules.Element.Fire), 35);
    }

    function test_WaterVsFire() public pure {
        assertEq(GameRules.calculateDamage(35, GameRules.Element.Water, GameRules.Element.Fire), 42);
    }

    function test_firstLevelSmaller() public pure {
        uint256[3] memory team1 = [uint256(1), 1, 1];
        uint256[3] memory team2 = [uint256(2), 2, 2];
        assertTrue(GameRules.isPlayerOneFirst(team1, team2));
    }

    function test_secondLevelSmaller() public pure {
        uint256[3] memory team1 = [uint256(2), 2, 2];
        uint256[3] memory team2 = [uint256(1), 1, 1];
        assertFalse(GameRules.isPlayerOneFirst(team1, team2));
    }

    function test_firstMemberSmaller() public pure {
        uint256[3] memory team1 = [uint256(1), 2, 1];
        uint256[3] memory team2 = [uint256(2), 1, 1];
        assertTrue(GameRules.isPlayerOneFirst(team1, team2));
    }

    function test_firstMemberEqual() public pure {
        uint256[3] memory team1 = [uint256(1), 1, 1];
        uint256[3] memory team2 = [uint256(1), 1, 1];
        assertTrue(GameRules.isPlayerOneFirst(team1, team2));
    }

    function test_secondMemberSmaller() public pure {
        uint256[3] memory team1 = [uint256(2), 1, 1];
        uint256[3] memory team2 = [uint256(1), 2, 1];
        assertFalse(GameRules.isPlayerOneFirst(team1, team2));
    }

    function test_commonCase() public pure {
        uint256[3] memory team1 = [uint256(2), 4, 5];
        uint256[3] memory team2 = [uint256(3), 4, 4];
        uint256[6] memory result = GameRules.cryptomonBattleOrder(team1, team2);
        uint256[6] memory expected = [uint256(0), 3, 1, 4, 5, 2];
        for (uint256 i = 0; i < 6; i++) {
            assertEq(result[i], expected[i]);
        }
    }

    function test_allEqual() public pure {
        uint256[3] memory team1 = [uint256(1), 1, 1];
        uint256[3] memory team2 = [uint256(1), 1, 1];
        uint256[6] memory result = GameRules.cryptomonBattleOrder(team1, team2);
        uint256[6] memory expected = [uint256(0), 3, 1, 4, 2, 5];
        for (uint256 i = 0; i < 6; i++) {
            assertEq(result[i], expected[i]);
        }
    }

    function test_onesAndTwos() public pure {
        uint256[3] memory team1 = [uint256(1), 1, 1];
        uint256[3] memory team2 = [uint256(2), 2, 2];
        uint256[6] memory result = GameRules.cryptomonBattleOrder(team1, team2);
        uint256[6] memory expected = [uint256(0), 1, 2, 3, 4, 5];
        for (uint256 i = 0; i < 6; i++) {
            assertEq(result[i], expected[i]);
        }
    }
}
