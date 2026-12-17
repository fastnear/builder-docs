# KV FastData API - Пакетный поиск по ключам
Получить последние строки для нескольких полностью квалифицированных ключей
Получите последнюю строку FastData сразу для 100 ключей в одном запросе.
## Ссылки на источник
- https://docs.fastnear.com/ru/fastdata/kv/multi
- https://docs.fastnear.com/ru/apis/kv-fastdata/v0/multi
- https://docs.fastnear.com/ru/apis/kv-fastdata/openapi/latest/multi
## Операция
- Транспорт: http
- Метод: POST
- Путь: `/v0/multi`
## OpenAPI
- Эта операция: https://docs.fastnear.com/openapi/kv-fastdata/multi.json (https://docs.fastnear.com/openapi/kv-fastdata/multi.yaml)
- Полный документ API: https://docs.fastnear.com/openapi/kv-fastdata.json
- Указатель в полном документе: https://docs.fastnear.com/openapi/kv-fastdata.json#/paths/~1v0~1multi/post
## Сети
- Mainnet: https://kv.main.fastnear.com/
- Testnet: https://kv.test.fastnear.com/
## Авторизация
- Не указано
## Текущий запрос
- Сеть: Mainnet
- Метод: POST
- URL: https://kv.main.fastnear.com/v0/multi
- Активный пример: Mainnet
### Тело запроса
```json
{
  "include_metadata": true,
  "keys": [
    "social.near/james.near/graph/follow/sleet.near",
    "social.near/james.near/graph/follow/missing"
  ]
}
```
## Справка по запросу
### Активный пример
```json
{
  "body": {
    "include_metadata": true,
    "keys": [
      "social.near/james.near/graph/follow/sleet.near",
      "social.near/james.near/graph/follow/missing"
    ]
  },
  "headers": {},
  "path": {},
  "query": {}
}
```
### Входные данные
- `include_metadata` (body, boolean): Добавить в каждую запись метаданные квитанции и подписанта.
- `keys` (body, обязательный, array): Полностью квалифицированные ключи в форме `current_account_id/predecessor_id/key`.
### Схема запроса
```json
{
  "type": "object",
  "required": [
    "keys"
  ],
  "additionalProperties": false,
  "properties": [
    {
      "name": "include_metadata",
      "required": false,
      "schema": {
        "type": "boolean",
        "description": "Включать в каждую запись метаданные квитанции и подписанта.",
        "default": false
      }
    },
    {
      "name": "keys",
      "required": true,
      "schema": {
        "type": "array",
        "description": "Полноквалифицированные ключи в форме current_account_id/predecessor_id/key.",
        "items": {
          "type": "string"
        }
      }
    }
  ],
  "refName": "MultiRequest"
}
```
## Справка по ответу
- Статус: 200
- Тип данных: application/json
- Краткое описание: Последние строки для запрошенных ключей
### Схема ответа
```json
{
  "type": "object",
  "required": [
    "entries"
  ],
  "additionalProperties": false,
  "properties": [
    {
      "name": "entries",
      "required": true,
      "schema": {
        "type": "array",
        "items": {
          "oneOf": [
            {
              "type": "object",
              "required": [
                "predecessor_id",
                "current_account_id",
                "block_height",
                "block_timestamp",
                "key",
                "value"
              ],
              "additionalProperties": false,
              "properties": [
                {
                  "name": "action_index",
                  "required": false,
                  "schema": {
                    "type": "integer",
                    "format": "uint32"
                  }
                },
                {
                  "name": "block_height",
                  "required": true,
                  "schema": {
                    "type": "integer",
                    "format": "uint64"
                  }
                },
                {
                  "name": "block_timestamp",
                  "required": true,
                  "schema": {
                    "type": "integer",
                    "format": "uint64"
                  }
                },
                {
                  "name": "current_account_id",
                  "required": true,
                  "schema": {
                    "type": "string"
                  }
                },
                {
                  "name": "key",
                  "required": true,
                  "schema": {
                    "type": "string"
                  }
                },
                {
                  "name": "predecessor_id",
                  "required": true,
                  "schema": {
                    "type": "string"
                  }
                },
                {
                  "name": "receipt_id",
                  "required": false,
                  "schema": {
                    "type": "string"
                  }
                },
                {
                  "name": "signer_id",
                  "required": false,
                  "schema": {
                    "type": "string"
                  }
                },
                {
                  "name": "tx_hash",
                  "required": false,
                  "schema": {
                    "type": "string"
                  }
                },
                {
                  "name": "value",
                  "required": true,
                  "schema": {
                    "description": "Raw JSON value as stored in FastData."
                  }
                }
              ]
            },
            {
              "enum": [
                null
              ]
            }
          ]
        }
      }
    }
  ],
  "refName": "MultiResponse"
}
```
---
## О FastNEAR

- FastNEAR входит в группу [SVRN](https://svrn.net) (NASDAQ: SVRN).
- FastNEAR обрабатывает более 10 млрд запросов в месяц.
- FastNEAR управляет более чем 100 нодами по всему миру.
- Один API-ключ FastNEAR работает и для RPC, и для индексированных API.
- Получите API-ключ на [dashboard.fastnear.com](https://dashboard.fastnear.com).
