# QA Gates

12 обязательных гейтов. Ни один урок не считается готовым только потому, что HTML или сценарий существует — каждый гейт требует явного `PASS` от независимого reviewer-агента, зафиксированного в `lesson.json.qa.gates` (см. `schemas/qa-report.schema.json`).

| Gate | Условие PASS | Основной(е) reviewer(ы) |
|---|---|---|
| **1. curriculum** | Урок существует в `registries/curriculum/curriculum.json`, `lesson.json` совпадает с записью | `curriculum-alignment-reviewer` |
| **2. sources** | Источники определены, provenance проставлен, статус источников `VERIFIED`/`USER_APPROVED` | `source-verifier` |
| **3. methodology** | Цели, результаты, содержание согласованы с нормативом и методикой | `education-compliance-reviewer`, `primary-school-methodologist` |
| **4. subject accuracy** | Профильный эксперт подтвердил предметную корректность | соответствующий subject-expert (категория C) |
| **5. adaptation** | Материал проверен с учетом варианта 7.2 | `adaptation-7-2-methodologist`, `correctional-pedagogy-reviewer` |
| **6. script** | Сценарий проверен (язык, возраст, нагрузка, вовлечение, предмет) | категория B, C, D, G |
| **7. worksheet** | Рабочий лист проверен (сложность, доступность, типографика) | категория E, F |
| **8. answers** | Все задания независимо решены/проверены | `answer-key-reviewer`, `math-verifier` |
| **9. alignment** | Сценарий и рабочий лист согласованы между собой | `script-worksheet-alignment-reviewer` |
| **10. language** | Язык проверен (грамотность + понятность ребенку) | `russian-proofreader`, `child-language-editor` |
| **11. HTML/PDF** | Верстка и PDF проверены (A4, page breaks, обрезка) | `pdf-render-reviewer` |
| **12. final** | Независимый финальный допуск | `final-gate-reviewer` |

## Под-гейты (введены для тайминга/ОВЗ/заданий/структуры урока)

14 гранулярных под-гейтов — обязательные предусловия PASS своего родительского гейта. Хранятся в том же `lesson.json.qa.gates` (открытая карта, без изменения схемы) и в `gate`-enum `schemas/qa-report.schema.json`.

| Под-гейт | Родительский гейт | Reviewer | Условие PASS |
|---|---|---|---|
| `TIMING_PLAN_READY` | GATE 6 | `lesson-timing-designer` + `script-activity-architect` | `timing-plan.md/.json` заполнен, сумма блоков в коридоре 44:00–46:00 |
| `ACTIVITY_BALANCE_PASS` | GATE 6 | `cognitive-load-reviewer` | Нет длинных монологов/монотонных блоков практики подряд |
| `OVZ_CONTENT_REVIEW_PASS` | GATE 5 | `correctional-pedagogy-reviewer` | Параметры `ovz-lesson-adapter` реально реализованы, адаптация ≠ примитивное упрощение |
| `EXERCISE_PLAN_READY` | GATE 7 | `worksheet-instructional-designer` (самопроверка структуры) | `exercise-plan.md`/`exercises.json` существует, каждое задание имеет `objective_id` |
| `EXERCISE_CONTENT_PASS` | GATE 4 / GATE 7 | subject-expert | Содержание заданий (`exercises.json`) педагогически и предметно обосновано |
| `EXERCISE_DIVERSITY_PASS` | GATE 7 | `exercise-diversity-controller` | Нет accidental duplicate внутри урока |
| `EXERCISE_NOVELTY_PASS` | GATE 7 | `exercise-novelty-auditor` | Нет accidental duplicate относительно соседних уроков/глобального реестра |
| `ANSWER_KEY_PASS` | GATE 8 | `answer-key-reviewer` (+`math-verifier`) | Все ответы независимо перепроверены |
| `WORKSHEET_TIMING_PASS` | GATE 7 | `script-worksheet-task-mapper` | Σ `estimated_time_seconds` заданий ≤ время, выделенное сценарием |
| `SCRIPT_WORKSHEET_ALIGNMENT_PASS` | GATE 9 | `script-worksheet-task-mapper` (рабочий) → `script-worksheet-alignment-reviewer` (финал) | Карта соответствия scene↔exercise полная и непротиворечивая |
| `FINAL_TIMING_PASS` | GATE 6 | `script-timing-auditor` | Независимый пересчет готового сценария укладывается в целевой диапазон |
| `LESSON_STRUCTURE_PASS` | GATE 6 | `script-timing-auditor` (`scripts/check-lesson-structure.mjs`) | Все обязательные этапы (`config/lesson-structure.json`) присутствуют, в правильном порядке, пауза 30 сек + блок проверки после каждого `task_attempt`, физкультминутка между заданиями 1 и 2, итоги и домашнее задание с конкретной формулировкой (заголовок «Домашнее задание», без расплывчатых фраз, с указанием количества/номера задания — см. `docs/production/LESSON_STRUCTURE_STANDARD.md` §8) |
| `EXERCISE_COUNT_LIMIT_PASS` | GATE 7 | `exercise-diversity-controller` (`scripts/check-lesson-structure.mjs`) | Количество заданий ≤ лимита класса (1/2 кл — 3, 3/4 кл — 4) и совпадает с числом пар `task_attempt`/`task_review` сценария |
| `VOCABULARY_BLOCK_PASS` | GATE 6 | `script-timing-auditor` (структура/позиция) + `russian-language-expert` (точность слов) | Блок словарных слов присутствует и на верной позиции для русского языка; отсутствует для остальных предметов |

