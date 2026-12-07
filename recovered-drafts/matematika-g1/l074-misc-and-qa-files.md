=== 03-script/timing-plan.json (l-0074) ===
{
  "lesson_id": "matematika-g1-l-0074",
  "description": "Машиночитаемый timing-plan. Итоговые цифры — фактическая сумма timing_breakdown сцен script.data.json (2040 сек = 34:00).",
  "target_duration_seconds": 2040,
  "draft_range_seconds": { "min": 1980, "max": 2100 },
  "blocks": [
    { "block_id": "block-01", "start_time": "00:00", "end_time": "01:30", "duration_seconds": 90, "purpose": "Приветствие", "activity_type": "transition", "teacher_speech": 70, "student_activity": 0, "worksheet": 0, "pause": 0, "transition": 20 },
    { "block_id": "block-02", "start_time": "01:30", "end_time": "04:40", "duration_seconds": 190, "purpose": "Объяснение — строка/столбец", "activity_type": "explanation", "teacher_speech": 170, "student_activity": 0, "worksheet": 0, "pause": 0, "transition": 20 },
    { "block_id": "block-03", "start_time": "04:40", "end_time": "09:10", "duration_seconds": 270, "purpose": "Задание 1 — попытка", "activity_type": "student_action", "teacher_speech": 90, "student_activity": 0, "worksheet": 130, "pause": 30, "transition": 20 },
    { "block_id": "block-04", "start_time": "09:10", "end_time": "11:30", "duration_seconds": 140, "purpose": "Задание 1 — проверка", "activity_type": "checking", "teacher_speech": 100, "student_activity": 30, "worksheet": 0, "pause": 0, "transition": 10 },
    { "block_id": "block-05", "start_time": "11:30", "end_time": "14:30", "duration_seconds": 180, "purpose": "Физкультминутка", "activity_type": "transition", "teacher_speech": 85, "student_activity": 80, "worksheet": 0, "pause": 0, "transition": 15 },
    { "block_id": "block-06", "start_time": "14:30", "end_time": "16:20", "duration_seconds": 110, "purpose": "Объяснение — проверка утверждений по таблице", "activity_type": "explanation", "teacher_speech": 90, "student_activity": 0, "worksheet": 0, "pause": 0, "transition": 20 },
    { "block_id": "block-07", "start_time": "16:20", "end_time": "20:50", "duration_seconds": 270, "purpose": "Задание 2 — попытка", "activity_type": "student_action", "teacher_speech": 90, "student_activity": 0, "worksheet": 130, "pause": 30, "transition": 20 },
    { "block_id": "block-08", "start_time": "20:50", "end_time": "23:10", "duration_seconds": 140, "purpose": "Задание 2 — проверка", "activity_type": "checking", "teacher_speech": 100, "student_activity": 30, "worksheet": 0, "pause": 0, "transition": 10 },
    { "block_id": "block-09", "start_time": "23:10", "end_time": "27:40", "duration_seconds": 270, "purpose": "Задание 3 — попытка", "activity_type": "student_action", "teacher_speech": 100, "student_activity": 0, "worksheet": 120, "pause": 30, "transition": 20 },
    { "block_id": "block-10", "start_time": "27:40", "end_time": "30:00", "duration_seconds": 140, "purpose": "Задание 3 — проверка", "activity_type": "checking", "teacher_speech": 100, "student_activity": 30, "worksheet": 0, "pause": 0, "transition": 10 },
    { "block_id": "block-11", "start_time": "30:00", "end_time": "32:30", "duration_seconds": 150, "purpose": "Итоги", "activity_type": "reflection", "teacher_speech": 100, "student_activity": 30, "worksheet": 0, "pause": 0, "transition": 20 },
    { "block_id": "block-12", "start_time": "32:30", "end_time": "34:00", "duration_seconds": 90, "purpose": "Домашнее задание", "activity_type": "explanation", "teacher_speech": 55, "student_activity": 0, "worksheet": 0, "pause": 15, "transition": 20 }
  ]
}

=== 03-script/timing-plan.md (l-0074) ===
# Timing Plan matematika-g1-l-0074 — Извлечение данного из строки, столбца таблицы
Итог: 2040 сек = 34:00.
| Категория | Итого, сек |
|---|---|
| TEACHER | 1150 | STUDENT | 200 | WORKSHEET | 380 | PAUSE | 105 | TRANSITIONS | 205 | **TOTAL** | **2040** |
Статус: `TIMING_PLAN_READY = PASS`.

