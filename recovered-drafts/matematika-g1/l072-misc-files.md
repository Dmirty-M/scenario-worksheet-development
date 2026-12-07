=== 03-script/timing-plan.json (l-0072) ===
{
  "lesson_id": "matematika-g1-l-0072",
  "description": "Машиночитаемый timing-plan. Итоговые цифры взяты из фактической суммы timing_breakdown сцен script.data.json (2040 сек = 34:00) — см. timing-plan.md.",
  "target_duration_seconds": 2040,
  "draft_range_seconds": { "min": 1980, "max": 2100 },
  "blocks": [
    { "block_id": "block-01", "start_time": "00:00", "end_time": "01:30", "duration_seconds": 90, "purpose": "Приветствие", "activity_type": "transition", "teacher_speech": 70, "student_activity": 0, "worksheet": 0, "pause": 0, "transition": 20 },
    { "block_id": "block-02", "start_time": "01:30", "end_time": "04:40", "duration_seconds": 190, "purpose": "Объяснение-открытие правила", "activity_type": "explanation", "teacher_speech": 170, "student_activity": 0, "worksheet": 0, "pause": 0, "transition": 20 },
    { "block_id": "block-03", "start_time": "04:40", "end_time": "09:10", "duration_seconds": 270, "purpose": "Задание 1 — попытка", "activity_type": "student_action", "teacher_speech": 90, "student_activity": 0, "worksheet": 130, "pause": 30, "transition": 20 },
    { "block_id": "block-04", "start_time": "09:10", "end_time": "11:30", "duration_seconds": 140, "purpose": "Задание 1 — проверка", "activity_type": "checking", "teacher_speech": 100, "student_activity": 30, "worksheet": 0, "pause": 0, "transition": 10 },
    { "block_id": "block-05", "start_time": "11:30", "end_time": "14:30", "duration_seconds": 180, "purpose": "Физкультминутка", "activity_type": "transition", "teacher_speech": 85, "student_activity": 80, "worksheet": 0, "pause": 0, "transition": 15 },
    { "block_id": "block-06", "start_time": "14:30", "end_time": "16:20", "duration_seconds": 110, "purpose": "Объяснение — проверяй счётом", "activity_type": "explanation", "teacher_speech": 90, "student_activity": 0, "worksheet": 0, "pause": 0, "transition": 20 },
    { "block_id": "block-07", "start_time": "16:20", "end_time": "20:50", "duration_seconds": 270, "purpose": "Задание 2 — попытка", "activity_type": "student_action", "teacher_speech": 90, "student_activity": 0, "worksheet": 130, "pause": 30, "transition": 20 },
    { "block_id": "block-08", "start_time": "20:50", "end_time": "23:10", "duration_seconds": 140, "purpose": "Задание 2 — проверка", "activity_type": "checking", "teacher_speech": 100, "student_activity": 30, "worksheet": 0, "pause": 0, "transition": 10 },
    { "block_id": "block-09", "start_time": "23:10", "end_time": "27:40", "duration_seconds": 270, "purpose": "Задание 3 — попытка", "activity_type": "student_action", "teacher_speech": 100, "student_activity": 0, "worksheet": 120, "pause": 30, "transition": 20 },
    { "block_id": "block-10", "start_time": "27:40", "end_time": "30:00", "duration_seconds": 140, "purpose": "Задание 3 — проверка", "activity_type": "checking", "teacher_speech": 100, "student_activity": 30, "worksheet": 0, "pause": 0, "transition": 10 },
    { "block_id": "block-11", "start_time": "30:00", "end_time": "32:30", "duration_seconds": 150, "purpose": "Итоги", "activity_type": "reflection", "teacher_speech": 100, "student_activity": 30, "worksheet": 0, "pause": 0, "transition": 20 },
    { "block_id": "block-12", "start_time": "32:30", "end_time": "34:00", "duration_seconds": 90, "purpose": "Домашнее задание", "activity_type": "explanation", "teacher_speech": 55, "student_activity": 0, "worksheet": 0, "pause": 15, "transition": 20 }
  ]
}

