---
name: render-pdf
description: HTML → PDF рендер рабочего листа/ответов через Playwright/Chromium. Использовать после worksheet-html-engineer завершил верстку (HTML_READY), для одного урока или массово.
---

# /render-pdf

## Один урок
```
npm run pdf -- programs/<program_id>/grades/grade-<n>/<subject>/lessons/<lesson-dir>/04-worksheet/worksheet.html
npm run pdf -- programs/<program_id>/grades/grade-<n>/<subject>/lessons/<lesson-dir>/05-answers/answers.html
```
PDF появится в `output/pdf/<program_id>/grade-<n>/<subject>/<lesson-dir>/`.

## Массово (после изменения общего шаблона — см. также regression-qa)
```
npm run pdf:all
```

## Визуальный QA сразу после рендера
```
npm run qa:pdf
```
Результат: `qa/screenshots/`, `qa/reports/pdf-qa-report.json`. Передать `pdf-render-reviewer` для GATE 11.

## Правила
- HTML остается source of truth. PDF никогда не редактируется вручную — при проблеме правится HTML/CSS и рендер повторяется.
- При `FAIL` от `qa:pdf` (overflow / неразрывный блок выше страницы) — передать `print-css-engineer` или `worksheet-html-engineer` в зависимости от того, системная проблема (print.css) или локальная (конкретный HTML).

## Выход
`lesson.json.status = PDF_READY` после `pdf-render-reviewer.verdict = PASS`.
