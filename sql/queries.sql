-- «Кадр» — прокат фильмов. Три SELECT-запроса для сотрудника (ДЗ 3).
--
-- Запуск из корня проекта:
--   psql -h 127.0.0.1 -U postgres -d film_rental -f sql/queries.sql
--
-- Контрольная дата для незавершённых прокатов: 21.12.2026.
-- Все временные метки бизнес-событий в seed.sql записаны с поясом +03 (Москва).


-- ============================================================================
-- ЗАПРОС 1. СПИСОК ЭКЗЕМПЛЯРОВ ДЛЯ КАТАЛОГА
-- ============================================================================
-- Что показывает: первые 10 инвентарных экземпляров по возрастанию номера.
-- Сотрудник видит название, режиссёра, год, жанр, длительность, возрастную
-- маркировку и статус: «Свободен», «В брони» или «На руках».
-- Источники: copies JOIN films; статус вычисляется по связанным booking_items.
-- Сортировка: copy_id уникален, поэтому порядок однозначен; LIMIT 10 ограничивает
-- выдачу. Полный каталог на странице содержит все 28 экземпляров (24 из seed.sql
-- и 4, загруженных из CSV в ДЗ 6) и выводится в том же порядке по copy_id.
-- Ожидаемый результат: 10 строк, copy_id от 1 до 10. Экземпляр № 8 — «На руках»,
-- остальные девять в этом срезе — «Свободен».
-- Для страницы: этот запрос задаёт состав и порядок карточек каталога.
-- ============================================================================

SELECT
    c.copy_id,
    f.title,
    f.director,
    f.release_year,
    f.genre,
    f.duration_min,
    f.age_rating,
    CASE
        WHEN EXISTS (
            SELECT 1
            FROM booking_items bi
            WHERE bi.copy_id = c.copy_id
              AND bi.returned_at IS NULL
              AND bi.issued_at IS NOT NULL
        ) THEN 'На руках'
        WHEN EXISTS (
            SELECT 1
            FROM booking_items bi
            WHERE bi.copy_id = c.copy_id
              AND bi.returned_at IS NULL
              AND bi.issued_at IS NULL
        ) THEN 'В брони'
        ELSE 'Свободен'
    END AS availability
FROM copies AS c
JOIN films AS f ON f.film_id = c.film_id
ORDER BY c.copy_id
LIMIT 10;


-- ============================================================================
-- ЗАПРОС 2. ПОИСК ПО ФРАГМЕНТУ НАЗВАНИЯ С ФИЛЬТРОМ ДОСТУПНОСТИ
-- ============================================================================
-- Что показывает: экземпляры фильмов, в названии которых встречается заданный
-- фрагмент (ILIKE, регистр не важен), и отдельно — только доступные для брони.
-- Перед ILIKE обе строки переводятся в нижний регистр функцией translate():
-- так поиск по кириллице одинаково работает и в UTF-8, и в C-локали СУБД.
-- Входные наборы (CTE search_inputs):
--   А) search_term = 'ветер', only_available = true;
--   Б) search_term = 'ноч',   only_available = true.
-- Дополнительное условие: NOT EXISTS открытой позиции (returned_at IS NULL),
-- то есть экземпляр не находится ни «В брони», ни «На руках».
-- Ожидаемый результат:
--   А) 2 строки: № 17 «Северный ветер», № 18 «Северный ветер» — оба «Свободен»;
--   Б) 2 строки:  № 9 «До полуночи» и № 21 «Ночной рейс» — оба «Свободен».
-- Сравнение: другой фрагмент даёт другой набор названий; в наборе А оба
-- экземпляра одного фильма, в наборе Б — по одному экземпляру двух фильмов.
-- Если для набора Б снять фильтр доступности (only_available = false),
-- появится третья строка — № 48 «Ночной рейс», статус «На руках».
-- Оба набора возвращаются одним SELECT: так их удобно сравнить в одном результате.
-- ============================================================================

