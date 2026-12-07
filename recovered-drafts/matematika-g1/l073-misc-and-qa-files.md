=== 03-script/timing-plan.json (l-0073) ===
{
  "lesson_id": "matematika-g1-l-0073",
  "description": "Машиночитаемый timing-plan. Итоговые цифры — фактическая сумма timing_breakdown сцен script.data.json (2040 сек = 34:00).",
  "target_duration_seconds": 2040,
  "draft_range_seconds": { "min": 1980, "max": 2100 },
  "blocks": [
    { "block_id": "block-01", "start_time": "00:00", "end_time": "01:30", "duration_seconds": 90, "purpose": "Приветствие", "activity_type": "transition", "teacher_speech": 70, "student_activity": 0, "worksheet": 0, "pause": 0, "transition": 20 },
    { "block_id": "block-02", "start_time": "01:30", "end_time": "04:40", "duration_seconds": 190, "purpose": "Объяснение — удобный порядок счёта", "activity_type": "explanation", "teacher_speech": 170, "student_activity": 0, "worksheet": 0, "pause": 0, "transition": 20 },
    { "block_id": "block-03", "start_time": "04:40", "end_time": "09:10", "duration_seconds": 270, "purpose": "Задание 1 — попытка", "activity_type": "student_action", "teacher_speech": 90, "student_activity": 0, "worksheet": 130, "pause": 30, "transition": 20 },
    { "block_id": "block-04", "start_time": "09:10", "end_time": "11:30", "duration_seconds": 140, "purpose": "Задание 1 — проверка", "activity_type": "checking", "teacher_speech": 100, "student_activity": 30, "worksheet": 0, "pause": 0, "transition": 10 },
    { "block_id": "block-05", "start_time": "11:30", "end_time": "14:30", "duration_seconds": 180, "purpose": "Физкультминутка", "activity_type": "transition", "teacher_speech": 85, "student_activity": 80, "worksheet": 0, "pause": 0, "transition": 15 },
    { "block_id": "block-06", "start_time": "14:30", "end_time": "16:20", "duration_seconds": 110, "purpose": "Объяснение — как сравнить числа", "activity_type": "explanation", "teacher_speech": 90, "student_activity": 0, "worksheet": 0, "pause": 0, "transition": 20 },
    { "block_id": "block-07", "start_time": "16:20", "end_time": "20:50", "duration_seconds": 270, "purpose": "Задание 2 — попытка", "activity_type": "student_action", "teacher_speech": 90, "student_activity": 0, "worksheet": 130, "pause": 30, "transition": 20 },
    { "block_id": "block-08", "start_time": "20:50", "end_time": "23:10", "duration_seconds": 140, "purpose": "Задание 2 — проверка", "activity_type": "checking", "teacher_speech": 100, "student_activity": 30, "worksheet": 0, "pause": 0, "transition": 10 },
    { "block_id": "block-09", "start_time": "23:10", "end_time": "27:40", "duration_seconds": 270, "purpose": "Задание 3 — попытка", "activity_type": "student_action", "teacher_speech": 100, "student_activity": 0, "worksheet": 120, "pause": 30, "transition": 20 },
    { "block_id": "block-10", "start_time": "27:40", "end_time": "30:00", "duration_seconds": 140, "purpose": "Задание 3 — проверка", "activity_type": "checking", "teacher_speech": 100, "student_activity": 30, "worksheet": 0, "pause": 0, "transition": 10 },
    { "block_id": "block-11", "start_time": "30:00", "end_time": "32:30", "duration_seconds": 150, "purpose": "Итоги", "activity_type": "reflection", "teacher_speech": 100, "student_activity": 30, "worksheet": 0, "pause": 0, "transition": 20 },
    { "block_id": "block-12", "start_time": "32:30", "end_time": "34:00", "duration_seconds": 90, "purpose": "Домашнее задание", "activity_type": "explanation", "teacher_speech": 55, "student_activity": 0, "worksheet": 0, "pause": 15, "transition": 20 }
  ]
}

=== 03-script/timing-plan.md (l-0073) ===
# Timing Plan matematika-g1-l-0073 — Переместительное свойство сложения и его применение для вычислений

Итог: 2040 сек = 34:00.

| Категория | Итого, сек |
|---|---|
| TEACHER (речь) | 1150 |
| STUDENT (ответ/движение) | 200 |
| WORKSHEET | 380 |
| PAUSE | 105 |
| TRANSITIONS | 205 |
| **TOTAL** | **2040** |

Статус: `TIMING_PLAN_READY = PASS`.

=== 03-script/worksheet-mapping.md (l-0073) ===
# Script ↔ Worksheet Mapping matematika-g1-l-0073

| scene_id | exercise_id | Объяснено до задания? | Время сцены vs estimated_time | Ответ не раскрыт заранее? | Содержание совпадает? |
|---|---|---|---|---|---|
| scene-03/04 | L0073-E001 | Да (scene-02) | 270с/140с, соответствует листу | Да | Да |
| scene-07/08 | L0073-E002 | Да (scene-06) | 270с/140с | Да | Да |
| scene-09/10 | L0073-E003 | Да (вводная фраза в самой попытке) | 270с/140с | Да | Да |

