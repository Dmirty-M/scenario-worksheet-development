# Production Pipeline урока

Полный путь: `PLANNED → SOURCES_READY → BRIEF_READY → METHODOLOGY_READY → SCRIPT_DRAFT → SCRIPT_REVIEW → WORKSHEET_DRAFT → WORKSHEET_REVIEW → HTML_READY → PDF_READY → FINAL_QA → APPROVED`.
Полный список статусов и разрешенных переходов — `config/statuses.json`. Боковые статусы `BLOCKED`, `NEEDS_HUMAN_REVIEW`, `NEEDS_SOURCE`, `REJECTED` доступны с любого шага.

## Пошагово

| Статус | Что происходит | Основные роли | Skill |
|---|---|---|---|
| `PLANNED` | Папка урока создана из curriculum registry | `scripts/create-lessons.mjs` | `/create-lesson` |
| `SOURCES_READY` | Источники урока определены и provenance проставлен | `source-librarian`, `source-verifier` | `/create-lesson` |
| `BRIEF_READY` | Цели/результаты/объем согласованы | `production-manager`, subject-expert | `/create-lesson` |
| `METHODOLOGY_READY` | Методика, ОВЗ-параметры, timing plan и ритм активности готовы, проверены | `primary-school-methodologist`, `adaptation-7-2-methodologist`, `education-compliance-reviewer`, `ovz-lesson-adapter`, `lesson-timing-designer`, `script-activity-architect` | `/plan-lesson` |
| `SCRIPT_DRAFT` | Сценарий написан и независимо пересчитан по времени | категория D + категория I | `/write-script`, `/check-timing`, `/check-lesson-structure` |
| `SCRIPT_REVIEW` | Сценарий проверен (кроме alignment с листом) | категория B, C, G (частично), `script-timing-auditor` | `/qa-script` |
| `WORKSHEET_DRAFT` | Exercise plan спроектирован, задания и ответы написаны (в лимите заданий по классу, см. `docs/production/LESSON_STRUCTURE_STANDARD.md` §2) | категория E (включая I: exercise-content-designer/diversity/novelty) | `/plan-exercises`, `/create-worksheet` |
| `WORKSHEET_REVIEW` | Задания/ответы проверены (включая diversity/novelty/timing/лимит по классу) | категория E (reviewers), G, `/check-duplicates` | `/qa-worksheet`, `/check-duplicates`, `/check-lesson-structure` |
| `HTML_READY` | Верстка готова по существующему макету | `worksheet-html-engineer`, `typography-reviewer`, `print-css-engineer` | `/create-worksheet` |
| `PDF_READY` | PDF сгенерирован и проверен | `scripts/export-pdf.mjs`, `pdf-render-reviewer` | `/render-pdf` |
| `FINAL_QA` | Сквозные финальные проверки идут | категория H | `/finalize-lesson` |
| `APPROVED` | Урок допущен к публикации, архивирован | `final-gate-reviewer` → `production-manager` | `/finalize-lesson` |

## Scenario pipeline (полная цепочка от программы до OVZ final review)
```
CURRICULUM ENTRY → LESSON BRIEF → PRIMARY SCHOOL METHODOLOGIST → SUBJECT EXPERT →
ADAPTATION 7.2 METHODOLOGIST → OVZ LESSON ADAPTER → LESSON TIMING DESIGNER →
SCRIPT ACTIVITY ARCHITECT → LESSON SCRIPT ARCHITECT → SCRIPT WRITER →
PRESENTER SPEECH EDITOR → TELEPROMPTER EDITOR → SCRIPT TIMING AUDITOR →
SCRIPT QA → OVZ FINAL REVIEW
```
Первые 7 шагов — `/plan-lesson`. `LESSON SCRIPT ARCHITECT` … `SCRIPT TIMING AUDITOR` — `/write-script`. `SCRIPT QA` — `/qa-script`. `OVZ FINAL REVIEW` = `correctional-pedagogy-reviewer` → `OVZ_CONTENT_REVIEW_PASS`.

## Worksheet pipeline
```
LESSON OBJECTIVES → SKILLS → WORKSHEET INSTRUCTIONAL DESIGNER → EXERCISE PLAN →
EXERCISE CONTENT DESIGNER → SUBJECT EXPERT → OVZ LESSON ADAPTER →
EXERCISE DIFFICULTY REVIEWER → EXERCISE DIVERSITY CONTROLLER → WORKSHEET AUTHOR →
ANSWER KEY REVIEWER → EXERCISE NOVELTY AUDITOR → SCRIPT-WORKSHEET TASK MAPPER →
WORKSHEET HTML ENGINEER → PDF → VISUAL QA
```
`EXERCISE PLAN` → `EXERCISE CONTENT DESIGNER` — `/plan-exercises`. Остальное до `WORKSHEET HTML ENGINEER` — `/create-worksheet` (включает `/check-duplicates`). `PDF`/`VISUAL QA` — `/render-pdf`.

## Параллелизм
`SCRIPT_DRAFT`/`SCRIPT_REVIEW` и `WORKSHEET_DRAFT`/`WORKSHEET_REVIEW` могут вестись параллельно после `METHODOLOGY_READY` (оба берут timing-plan/OVZ-параметры из `/plan-lesson` как общий вход) — они синхронизируются через `/sync-script-worksheet` (`script-worksheet-task-mapper` в процессе, `script-worksheet-alignment-reviewer` финально, `GATE_9_ALIGNMENT`) уже после того, как оба готовы, а не изначально последовательно.

## Кто меняет `lesson.json.status`
Только `production-manager`, и только на основании отчета reviewer-агента (`verdict: PASS`) — см. `.claude/rules/maker-checker.md`. Авторы контента сообщают о завершении стадии, не переключают статус сами.

## Методическая база перед производством
Перед `/plan-lesson`/`/plan-exercises` каждого урока — обязательное изучение локальных материалов (поурочные разработки, учебники, рабочие тетради) как методической базы. См. `docs/production/METHODOLOGY_SOURCES_STANDARD.md`.

См. также `docs/qa/QA_GATES.md`, `docs/qa/DEFINITION_OF_DONE.md`.
