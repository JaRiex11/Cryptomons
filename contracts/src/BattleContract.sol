// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;
import {CryptomonContract} from "./CryptomonContract.sol";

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

    mapping(uint256 => Battle) battles;
    mapping(address => uint256) public playersBattle;

    constructor(address CryptomonContractAddress) {
        game = CryptomonContract(CryptomonContractAddress);
    }

    event BattleCreated(uint256 indexed battleId, address indexed player1, address indexed player2);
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
    }
}
