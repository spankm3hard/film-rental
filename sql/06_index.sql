-- «Кадр» — прокат фильмов. ДЗ 6: индекс для условия периода в отчёте 1.
--
-- Запускать ТОЛЬКО в увеличенной копии film_rental_perf ПОСЛЕ первого
-- EXPLAIN ANALYZE (sql/06_explain.sql). В основной базе этот индекс не нужен:
-- на 46 бронях последовательное сканирование дешевле.
--
-- booked_at — тип timestamptz, диапазонное условие >= и < идеально подходит
-- для B-tree. После создания индекса обновляем статистику и повторяем
-- тот же sql/06_explain.sql.

CREATE INDEX idx_bookings_booked_at ON bookings (booked_at);

ANALYZE bookings;
