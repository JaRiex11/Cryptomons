# Blockchain Module — MetaMask Integration

## 1. Назначение

Модуль `blockchain` предназначен для организации взаимодействия frontend-приложения Cryptomons с браузерными криптокошельками и смарт-контрактами.

На текущем этапе реализовано базовое взаимодействие с MetaMask посредством библиотеки `viem`.

Основные задачи модуля:

- подключение криптокошелька;
- получение адреса пользователя;
- получение идентификатора текущей сети (Chain ID);
- получение текущего состояния подключения;
- отслеживание изменений аккаунта и сети;
- обработка отключения провайдера.

## 2. Используемые технологии

| Технология | Назначение |
|---|---|
| JavaScript (ES Modules) | Основной язык разработки |
| React | Frontend-приложение |
| viem 2.58.15 | Взаимодействие с Ethereum-совместимыми сетями |
| MetaMask | Браузерный криптокошелёк |
| EIP-1193 | Стандарт взаимодействия с Ethereum-провайдерами |
| Vite | Сборка и запуск frontend-приложения |

## 3. Структура модуля

```text
frontend/
└── src/
    └── blockchain/
        ├── README.md
        └── wallet.js
```

### wallet.js

Основной модуль для взаимодействия с криптокошельком.

В нём реализованы четыре функции:

- `getProvider()`
- `connectWallet()`
- `getWalletState()`
- `subscribeToWallet(callback)`

## 4. Реализация

### 4.1. Получение провайдера

```js
function getProvider() {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('MetaMask не обнаружен. Установи расширение MetaMask.')
  }

  return window.ethereum
}
```

Функция получает объект `window.ethereum`, предоставляемый браузерным расширением кошелька.

Если провайдер недоступен, генерируется ошибка.

Текущая реализация предполагает наличие инжектируемого Ethereum-провайдера. Отдельный выбор MetaMask при наличии нескольких установленных кошельков пока не реализован.

### 4.2. Подключение кошелька

```js
export async function connectWallet() {
  const provider = getProvider()

  const walletClient = createWalletClient({
    transport: custom(provider),
  })

  const accounts = await walletClient.requestAddresses()

  if (accounts.length === 0) {
    throw new Error('Не удалось получить адрес аккаунта.')
  }

  const chainId = await walletClient.getChainId()

  return {
    address: accounts[0],
    chainId,
    walletClient,
  }
}
```

Функция выполняет следующие действия:

1. Получает провайдер кошелька.
2. Создаёт клиент `viem` с использованием `custom(provider)`.
3. Запрашивает у MetaMask доступ к аккаунтам.
4. Получает адрес выбранного аккаунта.
5. Определяет идентификатор текущей сети.
6. Возвращает данные подключения.

Результат:

```js
{
  address: '0x...',
  chainId: 31337,
  walletClient
}
```

`walletClient` впоследствии используется для отправки транзакций и выполнения операций от имени подключённого пользователя.

Запрос адреса должен выполняться по действию пользователя, например при нажатии кнопки подключения.

### 4.3. Получение текущего состояния кошелька

```js
export async function getWalletState() {
  const provider = getProvider()

  const walletClient = createWalletClient({
    transport: custom(provider),
  })

  const accounts = await provider.request({
    method: 'eth_accounts',
  })

  const chainId = await walletClient.getChainId()

  return {
    isConnected: accounts.length > 0,
    address: accounts[0] ?? null,
    chainId,
  }
}
```

Функция позволяет проверить состояние кошелька без повторного запроса разрешения на подключение.

Используется при первоначальной загрузке приложения.

Возвращаемые данные:

| Поле | Тип | Описание |
|---|---|---|
| `isConnected` | Boolean | Наличие доступного аккаунта |
| `address` | Address / null | Адрес аккаунта |
| `chainId` | Number | Идентификатор сети |

### 4.4. Отслеживание изменений кошелька

