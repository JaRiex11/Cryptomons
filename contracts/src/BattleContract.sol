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
        BattleStatus status;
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
            battles[nextBattleId] = Battle(
                waitingPlayer,
                pa,
                game.getPlayer(waitingPlayer).activeTeam,
                game.getPlayer(pa).activeTeam,
                BattleStatus.Active
            );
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
}
