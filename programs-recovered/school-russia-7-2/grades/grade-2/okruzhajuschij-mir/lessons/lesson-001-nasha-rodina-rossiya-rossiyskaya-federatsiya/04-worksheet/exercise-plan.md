# Exercise Plan okruzhajuschij-mir-g2-l-0001 — Наша Родина ‒ Россия, Российская Федерация

> Автор: `exercise-content-designer`, по скелету от `worksheet-instructional-designer`.
> Машиночитаемая версия (обязательна): `exercises.json` по схеме `schemas/exercise.schema.json`.
> Создается ДО фактического текста заданий — см. `docs/production/WORKSHEET_STANDARD.md`. Каждое задание отвечает на вопрос «ЗАЧЕМ ЭТО ЗАДАНИЕ НУЖНО В ЭТОМ УРОКЕ?» — если ответа нет, задание удаляется.

| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_block |
|---|---|---|---|---|---|---|---|---|---|---|
| OMG2L0001-E001 | obj-state-symbols-gerb-flag-gimn | flag-color-order-recognition | practice | draw | application | intro | visual-support | 70s | закрашивание 3 полос по образцу | scene-04-task-attempt-1 |
| OMG2L0001-E002 | obj-state-symbols-gerb-flag-gimn | state-symbol-element-recognition | reinforce | match | recognition | core | example-provided | 60s | соединение линией названий с частями герба | scene-07-task-attempt-2 |
| OMG2L0001-E003 | obj-state-symbols-gerb-flag-gimn | state-symbol-differentiation | check | match | comparison | core | example-provided | 60s | соединение линией слова и картинки | scene-09-task-attempt-3 |

## Почему именно эти три задания

**Задание 1 (закрашивание флага).** Сразу после устного объяснения порядка цветов флага ребёнок ПРИМЕНЯЕТ услышанное правило руками, а не просто пересказывает его — единственный способ на уровне 2 класса вар. 7.2 проверить, что порядок цветов действительно удержан в памяти, а не просто прозвучал. Роль `practice`: первое самостоятельное действие с новым материалом сразу после объяснения (block-03/04a). Соответствует `correctional_development_focus` п.1 lesson.json (образец остаётся на экране всю паузу — снижение нагрузки на удержание последовательности).

**Задание 2 (соединение элементов герба).** Меняет модальность (с закрашивания на соединение линией) и с флага переключает внимание на герб — второй символ урока, по structure избегая механического повтора задания 1 (другой exercise_type: match вместо draw; другая cognitive_operation: recognition вместо application). Роль `reinforce`: закрепляет только что объяснённые 5 элементов герба (орёл уже дан как образец действия — снижение стартовой нагрузки). Прямо отвечает на `correctional_development_focus` п.2 — профилактика смешения герба и флага через явное сопоставление названия и изображения.

**Задание 3 (соединение герб/флаг/гимн с картинкой).** Финальное задание цикла — не новый факт, а ПРОВЕРКА различения всех трёх символов между собой (cognitive_operation: comparison, отличается от recognition в задании 2 и application в задании 1 — три задания тренируют три разные операции, не дублируют друг друга). Роль `check`: единственное место в уроке, где ребёнок должен одновременно держать в голове герб, флаг И гимн — итоговая точка контроля перед `summary`.

Все три задания используют только разрешённые для 2 класса типы (закрашивание, соединение линией) и напрямую упомянуты в 03-script/script.data.json (`worksheet_link` сцен scene-04/07/09) — согласованы со сценарием по содержанию и порядку.

Статус: `lesson.json.qa.gates.EXERCISE_PLAN_READY`.
