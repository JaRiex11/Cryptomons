// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {CryptomonContract} from "../src/CryptomonContract.sol";
import {GameRules} from "../src/GameRules.sol";

contract CryptomonContractTest is Test {
    CryptomonContract game = new CryptomonContract();

    function makeKit() internal pure returns (CryptomonContract.Ability[3] memory) {
        CryptomonContract.Ability[3] memory kit;
        kit[0] = CryptomonContract.Ability("hit1", 20, 0, 0, 0);
        kit[1] = CryptomonContract.Ability("hit2", 40, 0, 4, 0);
        kit[2] = CryptomonContract.Ability("hit3", 80, 0, 10, 0);
        return kit;
    }

    function test_adminCompare() public {
        assertEq(game.admin(), address(this));
    }

    function test_adminCanAddSpecies() public {
        CryptomonContract.Ability[3] memory kit = makeKit();
        game.addSpecies("first", GameRules.Element.Fire, 100, 100, 2, 1, kit);
        assertEq(game.nextSpeciesId(), uint8(1));
    }

    function test_strangerCantAddSpecies() public {
        address stranger = address(0xBEEF);
        vm.prank(stranger);
        vm.expectRevert("Not admin");
        CryptomonContract.Ability[3] memory kit = makeKit();
        game.addSpecies("first", GameRules.Element.Fire, 100, 100, 2, 1, kit);
        assertEq(game.nextSpeciesId(), uint8(0));
    }

    function test_getSpecies() public {
        CryptomonContract.Ability[3] memory kit = makeKit();
        game.addSpecies("second", GameRules.Element.Fire, 100, 100, 2, 1, kit);
        CryptomonContract.Species memory tSpecies = game.getSpecies(1);
        assertEq(tSpecies.name, "second");
        assertEq(uint256(tSpecies.element), uint256(GameRules.Element.Fire));
        assertEq(tSpecies.baseHealth, 100);
        assertEq(tSpecies.baseEnergy, 100);
        assertEq(tSpecies.baseHealthStep, 2);
        assertEq(tSpecies.baseEnergyStep, 1);
        for (uint256 i = 0; i < 3; i++) {
            assertEq(kit[i].name, tSpecies.abilityKit[i].name);
            assertEq(kit[i].baseDamage, tSpecies.abilityKit[i].baseDamage);
            assertEq(kit[i].baseDamageStep, tSpecies.abilityKit[i].baseDamageStep);
            assertEq(kit[i].energyCost, tSpecies.abilityKit[i].energyCost);
            assertEq(kit[i].energyCostStep, tSpecies.abilityKit[i].energyCostStep);
        }
    }
}

