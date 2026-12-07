# Aschool Worksheets — Content Factory

Промышленная система производства сценариев видеоуроков и рабочих листов для начальной школы: УМК «Школа России», адаптированный вариант 7.2.

Это инфраструктура (content factory), не готовый контент. Образовательная программа (классы/предметы/уроки/часы) появляется в проекте только после загрузки и подтверждения официальных источников — см. `SOURCES_REQUIRED.md`.

## Передача проекта

**`ИНСТРУКЦИЯ ДЛЯ КРЕАТОРА УРОКОВ.md`** — подробная инструкция тому, кто ведёт производство:
устройство проекта, нумерация уроков и листов, пошаговый выпуск комплекта, внесение правок,
грабли и состояние корпуса. Новому человеку в проекте читать первым.

## Быстрый старт

```bash
npm install                      # если нужно (playwright уже в devDependencies)
npx playwright install chromium  # если Chromium не установлен

npm run status                   # текущее состояние проекта
```

## Как добавить программу и начать производство
1. Положить документы (КТП, программу, нормативы) в `sources/` согласно `SOURCES_REQUIRED.md`.
2. `/import-curriculum` — перенос в `registries/curriculum/curriculum.json`, валидация, утверждение статуса.
3. `/create-lesson` (или `npm run create:lessons`) — идемпотентное создание папок уроков.
4. Далее по конвейеру: `/write-script`, `/create-worksheet`, `/render-pdf`, `/qa-script`, `/qa-worksheet`, `/finalize-lesson`.

Полное описание пайплайна — `docs/production/LESSON_PIPELINE.md`. Правила для агентов — `CLAUDE.md`.

## npm-скрипты

| Команда | Назначение |
|---|---|
| `npm run status` | Сводка по всем урокам |
| `npm run status:rebuild` | Пересобрать `registries/lessons/lessons-index.json` |
| `npm run import:curriculum` | Валидация `curriculum.json` (`node scripts/import-curriculum.mjs --validate`) |
| `npm run create:lessons:dry` | План создания папок уроков без записи на диск |
| `npm run create:lessons` | Идемпотентно создать недостающие папки уроков |
| `npm run pdf -- <html>` | Рендер одного HTML в PDF (A4, Playwright/Chromium) |
| `npm run pdf:all` | Массовый рендер всех `worksheet.html`/`answers.html` |
| `npm run qa:pdf` | Визуальный QA PDF-рендера (скриншоты + эвристики) |

## Структура проекта
См. `docs/architecture/PROJECT_ARCHITECTURE.md` для полной карты директорий и разграничения source of truth / generated artifacts.

## Git
Проект намеренно не использует Git — версионирование ведется через `lesson.json.version` + `changelog` + `archive/` (см. `DECISIONS.md` → D3).
