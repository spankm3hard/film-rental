-- «Кадр» — прокат фильмов. ДЗ 5, сценарий А: все шаги операции успешны.
--
-- Рабочая операция приёмщика: оформить новую бронь для Анны Беловой
-- на два свободных экземпляра — № 17 «Северный ветер» и № 22 «Город на воде».
-- Один INSERT создаёт шапку брони, два INSERT — связанные позиции.
--
-- Запуск из корня проекта (база должна быть только что заполнена seed.sql):
--   psql -h 127.0.0.1 -U postgres -d film_rental -X -f sql/05_booking_commit.sql
--
-- Ожидаемый номер новой брони — 104 (после seed.sql последовательность
-- указывает на 104). Сценарий Б использует другую свободную пару: № 31
-- и несуществующий № 999999, поэтому результат сценария А ему не мешает.

-- ДО: № 17, № 22 и № 31 свободны; брони № 104 ещё нет.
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

-- ОПЕРАЦИЯ: шаг 1 — шапка брони. Клиента и сотрудника находим по имени,
-- а не запоминаем числовые идентификаторы вручную.
BEGIN;

INSERT INTO bookings (client_id, employee_id, booked_at)
VALUES (
    (SELECT client_id FROM clients WHERE full_name = 'Анна Белова'),
    (SELECT employee_id FROM employees WHERE display_name = 'М. Орлова'),
    TIMESTAMPTZ '2026-12-21 10:00:00+03'
)
RETURNING booking_id, client_id, employee_id, booked_at;

-- Шаг 2 — первая позиция. Цена фиксируется в позиции на момент брони.
INSERT INTO booking_items (booking_id, copy_id, daily_price)
SELECT
    currval(pg_get_serial_sequence('bookings', 'booking_id')),
    c.copy_id,
    c.rental_price
FROM copies AS c
WHERE c.copy_id = 17;

-- Шаг 3 — вторая позиция той же новой брони.
INSERT INTO booking_items (booking_id, copy_id, daily_price)
SELECT
    currval(pg_get_serial_sequence('bookings', 'booking_id')),
    c.copy_id,
    c.rental_price
FROM copies AS c
WHERE c.copy_id = 22;

-- ДО COMMIT: в этом же подключении уже видны шапка и обе позиции.
SELECT
    b.booking_id,
    cl.full_name AS client_name,
    e.display_name AS employee_name,
    b.booked_at,
    bi.copy_id,
    f.title,
    bi.daily_price,
    bi.issued_at,
    bi.returned_at
FROM bookings AS b
JOIN clients AS cl ON cl.client_id = b.client_id
JOIN employees AS e ON e.employee_id = b.employee_id
JOIN booking_items AS bi ON bi.booking_id = b.booking_id
JOIN copies AS c ON c.copy_id = bi.copy_id
JOIN films AS f ON f.film_id = c.film_id
WHERE b.booking_id = currval(pg_get_serial_sequence('bookings', 'booking_id'))
ORDER BY bi.copy_id;

COMMIT;

-- ПОСЛЕ COMMIT: бронь № 104 и две её позиции сохранились; № 17 и № 22 заняты.
SELECT
    b.booking_id,
    cl.full_name AS client_name,
    e.display_name AS employee_name,
    b.booked_at,
    bi.copy_id,
    f.title,
    CASE
        WHEN bi.returned_at IS NOT NULL THEN 'Возвращён'
        WHEN bi.issued_at IS NOT NULL THEN 'На руках'
        ELSE 'В брони'
    END AS item_status
FROM bookings AS b
JOIN clients AS cl ON cl.client_id = b.client_id
JOIN employees AS e ON e.employee_id = b.employee_id
JOIN booking_items AS bi ON bi.booking_id = b.booking_id
JOIN copies AS c ON c.copy_id = bi.copy_id
JOIN films AS f ON f.film_id = c.film_id
WHERE b.booking_id = 104
ORDER BY bi.copy_id;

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
    (SELECT count(*) FROM bookings) AS bookings_after,
    (SELECT count(*) FROM booking_items WHERE booking_id = 104) AS booking_104_items;