Родительский GATE не может быть `PASSED`, если хотя бы один из его под-гейтов не `PASSED`/`WAIVED_BY_HUMAN`.

## Консолидация повторных ролей (решение пользователя, 2026-08-16)
Раньше 5 ролей вызывались ДВАЖДЫ на урок — отдельно в `/qa-script` (на сценарии) и отдельно в `/qa-worksheet` (на рабочем листе): `age-appropriateness-reviewer`, `cognitive-load-reviewer`, `correctional-pedagogy-reviewer`, `adaptation-7-2-methodologist`, `child-language-editor`, `russian-proofreader`. Пользователь запросил сократить время полного QA-прохода — по явному решению это ОДИН consolidated-проход, не два: каждая из этих 6 ролей теперь читает `03-script/script.md` И `04-worksheet/content.md` ОДНИМ вызовом и пишет ОДИН отчёт на весь пакет урока, вместо двух отдельных. Экономит ~5-6 subagent-вызовов на урок.

**Расположение**: перенесено в `/qa-worksheet` шаг 6 (требует готовности ОБОИХ артефактов — сценария и листа). `/qa-script` эти роли больше не вызывает.

**Следствие**: `GATE_5_ADAPTATION` и `GATE_10_LANGUAGE` не могут закрыться на стадии `SCRIPT_REVIEW`, если рабочий лист ещё не начат — это ожидаемо (раньше сценарий мог формально пройти эти гейты независимо от готовности листа, теперь нет). Не применять этот consolidated-подход, если сценарий и лист урока содержательно расходятся настолько, что проверка "одним взглядом" теряет смысл (в таком случае — вернуть роли к раздельному вызову для конкретного урока, это не догма).

**Что НЕ тронуто** (пользователь не просил): `math-verifier`, `answer-key-reviewer`, `pdf-render-reviewer`, `accessibility-reviewer`, `typography-reviewer`, все GATE 1-4/8/9/11/12 роли — вызываются как прежде.

## Правило waiver
Гейт можно пропустить ТОЛЬКО по явному письменному решению пользователя, зафиксированному в `lesson.json.qa.waivers[]` (`gate`, `approved_by`, `reason`, `date`). Агенты не имеют права самостоятельно проставлять `WAIVED_BY_HUMAN`.

## Проблема в curriculum, найденная во время QA
Reviewer НЕ правит `registries/curriculum/curriculum.json` сам. Порядок действий:
1. Зафиксировать finding с точным описанием расхождения.
2. Перевести `lesson.json.status = NEEDS_HUMAN_REVIEW`, `blocked_reason` = ссылка на finding.
3. Дождаться решения пользователя → только затем `curriculum-architect` вносит правку реестра.

См. также `.claude/rules/maker-checker.md`, `docs/qa/DEFINITION_OF_DONE.md`.
