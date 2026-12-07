# Правило: provenance

Любое поле, производное от образовательной программы (название урока, часы, цели, планируемые результаты, словарь, коррекционный фокус и т.д.), обязано иметь provenance — явное указание, откуда оно взято.

## Структура (см. `schemas/common.schema.json#/$defs/provenance`)
```json
{
  "source_ids": ["<id из registries/sources/sources-index.json>"],
  "status": "VERIFIED | USER_APPROVED | DRAFT | NEEDS_SOURCE",
  "note": "почему такой статус / что требуется для подтверждения",
  "verified_by": "роль/агент/пользователь",
  "verified_at": "YYYY-MM-DD"
}
```

## Статусы
| Статус | Значение | Можно использовать для production? |
|---|---|---|
| `VERIFIED` | Официальный/утвержденный документ, подтвержден `source-verifier` | Да |
| `USER_APPROVED` | Пользователь Aschool явно одобрил, даже если не федеральный норматив | Да |
| `DRAFT` | Существует, но не проверен | Нет — только внутренняя проработка |
| `NEEDS_SOURCE` | Источника нет вообще | Нет — блокирует стадию |

## Где обязателен
- Каждая запись в `registries/curriculum/curriculum.json` (subject/section/lesson) — поле `provenance`.
- `lesson.json.provenance` (+ `provenance_overrides` для отдельных полей, если они из разных источников).
- Любая запись в `registries/sources/sources-index.json` — своя проверка (`status`, `verified_by`).

## Ответственность
- `source-librarian` регистрирует источник и проставляет первичный provenance.
- `source-verifier` меняет статус на `VERIFIED`/`USER_APPROVED` — это единственная роль, которой разрешено это делать (maker-checker: librarian ≠ verifier).

См. также [[no-invent-curriculum]].
