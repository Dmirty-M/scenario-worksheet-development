# Карта соответствия script ↔ worksheet — matematika-g1-l-0008

> Заполнено в быстром пилотном режиме (без отдельного subagent-прохода script-worksheet-task-mapper). Источники: `03-script/script.data.json` (поле `worksheet_link`) и `04-worksheet/exercises.json` (поле `script_reference`) — двусторонние ссылки проставлены в обоих файлах.

| exercise_id (worksheet) | Задание формулируется/выполняется в сцене | Проверяется в сцене | Числа/содержание совпадают? |
|---|---|---|---|
| L0008-E001 | scene-06-zadanie-1-vypolnenie (пример + самостоятельная работа, пауза 30с) | scene-07-zadanie-1-proverka | Да — 3 строки (гриб 1/5, звёздочка 6/1, яблоко 1/4) идентичны в script и exercises.json |
| L0008-E002 | scene-09-zadanie-2-vypolnenie (пример + самостоятельная работа, пауза 30с) | scene-10-zadanie-2-proverka | Да — ряд знаков и число вхождений цифры 1 (3) совпадают |
| L0008-E003 | scene-11-zadanie-3-vypolnenie (совместная + самостоятельная обводка, пауза 30с) | scene-12-zadanie-3-proverka | Да — 1 цветок → цифра 1 в script и exercises.json совпадают |

> Обновлено: каждый `task_attempt`/`task_review` объединён в одну сцену на задание (требование `scripts/check-lesson-structure.mjs` — TASK_ATTEMPT_COUNT/TASK_REVIEW_COUNT ожидают ровно 1 сцену каждого вида на exercise_number). Оба гейта (`check-timing.mjs`, `check-lesson-structure.mjs`) — PASS после объединения.

## Проверка обязательных условий
- [x] Каждое задание объяснено ЗАРАНЕЕ (пример ведущего перед самостоятельной попыткой) — сцены -formulirovka предшествуют -samostoyatelnoe.
- [x] Есть время на выполнение — `student_response_time_seconds: 30` на сценах 06, 09, 11 (правка 2026-08-17: были указаны неверные номера сцен 07/12/16 — приведено в соответствие фактическим `scene_id` в `script.data.json`).
- [x] Ответ не показан раньше времени — correct_answer заполнен только в сценах проверки (07, 10, 12), не в сценах формулировки (правка 2026-08-17: были неверные номера 08/13/17).
- [x] Числа/содержание совпадают между script.data.json и exercises.json — сверено построчно (таблица выше).

Формальный финальный вердикт `SCRIPT_WORKSHEET_ALIGNMENT_PASS`/`GATE_9_ALIGNMENT` — задача `script-worksheet-alignment-reviewer`, не выполнена в этом быстром проходе (см. `lesson.json.qa.gates`, честно `NOT_STARTED`).
