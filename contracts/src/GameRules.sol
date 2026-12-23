// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

library GameRules {

    enum Element {
        None, Fire, Air, Earth, Water
    }

    function calculateDamage(uint256 baseDamage, Element attack, Element defense) internal pure returns (uint256) {
        if ((attack == Element.Fire && defense == Element.Air) || (attack == Element.Air && defense == Element.Earth) || (attack == Element.Earth && defense == Element.Water) || (attack == Element.Water && defense == Element.Fire)){
            return baseDamage * 12 / 10;
        }
        else if (attack == defense && attack != Element.None){
            return baseDamage * 8 / 10;
        }
        else{
            return baseDamage;
        }
        
    }
}