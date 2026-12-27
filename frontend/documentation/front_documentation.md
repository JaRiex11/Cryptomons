# App.jsx - главный компонент frontend-приложения

Хранит состояние кошелька и определяет маршруты приложения.

`function App()`

Состояния: `isWalletConnected` — статус подключения, `walletAddress` — адрес игрока, `chainId` — сеть, `isConnecting` — процесс подключения, `walletError` — ошибка.

`useEffect(() => { ... }, [])`

Проверяет кошелек при запуске, подписывается на смену аккаунта, сети и отключение. При размонтировании удаляет подписку.

`checkWallet()`

Получает состояние кошелька без запроса разрешения.

`handleConnectWallet()`

Подключает MetaMask, сохраняет данные и обрабатывает ошибки.

`Routes`

`/` — HomePage; `/battle` — BattlePage. Страница боя пересоздается при смене адреса или сети.

---

# pages/HomePage.jsx - главная страница приложения

Отображает навигацию и игровые разделы.

`function HomePage(props)`

Пересоздает HomePageContent при смене аккаунта или сети.

`function HomePageContent({ isWalletConnected, walletAddress, chainId, isConnecting, walletError, onConnect })`

Использует useGameData и useBattleMatchmaking. `activeTab` — выбранная вкладка (team по умолчанию), `isBusy` — загрузка или транзакция, `isTeamReady` — наличие трех разных живых криптомонов без незавершенной эволюции. При обнаружении боя переходит на /battle. Во время поиска показывает раздел боя и блокирует остальные вкладки.

`tabs`

team — активная команда; monsters — коллекция; inventory — предметы; fight — поиск боя; cryptopon — автомат; profile — профиль. history — оставшаяся заглушка с заголовком, история матчей не реализована.

---

# pages/BattlePage.jsx - страница боя

Проверяет подключение кошелька, сеть и состояние боя; отображает арену или сообщение о загрузке/ошибке.

`function BattlePage({ isWalletConnected, walletAddress, chainId })`

Проверяет подключение кошелька, сеть и состояние боя; отображает арену или сообщение о загрузке/ошибке.

`function BattlePageContent({ game })`

Использует useBattlePlanning, отображает раунд, инициативу, команды, способности и результат. Пересоздается при смене раунда.

`handleConfirmActions()`

Передает запланированные действия в обработчик отправки транзакции.

`handleReturnToMenu()`

Очищает сохраненный идентификатор завершенного боя и возвращает игрока на главную страницу.

`function BattleMessage({ title, description, onRetry, showBackButton = true })`

Выводит сообщение, кнопку повторной загрузки и ссылку возврата при необходимости.

---

# components/Profile.jsx - профиль игрока

Отображает адрес, статус кошелька, сеть и версию игры; при отсутствии подключения выводит кнопку подключения и ошибки.

`function Profile({ isWalletConnected, walletAddress, chainId, isConnecting, walletError, onConnect, currentVersion, })`

Отображает адрес, статус кошелька, сеть и версию игры; при отсутствии подключения выводит кнопку подключения и ошибки.

---

# components/Team.jsx - активная команда

Отображает три слота, хранит черновик команды draftTeam, выбранный слот selectedSlot, состояние сохранения isSaving и error. Сохранение доступно для измененной полной команды из трех разных готовых криптомонов.

`function Team({ monsters = [], activeTeam = null, isContractReady = false, isLoading = false, onSaveTeam, })`

Отображает три слота, хранит черновик команды draftTeam, выбранный слот selectedSlot, состояние сохранения isSaving и error. Сохранение доступно для измененной полной команды из трех разных готовых криптомонов.

`handleSelectMonster(monsterId)`

Проверяет готовность криптомона и заменяет выбранный слот в черновике.

`handleSaveTeam()`

Передает идентификаторы в onSaveTeam, после успеха сбрасывает черновик.

---

# components/TeamSlot.jsx - слот команды

Отображает имя, спрайт и состояние криптомона либо пустой слот. Кнопка выбора вызывает onSelect.

`function TeamSlot({ monster, onSelect, disabled = false, })`

Отображает имя, спрайт и состояние криптомона либо пустой слот. Кнопка выбора вызывает onSelect.

---

# components/MonsterSelection.jsx - окно выбора криптомона

