# ДЗ 6. Импорт CSV, выгрузка отчёта и сравнение планов

Все команды ниже выполняются из корня проекта. В примерах — локальный PostgreSQL 16.2, пользователь `postgres`, база `film_rental`.

## 1. Корректный импорт новых экземпляров

Файл: [data/import/copies_new.csv](../data/import/copies_new.csv).

```csv
copy_id,film_id,media_type,rental_price,condition,received_on
49,8,Blu-ray,280.00,отличное,2026-12-10
50,15,Blu-ray,290.00,хорошее,2026-12-10
51,3,DVD,230.00,хорошее,2026-12-10
52,18,DVD,160.00,отличное,2026-12-10
```

Проверено:

- кодировка UTF-8 без BOM, разделитель — запятая, первая строка — заголовок;
- порядок столбцов файла совпадает со списком столбцов в `\copy`: `copy_id, film_id, media_type, rental_price, condition, received_on`;
- `copy_id` — явные инвентарные номера 49–52, не пересекаются с исходными 24;
- `film_id` 8, 15, 3, 18 уже существуют в `films` (внешний ключ будет соблюдён);
- значения `media_type`, `condition`, дата и цена проходят CHECK-ограничения.

Запуск [sql/06_import.sql](../sql/06_import.sql):

```bash
psql -h 127.0.0.1 -U postgres -d film_rental -X -v ON_ERROR_STOP=1 -f sql/06_import.sql
```

Основная часть файла:

```sql
SELECT count(*) AS copies_before FROM copies;

\copy copies (copy_id, film_id, media_type, rental_price, condition, received_on) FROM 'data/import/copies_new.csv' WITH (FORMAT csv, HEADER true, ENCODING 'UTF8')

SELECT count(*) AS copies_after FROM copies;
```

Фактический результат: **`copies_before = 24`, `COPY 4`, `copies_after = 28`**. Разница 28 − 24 = 4 совпадает с числом строк данных без заголовка. Четыре новые строки выведены отдельным `SELECT` с названиями фильмов. Сохранённый вывод — [docs/evidence/06_import_valid.txt](evidence/06_import_valid.txt).

> `\copy` — клиентская метакоманда `psql`: файл читает сам клиент, поэтому путь указывается относительно текущего каталога. Запускайте скрипт именно из корня. В pgAdmin используйте Import/Export Data с теми же параметрами CSV/UTF-8/Header.

## 2. Импорт CSV с некорректной строкой

Файл: [data/import/copies_invalid.csv](../data/import/copies_invalid.csv).

```csv
copy_id,film_id,media_type,rental_price,condition,received_on
53,8,Blu-ray,270.00,отличное,2026-12-10
54,999,DVD,200.00,хорошее,2026-12-10
```

- строка с `copy_id = 53`, `film_id = 8` корректна и стоит **первой**;
- строка с `copy_id = 54`, `film_id = 999` ссылается на отсутствующий фильм и нарушает `copies_film_id_fkey`.

Запуск [sql/06_import_invalid.sql](../sql/06_import_invalid.sql) после корректного импорта:

```bash
psql -h 127.0.0.1 -U postgres -d film_rental -X -f sql/06_import_invalid.sql
```

Фактический результат:

```text
copies_before = 28
ERROR:  insert or update on table "copies" violates foreign key constraint "copies_film_id_fkey"
DETAIL:  Key (film_id)=(999) is not present in table "films".
copies_after = 28
rows_53_54_after = 0
```

**Почему число строк не изменилось:** один `COPY … FROM` — одна SQL-команда; при ошибке в любой строке PostgreSQL откатывает всю команду, включая уже обработанную первую строку. № 53 (корректный) тоже не сохранился, № 54 — тем более. Это отдельный импорт, основная таблица не пострадала. Полный вывод и имя ограничения: [docs/evidence/06_import_invalid.txt](evidence/06_import_invalid.txt), [docs/evidence/06_import_after_invalid_counts.txt](evidence/06_import_after_invalid_counts.txt).

## 3. Экспорт отчёта

