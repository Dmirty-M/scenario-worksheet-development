# registries/exercises/

Глобальный реестр заданий — позволяет искать дубли между уроками (не только внутри одного листа, за это отвечает `04-worksheet/exercises.json` конкретного урока + `exercise-diversity-controller`).

## Что ищем
- **exact duplicates** — идентичный `text_signature`.
- **normalized duplicates** — идентичный `text_signature` после нормализации (lowercase, без чисел/пунктуации).
- **structural duplicates** — идентичный `structure_signature` (`exercise_type`+`cognitive_operation`+`response_format`), независимо от текста.
- **semantic-proxy duplicates** — идентичный `semantic_signature` (`skill_id`+`objective_id`+`pedagogical_role`) — эвристический proxy, НЕ настоящее semantic similarity через embeddings.
- частота типов заданий, повторяющиеся формулировки/датасеты/сюжетные контексты, повторяющиеся когнитивные операции — вручную/агентом `exercise-novelty-auditor` поверх детерминированного precheck.

## duplication_signature — как считается
Три детерминированные, вычислимые без AI сигнатуры (см. `scripts/lib/duplication.mjs`):
1. `text_signature` = хэш нормализованного текста `instruction`+`task_content`.
2. `structure_signature` = хэш от `exercise_type`+`cognitive_operation`+`response_format` — не зависит от текста вообще, ловит «12+5=?» vs «14+3=?» как потенциальный structural duplicate независимо от чисел.
3. `semantic_signature` = хэш от `skill_id`+`objective_id`+`pedagogical_role` — грубый proxy смысловой близости.

Детерминированный precheck (`scripts/check-duplicates.mjs`) сравнивает сигнатуры и помечает кандидатов. Он **не заменяет** содержательную проверку — финальное решение (`ACCIDENTAL_DUPLICATION` vs `PEDAGOGICALLY_JUSTIFIED_REPETITION`) выносит `exercise-diversity-controller` (внутри урока) / `exercise-novelty-auditor` (между уроками), см. `.claude/agents/`.

## Важное правило
**REPETITION IS NOT AUTOMATICALLY AN ERROR.** Для детей с ОВЗ повторение может иметь методическую функцию. Система борется с `ACCIDENTAL_GENERATIVE_DUPLICATION`, не с повторением как таковым. Обоснованный повтор фиксируется через `justified_repetition` в `schemas/exercise.schema.json`, не молча пропускается и не молча блокируется. См. `docs/methodology/OVZ_CONTENT_STANDARD.md`.

## Масштабирование
Сейчас единый `exercises-index.json`. При росте до тысяч записей — шардировать по `subject_id` (`registries/exercises/<subject_id>.json`) без смены формата записи. Векторная БД не требуется на этом этапе (см. `DECISIONS.md`).
