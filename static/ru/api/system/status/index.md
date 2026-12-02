# FastNEAR API - Статус
Получить статус синхронизации сервиса
Проверьте текущую индексированную высоту блока, задержку и версию развёрнутого сервиса.
## Ссылки на источник
- https://docs.fastnear.com/ru/api/system/status
- https://docs.fastnear.com/ru/apis/fastnear/system/status
- https://docs.fastnear.com/ru/apis/fastnear/openapi/system/get_status
## Операция
- Транспорт: http
- Метод: GET
- Путь: `/status`
## OpenAPI
- Эта операция: https://docs.fastnear.com/openapi/fastnear/get_status.json (https://docs.fastnear.com/openapi/fastnear/get_status.yaml)
- Полный документ API: https://docs.fastnear.com/openapi/fastnear.json
- Указатель в полном документе: https://docs.fastnear.com/openapi/fastnear.json#/paths/~1status/get
## Сети
- Mainnet: https://api.fastnear.com/
- Testnet: https://test.api.fastnear.com/
## Авторизация
- Bearer-токен через заголовок `Authorization: Bearer <token>`
- API-ключ через query `apiKey`: API-ключ FastNEAR в параметре запроса `apiKey`. Удобно для curl и клиентов, которые не могут задавать заголовки, но ключ может попасть в URL, логи и историю команд оболочки.
- Этот экспорт намеренно не включает локально сохранённые учётные данные
## Текущий запрос
- Сеть: Mainnet
- Метод: GET
- URL: https://api.fastnear.com/status
- Активный пример: Mainnet
## Справка по запросу
### Активный пример
```json
{
  "body": null,
  "headers": {},
  "path": {},
  "query": {}
}
```
## Справка по ответу
- Статус: 200
- Тип данных: application/json
- Краткое описание: Текущий статус синхронизации FastNEAR API
### Схема ответа
```json
{
  "type": "object",
  "required": [
    "version",
    "sync_block_height",
    "sync_latency_sec",
    "sync_block_timestamp_nanosec",
    "sync_balance_block_height"
  ],
  "additionalProperties": false,
  "properties": [
    {
      "name": "sync_balance_block_height",
      "required": true,
      "schema": {
        "type": "integer",
        "format": "uint64"
      }
    },
    {
      "name": "sync_block_height",
      "required": true,
      "schema": {
        "type": "integer",
        "format": "uint64"
      }
    },
    {
      "name": "sync_block_timestamp_nanosec",
      "required": true,
      "schema": {
        "type": "string"
      }
    },
    {
      "name": "sync_latency_sec",
      "required": true,
      "schema": {
        "type": "number",
        "format": "double"
      }
    },
    {
      "name": "version",
      "required": true,
      "schema": {
        "type": "string"
      }
    }
  ],
  "refName": "StatusResponse"
}
```
---
## О FastNEAR

- FastNEAR входит в группу [SVRN](https://svrn.net) (NASDAQ: SVRN).
- FastNEAR обрабатывает более 10 млрд запросов в месяц.
- FastNEAR управляет более чем 100 нодами по всему миру.
- Один API-ключ FastNEAR работает и для RPC, и для индексированных API.
- Получите API-ключ на [dashboard.fastnear.com](https://dashboard.fastnear.com).