Исключает идентификаторы selectedIds из переданного списка, отображает карточки доступных криптомонов и вызывает onSelect с выбранным ID. onClose закрывает окно.

`function MonsterSelection({ monsters = [], selectedIds = [], onSelect, onClose, })`

Исключает идентификаторы selectedIds из переданного списка, отображает карточки доступных криптомонов и вызывает onSelect с выбранным ID. onClose закрывает окно.

---

# components/MonsterCollection.jsx - коллекция криптомонов

Отображает количество и карточки принадлежащих игроку криптомонов, состояния загрузки и ошибки. Передает каждой карточке баланс фруктов и обработчики эволюции и воскрешения с ее ID.

`function MonsterCollection({ monsters = [], fruits = null, isLoading = false, isTransacting = false, isContractReady = false, blockchainTime = null, onCompleteEvolution, onReviveCryptomon, error = '', })`

Отображает количество и карточки принадлежащих игроку криптомонов, состояния загрузки и ошибки. Передает каждой карточке баланс фруктов и обработчики эволюции и воскрешения с ее ID.

---

# components/MonsterCard.jsx - карточка криптомона

Отображает имя, стихию, спрайт, уровень, HP, EN, опыт и способности. Использует getCryptomonStats и speciesVisuals. isExpanded управляет подробностями; isCompleting, isReviving и isReviveConfirming — состояниями операций.

`function MonsterCard({ cryptomon, species, fruits = null, blockchainTime = null, onCompleteEvolution, onReviveCryptomon, disabled = false })`

Отображает имя, стихию, спрайт, уровень, HP, EN, опыт и способности. Использует getCryptomonStats и speciesVisuals. isExpanded управляет подробностями; isCompleting, isReviving и isReviveConfirming — состояниями операций.

`handleCompleteEvolution()`

Вызывает onCompleteEvolution для живого криптомона и обрабатывает ошибки.

`handleRevive()`

После подтверждения вызывает onReviveCryptomon. Кнопка доступна только погибшему криптомону при наличии хотя бы одного фрукта и отсутствии блокировки. Ошибки транзакции также выводятся коллекцией.

---

# components/EvolutionStatus.jsx - состояние эволюции

Отображает стадию эволюции, оставшееся время и прогресс по времени блокчейна. После окончания таймера позволяет вызвать onCompleteEvolution.

`function EvolutionStatus({ cryptomon, level, blockchainTime, onCompleteEvolution, disabled = false })`

Отображает стадию эволюции, оставшееся время и прогресс по времени блокчейна. После окончания таймера позволяет вызвать onCompleteEvolution.

---

# components/Inventory.jsx - инвентарь

Отображает монеты и фрукты игрока через InventoryItem, состояния загрузки и ошибки. Не изменяет баланс самостоятельно.

`function Inventory({ coins = null, fruits = null, isLoading = false, isContractReady = false, error = '' })`

Отображает монеты и фрукты игрока через InventoryItem, состояния загрузки и ошибки. Не изменяет баланс самостоятельно.

---

# components/InventoryItem.jsx - предмет инвентаря

Принимает название, спрайт и количество предмета; при отсутствии данных выводит прочерк.

`function InventoryItem({ name, sprite, amount = null })`

Принимает название, спрайт и количество предмета; при отсутствии данных выводит прочерк.

---

# components/CryptoPon.jsx - автомат получения криптомонов

Отображает баланс монет, автомат и кнопки прокрутки и получения награды. SPIN_COST = 2n. pendingAction блокирует повторные операции; reward хранит результат прокрутки, claimReward — награду версии.

`function CryptoPon({ coins = null, canClaimCoins = false, isLoading = false, isContractReady = false, contractError = '', onClaimCoins, onSpin, })`

Отображает баланс монет, автомат и кнопки прокрутки и получения награды. SPIN_COST = 2n. pendingAction блокирует повторные операции; reward хранит результат прокрутки, claimReward — награду версии.

`handleSpin()`

Вызывает onSpin, отображает нового криптомона или +50 опыта за дубликат, запускает анимацию автомата на время операции.

`handleClaimCoins()`

Вызывает onClaimCoins и отображает полученные монеты и фрукт. Операция доступна при canClaimCoins.

---

# components/battle/BattleMatchmaking.jsx - поиск противника

