---
name: create-lesson
description: Создание нового урока из подтвержденной записи curriculum registry — от создания папки урока до готового brief. Использовать, когда curriculum.json уже USER_APPROVED/VERIFIED и нужно начать производство конкретного урока (или всех недостающих).
---

# /create-lesson

## Предусловие
`registries/curriculum/curriculum.json.status` должен быть `USER_APPROVED` или `VERIFIED` (см. `/import-curriculum`). Если нет — остановиться, это не обходится флагами.

## Шаги

1. **Создать директорию урока (идемпотентно):**
   ```
   npm run create:lessons:dry     # план: что будет создано
   npm run create:lessons          # реально создать недостающее
   ```
   Скрипт никогда не перезаписывает существующие файлы урока — безопасно перезапускать.

2. **Обновить индекс:**
   ```
   npm run status:rebuild
   ```

3. **Запустить brief.** Передать `production-manager` + профильному subject-expert урока: заполнить `00-brief/brief.md` на основании `lesson.json` и `01-sources/sources.md`.

4. **Источники урока.** `source-librarian` заполняет `01-sources/sources.md`, `source-verifier` подтверждает → `lesson.json.status = SOURCES_READY` → `BRIEF_READY`.

5. Сообщить пользователю итоговый список созданных/уже существующих уроков и следующий рекомендованный шаг (`/write-script` или методика через `primary-school-methodologist`).

## Что НЕ делать
- Не создавать урок вручную мимо `scripts/create-lessons.mjs` — потеряется единообразие `lesson.json` и токенов шаблона.
- Не генерировать сотни уроков "про запас" — создавать по мере необходимости конкретного производственного плана.
