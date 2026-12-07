# Exercise Plan matematika-g3-l-0008 — Изображение фигур: отрезок, прямоугольник, квадрат с заданными измерениями; обозначение фигур буквами

> worksheet-instructional-designer + exercise-content-designer выполнены напрямую (быстрый режим), синхронизировано 1:1 с `03-script/script.data.json`.

| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_ref |
|---|---|---|---|---|---|---|---|---|---|---|
| L008-E001 | Чертить отрезок заданной длины линейкой | draw-segment-with-ruler | practice | draw-and-label | construction | intro | start-point-provided | 100с | начертить + подписать | scene-03a |
| L008-E002 | Чертить квадрат с заданной стороной по клеткам | draw-square-on-grid | reinforce | draw-and-label | construction | core | start-point-provided | 105с | начертить + подписать | scene-05a |
| L008-E003 | Чертить прямоугольник с заданными сторонами по клеткам | draw-rectangle-on-grid | check | draw-and-label | construction | core | start-point-provided | 110с | начертить + подписать | scene-06a |
| L008-E004 | Читать обозначение готовой фигуры буквами | read-figure-name-from-letters | check | read-and-write | recognition | challenge | example-provided | 50с | назвать/записать | scene-07a |

Σ estimated_time = 365с = WORKSHEET (script) 06:05 — точное совпадение.

## Обоснование
- **E001-E003** — прогрессия построения: отрезок (линейка) → квадрат (клетки, равные стороны) → прямоугольник (клетки, разные стороны) — нарастающая сложность.
- **E004** — принципиально ДРУГАЯ механика (чтение, не построение) — намеренное снижение моторной нагрузки к концу урока (adaptation-7-2-methodologist §3) и проверка обратного навыка (понимание обозначения, не только его создание).
- Периметр НЕ используется ни в одном задании — тема будущих уроков `matematika-g3-l-0022..0024` (mathematics-expert подтвердил отсутствие забегания вперёд).

## Разнообразие
E001-E003 используют одинаковый exercise_type (draw-and-label) и cognitive_operation (construction) — `node scripts/check-duplicates.mjs --global` изначально пометил трио как `MECHANICAL_DUPLICATE`. Зафиксировано как `justified_repetition` в `exercises.json` (E002 и E003 ссылаются на E001): РАЗНЫЕ фигуры (отрезок/квадрат/прямоугольник) с разным числом элементов построения (1 линия / 4 равные стороны / 4 разные стороны) — прогрессия навыка, устойчивая отработанная форма ответа «начерти+подпиши» снижает нагрузку на понимание формата задания у ребёнка 3 класса с ОВЗ 7.2, позволяя сосредоточиться на смене содержательного признака. Одобрено `adaptation-7-2-methodologist` (реальный Agent-tool проход). После добавления обоснования `node scripts/check-duplicates.mjs --global` → △ (justified), exit code 0. E004 — другой exercise_type и cognitive_operation, не требует обоснования.

Статус: `EXERCISE_PLAN_READY`.
