---
name: finalize-lesson
description: Финальный production gate урока — GATE 12 и переход в APPROVED. Использовать только когда GATE 1–11 уже PASSED и все продукты урока готовы (сценарий, рабочий лист, HTML, PDF).
---

# /finalize-lesson

## Предусловие
Проверить `lesson.json.qa.gates` — GATE 1–11 И все 14 под-гейтов (`TIMING_PLAN_READY`, `ACTIVITY_BALANCE_PASS`, `OVZ_CONTENT_REVIEW_PASS`, `EXERCISE_PLAN_READY`, `EXERCISE_CONTENT_PASS`, `EXERCISE_DIVERSITY_PASS`, `EXERCISE_NOVELTY_PASS`, `ANSWER_KEY_PASS`, `WORKSHEET_TIMING_PASS`, `SCRIPT_WORKSHEET_ALIGNMENT_PASS`, `FINAL_TIMING_PASS`, `LESSON_STRUCTURE_PASS`, `EXERCISE_COUNT_LIMIT_PASS`, `VOCABULARY_BLOCK_PASS`, см. `docs/qa/QA_GATES.md` → «Под-гейты») должны быть `PASSED` или `WAIVED_BY_HUMAN` с записью в `qa.waivers`. Если нет — остановиться и вернуть урок на соответствующую незавершенную стадию, не форсировать.

## Шаги

1. Запустить сквозные финальные проверки:
   - `/sync-script-worksheet` (если не запускался после последних правок) — финальный `GATE_9_ALIGNMENT`/`SCRIPT_WORKSHEET_ALIGNMENT_PASS`;
   - `duplication-reviewer` — нет случайных повторов в целом пакете урока (сверх заданий, уже проверенных `exercise-diversity-controller`/`exercise-novelty-auditor`);
   - `curriculum-alignment-reviewer` — соответствие curriculum registry;
   - `visual-qa-reviewer` — визуальное качество финального PDF;
   - `regression-qa` — если с момента последнего прохождения менялись общие шаблоны.
2. `final-gate-reviewer` — независимая финальная сверка всех гейтов + сводных проверок из шага 1. Не может быть автором ни одного продукта этого урока.
3. При `verdict: PASS`:
   - `production-manager` переводит `lesson.json.status = APPROVED`, инкрементирует `version` (MAJOR), добавляет запись в `changelog`;
   - копия ключевых файлов урока архивируется в `archive/<lesson_id>/v<version>/` (см. `config/project.config.json → versioning`).
4. При `verdict: FAIL`:
   - `lesson.json.status = REJECTED` с явным списком блокеров в `08-qa/final-qa.md`;
   - урок возвращается на конкретную стадию (не "начать заново"), где найдена причина.

## Что НЕ делать
- Не переводить в `APPROVED` по решению одного reviewer'а без прохождения всех GATE 1–11.
- Не архивировать при каждой мелкой правке — только по факту APPROVED/REJECTED (см. `archive/README.md`).