=== 03-script/timing-plan.md (l-0072) — краткая читаемая версия ===
# Timing Plan matematika-g1-l-0072 — Перестановка слагаемых при сложении чисел

Итог: 2040 сек = 34:00 (DRAFT_IN_RANGE для 1 класса, ступенчатый режим — см. .claude/rules/sufler-pages-2-3-class.md про особый режим старших классов; для 1 класса жёсткого 45-минутного коридора не задано).

| Категория | Итого, сек |
|---|---|
| TEACHER (речь) | 1150 |
| STUDENT (ответ/движение) | 200 |
| WORKSHEET (работа с листом) | 380 |
| PAUSE (30-сек самостоятельная работа + ДЗ-пауза) | 105 |
| TRANSITIONS | 205 |
| **TOTAL** | **2040** |

Подробная раскладка по блокам — `timing-plan.json`. Статус: `lesson.json.qa.gates.TIMING_PLAN_READY = PASS`.

=== 03-script/worksheet-mapping.md (l-0072) ===
# Script ↔ Worksheet Mapping matematika-g1-l-0072

| scene_id | exercise_id | Объяснено до задания? | Время сцены vs estimated_time | Ответ не раскрыт заранее? | Содержание совпадает? |
|---|---|---|---|---|---|
| scene-03/04 | L0072-E001 | Да (scene-02 — демонстрация правила) | 270с попытка / 140с проверка, соответствует листу | Да | Да (равенства листа совпадают со сценарием) |
| scene-07/08 | L0072-E002 | Да (scene-06 — «проверяй счётом») | 270с / 140с | Да | Да |
| scene-09/10 | L0072-E003 | Да (вводная фраза в самой попытке) | 270с / 140с | Да | Да |

## Задания worksheet, не упомянутые сценарием
нет

## Сцены с работой по листу, не привязанные к exercise_id
нет

Статус: `lesson.json.script_worksheet_alignment.status = ALIGNED`.

=== 03-script/storyboard.md (l-0072) ===
# Раскадровка matematika-g1-l-0072

| Сцена | Таймкод | Визуал | Действие в кадре | Реквизит | Примечание |
|---|---|---|---|---|---|
| scene-01 | 00:00 | Ведущая, Пик, Тиша в кадре | Приветствие, показ листа и карандаша | рабочий лист 112, карандаш | — |
| scene-02 | 01:30 | На столе/доске — кружки двух цветов | Ведущая выкладывает и переставляет кружки, считает вслух | кружки/кубики 2 цветов (7 шт) | Демонстрация идёт на столе, не на экране — см. .claude/rules/no-screen-animation-in-lesson.md |
| scene-05 | 11:30 | Ведущая в полный рост | Хлопки, кружение | — | Физкультминутка |
| scene-11 | 30:00 | Итоговая карточка на доске | Повтор пар равенств | — | — |
| scene-12 | 32:30 | Ведущая, Пик, Тиша | Прощание | — | — |

=== 03-script/screen-content.md (l-0072) ===
# Экранные материалы matematika-g1-l-0072

| Сцена | on_screen_text (титр) | Источник | Синхронизация с exercise_id |
|---|---|---|---|
| scene-01 | «Открываем правило» | script.data.json | — |
| scene-02 | «Слагаемые можно менять местами» | script.data.json | — |
| scene-03 | «Задание 1. Переставь слагаемые» | script.data.json | L0072-E001 |
| scene-07 | «Задание 2. Проверь равенства» | script.data.json | L0072-E002 |
| scene-09 | «Задание 3. Найди пары» | script.data.json | L0072-E003 |
| scene-12 | «Домашнее задание» | script.data.json | — |

Никакой анимации/появления объектов на экране — только статичные титры-подписи; вся предметная демонстрация идёт на столе/доске руками ведущей (см. .claude/rules/no-screen-animation-in-lesson.md).

