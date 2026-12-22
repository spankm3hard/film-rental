-- «Кадр» — прокат фильмов. Три SQL-отчёта (ДЗ 4).
--
-- Запуск из корня проекта:
--   psql -h 127.0.0.1 -U postgres -d film_rental -f sql/reports.sql
--
-- Часовой пояс Москвы фиксирован (+03:00). Бизнес-даты хранятся как date,
-- моменты событий — как timestamptz. Границы периода: начало включается,
-- конец исключается. Для страницы в ДЗ 7 выбран ОТЧЁТ 1.
-- Все имена, телефоны и названия фильмов вымышлены.


-- ============================================================================
-- ОТЧЁТ 1. ИТОГИ ЗА НОЯБРЬ 2026: БРОНИ ПО СОТРУДНИКАМ, HAVING >= 5
-- ============================================================================
-- Вопрос сотрудника: кто оформил за ноябрь не менее пяти броней и сколько?
-- Период: [2026-11-01 00:00:00+03, 2026-12-01 00:00:00+03).
-- Группировка: месяц (DATE_TRUNC) + сотрудник. В фильтре выбран один ноябрь,
-- поэтому month_start у всех строк одинаковый; столбец месяца оставлен явно,
-- как требует отчёт за период.
-- Итог: COUNT(*) — число броней. HAVING оставляет только итоги >= 5.
-- Сортировка: месяц, итог по убыванию, затем имя.
--
-- Контрольные результаты:
--   * ровно 2 строки: 2026-11-01 00:00:00 | М. Орлова | 8;
--                     2026-11-01 00:00:00 | И. Левин  | 6;
--   * бронь № 6 от 01.11.2026 00:00:00+03 входит в период и даёт М. Орловой
--     восьмую бронь (без неё было бы 7);
--   * бронь № 34 от 01.12.2026 00:00:00+03 не входит: у А. Соколовой
--     остаются 4 брони, поэтому она не проходит HAVING >= 5;
--   * у Д. Крылова 3 брони — он также не проходит порог.
-- Для страницы: именно этот результат показан в блоке «Брони за ноябрь 2026».
-- ============================================================================

SELECT
    date_trunc('month', b.booked_at AT TIME ZONE INTERVAL '+03:00') AS month_start,
    e.employee_id,
    e.display_name,
    COUNT(*) AS bookings_count
FROM bookings AS b
JOIN employees AS e ON e.employee_id = b.employee_id
WHERE b.booked_at >= TIMESTAMPTZ '2026-11-01 00:00:00+03'
  AND b.booked_at <  TIMESTAMPTZ '2026-12-01 00:00:00+03'
GROUP BY
    date_trunc('month', b.booked_at AT TIME ZONE INTERVAL '+03:00'),
    e.employee_id,
    e.display_name
HAVING COUNT(*) >= 5
ORDER BY month_start, bookings_count DESC, e.display_name;


-- ============================================================================
-- ОТЧЁТ 2. ПРОСРОЧКИ ВЫШЕ СРЕДНЕЙ НА КОНЕЦ КОНТРОЛЬНОГО ДНЯ 21.12.2026
-- ============================================================================
-- Вопрос сотрудника: какие выдачи на конец 21.12.2026 просрочены сильнее
-- среднего и требуют первоочередного звонка клиенту?
--
-- Контрольная дата: 2026-12-21. Контрольный момент control_end вычисляется
-- арифметикой дат: (DATE '2026-12-21' + INTERVAL '1 day') AT TIME ZONE +03:00,
-- то есть 22.12.2026 00:00:00+03 — правая, не включаемая граница суток.
--
-- В выборку overdue попадает позиция, если одновременно:
--   1) диск уже выдан к концу контрольного дня: issued_at < control_end;
--   2) срок возврата прошёл: due_on < 2026-12-21;
--   3) фактического возврата ещё нет (returned_at IS NULL) ИЛИ он произошёл
--      уже после контрольного момента (returned_at >= control_end).
-- Просрочка на конец дня: days_overdue = control_date - due_on (целых дней).
-- Средняя считается скалярным подзапросом по той же CTE overdue, что и основные
-- строки; затем внешний WHERE оставляет строго выше средней.
--
-- В данных специально есть две позиции, закрытые после контрольной даты:
--   копия № 3 «Последний сеанс», бронь № 41: срок 15.12.2026,
--     возвращена 22.12.2026 10:15;
--   копия № 18 «Северный ветер», бронь № 42: срок 19.12.2026,
--     возвращена 22.12.2026 09:40.
-- На конец 21.12.2026 обе ещё числились просроченными и входят в overdue.
-- Ещё две просроченные позиции открыты:
--   копия № 8, бронь № 101: срок 20.12.2026 — 1 день;
--   копия № 12, бронь № 100: срок 17.12.2026 — 4 дня.
-- Всего в overdue четыре позиции: 6, 2, 4 и 1 день. Средняя = 13 / 4 = 3.25.
-- Выше средней прошли только копия № 3, бронь № 41 (6 дней; уже возвращена
-- 22.12, но на контрольный момент была просрочена) и копия № 12, бронь № 100
-- (4 дня; всё ещё на руках). Позиция № 18 из брони № 42 (2 дня) ниже средней,
-- но участвует в её расчёте. Это и есть контрольная проверка подзапроса.
-- ============================================================================

