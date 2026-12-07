# Exercise Plan okruzhajuschij-mir-g2-l-0003 — Природные достопримечательности России. Знаменитые города и села

> Автор: `exercise-content-designer`, по скелету от `worksheet-instructional-designer`.
> Машиночитаемая версия (обязательна): `exercises.json` по схеме `schemas/exercise.schema.json`.
> Создается ДО фактического текста заданий — см. `docs/production/WORKSHEET_STANDARD.md`. Каждое задание отвечает на вопрос «ЗАЧЕМ ЭТО ЗАДАНИЕ НУЖНО В ЭТОМ УРОКЕ?» — если ответа нет, задание удаляется.

| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_block |
|---|---|---|---|---|---|---|---|---|---|---|
| OMG2L0003-E001 | obj-natural-landmarks-examples | natural-landmark-location-matching | practice | match | recognition | intro | example-provided | 60s | соединение линией место↔достопримечательность (3 пары) | scene-05-task-attempt-1 |
| OMG2L0003-E002 | obj-capital-cities-and-city-example | landmark-silhouette-tracing | reinforce | draw | application | intro | visual-support | 55s | обведение по контуру силуэта Кремля | scene-08-task-attempt-2 |
| OMG2L0003-E003 | obj-capital-cities-and-city-example | city-landmark-differentiation | check | match | comparison | core | example-provided | 60s | соединение линией город↔примета (3 пары) | scene-10-task-attempt-3 |

## Почему именно эти три задания

**Задание 1 (соединение место↔достопримечательность).** Первая практика сразу после показа карты и трёх природных объектов (белые медведи, вулканы, тайга) — проверяет, удержалась ли связка «место — что там особенного», пока объекты ещё свежи в памяти. Не про города, поэтому не пересекается по содержанию с заданиями 2–3. Роль `practice`.

**Задание 2 (обведение Кремля).** Единственное задание урока про Москву как ОБРАЗ (без истории — история отложена на урок 4, `correctional_development_focus` п.2: «сначала образ, потом история»). Меняет модальность на моторную (обведение), готовит ребёнка к заданию 3, где Кремль уже фигурирует как один из трёх опознавательных признаков городов. Роль `reinforce`.

**Задание 3 (соединение город↔примета).** Финальная проверка различения трёх городов по чётко разведённым, не пересекающимся признакам (Кремль/Красная площадь — только Москва; «город на Неве» — только Санкт-Петербург; «город на Волге» — Саратов) — прямое воплощение `correctional_development_focus` п.1 (профилактика смешения Москвы и Санкт-Петербурга). cognitive_operation `comparison` — качественно отличается от `recognition` задания 1. Роль `check`.

Про «знаменитые сёла» задания намеренно НЕ созданы: конкретных примеров сёл нет в проверенных источниках (см. lesson.json `correctional_development_focus` п.4, `provenance`) — придумывать их запрещено правилом `no-invent-curriculum`. Понятие «село» разобрано в сценарии только на уровне сравнения с «городом» (block-03), без отдельного задания по нему — задание без опоры на источник было бы педагогически неоправданным риском.

Все три задания напрямую упомянуты в `worksheet_link` сцен script.data.json (scene-05/08/10) — соответствуют содержанию и порядку сценария.

Статус: `lesson.json.qa.gates.EXERCISE_PLAN_READY`.
