// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;
import {GameRules} from "./GameRules.sol";

contract CryptomonContract {
    uint256 public constant EVOLUTION_TIME = 3 days;
    uint256 constant COINS_PER_VERSION = 2;
    uint256 constant SPIN_COST = 2;
    uint256 constant LVL_UP_REWARD = 1;
    uint256 constant EXP_PER_LEVEL = 100;
    uint256 constant DUPLICATE_EXP = 50;
    uint256 constant EVOLUTION_LVL = 3;

    struct Ability {
        string name;
        uint256 baseDamage;
        uint256 baseDamageStep;
        uint256 energyCost;
        uint256 energyCostStep;
    }

    struct Species {
        string name;
        GameRules.Element element;
        uint256 baseHealth;
        uint256 baseEnergy;
        uint256 baseHealthStep;
        uint256 baseEnergyStep;
        Ability[3] abilityKit;
    }

    struct Cryptomon {
        uint8 speciesId;
        address owner;
        uint256 exp;
        uint8 evolutionStage;
        uint256 evolutionEndsAt;
        bool isDead;
    }

    struct Player {
        uint256 coins;
        uint256 fruits;
        uint256 lastClaimedCoinsVersion;
        uint256[] cryptomonIds;
        uint256[3] activeTeam;
    }

    address public admin;
    address public battleContract;

    uint8 public nextSpeciesId;
    uint256 nextCryptomonId;
    uint256 public currentVersion = 1;
    uint8[] public reel;
    uint256 reelPosition;

    mapping(uint8 => Species) species;
    mapping(uint256 => Cryptomon) cryptomons;
    mapping(address => mapping(uint256 => uint256)) public ownedCryptomons;
    mapping(address => Player) public players;
    mapping(address => bool) public inBattle;

    constructor() {
        admin = msg.sender;
    }

    event SpeciesAdded(uint256 indexed speciesId, string name);
    event CryptomonCreated(uint256 indexed cryptomonId, address indexed owner);
    event CryptomonExperienceChanged(uint256 indexed cryptomonId, uint256 cryptomonExp);
    event EvolutionStarted(uint256 indexed cryptomonId, uint256 evolutionEndsAt);
    event EvolutionCompleted(uint256 indexed cryptomonId);
    event CryptomonDied(uint256 indexed cryptomonId);
    event CryptomonRevived(uint256 indexed cryptomonId);

    function setBattleContract(address newBattle) external {
        require(msg.sender == admin, "Not admin");
        battleContract = newBattle;
    }

    function markDead(uint256 cryptomonId) external {
        require(msg.sender == battleContract, "Not battle contract");
        Cryptomon storage mon = cryptomons[cryptomonId];
        mon.isDead = true;
        emit CryptomonDied(cryptomonId);
    }

    function rewardExp(uint256 cryptomonId, uint256 amount) external {
        require(msg.sender == battleContract, "Not battle contract");
        addExp(cryptomonId, amount);
    }

    function useHealingFruit(uint256 cryptomonId) external {
        Cryptomon storage mon = cryptomons[cryptomonId];
        require(msg.sender == mon.owner, "Not your Cryptomon");
        require(mon.isDead, "Cryptomon is still alive");
        require(players[mon.owner].fruits != 0, "No star-fruits");
        require(!inBattle[msg.sender], "Player in battle");
        players[mon.owner].fruits--;
        mon.isDead = false;
        emit CryptomonRevived(cryptomonId);
    }

    function addSpecies(
        string memory aName,
        GameRules.Element aElement,
        uint256 aBaseHealth,
        uint256 aBaseEnergy,
        uint256 aBaseHealthStep,
        uint256 aBaseEnergyStep,
        Ability[3] memory aAbilityKit
    ) external {
        require(msg.sender == admin, "Not admin");
        nextSpeciesId += 1;
        Species storage s = species[nextSpeciesId];
        s.name = aName;
        s.element = aElement;
        s.baseHealth = aBaseHealth;
        s.baseEnergy = aBaseEnergy;
        s.baseHealthStep = aBaseHealthStep;
        s.baseEnergyStep = aBaseEnergyStep;
        s.abilityKit[0] = aAbilityKit[0];
        s.abilityKit[1] = aAbilityKit[1];
        s.abilityKit[2] = aAbilityKit[2];

        emit SpeciesAdded(nextSpeciesId, aName);
    }

    function getSpecies(uint8 id) external view returns (Species memory) {
        return species[id];
    }

    function getCryptomon(uint256 id) external view returns (Cryptomon memory) {
        return cryptomons[id];
    }

    function getMaxHealth(uint256 cryptomonId) public view returns (uint256) {
        Cryptomon storage mon = cryptomons[cryptomonId];
        Species storage monSpecies = species[mon.speciesId];
        uint256 lvl = getLevel(mon.exp);
        return monSpecies.baseHealth + monSpecies.baseHealthStep * (lvl - 1);
    }

    function getMaxEnergy(uint256 cryptomonId) public view returns (uint256) {
        Cryptomon storage mon = cryptomons[cryptomonId];
        Species storage monSpecies = species[mon.speciesId];
        uint256 lvl = getLevel(mon.exp);
        return monSpecies.baseEnergy + monSpecies.baseEnergyStep * (lvl - 1);
    }

    function getAbilityDamage(uint256 cryptomonId, uint256 number) public view returns (uint256) {
        require(number < 3, "Invalid ability number");
        Cryptomon storage mon = cryptomons[cryptomonId];
        Species storage monSpecies = species[mon.speciesId];
        uint256 lvl = getLevel(mon.exp);
        Ability storage ability = monSpecies.abilityKit[number];
        return ability.baseDamage + ability.baseDamageStep * (lvl - 1);
    }

    function getAbilityEnergyCost(uint256 cryptomonId, uint256 number) public view returns (uint256) {
        require(number < 3, "Invalid ability number");
        Cryptomon storage mon = cryptomons[cryptomonId];
        Species storage monSpecies = species[mon.speciesId];
        uint256 lvl = getLevel(mon.exp);
        Ability storage ability = monSpecies.abilityKit[number];
        return ability.energyCost + ability.energyCostStep * (lvl - 1);
    }

    function setInBattle(address player, bool value) external {
        require(msg.sender == battleContract, "Not battle contract");
        inBattle[player] = value;
    }

    function pullCryptomon(uint8 speciesId) internal {
        require(speciesId != 0 && speciesId <= nextSpeciesId, "No such species");
        uint256 id = ownedCryptomons[msg.sender][speciesId];
        if (id == 0) {
            nextCryptomonId++;
            cryptomons[nextCryptomonId] = Cryptomon(speciesId, msg.sender, 0, 1, 0, false);
            ownedCryptomons[msg.sender][speciesId] = nextCryptomonId;
            Player storage player = players[msg.sender];
            player.cryptomonIds.push(nextCryptomonId);
            emit CryptomonCreated(nextCryptomonId, msg.sender);
        } else {
            addExp(id, DUPLICATE_EXP);
        }
    }

    function setReel(uint8[] memory newReel) external {
        require(msg.sender == admin, "Not admin");
        require(newReel.length > 0, "Invalid reel");
        for (uint256 i; i < newReel.length; i++) {
            require(newReel[i] != 0 && newReel[i] <= nextSpeciesId, "No such species");
        }
        reel = newReel;
        reelPosition = 0;
    }

    function spin() external {
        require(!inBattle[msg.sender], "Player in battle");
        require(reel.length > 0, "Invalid reel");

        Player storage player = players[msg.sender];
        require(player.coins >= SPIN_COST, "Not enough coins");
        player.coins -= SPIN_COST;

        pullCryptomon(reel[reelPosition]);
        reelPosition = (reelPosition + 1) % reel.length;
    }

    function startNewVersion() external {
        require(msg.sender == admin, "Not admin");
        currentVersion++;
    }

    function claimCoins() external {
        Player storage player = players[msg.sender];
        require(player.lastClaimedCoinsVersion < currentVersion, "Coins already claimed");
        if (player.lastClaimedCoinsVersion == 0) {
            player.coins += COINS_PER_VERSION * 3;
        } else {
            player.coins += COINS_PER_VERSION;
        }
        player.fruits += COINS_PER_VERSION - 1;
        player.lastClaimedCoinsVersion = currentVersion;
    }

    function getLevel(uint256 exp) public pure returns (uint256) {
        return exp / EXP_PER_LEVEL + 1;
    }

    function getPlayer(address playerAddress) external view returns (Player memory) {
        return players[playerAddress];
    }

    function sortTeam(address playerAddress) internal {
        Player storage player = players[playerAddress];
        uint256[3] memory team = player.activeTeam;
        uint256 lvl1 = getLevel(cryptomons[team[0]].exp);
        uint256 lvl2 = getLevel(cryptomons[team[1]].exp);
        uint256 lvl3 = getLevel(cryptomons[team[2]].exp);
        if (lvl1 > lvl2) {
            (lvl1, lvl2) = (lvl2, lvl1);
            (team[0], team[1]) = (team[1], team[0]);
        }
        if (lvl2 > lvl3) {
            (lvl2, lvl3) = (lvl3, lvl2);
            (team[1], team[2]) = (team[2], team[1]);
        }
        if (lvl1 > lvl2) {
            (lvl1, lvl2) = (lvl2, lvl1);
            (team[0], team[1]) = (team[1], team[0]);
        }
        player.activeTeam = team;
    }

    function addExp(uint256 cryptomonId, uint256 additionalExp) internal {
        Cryptomon storage mon = cryptomons[cryptomonId];
        uint256 prevLvl = getLevel(mon.exp);
        mon.exp += additionalExp;
        uint256 newLvl = getLevel(mon.exp);
        if (newLvl > prevLvl) {
            players[mon.owner].coins += LVL_UP_REWARD * (newLvl - prevLvl);
            players[mon.owner].fruits += LVL_UP_REWARD * (newLvl - prevLvl);
            if (
                cryptomonId == players[mon.owner].activeTeam[0] || cryptomonId == players[mon.owner].activeTeam[1]
                    || cryptomonId == players[mon.owner].activeTeam[2]
            ) {
                sortTeam(mon.owner);
            }
            if (mon.evolutionStage == 1 && newLvl >= EVOLUTION_LVL && mon.evolutionEndsAt == 0) {
                mon.evolutionEndsAt = block.timestamp + EVOLUTION_TIME;
                emit EvolutionStarted(cryptomonId, mon.evolutionEndsAt);
            }
        }
        emit CryptomonExperienceChanged(cryptomonId, mon.exp);
    }

    function setActiveTeam(uint256[3] memory newTeam) external {
        Player storage player = players[msg.sender];
        for (uint256 i; i < 3; i++) {
            require(cryptomons[newTeam[i]].owner == msg.sender, "Not your Cryptomon");
        }
        require(
            newTeam[0] != newTeam[1] && newTeam[0] != newTeam[2] && newTeam[1] != newTeam[2],
            "Cryptomons must be unique"
        );
        require(!inBattle[msg.sender], "Player in battle");

        player.activeTeam = newTeam;
        sortTeam(msg.sender);
    }

    function completeEvolution(uint256 cryptomonId) external {
        require(msg.sender == cryptomons[cryptomonId].owner, "Not your cryptomon");
        require(cryptomons[cryptomonId].evolutionEndsAt != 0, "Not evolving");
        require(block.timestamp >= cryptomons[cryptomonId].evolutionEndsAt, "Evolution not finished");
        require(!inBattle[msg.sender], "Player in battle");
        cryptomons[cryptomonId].evolutionStage = 2;
        cryptomons[cryptomonId].evolutionEndsAt = 0;
        emit EvolutionCompleted(cryptomonId);
    }
}