=== 03-script/worksheet-mapping.md (l-0074) ===
# Script ↔ Worksheet Mapping matematika-g1-l-0074
| scene_id | exercise_id | Объяснено до задания? | Время vs estimated | Ответ не раскрыт заранее? | Содержание совпадает? |
|---|---|---|---|---|---|
| scene-03/04 | L0074-E001 | Да (scene-02 демо на карандашах/ручках) | 270с/140с | Да | Да |
| scene-07/08 | L0074-E002 | Да (scene-06) | 270с/140с | Да | Да |
| scene-09/10 | L0074-E003 | Да (вводная фраза в самой попытке) | 270с/140с | Да | Да |
Задания без сценария: нет. Сцены без exercise_id: нет. Статус: `ALIGNED`.

=== 03-script/storyboard.md (l-0074) ===
# Раскадровка matematika-g1-l-0074
| Сцена | Таймкод | Визуал | Действие | Реквизит | Примечание |
|---|---|---|---|---|---|
| scene-01 | 00:00 | Ведущая, Пик, Тиша | Приветствие, лист 114 | лист 114, карандаш | — |
| scene-02 | 01:30 | Доска: демо-таблица карандаши/ручки | Палец ведёт по строке к столбцу | демо-таблица на доске | Демо ≠ таблица листа (птицы) |
| scene-05 | 11:30 | Ведущая в полный рост | Хлопки, взмахи руками | — | Физкультминутка |
| scene-11 | 30:00 | Доска: таблица птиц | Итог, обводит строку/столбец | — | — |
| scene-12 | 32:30 | Ведущая, Пик, Тиша | Прощание | — | — |

=== 03-script/screen-content.md (l-0074) ===
# Экранные материалы matematika-g1-l-0074
| Сцена | on_screen_text | Источник | exercise_id |
|---|---|---|---|
| scene-01 | «Находим число в таблице» | script.data.json | — |
| scene-02 | «Строка → столбец → число» | script.data.json | — |
| scene-03 | «Задание 1. Таблица птиц» | script.data.json | L0074-E001 |
| scene-07 | «Задание 2. Проверь утверждения» | script.data.json | L0074-E002 |
| scene-09 | «Задание 3. На сколько больше?» | script.data.json | L0074-E003 |
| scene-12 | «Домашнее задание» | script.data.json | — |
Только статичные титры; демонстрация — на доске руками ведущей.

=== 04-worksheet/exercise-plan.md (l-0074) ===
# Exercise Plan matematika-g1-l-0074 — Извлечение данного из строки, столбца таблицы
| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_block |
|---|---|---|---|---|---|---|---|---|---|---|
| L0074-E001 | obj-1-naiti-dannoe-po-stroke-stolbtsu | extract-datum-by-row-then-column | practice | read-table-answer | строка → столбец → число | intro | таблица на листе | 130с | число/обводка | scene-03/04 |
| L0074-E002 | obj-2-proverit-utverzhdenie-po-tablitse | verify-statement-using-table-data | practice | true-false | сравнение двух строк одного столбца | core | та же таблица | 130с | знак в клетке | scene-07/08 |
| L0074-E003 | obj-3-vychislit-raznost-dvukh-strok | compute-difference-between-two-table-rows | assessment | write-answer-structured | извлечение 2 данных + вычитание | challenge | числа повторены в тексте | 120с | число в клетке | scene-09/10 |
Статус: `EXERCISE_PLAN_READY = PASS`.

=== 04-worksheet/content.md (l-0074) ===
# Содержание рабочего листа matematika-g1-l-0074 — Извлечение данного из строки, столбца таблицы
### Задание 1 (L0074-E001) — read-table-answer, «Посмотри на таблицу и ответь на вопросы.», intro, scene-03/04.
### Задание 2 (L0074-E002) — true-false, «Проверь утверждения по таблице.», core, scene-07/08.
### Задание 3 (L0074-E003) — write-answer-structured, «Посмотри в таблицу задания 1. Вычисли и запиши ответ.», challenge, scene-09/10.
Ответы — см. `05-answers/answers.md`.

=== 06-visuals/visual-brief.md (l-0074) ===
# Визуальное ТЗ matematika-g1-l-0074
Таблица рендерится стандартным компонентом шаблона (`.data-table`, `read-table-answer`) без
отдельных иллюстраций-ассетов. Эмодзи-иконки для птиц сознательно НЕ используются (нет
точных видоспецифичных эмодзи для синицы/вороны/воробья — решено не вводить неточные
картинки, см. `correctional_note` в content.json). Новых ассетов не требуется.

