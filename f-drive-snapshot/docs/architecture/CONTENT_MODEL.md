# Модель контента

## Принцип: CONTENT отделен от PRESENTATION

Ни один педагогический факт (формулировка задания, текст ведущего, правильный ответ) не должен существовать ТОЛЬКО внутри HTML или только внутри финального .md-текста без структурированного промежуточного представления. Это то, что позволяет масштабироваться на тысячи уроков без ручного сопровождения каждого файла.

```
lesson.json (метаданные, статус, provenance)
       │
       ├── 03-script/script.data.json  ──(рендер)──▶ script.md, teleprompter.md, storyboard.md, screen-content.md
       │        (schemas/script.schema.json)
       │
       └── 04-worksheet/content.json  ──(верстка по templates/html/*)──▶ worksheet.html ──(Playwright)──▶ PDF
                (schemas/worksheet-content.schema.json)
```

## Иерархия программы

```
program (school-russia-7-2)
  └─ grade (1..4)
       └─ subject
            └─ section
                 └─ lesson
```
Каждый уровень имеет стабильный kebab-case ID (см. `.claude/rules/naming.md`) и `provenance` (см. `.claude/rules/provenance.md`). Источник этой иерархии — `registries/curriculum/curriculum.json`, никогда не выдумывается вручную (см. `.claude/rules/no-invent-curriculum.md`).

## Урок — главная производственная единица

Каждый урок = одна директория `lesson-XXX-slug/` с фиксированной структурой (см. `templates/lesson-package/`):

```
lesson.json                  # единственный source of truth по уроку
00-brief/brief.md
01-sources/sources.md
02-methodology/methodology.md
03-script/{script.md, script.data.json, teleprompter.md, storyboard.md, screen-content.md}
04-worksheet/{content.md, content.json, worksheet.html}
05-answers/{answers.md, answers.html}
06-visuals/{visual-brief.md, assets.json}
07-production/{shooting-notes.md, props.md}
08-qa/{content-qa.md, methodology-qa.md, worksheet-qa.md, script-qa.md, final-qa.md} (+ *.report.json)
```

Директория создается автоматически `scripts/create-lessons.mjs` из подтвержденной записи `curriculum.json` — файлы внутри заполняются агентами по мере прохождения пайплайна (`docs/production/LESSON_PIPELINE.md`).

## lesson.json — контракт

Схема: `schemas/lesson.schema.json`. Ключевые группы полей:
- **Идентификация и место в программе**: `lesson_id`, `program`, `grade`, `subject`, `section`, `lesson_number`, `title`, `slug`.
- **Объем**: `duration`, `curriculum_hours`.
- **Педагогика**: `learning_objectives`, `planned_results`, `prerequisite_knowledge`, `new_concepts`, `vocabulary`, `skills`, `correctional_development_focus`.
- **Словарные слова** (только `subject=russkiy-yazyk`, v1.0 2026-08-14): `spelling_vocabulary` — НЕ то же самое, что `vocabulary` выше (новые термины урока). Источник — `registries/vocabulary/` (схема `schemas/vocabulary.schema.json`). См. `docs/production/LESSON_STRUCTURE_STANDARD.md` §3.
- **Продукты**: `lesson_format`, `worksheet_required`, `video_required`, `answer_key_required`, `additional_products`.
- **Provenance**: `source_ids`, `provenance`, `provenance_overrides`.
- **Состояние**: `status`, `qa.gates`, `version`, `changelog`, `updated_at`.

## Дополнительные продукты урока
`lesson.json.additional_products` явно перечисляет, какие из опциональных продуктов (методические комментарии, карточки заданий, доп. задания, демо-материалы, иллюстрации, ТЗ на графику, реквизит, экранные материалы, закрепление, мини-проверка, домашнее задание) нужны ИМЕННО этому уроку — не предполагается по умолчанию для всех.

См. также [[PROJECT_ARCHITECTURE]], [[SCRIPT_STANDARD]], [[WORKSHEET_STANDARD]].