Отображает готовность команды, состояние очереди, кнопки начала и отмены поиска, ошибки и переход к команде.

`function BattleMatchmaking({ matchmaking, isTeamReady, isGameLoading, onOpenTeam })`

Отображает готовность команды, состояние очереди, кнопки начала и отмены поиска, ошибки и переход к команде.

---

# components/battle/BattleArena.jsx - арена боя

Объединяет команды, статус боя, баннер раунда и линии запланированных атак. Передает обработчики выбора союзника и цели.

`function BattleArena({ allyTeam = [], enemyTeam = [], selectedMonsterIndex = null, selectedTargetIndex = null, plannedActions = [], isChoosingTarget = false, disabled = false, onSelectMonster, onSelectTarget, status = 'Бой не начат', allyEffects = [], enemyEffects = [], round = null, showRoundBanner = false })`

Объединяет команды, статус боя, баннер раунда и линии запланированных атак. Передает обработчики выбора союзника и цели.

---

# components/battle/BattleTeam.jsx - команда на арене

Отображает три позиции криптомонов, определяет доступность выбора и наличие запланированного действия.

`function BattleTeam({ monsters = [], side = 'ally', selectedIndex = null, plannedActions = [], isChoosingTarget = false, disabled = false, effects = [], onSelect })`

Отображает три позиции криптомонов, определяет доступность выбора и наличие запланированного действия.

---

# components/battle/BattleMonster.jsx - криптомон на арене

Отображает спрайт, стихию, уровень, текущие HP и EN, состояние выбора и гибели.

`function BattleMonster({ monster = null, side = 'ally', effect = null, isSelected = false, isSelectable = false, isTarget = false, hasAction = false, onSelect })`

Отображает спрайт, стихию, уровень, текущие HP и EN, состояние выбора и гибели.

`getPercentage(current, max)`

Вычисляет процент заполнения шкалы характеристики.

---

# components/battle/BattleAbility.jsx - способность

Отображает название, урон, стоимость энергии, выбранное и заблокированное состояния способности.

`function BattleAbility({ ability = null, label, isSelected = false, disabled = false, onSelect })`

Отображает название, урон, стоимость энергии, выбранное и заблокированное состояния способности.

---

# components/battle/BattleControls.jsx - управление боем

Отображает способности выбранного криптомона, количество запланированных действий и кнопку подтверждения. Учитывает доступность способностей, ожидание противника и завершение боя.

`function BattleControls({ monster = null, selectedAbilityIndex = null, plannedCount = 0, aliveCount = 0, onSelectAbility, onSubmit, canSubmit = false, disabled = false, isTransacting = false, isSubmitted = false, isBattleFinished = false })`

Отображает способности выбранного криптомона, количество запланированных действий и кнопку подтверждения. Учитывает доступность способностей, ожидание противника и завершение боя.

---

# components/battle/BattleHeader.jsx - заголовок боя

Отображает обозначения команд и номер раунда.

`function BattleHeader({ round = null })`

Отображает обозначения команд и номер раунда.

---

# components/battle/BattleRoundBanner.jsx - баннер раунда

Отображает номер раунда при visible; анимация задается CSS.

`function BattleRoundBanner({ round = null, visible = false })`

Отображает номер раунда при visible; анимация задается CSS.

---

# components/battle/BattleTargetLine.jsx - линия атаки

Рисует SVG-стрелку от союзника к выбранной цели. useId задает уникальный маркер стрелки.

`function BattleTargetLine({ arenaRef, attackerIndex, targetIndex, isSelected = false, visible = false })`

Рисует SVG-стрелку от союзника к выбранной цели. useId задает уникальный маркер стрелки.

`updatePoints()`

Вычисляет координаты относительно арены через getBoundingClientRect. ResizeObserver обновляет координаты при изменении размеров и отключается при размонтировании.

---

# components/battle/BattleTurnOrder.jsx - порядок инициативы

Использует getBattleTurnOrder и отображает последовательность живых криптомонов с их спрайтами и уровнями.

`function BattleTurnOrder({ allyTeam = [], enemyTeam = [], isPlayerOne = false })`

Использует getBattleTurnOrder и отображает последовательность живых криптомонов с их спрайтами и уровнями.

---

# components/battle/BattleResult.jsx - результат боя

