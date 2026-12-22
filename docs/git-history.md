# История Git и Pull Request

Репозиторий: [spankm3hard/film-rental](https://github.com/spankm3hard/film-rental). Автор коммитов — GitHub-аккаунт `spankm3hard`, email `163664937+spankm3hard@users.noreply.github.com`.

Для каждой домашней работы создан отдельный **настоящий Pull Request из `dev` в `main`**. PR последовательно смержены через GitHub кнопкой/API методом `merge` (merge-коммит), ветка `dev` после каждого слияния подтянута к `main` и сохранена для следующей работы. В итоге в репозитории восемь merge-коммитов и восемь тегов `dz-1`…`dz-8`.

| ДЗ | Pull Request | Рабочий коммит | Коммит слияния в `main` |
|---:|---|---|---|
| 1 | [#1 — Придумал сервис «Кадр» и спроектировал БД](https://github.com/spankm3hard/film-rental/pull/1) | `43c4e075c` | `83462feb8` |
| 2 | [#2 — Создал таблицы и наполнил базу «Кадр»](https://github.com/spankm3hard/film-rental/pull/2) | `0ac4868a4` | `7d77829a6` |
| 3 | [#3 — Список, поиск и карточка брони](https://github.com/spankm3hard/film-rental/pull/3) | `c37415a70` | `b177f3da4` |
| 4 | [#4 — Три SQL-отчёта и работа с датами](https://github.com/spankm3hard/film-rental/pull/4) | `290bd9256` | `ade67c57f` |
| 5 | [#5 — Связанная операция в транзакции](https://github.com/spankm3hard/film-rental/pull/5) | `ecf28c6b9` | `5e7177870` |
| 6 | [#6 — Импорт CSV, экспорт отчёта и индекс](https://github.com/spankm3hard/film-rental/pull/6) | `07bcfc0e5` | `f154e5680` |
| 7 | [#7 — Сверстал страницу сервиса «Кадр»](https://github.com/spankm3hard/film-rental/pull/7) | `0bb166a0f` | `bfe4c2678` |
| 8 | [#8 — Оформление брони на JavaScript](https://github.com/spankm3hard/film-rental/pull/8) | `39caf161f` | `e00cfd188` |

Начальный коммит `0696e95a3` («Initial commit») содержит только `.gitignore`. После слияния PR #8 ветки `main` и `dev` указывали на `e00cfd188`. Следующий служебный коммит документации добавляет этот файл и актуальные ссылки; после него обе ветки снова указывают на одну вершину.

Полные SHA рабочих и merge-коммитов, номера и URL PR сохранены в описаниях на GitHub и в истории:

```bash
git log --first-parent --oneline --decorate origin/main
git log --graph --oneline --decorate origin/main
git show --stat origin/main
git ls-remote --heads --tags origin
```

## Что менялось в каждом PR

| PR | Содержимое diff |
|---:|---|
| #1 | `README.md`: название, сотрудник, сценарий, правила, таблицы, связи, ER. `docs/pr/01.md`. |
| #2 | `sql/schema.sql`, `sql/seed.sql`, `tools/generate_data.py`, доказательства счётчиков и ограничений. |
| #3 | `sql/queries.sql` и сохранённые результаты трёх запросов и сравнения фильтра. |
| #4 | `sql/reports.sql`, `docs/04-reports.md`, фактические результаты отчётов и контрольные проверки. |
| #5 | `sql/05_booking_commit.sql`, `sql/05_booking_rollback.sql`, описание и вывод обоих сценариев. |
| #6 | CSV-файлы, `sql/06_*`, экспорт отчёта, планы `EXPLAIN ANALYZE` до/после индекса, описание. |
| #7 | `index.html`, `styles.css`, `assets/favicon.svg`, исходные скриншоты. На этом снимке страница статическая, без `<script>`, кнопка отправки `disabled`. |
| #8 | `index.html` с подключёнными скриптами, `js/data.js`, `js/app.js`, 9 unit-тестов, финальные скриншоты, доказательства 139 браузерных проверок, описание интерфейса. |

## Снимок ДЗ 7

В PR #7 `index.html` — статическая версия без JavaScript: карточки каталога, журнал и отчёт свёрстаны прямо в разметке, кнопка отправки имеет `disabled`, поиск и форма — только разметка и стили. Это соответствует этапу ДЗ 7. В PR #8 `index.html` заменён финальной версией с подключёнными `js/data.js` и `js/app.js`, кнопка включается после инициализации, страница работает по сценариям А и Б.

Остальные файлы в промежуточных PR — финальные версии, поэтому ранние снимки README могут ссылаться на документы, которые появляются в следующих работах. Для проверки итоговой работы используйте `main` / `dev` и [живую страницу](https://spankm3hard.github.io/film-rental/).

## Как посмотреть

```bash
git log --first-parent --oneline --decorate origin/main
git show --stat dz-3
git diff dz-6^ dz-6 --stat
git switch main
git status
```

Описания PR — в [docs/pr](pr/README.md) со ссылками на все восемь страниц GitHub. Статус PR — **Merged**; проверить можно на странице [Pull requests](https://github.com/spankm3hard/film-rental/pulls?q=is%3Apr+is%3Amerged).
