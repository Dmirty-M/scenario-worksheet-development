# Источники урока russkiy-yazyk-g4-l-0001

| source_id | Тип | Название | Статус | Что именно подтверждает в этом уроке |
|---|---|---|---|---|
| `programmy-onlayn-shkola-russkiy-yazyk-1-4-klass` | curriculum_program | Программы онлайн школа русский язык 1-4 класс | `DRAFT` | Название темы, номер урока, часы, раздел (см. `registries/curriculum/curriculum.json`) |
| `russkiy-yazyk-4-klass-chast-1` | textbook | Русский язык, 4 класс, часть 1 (Канакина/Горецкий) | `DRAFT` | Вспомогательный источник содержания — вводный текст/упражнение о языках народов России, если есть в учебнике |
| `pourochnye-razrabotki-po-russkomu-yazyku-4-klass` | methodology | Поурочные разработки по русскому языку, 4 класс | `DRAFT` | Методические приёмы для вводного урока года |

## Провенанс полей lesson.json
- `title`, `lesson_number`, `curriculum_hours`, `section` — из `programmy-onlayn-shkola-russkiy-yazyk-1-4-klass` (через `registries/curriculum/curriculum.json`).
- `learning_objectives`, `planned_results`, методическое содержание — синтезированы `primary-school-methodologist`/`ovz-lesson-adapter` на основе стандартного содержания темы для УМК «Школа России» + `pourochnye-razrabotki-po-russkomu-yazyku-4-klass`, без прямой дословной выписки (методичка не была текстово извлечена — PDF, среда без OCR/рендера; содержание опирается на общепринятую методику этой типовой вводной темы).

## Статус
- [x] Источники определены
- [x] `source-verifier` проверил — результат смешанный, см. таблицу ниже
## Обновление source-verifier (2026-08-13)
| source_id | Итог проверки |
|---|---|
| `programmy-onlayn-shkola-russkiy-yazyk-1-4-klass` | Переведён в `USER_APPROVED` (2026-08-13) — пользователь Aschool явно подтвердил, несмотря на незаполненный блок утверждения документа. |
| `russkiy-yazyk-4-klass-chast-1` | **Переведён в `VERIFIED`** — независимо подтверждено веб-поиском: учебник Канакиной В.П./Горецкого В.Г. «Русский язык. 4 класс» (УМК «Школа России», изд. «Просвещение») в действующем Федеральном перечне учебников, № 1.1.1.1.1.1.5, актуален на 2025/2026 год. |
| `pourochnye-razrabotki-po-russkomu-yazyku-4-klass` | Переведён в `USER_APPROVED` (2026-08-13) — пользователь Aschool явно подтвердил. |

**Итог: `GATE_2_SOURCES` = PASSED** (2026-08-13) — 1 из 3 источников `VERIFIED`, 2 из 3 `USER_APPROVED` по явному решению пользователя.
