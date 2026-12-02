# RPC протокола NEAR: Метрики узла
Получить метрики узла
Соберите метрики узла в Prometheus-формате для мониторинга.
## Ссылки на источник
- https://docs.fastnear.com/ru/rpc/protocol/metrics
- https://docs.fastnear.com/ru/rpcs/protocol/metrics
- https://docs.fastnear.com/ru/rpcs/protocol/metrics/other/metrics
- https://docs.fastnear.com/ru/reference/operation/metrics
## Операция
- Транспорт: json-rpc
- Метод: GET
- Путь: `/metrics`
## OpenAPI
- Эта операция: https://docs.fastnear.com/openapi/rpc/metrics.json (https://docs.fastnear.com/openapi/rpc/metrics.yaml)
- Полный документ API: https://docs.fastnear.com/openapi/rpc.json
- Указатель в полном документе: https://docs.fastnear.com/openapi/rpc.json#/paths/~1metrics/get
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
  "method": "metrics",
  "params": {}
}
```
## Справка по запросу
## Справка по ответу
- Статус: 200
- Тип данных: text/plain
- Краткое описание: Успешный ответ
### Схема ответа
```json
{
  "type": "string",
  "description": "Prometheus exposition text",
  "example": "# HELP process_cpu_seconds_total Total user and system CPU time spent in seconds.\n# TYPE process_cpu_seconds_total counter\nprocess_cpu_seconds_total 12.34"
}
```
---
## О FastNEAR

- FastNEAR входит в группу [SVRN](https://svrn.net) (NASDAQ: SVRN).
- FastNEAR обрабатывает более 10 млрд запросов в месяц.
- FastNEAR управляет более чем 100 нодами по всему миру.
- Один API-ключ FastNEAR работает и для RPC, и для индексированных API.
- Получите API-ключ на [dashboard.fastnear.com](https://dashboard.fastnear.com).
