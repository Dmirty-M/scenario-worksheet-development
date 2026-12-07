# Timing Plan russkiy-yazyk-g3-l-0009 — Различение однокоренных слов и слов с омонимичными корнями

> Источник истины: `timing-plan.json`. Заполнено в режиме быстрого пилота (lesson-timing-designer + script-activity-architect — без отдельного subagent-прохода).

## Ключевое правило
`TARGET_LESSON_DURATION = 45 минут`. Учтены: речь + обдумывание + ответ ребенка + чтение + письмо + работа с рабочим листом + переходы + проверка + рефлексия.
Коридор DRAFT: **44:00–46:00**. Итог ниже: **45:45** — в коридоре.

## Блоки

| block_id | start | end | duration | purpose | activity_type | lesson_stage | teacher | student | worksheet | pause | transition |
|---|---|---|---|---|---|---|---|---|---|---|---|
| block-01 | 00:00 | 02:00 | 120 | Приветствие, тема урока | explanation | greeting | 100 | 0 | 0 | 0 | 20 |
| block-02 | 02:00 | 05:40 | 220 | Повторить «однокоренные слова» | question | explanation | 140 | 60 | 0 | 20 | 0 |
| block-03 | 05:40 | 11:20 | 340 | Загадка «гусеница — родня гусю?» | question | explanation | 230 | 90 | 0 | 20 | 0 |
| block-04 | 11:20 | 16:40 | 320 | Правило проверки + пример нож/ножка | explanation | explanation | 250 | 50 | 0 | 20 | 0 |
| block-05a | 16:40 | 19:15 | 155 | Задание 1 (самостоятельно) | student_action | task_attempt | 25 | 0 | 130 | 0 | 0 |
| block-05b | 19:15 | 21:25 | 130 | Проверка задания 1 | checking | task_review | 105 | 25 | 0 | 0 | 0 |
| block-06 | 21:25 | 23:35 | 130 | Физкультминутка | transition | physical_break | 45 | 0 | 0 | 85 | 0 |
| block-07a | 23:35 | 26:50 | 195 | Задание 2 (самостоятельно) | student_action | task_attempt | 25 | 0 | 170 | 0 | 0 |
| block-07b | 26:50 | 29:10 | 140 | Проверка задания 2 | checking | task_review | 115 | 25 | 0 | 0 | 0 |
| block-08a | 29:10 | 33:05 | 235 | Задание 3 (самостоятельно) | student_action | task_attempt | 35 | 0 | 200 | 0 | 0 |
| block-08b | 33:05 | 35:45 | 160 | Проверка задания 3 | checking | task_review | 130 | 30 | 0 | 0 | 0 |
| block-09a | 35:45 | 39:50 | 245 | Задание 4 (самостоятельно) | student_action | task_attempt | 35 | 0 | 210 | 0 | 0 |
| block-09b | 39:50 | 42:15 | 145 | Проверка задания 4 | checking | task_review | 115 | 30 | 0 | 0 | 0 |
| block-10 | 42:15 | 44:15 | 120 | Итог урока | reflection | summary | 95 | 25 | 0 | 0 | 0 |
| block-11 | 44:15 | 45:45 | 90 | Домашнее задание, прощание | explanation | homework | 90 | 0 | 0 | 0 | 0 |

## Сводка

| Категория | Итого (сек) |
|---|---|
| TOTAL | 2745 (45:45) |
| TEACHER (речь) | 1435 |
| STUDENT (мышление+ответ) | 335 |
| WORKSHEET (работа с листом) | 710 |
| PAUSE | 145 |
| TRANSITIONS | 20 |

Примечание: словарные слова НЕ включены в блоки (`spelling_vocabulary.status = NOT_AVAILABLE`, см. `lesson.json`) — этап `vocabulary` не создаётся с придуманными словами.

Статус: `lesson.json.qa.gates.TIMING_PLAN_READY = PASSED` (после `node scripts/check-timing.mjs` — см. итоговый отчёт).