WITH params AS (
    SELECT
        DATE '2026-12-21' AS control_date,
        (DATE '2026-12-21' + INTERVAL '1 day') AT TIME ZONE INTERVAL '+03:00' AS control_end
),
overdue AS (
    SELECT
        bi.copy_id,
        f.title,
        b.booking_id,
        cl.full_name AS client_name,
        cl.phone AS client_phone,
        e.display_name AS issued_by,
        (bi.issued_at AT TIME ZONE INTERVAL '+03:00')::date AS issued_on,
        bi.due_on,
        (bi.returned_at AT TIME ZONE INTERVAL '+03:00')::date AS returned_on,
        p.control_date - bi.due_on AS days_overdue
    FROM booking_items AS bi
    JOIN bookings AS b ON b.booking_id = bi.booking_id
    JOIN clients AS cl ON cl.client_id = b.client_id
    JOIN employees AS e ON e.employee_id = b.employee_id
    JOIN copies AS co ON co.copy_id = bi.copy_id
    JOIN films AS f ON f.film_id = co.film_id
    CROSS JOIN params AS p
    WHERE bi.issued_at IS NOT NULL
      AND bi.issued_at < p.control_end
      AND bi.due_on < p.control_date
      AND (bi.returned_at IS NULL OR bi.returned_at >= p.control_end)
)
SELECT
    o.copy_id,
    o.title,
    o.booking_id,
    o.client_name,
    o.client_phone,
    o.issued_by,
    o.issued_on,
    o.due_on,
    o.returned_on,
    o.days_overdue,
    (SELECT ROUND(AVG(o2.days_overdue), 2) FROM overdue AS o2) AS average_days_overdue
FROM overdue AS o
WHERE o.days_overdue > (SELECT AVG(o2.days_overdue) FROM overdue AS o2)
ORDER BY o.days_overdue DESC, o.copy_id;


-- ============================================================================
-- ОТЧЁТ 3. ЛЕНТА СОБЫТИЙ: ВЫДАЧИ И ФАКТИЧЕСКИЕ ВОЗВРАТЫ (UNION ALL)
-- ============================================================================
-- Вопрос сотрудника: что происходило с экземплярами в последнее время?
-- Две части UNION ALL выбирают одинаковые шесть столбцов в одинаковом порядке
-- и с совместимыми типами:
--   event_at timestamptz | event_type text | booking_id integer |
--   copy_id integer | title varchar | client_name varchar.
-- Первая часть — момент выдачи issued_at, вторая — момент возврата returned_at.
-- UNION ALL не удаляет совпадения: у каждого события своя строка ленты.
-- Сортировка: новые события первыми. LIMIT 20 оставляет двадцать последних;
-- в контрольном результате присутствуют оба типа событий.
-- ============================================================================

WITH events AS (
    SELECT
        bi.issued_at AS event_at,
        'Выдача'::text AS event_type,
        b.booking_id,
        bi.copy_id,
        f.title,
        cl.full_name AS client_name
    FROM booking_items AS bi
    JOIN bookings AS b ON b.booking_id = bi.booking_id
    JOIN clients AS cl ON cl.client_id = b.client_id
    JOIN copies AS co ON co.copy_id = bi.copy_id
    JOIN films AS f ON f.film_id = co.film_id
    WHERE bi.issued_at IS NOT NULL

    UNION ALL

    SELECT
        bi.returned_at AS event_at,
        'Возврат'::text AS event_type,
        b.booking_id,
        bi.copy_id,
        f.title,
        cl.full_name AS client_name
    FROM booking_items AS bi
    JOIN bookings AS b ON b.booking_id = bi.booking_id
    JOIN clients AS cl ON cl.client_id = b.client_id
    JOIN copies AS co ON co.copy_id = bi.copy_id
    JOIN films AS f ON f.film_id = co.film_id
    WHERE bi.returned_at IS NOT NULL
)
SELECT
    event_at,
    event_type,
    booking_id,
    copy_id,
    title,
    client_name
FROM events
ORDER BY event_at DESC, event_type, booking_id, copy_id
LIMIT 20;
