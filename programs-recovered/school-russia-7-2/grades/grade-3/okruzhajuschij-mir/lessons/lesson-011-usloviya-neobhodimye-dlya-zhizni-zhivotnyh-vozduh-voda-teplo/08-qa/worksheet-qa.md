# Worksheet QA okruzhajuschij-mir-g3-l-0011

> Проверяющие: `exercise-difficulty-reviewer`, `exercise-diversity-controller` (внутриурочные дубли), `answer-key-reviewer` (+`math-verifier` где применимо), `accessibility-reviewer`, `typography-reviewer`, `pdf-render-reviewer`.
> Соответствует GATE 7 (worksheet), GATE 8 (answers), GATE 11 (html/pdf), под-гейтам `EXERCISE_PLAN_READY`, `EXERCISE_CONTENT_PASS`, `EXERCISE_DIVERSITY_PASS`, `ANSWER_KEY_PASS`, `WORKSHEET_TIMING_PASS`.
> Внутриурочная новизна — см. отдельно `08-qa/exercise-novelty-qa.md` (`exercise-novelty-auditor`).

- [ ] `EXERCISE_PLAN_READY` — exercise-plan.md/exercises.json существует, каждое задание отвечает на «зачем оно нужно»
- [ ] `EXERCISE_CONTENT_PASS` — содержание заданий педагогически обосновано (`exercise-content-designer` + `subject-expert`)
- [ ] Сложность и последовательность заданий (`exercise-difficulty-reviewer`)
- [ ] `EXERCISE_DIVERSITY_PASS` — нет accidental duplicate внутри листа (`exercise-diversity-controller`, `scripts/check-duplicates.mjs`)
- [ ] `ANSWER_KEY_PASS` — ответы независимо перепроверены (`answer-key-reviewer`/`math-verifier`)
- [ ] `WORKSHEET_TIMING_PASS` — суммарное `estimated_time_seconds` заданий не превышает время, выделенное сценарием
- [ ] Доступность/понятность представления
- [ ] Типографика (шрифты, размеры, интервалы)
- [ ] PDF-рендер (A4, page breaks, обрезка)

Вердикт: TODO
