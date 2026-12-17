# RPC протокола NEAR: Вызов view-метода
Вызвать view-метод контракта
Вызовите view-метод контракта без газа и изменений состояния — чтение вычисляемых значений из логики контракта.
## Ссылки на источник
- https://docs.fastnear.com/ru/rpc/contract/call-function
- https://docs.fastnear.com/ru/rpcs/contract/call
- https://docs.fastnear.com/ru/rpcs/contract/call/other/call_function
- https://docs.fastnear.com/ru/reference/operation/call_function
## Операция
- Транспорт: json-rpc
- Метод: POST
- Путь: `/`
## OpenAPI
- Эта операция: https://docs.fastnear.com/openapi/rpc/call_function.json (https://docs.fastnear.com/openapi/rpc/call_function.yaml)
- Полный документ API: https://docs.fastnear.com/openapi/rpc.json
- Указатель в полном документе: https://docs.fastnear.com/openapi/rpc.json#/paths/~1call_function/post
## Сети
- Mainnet: https://rpc.mainnet.fastnear.com/
- Testnet: https://rpc.testnet.fastnear.com/
## Авторизация
- Bearer-токен через заголовок `Authorization: Bearer <token>`
- API-ключ через query `apiKey`: API-ключ FastNEAR в параметре запроса `apiKey`. Удобно для curl и клиентов, которые не могут задавать заголовки, но ключ может попасть в URL, логи и историю команд оболочки.
- Этот экспорт намеренно не включает локально сохранённые учётные данные
## Текущий запрос
- Сеть: Mainnet
- Финальность: final
- Эндпоинт: https://rpc.mainnet.fastnear.com/
### Тело запроса
```json
{
  "jsonrpc": "2.0",
  "id": "fastnear",
  "method": "query",
  "params": {
    "request_type": "call_function",
    "finality": "final",
    "account_id": "contract.near",
    "method_name": "get_info",
    "args_base64": "e30="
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
    "method": "query",
    "params": {
      "request_type": "call_function",
      "finality": "final",
      "account_id": "contract.near",
      "method_name": "get_info",
      "args_base64": "e30="
    }
  },
  "headers": {},
  "path": {},
  "query": {}
}
```
### Входные данные
- `account_id` (body, обязательный, string): ID аккаунта NEAR.
- `args_base64` (body, обязательный, string): Сырые аргументы метода в кодировке Base64. Контракты, работающие с JSON, обычно ожидают UTF-8-байты JSON-полезной нагрузки; пример `e30=` соответствует `{}`.
- `method_name` (body, обязательный, string): Имя view-метода контракта.
- `state_init` (body, object | object): Вызов выполняется так, будто это начальное состояние уже установлено, если у аккаунта ещё нет своего состояния.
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
          "query"
        ]
      }
    },
    {
      "name": "params",
      "required": true,
      "schema": {
        "type": "object",
        "required": [
          "request_type",
          "account_id",
          "method_name",
          "args_base64",
          "финальность"
        ],
        "properties": [
          {
            "name": "account_id",
            "required": true,
            "schema": {
              "type": "string",
              "description": "ID аккаунта NEAR"
            }
          },
          {
            "name": "args_base64",
            "required": true,
            "schema": {
              "type": "string",
              "description": "Base64-encoded argument byte array passed to the method. JSON contracts expect the UTF-8 bytes of the JSON payload (`e30=` decodes to `{}`)."
            }
          },
          {
            "name": "method_name",
            "required": true,
            "schema": {
              "type": "string",
              "description": "Name of the contract view method to invoke."
            }
          },
          {
            "name": "request_type",
            "required": true,
            "schema": {
              "type": "string",
              "enum": [
                "call_function"
              ]
            }
          },
          {
            "name": "state_init",
            "required": false,
            "schema": {
              "description": "Вызов выполняется так, будто это начальное состояние уже установлено, если у аккаунта ещё нет своего состояния.",
              "oneOf": [
                {
                  "type": "object",
                  "required": [
                    "deterministic"
                  ],
                  "properties": [
                    {
                      "name": "deterministic",
                      "required": true,
                      "schema": {
                        "type": "object",
                        "required": [
                          "код",
                          "data"
                        ],
                        "properties": [
                          {
                            "name": "код",
                            "required": true,
                            "schema": {
                              "type": "object",
                              "description": "Код глобального контракта: `{ \"hash\": \"<base58 code hash>\" }` или `{ \"account_id\": \"<account>\" }`."
                            }
                          },
                          {
                            "name": "data",
                            "required": true,
                            "schema": {
                              "type": "object",
                              "description": "Начальные записи хранилища: ключи и значения в кодировке Base64.",
                              "additionalProperties": {
                                "type": "string"
                              }
                            }
                          }
                        ]
                      }
                    }
                  ]
                },
                {
                  "type": "object",
                  "required": [
                    "universal"
                  ],
                  "properties": [
                    {
                      "name": "universal",
                      "required": true,
                      "schema": {
                        "type": "string",
                        "description": "Универсальное начальное состояние, сериализованное в Borsh, в кодировке Base64."
                      }
                    }
                  ]
                },
                {
                  "nullable": true
                }
              ]
            }
          },
          {
            "name": "финальность",
            "required": true,
            "schema": {
              "type": "string",
              "description": "Финальность блока",
              "enum": [
                "final",
                "near-final",
                "optimistic"
              ]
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
        "description": "Результат, возвращённый методом контракта",
        "required": [
          "result",
          "logs"
        ],
        "properties": [
          {
            "name": "logs",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "string"
              }
            }
          },
          {
            "name": "result",
            "required": true,
            "schema": {
              "type": "array",
              "items": {
                "type": "integer",
                "format": "uint8"
              }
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
            "name": "код",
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
