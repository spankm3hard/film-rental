-- «Кадр» — прокат фильмов. ДЗ 6: выгрузка отчёта 1 из sql/reports.sql в CSV.
--
-- Запуск из корня проекта:
--   psql -h 127.0.0.1 -U postgres -d film_rental -X -v ON_ERROR_STOP=1 -f sql/06_export_report.sql
-- Файл результата: data/export/report_november_2026.csv
-- Кодировка UTF-8, разделитель — запятая, первая строка — заголовок.
--
-- SQL внутри \copy дословно повторяет отчёт 1 (сортировка и HAVING сохранены).
-- Ожидается 4 столбца (month_start, employee_id, display_name, bookings_count)
-- и 2 строки данных: ноябрь 2026, М. Орлова — 8; И. Левин — 6.

\copy (SELECT date_trunc('month', b.booked_at AT TIME ZONE INTERVAL '+03:00') AS month_start, e.employee_id, e.display_name, COUNT(*) AS bookings_count FROM bookings AS b JOIN employees AS e ON e.employee_id = b.employee_id WHERE b.booked_at >= TIMESTAMPTZ '2026-11-01 00:00:00+03' AND b.booked_at < TIMESTAMPTZ '2026-12-01 00:00:00+03' GROUP BY date_trunc('month', b.booked_at AT TIME ZONE INTERVAL '+03:00'), e.employee_id, e.display_name HAVING COUNT(*) >= 5 ORDER BY month_start, bookings_count DESC, e.display_name) TO 'data/export/report_november_2026.csv' WITH (FORMAT csv, HEADER true, ENCODING 'UTF8')
