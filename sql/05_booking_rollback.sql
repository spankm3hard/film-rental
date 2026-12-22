-- «Кадр» — прокат фильмов. ДЗ 5, сценарий Б: ошибка после первого изменения.
--
-- Запускать ПОСЛЕ сценария А (sql/05_booking_commit.sql), в одном подключении.
-- Сценарий использует свободный № 31 и несуществующий № 999999, поэтому
-- занятые после сценария А № 17 и № 22 ему не мешают.
--
-- Запуск из корня проекта:
--   psql -h 127.0.0.1 -U postgres -d film_rental -X -f sql/05_booking_rollback.sql
--
-- ВАЖНО: после ошибки внешнего ключа PostgreSQL переводит транзакцию в
-- состояние aborted. psql должен продолжить выполнение файла и дойти до
-- ROLLBACK. Поэтому ON_ERROR_STOP здесь выключен; в README описан и ручной
-- порядок для pgAdmin. Ошибка ожидаема и подтверждает атомарность.
\set ON_ERROR_STOP off

-- ДО: после сценария А заняты № 17 и № 22, а № 31 свободен; брони № 105 нет.
SELECT
    c.copy_id,
    f.title,
    CASE
        WHEN EXISTS (
            SELECT 1 FROM booking_items bi
            WHERE bi.copy_id = c.copy_id AND bi.returned_at IS NULL
        ) THEN 'Занят'
        ELSE 'Свободен'
    END AS status_before
FROM copies AS c
JOIN films AS f ON f.film_id = c.film_id
WHERE c.copy_id IN (17, 22, 31)
ORDER BY c.copy_id;

SELECT count(*) AS bookings_before FROM bookings;

BEGIN;

-- Первое изменение выполнено корректно: новая шапка брони № 105.
INSERT INTO bookings (client_id, employee_id, booked_at)
VALUES (
    (SELECT client_id FROM clients WHERE full_name = 'Борис Аверин'),
    (SELECT employee_id FROM employees WHERE display_name = 'М. Орлова'),
    TIMESTAMPTZ '2026-12-21 10:05:00+03'
)
RETURNING booking_id, client_id, employee_id, booked_at;

-- Второе изменение тоже корректно: позиция со свободным № 31.
INSERT INTO booking_items (booking_id, copy_id, daily_price)
SELECT
    currval(pg_get_serial_sequence('bookings', 'booking_id')),
    c.copy_id,
    c.rental_price
FROM copies AS c
WHERE c.copy_id = 31;

-- Промежуточная проверка ДО ошибки: обе строки существуют внутри транзакции.
SELECT
    b.booking_id,
    cl.full_name AS client_name,
    bi.copy_id,
    f.title,
    CASE
        WHEN bi.returned_at IS NULL AND bi.issued_at IS NULL THEN 'В брони'
        ELSE 'Другой статус'
    END AS item_status
FROM bookings AS b
JOIN clients AS cl ON cl.client_id = b.client_id
JOIN booking_items AS bi ON bi.booking_id = b.booking_id
JOIN copies AS c ON c.copy_id = bi.copy_id
JOIN films AS f ON f.film_id = c.film_id
WHERE b.booking_id = currval(pg_get_serial_sequence('bookings', 'booking_id'));

-- Третий шаг намеренно некорректен: экземпляра № 999999 не существует.
-- Ожидается ошибка внешнего ключа booking_items_copy_id_fkey.
INSERT INTO booking_items (booking_id, copy_id, daily_price)
VALUES (
    currval(pg_get_serial_sequence('bookings', 'booking_id')),
    999999,
    200.00
);

-- После ошибки транзакция aborted. Отдельной командой отменяем ВСЕ её изменения.
ROLLBACK;

-- ПОСЛЕ ROLLBACK: брони № 105 и её позиций нет, № 31 снова свободен,
-- а бронь № 104 из сценария А не изменилась.
SELECT
    (SELECT count(*) FROM bookings) AS bookings_after,
    (SELECT count(*) FROM bookings WHERE booking_id = 105) AS booking_105_after,
    (SELECT count(*) FROM booking_items WHERE booking_id = 105) AS booking_105_items_after;

SELECT
    c.copy_id,
    f.title,
    CASE
        WHEN EXISTS (
            SELECT 1 FROM booking_items bi
            WHERE bi.copy_id = c.copy_id AND bi.returned_at IS NULL
        ) THEN 'Занят'
        ELSE 'Свободен'
    END AS status_after
FROM copies AS c
JOIN films AS f ON f.film_id = c.film_id
WHERE c.copy_id IN (17, 22, 31)
ORDER BY c.copy_id;

SELECT
    b.booking_id,
    cl.full_name AS client_name,
    count(bi.copy_id) AS items_count
FROM bookings AS b
JOIN clients AS cl ON cl.client_id = b.client_id
LEFT JOIN booking_items AS bi ON bi.booking_id = b.booking_id
WHERE b.booking_id IN (104, 105)
GROUP BY b.booking_id, cl.full_name
ORDER BY b.booking_id;

\set ON_ERROR_STOP on
