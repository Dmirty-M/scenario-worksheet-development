# Timing Plan russkiy-yazyk-g4-l-0004 — Основа слова

## Ключевое правило
`TARGET_LESSON_DURATION = 45 минут`. Учитывает речь + обдумывание + ответ + работу с листом + переходы + проверку + рефлексию, не только речь ведущего.

## Обязательная структура (v1.0, `docs/production/LESSON_STRUCTURE_STANDARD.md`)
Блоки сгруппированы по `lesson_stage`: `greeting → explanation×3 → [task_attempt+task_review]×3 (физкультминутка между заданием 1 и 2) → summary → homework`.

## Блоки

| block_id | время | длительность | назначение | activity_type | lesson_stage | речь | деятельность ученика | лист | пауза | переход |
|---|---|---|---|---|---|---|---|---|---|---|
| block-01 | 00:00–02:00 | 120с | Поприветствовать, настроить на тему | explanation | greeting | 100 | 0 | 0 | 0 | 20 |
| block-02 | 02:00–07:00 | 300с | Повторить части слова из урока 3 | question | explanation | 130 | 140 | 0 | 30 | 0 |
| block-03 | 07:00–15:00 | 480с | Ввести понятие «основа слова» и «нулевое окончание» | explanation | explanation | 370 | 0 | 0 | 20 | 0 |
| block-04 | 15:00–23:00 | 480с | Совместно найти основу и окончание ещё в одном слове | practice | explanation | 170 | 260 | 0 | 50 | 0 |
| block-06a | 23:00–28:03 | 303с | Обратиться к рабочему листу и сформулировать задание 1 | student_action | task_attempt | 23 | 0 | 280 | 0 | 0 |
| block-06b | 28:03–29:43 | 100с | Проверить задание 1: разбор правильного ответа и логики решения | checking | task_review | 50 | 10 | 0 | 0 | 0 |
| block-05 | 29:43–31:43 | 120с | Отдых для глаз и рук | transition | physical_break | 40 | 0 | 0 | 80 | 0 |
| block-06c | 31:43–35:46 | 243с | Обратиться к рабочему листу и сформулировать задание 2 | student_action | task_attempt | 23 | 0 | 220 | 0 | 0 |
| block-06d | 35:46–37:26 | 100с | Проверить задание 2: разбор правильного ответа и логики решения | checking | task_review | 50 | 10 | 0 | 0 | 0 |
| block-06e | 37:26–40:20 | 174с | Обратиться к рабочему листу и сформулировать задание 3 | student_action | task_attempt | 24 | 0 | 150 | 0 | 0 |
| block-06f | 40:20–42:00 | 100с | Проверить задание 3: разбор правильного ответа и логики решения | checking | task_review | 50 | 10 | 0 | 0 | 0 |
| block-08a | 42:00–43:40 | 100с | Подвести итог урока — закрепить, что именно узнал ребёнок на этом уроке | reflection | summary | 80 | 20 | 0 | 0 | 0 |
| block-08b | 43:40–45:00 | 80с | Объявить домашнее задание, связанное с темой урока, и попрощаться | explanation | homework | 80 | 0 | 0 | 0 | 0 |

## Сводка
| Категория | Итого |
|---|---|
| TOTAL | 2700с (45:00) |
| TEACHER (речь) | 1190с (19:50) |
| STUDENT (мышление+ответ) | 450с (07:30) |
| WORKSHEET | 650с (10:50) |
| PAUSE | 180с (03:00) |
| TRANSITIONS | 20с (00:20) |

Статус: `TIMING_PLAN_READY` — план синхронизирован со script.data.json после миграции под `docs/production/LESSON_STRUCTURE_STANDARD.md` (2026-08-14). `LESSON_STRUCTURE_PASS`/`EXERCISE_COUNT_LIMIT_PASS` = PASSED (`scripts/check-lesson-structure.mjs`), `VOCABULARY_BLOCK_PASS` = FAILED (нет источника, см. `SOURCES_REQUIRED.md`).
