# Curriculum Alignment QA (GATE_1_CURRICULUM) — matematika-g3-l-0006

> Проверяющий: `curriculum-alignment-reviewer` — независимая роль, не участвовавшая в авторстве `lesson.json` или `curriculum.json` этого урока.
> Сверка: `lesson.json` ↔ `registries/curriculum/curriculum.json` → `grade-3 → matematika → matematika-g3-sec-001 → lesson_id: matematika-g3-l-0006`.

## Сверка полей

| Поле | `lesson.json` | `curriculum.json` (узел урока) | Совпадает? |
|---|---|---|---|
| `lesson_id` | `matematika-g3-l-0006` | `matematika-g3-l-0006` | ✅ |
| `title` | «Входная контрольная работа» | «Входная контрольная работа» | ✅ |
| `grade` | `3` | `grade_id: grade-3` / `grade_number: 3` | ✅ |
| `subject` | `matematika` | `subject_id: matematika` | ✅ |
| `section` | `matematika-g3-sec-001` | `section_id: matematika-g3-sec-001` («Раздел 1. Числа и величины») | ✅ |
| `lesson_number` | `6` | `lesson_number: 6` | ✅ |
| `curriculum_hours` | `1` | `planned_hours: 1` | ✅ |
| `source_ids` (top-level и `provenance.source_ids`) | `["programmy-onlayn-shkola-matematika-1-4-klass"]` | `provenance.source_ids: ["programmy-onlayn-shkola-matematika-1-4-klass"]` | ✅ |
| `provenance.status` | `USER_APPROVED` | `DRAFT` (нет `verified_by`/`verified_at`) | ❌ РАСХОЖДЕНИЕ |

Содержание урока (4 задания: вычисления в пределах 100 с переходом через разряд, сравнение чисел/выражений, нахождение неизвестного компонента сложения/вычитания, текстовая задача в 1 действие) полностью соответствует заявленной теме «Входная контрольная работа» и реалистично укладывается в `curriculum_hours = 1` (`planned_duration_seconds = 2700` = 45:00, `timing_status: DRAFT_IN_RANGE`). Расхождений по теме/объёму/разделу не найдено.

## Finding: провенанс урока в `curriculum.json` не обновлён до `USER_APPROVED`, а обоснование в `lesson.json` ссылается на неверный прецедент

`lesson.json.provenance.status = USER_APPROVED`, а `lesson.json.provenance.note` объясняет это тем, что «Статус... унаследовала DRAFT по умолчанию... и не была точечно переведена в USER_APPROVED отдельной правкой узла урока — это не противоречие, а тот же паттерн, что уже применён к `matematika-g1-l-0003`».

Проверка `registries/curriculum/curriculum.json` показывает, что это утверждение **фактически неверно**:

- Узел `matematika-g3-l-0006` (строки ~10097–10109 `curriculum.json`): `provenance.status = "DRAFT"`, поля `verified_by`/`verified_at` отсутствуют.
- Узел-прецедент `matematika-g1-l-0003` (строки ~83–97 `curriculum.json`), на который ссылается `note`, на самом деле **был точечно обновлён**: `provenance.status = "USER_APPROVED"`, с явными `verified_by: "curriculum-architect по решению пользователя Aschool, 2026-08-14"` и `verified_at: "2026-08-14"`.

То есть для `matematika-g1-l-0003` curriculum-architect действительно внёс точечную правку узла урока при разблокировке — а для `matematika-g3-l-0006` (и, по всей видимости, для соседних `l-0007..l-0010` того же раздела, у которых аналогичная DRAFT-запись без `verified_by`) этого сделано не было. Родительские узлы (`subject: matematika` grade-3 и `section: matematika-g3-sec-001`) действительно переведены в `USER_APPROVED` с явной пометкой «разблокировано производство уроков matematika-g3-l-0006..0010» — это реальное подтверждение пользователя и не выдумано, — но сам лист-узел урока `matematika-g3-l-0006` в машиночитаемом реестре (source of truth по `CLAUDE.md` п.2) до сих пор формально числится `DRAFT`.

Итог: `lesson.json.provenance.status = USER_APPROVED` расходится с фактическим состоянием соответствующей записи в `registries/curriculum/curriculum.json` (`DRAFT`), и обоснование этого расхождения в `lesson.json` ссылается на прецедент, который в действительности демонстрирует противоположный (правильный) паттерн — точечное обновление узла урока.

Это не история про придуманное содержание (тема/раздел/часы полностью верны и не тронуты), а про рассинхронизацию provenance-статуса между `lesson.json` и registry — именно то, что обязан ловить `GATE_1_CURRICULUM`.

## Что нужно (не выполняется этим агентом — maker-checker/no-invent-curriculum)
Требуется решение `curriculum-architect`/пользователя Aschool по одному из двух вариантов:
1. Точечно обновить узел `matematika-g3-l-0006` (и вероятно `l-0007`–`l-0010`) в `registries/curriculum/curriculum.json`: `provenance.status → USER_APPROVED` + `verified_by`/`verified_at`, по образцу `matematika-g1-l-0003`, — чтобы реестр и `lesson.json` совпадали; либо
2. Явно подтвердить, что для раздела `matematika-g3-sec-001` разблокировка на уровне `section`/`subject` признаётся достаточной без точечной правки листа урока, и скорректировать вводящую в заблуждение формулировку `note` в `lesson.json` (не мой мандат — вносит автор соответствующей стадии/production-manager).

Ни `lesson.json`, ни `curriculum.json` этим агентом не редактировались.

## Вердикт
`NEEDS_HUMAN_REVIEW`

Причина: расхождение `provenance.status` между `lesson.json` (`USER_APPROVED`) и узлом урока в `registries/curriculum/curriculum.json` (`DRAFT`, без `verified_by`/`verified_at`), плюс неточная ссылка на прецедент в `lesson.json.provenance.note`. Все остальные проверенные поля (`lesson_id`, `title`, `grade`, `subject`, `section`, `lesson_number`, `curriculum_hours`, `source_ids`) полностью совпадают — content drift не обнаружен.

`GATE_1_CURRICULUM` → `NEEDS_HUMAN_REVIEW` (не `PASSED`, не `FAILED` — требуется решение пользователя/curriculum-architect по provenance, не по содержанию).
Вклад в `GATE_12_FINAL`: блокирующая находка до разрешения provenance-вопроса.
