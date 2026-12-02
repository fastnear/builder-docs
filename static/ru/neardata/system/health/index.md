# NEAR Data API - Состояние
Проверить состояние сервиса
Проверьте работоспособность сервиса NEAR Data — возвращает `{status: ok}` при успехе, ошибку при проблемах.
## Ссылки на источник
- https://docs.fastnear.com/ru/neardata/system/health
- https://docs.fastnear.com/ru/apis/neardata/system/health
- https://docs.fastnear.com/ru/apis/neardata/openapi/system/get_health
## Операция
- Транспорт: http
- Метод: GET
- Путь: `/health`
## OpenAPI
- Эта операция: https://docs.fastnear.com/openapi/neardata/get_health.json (https://docs.fastnear.com/openapi/neardata/get_health.yaml)
- Полный документ API: https://docs.fastnear.com/openapi/neardata.json
- Указатель в полном документе: https://docs.fastnear.com/openapi/neardata.json#/paths/~1health/get
## Сети
- Mainnet: https://mainnet.neardata.xyz/
- Testnet: https://testnet.neardata.xyz/
## Авторизация
- API-ключ через query `apiKey`: Необязательный API-ключ подписки FastNEAR. Неверные значения могут вернуть `401` до обработки перенаправления.
- Этот экспорт намеренно не включает локально сохранённые учётные данные
## Текущий запрос
- Сеть: Mainnet
- Метод: GET
- URL: https://mainnet.neardata.xyz/health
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
### Параметры запроса

- `apiKey` (query, string): Необязательный API-ключ подписки FastNEAR. Неверные значения могут вернуть `401` до обработки перенаправления.

## Справка по ответу
- Статус: 200
- Тип данных: application/json
- Краткое описание: Поле состояния сервиса
### Схема ответа
```json
{
  "type": "object",
  "required": [
    "статус"
  ],
  "additionalProperties": false,
  "properties": [
    {
      "name": "статус",
      "required": true,
      "schema": {
        "type": "string"
      }
    }
  ],
  "refName": "HealthResponse"
}
```
---
## О FastNEAR

- FastNEAR входит в группу [SVRN](https://svrn.net) (NASDAQ: SVRN).
- FastNEAR обрабатывает более 10 млрд запросов в месяц.
- FastNEAR управляет более чем 100 нодами по всему миру.
- Один API-ключ FastNEAR работает и для RPC, и для индексированных API.
- Получите API-ключ на [dashboard.fastnear.com](https://dashboard.fastnear.com).
