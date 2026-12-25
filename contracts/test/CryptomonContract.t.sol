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

    function makeSpecies(string memory aName) internal {
        game.addSpecies(aName, GameRules.Element.Fire, 100, 100, 2, 1, makeKit());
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

    function test_nonExistingSpecies() public {
        vm.expectRevert("No such species");
        game.pullCryptomon(1);
    }

    function test_newSpeciesObtained() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        game.pullCryptomon(1);
        uint256 id = game.ownedCryptomons(player, 1);
        CryptomonContract.Cryptomon memory mon = game.getCryptomon(id);
        assertEq(id, uint256(1));
        assertEq(mon.owner, player);
        assertEq(mon.speciesId, 1);
        assertEq(mon.exp, 0);
        assertEq(mon.evolutionStage, 1);
        assertFalse(mon.isDead);
    }

    function test_duplicateSpeciesObtained() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        game.pullCryptomon(1);
        vm.prank(player);
        game.pullCryptomon(1);
        uint256 id = game.ownedCryptomons(player, 1);
        CryptomonContract.Cryptomon memory mon = game.getCryptomon(id);
        assertEq(id, uint256(1));
        assertEq(mon.owner, player);
        assertEq(mon.speciesId, 1);
        assertEq(mon.exp, 50);
        assertEq(mon.evolutionStage, 1);
        assertFalse(mon.isDead);
    }

    function test_twoPlayersPulling() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        game.pullCryptomon(1);
        vm.prank(player);
        game.pullCryptomon(1);
        uint256 id = game.ownedCryptomons(player, 1);
        CryptomonContract.Cryptomon memory mon = game.getCryptomon(id);
        assertEq(id, uint256(1));
        assertEq(mon.owner, player);
        assertEq(mon.speciesId, 1);
        assertEq(mon.exp, 50);
        assertEq(mon.evolutionStage, 1);
        assertFalse(mon.isDead);

        address player2 = address(0xBEBE);
        makeSpecies("second");
        vm.prank(player2);
        game.pullCryptomon(2);
        uint256 id2 = game.ownedCryptomons(player2, 2);
        CryptomonContract.Cryptomon memory mon2 = game.getCryptomon(id2);
        assertEq(id2, uint256(2));
        assertEq(mon2.owner, player2);
        assertEq(mon2.speciesId, 2);
        assertEq(mon2.exp, 0);
        assertEq(mon2.evolutionStage, 1);
        assertFalse(mon2.isDead);

        vm.prank(player2);
        game.pullCryptomon(1);
        uint256 id3 = game.ownedCryptomons(player2, 1);
        CryptomonContract.Cryptomon memory mon3 = game.getCryptomon(id3);
        assertEq(id3, uint256(3));
        assertEq(mon3.owner, player2);
        assertEq(mon3.speciesId, 1);
        assertEq(mon3.exp, 0);
        assertEq(mon3.evolutionStage, 1);
        assertFalse(mon3.isDead);

        vm.prank(player);
        game.pullCryptomon(1);
        mon = game.getCryptomon(id);
        assertEq(id, uint256(1));
        assertEq(mon.owner, player);
        assertEq(mon.speciesId, 1);
        assertEq(mon.exp, 100);
        assertEq(mon.evolutionStage, 1);
        assertFalse(mon.isDead);
    }
}

