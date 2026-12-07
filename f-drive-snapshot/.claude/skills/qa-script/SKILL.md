---
name: qa-script
description: Комплексный QA сценария видеоурока — предметная точность, язык, вовлечение, возрастная адекватность, согласованность с рабочим листом. Использовать после script-writer/teleprompter-editor завершили сценарий — покрывает GATE 6, частично 9, 10.
---

# /qa-script

## Порядок проверки

1. Профильный subject-expert урока (напр. `mathematics-expert`) — предметная точность → вклад в `GATE_4_SUBJECT_ACCURACY`.
2. `education-compliance-reviewer` — нормативное соответствие.
3. `fact-checker`, `terminology-controller` — фактическая точность и единообразие терминов.
4. `/check-lesson-structure` — `script-timing-auditor` (структура/паузы/физкультминутка/итоги/ДЗ) и, для русского языка, `russian-language-expert` (содержание словарных слов) → `LESSON_STRUCTURE_PASS`, `VOCABULARY_BLOCK_PASS` (см. `docs/production/LESSON_STRUCTURE_STANDARD.md`).
5. **Возраст/нагрузка/ОВЗ/язык — НЕ здесь.** По решению пользователя (2026-08-16, см. `docs/qa/QA_GATES.md` → «Консолидация повторных ролей») `age-appropriateness-reviewer`, `cognitive-load-reviewer`, `correctional-pedagogy-reviewer`, `adaptation-7-2-methodologist`, `child-language-editor`, `russian-proofreader` вызываются ОДИН раз на весь пакет урока (сценарий + рабочий лист вместе) в `/qa-worksheet` шаг 8 — не здесь отдельно. Если на момент `/qa-script` рабочий лист ещё не существует, `GATE_5_ADAPTATION` и `GATE_10_LANGUAGE` для этого урока остаются `NOT_STARTED` до консолидированного прохода — это ожидаемое поведение, не ошибка и не повод вызывать эти роли здесь повторно.
6. Только ПОСЛЕ готовности рабочего листа: `script-worksheet-alignment-reviewer` → `GATE_9_ALIGNMENT`.

## Агрегация
Отчеты → `08-qa/script-qa.md` + `*.report.json`. `production-manager` обновляет `lesson.json.qa.gates` по вердиктам.

## При FAIL
Возврат `script-writer`/`presenter-speech-editor`/`engagement-designer` с конкретными findings.

## Выход
`lesson.json.status = SCRIPT_REVIEW` пройден → можно параллельно вести `/create-worksheet`, если ещё не начат.
