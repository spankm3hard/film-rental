-- «Кадр» — прокат фильмов. ДЗ 6: корректный импорт четырёх новых экземпляров.
--
-- Запуск СТРОГО из корня проекта (пути в \copy считаются от текущего каталога):
--   psql -h 127.0.0.1 -U postgres -d film_rental -X -v ON_ERROR_STOP=1 -f sql/06_import.sql
--
-- Исходный CSV: data/import/copies_new.csv
-- Кодировка UTF-8 без BOM, разделитель — запятая, первая строка — заголовок.
-- Порядок столбцов в файле и в \copy одинаковый:
--   copy_id, film_id, media_type, rental_price, condition, received_on
-- Внешний ключ film_id ссылается на films: фильмы 8, 15, 3 и 18 уже есть в seed.sql.
-- Ожидаемый результат: до импорта 24 экземпляра, после — 28 (добавлено 4).

SELECT count(*) AS copies_before FROM copies;

\copy copies (copy_id, film_id, media_type, rental_price, condition, received_on) FROM 'data/import/copies_new.csv' WITH (FORMAT csv, HEADER true, ENCODING 'UTF8')

SELECT count(*) AS copies_after FROM copies;

SELECT
    c.copy_id,
    c.film_id,
    f.title,
    c.media_type,
    c.rental_price,
    c.condition,
    c.received_on
FROM copies AS c
JOIN films AS f ON f.film_id = c.film_id
WHERE c.copy_id BETWEEN 49 AND 52
ORDER BY c.copy_id;
