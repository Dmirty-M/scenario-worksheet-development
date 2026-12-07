---
name: write-script
description: Создание сценария видеоурока — от timing/ритма к тексту, речи, суфлеру и независимому аудиту длительности. Использовать после /plan-lesson завершен (timing-plan + OVZ-параметры готовы), для производства 03-script/*. НЕ начинать со script-writer — сначала тайминг и структура.
---

# /write-script

Требует `03-script/timing-plan.md`/`.json` готов (`TIMING_PLAN_READY = PASSED`, см. `/plan-lesson`). Работает по схеме `schemas/script.schema.json`.

## Полная цепочка (см. `docs/production/LESSON_PIPELINE.md` → «Scenario pipeline»)

```
CURRICULUM ENTRY → LESSON BRIEF → PRIMARY SCHOOL METHODOLOGIST → SUBJECT EXPERT →
ADAPTATION 7.2 METHODOLOGIST → OVZ LESSON ADAPTER → LESSON TIMING DESIGNER →
SCRIPT ACTIVITY ARCHITECT → LESSON SCRIPT ARCHITECT → SCRIPT WRITER →
PRESENTER SPEECH EDITOR → TELEPROMPTER EDITOR → SCRIPT TIMING AUDITOR →
SCRIPT QA → OVZ FINAL REVIEW
```

Первые 7 шагов (до `SCRIPT ACTIVITY ARCHITECT` включительно) выполняются в `/plan-lesson`. Этот skill покрывает оставшуюся часть:

1. `lesson-script-architect` — конвертирует блоки `timing-plan.json` (уже с `activity_type`) в скелет сцен `script.data.json` (`scene_id`, `timing_plan_block_ref`, `duration_seconds`, `activity_type`, `lesson_stage`, без текста). `lesson_stage` присваивается по обязательной последовательности `config/lesson-structure.json` (`greeting → explanation → [task_attempt/task_review]×N → physical_break между заданиями 1 и 2 → vocabulary (только русский язык) → summary → homework`) — см. `docs/production/LESSON_STRUCTURE_STANDARD.md`.
2. `script-writer` — заполняет `presenter_text`/вопросы/ответы/`student_action`, СТРОГО в рамках `duration_seconds` каждой сцены и параметров ОВЗ. Пишет для съемки, не как статью (см. `docs/production/SCRIPT_STANDARD.md`). Для сцен `lesson_stage=task_attempt` — обязательна пауза `student_response_time_seconds = 30` (`config/lesson-structure.json → task_pause_seconds`); для `task_review` — не формальный ответ, а разбор логики + примеры при необходимости; для `vocabulary` (только русский язык) — слова берутся из `lesson.json.spelling_vocabulary`, не придумываются.
3. `presenter-speech-editor` — адаптирует под устную речь (короткие фразы, вопрос→пауза→реакция→объяснение).
4. Параллельно: `storyboard-designer` (раскадровка), `engagement-designer` (микро-доработка пауз/вопросов внутри уже написанного текста, без изменения бюджета времени).
5. `screen-content-designer` — финализирует `on_screen_text`/`worksheet_link`.
6. `teleprompter-editor` — генерирует `teleprompter.md`.
7. `/check-timing` — `script-timing-auditor` независимо пересчитывает длительность (`node scripts/check-timing.mjs`) → `FINAL_TIMING_PASS`. При нереалистичной длительности — `REJECT`, возврат к `script-writer`/`lesson-timing-designer`, не пропускать «почти готово».
7a. `/check-lesson-structure` — `script-timing-auditor` проверяет обязательную структуру (`node scripts/check-lesson-structure.mjs`) → `LESSON_STRUCTURE_PASS`/`VOCABULARY_BLOCK_PASS`.
8. Обновить `lesson.json.status = SCRIPT_DRAFT` → `/qa-script` (включает `OVZ_CONTENT_REVIEW_PASS` от `correctional-pedagogy-reviewer` — «OVZ FINAL REVIEW» в схеме выше).

## Правила
- `script.data.json` — единственный источник истины по сценам; `.md`-файлы производные, не наоборот.
- Тайминг и ритм активности проектируются ДО текста (`/plan-lesson`), не подгоняются под уже написанный текст.
- Никто из авторов сценария не является финальным проверяющим (см. `/qa-script`, [[maker-checker]]).
- Реквизит/съемочные заметки (`07-production/`) заполняет `video-director` уже ПОСЛЕ `SCRIPT_REVIEW` пройден (включая `FINAL_TIMING_PASS`), не раньше.

## Выход
`lesson.json.status = SCRIPT_DRAFT`, `FINAL_TIMING_PASS` пройден → `/qa-script`.