Отображает победу или поражение, состояние трех союзных криптомонов и награды опыта: 25 за выжившего победителя, 15 за погибшего победителя, 10 за криптомона проигравшего. onExit возвращает в меню. Значения опыта используются для отображения, начисление выполняет контракт.

`function BattleResult({ allyTeam = [], isVictory = false, onExit })`

Отображает победу или поражение, состояние трех союзных криптомонов и награды опыта: 25 за выжившего победителя, 15 за погибшего победителя, 10 за криптомона проигравшего. onExit возвращает в меню. Значения опыта используются для отображения, начисление выполняет контракт.

---

# hooks/useGameData.js - получение игровых данных

Хук принимает isWalletConnected, walletAddress и chainId. Хранит gameData, isLoading, isTransacting и error. Возвращает игрока, коллекцию, монеты, фрукты, команду, версию, время блокчейна, доступность награды и обработчики операций.

`refreshGameData(silent = false)`

Параллельно получает игрока, коллекцию, версию и последний блок. silent отключает индикатор загрузки; идентификатор запроса защищает от применения устаревших результатов.

`invalidateRequests()`

Увеличивает идентификатор запроса.

`useEffect(...)`

Выполняет начальную загрузку, подписывается на события эволюции собственных криптомонов и новые блоки. События имеют приоритет перед резервным обновлением с задержкой 1100 мс. При размонтировании очищает таймеры и подписки.

`executeTransaction(action)`

Проверяет готовность контракта, блокирует параллельные операции, ожидает транзакцию и обновляет данные; возвращает receipt и data.

`handleClaimCoins()`

Получает награду и возвращает для интерфейса 6 монет при первом получении либо 2 при последующих, и 1 фрукт.

`handleSpin()`

Выполняет spin, разбирает события CryptomonCreated и CryptomonExperienceChanged и возвращает ID, имя, спрайт и isDuplicate либо null.

`handleSaveTeam(ids)`

Сохраняет команду.

`handleCompleteEvolution(id)`

Завершает эволюцию.

`handleReviveCryptomon(id)`

Воскрешает криптомона; возвращает true при успешной операции, false при ошибке и сохраняет ее текст.

---

# hooks/useBattleMatchmaking.js - поиск боя

Хук принимает состояние кошелька, адрес и сеть. Хранит waitingPlayer, battleId, isLoading, isTransacting и error; определяет состояние поиска и наличие активного боя.

`refreshMatchmaking()`

Получает адрес ожидающего игрока и идентификатор боя текущего игрока.

`useEffect(...)`

Подписывается на события боя и периодически обновляет состояние; очищает подписки и таймер при размонтировании.

`handleJoinQueue()`

Отправляет транзакцию входа в очередь и обновляет состояние.

`handleLeaveQueue()`

Отправляет транзакцию выхода из очереди и обновляет состояние.

---

# hooks/useBattleData.js - данные текущего боя

Хук принимает состояние кошелька, адрес и сеть. Хранит battleId, battle, allyTeam, enemyTeam, состояния загрузки и транзакции, error, transactionError и confirmedRound.

`refreshBattle()`

Получает ID боя из контракта или sessionStorage, проверяет участие игрока, загружает бой и постоянные характеристики команд, применяет текущие HP и EN. Сохраняет ID для восстановления страницы, защищает от параллельных обновлений и устаревших результатов.

`useEffect(...)`

Подписывается на события боя и периодически обновляет данные; при размонтировании очищает подписки и таймер.

`handleSubmitActions(actions)`

Проверяет три действия, доступность способностей, энергию и живые цели. Отправляет действия через контракт, блокирует повторное подтверждение раунда и обновляет бой.

`handleExitBattle()`

Удаляет ID завершенного боя из sessionStorage.

`isVictory, isSubmitted, isEnemySubmitted`

Определяют результат боя и состояние подтверждения действий обеих сторон.

---

# hooks/useBattlePlanning.js - планирование действий

Хук принимает allyTeam, enemyTeam и disabled. Хранит selectedIndex, selectedAbilityIndex и plannedActions — массив из трех действий.

`isBattleMonsterAlive(monster)`

Проверяет наличие криптомона и положительное HP.

`isBattleAbilityAvailable(monster, abilityIndex)`

Проверяет доступность способности и достаточное количество энергии живого криптомона.

