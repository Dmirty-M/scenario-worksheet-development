# Exercise Novelty QA matematika-g1-l-0003

> Проверяющий: `exercise-novelty-auditor`. Внутриурочная проверка разнообразия — отдельно, `08-qa/worksheet-qa.md` (раздел diversity, `exercise-diversity-controller`).
> Соответствует под-гейту `EXERCISE_NOVELTY_PASS`.

> ЧЕСТНАЯ ОГОВОРКА: детерминированный precheck + консолидирующая содержательная сверка выполнены оркестратором после параллельной работы 5 уроков раздела `matematika-g1-sec-001` (не отдельным subagent-проходом `exercise-novelty-auditor`). Полный content-QA пройдет при `/qa-worksheet`.

## Результат `scripts/check-duplicates.mjs <lesson-dir>` (внутри урока)
```
Кандидатов в дубли не найдено (детерминированный precheck).
```

## Результат `scripts/check-duplicates.mjs <lesson-dir> --global` (полный реестр, все 5 уроков раздела зарегистрированы 2026-08-14)
```
✗ MECHANICAL_DUPLICATE: L003-E001 ↔ L0008-E002 ↔ M1L9-E001 ↔ L010-E001 (structure_signature = circle-choose+recognition)
```

## Содержательная проверка (полный разбор — `qa/reports/exercise-novelty-crosscheck-matematika-g1-sec-001-2026-08-14.md`)

| exercise_id | Сверка с | Совпадение | Вердикт | Обоснование |
|---|---|---|---|---|
| L003-E001 («слева от мяча») | L0008-E002 (узнай цифру 1 среди букв), M1L9-E001 (обведи группы из 2), L010-E001 (обведи группы из 3 + напиши цифру) | Только `exercise_type=circle-choose` + `cognitive_operation=recognition` — грубый структурный proxy, формат ответа «обведи кружком» стандартен для входных заданий 1 класса на любую новую тему | PASS (false positive) | Тема/предмет/skill_id у всех четырёх разные (пространств. отношения / цифра 1 / счёт 2 / счёт 3), реального совпадения содержания нет |

Итоговый вердикт урока: **PASS**.

При `PASS` — новые задания зарегистрированы в `registries/exercises/exercises-index.json`: [x] (консолидирующий проход оркестратора, 2026-08-14, все 15 заданий 5 уроков раздела).
