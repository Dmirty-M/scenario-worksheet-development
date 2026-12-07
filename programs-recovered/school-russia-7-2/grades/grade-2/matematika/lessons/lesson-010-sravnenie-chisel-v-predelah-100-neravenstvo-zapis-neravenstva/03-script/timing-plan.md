# Timing Plan matematika-g2-l-0010 — Сравнение чисел в пределах 100. Неравенство, запись неравенства

> Source of truth — `timing-plan.json`. **Построен ПОСЛЕ сценария** (обратный порядок относительно обычного пайплайна) — сценарий взят из источника m2-9-draft дословно, timing-plan описывает уже написанные сцены. Целевая длительность 2700 сек (45:00) — **ФАКТИЧЕСКАЯ 3215 сек (53:35), дельта +8:35**. Принято как исключение (`lesson.json.qa.waivers`), не изменяет проектные стандарты для будущих уроков.

| Блок | Время | Длительность | lesson_stage | activity_type | Назначение |
|---|---|---|---|---|---|
| block-01 | 00:00–02:00 | 120с | greeting | transition | Приветствие |
| block-02 | 02:00–05:00 | 180с | explanation | question | Яблоки 5 и 8 |
| block-03 | 05:00–08:00 | 180с | explanation | explanation | Введение знаков >, <, = |
| block-04 | 08:00–11:00 | 180с | explanation | explanation | Мнемоника «крокодил», запись 8>5, 5=5 |
| block-05 | 11:00–14:00 | 180с | explanation | question | Практика: однозначные числа |
| block-06 | 14:00–17:00 | 180с | explanation | explanation | Правило по десяткам |
| block-07 | 17:00–20:00 | 180с | explanation | explanation | Правило для равных десятков + самопроверка |
| block-08 | 20:00–23:00 | 180с | explanation | student_action | Игра с паузой |
| block-09 | 23:00–26:00 | 180с | explanation | explanation | Разбор ошибки «7>20» |
| block-10 | 26:00–29:00 | 180с | explanation | question | Цепочка из 3 чисел |
| block-11 | 29:00–30:30 | 90с | explanation | reflection | Связующий переход (восполнено) |
| block-12 | 30:30–33:00 | 150с | physical_break | transition | Физкультминутка «рыбки» |
| block-13a/b | 33:00–37:50 | 290с | task_attempt/review | student_action/checking | Задание 1 |
| block-14a/b | 37:50–42:40 | 290с | task_attempt/review | student_action/checking | Задание 2 |
| block-15a/b | 42:40–47:30 | 290с | task_attempt/review | student_action/checking | Задание 3 |
| block-16a/b | 47:30–50:15 | 165с | task_attempt/review | student_action/checking | Задание 4 (цепочки) |
| block-17 | 50:15–52:05 | 110с | summary | reflection | Итоги |
| block-18 | 52:05–53:35 | 90с | homework | explanation | Домашнее задание |

## Обоснование отклонений (см. также lesson.json.qa.waivers)
- **Длительность +8:35**: устная часть источника (0-29 мин) уже была плотной, добавление 4 полных циклов task_attempt/task_review с обязательной паузой 30 сек (config/lesson-structure.json) не умещается в оставшиеся 16 минут исходного тайминга без сокращения содержания — сокращать запрещено прямым указанием пользователя.
- **Физкультминутка перед заданием 1, не между 1 и 2**: положение источника сохранено без изменений.
- **4 задания вместо лимита 3**: все 4 задания дословно из приложения источника.

Статус: `lesson.json.qa.gates.TIMING_PLAN_READY = WAIVED_BY_HUMAN` (check-timing.mjs FAIL, waiver оформлен).
