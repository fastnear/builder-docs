# RPC протокола NEAR: Валидаторы по эпохе
Получить валидаторов по эпохе
Получите набор валидаторов выбранной прошлой эпохи по высоте начального блока или хеш-идентификатору эпохи в кодировке Base58.
## Ссылки на источник
- https://docs.fastnear.com/ru/rpc/validators/validators-by-epoch
- https://docs.fastnear.com/ru/rpcs/validators/validators_by_epoch
- https://docs.fastnear.com/ru/rpcs/validators/validators_by_epoch/other/validators_by_epoch
- https://docs.fastnear.com/ru/reference/operation/validators_by_epoch
## Операция
- Транспорт: json-rpc
- Метод: POST
- Путь: `/`
## OpenAPI
- Эта операция: https://docs.fastnear.com/openapi/rpc/validators_by_epoch.json (https://docs.fastnear.com/openapi/rpc/validators_by_epoch.yaml)
- Полный документ API: https://docs.fastnear.com/openapi/rpc.json
- Указатель в полном документе: https://docs.fastnear.com/openapi/rpc.json#/paths/~1validators_by_epoch/post
## Сети
- Mainnet: https://archival-rpc.mainnet.fastnear.com/ (archival: Pinned epoch, older than standard RPC retention.)
- Testnet: https://archival-rpc.testnet.fastnear.com/ (archival: Pinned epoch, older than standard RPC retention.)
## Авторизация
- Bearer-токен через заголовок `Authorization: Bearer <token>`
- API-ключ через query `apiKey`: API-ключ FastNEAR в параметре запроса `apiKey`. Удобно для curl и клиентов, которые не могут задавать заголовки, но ключ может попасть в URL, логи и историю команд оболочки.
- Этот экспорт намеренно не включает локально сохранённые учётные данные
## Текущий запрос
- Сеть: Mainnet
- Финальность: final
- Эндпоинт: https://archival-rpc.mainnet.fastnear.com/
### Тело запроса
```json
{
  "jsonrpc": "2.0",
  "id": "fastnear",
  "method": "validators",
  "params": {
    "epoch_id": "4cPDvNDzf3zbKvAxPNWnNGGz8x2tty6xhowmsugAm3fo"
  }
}
```
## Справка по запросу
### Активный пример
```json
{
  "body": {
    "jsonrpc": "2.0",
    "id": "fastnear",
    "method": "validators",
    "params": {
      "epoch_id": "4cPDvNDzf3zbKvAxPNWnNGGz8x2tty6xhowmsugAm3fo"
    }
  },
  "headers": {},
  "path": {},
  "query": {}
}
```
### Входные данные
- `epoch_id` (body, обязательный, string): Хеш-идентификатор эпохи в кодировке Base58.
### Схема запроса
```json
{
  "type": "object",
  "required": [
    "jsonrpc",
    "id",
    "method",
    "params"
  ],
  "properties": [
    {
      "name": "jsonrpc",
      "required": true,
      "schema": {
        "type": "string",
        "enum": [
          "2.0"
        ]
      }
    },
    {
      "name": "id",
      "required": true,
      "schema": {
        "type": "string",
        "example": "fastnear"
      }
    },
    {
      "name": "method",
      "required": true,
      "schema": {
        "type": "string",
        "enum": [
          "validators"
        ]
      }
    },
    {
      "name": "params",
      "required": true,
      "schema": {
        "type": "object",
        "required": [
          "epoch_id"
        ],
        "properties": [
          {
            "name": "epoch_id",
            "required": true,
            "schema": {
              "type": "string",
              "description": "Base58-encoded epoch identifier hash"
            }
          }
        ]
      }
    }
  ]
}
```
## Справка по ответу
- Статус: 200
- Тип данных: application/json
- Краткое описание: Успешный ответ
### Схема ответа
```json
{
  "type": "object",
  "required": [
    "jsonrpc",
    "id"
  ],
  "properties": [
    {
      "name": "jsonrpc",
      "required": true,
      "schema": {
        "type": "string",
        "enum": [
          "2.0"
        ]
      }
    },
    {
      "name": "id",
      "required": true,
      "schema": {
        "oneOf": [
          {
            "type": "string"
          },
          {
            "type": "number"
          }
        ]
      }
    },
    {
      "name": "result",
      "required": false,
      "schema": {
        "type": "object",
        "description": "Информация о валидаторах текущей и следующей эпохи",
        "required": [
          "current_validators",
          "next_validators",
          "current_fishermen",
          "next_fishermen",
          "current_proposals",
          "prev_epoch_kickout",
          "epoch_start_height",
          "epoch_height"
        ],
        "properties": [
          {
            "name": "current_fishermen",
            "required": true,
            "schema": {
              "type": "array",
              "description": "Fishermen текущей эпохи",
              "items": {
                "type": "object",
                "description": "One of multiple possible types"
              }
            }
          },
          {
            "name": "current_proposals",
            "required": true,
            "schema": {
              "type": "array",
              "description": "Заявки (proposals) в текущей эпохе",
              "items": {
                "type": "object",
                "description": "One of multiple possible types"
              }
            }
          },
          {
            "name": "current_validators",
            "required": true,
            "schema": {
              "type": "array",
              "description": "Валидаторы текущей эпохи",
              "items": {
                "type": "object",
                "description": "Описывает сведения о валидаторе текущей эпохи"
              }
            }
          },
          {
            "name": "epoch_height",
            "required": true,
            "schema": {
              "type": "integer",
              "description": "Epoch height",
              "format": "uint64"
            }
          },
          {
            "name": "epoch_start_height",
            "required": true,
            "schema": {
              "type": "integer",
              "description": "Высота блока начала эпохи",
              "format": "uint64"
            }
          },
          {
            "name": "next_fishermen",
            "required": true,
            "schema": {
              "type": "array",
              "description": "Fishermen for the next epoch",
              "items": {
                "type": "object",
                "description": "One of multiple possible types"
              }
            }
          },
          {
            "name": "next_validators",
            "required": true,
            "schema": {
              "type": "array",
              "description": "Валидаторы следующей эпохи",
              "items": {
                "type": "object"
              }
            }
          },
          {
            "name": "prev_epoch_kickout",
            "required": true,
            "schema": {
              "type": "array",
              "description": "Kickout in the previous epoch",
              "items": {
                "type": "object"
              }
            }
          },
          {
            "name": "validator_reward_paid_prev_epoch",
            "required": false,
            "schema": {
              "type": "object",
              "description": "Per-validator rewards paid out at the start of the previous epoch.\nFor epoch E, this contains the rewards earned in epoch E-2 that were\nadded to validator and treasury balances at the first block of epoch\nE-1 (via `ValidatorAccountsUpdate`)."
            }
          }
        ]
      }
    },
    {
      "name": "error",
      "required": false,
      "schema": {
        "type": "object",
        "properties": [
          {
            "name": "code",
            "required": false,
            "schema": {
              "type": "integer"
            }
          },
          {
            "name": "message",
            "required": false,
            "schema": {
              "type": "string"
            }
          },
          {
            "name": "data",
            "required": false,
            "schema": {
              "type": "object"
            }
          }
        ]
      }
    }
  ],
  "refName": "JsonRpcResponse"
}
```
---
## О FastNEAR

- FastNEAR входит в группу [SVRN](https://svrn.net) (NASDAQ: SVRN).
- FastNEAR обрабатывает более 10 млрд запросов в месяц.
- FastNEAR управляет более чем 100 нодами по всему миру.
- Один API-ключ FastNEAR работает и для RPC, и для индексированных API.
- Получите API-ключ на [dashboard.fastnear.com](https://dashboard.fastnear.com).
