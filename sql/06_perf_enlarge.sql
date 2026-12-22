-- «Кадр» — прокат фильмов. ДЗ 6: увеличение тестового набора для замера планов.
--
-- ВНИМАНИЕ: запускать ТОЛЬКО в отдельной копии базы film_rental_perf,
-- а не в рабочей film_rental. Скрипт добавляет 500 000 синтетических броней
-- в таблицу bookings; остальные таблицы не меняются.
--
-- Как получить копию (после schema.sql + seed.sql в исходной базе):
--   createdb -h 127.0.0.1 -U postgres film_rental_perf
--   pg_dump -h 127.0.0.1 -U postgres -d film_rental --schema-only | psql ... film_rental_perf
--   pg_dump ... --data-only | psql ... film_rental_perf
-- Либо проще: CREATE DATABASE film_rental_perf TEMPLATE film_rental; без открытых сеансов.
-- Затем:
--   psql -h 127.0.0.1 -U postgres -d film_rental_perf -X -v ON_ERROR_STOP=1 -f sql/06_perf_enlarge.sql
--
-- Как устроен набор: g = 1..500000; момент брони увеличивается на 7 минут,
-- поэтому 500 000 строк равномерно покрывают период с 01.01.2024 по август 2030.
-- Клиент и сотрудник выбираются детерминированно из уже существующих 24 и 20 строк.
-- Ноябрь 2026 занимает малую долю таблицы — это делает индекс по дате полезным.

BEGIN;

INSERT INTO bookings (client_id, employee_id, booked_at)
SELECT
    1 + (g % 24) AS client_id,
    1 + ((g * 7) % 20) AS employee_id,
    TIMESTAMPTZ '2024-01-01 00:00:00+03' + g * INTERVAL '7 minutes' AS booked_at
FROM generate_series(1, 500000) AS g;

COMMIT;

-- Статистика должна описывать уже увеличенный набор до замера.
ANALYZE bookings;

SELECT
    count(*) AS bookings_total,
    count(*) FILTER (
        WHERE booked_at >= TIMESTAMPTZ '2026-11-01 00:00:00+03'
          AND booked_at <  TIMESTAMPTZ '2026-12-01 00:00:00+03'
    ) AS bookings_november_2026
FROM bookings;
