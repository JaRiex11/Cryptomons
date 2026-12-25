# GameRules.sol - файл с контрактами которые определяют правила игры

`function sumArray(uint256[3] memory array) internal pure returns(uint256)`
вспомогательная ф-я для определения суммы уровней команды из 3 монстров,прнимает массив уровней, возвращает сумму уровней команды

`function calculateDamage(uint256 baseDamage, Element attack, Element defense) internal pure returns (uint256)`
ф-я для определение наносимого урона с учетом элемента атаки и элемента атакуемого, принимает базовый урон и элементы атаки и защиты, возвращает урон в цифрах

`function isPlayerOneFirst(uint256[3] memory levels1, uint256[3] memory levels2) internal pure returns (bool)`
ф-я для определения ходит ли игрок №1 первым, принимает массивы уровней монстров обеих команд, возвращает булево

`function cryptomonBattleOrder(uint256[3] memory levels1, uint256[3] memory levels2) internal pure returns (uint256[6] memory)`
ф-я для определения порядка очереди ходов монстров на поле, принимает массивы уровней монстров обеих команд, возвращает массив с порядком ходов монстров (0-2 монстры первого игрока, 3-5 монстры второго игрока)


	

