# Источники урока matematika-g3-l-0007

> Написано напрямую (быстрый режим). Компиляция из `registries/sources/sources-index.json` и `registries/curriculum/curriculum.json`, без придумывания фактов.

| source_id | Тип | Название | Статус | Что подтверждает |
|---|---|---|---|---|
| `programmy-onlayn-shkola-matematika-1-4-klass` | curriculum_program | Программы онлайн школа математика 1-4 класс | `USER_APPROVED` (пользователь Aschool, 2026-08-14) | Тема урока, раздел `matematika-g3-sec-001`, номер урока (7), 1 час |
| grade-2 curriculum entries (`matematika-g2-l-0016`, `0017`, `0018`, `0019`, `0021`) | curriculum registry | — | наследуют `USER_APPROVED` того же источника | Прямая предметная преемственность: смысл действия, представление текста моделью, верные/неверные утверждения о зависимостях, проверка ответа |
| `matematika-3-klass-1-chast` / `matematika-3-kl-1-chast-compressed` | textbook | Математика 3 класс, часть 1 | `VERIFIED` | Вспомогательный источник примеров задач и формата схем (не источник порядка/количества уроков) |
| `pourochnye-razrabotki-matematika-3-klass` | methodology | Поурочные разработки математика 3 класс | `DRAFT` | Вспомогательный методический источник приёмов работы с текстовой задачей |

## Провенанс
- `title`/`lesson_number`/`curriculum_hours`/`section` — из `programmy-onlayn-shkola-matematika-1-4-klass` (curriculum registry entry `matematika-g3-l-0007`).
- `prerequisite_knowledge` — из curriculum registry, grade-2 записи, перечисленные выше (точные `lesson_id`/`title`, без придумывания).
- `correctional_development_focus` — из `adaptation-7-2-methodologist` (см. `02-methodology/methodology.md` §3), без отдельного нормативного документа по коррекционной методике 7.2 (тот же пробел `SOURCES_REQUIRED.md` пункт M2, что и в `matematika-g3-l-0006`).

## Статус
- [x] Источники определены, `programmy-onlayn-shkola-matematika-1-4-klass` уже `USER_APPROVED` на уровне реестра — не требует повторной проверки `source-verifier` для этого урока.
