---
name: plan-exercises
description: Проектирование педагогического содержания заданий рабочего листа ДО написания их текста — exercise-plan.md/exercises.json. НЕ пишет HTML и не финализирует детскую формулировку. Использовать после /plan-lesson (brief/methodology/OVZ-параметры готовы), до фактического текста заданий (worksheet-author) и до /create-worksheet версточной части.
---

# /plan-exercises

Результат — `04-worksheet/exercise-plan.md` + `exercises.json` (`schemas/exercise.schema.json`). Отвечает на вопрос «зачем каждое задание нужно» ДО того, как оно написано.

**Перед проектированием заданий — обязательно** искать подходящие готовые задания в `111\Рабочие тетради- задания\` (адаптировать под тему/уровень, без ссылок на источник/номер/страницу); если подходящих нет — использовать `docs/production/EXERCISE_TYPE_CATALOG.md`. См. `docs/production/METHODOLOGY_SOURCES_STANDARD.md`.

## Цепочка агентов

1. `worksheet-instructional-designer` — скелет: сколько заданий, какого типа, в каком порядке, прогрессия сложности (`04-worksheet/content.json`, только `exercise_id`/`type`/`difficulty`). Лимит по классу — 1/2 класс: не более 3, 3/4 класс: до 4 (`docs/production/LESSON_STRUCTURE_STANDARD.md` §2, `config/lesson-structure.json`).
2. `exercise-content-designer` — для каждого `exercise_id`: `objective_id`, `skill_id`, `pedagogical_role`, `cognitive_operation`, `support_level`, черновые `instruction`/`task_content`/`answer_model`, `estimated_time_seconds`, `expected_error`, `hint`.
3. `ovz-lesson-adapter` — сверка параметров поддержки (`support_level`, `visual_support`) с производственными параметрами ОВЗ урока.

## Критерии готовности
- Каждое задание имеет `objective_id`, указывающий на реальную цель из `lesson.json.learning_objectives`.
- Задание без педагогической функции — удалено, не оставлено «для количества».
- `estimated_time_seconds` реалистичны (используются `/check-timing` для сверки с бюджетом сценария).

## Что НЕ делать
- Не писать финальную детскую формулировку здесь — это `worksheet-author` (после этого skill, часть `/create-worksheet`).
- Не верстать HTML.
- Не проверять разнообразие/новизну здесь — это `/check-duplicates`.

## Выход
`04-worksheet/exercise-plan.md`/`exercises.json` готовы, `EXERCISE_PLAN_READY = PASSED` → `/create-worksheet` (формулировка + верстка).
