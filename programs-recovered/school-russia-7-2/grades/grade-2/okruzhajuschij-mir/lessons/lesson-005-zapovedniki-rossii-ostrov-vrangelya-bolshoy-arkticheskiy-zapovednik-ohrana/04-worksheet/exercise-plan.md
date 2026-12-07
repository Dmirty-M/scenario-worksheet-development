# Exercise Plan okruzhajuschij-mir-g2-l-0005 — Заповедники России (Остров Врангеля, Большой Арктический заповедник). Охрана природы

> Автор: `exercise-content-designer`, по скелету от `worksheet-instructional-designer`.
> Машиночитаемая версия (обязательна): `exercises.json` по схеме `schemas/exercise.schema.json`.
> Создается ДО фактического текста заданий — см. `docs/production/WORKSHEET_STANDARD.md`. Каждое задание отвечает на вопрос «ЗАЧЕМ ЭТО ЗАДАНИЕ НУЖНО В ЭТОМ УРОКЕ?» — если ответа нет, задание удаляется.

| exercise_id | objective | skill | pedagogical_role | exercise_type | cognitive_operation | difficulty | support | estimated_time | response_format | script_block |
|---|---|---|---|---|---|---|---|---|---|---|
| OMG2L0005-E001 | obj-zapovednik-nacpark-concept | protected-area-type-differentiation | practice | match | comparison | intro | example-provided | 60s | соединение линией понятие↔признак (2 пары) | scene-04-task-attempt-1 |
| OMG2L0005-E002 | obj-red-book-species-protection | red-book-animal-tracing | reinforce | draw | application | intro | visual-support | 55s | обведение по контуру дальневосточного леопарда | scene-07-task-attempt-2 |
| OMG2L0005-E003 | obj-ostrov-vrangelya-bolshoy-arkticheskiy | animal-protected-area-matching | check | match | recognition | core | example-provided | 55s | соединение линией животное↔заповедник | scene-09-task-attempt-3 |

## Почему именно эти три задания

**Задание 1 (соединение «заповедник»/«национальный парк» с признаком).** Единственное задание, напрямую тренирующее центральное для урока противопоставление «закрыт/открыт», которое сценарий намеренно повторяет три раза словесно (объяснение → это задание → итоги) — задание фиксирует то же противопоставление письменно, вторым каналом восприятия. Роль `practice`, реализует `correctional_development_focus` п.1 (один простой признак, повторяемый в неизменной формулировке).

**Задание 2 (обведение дальневосточного леопарда).** Моторное закрепление конкретного примера «истории успеха» охраны природы — не дублирует задание 1 по механике (draw/application vs match/comparison) и вводит эмоционально позитивный пример (численность леопардов растёт), снижая тревожность темы «природа в опасности» (`correctional_development_focus` п.2). Роль `reinforce`.

**Задание 3 (соединение животное↔заповедник, с опциональной 2-й парой для уверенных детей).** Финальная проверка знания конкретного примера охраняемой территории (Остров Врангеля) — единственное задание, различающее по уровню уверенности ребёнка (базово 1 пара, опционально — 2-я про Большой Арктический заповедник), что соответствует необходимости отдельно маркировать факты сверх учебника (`correctional_development_focus` п.3). Роль `check`.

Все три задания напрямую упомянуты в `worksheet_link` сцен script.data.json (scene-04/07/09) — соответствуют содержанию и порядку сценария. Этот урок — последний в мини-блоке «Россия — Родина»; задания сознательно не повторяют механику предыдущих уроков буквально (разные пары понятий/объектов), хотя типы (match, draw) переиспользуются намеренно как уже отработанный, привычный ребёнку формат ответа (`docs/methodology/OVZ_CONTENT_STANDARD.md`: «повтор формы ответа — не задания целиком»).

Статус: `lesson.json.qa.gates.EXERCISE_PLAN_READY`.
