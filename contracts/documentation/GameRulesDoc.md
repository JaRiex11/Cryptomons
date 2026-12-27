# GameRules.sol - файл с контрактами которые определяют правила игры

`function sumArray(uint256[3] memory array) internal pure returns(uint256)`
вспомогательная ф-я для определения суммы уровней команды из 3 монстров,прнимает массив уровней, возвращает сумму уровней команды

`function calculateDamage(uint256 baseDamage, Element attack, Element defense) internal pure returns (uint256)`
ф-я для определение наносимого урона с учетом элемента атаки и элемента атакуемого, принимает базовый урон и элементы атаки и защиты, возвращает урон в цифрах

`function isPlayerOneFirst(uint256[3] memory levels1, uint256[3] memory levels2) internal pure returns (bool)`
ф-я для определения ходит ли игрок №1 первым, принимает массивы уровней монстров обеих команд, возвращает булево

`function cryptomonBattleOrder(uint256[3] memory levels1, uint256[3] memory levels2) internal pure returns (uint256[6] memory)`
ф-я для определения порядка очереди ходов монстров на поле, принимает массивы уровней монстров обеих команд, возвращает массив с порядком ходов монстров (0-2 монстры первого игрока, 3-5 монстры второго игрока)

---
## тесты:
function test_FireVsEarth() public pure
`урон огня против земли не меняется`

function test_FireVsAir() public pure
`урон огня против воздуха увеличен`

function test_FireVsFire() public pure
`урон огня против огня уменьшен`

function test_NoneVsFire() public pure
`урон атакой без стихии по огню не меняется`

function test_WaterVsFire() public pure
`урон воды против огня увеличен`

function test_firstLevelSmaller() public pure
`игрок1 считается первым если его суммарный уровень меньше`

function test_secondLevelSmaller() public pure 
`игрок2 считается первым если его суммарный уровень меньше`

function test_firstMemberSmaller() public pure 
`(при равенстве суммарного уровня)игрок1 считается первым уровень если его первого Криптомона меньше`

function test_firstMemberEqual() public pure 
`при полном совпадении всех уровней игрок1 считается первым`

function test_secondMemberSmaller() public pure 
`(при равенстве суммарного уровня)игрок2 считается первым если уровень его первого Криптомона меньше`

function test_commonCase() public pure 
`общий случай. определение порядка ходов Криптомонов`

function test_allEqual() public pure 
`частный случай. при полном совпадении всех уровней Криптомонов, игроки ходят поочередно`

function test_onesAndTwos() public pure 
`если уровни игрока1 = (1, 1, 1), игрока2 = (2, 2, 2), сначала ходят все Криптомоны игрока1, затем все криптомоны игрока2`
