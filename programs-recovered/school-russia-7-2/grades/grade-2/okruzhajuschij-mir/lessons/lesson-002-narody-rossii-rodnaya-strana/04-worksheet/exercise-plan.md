# Exercise Plan okruzhajuschij-mir-g2-l-0002 — Народы России. Родная страна

> Автор: `exercise-content-designer`, по скелету от `worksheet-instructional-designer`.
> Машиночитаемая версия (обязательна): `exercises.json` по схеме `schemas/exercise.schema.json`.
> Создается ДО фактического текста заданий — см. `docs/production/WORKSHEET_STANDARD.md`. Каждое задание отвечает на вопрос «ЗАЧЕМ ЭТО ЗАДАНИЕ НУЖНО В ЭТОМ УРОКЕ?» — если ответа нет, задание удаляется.

| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_block |
|---|---|---|---|---|---|---|---|---|---|---|
| OMG2L0002-E001 | obj-tradition-concept-examples | people-tradition-matching | practice | match | recognition | intro | example-provided | 70s | соединение линией народ↔традиция (3 пары) | scene-04-task-attempt-1 |
| OMG2L0002-E002 | obj-tradition-concept-examples | tradition-object-tracing | reinforce | draw | application | intro | visual-support | 60s | обведение по контуру оленьей упряжки | scene-07-task-attempt-2 |
| OMG2L0002-E003 | obj-state-language-russian | tradition-and-language-synthesis | check | match | synthesis | core | example-provided | 60s | соединение линией 2 традиции + пара «народы↔язык» | scene-09-task-attempt-3 |

## Почему именно эти три задания

**Задание 1 (соединение народ↔традиция, 3 пары).** Ребёнок только что услышал 2–3 примера традиций (русские, татары и башкиры, чуваши) — задание сразу проверяет, что конкретное название народа удержалось в связке именно со своей традицией, а не осталось изолированным фактом (`correctional_development_focus` п.1: ограничение числа примеров + жёсткая привязка «картинка + название народа»). Роль `practice`.

**Задание 2 (обведение оленьей упряжки).** Меняет модальность (соединение → обведение) и вводит пятый народ (чукчи) отдельно от первой тройки — не повторяет механику задания 1 (`exercise_type`/`cognitive_operation` разные: match/recognition vs draw/application), что оставляет задачу разнообразной, при этом закрепляет тот же принцип «один народ — одна традиция». Роль `reinforce`, идёт сразу после физкультминутки, посвящённой именно этому переходу к чукчам.

**Задание 3 (2 традиции + пара «народы России↔русский язык»).** Не просто повтор задания 1 — здесь впервые появляется ОБОБЩАЮЩАЯ пара (не конкретный народ, а «народы России» целиком ↔ государственный язык), которая отвечает на 3-ю цель урока и на `correctional_development_focus` п.2 (явный отдельный шаг обобщения от частных примеров к общему выводу). cognitive_operation `synthesis` — качественно отличается от `recognition` в задании 1, не механический дубль.

Все три задания напрямую упомянуты в `worksheet_link` сцен script.data.json (scene-04/07/09) — соответствуют содержанию и порядку сценария.

Статус: `lesson.json.qa.gates.EXERCISE_PLAN_READY`.
