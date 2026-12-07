# Правило: именование

## Технические идентификаторы и пути
Латиница, lowercase, kebab-case. Всегда. Без исключений — даже если исходное название на русском.

- `program_id`: `school-russia-7-2`
- `grade_id`: `grade-<1-4>`
- `subject_id`: kebab-slug, реестр — `registries/curriculum/curriculum.json`
- `section_id`: `<subject_id>-sec-<NNN>`
- `lesson_id`: `<subject_id>-g<grade>-l-<NNNN>` — стабильный, НЕ меняется после создания урока, не зависит от русского названия
- `lesson_dir`: `lesson-<NNN>-<slug>` где `slug` — транслитерация русского названия в kebab-case

`slug` — человекочитаемый, но НЕ является основным ID. Ссылки между файлами используют `lesson_id`, не путь/slug.

## Текстовые образовательные материалы
Русский язык. Названия уроков, темы, тексты сценариев, задания рабочих листов — всегда на русском, без транслитерации.

## Файлы внутри урока
Имена файлов внутри `lesson-XXX-slug/` фиксированы шаблоном `templates/lesson-package/` — не переименовывать (`brief.md`, `sources.md`, `methodology.md`, `script.md`, `content.md`, `worksheet.html`, `answers.md`, `answers.html` и т.д.). Это позволяет скриптам и агентам находить файлы по предсказуемому пути без индексации по имени.

## Ассеты
`registries/assets/assets-index.json` использует `asset_id` в kebab-case, независимо от оригинального имени файла (которое может быть длинным/содержать пробелы до нормализации `asset-manager`).
