# Exercise Plan matematika-g3-l-0010 — Работа с информацией: чтение информации, представленной в разной форме

> worksheet-instructional-designer + exercise-content-designer выполнены напрямую (быстрый режим), синхронизировано 1:1 с `03-script/script.data.json`.

| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_ref |
|---|---|---|---|---|---|---|---|---|---|---|
| L010-E001 | Извлекать данные из таблицы | extract-data-from-table | practice | read-table-answer | extraction | intro | example-provided | 90с | ответить на вопросы | scene-03a |
| L010-E002 | Читать столбчатую диаграмму на базовом уровне | read-bar-diagram-basic | reinforce | read-diagram-answer | extraction | core | example-provided | 90с | ответить на вопросы | scene-05a |
| L010-E003 | Извлекать данные из текста и вычислять | extract-data-from-text-and-compute | check | read-text-compute | application | core | example-provided | 100с | вычислить сумму | scene-06a |
| L010-E004 | Сравнивать данные из разных форм | compare-data-across-forms | check | compare-and-find-error | comparison | challenge | visual-support | 110с | найти ошибку | scene-07a |

Σ estimated_time = 390с = WORKSHEET (script) 06:30 — точное совпадение.

## Обоснование
- **E001** — базовое чтение таблицы (`matematika-g1-l-0017`/`0074`, `matematika-g2-l-0060`/`0061`), ровно 4 данных (граница объёма из g1-l-0017).
- **E002** — базовое чтение диаграммы (`matematika-g2-l-0035`), БЕЗ забегания в тему `matematika-g3-l-0029` (подтверждено mathematics-expert).
- **E003** — синтез: извлечение данных из ТЕКСТА + вычисление (сложение, `matematika-g3-l-0006`).
- **E004** — интеграция всей темы урока: сравнение ДВУХ форм представления одной информации (таблица + текст), поиск несоответствия — прямое воплощение названия урока «информация... в разной форме».

## Разнообразие
4 задания используют 4 разных exercise_type (read-table-answer / read-diagram-answer / read-text-compute / compare-and-find-error) и разные формы представления данных (таблица / диаграмма / текст / сравнение двух форм) — E001 и E002 оба "extraction", но разный источник данных (таблица vs диаграмма) и разная механика чтения. Подтверждено `node scripts/check-duplicates.mjs`.

Статус: `EXERCISE_PLAN_READY`.
