---
name: check-timing
description: Запускает технический timing report (scripts/check-timing.mjs) + независимую содержательную проверку script-timing-auditor. Использовать после готовности script.data.json (SCRIPT_DRAFT), обязательно перед переходом в SCRIPT_REVIEW → WORKSHEET/video production.
---

# /check-timing

## Шаги

1. Технический пересчет:
   ```
   npm run check:timing -- <lesson-dir>
   ```
   Считает `TOTAL_CALCULATED`, `TEACHER_SPEECH`, `STUDENT_ACTIVITY`, `WORKSHEET`, `PAUSES`, `TRANSITIONS`, `OTHER`, `DELTA_FROM_TARGET`, `RESULT` (`PASS`/`WARNING`/`FAIL`) — по явным полям `timing_breakdown`/`duration_seconds` сцен, НЕ по словам-в-минуту.
2. Если в уроке уже есть `04-worksheet/exercises.json` — скрипт также сравнивает Σ`estimated_time_seconds` с временем, выделенным сценарием на работу с листом (`WORKSHEET_TIMING_RESULT`).
3. `script-timing-auditor` интерпретирует результат, добавляет содержательные findings (реалистичность конкретной демонстрации, темп речи для конкретного текста) и выносит `verdict` в `08-qa/timing-qa.md` → `FINAL_TIMING_PASS`.

## Результат интерпретации
- `PASS` (44:00–46:00) → можно двигаться дальше.
- `WARNING` (за пределами коридора, но не катастрофично) → доработать конкретные сцены, не обязательно полный пересмотр.
- `FAIL` (нереалистичная длительность или отсутствуют данные тайминга по сценам) → REJECT, возврат `script-writer`/`lesson-timing-designer`.

## Правило
Никогда не добавлять пустые паузы только чтобы получить число 45 — `script-timing-auditor` обязан отклонять такие искусственные правки.

## Выход
`lesson.json.timing` обновлен `production-manager` на основании отчета → `FINAL_TIMING_PASS` в `lesson.json.qa.gates`.
