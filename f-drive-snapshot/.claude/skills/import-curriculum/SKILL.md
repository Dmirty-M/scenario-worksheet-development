---
name: import-curriculum
description: Импорт утвержденной программы (КТП/curriculum) в registries/curriculum/curriculum.json. Использовать, когда пользователь добавил новые документы в sources/ktp/ или sources/curriculum/ и хочет их внести в реестр программы.
---

# /import-curriculum

Единственный легитимный способ наполнить `registries/curriculum/curriculum.json`. Никогда не заполнять реестр по памяти/предположению — см. [[no-invent-curriculum]].

## Шаги

1. **Проверить источники.** Убедиться, что нужный документ (КТП/программа) лежит в `sources/ktp/` или `sources/curriculum/` и зарегистрирован в `registries/sources/sources-index.json` со статусом `VERIFIED` или `USER_APPROVED` (агенты `source-librarian` → `source-verifier`). Если источника нет — остановиться и сообщить пользователю, что именно нужно (сверить с `SOURCES_REQUIRED.md`).

2. **Перенести данные.** Задействовать `curriculum-architect`: заполнить/дополнить `registries/curriculum/curriculum.json` по схеме `schemas/curriculum.schema.json`, строго из подтвержденного источника, с `provenance` на каждую запись subject/section/lesson.

3. **Валидировать.**
   ```
   node scripts/import-curriculum.mjs --validate
   ```
   Исправить все структурные ошибки (обязательные поля, kebab-case ID, ссылки на существующие `source_id`) перед следующим шагом.

4. **Получить подтверждение пользователя.** Показать пользователю итоговую структуру (сколько классов/предметов/уроков добавлено) и явно спросить подтверждение перед поднятием статуса — это необратимо влияет на `create:lessons`.

5. **Утвердить статус** (только после явного согласия пользователя):
   ```
   node scripts/import-curriculum.mjs --approve VERIFIED --by "<кто подтвердил>" --note "<источник>"
   ```
   или `--approve USER_APPROVED`, если это не федеральный норматив, а решение Aschool.

6. Сообщить, что теперь доступно `/create-lesson` или `npm run create:lessons`.

## Что НЕ делать
- Не запускать `--approve`, если `--validate` вернул ошибки.
- Не придумывать недостающие часы/темы для "красивой" полноты реестра — оставлять `NEEDS_SOURCE`.