Файл [sql/06_export_report.sql](../sql/06_export_report.sql) выгружает результат **отчёта 1** из [sql/reports.sql](../sql/reports.sql):

```bash
psql -h 127.0.0.1 -U postgres -d film_rental -X -v ON_ERROR_STOP=1 -f sql/06_export_report.sql
```

Результат — [data/export/report_november_2026.csv](../data/export/report_november_2026.csv):

```csv
month_start,employee_id,display_name,bookings_count
2026-11-01 00:00:00,1,М. Орлова,8
2026-11-01 00:00:00,2,И. Левин,6
```

Сверка выгрузки с SQL:

| Что сверено | SQL | CSV |
|---|---|---|
| Названия и порядок столбцов | `month_start, employee_id, display_name, bookings_count` | тот же заголовок и порядок |
| Число строк данных | 2 | 2 |
| Строка 1 | `2026-11-01 00:00:00, 1, М. Орлова, 8` | `2026-11-01 00:00:00,1,М. Орлова,8` |
| Строка 2 | `2026-11-01 00:00:00, 2, И. Левин, 6` | `2026-11-01 00:00:00,2,И. Левин,6` |

CSV прочитан программно (`csv.DictReader`, UTF-8), значения сравнены с ожидаемым SQL-результатом. Сохранённая проверка — [docs/evidence/06_csv_validation.txt](evidence/06_csv_validation.txt), вывод `\copy` — [docs/evidence/06_export.txt](evidence/06_export.txt).

## 4. Сравнение планов до и после индекса

### Что и почему индексируем

Запрос — **отчёт 1** из ДЗ 4 (SQL дословно тот же, [sql/06_explain.sql](../sql/06_explain.sql)):

```sql
SELECT e.employee_id, e.display_name, COUNT(*) AS bookings_count
FROM bookings AS b
JOIN employees AS e ON e.employee_id = b.employee_id
WHERE b.booked_at >= TIMESTAMPTZ '2026-11-01 00:00:00+03'
  AND b.booked_at <  TIMESTAMPTZ '2026-12-01 00:00:00+03'
GROUP BY e.employee_id, e.display_name
HAVING COUNT(*) >= 5
ORDER BY bookings_count DESC, e.display_name;
```

Условие `WHERE` — диапазон по `bookings.booked_at` с двумя границами. Предлагаемый индекс:

```sql
CREATE INDEX idx_bookings_booked_at ON bookings (booked_at);
```

B-tree упорядочивает значения `timestamptz`, поэтому СУБД может найти только строки ноября, а не читать всю таблицу. Индекс не является уникальным и не меняет бизнес-правила; он лишь ускоряет доступ. В исходной `schema.sql` его нет: на 46 бронях он не нужен.

### Как получена увеличенная копия

Основная база `film_rental` не должна разрастаться. Копию удобно сделать так:

```sql
-- при отсутствии других подключений к film_rental:
CREATE DATABASE film_rental_perf TEMPLATE film_rental;
```

или через `pg_dump`/`psql`:

```bash
createdb -h 127.0.0.1 -U postgres film_rental_perf
pg_dump -h 127.0.0.1 -U postgres -d film_rental --schema-only | psql -h 127.0.0.1 -U postgres -d film_rental_perf
pg_dump -h 127.0.0.1 -U postgres -d film_rental --data-only | psql -h 127.0.0.1 -U postgres -d film_rental_perf
```

Копия создавалась из чистого состояния `schema.sql + seed.sql` (46 броней). Затем **только в `film_rental_perf`**:

```bash
psql ... -d film_rental_perf -X -v ON_ERROR_STOP=1 -f sql/06_perf_enlarge.sql
psql ... -d film_rental_perf -X -v ON_ERROR_STOP=1 -f sql/06_explain.sql
psql ... -d film_rental_perf -X -v ON_ERROR_STOP=1 -f sql/06_index.sql
psql ... -d film_rental_perf -X -v ON_ERROR_STOP=1 -f sql/06_explain.sql
```

[sql/06_perf_enlarge.sql](../sql/06_perf_enlarge.sql):

