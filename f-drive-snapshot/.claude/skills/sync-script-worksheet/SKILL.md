---
name: sync-script-worksheet
description: Проверяет двусторонние ссылки и реальное соответствие сценария и рабочего листа — script-worksheet-task-mapper поддерживает карту соответствия, script-worksheet-alignment-reviewer выносит финальный вердикт GATE_9_ALIGNMENT. Использовать по мере готовности обеих сторон (может запускаться повторно по ходу производства), обязательно перед /finalize-lesson.
---

# /sync-script-worksheet

## Шаги

1. `script-worksheet-task-mapper` строит/обновляет `03-script/worksheet-mapping.md`: таблица `scene_id ↔ exercise_id` с проверками:
   - каждый `worksheet_link`/`worksheet_reference` сцены указывает на реальный `exercise_id`, и наоборот (`script_reference` в `exercises.json` указывает на реальную сцену);
   - объяснение (сцена `activity_type: explanation`) идет раньше практики/задания;
   - `estimated_time_seconds` задания ≤ времени, выделенного сценарием (сверка с `03-script/timing-plan.json` и `script.data.json.timing_breakdown.worksheet_seconds`) → `WORKSHEET_TIMING_PASS`;
   - правильный ответ не раскрыт на экране до того, как ребенок выполнил задание;
   - числа/слова/примеры совпадают между сценарием и заданием.
2. `script-worksheet-alignment-reviewer` независимо проверяет карту и выносит финальный `verdict` → `GATE_9_ALIGNMENT`/`SCRIPT_WORKSHEET_ALIGNMENT_PASS`.

## Типичные находки
- Задание в `exercises.json`, не упомянутое ни в одной сцене — решить осознанно (самостоятельная работа без видео?) или добавить `script_reference`.
- Сцена с `worksheet_link` на несуществующий `exercise_id` — опечатка/рассинхрон после параллельных правок.
- `estimated_time_seconds` суммарно больше времени, выделенного сценарием — вернуть на `/plan-exercises` (сократить объем) или `/plan-lesson` (пересмотреть timing-plan).

## Выход
`lesson.json.script_worksheet_alignment.status = PASSED` → урок готов к `/finalize-lesson`.
