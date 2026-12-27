# BattleContract.sol - файл контракта боя

---

enum BattleStatus
`перечисление состояний боя`

struct Battle `бой`
- address player1; `игрок1`
- address player2; `игрок2`
- uint256[3] team1; `команда1`
- uint256[3] team2; `команда2`
- uint256[3] health1; `здоровье первой команды`
- uint256[3] health2; `здоровье второй команды`
- uint256[3] energy1; `запас энергии первой команды`
- uint256[3] energy2; `запас энергии второй команды`
- uint256 round; `текущий раунд`
- Action[3] actions1; `выбранные действия первой команды`
- Action[3] actions2; `выбранные действия второй команды`
- bool submitted1; `подтверждение выбора действий первым игроком`
- bool submitted2; `подтверждение выбора действий вторым игроком`
- BattleStatus status; `статус боя`

address public waitingPlayer
`ожидающий игрок`

CryptomonContract public game;
`контракт Криптомонов`

uint256 nextBattleId;
`указатель на идентификатор следующего боя`

uint256 constant WIN_DEAD_BATTLE_REWARD = 15;
`константа получаемого опыта погибшим криптомоном победителя`

uint256 constant WIN_ALIVE_BATTLE_REWARD = 25;
`константа получаемого опыта выжившим криптомоном победителя`

uint256 constant LOS_DEAD_BATTLE_REWARD = 10;
`константа получаемого опыта погибшим криптомоном проигравшего`

mapping (uint256 => Battle) battles;
`каталог боев, идентияикатор боя => бой`

mapping (address => uint256) public playersBattle;
`каталог игроков в боях, адрес игрока => идентификатор боя`

---

event BattleCreated (uint256 indexed battleId, address indexed player1, address indexed player2);
`событие начала боя, передает идентификатор боя, адреса игроков`

event ActionsSubmitted(uint256 indexed battleId, address indexed player);
`событие подтверждения действий игрока, отправляет иденнтификатор боя и игрока`

event BattleFinished(uint256 indexed battleId, address indexed winner, address indexed looser);
`событие окончания боя, передает идентификатор боя, адреса победителя и проигравшего`

---

function getBattle(uint256 battleId) external view returns (Battle memory)
`вспомогательная ф-я получения боя`

function isTeamReady(address pa) internal view returns(bool)
`ф-я проверка команды игрока на боеспособность`

function joinQueue() external
`ф-я присоединения игрока к очереди поиска боя`

function leaveQueue() external
`ф-я покидания игроком очереди поиска боя`

function areActionsCorrect(uint256[3] memory team, uint256[3] memory energy, uint256[3] memory health,uint256[3] memory eHealth, Action[3] memory actions) internal view
`ф-я проверка корректности боевых действий игрока`

function submitActions(Action[3] memory actions) external 
`ф-я подтверждения боевых действий`

function getDamage(uint256 attackerId, uint256 targetId, uint256 ability) internal view returns(uint256)
`ф-я рассчета урона способности с учетом атакающего и атакуемого`

function executeAction(Battle storage b, uint256 actor) internal
`ф-я выполнения атаки`

function resolveRound(Battle storage b, uint256 battleId) internal
`ф-я раунда боя`

function finishBattle(Battle storage b, uint256 battleId, bool player1Won) internal
`ф-я завершения боя`

---
## тесты

function test_eventBattleCreated() internal
`тест корректности события создания боя`

function test_playerQueued() public 
`проверка присоединения игрока к очереди`

function test_twoPlayersQueued() public
`проверка присоединения двух игроков к очереди`

function test_playerQueuedTwice() public
`проверка на отказ присоединения к очереди одного и того-же игрока дважды`

function test_playerQueuedInBattle() public
`проверка нна отказ присоединения к очереди игрока который уже в бою`

function test_playerQueuedWithoutTeam() public
`проверка на отказ присоединения игрока к очереди при отсутствии у него команды`

function test_playerQueuedWhileCryptomonEvolving() public
`проверка на отказ  присоединения игрока к очереди пока его Криптомон эволюционирует`

function test_playerQueuedWhenCryptomonIsDead() public
`проверка на отказ от присоединения игрока к очереди пока его Криптомон его команды мертв`

function test_playerQuitQueue() public
`приверка на выход игрока из очереди`

function test_successfulBattleStart() public
`проверка корректного начала боя`

function test_actionSubmittedTwice() public
`проверка отказа при попытке подтвердить ход дважды`

function test_invalidTarget() public
`поверка отказа подтверждения действий с некорректной целью`

function test_invalidAbility() public
`поверка отказа подтверждения действий с некорректной атакой`

function test_ultNoNo() public
`проверка отказа использования ульты если Криптомон еще не эволюционировал`