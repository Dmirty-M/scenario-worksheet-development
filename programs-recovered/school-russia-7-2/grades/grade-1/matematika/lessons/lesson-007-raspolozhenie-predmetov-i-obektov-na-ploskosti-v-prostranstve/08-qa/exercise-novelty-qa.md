# Exercise Novelty QA matematika-g1-l-0007

> Проверяющий: `exercise-novelty-auditor`. Внутриурочная проверка разнообразия — отдельно, `08-qa/worksheet-qa.md` (раздел diversity, `exercise-diversity-controller`).
> Соответствует под-гейту `EXERCISE_NOVELTY_PASS`.

> ЧЕСТНАЯ ОГОВОРКА: детерминированный precheck + консолидирующая содержательная сверка выполнены оркестратором после параллельной работы 5 уроков раздела `matematika-g1-sec-001` (не отдельным subagent-проходом `exercise-novelty-auditor`). Полный content-QA пройдет при `/qa-worksheet`.

## Результат `scripts/check-duplicates.mjs <lesson-dir>` (внутри урока)
```
△ MECHANICAL_DUPLICATE: MG1L0007-E001 ↔ MG1L0007-E002 ↔ MG1L0007-E003 — объяснено justified_repetition (единый формат ответа по OVZ Production Parameters урока)
```

## Результат `scripts/check-duplicates.mjs <lesson-dir> --global` (полный реестр, все 5 уроков раздела зарегистрированы 2026-08-14)
```
✗ MECHANICAL_DUPLICATE: MG1L0007-E001 ↔ M1L9-E002 (structure_signature = circle-choose+application)
```

## Содержательная проверка (полный разбор — `qa/reports/exercise-novelty-crosscheck-matematika-g1-sec-001-2026-08-14.md`)

| exercise_id | Сверка с | Совпадение | Вердикт | Обоснование |
|---|---|---|---|---|
| MG1L0007-E001 («что слева от чашки?») | M1L9-E002 (обведи цифру 1 или 2 под группой) | Только `exercise_type=circle-choose` + `cognitive_operation=application` — грубый структурный proxy | PASS (false positive) | Тема/skill_id разные (пространственные отношения относительно предмета vs соотнесение количества с цифрой), реального совпадения содержания нет |

Итоговый вердикт урока: **PASS**.

При `PASS` — новые задания зарегистрированы в `registries/exercises/exercises-index.json`: [x] (консолидирующий проход оркестратора, 2026-08-14, все 15 заданий 5 уроков раздела).