`isActionValid(action, index)`

Проверяет способность союзника и выбранную живую цель.

`selectMonster(index)`

Выбирает живого союзника и сбрасывает текущий выбор способности.

`selectAbility(index)`

Выбирает доступную способность.

`selectTarget(targetIndex)`

Сохраняет действие и автоматически выбирает следующего живого союзника без корректного действия.

`resetPlanning()`

Сбрасывает планирование.

`canSubmit, plannedCount, aliveCount`

Определяют готовность отправки и количество запланированных действий живых криптомонов.

---

# blockchain/wallet.js - взаимодействие с MetaMask

Для работы с кошельком используется viem.

`getProvider()`

Возвращает window.ethereum или выбрасывает ошибку при отсутствии провайдера.

`connectWallet()`

Запрашивает доступ к аккаунтам; возвращает address, chainId и walletClient.

`getWalletState()`

Получает isConnected, address и chainId без повторного запроса разрешения.

`subscribeToWallet(callback)`

Подписывается на accountsChanged, chainChanged и disconnect; возвращает ф-ю удаления обработчиков.

`handleAccountsChanged(accounts)`

Передает callback новый адрес и статус подключения.

`handleChainChanged(chainId)`

Передает новый идентификатор сети в числовом формате.

`handleDisconnect()`

Передает событие отключения и пустой адрес.

---

# blockchain/network.js - конфигурация сети

RPC_URL, CHAIN_ID, CONTRACT_ADDRESS и BATTLE_CONTRACT_ADDRESS читаются из переменных VITE_RPC_URL, VITE_CHAIN_ID, VITE_CRYPTOMON_CONTRACT_ADDRESS и VITE_BATTLE_CONTRACT_ADDRESS. gameChain использует foundry из viem/chains.

---

# blockchain/clients.js - клиенты viem

publicClient — клиент чтения блокчейна через HTTP RPC.

`getWalletClient()`

Создает клиент записи через window.ethereum и проверяет наличие MetaMask.

---

# blockchain/contract.js - общие функции обращения к контрактам

Использует ABI основного и боевого контрактов.

`readFromContract(address, abi, functionName, args = [])`

Читает данные через publicClient.readContract.

`writeToContract(address, abi, functionName, args = [])`

Проверяет сеть и аккаунт, симулирует вызов, отправляет транзакцию через кошелек и ожидает receipt; проверяет успешность.

`readContract(functionName, args = []) / writeContract(functionName, args = [])`

Чтение и запись основного контракта.

`readBattleContract(functionName, args = []) / writeBattleContract(functionName, args = [])`

Чтение и запись боевого контракта.

---

# blockchain/cryptomonService.js - сервис основного контракта

Обертки над функциями игрового контракта.

`getPlayer(address)`

Получает данные игрока.

`getCryptomon(id)`

Получает данные криптомона.

`getSpecies(id)`

Получает данные вида.

`getCurrentVersion()`

Получает текущую версию.

`canClaimCoins(address)`

Сравнивает последнюю полученную версию награды с текущей.

`claimCoins()`

Отправляет транзакцию получения награды.

`spin()`

Отправляет транзакцию прокрутки автомата.

`getCollection(address)`

Получает ID криптомонов игрока и данные каждого криптомона и его вида.

`getActiveTeam(address)`

Возвращает активную команду игрока.

`setActiveTeam(ids)`

Сохраняет команду, преобразуя ID в BigInt.

`completeEvolution(id)`

Вызывает завершение эволюции.

`reviveCryptomon(id)`

Вызывает useHealingFruit основного контракта.

`watchEvolutionEvents(onLogs, onError)`

Подписывается на EvolutionStarted и EvolutionCompleted; возвращает ф-ю отмены подписки.

---

# blockchain/battleService.js - сервис боевого контракта

BattleStatus: None = 0, Active = 1, Finished = 2.

`getWaitingPlayer()`

Получает адрес ожидающего игрока.

`getPlayerBattleId(address)`

Получает ID боя игрока.

`getBattle(battleId)`

Получает состояние боя.

`joinQueue()`

Входит в очередь.

`leaveQueue()`

Выходит из очереди.

`submitActions(actions)`

Проверяет длину массива (3), преобразует ability и target в BigInt и отправляет транзакцию.

