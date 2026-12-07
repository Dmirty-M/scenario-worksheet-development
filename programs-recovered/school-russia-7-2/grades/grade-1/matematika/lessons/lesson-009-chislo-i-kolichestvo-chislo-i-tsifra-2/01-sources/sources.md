# Источники урока matematika-g1-l-0009

> Заполняет: `source-librarian`. Проверяет: `source-verifier`.
> Каждый источник ДОЛЖЕН существовать как запись в `registries/sources/sources-index.json`.
> Составлено на основе фактического использования источников в `00-brief/brief.md` и `02-methodology/methodology.md` (не заново придумано — см. `.claude/rules/no-invent-curriculum.md`).

| source_id | Тип | Название | Статус | Что именно подтверждает в этом уроке |
|---|---|---|---|---|
| `programmy-onlayn-shkola-matematika-1-4-klass` | curriculum_program | Программы онлайн школа математика 1-4 класс | `USER_APPROVED` | Основной provenance урока: место в разделе `matematika-g1-sec-001`, номер урока (9), название темы, 1 час. Содержимое `.docx` не читалось инструментарием напрямую в этой сессии (см. риск в `00-brief/brief.md` §8.2) — цели/результаты сформулированы на основе задания + методички (см. ниже), не проверены построчно по тексту программы. |
| `pourochnye-razrabotki-matematika-1-klass` | methodology | Поурочные разработки математика 1 класс | `DRAFT` (не `VERIFIED` — нет подтвержденных титульного листа/выходных данных) | Методическая опора «своими словами» для §1/§2/§3 `02-methodology/methodology.md`: структура урока «Число и цифра 2» (Урок 10, с.42–46), приём «состав числа 2», приём «пара», мнемонический приём для написания цифры 2, дозировка повторов для варианта 7.2. Использован не как подтвержденный факт программы, а как методическая проработка — допустимо для внутренней разработки, но `GATE_2_SOURCES` требует `source-verifier`. |
| `matematika-1-klass-1-chast` | textbook | Математика 1 класс, 1 часть (М.И. Моро и др., «Школа России») | `VERIFIED` | Предметное содержание темы «Число 2. Цифра 2» (с. 24–25 учебника): получение числа 2 («1 да 1 — это 2», «2 без одного — это 1»), написание цифры 2, сравнение пар предметов, порядок следования чисел при счете. Также с. 22–23 («Много. Один. Число 1. Цифра 1») — как опора на уже пройденный материал (prerequisite), не как содержание этого урока. |

## Провенанс полей lesson.json
- `title`, `section`, `lesson_number`, `curriculum_hours` — из `programmy-onlayn-shkola-matematika-1-4-klass` (через `registries/curriculum/curriculum.json`, `USER_APPROVED`).
- `learning_objectives`, `planned_results`, `new_concepts`, `prerequisite_knowledge`, `skills` — сформулированы на основе предметного содержания `matematika-1-klass-1-chast` (`VERIFIED`, с. 24–25) и методической проработки `pourochnye-razrabotki-matematika-1-klass` (`DRAFT`); итоговый статус provenance этих полей — `DRAFT` до подтверждения источника методички `source-verifier`.
- `correctional_development_focus` — `02-methodology/methodology.md §3`, частично `DRAFT` (общие принципы работы с ЗПР без привязки к профильному документу варианта 7.2 — см. `SOURCES_REQUIRED.md`, источники M2/N2 отсутствуют).

## Статус
- [x] Все источники, реально использованные при производстве урока, определены и указаны выше.
- [ ] `source-verifier` подтвердил (не выполнялось в этой сессии — `pourochnye-razrabotki-matematika-1-klass` остается `DRAFT`).
- Итог: `GATE_2_SOURCES` не может быть переведен в `PASSED` без независимого подтверждения `source-verifier` — оставлен `NOT_STARTED`/задокументирован как открытый вопрос, не выдается автоматически.
