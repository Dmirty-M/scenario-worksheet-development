---
name: qa-worksheet
description: Комплексный QA рабочего листа — сложность, ответы, доступность, язык, типографика, PDF-рендер. Использовать после worksheet-author/answer-key-reviewer завершили черновик — покрывает GATE 7, 8, 10 (частично), 11.
---

# /qa-worksheet

Запускает независимых reviewer-агентов (ни один не является автором проверяемого контента — [[maker-checker]]).

## Порядок проверки

1. `exercise-difficulty-reviewer` — сложность и прогрессия → `GATE_7_WORKSHEET`.
1a. `/check-lesson-structure` — `exercise-diversity-controller` подтверждает лимит числа заданий по классу и совпадение со сценарием → `EXERCISE_COUNT_LIMIT_PASS` (см. `docs/production/LESSON_STRUCTURE_STANDARD.md` §2).
2. `instruction-consistency-reviewer` — инструкция соответствует заданию.
3. `answer-key-reviewer` (+ `math-verifier` при вычислениях) — независимая перепроверка ответов → `GATE_8_ANSWERS`.
4. `accessibility-reviewer`, `typography-reviewer` — после верстки HTML.
5. `npm run qa:pdf` → `pdf-render-reviewer` → `GATE_11_HTML_PDF`.
6. **Требует готовности `03-script/script.md`** (если ещё не готов — отложить этот шаг, не запускать роли на одном рабочем листе без сценария). Консолидированный проход по решению пользователя (2026-08-16, экономия ~5 subagent-вызовов относительно раздельной проверки в `/qa-script` + `/qa-worksheet`, см. `docs/qa/QA_GATES.md` → «Консолидация повторных ролей»): `age-appropriateness-reviewer`, `cognitive-load-reviewer`, `correctional-pedagogy-reviewer`, `adaptation-7-2-methodologist`, `child-language-editor`, `russian-proofreader` — каждый читает `03-script/script.md` И `04-worksheet/content.md` ВМЕСТЕ и пишет ОДИН отчёт на весь пакет урока (не отдельно по сценарию и по листу). Закрывает `GATE_5_ADAPTATION`, `GATE_10_LANGUAGE` и относящуюся к возрасту/нагрузке/ОВЗ часть `GATE_6_SCRIPT`/`GATE_7_WORKSHEET` разом.

## Агрегация
Каждый reviewer пишет в `08-qa/worksheet-qa.md` + companion `*.report.json` (`schemas/qa-report.schema.json`). `production-manager` обновляет `lesson.json.qa.gates` только на основании этих отчетов.

## При FAIL
Вернуть автору соответствующей стадии (`worksheet-author`/`worksheet-html-engineer`/`print-css-engineer`) с конкретными findings — reviewer не правит контент сам.

## Выход
`lesson.json.status = WORKSHEET_REVIEW` пройден → `HTML_READY` (после верстки) → `/render-pdf`.
