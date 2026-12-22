-- «Кадр» — прокат фильмов. ДЗ 6: импорт CSV с одной некорректной строкой.
--
-- Запуск из корня проекта ПОСЛЕ sql/06_import.sql (или на свежей базе — тогда
-- до импорта также будет 24 строки; здесь ожидается 28 уже загруженных copies):
--   psql -h 127.0.0.1 -U postgres -d film_rental -X -f sql/06_import_invalid.sql
--
-- data/import/copies_invalid.csv содержит две строки:
--   № 53 — корректная ссылка на существующий фильм 8;
--   № 54 — несуществующий film_id = 999, нарушение copies_film_id_fkey.
-- COPY выполняет весь импорт как одну команду: первая строка тоже не сохранится.
-- ON_ERROR_STOP выключен, чтобы psql после ожидаемой ошибки показал проверку.
\set ON_ERROR_STOP off

SELECT count(*) AS copies_before FROM copies;

\copy copies (copy_id, film_id, media_type, rental_price, condition, received_on) FROM 'data/import/copies_invalid.csv' WITH (FORMAT csv, HEADER true, ENCODING 'UTF8')

-- Ожидается 28: число строк не изменилось; № 53 и № 54 отсутствуют.
SELECT count(*) AS copies_after FROM copies;

SELECT count(*) AS rows_53_54_after FROM copies WHERE copy_id IN (53, 54);

\set ON_ERROR_STOP on
