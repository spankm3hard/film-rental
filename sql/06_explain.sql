-- «Кадр» — прокат фильмов. ДЗ 6: один и тот же запрос до и после индекса.
--
-- Запускать в film_rental_perf после sql/06_perf_enlarge.sql.
-- Этот файл НЕ создаёт индекс. Запуск:
--   psql ... -d film_rental_perf -X -v ON_ERROR_STOP=1 -f sql/06_explain.sql
-- Затем выполнить sql/06_index.sql и запустить ЭТОТ ЖЕ файл ещё раз.
--
-- SQL совпадает с отчётом 1 из sql/reports.sql. Параметры (границы периода,
-- порог 5) и данные в обоих замерах одинаковы. EXPLAIN ANALYZE выполняет запрос
-- и показывает фактическое время, число строк и способ доступа к bookings.
-- ANALYZE (статистика) не путать с EXPLAIN ANALYZE (выполнение и план).

EXPLAIN (ANALYZE, BUFFERS, VERBOSE)
SELECT
    e.employee_id,
    e.display_name,
    COUNT(*) AS bookings_count
FROM bookings AS b
JOIN employees AS e ON e.employee_id = b.employee_id
WHERE b.booked_at >= TIMESTAMPTZ '2026-11-01 00:00:00+03'
  AND b.booked_at <  TIMESTAMPTZ '2026-12-01 00:00:00+03'
GROUP BY e.employee_id, e.display_name
HAVING COUNT(*) >= 5
ORDER BY bookings_count DESC, e.display_name;
