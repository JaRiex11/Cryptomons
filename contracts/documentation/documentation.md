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

# CryptomonContract.sol - файл со структурами и функциями относящимися к Криптомонам владеет игрок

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
- Player `Игрок`
    - uint256 coins; `количество монеток для КриптоПона`
    - uint256 lastClaimedCoinsVersion; `последняя версия в которой игрок забирал бесплатные монетки`
    - uint256[] cryptomonIds; `идентификаторы Криптомонов игрока`
    - uint256[3] activeTeam; `Криптомоны активной команды игрока`

---
event SpeciesAdded(uint256 indexed speciesId, string name);
`событие добавления вида, передает идентификатор вида и название`

event CryptomonCreated(uint256 indexed cryptomonId, address indexed owner);
`событие появления нового Криптомона, передает идентификатор Криптомона и адрес владельца`

event CryptomonExperienceChanged(uint256 indexed cryptomonId, uint256 cryptomonExp);
`событие изменения опыта Криптомона, передает идентификатор Криптомона и его опыт`

event EvolutionStarted(uint256 indexed cryptomonId, uint256 evolutionEndsAt);
`событие начала эволюции Криптомона, передает идентификатор Криптомона и время окончания эволюции`

event EvolutionCompleted(uint256 indexed cryptomonId);
`событие окончания эволюции Криптомона, передает идентификатор Криптомона`
---
address public admin;
`адрес админа`

address public battleContract;
`адрес на контракт боя`

uint8 public nextSpeciesId`отслеживание идентификатора следующего вида Криптомона`

uint256 nextCryptomonId `отслеживание идентификатора следующего Криптомона`

mapping (uint8 => Species) species
`каталог видов Криптомонов, номер вида => вид`

mapping (uint256 => Cryptomon) cryptomons
`каталог Криптомонов, номер Криптомона => Криптомон`

mapping(address => mapping(uint256 => uint256)) public ownedCryptomons;
`каталог номеров Криптомонов игрока, адрес игрока => номер вида => номер Криптомона`

mapping(address => Player) public players;
`каталог игроков, адрес игрока => структура(данные игрока)`

uint8[] public reel;
`лента видов Криптомонов в автомате`

uint256 reelPosition;
`позиция следующего Криптомона`

uint256 public currentVersion;
`нынешняя версия`
---
uint256 public constant EVOLUTION_TIME = 3 days;
`константа времени эволюции в реальных днях`

uint256 constant DUPLICATE_EXP = 50;
`сколько опыта получает монстр игрока, если игрок вытянул монстра этого типа повторно`

uint256 constant COINS_PER_VERSION = 2;
`константа количества монеток получаемых бесплатно каждую версию`

uint256 constant SPIN_COST = 2;
`константа стоимости проктурки автомата`

uint256 constant LVL_UP_REWARD = 1;
`константа награды за подтяние уровня Криптомона в монетках`

uint256 constant EXP_PER_LEVEL = 100;
`константа необходимого для поднятия уровня опыта`

uint256 constant EVOLUTION_LVL = 3;
`константа уровня на котором происходит эволюция`

---	
function addSpecies(string memory aName, GameRules.Element aElement, uint256 aBaseHealth, uint256 aBaseEnergy, uint256 aBaseHealthStep, uint256 aBaseEnergyStep, Ability[3] memory aAbilityKit) external
`ф-я добавления нового вида Криптомонов в каталог, может быть вызвана извне - проверка на админа, принимает значения полей структуры Species`

function getSpecies(uint8 id) external view returns(Species memory)
`ф-я получения вида Криптомона из каталога, принимает идентификатор, возвращает вид Криптомона с этим идентификатором из каталога. ! функция может быть использована только для просмотра данных`

function getCryptomon(uint256 id) external view returns (Cryptomon memory)
`ф-я получения Криптомона из каталога, принимает идентификатор, возвращает Криптомона с этим идентификатором из каталога. ! функция может быть использована только для просмотра данных`

function pullCryptomon(uint8 speciesId) external
`ф-я обработки выкрученного Криптомона. если он не является повторкой - добавляет в общий списко и присваивает игроку, иначе - начисляет опыт монстру игрока такого же вида.есть проверка на существование "выкрученного" вида. ф-я может быть вызвана извне любым`

function setReel(uint8[] memory newReel) external 
`ф-я создания ленты, принимает массив reel. проверка на админа, проверка на корректность ленты`

function spin() external 
`ф-я прокрутки автомата. сдвигает указатель на следующего Криптомона ленты, зацикливание ленты по достижении ее конца, проверка на корректность ленты, вызов pullCryptomon, проверка на наличие монеток у игрока, забираем у игрока необходимое количество монеток за прокрутку`

function startNewVersion() external
`ф-я начала новой версии игры. внешняя - проверка на админа`

function claimCoins() external
`ф-я получения монеток за новую версию, проверка не получал ли игрок монетки в этой версии, фиксация последней версии в которой игрок получил монетки`

function getLevel(uint256 exp) public pure returns(uint256)
`ф-я рассчета уровня Криптомона, принимает количество опыта, возвращает уровень`

function addExp(uint256 cryptomonId, uint256 additionalExp) internal
`ф-я добавления опыта, принимает идентификатор Криптомона и начисляемый опыт. начисляет игроку награды за поднятие уровн, если уровень Криптомона активной команды повысился - сортируем команду по уровню`

