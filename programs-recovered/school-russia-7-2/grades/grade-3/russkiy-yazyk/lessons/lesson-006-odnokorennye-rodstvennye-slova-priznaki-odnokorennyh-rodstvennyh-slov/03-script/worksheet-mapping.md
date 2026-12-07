# Script ↔ Worksheet mapping — russkiy-yazyk-g3-l-0006

> Заполнено в режиме прямой оркестрации (по аналогии с ролью `script-worksheet-task-mapper`). Финальный вердикт `GATE_9_ALIGNMENT`/`SCRIPT_WORKSHEET_ALIGNMENT_PASS` — задача будущего `/sync-script-worksheet`, не выставляется здесь.

| exercise_id | Сцена(ы) сценария | worksheet_link | Материал совпадает? | Ответ совпадает? |
|---|---|---|---|---|
| L006-E001 | `scene-06-zadanie-1-popytka`, `scene-07-zadanie-1-proverka` | `L006-E001` | Да — лес/лесной/лесник/лесок | Да — «лес» в обоих файлах |
| L006-E002 | `scene-09-zadanie-2-popytka`, `scene-10-zadanie-2-proverka` | `L006-E002` | Да — вода/водный/водяной/водитель | Да — совпадает |
| L006-E003 | `scene-11-zadanie-3-popytka`, `scene-12-zadanie-3-proverka` | `L006-E003` | Да — путь/дорожка/картошка/картошечка | Да — совпадает |
| L006-E004 | `scene-13-zadanie-4-popytka`, `scene-14-zadanie-4-proverka` | `L006-E004` | Да — гора/горный/пригорок/гореть | Да — совпадает |

## Проверка обязательных условий

- Каждое задание листа имеет `exercise_id` + `script_reference` — да, все 4 (`exercises.json`).
- Каждая сцена `task_attempt`/`task_review` имеет `worksheet_link` — да, все 8 сцен.
- Задание объяснено заранее устно до `task_attempt`: признак 1 — `scene-02`; признак 2 + алгоритм — `scene-03/04/05`; синонимы vs однокоренные слова — пример дан прямо в `scene-11` перед заданием 3 (внутри той же сцены, обязательный полный пример перед попыткой, methodology-qa.md п.5).
- Пауза 30 сек есть у всех 4 `task_attempt`.
- Ответ не показан раньше времени — `correct_answer` в `task_attempt`-сценах не пуст (техническое поле для внутренней сверки), но `presenter_text` этих сцен не called ответ вслух — ответ проговаривается только в `task_review`.
- Слова совпадают между `script.data.json` и `exercises.json`/`content.json` — сверено построчно, см. таблицу выше.

## Проверка тайминга (`WORKSHEET_TIMING_PASS`)

Σ `estimated_time_seconds` в `exercises.json` = 75+75+90+75 = **315 сек**.
`node scripts/check-timing.mjs` → `WORKSHEET (exercises estimate): 05:15 -> PASS`.

## Блок словарных слов (честный блокер)

Этап `vocabulary` не создан в `script.data.json` — `registries/vocabulary/vocabulary-index.json` пуст для 3 класса (`spelling_vocabulary.status = "NOT_AVAILABLE"`, см. `lesson.json` и `SOURCES_REQUIRED.md` пункт T-слов). `node scripts/check-lesson-structure.mjs` подтверждает `VOCABULARY_MISSING` как единственную ошибку структуры — зафиксировано честно, не придумано.
