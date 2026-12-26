// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;
import {GameRules} from "./GameRules.sol";

contract CryptomonContract {
    uint256 constant EVOLUTION_TIME = 3 days;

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

    uint8 public nextSpeciesId;
    mapping(uint8 => Species) species;

    address public admin;

    constructor() {
        admin = msg.sender;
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
    }

    function getSpecies(uint8 id) external view returns (Species memory) {
        return species[id];
    }

    function getCryptomon(uint256 id) external view returns (Cryptomon memory) {
        return cryptomons[id];
    }

    mapping(uint256 => Cryptomon) cryptomons;
    uint256 nextCryptomonId;
    mapping(address => mapping(uint256 => uint256)) public ownedCryptomons;
    uint256 constant DUPLICATE_EXP = 50;

    function pullCryptomon(uint8 speciesId) internal {
        require(speciesId != 0 && speciesId <= nextSpeciesId, "No such species");
        uint256 id = ownedCryptomons[msg.sender][speciesId];

        if (id == 0) {
            nextCryptomonId++;
            cryptomons[nextCryptomonId] = Cryptomon(speciesId, msg.sender, 0, 1, 0, false);
            ownedCryptomons[msg.sender][speciesId] = nextCryptomonId;
        } else {
            cryptomons[id].exp += DUPLICATE_EXP;
        }
    }


    uint8[] public reel;
    uint256 reelPosition;
    function setReel(uint8[] memory newReel) external {
        require(msg.sender == admin, "Not admin");
        require(newReel.length > 0, "Invalid reel");
        for(uint256 i; i < newReel.length; i++){
           require(newReel[i] != 0 && newReel[i] <= nextSpeciesId, "No such species");
        }
        reel = newReel;
        reelPosition = 0;
    }

    function spin() external {
        require(reel.length > 0, "Invalid reel");
        pullCryptomon(reel[reelPosition]);
        reelPosition = (reelPosition + 1) % reel.length;
        
    }
}
