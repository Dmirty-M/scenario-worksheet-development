# Технические проверки — matematika-g1-l-0016 (реальный урок 26)

Дата прогона: 2026-09-17. Все результаты ниже — реальные запуски скриптов, не оценка «на глаз».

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
Длительность 46:00 — выше пола 45:00 (`scripts/lib/timing.mjs` DRAFT_RANGE 2700–2880). → `FINAL_TIMING_PASS`, `TIMING_PLAN_READY`, `WORKSHEET_TIMING_PASS` = PASSED.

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
△ SEMANTIC_DUPLICATE: L016-E001 ↔ L016-E002 ↔ L016-E003
    объяснено (justified_repetition): L016-E002, L016-E003
```
`MECHANICAL_DUPLICATE` не возник — все три задания используют РАЗНЫЕ `exercise_type` (example-figures / fill-in-box / draw) и разные когнитивные операции. Единственный семантический кластер — общая тема урока, полностью покрыт полями `justified_repetition`. → `EXERCISE_DIVERSITY_PASS`, `EXERCISE_NOVELTY_PASS` = PASSED.

## Визуальная проверка PDF
`output/pdf/school-russia-7-2/grade-1/matematika/lesson-016-.../worksheet.pdf` — 1 страница A4, все 4 блока листа помещаются без обрезки, футер на месте. Печатный номер листа — «Лист 26» / «Урок 26» (флаг `--display-lesson-number 26`), подписи «АООП ЗПР (вариант N)» на листе нет.

**Правка по итогам первого рендера:** фигура 1 задания 1 была выровнена по верхнему краю и её подпись стояла выше подписей соседних фигур — координаты сдвинуты (y 10→25 заменено на y 25→40), теперь все три фигуры стоят на одной линии и подписи в один ряд.

**Найденный и исправленный дефект общего шаблона:** цифра 5 отсутствовала в `DIGIT_PATHS` (`templates/html/worksheet-template.html`) и уходила в fallback-ветку (SVG `<text>`), которая в мелких клетках (`small_cells`) не отрисовывалась — в клетке оставалась одна точка старта. Добавлена траектория `'5'` по той же методике, что и цифра 4 (два штриха с одним отрывом пера). Регрессия проверена на двух уже выпущенных уроках, где встречается цифра 5 (реальные уроки 24 и 25) — оба перерендерены, цифра теперь видна, остальные элементы листов не изменились.

## Что НЕ проверялось
Формальные многоагентные гейты GATE 1, 3–12, а также `OVZ_CONTENT_REVIEW_PASS`, `EXERCISE_CONTENT_PASS`, `ANSWER_KEY_PASS`, `ACTIVITY_BALANCE_PASS` — честно оставлены `NOT_STARTED` в `lesson.json.qa.gates`.
