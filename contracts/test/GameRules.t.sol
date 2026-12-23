// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {GameRules} from "../src/GameRules.sol";

contract GameRulesTest is Test{

    function test_FireVsEarth() pure public{
        assertEq(GameRules.calculateDamage(35, GameRules.Element.Fire, GameRules.Element.Earth), 35);
    }

    function test_FireVsAir() pure public{
        assertEq(GameRules.calculateDamage(35, GameRules.Element.Fire, GameRules.Element.Air), 42);
    }

    function test_FireVsFire() pure public{
        assertEq(GameRules.calculateDamage(35, GameRules.Element.Fire, GameRules.Element.Fire), 28);
    }

    function test_NoneVsFire() pure public{
        assertEq(GameRules.calculateDamage(35, GameRules.Element.None, GameRules.Element.Fire), 35);
    }

    function test_WaterVsFire() pure public{
        assertEq(GameRules.calculateDamage(35, GameRules.Element.Water, GameRules.Element.Fire), 42);
    }

}