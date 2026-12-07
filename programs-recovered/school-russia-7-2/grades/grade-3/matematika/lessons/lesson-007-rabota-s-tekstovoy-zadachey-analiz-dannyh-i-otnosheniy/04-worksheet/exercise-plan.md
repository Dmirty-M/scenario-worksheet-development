# Exercise Plan matematika-g3-l-0007 — Работа с текстовой задачей: анализ данных и отношений, представление текста на модели

> worksheet-instructional-designer + exercise-content-designer выполнены напрямую (быстрый режим), синхронизировано 1:1 с `03-script/script.data.json`.

| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_ref |
|---|---|---|---|---|---|---|---|---|---|---|
| L007-E001 | Выделять Дано/Надо узнать в тексте | identify-given-and-question | practice | fill-in-table | analysis | intro | example-provided | 95с | заполнить таблицу | scene-03a |
| L007-E002 | Представлять текст задачи схемой часть-часть-целое | build-part-part-whole-schema | reinforce | fill-in-schema | representation | core | visual-support | 85с | вписать числа в схему | scene-05a |
| L007-E003 | Решать задачу с отношением «на … больше» | solve-word-problem-relation-more | check | write-answer-structured | application | core | example-provided | 100с | действие + ответ | scene-06a |
| L007-E004 | Оценивать истинность утверждения об отношении величин | evaluate-relation-statement | check | true-false | judgement | challenge | example-provided | 70с | отметить верно/неверно | scene-07a |

Σ estimated_time = 350с = WORKSHEET (script) 05:50 — точное совпадение.

## Обоснование
- **E001+E002** — одна и та же задача A (наклейки), разобранная сначала аналитически (Дано/Надо узнать), затем модельно (схема) — прогрессия «понять → представить», не повтор одного и того же умения.
- **E003+E004** — задача B (деревья) с отношением «на … больше»: сначала решение (вычисление), потом проверка понимания отношения через оценку утверждений — прогрессия «применить → осмыслить».

## Разнообразие (внутриурочная проверка)
4 задания используют 4 разных exercise_type (fill-in-table / fill-in-schema / write-answer-structured / true-false) и 4 разные cognitive_operation (analysis / representation / application / judgement) — ни одна пара не совпадает по механике. E001 и E002 работают с одной и той же задачей A по содержанию, но с принципиально разной формой ответа и целью (анализ текста vs построение модели) — не MECHANICAL_DUPLICATE. Подтверждено `node scripts/check-duplicates.mjs` (см. `08-qa/`).

Статус: `EXERCISE_PLAN_READY`.
