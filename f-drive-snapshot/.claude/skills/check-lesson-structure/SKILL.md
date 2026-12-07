---
name: check-lesson-structure
description: Запускает детерминированный precheck обязательной структуры урока (scripts/check-lesson-structure.mjs) — этапы, паузы 30 сек, физкультминутка, лимит заданий по классу, блок словарных слов — + независимую интерпретацию script-timing-auditor/exercise-diversity-controller/russian-language-expert. Использовать после готовности script.data.json и exercises.json, обязательно перед SCRIPT_REVIEW/WORKSHEET_REVIEW завершены. Правила — docs/production/LESSON_STRUCTURE_STANDARD.md, конфигурация — config/lesson-structure.json.
---

# /check-lesson-structure

## Шаги

1. Технический precheck:
   ```
   npm run check:structure -- <lesson-dir>
   ```
   Проверяет по `config/lesson-structure.json`: наличие и порядок обязательных этапов (`greeting → explanation → [task_attempt(N) → task_review(N)] → physical_break между заданиями 1 и 2 → … → vocabulary (только русский язык) → summary → homework`), паузу `student_response_time_seconds = 30` после каждого `task_attempt`, непустые `correct_answer`/`presenter_text` в каждом `task_review`, лимит числа заданий по классу (1/2 кл — 3, 3/4 кл — 4), совпадение числа заданий сценария и `04-worksheet/exercises.json`, наличие/отсутствие блока `vocabulary` по предмету.
2. `script-timing-auditor` интерпретирует структурные находки (последовательность этапов, паузы, физкультминутка, итоги/домашнее задание) → `LESSON_STRUCTURE_PASS` и структурную часть `VOCABULARY_BLOCK_PASS`.
3. `exercise-diversity-controller` интерпретирует находки по количеству заданий (лимит класса, совпадение со сценарием) → `EXERCISE_COUNT_LIMIT_PASS`.
4. Для уроков русского языка — `russian-language-expert` независимо сверяет содержание `lesson.json.spelling_vocabulary.words` с `registries/vocabulary/vocabulary-index.json` и исходным учебником (`sources/textbooks/russkiy-yazyk/`) → содержательная часть `VOCABULARY_BLOCK_PASS`.

## Результат интерпретации
- `PASS` → можно двигаться дальше (`SCRIPT_REVIEW`/`WORKSHEET_REVIEW`).
- `FAIL` → REJECT, возврат `lesson-script-architect`/`script-writer` (нарушение структуры/пауз) или `worksheet-instructional-designer`/`exercise-content-designer` (превышен лимит заданий), не пропускать «почти готово».
- Если `lesson.json.spelling_vocabulary.status = NOT_AVAILABLE` (нет данных в `registries/vocabulary/`) — это не повод придумать слова: см. `docs/production/LESSON_STRUCTURE_STANDARD.md` §3, эскалация аналогична `NEEDS_SOURCE`.

## Правило обратной совместимости
Уроки, чье производство начато ДО введения этого стандарта (2026-08-14), не имеют `lesson_stage` в сценах и ожидаемо получают `FAIL` с кодом `NO_LESSON_STAGE_DATA` — это не блокирует их текущий статус задним числом, ретроактивная миграция — по решению пользователя (`docs/production/LESSON_STRUCTURE_STANDARD.md` §7).

## Выход
`LESSON_STRUCTURE_PASS` + `EXERCISE_COUNT_LIMIT_PASS` (+ `VOCABULARY_BLOCK_PASS` для русского языка) в `lesson.json.qa.gates` → вклад в `GATE_6_SCRIPT`/`GATE_7_WORKSHEET`.
