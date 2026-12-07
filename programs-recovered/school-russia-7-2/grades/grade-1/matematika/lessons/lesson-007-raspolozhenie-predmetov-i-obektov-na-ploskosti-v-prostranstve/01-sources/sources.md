# Источники урока matematika-g1-l-0007

> Заполняет: `source-librarian`. Проверяет: `source-verifier`.
> Каждый источник ДОЛЖЕН существовать как запись в `registries/sources/sources-index.json`.

| source_id | Тип | Название | Статус | Что именно подтверждает в этом уроке |
|---|---|---|---|---|
| `programmy-onlayn-shkola-matematika-1-4-klass` | curriculum_program | Программы онлайн школа математика 1-4 класс | `USER_APPROVED` (2026-08-14) | Название урока, номер (7), раздел (`matematika-g1-sec-001`), 1 час — прямая запись `registries/curriculum/curriculum.json`. Источник разблокирован пользователем явно для производства l-0003/l-0007/l-0008/l-0009/l-0010 (2026-08-14). |
| `pourochnye-razrabotki-matematika-1-klass` | methodology | Поурочные разработки математика 1 класс (урок 3 «Вверху. Внизу. Слева. Справа», с. 17–20) | `DRAFT` (не `VERIFIED`) | Ориентир по логике этапов и типовым методическим приёмам УМК «Школа России» для темы пространственных отношений — использован «своими словами» в `02-methodology/methodology.md` §0–2, не как дословная цитата. Требует подтверждения `source-verifier` до `GATE_2_SOURCES = PASSED`. |

## Провенанс полей lesson.json
- `title`, `lesson_number`, `section`, `curriculum_hours` — из `programmy-onlayn-shkola-matematika-1-4-klass` (реестр `curriculum.json`, `USER_APPROVED`).
- `learning_objectives`, `planned_results`, `prerequisite_knowledge`, `correctional_development_focus` — методическая проработка `primary-school-methodologist`/`adaptation-7-2-methodologist` (см. `00-brief/brief.md` §2–4, `02-methodology/methodology.md`), т.к. рабочая программа не детализирует результаты по уроку (см. `DECISIONS.md` D19). Provenance статус — `DRAFT`, не `VERIFIED`/`USER_APPROVED` — не подкреплено формальным нормативным документом, требует `source-verifier`.
- Различие темы урока от `matematika-g1-l-0003` (методическая эскалация «от себя» → «от предмета», двусоставная инструкция, схема/маршрут) — САМОСТОЯТЕЛЬНОЕ методическое решение `primary-school-methodologist`, т.к. официальный источник (`programmy-onlayn-shkola-matematika-1-4-klass`) даёт только заголовки уроков без детализации содержания каждого — зафиксировано как открытый вопрос, разрешённый методически в `00-brief/brief.md` §8 и `02-methodology/methodology.md` §0. Не является придуманной программой (не меняет тему/часы/раздел/порядок уроков реестра) — только развёртка формулировки заголовка `USER_APPROVED` записи в конкретные задания.
- Коррекционно-развивающие приёмы (`02-methodology/methodology.md` §3) — источника по методике варианта 7.2 в проекте нет (`SOURCES_REQUIRED.md` M2/N2, `NEEDS_SOURCE`), приёмы выведены из общепринятых принципов специальной педагогики для ЗПР, явно помечены как таковые, не приписаны несуществующему документу.

## Статус
- [x] Все источники определены
- [ ] `source-verifier` подтвердил (оба источника остаются `DRAFT`/`USER_APPROVED`-частично — `pourochnye-razrabotki-matematika-1-klass` требует отдельного прохода `source-verifier`, вне зоны этого производственного цикла)
- → `lesson.json.status` может перейти через `SOURCES_READY` к `BRIEF_READY`/`METHODOLOGY_READY` с пометкой, что `GATE_2_SOURCES` остаётся `NOT_STARTED` до `source-verifier`
