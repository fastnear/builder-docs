# KV FastData API - История по вызывающему аккаунту
Получить историю записей «ключ-значение» для одного вызывающего аккаунта и контракта
Получите исторические строки FastData для одного вызывающего аккаунта и целевого аккаунта.
## Ссылки на источник
- https://docs.fastnear.com/ru/fastdata/kv/history-by-predecessor
- https://docs.fastnear.com/ru/apis/kv-fastdata/v0/history_by_predecessor
- https://docs.fastnear.com/ru/apis/kv-fastdata/openapi/history/history_by_predecessor
## Операция
- Транспорт: http
- Метод: POST
- Путь: `/v0/history/{current_account_id}/{predecessor_id}`
## OpenAPI
- Эта операция: https://docs.fastnear.com/openapi/kv-fastdata/history_by_predecessor.json (https://docs.fastnear.com/openapi/kv-fastdata/history_by_predecessor.yaml)
- Полный документ API: https://docs.fastnear.com/openapi/kv-fastdata.json
- Указатель в полном документе: https://docs.fastnear.com/openapi/kv-fastdata.json#/paths/~1v0~1history~1%7Bcurrent_account_id%7D~1%7Bpredecessor_id%7D/post
## Сети
- Mainnet: https://kv.main.fastnear.com/
- Testnet: https://kv.test.fastnear.com/
## Авторизация
- Не указано
## Текущий запрос
- Сеть: Mainnet
- Метод: POST
- URL: https://kv.main.fastnear.com/v0/history/social.near/james.near
- Активный пример: Mainnet
### Тело запроса
```json
{
  "asc": false,
  "include_metadata": true,
  "key_prefix": "graph/follow/",
  "limit": 50
}
```
## Справка по запросу
### Активный пример
```json
{
  "body": {
    "asc": false,
    "include_metadata": true,
    "key_prefix": "graph/follow/",
    "limit": 50
  },
  "headers": {},
  "path": {
    "current_account_id": "social.near",
    "predecessor_id": "james.near"
  },
  "query": {}
}
```
### Входные данные
- `current_account_id` (путь, обязательный, string): Аккаунт контракта, для которого были записаны ключи FastData.
- `predecessor_id` (путь, обязательный, string): Вызывающий аккаунт, который записал ключи FastData.
- `asc` (body, boolean): Сортировать результаты истории по возрастанию. По умолчанию сначала идут новые записи.
- `include_metadata` (body, boolean): Добавить в каждую запись метаданные квитанции и подписанта.
- `key` (body, string): Точный фильтр по ключу. Нельзя использовать вместе с `key_prefix`.
- `key_prefix` (body, string): Фильтр по префиксу для совпадения пространств имён ключей.
- `limit` (body, integer): Maximum number of entries to return in one page (1–200, default 50).
- `page_token` (body, string): Непрозрачный токен страницы из предыдущего ответа с тем же эндпоинтом и набором фильтров.
### Схема запроса
```json
{
  "type": "object",
  "additionalProperties": false,
  "properties": [
    {
      "name": "asc",
      "required": false,
      "schema": {
        "type": "boolean",
        "description": "Сортировать по возрастанию для эндпоинтов истории. По умолчанию — от новых к старым.",
        "default": false
      }
    },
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
      "name": "key",
      "required": false,
      "schema": {
        "type": "string",
        "description": "Фильтр по точному ключу. Взаимно исключающий с `key_prefix`."
      }
    },
    {
      "name": "key_prefix",
      "required": false,
      "schema": {
        "type": "string",
        "description": "Фильтр по префиксу для сопоставления пространств имён ключей."
      }
    },
    {
      "name": "limit",
      "required": false,
      "schema": {
        "type": "integer",
        "description": "Maximum number of entries to return in one page (1–200, default 50).",
        "format": "int32"
      }
    },
    {
      "name": "page_token",
      "required": false,
      "schema": {
        "type": "string",
        "description": "Непрозрачный токен страницы из предыдущего ответа того же эндпоинта и набора фильтров."
      }
    }
  ],
  "refName": "QueryRequest"
}
```
### Параметры пути

- `current_account_id` (путь, обязательный, string): Аккаунт контракта, для которого были записаны ключи FastData.
- `predecessor_id` (путь, обязательный, string): Вызывающий аккаунт, который записал ключи FastData.

## Справка по ответу
- Статус: 200
- Тип данных: application/json
- Краткое описание: Исторические строки для выбранного вызывающего аккаунта и аккаунта контракта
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
          ],
          "refName": "KvEntry"
        }
      }
    },
    {
      "name": "page_token",
      "required": false,
      "schema": {
        "type": "string",
        "description": "Opaque pagination cursor for the next page. Absent when there are no more results."
      }
    }
  ],
  "refName": "ListResponse"
}
```
---
## О FastNEAR

- FastNEAR входит в группу [SVRN](https://svrn.net) (NASDAQ: SVRN).
- FastNEAR обрабатывает более 10 млрд запросов в месяц.
- FastNEAR управляет более чем 100 нодами по всему миру.
- Один API-ключ FastNEAR работает и для RPC, и для индексированных API.
- Получите API-ключ на [dashboard.fastnear.com](https://dashboard.fastnear.com).
