# Timing Plan russkiy-yazyk-g3-l-0008 — Определение типов текстов

## Ключевое правило
`TARGET_LESSON_DURATION = 45 минут`. Учитывает речь + обдумывание + ответ + работу с листом + переходы + проверку + рефлексию, не только речь ведущего.

## Обязательная структура (`docs/production/LESSON_STRUCTURE_STANDARD.md`)
`greeting → explanation×4 → [task_attempt+task_review]×4 (физкультминутка между заданием 1 и 2) → summary → homework`. 4 задания — максимум, допустимый для 3 класса (`config/lesson-structure.json → max_exercises_by_grade.3 = 4`).

## Блоки

| block_id | время | длительность | назначение | activity_type | lesson_stage | речь | деятельность ученика | лист | пауза | переход |
|---|---|---|---|---|---|---|---|---|---|---|
| block-01 | 00:00–01:40 | 100с | Поприветствовать, подвести к теме | explanation | greeting | 85 | 0 | 0 | 0 | 15 |
| block-02 | 01:40–05:00 | 200с | Повторить, что такое текст | question | explanation | 140 | 20 | 0 | 30 | 10 |
| block-03 | 05:00–09:20 | 260с | Тип 1: повествование | explanation | explanation | 190 | 20 | 0 | 40 | 10 |
| block-04 | 09:20–13:40 | 260с | Тип 2: описание | explanation | explanation | 190 | 20 | 0 | 40 | 10 |
| block-05 | 13:40–17:40 | 240с | Тип 3: рассуждение + мнемоника | explanation | explanation | 170 | 20 | 0 | 40 | 10 |
| block-06a | 17:40–21:00 | 200с | Задание 1: сформулировать | student_action | task_attempt | 30 | 0 | 170 | 0 | 0 |
| block-06b | 21:00–22:50 | 110с | Задание 1: проверка | checking | task_review | 60 | 20 | 0 | 0 | 0 |
| block-07 | 22:50–24:50 | 120с | Физкультминутка (сидя) | transition | physical_break | 40 | 0 | 0 | 80 | 0 |
| block-08a | 24:50–27:50 | 180с | Задание 2: сформулировать | student_action | task_attempt | 30 | 0 | 150 | 0 | 0 |
| block-08b | 27:50–29:50 | 120с | Задание 2: проверка | checking | task_review | 65 | 20 | 0 | 0 | 0 |
| block-09a | 29:50–33:10 | 200с | Задание 3: сформулировать | student_action | task_attempt | 30 | 0 | 170 | 0 | 0 |
| block-09b | 33:10–35:00 | 110с | Задание 3: проверка | checking | task_review | 60 | 20 | 0 | 0 | 0 |
| block-10a | 35:00–39:30 | 270с | Задание 4: сформулировать | student_action | task_attempt | 30 | 0 | 240 | 0 | 0 |
| block-10b | 39:30–41:40 | 130с | Задание 4: проверка | checking | task_review | 70 | 25 | 0 | 0 | 0 |
| block-11 | 41:40–43:20 | 100с | Итог урока | reflection | summary | 75 | 25 | 0 | 0 | 0 |
| block-12 | 43:20–45:00 | 100с | Домашнее задание | explanation | homework | 100 | 0 | 0 | 0 | 0 |

## Сводка

| Категория | Итого |
|---|---|
| TOTAL | 2700с (45:00) |
| TEACHER (речь) | 1365с (22:45) |
| STUDENT (мышление+ответ) | 190с (03:10) |
| WORKSHEET (работа с листом) | 730с (12:10) |
| PAUSE | 230с (03:50) |
| TRANSITIONS | 55с (00:55) |
| CHECKING (в task_review) | 130с (02:10) |

Статус: план синхронизирован с `script.data.json`. `node scripts/check-timing.mjs` — TOTAL_CALCULATED 45:00, RESULT PASS (см. итоговый отчёт для точного вывода команды).
