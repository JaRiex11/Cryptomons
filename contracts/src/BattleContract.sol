// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;
import {CryptomonContract} from "./CryptomonContract.sol";
import {GameRules} from "./GameRules.sol";

contract BattleContract {
    enum BattleStatus {
        None,
        Active,
        Finished
    }

    struct Battle {
        address player1;
        address player2;
        uint256[3] team1;
        uint256[3] team2;
        uint256[3] health1;
        uint256[3] health2;
        uint256[3] energy1;
        uint256[3] energy2;
        uint256 round;
        Action[3] actions1;
        Action[3] actions2;
        bool submitted1;
        bool submitted2;
        BattleStatus status;
    }

    struct Action {
        uint256 ability;
        uint256 target;
    }

    address public waitingPlayer;

    CryptomonContract public game;
    uint256 nextBattleId;

    uint256 constant WIN_DEAD_BATTLE_REWARD = 15;
    uint256 constant WIN_ALIVE_BATTLE_REWARD = 25;
    uint256 constant LOS_DEAD_BATTLE_REWARD = 10;

    mapping(uint256 => Battle) battles;
    mapping(address => uint256) public playersBattle;

    constructor(address CryptomonContractAddress) {
        game = CryptomonContract(CryptomonContractAddress);
    }

    event BattleCreated(uint256 indexed battleId, address indexed player1, address indexed player2);
    event BattleFinished(uint256 indexed battleId, address indexed winner, address indexed looser);
    event ActionsSubmitted(uint256 indexed battleId, address indexed player);

    function getBattle(uint256 battleId) external view returns (Battle memory) {
        return battles[battleId];
    }

    function isTeamReady(address pa) internal view returns (bool) {
        CryptomonContract.Player memory p = game.getPlayer(pa);
        for (uint256 i; i < 3; i++) {
            CryptomonContract.Cryptomon memory mon = game.getCryptomon(p.activeTeam[i]);
            if (mon.isDead) {
                return false;
            }
            if (mon.evolutionEndsAt != 0) {
                return false;
            }
        }
        return true;
    }

    function joinQueue() external {
        address pa = msg.sender;
        require(game.getPlayer(pa).activeTeam[0] != 0, "No active team");
        require(isTeamReady(pa), "Team not ready");
        require(playersBattle[pa] == 0, "Player in battle");
        require(waitingPlayer != pa, "Player already in queue");
        if (waitingPlayer == address(0) || !isTeamReady(waitingPlayer)) {
            waitingPlayer = pa;
        } else {
            nextBattleId++;
            Battle storage b = battles[nextBattleId];
            b.player1 = waitingPlayer;
            b.player2 = pa;
            b.team1 = game.getPlayer(waitingPlayer).activeTeam;
            b.team2 = game.getPlayer(pa).activeTeam;
            for (uint256 i = 0; i < 3; i++) {
                b.health1[i] = game.getMaxHealth(b.team1[i]);
                b.health2[i] = game.getMaxHealth(b.team2[i]);
                b.energy1[i] = game.getMaxEnergy(b.team1[i]);
                b.energy2[i] = game.getMaxEnergy(b.team2[i]);
            }
            b.round = 1;
            b.status = BattleStatus.Active;
            playersBattle[waitingPlayer] = nextBattleId;
            playersBattle[pa] = nextBattleId;
            emit BattleCreated(nextBattleId, waitingPlayer, pa);
            game.setInBattle(waitingPlayer, true);
            game.setInBattle(pa, true);
            waitingPlayer = address(0);
        }
    }

    function leaveQueue() external {
        address pa = msg.sender;
        require(pa == waitingPlayer, "Player is not in queue");
        waitingPlayer = address(0);
    }

    function areActionsCorrect(
        uint256[3] memory team,
        uint256[3] memory energy,
        uint256[3] memory health,
        uint256[3] memory eHealth,
        Action[3] memory actions
    ) internal view {
        for (uint256 i = 0; i < 3; i++) {
            if (health[i] == 0) {
                continue;
            }
            require(actions[i].ability < 3, "Invalid ability");
            require(actions[i].target < 3, "Invalid target");
            require(eHealth[actions[i].target] > 0, "Enemy is already dead");
            if (actions[i].ability == 2) {
                require(game.getCryptomon(team[i]).evolutionStage == 2, "Ult not available on evolution stage 1");
            }
            require(energy[i] >= game.getAbilityEnergyCost(team[i], actions[i].ability), "Not enough energy");
        }
    }

    function submitActions(Action[3] memory actions) external {
        address pa = msg.sender;
        require(playersBattle[pa] != 0, "Player is not in battle");
        uint256 ba = playersBattle[pa];
        Battle storage btl = battles[ba];
        bool playerIsFirst = false;
        if (btl.player1 == pa) {
            playerIsFirst = true;
        }
        if (playerIsFirst) {
            require(!btl.submitted1, "Action already submitted");
            areActionsCorrect(btl.team1, btl.energy1, btl.health1, btl.health2, actions);
            for (uint256 i = 0; i < 3; i++) {
                btl.actions1[i] = actions[i];
            }
            btl.submitted1 = true;
        } else {
            require(!btl.submitted2, "Action already submitted");
            areActionsCorrect(btl.team2, btl.energy2, btl.health2, btl.health1, actions);
            for (uint256 i = 0; i < 3; i++) {
                btl.actions2[i] = actions[i];
            }
            btl.submitted2 = true;
        }
        emit ActionsSubmitted(ba, pa);
        if (btl.submitted1 && btl.submitted2) {
            resolveRound(btl, ba);
        }
    }

    function getDamage(uint256 attackerId, uint256 targetId, uint256 ability) internal view returns (uint256) {
        uint256 damageWithLvl = game.getAbilityDamage(attackerId, ability);
        CryptomonContract.Cryptomon memory m = game.getCryptomon(attackerId);
        CryptomonContract.Species memory s = game.getSpecies(m.speciesId);
        CryptomonContract.Cryptomon memory m2 = game.getCryptomon(targetId);
        CryptomonContract.Species memory s2 = game.getSpecies(m2.speciesId);
        GameRules.Element e = GameRules.Element.None;
        if (ability != 0) {
            e = s.element;
        }
        GameRules.Element e2 = s2.element;
        return GameRules.calculateDamage(damageWithLvl, e, e2);
    }

    function executeAction(Battle storage b, uint256 actor) internal {
        uint256[3] storage enemyHealth;
        uint256[3] storage myEnergy;
        uint256[3] storage myHealth;
        uint256 pos;
        Action memory action;
        uint256[3] storage enemyTeam;
        uint256[3] storage myTeam;
        if (actor < 3) {
            pos = actor;
            action = b.actions1[pos];
            enemyHealth = b.health2;
            myEnergy = b.energy1;
            myHealth = b.health1;
            myTeam = b.team1;
            enemyTeam = b.team2;
        } else {
            pos = actor - 3;
            action = b.actions2[pos];
            enemyHealth = b.health1;
            myEnergy = b.energy2;
            myHealth = b.health2;
            myTeam = b.team2;
            enemyTeam = b.team1;
        }
        if (myHealth[pos] == 0 || enemyHealth[action.target] == 0) return;
        if (myEnergy[pos] < game.getAbilityEnergyCost(myTeam[pos], action.ability)) return;
        myEnergy[pos] -= game.getAbilityEnergyCost(myTeam[pos], action.ability);
        uint256 dmg = getDamage(myTeam[pos], enemyTeam[action.target], action.ability);
        if (dmg >= enemyHealth[action.target]) {
            enemyHealth[action.target] = 0;
        } else {
            enemyHealth[action.target] -= dmg;
        }
    }

    function resolveRound(Battle storage b, uint256 battleId) internal {
        uint256[3] memory levels1;
        uint256[3] memory levels2;
        for (uint256 i = 0; i < 3; i++) {
            levels1[i] = game.getLevel(game.getCryptomon(b.team1[i]).exp);
            levels2[i] = game.getLevel(game.getCryptomon(b.team2[i]).exp);
        }
        uint256[6] memory order = GameRules.cryptomonBattleOrder(levels1, levels2);
        for (uint256 i = 0; i < 6; i++) {
            executeAction(b, order[i]);
        }
        for (uint256 i = 0; i < 3; i++) {
            if (b.health1[i] > 0) {
                uint256 ae = game.getMaxEnergy(b.team1[i]) * 10 / 100;
                if (b.energy1[i] + ae > game.getMaxEnergy(b.team1[i])) {
                    b.energy1[i] = game.getMaxEnergy(b.team1[i]);
                } else {
                    b.energy1[i] += ae;
                }
            }
            if (b.health2[i] > 0) {
                uint256 ae = game.getMaxEnergy(b.team2[i]) * 10 / 100;
                if (b.energy2[i] + ae > game.getMaxEnergy(b.team2[i])) {
                    b.energy2[i] = game.getMaxEnergy(b.team2[i]);
                } else {
                    b.energy2[i] += ae;
                }
            }
        }
        uint256 hs1;
        uint256 hs2;
        for (uint256 i = 0; i < 3; i++) {
            hs1 += b.health1[i];
            hs2 += b.health2[i];
        }
        if (hs1 == 0) {
            finishBattle(b, battleId, false);
            return;
        }
        if (hs2 == 0) {
            finishBattle(b, battleId, true);
            return;
        }

        b.submitted1 = false;
        b.submitted2 = false;
        b.round++;
    }

    function finishBattle(Battle storage b, uint256 battleId, bool player1Won) internal {
        b.status = BattleStatus.Finished;
        address winner;
        address looser;
        game.setInBattle(b.player1, false);
        game.setInBattle(b.player2, false);
        playersBattle[b.player1] = 0;
        playersBattle[b.player2] = 0;
        for (uint256 i = 0; i < 3; i++) {
            if (b.health1[i] == 0) {
                game.markDead(b.team1[i]);
            }
            if (b.health2[i] == 0) {
                game.markDead(b.team2[i]);
            }
        }
        if (player1Won) {
            for (uint256 i = 0; i < 3; i++) {
                if (b.health1[i] == 0) {
                    game.rewardExp(b.team1[i], WIN_DEAD_BATTLE_REWARD);
                } else {
                    game.rewardExp(b.team1[i], WIN_ALIVE_BATTLE_REWARD);
                }
                game.rewardExp(b.team2[i], LOS_DEAD_BATTLE_REWARD);
            }
            winner = b.player1;
            looser = b.player2;
        } else {
            for (uint256 i = 0; i < 3; i++) {
                if (b.health2[i] == 0) {
                    game.rewardExp(b.team2[i], WIN_DEAD_BATTLE_REWARD);
                } else {
                    game.rewardExp(b.team2[i], WIN_ALIVE_BATTLE_REWARD);
                }
                game.rewardExp(b.team1[i], LOS_DEAD_BATTLE_REWARD);
            }
            winner = b.player2;
            looser = b.player1;
        }

        emit BattleFinished(battleId, winner, looser);
    }
}
