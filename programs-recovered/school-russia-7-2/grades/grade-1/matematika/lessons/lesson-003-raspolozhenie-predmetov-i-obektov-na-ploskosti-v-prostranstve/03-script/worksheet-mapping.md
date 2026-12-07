# Script ↔ Worksheet mapping — matematika-g1-l-0003

> Заполнено в режиме прямой оркестрации (см. `lesson.json.changelog`), по аналогии с ролью `script-worksheet-task-mapper`. Финальный вердикт `GATE_9_ALIGNMENT`/`SCRIPT_WORKSHEET_ALIGNMENT_PASS` — задача будущего `/sync-script-worksheet`, не выставляется здесь.

| exercise_id | Сцена(ы) сценария | worksheet_link в сцене | Предмет/раскладка совпадает? | Ответ совпадает? |
|---|---|---|---|---|
| L003-E001 | `scene-05-zadanie-1-popytka` (task_attempt), `scene-06-zadanie-1-proverka` (task_review) | `L003-E001` | Да — кубик/мяч/мишка, слева направо, ориентир мяч | Да — «кубик» в обоих файлах |
| L003-E002 | `scene-08-zadanie-2-popytka` (task_attempt), `scene-09-zadanie-2-proverka` (task_review) | `L003-E002` | Да — книга/чашка/кот-игрушка, сверху вниз, ориентир чашка | Да — «книга» в обоих файлах |
| L003-E003 | `scene-10-zadanie-3-popytka` (task_attempt), `scene-11-zadanie-3-proverka` (task_review) | `L003-E003` | Да — ёлка/гриб/заяц/пенёк, коллинеарный ряд, ориентиры ёлка+заяц, обманка пенёк | Да — «гриб» в обоих файлах |

## Проверка обязательных условий (`script-worksheet-task-mapper`)
- Каждое задание листа имеет `exercise_id` + `script_reference` (в `exercises.json`) — да, все 3.
- Каждая сцена, использующая лист (`task_attempt`/`task_review`), имеет `worksheet_link` — да, все 6 сцен (по 2 на задание).
- Задание объяснено заранее устно (в блоке `explanation`) до соответствующей `task_attempt` — да: слева/справа — `scene-02-vvod-levo-pravo`; сверху/снизу — `scene-03-vvod-verkh-niz`; между — `scene-04-vvod-mezhdu`.
- Есть время на выполнение (`student_response_time_seconds=30` + `worksheet_seconds` блока) — да, все 3 `task_attempt`.
- Ответ не показан раньше времени — да, `correct_answer` в `task_attempt`-сценах пустой/не содержит финального ответа, ответ появляется только в `task_review`.
- Числа/слова/объекты совпадают между сценарием и `exercises.json`/`content.json` — да, сверено построчно (см. таблицу выше).

## Проверка тайминга (`WORKSHEET_TIMING_PASS`)
Σ `estimated_time_seconds` в `exercises.json` = 60 + 65 + 75 = **200 сек**.
Σ `worksheet_seconds` соответствующих `task_attempt`-блоков в `timing-plan.json` (block-03a+05a+06a) = 60 + 65 + 75 = **200 сек**.
Совпадает точно — `node scripts/check-timing.mjs` также подтверждает WORKSHEET (script) = 03:00 = 200 сек с точностью до формата вывода (округление до минут в консоли, точное совпадение по секундам в данных).