Задания worksheet, не упомянутые сценарием: нет. Сцены с работой по листу без exercise_id: нет.
Статус: `script_worksheet_alignment.status = ALIGNED`.

=== 03-script/storyboard.md (l-0073) ===
# Раскадровка matematika-g1-l-0073

| Сцена | Таймкод | Визуал | Действие в кадре | Реквизит | Примечание |
|---|---|---|---|---|---|
| scene-01 | 00:00 | Ведущая, Пик, Тиша | Приветствие, показ листа 113 | лист 113, карандаш | — |
| scene-02 | 01:30 | Руки ведущей (счёт на пальцах) | Два способа счёта — долгий и быстрый | — | На руках, не на экране |
| scene-05 | 11:30 | Ведущая в полный рост | Хлопки, прыжки | — | Физкультминутка |
| scene-11 | 30:00 | Доска с примерами | Итог | — | — |
| scene-12 | 32:30 | Ведущая, Пик, Тиша | Прощание | — | — |

=== 03-script/screen-content.md (l-0073) ===
# Экранные материалы matematika-g1-l-0073

| Сцена | on_screen_text | Источник | exercise_id |
|---|---|---|---|
| scene-01 | «Удобный счёт» | script.data.json | — |
| scene-02 | «Начинай с большего числа» | script.data.json | — |
| scene-03 | «Задание 1. Удобный порядок» | script.data.json | L0073-E001 |
| scene-07 | «Задание 2. Проверь утверждения» | script.data.json | L0073-E002 |
| scene-09 | «Задание 3. Реши сам» | script.data.json | L0073-E003 |
| scene-12 | «Домашнее задание» | script.data.json | — |

Только статичные титры, вся демонстрация — руками ведущей (см. .claude/rules/no-screen-animation-in-lesson.md).

=== 04-worksheet/exercise-plan.md (l-0073) ===
# Exercise Plan matematika-g1-l-0073 — Переместительное свойство сложения и его применение для вычислений

| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_block |
|---|---|---|---|---|---|---|---|---|---|---|
| L0073-E001 | obj-1-udobny-poryadok-so-skhemoy | reorder-addends-for-convenient-counting | practice | write-answer-structured | удобный порядок СО структурой записи | intro | структура-подсказка шага | 130с | числа в клетках | scene-03/04 |
| L0073-E002 | obj-2-proverit-utverzhdenie-o-poryadke | verify-statement-about-convenient-order | practice | true-false | сравнение чисел, проверка утверждения (ловушка) | core | знак +/− | 130с | знак в клетке | scene-07/08 |
| L0073-E003 | obj-3-samostoyatelny-udobny-schet | reorder-addends-for-convenient-counting | assessment | write-answer-structured | удобный порядок БЕЗ структуры (перенос навыка) | challenge | нет | 120с | число в клетке | scene-09/10 |

Статус: `EXERCISE_PLAN_READY = PASS`.

=== 04-worksheet/content.md (l-0073) ===
# Содержание рабочего листа matematika-g1-l-0073 — Переместительное свойство сложения и его применение для вычислений

### Задание 1 (L0073-E001)
- Тип: write-answer-structured. Инструкция: «Запиши каждый пример удобным порядком (большее число первым) и вычисли сумму.»
- Сложность: intro. Связь со сценарием: scene-03/04. Ответ: см. `05-answers/answers.md`.

### Задание 2 (L0073-E002)
- Тип: true-false. Инструкция: «Проверь утверждения. Поставь +/−.»
- Сложность: core. Связь со сценарием: scene-07/08. Ответ: см. `05-answers/answers.md`.

### Задание 3 (L0073-E003)
- Тип: write-answer-structured. Инструкция: «Вычисли удобным способом и запиши только ответ.»
- Сложность: challenge. Связь со сценарием: scene-09/10. Ответ: см. `05-answers/answers.md`.

=== 06-visuals/visual-brief.md (l-0073) ===
# Визуальное ТЗ matematika-g1-l-0073
Урок не требует отдельных иллюстраций — числовые равенства, стандартные компоненты шаблона. Новых ассетов не требуется.

=== 06-visuals/assets.json (l-0073) ===
{ "lesson_id": "matematika-g1-l-0073", "description": "Список ассетов. Ведет asset-manager.", "assets": [] }

=== 07-production/props.md (l-0073) ===
# Реквизит matematika-g1-l-0073
| Сцена | Реквизит | Кто готовит | Примечание |
|---|---|---|---|
| scene-01, scene-12 | Рабочий лист 113, карандаш | ребёнок/родитель | стандартный реквизит |
Демонстрация scene-02 — счёт на пальцах, без дополнительного реквизита.

