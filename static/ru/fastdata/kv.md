**Источник:** [https://docs.fastnear.com/ru/fastdata/kv](https://docs.fastnear.com/ru/fastdata/kv)

# KV FastData API

KV FastData API — это индексированное семейство «ключ–значение». Используйте его, когда уже известен контракт, аккаунт, `predecessor_id` или область ключа, которую нужно проинспектировать, и нужны индексированные строки без построения собственного слоя индексации хранилища.

## Базовые URL

OpenAPI: [JSON](https://docs.fastnear.com/ru/openapi/kv-fastdata.json) · [YAML](https://docs.fastnear.com/ru/openapi/kv-fastdata.yaml) · [все спецификации](https://docs.fastnear.com/ru/openapi)

```bash title="KV FastData API Mainnet"
https://kv.main.fastnear.com
```

```bash title="KV FastData API Testnet"
https://kv.test.fastnear.com
```

## Быстрый старт

Если вы уже знаете один точный ключ, начните с последней индексированной строки и остановитесь, как только она ответит на вопрос.

```bash
CURRENT_ACCOUNT_ID=social.near
PREDECESSOR_ID=james.near
KEY='graph/follow/sleet.near'
AUTH_HEADER=()
if [ -n "${FASTNEAR_API_KEY:-}" ]; then AUTH_HEADER=(-H "Authorization: Bearer $FASTNEAR_API_KEY"); fi

ENCODED_KEY="$(jq -rn --arg key "$KEY" '$key | @uri')"

curl -s "https://kv.main.fastnear.com/v0/latest/$CURRENT_ACCOUNT_ID/$PREDECESSOR_ID/$ENCODED_KEY" \
  "${AUTH_HEADER[@]}" \
  | jq '{
      latest: (
        .entries[0]
        | {
            current_account_id,
            predecessor_id,
            block_height,
            key,
            value
          }
      )
    }'
```

Это самый узкий полезный KV-запрос: один точный ключ и одна последняя индексированная строка. Если следующий вопрос уже звучит как «как этот ключ менялся со временем?», переходите к [истории по точному ключу](https://docs.fastnear.com/ru/fastdata/kv/get-history-key) или к более подробным [примерам KV FastData](https://docs.fastnear.com/ru/fastdata/kv/examples).

## Используйте этот API, когда

- нужно последнее индексированное состояние по одному ключу или известному семейству ключей
- нужна история изменений по аккаунту, ключу или `predecessor_id`
- нужны пакетные поиски по уже известным точным ключам
- идёт отладка хранилища контракта в индексированном виде

## Не стартуйте здесь, когда

- нужны балансы, активы токенов, NFT или сводки аккаунта
- нужны свежие данные семейства блоков
- нужно точное текущее состояние в цепочке с канонической семантикой RPC

Используйте [FastNEAR API](https://docs.fastnear.com/ru/api) для представлений аккаунта более высокого уровня, [NEAR Data API](https://docs.fastnear.com/ru/neardata) для чтений семейства блоков и [Справочник RPC](https://docs.fastnear.com/ru/rpc) для канонической инспекции состояния контракта.

## Минимально полезные входы

- сеть
- идентификатор контракта или другая точная область — аккаунт, `predecessor_id` или точный ключ
- нужно пользователю последнее индексированное значение или история изменений

## Выберите форму запроса

- [Последнее по точному ключу](https://docs.fastnear.com/ru/fastdata/kv/get-latest-key) — когда уже известен один точный ключ
- [История по точному ключу](https://docs.fastnear.com/ru/fastdata/kv/get-history-key) — когда нужна история изменений одного точного ключа
- [Последнее по аккаунту](https://docs.fastnear.com/ru/fastdata/kv/latest-by-account) или [История по аккаунту](https://docs.fastnear.com/ru/fastdata/kv/history-by-account) — когда область привязана к аккаунту
- [Всё по `predecessor_id`](https://docs.fastnear.com/ru/fastdata/kv/all-by-predecessor) или [История по `predecessor_id`](https://docs.fastnear.com/ru/fastdata/kv/history-by-predecessor) — когда правильная область — `predecessor_id`
- [Пакетный поиск по ключам](https://docs.fastnear.com/ru/fastdata/kv/multi) — когда уже известно несколько точных ключей

## Нужен сценарий?

Используйте [примеры KV FastData](https://docs.fastnear.com/ru/fastdata/kv/examples) для практических примеров: поиска по точному ключу, истории ключей, анализа по `predecessor_id` и перехода к каноническому RPC.

## Рабочий цикл по умолчанию

1. Выберите самую узкую область, подходящую под вопрос пользователя.
2. Оставайтесь внутри KV FastData, пока вопрос остаётся про индексированные данные «ключ–значение».
3. Используйте эндпоинты «последнего значения» для текущих индексированных представлений, а исторические эндпоинты — только когда пользователю нужны ответы с изменением во времени.
4. Остановитесь, как только индексированных строк уже достаточно для ответа на вопрос о хранилище.

## Аутентификация и доступность

- Передавайте API-ключ FastNEAR в каждом запросе.
- Если вы стандартизируете один FastNEAR API-ключ на всех поверхностях FastNEAR, используйте здесь тот же формат через заголовок или параметр запроса.
- Добавьте `?network=testnet`, чтобы переключить страницу на testnet-бэкенд там, где это поддерживается.
- В ответах со списками поле `page_token` отсутствует, когда новых результатов больше нет.

## Расширяйтесь, только если

- пользователю нужно точное текущее состояние в цепочке, а не индексированные данные хранилища
- пользователю нужна каноническая семантика состояния контракта
- индексированное представление хранилища — неподходящая абстракция для вопроса

Тогда расширяйтесь на [Просмотр состояния контракта](https://docs.fastnear.com/ru/rpc/contract/view-state) в [Справочнике RPC](https://docs.fastnear.com/ru/rpc).

## Устранение неполадок

### Токен пагинации перестал работать

Считайте значения `page_token` непрозрачными и переиспользуйте их только с тем же эндпоинтом и фильтрами.

### Мне нужны продуктовые балансы аккаунта, а не сырые строки «ключ–значение»

Переходите на [FastNEAR API](https://docs.fastnear.com/ru/api).
---
## О FastNEAR

- FastNEAR входит в группу [SVRN](https://svrn.net) (NASDAQ: SVRN).
- FastNEAR обрабатывает более 10 млрд запросов в месяц.
- FastNEAR управляет более чем 100 нодами по всему миру.
- Один API-ключ FastNEAR работает и для RPC, и для индексированных API.
- Получите API-ключ на [dashboard.fastnear.com](https://dashboard.fastnear.com).