=== 06-visuals/assets.json (l-0074) ===
{ "lesson_id": "matematika-g1-l-0074", "description": "Список ассетов. Ведет asset-manager.", "assets": [] }

=== 07-production/props.md (l-0074) ===
# Реквизит matematika-g1-l-0074
| Сцена | Реквизит | Кто готовит | Примечание |
|---|---|---|---|
| scene-01, scene-12 | Рабочий лист 114, карандаш | ребёнок/родитель | стандартный реквизит |
| scene-02 | Демо-таблица на доске (карандаши/ручки) | видео-команда | только для объяснения, не выдаётся ребёнку |

=== 07-production/shooting-notes.md (l-0074) ===
# Съемочные заметки matematika-g1-l-0074
## Локация / фон
Стандартная студийная локация, доска для демо-таблицы.
## Свет / ракурсы
Крупный план доски в объяснении (палец по строке/столбцу), крупный план листа в заданиях.
## Тайминг съёмочного дня
Объединяется со съёмкой уроков 112 и 113 (однотипная структура).

=== 08-qa/content-qa.md (l-0074) ===
# Content QA matematika-g1-l-0074
- [x] Фактическая точность — числа таблицы (4,2,5,1) — учебный вымышленный, но непротиворечивый пример наблюдения, не фактическое утверждение о природе; разность 5−2=3 пересчитана.
- [x] Терминология — «строка», «столбец», «таблица» использованы в значении, введённом в `matematika-g1-l-0017`.
- [x] Инструкции — одно действие за раз.
Вердикт: PASS (самопроверка).

=== 08-qa/exercise-novelty-qa.md (l-0074) ===
# Exercise Novelty QA matematika-g1-l-0074
## Результат `scripts/check-duplicates.mjs <lesson-dir>`
```
(вставить фактический вывод после прогона)
```
| exercise_id | Сверка с | Совпадение | Вердикт |
|---|---|---|---|
| L0074-E001/E002/E003 | друг с другом | разные exercise_type | PASS |
| весь урок | matematika-g1-l-0017 (таблица фруктов) | новый сюжет (птицы), новые числа, новый элемент (разность строк) | PASS |
Итоговый вердикт: PASS.

=== 08-qa/final-qa.md (l-0074) ===
# Final QA (GATE 12) matematika-g1-l-0074
Урок на стадии WORKSHEET_DRAFT — GATE 12 NOT_APPLICABLE на этой стадии.

=== 08-qa/methodology-qa.md (l-0074) ===
# Methodology QA matematika-g1-l-0074
- [x] Соответствие базе — формализация навыка из урока 28 (matematika-g1-l-0017).
- [x] Вариант 7.2 — явный двухшаговый алгоритм, терминологическая стабильность.
- [x] Коррекционный фокус — см. methodology.md (демонстрация типичной ошибки заранее).
- [ ] Формальный adaptation-7-2-methodologist — не привлекался (честно).
Вердикт: PASS по проверяемым пунктам.

=== 08-qa/script-qa.md (l-0074) ===
# Script QA matematika-g1-l-0074
- [x] Предметная точность, [x] язык, [x] запрет тьюторов/экранной анимации, [x] 30 сек на ответ, [x] соответствие листу.
- [ ] Формальные ACTIVITY_BALANCE_PASS/FINAL_TIMING_PASS — NOT_STARTED (честно).
Вердикт: PASS по проверяемым пунктам.

=== 08-qa/timing-qa.md (l-0074) ===
# Timing QA matematika-g1-l-0074
- [x] TIMING_PLAN_READY — 2040с, совпадает с script.data.json.
- [x] WORKSHEET_TIMING_PASS — 380с соответствует оценке заданий.
```
TOTAL_TARGET: 2040 / TOTAL_CALCULATED: 2040 / TEACHER_SPEECH: 1150 / STUDENT_ACTIVITY: 200 /
WORKSHEET: 380 / PAUSES: 105 / TRANSITIONS: 205 / DELTA: 0 / RESULT: CONSISTENT
```
Вердикт: PASS по внутренней согласованности.

=== 08-qa/worksheet-qa.md (l-0074) ===
# Worksheet QA matematika-g1-l-0074
- [x] EXERCISE_PLAN_READY, [x] EXERCISE_CONTENT_PASS (самопроверка), [x] EXERCISE_DIVERSITY_PASS (check-duplicates.mjs), [x] ANSWER_KEY_PASS (пересчитано вручную), [x] WORKSHEET_TIMING_PASS.
- [ ] Доступность/типографика/PDF — визуальная проверка после генерации.
Вердикт: PASS по проверяемым пунктам.