WITH search_inputs (case_label, search_term, only_available) AS (
    VALUES
        ('А', 'ветер', true),
        ('Б', 'ноч',   true)
)
SELECT
    s.case_label,
    s.search_term,
    s.only_available,
    c.copy_id,
    f.title,
    f.release_year,
    f.genre,
    CASE
        WHEN EXISTS (
            SELECT 1
            FROM booking_items bi
            WHERE bi.copy_id = c.copy_id
              AND bi.returned_at IS NULL
        ) THEN 'Занят'
        ELSE 'Свободен'
    END AS availability
FROM search_inputs AS s
JOIN films AS f
  ON translate(f.title, 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ', 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя')
     ILIKE '%' || translate(s.search_term, 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ', 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя') || '%'
JOIN copies AS c ON c.film_id = f.film_id
WHERE NOT s.only_available
   OR NOT EXISTS (
       SELECT 1
       FROM booking_items bi
       WHERE bi.copy_id = c.copy_id
         AND bi.returned_at IS NULL
   )
ORDER BY s.case_label, f.title, c.copy_id;


-- ============================================================================
-- ЗАПРОС 3. КАРТОЧКА БРОНИ № 101: СОСТОЯНИЕ И ДЛИТЕЛЬНОСТЬ ПРОКАТА
-- ============================================================================
-- Что показывает: клиент, сотрудник и каждая позиция конкретной брони.
-- Входное значение: booking_id = 101 (Вера Крылова, 18.12.2026).
-- В карточке намеренно соседствуют два случая:
--   № 5  — возвращён 19.12.2026: returned_at заполнен, статус «Возвращён»;
--   № 8  — ещё на руках: returned_at IS NULL, статус «На руках».
-- Вычисляемые столбцы:
--   period_end_on  — дата окончания наблюдения: дата возврата, а для открытой
--                    позиции контрольная дата 21.12.2026 (COALESCE);
--   rental_days    — целых дней с даты выдачи до period_end_on; для позиции,
--                    которую ещё не выдавали, NULL;
--   returned_label — дата возврата или текст «Ещё не возвращён» (COALESCE).
-- Ожидаемый результат: 2 строки. № 5: «Возвращён», 1 день.
-- № 8: «На руках», 3 дня; returned_label = «Ещё не возвращён».
-- Так проверка покрывает и заполненное returned_at, и NULL.
-- ============================================================================

SELECT
    b.booking_id,
    cl.full_name AS client_name,
    e.display_name AS employee_name,
    bi.copy_id,
    f.title,
    CASE
        WHEN bi.returned_at IS NOT NULL THEN 'Возвращён'
        WHEN bi.returned_at IS NULL AND bi.issued_at IS NOT NULL THEN 'На руках'
        WHEN bi.returned_at IS NULL AND bi.issued_at IS NULL THEN 'В брони'
    END AS item_status,
    (bi.issued_at AT TIME ZONE INTERVAL '+03:00')::date AS issued_on,
    bi.due_on,
    COALESCE(
        (bi.returned_at AT TIME ZONE INTERVAL '+03:00')::date,
        DATE '2026-12-21'
    ) AS period_end_on,
    CASE
        WHEN bi.issued_at IS NULL THEN NULL
        ELSE COALESCE(
                 (bi.returned_at AT TIME ZONE INTERVAL '+03:00')::date,
                 DATE '2026-12-21'
             )
             - (bi.issued_at AT TIME ZONE INTERVAL '+03:00')::date
    END AS rental_days,
    COALESCE(
        to_char(bi.returned_at AT TIME ZONE INTERVAL '+03:00', 'DD.MM.YYYY HH24:MI'),
        'Ещё не возвращён'
    ) AS returned_label
FROM bookings AS b
JOIN clients AS cl ON cl.client_id = b.client_id
JOIN employees AS e ON e.employee_id = b.employee_id
JOIN booking_items AS bi ON bi.booking_id = b.booking_id
JOIN copies AS co ON co.copy_id = bi.copy_id
JOIN films AS f ON f.film_id = co.film_id
WHERE b.booking_id = 101
ORDER BY bi.copy_id;
