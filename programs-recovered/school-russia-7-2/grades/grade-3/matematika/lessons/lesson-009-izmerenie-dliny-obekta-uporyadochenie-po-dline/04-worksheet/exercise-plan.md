# Exercise Plan matematika-g3-l-0009 — Измерение длины объекта, упорядочение по длине

> worksheet-instructional-designer + exercise-content-designer выполнены напрямую (быстрый режим), синхронизировано 1:1 с `03-script/script.data.json`.

| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_ref |
|---|---|---|---|---|---|---|---|---|---|---|
| L009-E001 | Измерять длину линейкой | measure-length-with-ruler | practice | measure-and-record | measurement | intro | example-provided | 90с | измерить + записать | scene-03a |
| L009-E002 | Упорядочивать объекты по длине | order-by-length | reinforce | order-sequence | comparison | core | visual-support | 110с | расставить по порядку | scene-05a |
| L009-E003 | Сравнивать длины, находить разность | compare-length-find-difference | check | circle-and-compute | comparison | core | example-provided | 90с | обвести + вычислить | scene-06a |
| L009-E004 | Решать задачу на длину | solve-word-problem-length | check | write-answer-structured | application | challenge | example-provided | 100с | действие + ответ | scene-07a |

Σ estimated_time = 390с = WORKSHEET (script) 06:30 — точное совпадение.

## Обоснование
- **E001** — базовый навык измерения (продолжение `matematika-g1-l-0033`/`0035`).
- **E002** — упорядочивание 4 объектов, приём «сравниваем по два» (adaptation-7-2-methodologist §3) — новый явный термин «упорядочить по длине» для 3 класса.
- **E003** — сравнение с разностью, переносит навык вычитания (`matematika-g3-l-0006`) на новую предметную область.
- **E004** — задача на длину с отношением «короче», параллель отношению «на … больше» из `matematika-g3-l-0007`, но в контексте величин, не абстрактных чисел.

## Разнообразие
4 задания используют 4 разных exercise_type (measure-and-record / order-sequence / circle-and-compute / write-answer-structured) и разные cognitive_operation (measurement / comparison×2 / application) — E002 и E003 оба "comparison", но разная механика (упорядочивание 4 объектов vs парное сравнение с вычислением разности) и разное число элементов. Подтверждено `node scripts/check-duplicates.mjs`.

Статус: `EXERCISE_PLAN_READY`.
