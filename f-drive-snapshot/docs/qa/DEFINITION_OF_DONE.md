# Definition of Done

Урок считается готовым к публикации ТОЛЬКО когда выполнено ВСЁ нижеперечисленное — не часть.

## Обязательные условия APPROVED
1. `lesson.json.status = APPROVED`.
2. Все 12 гейтов (`docs/qa/QA_GATES.md`) — `PASSED` или явный `WAIVED_BY_HUMAN` с обоснованием.
3. Существуют и согласованы: `worksheet.html`, `answers.html`, соответствующие PDF в `output/pdf/`.
4. `script.data.json` полностью заполнен (нет пустых `TODO`-плейсхолдеров в обязательных полях сцен).
5. `04-worksheet/content.json` — каждый `exercise_id` имеет ответ в `05-answers/answers.md`.
6. `version` и `changelog[]` в `lesson.json` актуальны.
7. Контрольная копия сохранена в `archive/<lesson_id>/v<version>/`.

## Что НЕ является Definition of Done
- Наличие HTML без прошедшего `GATE_11_HTML_PDF`.
- Наличие сценария без `GATE_6_SCRIPT` и (после готовности листа) `GATE_9_ALIGNMENT`.
- PDF, сгенерированный, но не проверенный `pdf-render-reviewer`/`npm run qa:pdf`.
- Урок, у которого `curriculum.json`-запись сама еще `NEEDS_SOURCE`/`DRAFT` (см. GATE 1/2).

## Definition of Done: сценарий

Сценарий НЕ может считаться готовым (`SCRIPT_REVIEW` пройден), если:
- нет `03-script/timing-plan.md`/`.json` (`TIMING_PLAN_READY` не пройден);
- нет реального времени на деятельность ребенка (`student_activity_seconds` в `timing_summary` = 0 или пренебрежимо мало);
- длительность не соответствует целевым 45 минутам (`FINAL_TIMING_PASS` не `PASS`, коридор 44:00–46:00 на DRAFT);
- есть длинные монологи преподавателя без переключения активности (`ACTIVITY_BALANCE_PASS` не пройден);
- ребенку не оставлено время на ответ после вопроса (`student_pause`+`student_response_time_seconds` отсутствуют при наличии `student_question`);
- рабочий лист используется в сцене без понятной инструкции ведущего перед этим;
- отсутствует смена деятельности (см. `script-activity-architect`);
- не учтена целевая группа (ОВЗ) — `OVZ_CONTENT_REVIEW_PASS` не пройден;
- язык инструкций перегружен (не прошел `child-language-editor`/`ovz-lesson-adapter` параметры);
- есть предметная ошибка (`GATE_4_SUBJECT_ACCURACY` не пройден) или методическая ошибка (`GATE_3_METHODOLOGY` не пройден);
- нарушена обязательная структура урока — пропущен/переставлен этап, нет паузы 30 сек после `task_attempt`, физкультминутка не между заданиями 1 и 2, нет итогов/домашнего задания (`LESSON_STRUCTURE_PASS` не пройден — см. `docs/production/LESSON_STRUCTURE_STANDARD.md`);
- для урока русского языка отсутствует блок словарных слов (или он присутствует у урока другого предмета) — `VOCABULARY_BLOCK_PASS` не пройден.

## Definition of Done: рабочий лист

Рабочий лист НЕ может считаться готовым (`WORKSHEET_REVIEW` пройден), если:
- нет `04-worksheet/exercise-plan.md`/`exercises.json` (`EXERCISE_PLAN_READY` не пройден);
- задания не связаны с `learning_objectives` (нет `objective_id`, либо `objective_id` не существует в `lesson.json`);
- задания являются случайным набором без `pedagogical_role` (`EXERCISE_CONTENT_PASS` не пройден);
- есть accidental duplicates внутри листа (`EXERCISE_DIVERSITY_PASS` не пройден) или относительно других уроков (`EXERCISE_NOVELTY_PASS` не пройден);
- слишком много однотипных заданий (одинаковый `structure_signature` без `justified_repetition`);
- сложность не выстроена (`GATE_7_WORKSHEET` / `exercise-difficulty-reviewer` не пройден);
- инструкции не подходят целевой группе (параметры `ovz-lesson-adapter` не соблюдены);
- нет `05-answers/answers.md` или ответы не прошли независимую проверку (`ANSWER_KEY_PASS` не пройден);
- рабочий лист требует больше времени, чем выделено сценарием (`WORKSHEET_TIMING_PASS` не пройден);
- рабочий лист расходится со сценарием (`SCRIPT_WORKSHEET_ALIGNMENT_PASS`/`GATE_9_ALIGNMENT` не пройден);
- количество заданий превышает лимит класса (1/2 кл — 3, 3/4 кл — 4) или не совпадает с числом заданий, реально разобранных в сценарии (`EXERCISE_COUNT_LIMIT_PASS` не пройден — см. `docs/production/LESSON_STRUCTURE_STANDARD.md` §2);
- HTML имеет дефекты (`GATE_11_HTML_PDF` не пройден) или PDF имеет дефекты (`pdf-render-reviewer` не подтвердил).

**Красивая верстка НЕ компенсирует слабое образовательное содержание** — см. `CLAUDE.md` → «Приоритет качества».

## После APPROVED
Дальнейшие правки урока требуют:
- нового `version` (MAJOR-инкремент при возврате из APPROVED в переработку),
- записи в `changelog`,
- повторного прохождения затронутых гейтов (не всех автоматически — только те, что реально могла задеть правка; решает `production-manager` совместно с `final-gate-reviewer` при существенных изменениях).

См. также `docs/qa/QA_GATES.md`, `docs/production/LESSON_PIPELINE.md`, `config/project.config.json → versioning`.