=== 04-worksheet/exercise-plan.md (l-0072) ===
# Exercise Plan matematika-g1-l-0072 — Перестановка слагаемых при сложении чисел

| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_block |
|---|---|---|---|---|---|---|---|---|---|---|
| L0072-E001 | obj-1-perestavit-slagaemye | apply-commutative-property-to-given-equation | practice | write-answer-structured | применение правила к готовым числам | intro | структура с данной суммой | 130с | число в клетке | scene-03/04 |
| L0072-E002 | obj-2-proverit-ravenstvo | verify-commutative-equality-by-counting | practice | true-false | проверка равенства счётом (с ловушкой) | core | знак +/− | 130с | знак в клетке | scene-07/08 |
| L0072-E003 | obj-3-naiti-pary-ravnyh-summ | match-equal-sums-after-swap | assessment | match | перенос правила, поиск пары по сумме | challenge | нет (самостоятельно) | 120с | линия соединения | scene-09/10 |

Полная версия — `exercises.json` (schemas/exercise.schema.json). Статус: `EXERCISE_PLAN_READY = PASS`.

=== 04-worksheet/content.md (l-0072) ===
# Содержание рабочего листа matematika-g1-l-0072 — Перестановка слагаемых при сложении чисел

Машиночитаемая версия (обязательна для вёрстки) — `content.json`.

### Задание 1 (L0072-E001)
- Тип: write-answer-structured
- Инструкция: «Переставь слагаемые в каждом равенстве и запиши сумму.»
- Сложность: intro
- Связь со сценарием: scene-03/scene-04
- Ответ: см. `05-answers/answers.md`

### Задание 2 (L0072-E002)
- Тип: true-false
- Инструкция: «Проверь равенства. Поставь +/−.»
- Сложность: core
- Связь со сценарием: scene-07/scene-08
- Ответ: см. `05-answers/answers.md`

### Задание 3 (L0072-E003)
- Тип: match
- Инструкция: «Соедини линией примеры с одинаковой суммой.»
- Сложность: challenge
- Связь со сценарием: scene-09/scene-10
- Ответ: см. `05-answers/answers.md`

=== 06-visuals/visual-brief.md (l-0072) ===
# Визуальное ТЗ matematika-g1-l-0072

Урок не требует отдельных иллюстраций — все задания представляют собой числовые равенства
и схемы, оформляемые стандартными компонентами шаблона (`.grid-bg`, инлайн-клетки, линии
соединения для match). Новых ассетов не требуется.

| asset_id | Назначение | Статус |
|---|---|---|
| — | нет новых ассетов | NOT_REQUIRED |

=== 06-visuals/assets.json (l-0072) ===
{
  "lesson_id": "matematika-g1-l-0072",
  "description": "Список ассетов, используемых в уроке. Ведет asset-manager, синхронизируется с registries/assets/assets-index.json.",
  "assets": []
}

=== 07-production/props.md (l-0072) ===
# Реквизит matematika-g1-l-0072

| Сцена | Реквизит | Кто готовит | Примечание |
|---|---|---|---|
| scene-02 | 7 небольших предметов двух цветов (кружки/кубики/пуговицы) | видео-команда | для демонстрации перестановки слагаемых на столе |
| scene-01, scene-12 | Рабочий лист 112, карандаш | ребёнок/родитель | стандартный реквизит каждого урока |

=== 07-production/shooting-notes.md (l-0072) ===
# Съемочные заметки matematika-g1-l-0072

## Локация / фон
Стандартная студийная локация проекта (стол/доска в кадре) — без изменений от соседних уроков блока.

## Свет / ракурсы по сценам
Стандартная схема: общий план в приветствии/прощании, крупный план рук/стола в сценах
демонстрации (scene-02) и работы с листом (scene-03/07/09).

## Тайминг съемочного дня
Съёмка объединяется с соседними уроками блока (112-114) в одну смену — сценарии однотипны по
структуре (12 сцен, та же физкультминутка-позиция), реквизит минимальный.