```sql
INSERT INTO bookings (client_id, employee_id, booked_at)
SELECT 1 + (g % 24), 1 + ((g * 7) % 20),
       TIMESTAMPTZ '2024-01-01 00:00:00+03' + g * INTERVAL '7 minutes'
FROM generate_series(1, 500000) AS g;

ANALYZE bookings;
```

Получилось **500 046** броней: 46 исходных + 500 000 синтетических. Синтетические брони распределены по 7 годам; на ноябрь 2026 приходится **6 199** строк. Связанные таблицы не раздувались — запрос читает только `bookings` и маленькую `employees`. Клиенты и сотрудники берутся из существующих 24 и 20 строк, внешние ключи соблюдены. `ANALYZE bookings` обновляет статистику до первого замера.

### До индекса

Команда: `EXPLAIN (ANALYZE, BUFFERS, VERBOSE)` в [sql/06_explain.sql](../sql/06_explain.sql).  
Фактический план: [docs/evidence/06_explain_before.txt](evidence/06_explain_before.txt).

Ключевые строки:

```text
-> Seq Scan on public.bookings b  (cost=0.00..10686.69 rows=6387 width=4)
      (actual time=0.012..23.444 rows=6199 loops=1)
   Filter: ((b.booked_at >= '2026-11-01 00:00:00+03'::timestamp with time zone)
        AND (b.booked_at < '2026-12-01 00:00:00+03'::timestamp with time zone))
   Rows Removed by Filter: 493847
   Buffers: shared hit=3186
...
Execution Time: 24.521 ms
```

Способ доступа к `bookings` — **последовательное сканирование**: индекса по дате ещё нет, PostgreSQL читает все 500 046 строк и отбрасывает 493 847. `ANALYZE` — это сбор статистики; `EXPLAIN ANALYZE` — выполнение запроса с показом фактического плана. Это разные команды.

### После индекса

[sql/06_index.sql](../sql/06_index.sql):

```sql
CREATE INDEX idx_bookings_booked_at ON bookings (booked_at);
ANALYZE bookings;
```

Тот же файл `06_explain.sql`, те же параметры и данные. Фактический план: [docs/evidence/06_explain_after.txt](evidence/06_explain_after.txt).

Ключевые строки:

```text
-> Index Scan using idx_bookings_booked_at on public.bookings b
      (cost=0.42..241.84 rows=6274 width=4)
      (actual time=0.056..0.820 rows=6199 loops=1)
   Index Cond: ((b.booked_at >= '2026-11-01 00:00:00+03'::timestamp with time zone)
            AND (b.booked_at < '2026-12-01 00:00:00+03'::timestamp with time zone))
   Buffers: shared hit=94 read=20
...
Execution Time: 2.066 ms
```

### Сравнение и вывод

| Показатель | До | После |
|---|---:|---:|
| Способ доступа к `bookings` | `Seq Scan` | `Index Scan using idx_bookings_booked_at` |
| Строк прочитано/отфильтровано | все 500 046; отброшено 493 847 | индекс вернул 6 199 строк по `Index Cond` |
| Buffers всего по плану | shared hit = 3193 | shared hit = 101, read = 20 |
| Execution Time | 24.521 ms | 2.066 ms |

Новый индекс **использован**. Условие периода селективно: ноябрь — около 1.24% увеличенной таблицы. Планировщик оценил стоимость индексного доступа (241.84) существенно ниже последовательного (10686.69) и выбрал `Index Scan`. Время выполнения в этом одиночном локальном замере сократилось примерно в 12 раз; конкретные миллисекунды зависят от машины, кэша и статистики, важнее стабильная разница способа доступа и оценок стоимости. Для маленькой исходной таблицы последовательное сканирование остаётся разумным и допустимым — именно поэтому индекс создаётся только в копии для эксперимента.

> В локальном тестовом кластере для воспроизводимости были отключены параллельные worker-процессы (`max_parallel_workers=0`) из-за ограничения окружения Windows. Это не меняет смысл сравнения: проверяются именно `Seq Scan` до и `Index Scan` после; цифры приведены для этого окружения.
