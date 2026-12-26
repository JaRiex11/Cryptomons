// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ViemDemo {
    uint256 public number;

    event NumberChanged(uint256 newNumber);

    // Изменяет сохранённое число
    function setNumber(uint256 newNumber) external {
        number = newNumber;
        emit NumberChanged(newNumber);
    }

    // Увеличивает число на единицу
    function increment() external {
        number += 1;
        emit NumberChanged(number);
    }
}
