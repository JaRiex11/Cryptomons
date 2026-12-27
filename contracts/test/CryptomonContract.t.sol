// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {CryptomonContract} from "../src/CryptomonContract.sol";
import {GameRules} from "../src/GameRules.sol";

contract CryptomonHarness is CryptomonContract {
    function giveCryptomon(uint8 speciesId) external {
        pullCryptomon(speciesId);
    }

    function giveExp(uint256 cryptomon, uint256 exp) external {
        addExp(cryptomon, exp);
    }
}

contract CryptomonContractTest is Test {
    CryptomonHarness game = new CryptomonHarness();

    function test_eventSpeciesAdded() public {
        vm.expectEmit();
        emit CryptomonContract.SpeciesAdded(1, "first");
        game.addSpecies("first", GameRules.Element.Fire, 100, 100, 2, 1, makeKit());
    }

    function test_eventCryptomonCreated() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        vm.expectEmit();
        emit CryptomonContract.CryptomonCreated(1, player);
        game.giveCryptomon(1);
    }

    function test_eventCryptomonExperienceChanged() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.expectEmit();
        emit CryptomonContract.CryptomonExperienceChanged(1, 100);
        game.giveExp(1, 100);
    }

    function test_eventEvolutionStarted() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.expectEmit();
        emit CryptomonContract.EvolutionStarted(1, block.timestamp + game.EVOLUTION_TIME());
        game.giveExp(1, 200);
    }

    function test_eventEvolutionCompleted() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.prank(player);
        game.giveExp(1, 200);
        vm.warp(block.timestamp + game.EVOLUTION_TIME());
        vm.expectEmit();
        emit CryptomonContract.EvolutionCompleted(1);
        vm.prank(player);
        game.completeEvolution(1);
    }

    function makeKit() internal pure returns (CryptomonContract.Ability[3] memory) {
        CryptomonContract.Ability[3] memory kit;
        kit[0] = CryptomonContract.Ability("hit1", 20, 3, 1, 1);
        kit[1] = CryptomonContract.Ability("hit2", 40, 3, 4, 1);
        kit[2] = CryptomonContract.Ability("hit3", 80, 3, 10, 1);
        return kit;
    }

    function makeSpecies(string memory aName) internal {
        game.addSpecies(aName, GameRules.Element.Fire, 100, 100, 2, 1, makeKit());
    }

    function spinInNewVersion(address player) internal {
        game.startNewVersion();
        vm.prank(player);
        game.claimCoins();
        vm.prank(player);
        game.spin();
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
        uint8[] memory r = new uint8[](1);
        r[0] = 1;
        vm.expectRevert("No such species");
        game.setReel(r);
    }

    function test_newSpeciesObtained() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        uint8[] memory r = new uint8[](1);
        r[0] = 1;
        game.setReel(r);
        spinInNewVersion(player);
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
        uint8[] memory r = new uint8[](2);
        r[0] = 1;
        r[1] = 1;
        game.setReel(r);
        spinInNewVersion(player);
        spinInNewVersion(player);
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
        makeSpecies("second");
        uint8[] memory r = new uint8[](5);
        r[0] = 1;
        r[1] = 1;
        r[2] = 2;
        r[3] = 1;
        r[4] = 1;
        game.setReel(r);
        spinInNewVersion(player);
        spinInNewVersion(player);
        uint256 id = game.ownedCryptomons(player, 1);
        CryptomonContract.Cryptomon memory mon = game.getCryptomon(id);
        assertEq(id, uint256(1));
        assertEq(mon.owner, player);
        assertEq(mon.speciesId, 1);
        assertEq(mon.exp, 50);
        assertEq(mon.evolutionStage, 1);
        assertFalse(mon.isDead);

        address player2 = address(0xBEBE);
        spinInNewVersion(player2);
        uint256 id2 = game.ownedCryptomons(player2, 2);
        CryptomonContract.Cryptomon memory mon2 = game.getCryptomon(id2);
        assertEq(id2, uint256(2));
        assertEq(mon2.owner, player2);
        assertEq(mon2.speciesId, 2);
        assertEq(mon2.exp, 0);
        assertEq(mon2.evolutionStage, 1);
        assertFalse(mon2.isDead);

        spinInNewVersion(player2);
        uint256 id3 = game.ownedCryptomons(player2, 1);
        CryptomonContract.Cryptomon memory mon3 = game.getCryptomon(id3);
        assertEq(id3, uint256(3));
        assertEq(mon3.owner, player2);
        assertEq(mon3.speciesId, 1);
        assertEq(mon3.exp, 0);
        assertEq(mon3.evolutionStage, 1);
        assertFalse(mon3.isDead);

        spinInNewVersion(player);
        mon = game.getCryptomon(id);
        assertEq(id, uint256(1));
        assertEq(mon.owner, player);
        assertEq(mon.speciesId, 1);
        assertEq(mon.exp, 100);
        assertEq(mon.evolutionStage, 1);
        assertFalse(mon.isDead);
    }

    function test_unauthorizedSetReel() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        makeSpecies("second");
        uint8[] memory r = new uint8[](5);
        r[0] = 1;
        r[1] = 1;
        r[2] = 2;
        r[3] = 1;
        r[4] = 1;
        vm.prank(player);
        vm.expectRevert("Not admin");
        game.setReel(r);
    }

    function test_emptyReel() public {
        uint8[] memory r = new uint8[](0);
        vm.expectRevert("Invalid reel");
        game.setReel(r);
    }

    function test_spinWithoutReel() public {
        address player = address(0xBEEF);
        vm.expectRevert("Invalid reel");
        vm.prank(player);
        game.spin();
    }

    function test_reelLoops() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        makeSpecies("second");
        uint8[] memory r = new uint8[](2);
        r[0] = 1;
        r[1] = 2;
        game.setReel(r);
        spinInNewVersion(player);
        spinInNewVersion(player);
        spinInNewVersion(player);

        uint256 id1 = game.ownedCryptomons(player, 1);
        CryptomonContract.Cryptomon memory mon1 = game.getCryptomon(id1);
        assertEq(id1, uint256(1));
        assertEq(mon1.owner, player);
        assertEq(mon1.speciesId, 1);
        assertEq(mon1.exp, 50);
        assertEq(mon1.evolutionStage, 1);
        assertFalse(mon1.isDead);

        uint256 id2 = game.ownedCryptomons(player, 2);
        CryptomonContract.Cryptomon memory mon2 = game.getCryptomon(id2);
        assertEq(id2, uint256(2));
        assertEq(mon2.owner, player);
        assertEq(mon2.speciesId, 2);
        assertEq(mon2.exp, 0);
        assertEq(mon2.evolutionStage, 1);
        assertFalse(mon2.isDead);
    }

    function test_newReelStartsOver() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        makeSpecies("second");
        uint8[] memory r = new uint8[](2);
        r[0] = 1;
        r[1] = 2;
        game.setReel(r);
        spinInNewVersion(player);
        game.setReel(r);
        spinInNewVersion(player);

        uint256 id1 = game.ownedCryptomons(player, 1);
        CryptomonContract.Cryptomon memory mon1 = game.getCryptomon(id1);
        assertEq(id1, uint256(1));
        assertEq(mon1.owner, player);
        assertEq(mon1.speciesId, 1);
        assertEq(mon1.exp, 50);
        assertEq(mon1.evolutionStage, 1);
        assertFalse(mon1.isDead);
    }

    function test_rewardForNewLevel() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        uint8[] memory r = new uint8[](1);
        r[0] = 1;
        game.setReel(r);
        spinInNewVersion(player);
        spinInNewVersion(player);
        spinInNewVersion(player);
        uint256 id1 = game.ownedCryptomons(player, 1);
        CryptomonContract.Cryptomon memory mon1 = game.getCryptomon(id1);
        assertEq(mon1.exp, 100);
        assertEq(game.getLevel(mon1.exp), 2);
        assertEq(game.getPlayer(player).coins, 1);
    }

    function test_claimingCoinsTwiceSameVersion() public {
        address player = address(0xBEEF);
        vm.prank(player);
        game.claimCoins();
        vm.prank(player);
        vm.expectRevert("Coins already claimed");
        game.claimCoins();
    }

    function test_notEnoughCoins() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        uint8[] memory r = new uint8[](1);
        r[0] = 1;
        game.setReel(r);
        vm.prank(player);
        vm.expectRevert("Not enough coins");
        game.spin();
    }

    function test_strangerCantStartNewVersion() public {
        address player = address(0xBEEF);
        vm.prank(player);
        vm.expectRevert("Not admin");
        game.startNewVersion();
    }

    function test_correctTeam() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        makeSpecies("second");
        makeSpecies("third");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.prank(player);
        game.giveCryptomon(2);
        vm.prank(player);
        game.giveCryptomon(3);
        uint256[3] memory team;
        CryptomonContract.Player memory p = game.getPlayer(player);
        team[0] = p.cryptomonIds[0];
        team[1] = p.cryptomonIds[1];
        team[2] = p.cryptomonIds[2];
        vm.prank(player);
        game.setActiveTeam(team);
        p = game.getPlayer(player);
        assertEq(p.activeTeam[0], uint256(1));
        assertEq(p.activeTeam[1], uint256(2));
        assertEq(p.activeTeam[2], uint256(3));
    }

    function test_sortAfterLvlUp() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        makeSpecies("second");
        makeSpecies("third");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.prank(player);
        game.giveCryptomon(2);
        vm.prank(player);
        game.giveCryptomon(3);
        uint256[3] memory team;
        CryptomonContract.Player memory p = game.getPlayer(player);
        team[0] = p.cryptomonIds[0];
        team[1] = p.cryptomonIds[1];
        team[2] = p.cryptomonIds[2];
        vm.prank(player);
        game.setActiveTeam(team);
        game.giveExp(1, 100);
        game.giveExp(2, 200);
        p = game.getPlayer(player);
        assertEq(p.activeTeam[0], uint256(3));
        assertEq(p.activeTeam[1], uint256(1));
        assertEq(p.activeTeam[2], uint256(2));
    }

    function test_firstLvlUpThenAdd() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        makeSpecies("second");
        makeSpecies("third");
        vm.prank(player);
        game.giveCryptomon(1);
        game.giveExp(1, 100);
        vm.prank(player);
        game.giveCryptomon(2);
        vm.prank(player);
        game.giveCryptomon(3);
        uint256[3] memory team;
        CryptomonContract.Player memory p = game.getPlayer(player);
        team[0] = p.cryptomonIds[0];
        team[1] = p.cryptomonIds[1];
        team[2] = p.cryptomonIds[2];
        vm.prank(player);
        game.setActiveTeam(team);
        game.giveExp(2, 200);
        p = game.getPlayer(player);
        assertEq(p.activeTeam[0], uint256(3));
        assertEq(p.activeTeam[1], uint256(1));
        assertEq(p.activeTeam[2], uint256(2));
    }

    function test_notYourMonster() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        makeSpecies("second");
        makeSpecies("third");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.prank(player);
        game.giveCryptomon(2);
        vm.prank(player);
        game.giveCryptomon(3);
        uint256[3] memory team;
        CryptomonContract.Player memory p = game.getPlayer(player);
        team[0] = p.cryptomonIds[0];
        team[1] = p.cryptomonIds[1];
        team[2] = p.cryptomonIds[2];
        vm.expectRevert("Not your Cryptomon");
        game.setActiveTeam(team);
    }

    function test_addingNonExistingCryptomon() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        makeSpecies("second");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.prank(player);
        game.giveCryptomon(2);
        uint256[3] memory team;
        CryptomonContract.Player memory p = game.getPlayer(player);
        team[0] = p.cryptomonIds[0];
        team[1] = p.cryptomonIds[1];
        team[2] = 3;
        vm.prank(player);
        vm.expectRevert("Not your Cryptomon");
        game.setActiveTeam(team);
    }

    function test_cryptomonsMustBeUnique() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        makeSpecies("second");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.prank(player);
        game.giveCryptomon(2);
        uint256[3] memory team;
        CryptomonContract.Player memory p = game.getPlayer(player);
        team[0] = p.cryptomonIds[0];
        team[1] = p.cryptomonIds[1];
        team[2] = p.cryptomonIds[0];
        vm.prank(player);
        vm.expectRevert("Cryptomons must be unique");
        game.setActiveTeam(team);
    }

    function test_strangerCantRewardExp() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.expectRevert("Not battle contract");
        vm.prank(player);
        game.rewardExp(1, 100);
    }

    function test_setBattleContract() public {
        address player = address(0xBEEF);
        address btl = address(0xBEBE);
        vm.prank(player);
        vm.expectRevert("Not admin");
        game.setBattleContract(btl);
    }

    function test_successfulBattleSet() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        game.giveCryptomon(1);
        address btl = address(0xBEBE);
        game.setBattleContract(btl);
        vm.prank(btl);
        game.rewardExp(1, 100);
    }

    function test_strangerCryptomonEvolution() public {
        address player = address(0xBEEF);
        address player2 = address(0xBEBE);
        makeSpecies("first");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.prank(player);
        game.giveExp(1, 200);
        vm.warp(block.timestamp + game.EVOLUTION_TIME());
        vm.prank(player2);
        vm.expectRevert("Not your cryptomon");
        game.completeEvolution(1);
    }

    function test_cryptomonNotEvolving() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.prank(player);
        game.giveExp(1, 100);
        vm.warp(block.timestamp + game.EVOLUTION_TIME());
        vm.prank(player);
        vm.expectRevert("Not evolving");
        game.completeEvolution(1);
    }

    function test_evolutionNotFinished() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.prank(player);
        game.giveExp(1, 200);
        vm.warp(block.timestamp);
        vm.prank(player);
        vm.expectRevert("Evolution not finished");
        game.completeEvolution(1);
    }

    function test_healthAndEnergyIncrease() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.prank(player);
        game.giveExp(1, 100);
        uint256 mon = game.getPlayer(player).cryptomonIds[0];
        assertEq(game.getMaxHealth(mon), 102);
        assertEq(game.getMaxEnergy(mon), 101);
    }

    function test_abilityStatsIncrease() public {
        address player = address(0xBEEF);
        makeSpecies("first");
        vm.prank(player);
        game.giveCryptomon(1);
        vm.prank(player);
        game.giveExp(1, 100);
        uint256 mon = game.getPlayer(player).cryptomonIds[0];
        assertEq(game.getAbilityDamage(mon, 0), 23);
        assertEq(game.getAbilityEnergyCost(mon, 0), 2);
    }
}

