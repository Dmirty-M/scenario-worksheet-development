# Технические проверки — matematika-g1-l-9027 (реальный урок 27)

Дата прогона: 2026-09-17. Все результаты ниже — реальные запуски скриптов.

## `node scripts/check-timing.mjs`
```
TOTAL_TARGET:        46:00 (2760s)
TOTAL_CALCULATED:    46:00 (2760s)
TEACHER_SPEECH:      29:55
STUDENT_ACTIVITY:    04:20
WORKSHEET (script):  06:40
WORKSHEET (exercises estimate): 06:40 -> PASS
PAUSES:              02:15
TRANSITIONS:         02:35
DELTA_FROM_TARGET:   +00:00
RESULT:              PASS
```
→ `FINAL_TIMING_PASS`, `TIMING_PLAN_READY`, `WORKSHEET_TIMING_PASS` = PASSED.

## `node scripts/check-lesson-structure.mjs`
```
Этапы найдены: greeting 1, explanation 1, task_attempt 3, task_review 3,
               physical_break 1, vocabulary 0, summary 1, homework 1
Заданий в листе: 3 (лимит класса: 3)
Ошибок не найдено.
RESULT: PASS
```
→ `LESSON_STRUCTURE_PASS`, `EXERCISE_COUNT_LIMIT_PASS`, `VOCABULARY_BLOCK_PASS` = PASSED.

## `node scripts/check-duplicates.mjs --global`
```
Проверено 3 заданий (сопоставлено с 73 записями, scope=lesson+global_registry).
△ SEMANTIC_DUPLICATE: L9027-E001 ↔ L9027-E002 ↔ L9027-E003
    объяснено (justified_repetition): L9027-E002, L9027-E003
```
`MECHANICAL_DUPLICATE` не возник. Отдельно проверено вручную против реального урока 26 (пара к этому уроку): совпадающих `exercise_type` в одинаковой роли нет — на уроке 26 задания идут в порядке example-figures / fill-in-box / draw, здесь match / example-figures / fill-in-box, причём `example-figures` используется для ОБРАТНОЙ операции (деление фигуры вместо счёта её частей), а `fill-in-box` — для поиска недостающей части вместо записи целого. → `EXERCISE_DIVERSITY_PASS`, `EXERCISE_NOVELTY_PASS` = PASSED.

## Визуальная проверка PDF
`output/pdf/school-russia-7-2/grade-1/matematika/lesson-016-repeat-.../worksheet.pdf` — 1 страница A4, все 4 блока помещаются без обрезки. Печатный номер — «Лист 27» / «Урок 27» (флаг `--display-lesson-number 27`), подписи «АООП ЗПР (вариант N)» нет. Цифры строки прописи 5-4-3-2-1 отрисовываются полностью (после исправления `DIGIT_PATHS['5']` в общем шаблоне, см. QA-отчёт урока 26).

Подписи фигур задания 2 намеренно короткие («1», «2», «3»): подпись рендерится шириной ровно по фигуре, а под узкой фигурой 2 (10 мм) текст «фигура 2» перенёсся бы на вторую строку.

## Что НЕ проверялось
Формальные многоагентные гейты GATE 1, 3–12, а также `OVZ_CONTENT_REVIEW_PASS`, `EXERCISE_CONTENT_PASS`, `ANSWER_KEY_PASS`, `ACTIVITY_BALANCE_PASS` — честно оставлены `NOT_STARTED` в `lesson.json.qa.gates`.
