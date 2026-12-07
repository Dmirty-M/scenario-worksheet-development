---
name: create-worksheet
description: Создание рабочего листа — от learning objectives к exercise plan, содержанию, проверкам разнообразия/новизны/ответов, и только затем HTML. Использовать после /plan-exercises завершен. НЕ начинать сразу с HTML или с текста заданий без предварительного exercise-plan.
---

# /create-worksheet

Работает по схемам `schemas/exercise.schema.json` (педагогическое содержание) и `schemas/worksheet-content.schema.json` (презентация). Контент отделен от представления — см. `docs/architecture/CONTENT_MODEL.md`.

## Запрещенный pipeline
```
ТЕМА → генерация 10 заданий сразу → HTML
```

## Правильный pipeline (см. `docs/production/WORKSHEET_STANDARD.md`)
```
LESSON OBJECTIVES → SKILLS → WORKSHEET INSTRUCTIONAL DESIGNER → EXERCISE PLAN →
EXERCISE CONTENT DESIGNER → SUBJECT EXPERT → OVZ LESSON ADAPTER →
EXERCISE DIFFICULTY REVIEWER → EXERCISE DIVERSITY CONTROLLER → WORKSHEET AUTHOR →
ANSWER KEY REVIEWER → EXERCISE NOVELTY AUDITOR → SCRIPT-WORKSHEET TASK MAPPER →
WORKSHEET HTML ENGINEER → PDF → VISUAL QA
```

## Цепочка агентов

1. `worksheet-instructional-designer` — скелет `content.json` (типы/порядок/сложность). Количество заданий — в пределах лимита класса: 1 и 2 класс — не более 3, 3 и 4 класс — до 4 (`config/lesson-structure.json → max_exercises_by_grade`, см. `docs/production/LESSON_STRUCTURE_STANDARD.md` §2). Для 1 класса лимит 3 не превышается никогда, даже если тема/общие рекомендации допускают больше.
2. **`/plan-exercises`** (если еще не выполнен): `exercise-content-designer` → `04-worksheet/exercise-plan.md`/`exercises.json` — педагогическое содержание КАЖДОГО задания. HTML на этом шаге НЕ создается.
3. Профильный subject-expert — предметная точность содержания.
4. `ovz-lesson-adapter` — сверка `support_level`/`visual_support` с производственными параметрами урока.
5. `exercise-difficulty-reviewer` — сложность и прогрессия.
6. `/check-duplicates` — `exercise-diversity-controller` — внутриурочное разнообразие (`EXERCISE_DIVERSITY_PASS`). ТОЛЬКО после этого — переход к финальной формулировке.
6a. `/check-lesson-structure` — `exercise-diversity-controller` — лимит числа заданий по классу и совпадение со сценарием (`EXERCISE_COUNT_LIMIT_PASS`).
7. `worksheet-author` — финализирует детскую формулировку в `content.json` (ссылаясь на `exercise_ref`), НЕ меняя содержание из `exercises.json`.
8. `answer-key-reviewer` (+ `math-verifier` при вычислениях) — `05-answers/answers.md`, `ANSWER_KEY_PASS`.
9. `/check-duplicates --global` — `exercise-novelty-auditor` — сверка с соседними уроками/глобальным реестром (`EXERCISE_NOVELTY_PASS`), регистрация новых заданий в `registries/exercises/`.
10. `/sync-script-worksheet` — `script-worksheet-task-mapper` — синхронизация с уже готовым/готовящимся сценарием (`WORKSHEET_TIMING_PASS`).
11. **Только теперь**: `worksheet-html-engineer` верстает `worksheet.html`/`answers.html` СТРОГО по существующему макету из `templates/html/`/`templates/worksheets/` — HTML создается ПОСЛЕ прохождения content QA (шаги 5–10), не до.
12. `typography-reviewer`, `print-css-engineer` — печатная геометрия.
13. `/render-pdf` — рендер и визуальный QA.

## Правила
- HTML создается ТОЛЬКО после content QA (diversity/novelty/answers) пройден — не раньше.
- Никогда не писать HTML "с нуля" мимо существующего макета без явного запроса пользователя.
- `worksheet-author`/`exercise-content-designer` не являются финальными проверяющими собственных заданий/ответов ([[maker-checker]]).

## Выход
`lesson.json.status = HTML_READY` (после верстки) → `/render-pdf`.
