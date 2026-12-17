# Транзакции API - Транзакции по хешу
Получить транзакции по хешу
Получите до 20 индексированных транзакций по хешу в одном запросе.
## Ссылки на источник
- https://docs.fastnear.com/ru/tx/transactions
- https://docs.fastnear.com/ru/apis/transactions/v0/transactions
- https://docs.fastnear.com/ru/apis/transactions/openapi/transactions/get_transactions
## Операция
- Транспорт: http
- Метод: POST
- Путь: `/v0/transactions`
## OpenAPI
- Эта операция: https://docs.fastnear.com/openapi/transactions/get_transactions.json (https://docs.fastnear.com/openapi/transactions/get_transactions.yaml)
- Полный документ API: https://docs.fastnear.com/openapi/transactions.json
- Указатель в полном документе: https://docs.fastnear.com/openapi/transactions.json#/paths/~1v0~1transactions/post
## Сети
- Mainnet: https://tx.main.fastnear.com/
- Testnet: https://tx.test.fastnear.com/
## Авторизация
- Не указано
## Текущий запрос
- Сеть: Mainnet
- Метод: POST
- URL: https://tx.main.fastnear.com/v0/transactions
- Активный пример: Mainnet
### Тело запроса
```json
{
  "tx_hashes": [
    "FDrh13CdfGPXsmwUpZLfkZCoXWfpQmaFGj4zYWc1qfh",
    "Eq1a46bynaBAjoSxd2XGWdCxkZdrMvN9jMZVdZfPSjM5"
  ]
}
```
## Справка по запросу
### Активный пример
```json
{
  "body": {
    "tx_hashes": [
      "FDrh13CdfGPXsmwUpZLfkZCoXWfpQmaFGj4zYWc1qfh",
      "Eq1a46bynaBAjoSxd2XGWdCxkZdrMvN9jMZVdZfPSjM5"
    ]
  },
  "headers": {},
  "path": {},
  "query": {}
}
```
### Входные данные
- `tx_hashes` (body, обязательный, array): Up to 20 base58-encoded transaction hashes to fetch in one request.
### Схема запроса
```json
{
  "type": "object",
  "required": [
    "tx_hashes"
  ],
  "additionalProperties": false,
  "properties": [
    {
      "name": "tx_hashes",
      "required": true,
      "schema": {
        "type": "array",
        "description": "Up to 20 base58-encoded transaction hashes to fetch in one request.",
        "items": {
          "type": "string"
        }
      }
    }
  ],
  "refName": "TxInput"
}
```
## Справка по ответу
- Статус: 200
- Тип данных: application/json
- Краткое описание: Найденные транзакции
### Схема ответа
```json
{
  "type": "object",
  "required": [
    "transactions"
  ],
  "additionalProperties": false,
  "properties": [
    {
      "name": "transactions",
      "required": true,
      "schema": {
        "type": "array",
        "items": {
          "type": "object",
          "additionalProperties": true
        }
      }
    }
  ],
  "refName": "TransactionsResponse"
}
```
---
## О FastNEAR

- FastNEAR входит в группу [SVRN](https://svrn.net) (NASDAQ: SVRN).
- FastNEAR обрабатывает более 10 млрд запросов в месяц.
- FastNEAR управляет более чем 100 нодами по всему миру.
- Один API-ключ FastNEAR работает и для RPC, и для индексированных API.
- Получите API-ключ на [dashboard.fastnear.com](https://dashboard.fastnear.com).
