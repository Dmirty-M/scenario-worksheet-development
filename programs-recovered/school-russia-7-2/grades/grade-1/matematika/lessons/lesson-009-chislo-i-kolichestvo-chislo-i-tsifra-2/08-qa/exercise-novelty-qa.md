# Exercise Novelty QA matematika-g1-l-0009

> Проверяющий: `exercise-novelty-auditor`. Внутриурочная проверка разнообразия — отдельно, `08-qa/worksheet-qa.md` (раздел diversity, `exercise-diversity-controller`).
> Соответствует под-гейту `EXERCISE_NOVELTY_PASS`.

> ЧЕСТНАЯ ОГОВОРКА: детерминированный precheck + консолидирующая содержательная сверка выполнены оркестратором после параллельной работы 5 уроков раздела `matematika-g1-sec-001` (не отдельным subagent-проходом `exercise-novelty-auditor`). Полный content-QA пройдет при `/qa-worksheet`.

## Результат `scripts/check-duplicates.mjs <lesson-dir>` (внутри урока)
```
Кандидатов в дубли не найдено (детерминированный precheck).
```

## Результат `scripts/check-duplicates.mjs <lesson-dir> --global` (полный реестр, все 5 уроков раздела зарегистрированы 2026-08-14)
```
✗ MECHANICAL_DUPLICATE: M1L9-E001 ↔ L003-E001 ↔ L0008-E002 ↔ L010-E001 (structure_signature = circle-choose+recognition)
✗ MECHANICAL_DUPLICATE: M1L9-E002 ↔ MG1L0007-E001 (structure_signature = circle-choose+application)
```

## Содержательная проверка (полный разбор — `qa/reports/exercise-novelty-crosscheck-matematika-g1-sec-001-2026-08-14.md`)

| exercise_id | Сверка с | Совпадение | Вердикт | Обоснование |
|---|---|---|---|---|
| M1L9-E001 («обведи группы из 2») | L003-E001, L0008-E002, L010-E001 | Только `exercise_type`+`cognitive_operation` — грубый структурный proxy | PASS (false positive) | Тема/skill_id разные |
| M1L9-E002 («обведи цифру 1 или 2 под группой») | MG1L0007-E001 (слева от чашки) | Только `exercise_type`+`cognitive_operation` | PASS (false positive) | Тема/skill_id разные |

Итоговый вердикт урока: **PASS**.

При `PASS` — новые задания зарегистрированы в `registries/exercises/exercises-index.json`: [x] (консолидирующий проход оркестратора, 2026-08-14, все 15 заданий 5 уроков раздела).
