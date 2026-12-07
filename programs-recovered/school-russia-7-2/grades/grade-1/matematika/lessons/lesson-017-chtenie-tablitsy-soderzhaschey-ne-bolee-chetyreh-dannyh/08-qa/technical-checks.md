# Технические проверки — matematika-g1-l-0017 (реальный урок 28)

Дата прогона: 2026-09-17. Все результаты ниже — реальные запуски скриптов.

## `node scripts/check-timing.mjs`
```
TOTAL_TARGET:        46:00 (2760s)
TOTAL_CALCULATED:    46:00 (2760s)
TEACHER_SPEECH:      29:45
STUDENT_ACTIVITY:    04:25
WORKSHEET (script):  06:35
WORKSHEET (exercises estimate): 06:35 -> PASS
PAUSES:              02:20
TRANSITIONS:         02:40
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
△ SEMANTIC_DUPLICATE: L017-E001 ↔ L017-E002 ↔ L017-E003
    объяснено (justified_repetition): L017-E002, L017-E003
```
`MECHANICAL_DUPLICATE` не возник — три разных `exercise_type` (read-table-answer / sort-into-frames / true-false) и три разные операции. Семантический кластер — следствие сознательного решения: все три задания работают с ОДНОЙ таблицей, чтобы ребёнок осваивал способ чтения, а не запоминал новые данные. → `EXERCISE_DIVERSITY_PASS`, `EXERCISE_NOVELTY_PASS` = PASSED.

## Ручная проверка ограничений программы
Прочитаны целиком `script.data.json`, `exercises.json`, `content.json`:
- знаки `>`, `<`, `=` не встречаются нигде — по КТП вводятся на позиции 21 (позже этого урока);
- вычитание и оборот «на сколько больше» не используются — позиция 63;
- все числа — в пределах 5, то есть в пределах цифр, которые ребёнок умеет писать;
- демонстрационная таблица объяснения (Шишки 3, Жёлуди 1) не совпадает с таблицей листа (Яблоки 2, Груши 5, Сливы 4, Лимоны 1).

## Визуальная проверка PDF
`output/pdf/.../lesson-017-.../worksheet.pdf` — 1 страница A4, все 4 блока помещаются без обрезки, футер на месте. Таблица отрендерена настоящей HTML-таблицей с заголовками столбцов (`table_columns`), а не текстовым списком. Печатный номер — «Лист 28» / «Урок 28» (`--display-lesson-number 28`), подписи «АООП ЗПР (вариант N)» нет.

## Что НЕ проверялось
Формальные многоагентные гейты GATE 1, 3–12, а также `OVZ_CONTENT_REVIEW_PASS`, `EXERCISE_CONTENT_PASS`, `ANSWER_KEY_PASS`, `ACTIVITY_BALANCE_PASS` — честно оставлены `NOT_STARTED` в `lesson.json.qa.gates`.