```js
export function subscribeToWallet(callback) {
  const provider = getProvider()

  const handleAccountsChanged = (accounts) => {
    callback({
      type: 'accountsChanged',
      address: accounts[0] ?? null,
      isConnected: accounts.length > 0,
    })
  }

  const handleChainChanged = (chainId) => {
    callback({
      type: 'chainChanged',
      chainId: Number(chainId),
    })
  }

  const handleDisconnect = () => {
    callback({
      type: 'disconnect',
      address: null,
      isConnected: false,
    })
  }

  provider.on('accountsChanged', handleAccountsChanged)
  provider.on('chainChanged', handleChainChanged)
  provider.on('disconnect', handleDisconnect)

  return () => {
    provider.removeListener('accountsChanged', handleAccountsChanged)
    provider.removeListener('chainChanged', handleChainChanged)
    provider.removeListener('disconnect', handleDisconnect)
  }
}
```

Реализована подписка на три события EIP-1193.

| Событие | Назначение |
|---|---|
| `accountsChanged` | Изменение доступных аккаунтов |
| `chainChanged` | Переключение сети |
| `disconnect` | Потеря соединения провайдера с сетью |

При возникновении события вызывается переданный callback с информацией об изменении.

Функция возвращает обработчик очистки подписок. Он необходим для предотвращения повторных подписок и утечек обработчиков при размонтировании React-компонентов.

Важно: событие `disconnect` означает потерю соединения провайдера с блокчейн-сетью. Оно не равнозначно отзыву разрешения на доступ к аккаунту.

## 5. Использование в React

Пример подключения кошелька из React-компонента:

```jsx
import { connectWallet } from './blockchain/wallet'

async function handleConnect() {
  try {
    const wallet = await connectWallet()

    console.log('Адрес:', wallet.address)
    console.log('Сеть:', wallet.chainId)
  } catch (error) {
    console.error('Ошибка подключения:', error.message)
  }
}
```

Пример получения состояния кошелька:

```js
import { getWalletState } from './blockchain/wallet'

const wallet = await getWalletState()

console.log(wallet.isConnected)
console.log(wallet.address)
console.log(wallet.chainId)
```

Для отслеживания изменений:

```js
import { useEffect } from 'react'
import { subscribeToWallet } from './blockchain/wallet'

useEffect(() => {
  const unsubscribe = subscribeToWallet((event) => {
    console.log('Изменение кошелька:', event)
  })

  return unsubscribe
}, [])
```

Интерфейс приложения должен самостоятельно обрабатывать полученные события и обновлять состояние React.

## 6. Проверка работоспособности

Для тестирования была создана временная страница:

- `frontend/wallet-test.html`
- `frontend/src/WalletTest.jsx`

Страница использовалась для проверки подключения MetaMask вне основного интерфейса приложения.

Проверка выполнялась через локальный сервер Vite:

```bash
npm run dev
```

Адрес тестовой страницы:

```text
http://localhost:5173/wallet-test.html
```

В ходе проверки:
- страница успешно открылась;
- MetaMask был обнаружен браузером;
- запрос подключения успешно выполнен;
- кошелёк подключился к приложению.

Дополнительно была проверена production-сборка:

```bash
npm run build
```

Сборка завершилась успешно.

## 7. Текущее состояние разработки

**Реализовано:**
- базовая структура blockchain-модуля;
- интеграция с `viem`;
- обнаружение браузерного провайдера;
- подключение MetaMask;
- получение адреса аккаунта;
- получение Chain ID;
- получение текущего состояния кошелька;
- подписка на изменения состояния кошелька;
- очистка подписок.

**Следующие этапы:**
- интеграция кошелька с основным React-интерфейсом;
- проверка и переключение на необходимую сеть;
- настройка `Public Client` для чтения блокчейна;
- подключение ABI и адреса `CryptomonContract`;
- реализация чтения данных смарт-контракта;
- реализация отправки транзакций;
- обработка ошибок и результатов транзакций.

## 8. Архитектурное разделение ответственности

Модуль `blockchain` отвечает за взаимодействие с кошельком и блокчейном.

React-компоненты отвечают за пользовательский интерфейс:

- отображение статуса подключения;
- отображение адреса пользователя;
- отображение ошибок;
- запуск операций по действиям пользователя.

Такое разделение позволяет использовать blockchain-функции независимо от конкретной реализации интерфейса и упрощает дальнейшее развитие приложения.