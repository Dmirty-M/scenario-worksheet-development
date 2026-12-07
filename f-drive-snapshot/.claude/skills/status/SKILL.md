---
name: status
description: Показ состояния проекта и уроков — сводка по статусам, заблокированные уроки, конкретный урок. Использовать при вопросах "что готово", "что дальше", "какой статус у урока X", или для регулярного обзора прогресса.
---

# /status

## Общая сводка
```
npm run status
```
Показывает: сколько уроков в каком `lesson.json.status`, какие `BLOCKED`/`NEEDS_HUMAN_REVIEW` с причиной.

## Пересобрать индекс (после create:lessons или ручных правок lesson.json)
```
npm run status:rebuild
```

## Конкретный урок
```
node scripts/status-report.mjs --lesson <lesson_id>
```
Печатает полный `lesson.json` урока — статус, гейты, provenance, changelog.

## Если уроков нет
Значит `registries/curriculum/curriculum.json.status` еще не `USER_APPROVED`/`VERIFIED`, либо `npm run create:lessons` не запускался. Проверить `curriculum.json.status` и предложить `/import-curriculum`.

## Интерпретация для пользователя
Всегда переводить сырой вывод в понятную сводку: сколько уроков на каждой стадии пайплайна (`docs/production/LESSON_PIPELINE.md`), что требует решения пользователя прямо сейчас (заблокированные/needs-human-review), что можно продолжать автономно.
