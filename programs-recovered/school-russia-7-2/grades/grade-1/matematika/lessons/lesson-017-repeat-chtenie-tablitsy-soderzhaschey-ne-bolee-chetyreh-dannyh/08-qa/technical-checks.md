# Технические проверки — matematika-g1-l-9029 (реальный урок 29)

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
△ SEMANTIC_DUPLICATE: L9029-E001 ↔ L9029-E002 ↔ L9029-E003
    объяснено (justified_repetition): L9029-E002, L9029-E003
```
`MECHANICAL_DUPLICATE` не возник. Отдельно проверено вручную против реального урока 28: совпадает только тип `read-table-answer` в задании 1, но операция там другая — на уроке 28 третий вопрос был на сравнение («чего больше всего»), здесь — ОБРАТНЫЙ поиск («у кого две»). Задания 2 и 3 используют типы, которых на уроке 28 не было вовсе (`cross-out-odd`, `order-sequence`). → `EXERCISE_DIVERSITY_PASS`, `EXERCISE_NOVELTY_PASS` = PASSED.

## Ручная проверка ограничений программы
Прочитаны целиком `script.data.json`, `exercises.json`, `content.json`:
- знаки `>`, `<`, `=` не встречаются нигде (КТП 21 — позже);
- вычитание не используется (КТП 63 — позже); финальная самопроверка ряда в `scene-06b` опирается на увеличение на 1 — тема уже изученная (реальные уроки 16–17);
- все числа — в пределах 5;
- демонстрационная таблица объяснения (Белка 2, Ёжик 3) не совпадает с таблицей листа (Аня 4, Витя 2, Даша 5, Егор 3).

## Визуальная проверка PDF и найденное расхождение
`output/pdf/.../lesson-017-repeat-.../worksheet.pdf` — 1 страница A4, без обрезки, футер на месте. Печатный номер — «Лист 29» / «Урок 29».

**Найдено и исправлено при первом рендере:** инструкция задания 3 была написана как «подпиши номер ПОД каждым» (по образцу более раннего урока 25), а паттерн `order-sequence` печатает окошко для номера СЛЕВА от числа. Расхождение инструкции и реальной вёрстки исправлено сразу в трёх местах — `content.json`, `exercises.json` и `script.data.json` (сцены постановки и проверки задания 3): теперь везде сказано «впиши номер в окошко рядом с каждым числом». Лист перегенерирован и проверен повторно.

Замечание на будущее (НЕ исправлялось, выходит за рамки этих двух уроков): та же формулировка «подпиши номер под каждым» стоит на уже выпущенном листе реального урока 25 (`matematika-g1-l-9025`, задание 2) — там расхождение с вёрсткой осталось.

## Что НЕ проверялось
Формальные многоагентные гейты GATE 1, 3–12, а также `OVZ_CONTENT_REVIEW_PASS`, `EXERCISE_CONTENT_PASS`, `ANSWER_KEY_PASS`, `ACTIVITY_BALANCE_PASS` — честно оставлены `NOT_STARTED` в `lesson.json.qa.gates`.
