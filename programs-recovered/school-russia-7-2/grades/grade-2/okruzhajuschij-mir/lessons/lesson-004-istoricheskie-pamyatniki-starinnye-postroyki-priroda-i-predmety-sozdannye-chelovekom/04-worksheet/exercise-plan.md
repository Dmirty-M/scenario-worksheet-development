# Exercise Plan okruzhajuschij-mir-g2-l-0004 — Исторические памятники, старинные постройки. Природа и предметы, созданные человеком

> Автор: `exercise-content-designer`, по скелету от `worksheet-instructional-designer`.
> Машиночитаемая версия (обязательна): `exercises.json` по схеме `schemas/exercise.schema.json`.
> Создается ДО фактического текста заданий — см. `docs/production/WORKSHEET_STANDARD.md`. Каждое задание отвечает на вопрос «ЗАЧЕМ ЭТО ЗАДАНИЕ НУЖНО В ЭТОМ УРОКЕ?» — если ответа нет, задание удаляется.

| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_block |
|---|---|---|---|---|---|---|---|---|---|---|
| OMG2L0004-E001 | obj-nature-vs-manmade-classification | nature-vs-manmade-classification | practice | match | classification | intro | example-provided | 65s | соединение линией картинки с 2 столбцами | scene-05-task-attempt-1 |
| OMG2L0004-E002 | obj-cultural-monument-concept-kremlin | cultural-monument-tracing | reinforce | draw | application | intro | visual-support | 55s | обведение по контуру Покровского собора | scene-08-task-attempt-2 |
| OMG2L0004-E003 | obj-medniy-vsadnik-history | monument-city-matching | check | match | comparison | core | example-provided | 60s | соединение линией памятник↔город (2 пары) | scene-10-task-attempt-3 |

## Почему именно эти три задания

**Задание 1 (сортировка картинок по 2 столбцам «Природа»/«Создано человеком»).** Единственное задание, тренирующее главный классификационный признак урока — КТО создал объект, а не из чего он сделан. Реализовано как соединение линией с картинкой к одному из двух подписанных столбцов (разрешённый для 2 класса тип), а не текстовым ответом. Роль `practice`, сразу после объяснения признака (block-02). Прямо отвечает на `correctional_development_focus` п.1 и п.4 (закрепление признака зрительно-письменно + сразу после — телесно физкультминуткой «Природа — не природа»).

**Задание 2 (обведение Покровского собора).** Вводит первый конкретный памятник культуры моторным каналом (обведение), отдельно от классификационной задачи 1 — не дублирует её (exercise_type/cognitive_operation другие: draw/application vs match/classification). Роль `reinforce`, закрепляет только что данное понятие «памятник культуры» на конкретном образе.

**Задание 3 (соединение памятник↔город).** Финальная проверка различения ДВУХ памятников по городам (Кремль/Покровский собор — Москва; Медный всадник — Санкт-Петербург) — прямое воплощение `correctional_development_focus` п.2 (памятником культуры может быть и здание, и скульптура — оба типа явно присутствуют в паре). cognitive_operation `comparison`, роль `check`.

Все три задания напрямую упомянуты в `worksheet_link` сцен script.data.json (scene-05/08/10) — соответствуют содержанию и порядку сценария.

Статус: `lesson.json.qa.gates.EXERCISE_PLAN_READY`.