`watchBattleEvents({ onBattleCreated, onActionsSubmitted, onBattleFinished, onError } = {})`

Подписывается на BattleCreated, ActionsSubmitted и BattleFinished; возвращает ф-ю отмены всех подписок.

---

# blockchain/battleMonsterData.js - подготовка данных боевых криптомонов

Объединяет данные контракта, рассчитанные характеристики и визуальные ресурсы.

`getBattleMonsterData(id)`

Возвращает ID, имя, спрайт, стихию, уровень, максимальные HP и EN, способности и статус эволюции.

`getBattleTeamData(teamIds)`

Параллельно загружает данные команды.

`applyBattleTeamState(team, health, energy)`

Добавляет текущие HP и EN из состояния боя.

---

# utils/cryptomonStats.js - расчет характеристик

EXP_PER_LEVEL = 100n, EVOLUTION_LEVEL = 3n.

`getLevel(exp)`

Возвращает целую часть exp / 100 + 1.

`getCurrentExp(exp)`

Возвращает остаток опыта до следующего уровня (exp % 100).

`calculateStat(baseValue, step, level)`

Вычисляет baseValue + step * (level - 1).

`getCryptomonStats(cryptomon, species)`

Возвращает опыт, уровень, максимальные HP и EN, характеристики способностей и статус эволюции. Третья способность доступна после эволюции.

---

# utils/cryptomonStatus.js - проверка состояния криптомона

Вспомогательные проверки для коллекции и команды.

`isCryptomonDead(cryptomon)`

Проверяет isDead.

`isCryptomonEvolving(cryptomon)`

Проверяет ненулевое evolutionEndsAt.

`isCryptomonReady(cryptomon)`

Проверяет наличие криптомона, отсутствие гибели и незавершенной эволюции.

---

# utils/battleTurnOrder.js - расчет инициативы



`getBattleTurnOrder(allyTeam, enemyTeam, isPlayerOne)`

Восстанавливает порядок команд контракта. Криптомоны меньшего уровня ходят раньше; при равенстве учитываются сумма уровней команды, первый уровень и приоритет первого игрока. При равенстве всех уровней команды чередуются. Возвращает последовательность живых криптомонов с индексом и стороной. Расчет используется для отображения, фактический порядок определяет контракт.

---

# data/speciesVisuals.js - визуальные данные видов

Объект speciesVisuals связывает ID 20 видов с именами эволюций и спрайтами базовой и эволюционировавшей формы.

---

# blockchain/cryptomonAbi.json и blockchain/battleAbi.json - ABI контрактов

JSON-описания функций, аргументов, возвращаемых значений и событий, используемые viem. Файл cryptomonAbi.js в архиве пустой и не используется вместо JSON.

---

# main.jsx - точка входа frontend-приложения

Подключает index.css и отображает App в корневом HTML-элементе root в режиме StrictMode.

---

# App.css - стили основного интерфейса

Навигация, профиль, коллекция, карточки, команда, CryptoPon, эволюция и воскрешение.

---

# index.css - глобальные стили

Шрифт, фон, цвет текста, размеры страницы и box-sizing; отключение общей прокрутки.

---

# Battle.css - стили боевого интерфейса

Поиск противника, арена, команды, шкалы HP и EN, способности, линии целей, инициатива, баннер раунда и результаты.

---

# Inventory.css - стили инвентаря

Центрирование заголовка и сетки предметов, размеры спрайтов, счетчики и адаптация по высоте экрана.

---

# package.json - настройки и зависимости frontend-приложения

Основные библиотеки: React и React DOM (^19.3.1), React Router DOM (^7.18.8), viem (^2.58.15), Vite (^8.4.5), ESLint (^10.17.0). Версии указаны как диапазоны из package.json.

`npm run dev`

Запуск локального сервера разработки.

`npm run build`

Сборка приложения.

`npm run lint`

Проверка кода.

`npm run preview`

Локальный просмотр сборки.

---

# Запуск frontend-приложения

Для работы игровых функций необходимы запущенный локальный Anvil, развернутые и настроенные контракты с заполненными данными видов, MetaMask и переменные окружения VITE_*. В папке frontend выполнить `npm install`, затем `npm run dev`. Подключить кошелек к соответствующей локальной сети.

Финальное комплексное тестирование и перенос на другое устройство не описываются как завершенные.