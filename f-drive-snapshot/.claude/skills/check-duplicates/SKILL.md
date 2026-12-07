---
name: check-duplicates
description: Запускает детерминированный precheck дублей заданий (scripts/check-duplicates.mjs) + содержательную проверку exercise-diversity-controller (внутри урока) и exercise-novelty-auditor (между уроками/глобальный реестр). Использовать после готовности exercises.json, обязательно перед WORKSHEET_REVIEW завершен.
---

# /check-duplicates

## Шаги

1. Внутриурочный precheck:
   ```
   npm run check:duplicates -- <lesson-dir>
   ```
   Находит `EXACT_DUPLICATE`/`MECHANICAL_DUPLICATE`/`SEMANTIC_DUPLICATE` кандидатов по детерминированным сигнатурам (`scripts/lib/duplication.mjs`) — напр. «12+5=?» и «14+3=?» при идентичной структуре флагуются как кандидат, даже если числа разные.
2. `exercise-diversity-controller` интерпретирует находки: различает `ACCIDENTAL_DUPLICATION` (устранить) от `PEDAGOGICALLY_JUSTIFIED_REPETITION` (допустимо, фиксируется через `justified_repetition` в `exercises.json`) → `EXERCISE_DIVERSITY_PASS`.
3. Глобальная сверка:
   ```
   npm run check:duplicates -- <lesson-dir> --global
   ```
   Сравнивает с `registries/exercises/exercises-index.json` и соседними уроками раздела.
4. `exercise-novelty-auditor` выносит вердикт `PASS`/`PASS_WITH_JUSTIFIED_REPETITION`/`REVISE`/`REJECT` → `EXERCISE_NOVELTY_PASS`, и при PASS регистрирует новые задания в глобальном реестре.

## Ключевое правило
**REPETITION IS NOT AUTOMATICALLY AN ERROR.** Для детей с ОВЗ повторение может быть методически оправдано. Система борется с `ACCIDENTAL_GENERATIVE_DUPLICATION`, не с повторением как таковым — см. `docs/methodology/OVZ_CONTENT_STANDARD.md`.

## Выход
`EXERCISE_DIVERSITY_PASS` + `EXERCISE_NOVELTY_PASS` в `lesson.json.qa.gates` → следующий шаг `answer-key-reviewer`/`worksheet-html-engineer`.
