# Script ↔ Worksheet mapping matematika-g1-l-0009

> Обычно поддерживает `script-worksheet-task-mapper` в процессе производства — в этом цикле (быстрый пилотный режим, без отдельных subagent-проходов) сверка выполнена оркестрацией напрямую. Финальный вердикт `GATE_9_ALIGNMENT`/`SCRIPT_WORKSHEET_ALIGNMENT_PASS` — задача `script-worksheet-alignment-reviewer`, НЕ проводилась в этом цикле (честно `NOT_STARTED` в lesson.json).

| exercise_id (`04-worksheet/exercises.json`) | scene_id (`task_attempt`) | scene_id (`task_review`) | Числа/предметы совпадают? |
|---|---|---|---|
| M1L9-E001 | scene-09-zadanie-1-popytka | scene-10-zadanie-1-proverka | Да — 1 грибочек, 2 листочка, 2 яблока, 1 морковка идентичны в script.data.json и exercises.json |
| M1L9-E002 | scene-12-zadanie-2-popytka | scene-13-zadanie-2-proverka | Да — 1 мяч→1, 2 карандаша→2, 1 звёздочка→1 идентичны |
| M1L9-E003 | scene-14-zadanie-3-popytka | scene-15-zadanie-3-proverka | Да — 1 шарик→2, 1 листочек→2, бонус «варежка без пары» идентичны |

## Проверка по критериям `script-worksheet-task-mapper`
- Каждое задание листа объяснено ЗАРАНЕЕ (пример ведущего перед `task_attempt`): Да — задание 1 предварено демонстрацией счёта грибочков/листочка (scene-09), задание 2 — демонстрацией мяча/карандашей (scene-12), задание 3 — демонстрацией «1 сапожок → 2 сапожка» (scene-14).
- Пауза на выполнение заложена: Да — `student_pause: true`, `student_response_time_seconds: 30` во всех трёх `task_attempt`-сценах.
- Ответ не показан раньше времени: Да — правильный ответ проговаривается только в `task_review`-сцене, не в `task_attempt`.
- `worksheet_link` каждой `task_attempt`/`task_review`-сцены указывает на реальный `exercise_id`: Да (M1L9-E001/E002/E003).

Не проверено независимым `script-worksheet-alignment-reviewer` — рекомендуется перед `WORKSHEET_REVIEW`/`APPROVED`.
