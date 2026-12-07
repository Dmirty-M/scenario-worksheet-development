# Script ↔ Worksheet mapping — matematika-g3-l-0006

| exercise_id | script scenes (task_attempt / task_review) | explained beforehand? | answer revealed before task_review? | numbers match |
|---|---|---|---|---|
| L006-E001 | scene-03a-zadanie1-popytka / scene-03b-zadanie1-proverka | да — устный образец 67+15=82 (другие числа) в scene-03a | нет | да, 53+35/34+28/52−27/81−45 идентичны exercises.json |
| L006-E002 | scene-05a-zadanie2-popytka / scene-05b-zadanie2-proverka | да — устный образец 48○54, 23+9○40−8 в scene-05a | нет | да |
| L006-E003 | scene-06a-zadanie3-popytka / scene-06b-zadanie3-proverka | да — устный образец □+15=42 в scene-06a | нет | да |
| L006-E004 | scene-07a-zadanie4-popytka / scene-07b-zadanie4-proverka | да — устная задача про вазу/яблоки в scene-07a | нет | да |

Все 4 задания рабочего листа имеют `exercise_id` + `script_reference` (см. `exercises.json`) и все 8 сцен task_attempt/task_review имеют `worksheet_link` (см. `script.data.json`). Каждое задание объяснено устным образцом на ДРУГИХ числах до паузы 30 сек — ответ не раскрывается до соответствующей сцены `task_review`.

Написано напрямую (быстрый режим); независимая финальная проверка — `script-worksheet-alignment-reviewer` на стадии `WORKSHEET_REVIEW` (`SCRIPT_WORKSHEET_ALIGNMENT_PASS` пока `NOT_STARTED`).
