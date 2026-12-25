# GameRules.sol - файл с контрактами которые определяют правила игры

`function sumArray(uint256[3] memory array) internal pure returns(uint256)`
вспомогательная ф-я для определения суммы уровней команды из 3 монстров,прнимает массив уровней, возвращает сумму уровней команды

`function calculateDamage(uint256 baseDamage, Element attack, Element defense) internal pure returns (uint256)`
ф-я для определение наносимого урона с учетом элемента атаки и элемента атакуемого, принимает базовый урон и элементы атаки и защиты, возвращает урон в цифрах

`function isPlayerOneFirst(uint256[3] memory levels1, uint256[3] memory levels2) internal pure returns (bool)`
ф-я для определения ходит ли игрок №1 первым, принимает массивы уровней монстров обеих команд, возвращает булево

`function cryptomonBattleOrder(uint256[3] memory levels1, uint256[3] memory levels2) internal pure returns (uint256[6] memory)`
ф-я для определения порядка очереди ходов монстров на поле, принимает массивы уровней монстров обеих команд, возвращает массив с порядком ходов монстров (0-2 монстры первого игрока, 3-5 монстры второго игрока)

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

---

# CryptomonContract.sol - файл со структурами относящимися к Криптомонам которыми владеет игрок

структуры и их поля:

- Ability `способность`
    - tring name;               `название способности`
    - uint256 baseDamage;       `базовый урон`
    - uint256 baseDamageStep;   `увеличение базового урона за уровень`
    - uint256 energyCost;       `энергетическая стоимость`
    - uint256 energyCostStep;   `увеличение энергетической стоимости за уровень`
- Species `вид Криптомона`
    - string name; `название вида`
    - GameRules.Element element; `элемент`
    - uint256 baseHealth; `базовое здоровье`
    - uint256 baseEnergy; `базовый запас энергии`
    - uint256 baseHealthStep; `увеличение бозового здоровья за уровень`
    - uint256 baseEnergyStep; `увеличение базового запаса энергии за уровень`
    - Ability[3] abilityKit; `списко трех способностей данного вида`
- Cryptomon `Криптомон`
    - uint8 speciesId; `идентификатор Криптомона`
    - address owner; `адрес владельца`
    - uint256 exp; `накопленный опыт`
    - uint8 evolutionStage; `стадия эволюции`
    - uint256 evolutionEndsAt; `дата окончания процесса эволюции`
    - bool isDead; `мертв?`

---
uint8 public nextSpeciesId`отслеживание идентификатора следующего вида Криптомона`

uint256 nextCryptomonId `отслеживание идентификатора следующего Криптомона`

mapping (uint8 => Species) species
`каталог видов Криптомонов`

mapping (uint256 => Cryptomon) cryptomons
`каталог Криптомонов`

---	
function addSpecies(string memory aName, GameRules.Element aElement, uint256 aBaseHealth, uint256 aBaseEnergy, uint256 aBaseHealthStep, uint256 aBaseEnergyStep, Ability[3] memory aAbilityKit) external
`ф-я добавления нового вида Криптомонов в каталог, может быть вызвана извне - проверка на админа, принимает значения полей структуры Species`

function getSpecies(uint8 id) external view returns(Species memory)
`ф-я получения вида Криптомона из каталога, принимает идентификатор, возвращает Криптомона с этим идентификатором из каталога. ! функция может быть использована только для просмотра данных`

## тесты
function makeKit() internal pure returns(CryptomonContract.Ability[3] memory)
`вспомогательная ф-я. создает набор из 3 способностей`

function test_adminCompare() public
`этот контракт вызван админом`

function test_adminCanAddSpecies() public
`админ может добавить новый вид Криптомона`

function test_strangerCantAddSpecies() public
`не админ не может добавить новый вид Криптомона`

function test_getSpecies() public
`корректное получение всех полей Криптомона из каталога`

