# Script QA okruzhajuschij-mir-g1-l-0011

> Проверяющие: профильный subject-expert, `russian-proofreader`, `child-language-editor`, `correctional-pedagogy-reviewer` (`OVZ_CONTENT_REVIEW_PASS`), `cognitive-load-reviewer` (`ACTIVITY_BALANCE_PASS`), `script-timing-auditor` (`FINAL_TIMING_PASS` — см. `08-qa/timing-qa.md`), затем `script-worksheet-alignment-reviewer` после готовности рабочего листа (опирается на `03-script/worksheet-mapping.md` от `script-worksheet-task-mapper`).
> Соответствует GATE 6 (script), GATE 5 (adaptation) и частично GATE 9 (alignment).

- [ ] Предметная точность
- [ ] Язык и грамотность
- [ ] Понятность для ребенка
- [ ] `OVZ_CONTENT_REVIEW_PASS` — адаптация под ОВЗ реализована, не примитивное упрощение (см. `docs/methodology/OVZ_CONTENT_STANDARD.md`)
- [ ] `ACTIVITY_BALANCE_PASS` — нет длинных монологов/монотонных блоков (см. `08-qa/timing-qa.md`)
- [ ] `FINAL_TIMING_PASS` — реалистичная длительность 45 минут подтверждена независимо (см. `08-qa/timing-qa.md`)
- [ ] Ребенку оставлено реальное время на ответ (`student_response_time_seconds` заполнены и реалистичны)
- [ ] Соответствие рабочему листу (после его готовности, см. `03-script/worksheet-mapping.md`)

Вердикт: TODO
