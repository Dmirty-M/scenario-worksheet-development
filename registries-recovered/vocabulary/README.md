# registries/vocabulary/

Реестр словарных слов (традиционный блок программы по русскому языку — слова с непроверяемым написанием, заучиваемые по учебнику), источник данных для обязательного этапа `vocabulary` в конце уроков русского языка — см. `docs/production/LESSON_STRUCTURE_STANDARD.md` §3.

## Структура записи
`schemas/vocabulary.schema.json`: `entry_id`, `grade`, `subject` (всегда `russkiy-yazyk`), `textbook_source_id` (ссылка на `registries/sources/sources-index.json`), `topic_id`/`lesson_ids` (опциональная привязка), `words[]`, `provenance`.

## Как пополняется
1. `source-librarian` регистрирует конкретный учебник в `registries/sources/sources-index.json`, если он еще не там (см. `sources/textbooks/russkiy-yazyk/`).
2. Слова переносятся ИЗ учебника постранично/потемно — не придумываются и не собираются "по памяти" (см. `.claude/rules/no-invent-curriculum.md`).
3. `source-verifier` подтверждает статус (`VERIFIED`/`USER_APPROVED`) записи целиком, как и для любого другого provenance в проекте.
4. Запись добавляется в `entries[]` этого файла.

## Как используется
`lesson.json.spelling_vocabulary` ссылается на подходящую запись (по `grade`+`topic_id`/`lesson_ids`, иначе — общий список класса) через `entry_id`. Если для класса/темы записи еще нет — `lesson.json.spelling_vocabulary.status = "NOT_AVAILABLE"`, сцена `vocabulary` НЕ создается с придуманными словами (безопасное поведение, аналог `NEEDS_SOURCE`).

## Текущее состояние
✅ Заполнено (2026-08-16): 4 записи (`russkiy-yazyk-g1-slova` … `g4-slova`), по одной на класс, 35/94/101/106 слов соответственно. Источник — не постраничная транскрипция учебника, а готовый текстовый список, предоставленный пользователем Aschool напрямую (`sources/user-approved/vocabulary/grade-N.txt`, `slovarnye-slova-russkiy-yazyk-grade-N` в `sources-index.json`, `USER_APPROVED`). Распределение конкретных 3 слов на конкретный урок — НЕ хранится здесь статично, считается по `lesson.json.lesson_number` детерминированным алгоритмом с цикличностью — см. `docs/production/LESSON_STRUCTURE_STANDARD.md` §3 → «Распределение по урокам». 1 класс временно исключён из применения (не из реестра) — ждёт от пользователя номер стартового урока.

См. также `docs/production/LESSON_STRUCTURE_STANDARD.md`, `.claude/rules/provenance.md`, `.claude/rules/no-invent-curriculum.md`.
