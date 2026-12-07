---
name: plan-lesson
description: Планирование урока ДО написания сценария и заданий — brief, методический план, ОВЗ-параметры, timing plan, архитектура активности. Использовать сразу после METHODOLOGY_READY, до /write-script и /plan-exercises. Результат этого skill — обязательный вход для обоих.
---

# /plan-lesson

Формирует полный планировочный пакет урока: `lesson brief`, `методологический план`, `OVZ considerations`, `timing plan`, `activity architecture`. НЕ пишет ни текста сценария, ни заданий — только рамку, внутри которой они будут написаны.

**Перед началом — обязательно** изучить локальные методические материалы по теме/классу/предмету (`111\Поурочные разработки\`, `111\Учебники\`) — см. `docs/production/METHODOLOGY_SOURCES_STANDARD.md`. Поурочные разработки дают логику и последовательность объяснения, учебники — точные определения/термины/примеры.

## Цепочка агентов

1. `primary-school-methodologist` — методическая структура урока (`02-methodology/methodology.md`).
2. Профильный subject-expert (категория C) — предметная основа.
3. `adaptation-7-2-methodologist` — коррекционно-развивающие задачи варианта 7.2.
4. `ovz-lesson-adapter` — конкретные производственные параметры ОВЗ (длина инструкции, темп, опоры, объем на экране) → раздел «OVZ Production Parameters» в `08-qa/methodology-qa.md`.
5. `lesson-timing-designer` — бюджет времени по блокам (`03-script/timing-plan.md`/`.json`), целевые 45 минут (коридор 44:00–46:00 на DRAFT).
6. `script-activity-architect` — тип активности (`activity_type`) по каждому блоку, ритм чередования.

## Результат
- `00-brief/brief.md` (обновлен/подтвержден)
- `02-methodology/methodology.md` (+ раздел OVZ Production Parameters)
- `03-script/timing-plan.md` + `.json`
- `lesson.json.status = METHODOLOGY_READY` подтвержден, `TIMING_PLAN_READY` = `PASSED`

## Правила
- Не форсировать 45:00 ровно на этой стадии — допустим коридор 44:00–46:00.
- Не проектировать конкретные сцены/тексты — это `/write-script` следующим шагом (`lesson-script-architect`).
- ОВЗ-параметры задаются ЗДЕСЬ, не постфактум правкой готового текста.

## Выход
Планировочный пакет готов → `/write-script` и `/plan-exercises` (могут идти параллельно, оба опираются на этот пакет).
