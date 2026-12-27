// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test} from "forge-std/Test.sol";
import {GameRules} from "../src/GameRules.sol";
import {CryptomonContract} from "../src/CryptomonContract.sol";
import {CryptomonHarness} from "./CryptomonContract.t.sol";
import {BattleContract} from "../src/BattleContract.sol";

contract BattleContractTest is Test {
    BattleContract battle;
    CryptomonHarness game;
    address constant ALICE = address(0xA11CE);
    address constant BOB = address(0xB0B);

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

    function startBattle() internal {
        prepareTwoPlayers();
        join(ALICE);
        join(BOB);
    }

    function makeActions(uint256 ability, uint256 target) internal pure returns (BattleContract.Action[3] memory) {
        BattleContract.Action[3] memory actions;
        for (uint256 i = 0; i < 3; i++) {
            actions[i] = BattleContract.Action(ability, target);
        }
        return actions;
    }

    function setUp() public {
        game = new CryptomonHarness();
        battle = new BattleContract(address(game));
        game.setBattleContract(address(battle));
        makeSpecies("first");
        makeSpecies("second");
        makeSpecies("third");
    }

    function prepareTeam(address player) internal {
        vm.prank(player);
        game.giveCryptomon(1);
        vm.prank(player);
        game.giveCryptomon(2);
        vm.prank(player);
        game.giveCryptomon(3);
        uint256[] memory mons = game.getPlayer(player).cryptomonIds;
        uint256[3] memory team;
        team[0] = mons[0];
        team[1] = mons[1];
        team[2] = mons[2];
        vm.prank(player);
        game.setActiveTeam(team);
    }

    function prepareTwoPlayers() internal {
        prepareTeam(ALICE);
        prepareTeam(BOB);
    }

    function join(address player) internal {
        vm.prank(player);
        battle.joinQueue();
    }

    function test_eventBattleCreated() public {
        prepareTwoPlayers();
        join(ALICE);
        vm.expectEmit();
        emit BattleContract.BattleCreated(1, ALICE, BOB);
        join(BOB);
    }

    function test_playerQueued() public {
        address player = address(0xBEEF);
        prepareTeam(player);
        join(player);
        assertEq(battle.waitingPlayer(), player);
    }

    function test_twoPlayersQueued() public {
        prepareTwoPlayers();
        join(ALICE);
        assertEq(battle.waitingPlayer(), ALICE);
        join(BOB);
        assertEq(battle.getBattle(1).player1, ALICE);
        assertEq(battle.getBattle(1).player2, BOB);
        assertEq(uint256(battle.getBattle(1).status), uint256(BattleContract.BattleStatus.Active));
        assertEq(battle.waitingPlayer(), address(0));
    }

    function test_playerQueuedTwice() public {
        address player = address(0xBEEF);
        prepareTeam(player);
        join(player);
        vm.expectRevert("Player already in queue");
        join(player);
    }

    function test_playerQueuedInBattle() public {
        prepareTwoPlayers();
        join(ALICE);
        assertEq(battle.waitingPlayer(), ALICE);
        join(BOB);
        vm.expectRevert("Player in battle");
        join(ALICE);
    }

    function test_playerQueuedWithoutTeam() public {
        address player = address(0xBEEF);
        vm.expectRevert("No active team");
        join(player);
    }

    function test_playerQueuedWhileCryptomonEvolving() public {
        address player = address(0xBEEF);
        prepareTeam(player);
        game.giveExp(game.getPlayer(player).activeTeam[0], 200);
        vm.expectRevert("Team not ready");
        join(player);
    }

    function test_playerQueuedWhenCryptomonIsDead() public {
        address player = address(0xBEEF);
        prepareTeam(player);
        uint256 monId = game.getPlayer(player).activeTeam[0];
        vm.prank(address(battle));
        game.markDead(monId);
        vm.expectRevert("Team not ready");
        join(player);
    }

    function test_playerQuitQueue() public {
        address player = address(0xBEEF);
        prepareTeam(player);
        join(player);
        vm.prank(player);
        battle.leaveQueue();
        assertEq(battle.waitingPlayer(), address(0));
    }

    function test_successfulBattleStart() public {
        startBattle();
        vm.prank(ALICE);
        battle.submitActions(makeActions(0, 0));
        BattleContract.Battle memory btl = battle.getBattle(1);
        assertTrue(btl.submitted1);
        assertFalse(btl.submitted2);
    }

    function test_actionSubmittedTwice() public {
        startBattle();
        vm.prank(ALICE);
        battle.submitActions(makeActions(0, 0));
        vm.prank(ALICE);
        vm.expectRevert("Action already submitted");
        battle.submitActions(makeActions(0, 0));
    }

    function test_invalidTarget() public {
        startBattle();
        vm.prank(ALICE);
        vm.expectRevert("Invalid target");
        battle.submitActions(makeActions(0, 3));
    }

    function test_invalidAbility() public {
        startBattle();
        vm.prank(ALICE);
        vm.expectRevert("Invalid ability");
        battle.submitActions(makeActions(3, 0));
    }

    function test_ultNoNo() public {
        startBattle();
        vm.prank(ALICE);
        vm.expectRevert("Ult not available on evolution stage 1");
        battle.submitActions(makeActions(2, 0));
    }
}
