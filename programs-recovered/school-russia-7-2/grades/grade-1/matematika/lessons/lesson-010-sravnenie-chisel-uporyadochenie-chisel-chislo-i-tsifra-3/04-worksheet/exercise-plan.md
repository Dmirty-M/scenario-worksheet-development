# План заданий рабочего листа — matematika-g1-l-0010

> Отвечает на вопрос «зачем каждое задание нужно» ДО текста. Source of truth содержания — `exercises.json`. Быстрый пилотный режим — оркестрация без отдельных subagent-проходов (worksheet-instructional-designer/exercise-content-designer), по аналогии с `russkiy-yazyk-g4-l-0001` v0.2. Лимит класса 1 — не более 3 заданий (`config/lesson-structure.json`) — выдержан.

| № | exercise_id | objective_id | Тип | Когнитивная операция | Педагогическая роль | Зачем нужно |
|---|---|---|---|---|---|---|
| 1 | L010-E001 | lo-1-poznakomit-s-chislom-i-tsifroy-3 | circle-choose | recognition | introduce | Узнавание количества «3» среди отвлекающих групп (1,2,4) + тренировка написания цифры 3 — прямая проверка нового материала, введённого на этапе `explanation` |
| 2 | L010-E002 | lo-3-sravnivat-cherez-pary | match | comparison | practice | Самостоятельное применение приёма «составление пар» (введён в объяснении на ДРУГОМ материале — треугольниках) к новому материалу — проверка переноса приёма, а не механического повтора демонстрации |
| 3 | L010-E003 | lo-4-uporyadochit-chisla-1-2-3 | sort-classify | comparison (упорядочение) | check | Финальное, самое трудоёмкое задание — синтез предыдущих двух умений (счёт в пределах 3 + сравнение) в новом действии: упорядочение последовательности, опирающееся на уже полученные в задании 2 выводы |

## Почему это НЕ три вариации одного и того же задания
- Разный `exercise_type` (circle-choose / match / sort-classify), разная `cognitive_operation` (recognition / comparison-pairing / comparison-ordering).
- Разные предметы: вишенки (E001) → зайцы/морковки (E002) → конфеты (E003) — намеренно НЕ пересекаются с материалом объяснения (кружки/треугольники) и НЕ повторяют объекты соседних уроков l-0008 (гриб/яблоко/цветок), l-0009 (🍄🍁🍎🥕/⚽✏️⭐/🎈🍂🧤).
- Прогрессия сложности: intro (узнавание) → core (парное сравнение) → challenge (упорядочение трёх групп) — соответствует дифференциации `02-methodology/methodology.md §5`.

## Проверки
- `node scripts/check-timing.mjs` — `WORKSHEET (exercises estimate) -> PASS` (350 сек ≤ 350 сек, заложенных в script.data.json).
- `node scripts/check-lesson-structure.mjs` — `EXERCISE_COUNT_LIMIT_PASS`-эквивалент: 3 задания = лимит класса 1, `PASS`.
- `node scripts/check-duplicates.mjs` (локально и `--global`) — 0 кандидатов в дубли.

→ `EXERCISE_PLAN_READY = PASSED` (см. lesson.json.qa.gates).