function getPlayer(address playerAddress) external view returns(Player memory)
`ф-я получения игрока, доступна извне только для просмотра, принимает адрес игрока, возвращает игрока`

function setActiveTeam(uint256[3] memory newTeam) external
`ф-я установки активной команды Криптомоной игрока. принимает массив трех идентификаторов Криптомонов. Проверка на владение Криптомонами, проверка на то что все Криптомоны команды разные, сортирует Криптомонов в команде по уровню`

function sortTeam(address playerAddress) internal
`ф-я сортирующая команду Криптомонов в порядке возрастания их уровней`

function completeEvolution(uint256 cryptomonId) external
`ф-я завершения эволюции, принимает идентификатор Криптомона`

## тесты
contract CryptomonHarness is CryptomonContract
`тестовый пульт с функциями для упрощения тестирования и имитации игрового процесса`
---
function test_eventSpeciesAdded() public
`тест на корректность события создания вида`

function test_eventCryptomonCreated() public
`тест на корректность события добавления Криптомона`

function test_eventCryptomonExperienceChanged() public
`тест на корректность события добавления опыта Криптомону`

function test_eventEvolutionStarted() public
`тест на корректность события начала эволюции`

function test_eventEvolutionCompleted() public
`тест на корректность события окончания эволюции`
---

function giveCryptomon(uint8 speciesId) external
`обходная ф-я добавления Криптомона игроку. принимает идентификатор вида`

function giveExp(uint256 cryptomon, uint256 exp) external
`обходная ф-я выдачи опыта Криптомону. принимает идентификатор Криптомона и добавляемый опыт`

function makeKit() internal pure returns(CryptomonContract.Ability[3] memory)
`вспомогательная ф-я. создает набор из 3 способностей`

function makeSpecies(string memory aName) internal
`вспомогательная ф-я. создает вид Криптомона с заданным именем`

function spinInNewVersion() public
`вспомогательная ф-я. обновляет версию от имени админа, забирает монетки за новую версию от имени игрока, крутит автомат от имени игрока`

function test_adminCompare() public
`этот контракт вызван админом`

function test_adminCanAddSpecies() public
`админ может добавить новый вид Криптомона`

function test_strangerCantAddSpecies() public
`не админ не может добавить новый вид Криптомона`

function test_getSpecies() public
`корректное получение всех полей Криптомона из каталога`

function test_nonExistingSpecies() public
`невозмодно выкрутить несуществующий вид Криптомона`

function test_newSpeciesObtained() public
`проверка корректности данных при получении игроком нового Криптомона`

function test_duplicateSpeciesObtained() public
`проверка корректности данных при повторном получении игроком Криптомона`

function test_twoPlayersPulling() public
`проверка корректности данных при получении Криптомонов двумя игроками (игрок1 получил одного и того же Криптомона трижны, игрок2 получил 2 разных, причем одного как у игрока1), смотрим на опыт Криптомонов`

function test_unauthorizedSetReel() public 
`проверка отказа создания ленты не админом`

function test_emptyReel() public
`проверка отказа создания пустой ленты`

function test_spinWithoutReel() public
`проверка отказа прокрутки несуществующей ленты`

function test_reelLoops() public
`проверка перевода указателя на следуюещго Криптомона в начало ленты при достижении ее конца`

function test_newReelStartsOver() public
`проверка перевода указателя в начало ленты при установке новой ленты`

function test_rewardForNewLevel() public
`проверка выдачи монеток игроку за поднятие уровня монстра, проверка поднятия уровня монстра`

function test_claimingCoinsTwiceSameVersion() public
`проверка на запрет получения игроком бесплатных монеток дважды за одну версию`

function test_notEnoughCoins() public 
`проверка отказа прокрутки автомата при недостаточном количестве монеток у игрока`

function test_strangerCantStartNewVersion() public
`проверка на запрет перехода на новую версию от имени игрока а не админа`

function test_correctTeam() public
`проверка корректности формирования команды`

function test_sortAfterLvlUp() public
`проверка корректной сортировки команды Криптомонов после повышения уровня Криптомонов`

function test_firstLvlUpThenAdd() public
`проверка корректной сортировки команды Криптомонов в ситуации когда уровень Криптомона был повышен до добавления в команду`

function test_notYourMonster() public
`проверка на отказ составления команды игроком не являющимся хозяином добавляемых в команду Криптомонов`

function test_addingNonExistingCryptomon() public
`проверка отказа добавления в команду несуществующего Криптомона`

function test_cryptomonsMustBeUnique() public 
`проверка отказа добавления в команду двух одинковых Криптомонов`

function test_strangerCantRewardExp() public
`проверка на отказ начисления опыта за победу при вызове не контрактов битвы`

function test_setBattleContract() public
`проверка отказа при попытке задания контракта битвы не от имени админа`

function test_successfulBattleSet() public
`удачный пример задания контракта битвы и выдачи опыта`

function test_strangerCryptomonEvolution() public
`проверка на отказ окончания эволюции если игрок не владеет эволюционирующим Криптомонов`

function test_cryptomonNotEvolving() public
`проверка на отказ окончания эволюции если Криптомон не эволюционирует`

function test_evolutionNotFinished() public
`проверка на отказ окончания эволюции если эволюция не окончена`