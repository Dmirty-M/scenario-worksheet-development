# archive/

Контрольные версии уроков, зафиксированные при переходе `lesson.json.status = APPROVED`, и версии, отклоненные `final-gate-reviewer` (`REJECTED`) — для истории и разбора.

Структура: `archive/<lesson_id>/v<version>/` — снимок ключевых файлов урока (`lesson.json`, `worksheet.html`, `script.md`, PDF) на момент архивации.

Это НЕ система backup при каждом сохранении (проект без git — см. `config/project.config.json → versioning`). Архивируется только по явным событиям APPROVED/REJECTED, чтобы не плодить копии.
