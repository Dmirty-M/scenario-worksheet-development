# Архитектура проекта Aschool Worksheets

## Назначение
Content factory для производства сценариев видеоуроков и рабочих листов начальной школы (УМК «Школа России», адаптированный вариант 7.2), рассчитанная на сотни/тысячи уроков без ручного обслуживания каждого файла.

## Карта директорий верхнего уровня

| Путь | Что это | Source of truth? |
|---|---|---|
| `.claude/agents/` | 54 специализированные роли (subagents) | — (инструменты) |
| `.claude/skills/` | Reusable workflows (`/create-lesson` и т.д.) | — |
| `.claude/rules/` | Сквозные правила (naming, provenance, maker-checker, no-invent) | Да, для процесса |
| `config/` | `statuses.json` (state machine), `project.config.json` | Да |
| `sources/` | Загруженные официальные/утвержденные документы | Да (первичные документы) |
| `registries/` | Machine-readable реестры (curriculum, sources, lessons, assets) | Да (производные от sources/, но авторитетны для скриптов) |
| `schemas/` | JSON Schema для lesson.json, curriculum.json и др. | Да (контракт данных) |
| `programs/` | Generated-дерево уроков (`lesson.json` + материалы) | `lesson.json` — да, per-урок; сама иерархия папок — generated из registries |
| `templates/` | Дизайн-макеты (HTML/print) + `lesson-package/` (скелет нового урока) | Да (дизайн и структура) |
| `assets/` | Переиспользуемые общие ассеты | Да (при регистрации в registries/assets) |
| `scripts/` | Node.js автоматизация (create-lessons, export-pdf, qa-pdf, import-curriculum, status-report) | — (инструменты) |
| `output/` | PDF, превью, отчеты | Нет — generated, безопасно удалять |
| `qa/` | Сквозные QA-отчеты, скриншоты, регрессии | Нет — generated (кроме `qa/regressions/` разбора инцидентов, который ценен как история) |
| `archive/` | Контрольные версии APPROVED/REJECTED уроков | Да, как исторический архив |

## Source of truth — сводно
1. **Образовательное содержание программы** → `sources/` (физические документы) + `registries/curriculum/curriculum.json` (машиночитаемое отражение с provenance).
2. **Состояние конкретного урока** → `lesson.json` внутри его директории. `registries/lessons/lessons-index.json` — это generated-кэш для быстрого поиска, не редактируется вручную.
3. **Контент рабочего листа** → `04-worksheet/content.json` (данные). `worksheet.html` — верстка ЭТИХ данных по макету. `PDF` — generated artifact из HTML.
4. **Контент сценария** → `03-script/script.data.json`. `teleprompter.md`/`storyboard.md`/`screen-content.md` — производные представления.
5. **Дизайн** → существующие макеты в `templates/html/`, `templates/worksheets/` имеют приоритет; не переизобретаются.

## Что можно пересоздать автоматически (безопасно удалить)
- `output/**` — полностью (`npm run pdf:all` восстановит).
- `registries/lessons/lessons-index.json` — восстанавливается `npm run status:rebuild`.
- `qa/screenshots/`, `qa/reports/` — восстанавливаются `npm run qa:pdf`.

## Что НИКОГДА не пересоздается автоматически
- `sources/**` — первичные документы, только человек их добавляет.
- `registries/curriculum/curriculum.json` — только через `/import-curriculum` с подтверждением пользователя.
- `lesson.json` — создается один раз `create-lessons.mjs`, дальше живет и версионируется, не пересоздается.
- `archive/**` — исторический артефакт.

См. также [[CONTENT_MODEL]], [[AGENT_SYSTEM]].