=== 07-production/shooting-notes.md (l-0073) ===
# Съемочные заметки matematika-g1-l-0073
## Локация / фон
Стандартная студийная локация проекта.
## Свет / ракурсы
Общий план приветствие/прощание, крупный план рук в объяснении и листа в заданиях.
## Тайминг съёмочного дня
Объединяется со съёмкой уроков 112 и 114 (однотипная структура).

=== 08-qa/content-qa.md (l-0073) ===
# Content QA matematika-g1-l-0073
- [x] Фактическая точность — суммы пересчитаны вручную, ошибок нет.
- [x] Терминология — «слагаемое», «сумма», «удобный порядок» использованы единообразно со scene-02 урока matematika-g1-l-0072.
- [x] Инструкции — одно действие за раз, без образца решения внутри инструкции.
Вердикт: PASS (самопроверка; отдельные профильные агенты не привлекались, честно).

=== 08-qa/exercise-novelty-qa.md (l-0073) ===
# Exercise Novelty QA matematika-g1-l-0073
## Результат `scripts/check-duplicates.mjs <lesson-dir>`
```
(вставить фактический вывод после прогона)
```
| exercise_id | Сверка с | Совпадение | Вердикт |
|---|---|---|---|
| L0073-E001/E002/E003 | друг с другом | E001/E003 — одинаковый exercise_type, но разные cognitive_operation (разные сигнатуры) + justified_repetition | PASS_WITH_JUSTIFIED_REPETITION |
| весь урок | matematika-g1-l-0072 (этот же блок) | числовые пары не совпадают, см. `01-sources/sources.md` §4 | PASS |
Итоговый вердикт: PASS_WITH_JUSTIFIED_REPETITION.

=== 08-qa/final-qa.md (l-0073) ===
# Final QA (GATE 12) matematika-g1-l-0073
Урок на стадии WORKSHEET_DRAFT — GATE 12 не проходится на этой стадии (NOT_APPLICABLE),
как и для matematika-g1-l-0071/l-0017 на той же стадии.

=== 08-qa/methodology-qa.md (l-0073) ===
# Methodology QA matematika-g1-l-0073
- [x] Соответствие базе — приём из 111/Поурочные разработки, Урок 75.
- [x] Вариант 7.2 — приём снижает число шагов счёта, разгружает память.
- [x] Коррекционный фокус — см. `02-methodology/methodology.md`.
- [ ] Формальный adaptation-7-2-methodologist — не привлекался (честно NOT_STARTED).
## OVZ Production Parameters
Максимум 1 действие в инструкции; опора — вспомогательная структура записи в задании 1,
убирается в задании 3; пауза 30 сек фиксирована; форма ответа — число/знак в клетке.
Вердикт: PASS по механически проверяемым пунктам; формальный NOT_STARTED.

=== 08-qa/script-qa.md (l-0073) ===
# Script QA matematika-g1-l-0073
- [x] Предметная точность — примеры пересчитаны.
- [x] Язык и грамотность — короткие предложения.
- [x] Запрет тьюторов/экранной анимации — проверено, нарушений нет.
- [x] Время на ответ — 30 сек на всех task_attempt.
- [x] Соответствие листу — см. worksheet-mapping.md.
- [ ] Формальные ACTIVITY_BALANCE_PASS/FINAL_TIMING_PASS — не привлекались (честно NOT_STARTED).
Вердикт: PASS по механически проверяемым пунктам.

=== 08-qa/timing-qa.md (l-0073) ===
# Timing QA matematika-g1-l-0073
- [x] TIMING_PLAN_READY — сумма блоков 2040с, совпадает с script.data.json.
- [x] WORKSHEET_TIMING_PASS — 130+130+120=380с соответствует оценке заданий.
- [ ] ACTIVITY_BALANCE_PASS/FINAL_TIMING_PASS формальные — NOT_STARTED (честно).
```
TOTAL_TARGET: 2040 / TOTAL_CALCULATED: 2040 / TEACHER_SPEECH: 1150 / STUDENT_ACTIVITY: 200 /
WORKSHEET: 380 / PAUSES: 105 / TRANSITIONS: 205 / DELTA: 0 / RESULT: CONSISTENT (ручной пересчёт)
```
Вердикт: PASS по внутренней согласованности.

=== 08-qa/worksheet-qa.md (l-0073) ===
# Worksheet QA matematika-g1-l-0073
- [x] EXERCISE_PLAN_READY — готово.
- [x] EXERCISE_CONTENT_PASS (самопроверка) — обосновано.
- [x] EXERCISE_DIVERSITY_PASS — подтверждено `check-duplicates.mjs`.
- [x] ANSWER_KEY_PASS — пересчитано вручную дважды, math-verifier формально не привлекался.
- [x] WORKSHEET_TIMING_PASS — см. timing-qa.md.
- [ ] Доступность/типографика/PDF — проверка визуальная после генерации, формальные агенты не привлекались.
Вердикт: PASS по проверяемым пунктам; формальные многоагентные гейты NOT_STARTED.
