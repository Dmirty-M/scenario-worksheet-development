# Exercise Plan matematika-g3-l-0006 — Входная контрольная работа

> worksheet-instructional-designer + exercise-content-designer выполнены напрямую (быстрый режим), синхронизировано 1:1 с `03-script/script.data.json` и `02-methodology/methodology.md` §1a (mathematics-expert, реальный Agent-tool проход). Заменяет более раннюю orphan-версию файла на диске (не отражённую в lesson.json).

| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_ref |
|---|---|---|---|---|---|---|---|---|---|---|
| L006-E001 | Проверить сложение/вычитание в пределах 100 с переходом через разряд | computation-addition-subtraction-100 | check | compute-column | computation | intro | example-provided | 100с | вычислить столбиком | scene-03a |
| L006-E002 | Проверить сравнение чисел и выражений | comparison-numbers-100 | check | compare-sign | comparison | core | example-provided | 85с | поставить знак >,<,= | scene-05a |
| L006-E003 | Проверить нахождение неизвестного компонента (все 3 вида) | find-unknown-component | check | fill-in-box | application | core | example-provided | 95с | вписать число в окошко | scene-06a |
| L006-E004 | Проверить решение текстовой задачи в 1 действие | word-problem-1-step | check | write-answer-structured | application | challenge | guided-steps | 110с | действие + ответ | scene-07a |

Σ estimated_time = 390с = WORKSHEET (script) 06:30 — точное совпадение (`node scripts/check-timing.mjs` → WORKSHEET_TIMING_RESULT: PASS).

## Обоснование каждого задания
- **E001** — вычислительный навык 2 класса, база для всей программы 3 класса (умножение/деление опираются на устные вычисления). 3 из 4 примеров — с переходом через разряд, минимум по рекомендации mathematics-expert §1a.
- **E002** — сравнение чисел (`matematika-g2-l-0010`) + один пример сравнения выражений через вычисление обеих частей — не новый концептуальный аппарат, композиция уже отработанных навыков (mathematics-expert §1a).
- **E003** — взаимосвязь компонентов сложения/вычитания (`matematika-g2-l-0054`…`0057`, `0099`…`0101`), по одному примеру на каждый из 3 видов (не проверять один вид трижды).
- **E004** — текстовая задача в ОДНО действие (не два) — явное решение mathematics-expert §1a: задача в 2 действия проверяла бы отдельный, уже закрытый во 2 классе навык планирования (`matematika-g2-l-0058`/`0059`), смешивать с проверкой выбора действия методически нежелательно для входной диагностики.

## Разнообразие (внутриурочная проверка)
4 задания различаются по exercise_type (compute-column / compare-sign / fill-in-box / write-answer-structured), cognitive_operation (computation / comparison / application×2) и предметному навыку — ни одна пара не совпадает по механике+содержанию. E003 и E004 оба involve "application", но разная форма ответа (число в окошке vs действие+ответ структурированной задачи) и разный когнитивный процесс (прямое применение правила vs выбор действия по смыслу текста). Подтверждено `node scripts/check-duplicates.mjs` (см. `08-qa/`).

Статус: `EXERCISE_PLAN_READY`.
