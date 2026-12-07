# Timing QA okruzhajuschij-mir-g3-l-0009

> Проверяющие: `script-timing-auditor` (независимый пересчет длительности), `cognitive-load-reviewer` (баланс активности — `ACTIVITY_BALANCE_PASS`).
> Соответствует под-гейтам `TIMING_PLAN_READY`, `ACTIVITY_BALANCE_PASS`, `FINAL_TIMING_PASS`, `WORKSHEET_TIMING_PASS` (см. `docs/qa/QA_GATES.md`).

- [ ] `TIMING_PLAN_READY` — timing-plan.md/.json заполнен, сумма блоков в коридоре 44:00–46:00 (`lesson-timing-designer`)
- [ ] `ACTIVITY_BALANCE_PASS` — нет длинных монологов/монотонных блоков практики подряд (`script-activity-architect` спроектировал, `cognitive-load-reviewer` подтвердил постфактум)
- [ ] `FINAL_TIMING_PASS` — независимый пересчет готового сценария (`script-timing-auditor`, `node scripts/check-timing.mjs`) укладывается в целевой диапазон
- [ ] `WORKSHEET_TIMING_PASS` — суммарное `estimated_time_seconds` заданий не превышает время, выделенное сценарием на работу с листом

## Результат `scripts/check-timing.mjs`
```
TOTAL_TARGET: TODO
TOTAL_CALCULATED: TODO
TEACHER_SPEECH: TODO
STUDENT_ACTIVITY: TODO
WORKSHEET: TODO
PAUSES: TODO
TRANSITIONS: TODO
OTHER: TODO
DELTA_FROM_TARGET: TODO
RESULT: TODO
```

Вердикт: TODO
