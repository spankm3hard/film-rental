"""Генератор согласованных тестовых данных для PostgreSQL и интерфейса «Кадр».

Запуск из корня проекта:
    python tools/generate_data.py

Скрипт создаёт sql/seed.sql и js/data.js. Данные вымышленные.
В js/data.js дополнительно входят четыре экземпляра, которые загружаются
из CSV на этапе ДЗ 6. Поэтому итоговый интерфейс показывает 28 экземпляров,
а seed.sql (состояние после ДЗ 2) — 24.
"""

from __future__ import annotations

import json
import random
from datetime import date, datetime, timedelta, timezone
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
MSK = timezone(timedelta(hours=3))


EMPLOYEES = [
    ("М. Орлова", "Мария Орлова", "приёмщик", "2023-03-13", True),
    ("И. Левин", "Илья Левин", "приёмщик", "2022-09-05", True),
    ("А. Соколова", "Алёна Соколова", "приёмщик", "2024-02-19", True),
    ("Д. Крылов", "Денис Крылов", "приёмщик", "2023-06-01", True),
    ("Е. Романова", "Елена Романова", "приёмщик", "2021-11-08", True),
    ("Н. Гущин", "Никита Гущин", "приёмщик", "2025-01-20", True),
    ("О. Мельникова", "Ольга Мельникова", "приёмщик", "2024-04-15", True),
    ("П. Зайцев", "Павел Зайцев", "приёмщик", "2023-10-02", True),
    ("С. Волкова", "Светлана Волкова", "приёмщик", "2022-05-30", True),
    ("Т. Громов", "Тимур Громов", "приёмщик", "2024-08-12", True),
    ("В. Лебедева", "Виктория Лебедева", "приёмщик", "2025-03-03", True),
    ("Г. Соловьёв", "Григорий Соловьёв", "приёмщик", "2023-01-23", True),
    ("К. Тихонова", "Кира Тихонова", "приёмщик", "2024-06-10", True),
    ("Р. Ковалёв", "Роман Ковалёв", "приёмщик", "2022-12-12", True),
    ("Л. Никитина", "Лидия Никитина", "приёмщик", "2025-05-26", True),
    ("Ф. Морозов", "Фёдор Морозов", "приёмщик", "2023-08-14", False),
    ("Н. Чернова", "Нина Чернова", "администратор", "2021-02-01", True),
    ("А. Ветров", "Антон Ветров", "администратор", "2022-03-14", True),
    ("Е. Смирнов", "Евгений Смирнов", "управляющий", "2019-09-02", True),
    ("И. Круглова", "Ирина Круглова", "управляющий", "2020-01-13", True),
]


CLIENTS = [
    ("Анна Белова", "+7 (916) 555-01-04", "anna.belova@example.com", "2025-02-14"),
    ("Борис Аверин", "+7 (916) 555-02-18", "boris.averin@example.com", "2024-11-03"),
    ("Вера Крылова", "+7 (916) 555-03-27", "vera.krylova@example.com", "2025-05-22"),
    ("Глеб Сомов", "+7 (916) 555-04-31", "gleb.somov@example.com", "2024-08-09"),
    ("Дарья Лебедева", "+7 (916) 555-05-46", None, "2025-09-30"),
    ("Егор Волков", "+7 (916) 555-06-52", "egor.volkov@example.com", "2026-01-12"),
    ("Жанна Полякова", "+7 (916) 555-07-63", "zhanna.polyakova@example.com", "2025-03-08"),
    ("Зоя Мельник", "+7 (916) 555-08-74", None, "2024-12-19"),
    ("Иван Романов", "+7 (916) 555-09-85", "ivan.romanov@example.com", "2025-07-04"),
    ("Кира Соколова", "+7 (916) 555-10-17", "kira.sokolova@example.com", "2026-02-23"),
    ("Лев Барсуков", "+7 (916) 555-11-28", "lev.barsukov@example.com", "2024-06-15"),
    ("Мария Захарова", "+7 (916) 555-12-39", None, "2025-10-01"),
    ("Никита Орлов", "+7 (916) 555-13-40", "nikita.orlov@example.com", "2024-04-26"),
    ("Ольга Кузнецова", "+7 (916) 555-14-51", "olga.kuznetsova@example.com", "2025-01-17"),
    ("Павел Ершов", "+7 (916) 555-15-62", "pavel.ershov@example.com", "2025-06-11"),
    ("Рита Смирнова", "+7 (916) 555-16-73", "rita.smirnova@example.com", "2026-03-05"),
    ("Сергей Гусев", "+7 (916) 555-17-84", None, "2024-09-21"),
    ("Татьяна Климова", "+7 (916) 555-18-95", "tatyana.klimova@example.com", "2025-04-13"),
    ("Ульяна Веденеева", "+7 (916) 555-19-06", "ulyana.vedeneva@example.com", "2025-12-02"),
    ("Фёдор Максимов", "+7 (916) 555-20-16", "fyodor.maksimov@example.com", "2024-07-07"),
    ("Элина Асланова", "+7 (916) 555-21-27", None, "2025-08-18"),
    ("Юрий Горин", "+7 (916) 555-22-38", "yuri.gorin@example.com", "2024-10-29"),
    ("Яна Фомина", "+7 (916) 555-23-49", "yana.fomina@example.com", "2026-04-10"),
    ("Артём Тихий", "+7 (916) 555-24-50", "artem.tikhiy@example.com", "2025-11-24"),
]


FILMS = [
    ("Северный ветер", "Марина Ветрова", 2021, "драма", 112, "12+"),
    ("Город на воде", "Павел Озёрный", 2019, "детектив", 104, "16+"),
    ("Тихая бухта", "Ольга Приморская", 2023, "драма", 98, "12+"),
    ("Ночной рейс", "Артём Ковач", 2020, "триллер", 116, "18+"),
    ("Соль и небо", "Лидия Крылова", 2018, "приключения", 109, "12+"),
    ("Последний сеанс", "Роман Гай", 2022, "драма", 101, "16+"),
    ("Письма из Орлино", "Елена Тихая", 2017, "драма", 94, "12+"),
    ("Время стекла", "Кирилл Вересов", 2024, "фантастика", 121, "16+"),
    ("Медвежья тропа", "Илья Снегин", 2020, "приключения", 96, "6+"),
    ("Комната с видом на сад", "Нина Светлова", 2021, "комедия", 103, "12+"),
    ("До полуночи", "Алексей Ржевский", 2022, "триллер", 108, "18+"),
    ("Смотритель маяка", "Фёдор Макаров", 2016, "драма", 115, "12+"),
    ("Второй дубль", "Пётр Ян", 2023, "комедия", 99, "16+"),
    ("Рисунки на асфальте", "Юлия Летняя", 2019, "драма", 92, "12+"),
    ("Звёздный почтальон", "Андрей Орбит", 2024, "фантастика", 124, "12+"),
    ("Тёплый воскресный день", "Мария Ласкова", 2015, "комедия", 88, "6+"),
    ("Дело о красном шарфе", "Софья Тайная", 2020, "детектив", 106, "16+"),
    ("Бумажные корабли", "Глеб Тихий", 2021, "анимация", 84, "6+"),
    ("Эхо в горах", "Тимур Каменский", 2022, "триллер", 112, "16+"),
    ("Полдень на станции", "Вера Дальняя", 2018, "драма", 100, "12+"),
]


# (copy_id, film_id, media_type, rental_price, condition, received_on)
# Номера 31 и 48 сохранены как инвентарные этикетки; пропуски — списанные носители.
BASE_COPIES = [
    (17, 1, "Blu-ray", 240, "отличное", "2024-08-19"),
    (18, 1, "DVD", 200, "хорошее", "2024-08-19"),
    (22, 2, "Blu-ray", 250, "хорошее", "2024-10-03"),
    (31, 3, "Blu-ray", 260, "отличное", "2025-02-11"),
    (21, 4, "DVD", 230, "хорошее", "2024-11-07"),
    (48, 4, "Blu-ray", 270, "отличное", "2025-01-22"),
    (1, 5, "DVD", 200, "хорошее", "2024-05-16"),
    (2, 5, "DVD", 190, "удовлетворительное", "2024-05-16"),
    (3, 6, "DVD", 210, "хорошее", "2024-09-12"),
    (4, 6, "Blu-ray", 240, "отличное", "2024-09-12"),
    (5, 7, "DVD", 190, "хорошее", "2024-04-08"),
    (6, 8, "Blu-ray", 260, "отличное", "2025-03-18"),
    (7, 9, "DVD", 180, "хорошее", "2024-06-21"),
    (8, 10, "DVD", 190, "хорошее", "2024-12-04"),
    (9, 11, "Blu-ray", 250, "отличное", "2025-04-09"),
    (10, 12, "DVD", 200, "хорошее", "2024-07-17"),
    (11, 13, "DVD", 200, "хорошее", "2025-05-14"),
    (12, 14, "DVD", 180, "хорошее", "2024-10-25"),
    (13, 15, "DVD", 230, "хорошее", "2025-01-30"),
    (14, 16, "DVD", 170, "удовлетворительное", "2024-03-11"),
    (15, 17, "DVD", 220, "хорошее", "2024-11-19"),
    (16, 18, "DVD", 160, "хорошее", "2024-08-27"),
    (19, 19, "DVD", 220, "хорошее", "2024-12-16"),
    (20, 20, "DVD", 190, "хорошее", "2024-09-23"),
]


# Эти четыре записи загружаются из data/import/copies_new.csv в ДЗ 6.
IMPORTED_COPIES = [
    (49, 8, "Blu-ray", 280, "отличное", "2026-12-10"),
    (50, 15, "Blu-ray", 290, "хорошее", "2026-12-10"),
    (51, 3, "DVD", 230, "хорошее", "2026-12-10"),
    (52, 18, "DVD", 160, "отличное", "2026-12-10"),
]


def dt(text: str) -> datetime:
    return datetime.strptime(text, "%Y-%m-%d %H:%M").replace(tzinfo=MSK)


def build_history() -> tuple[list[dict], list[dict]]:
    """Собирает 42 завершённые брони (октябрь — середина декабря)."""
    rng = random.Random(20261121)
    bookings: list[dict] = []
    items: list[dict] = []
    used_copy_ids = {6, 9}  # эти экземпляры ещё ни разу не бронировали
    pool = [c[0] for c in BASE_COPIES if c[0] not in used_copy_ids]
    price_by_copy = {c[0]: c[3] for c in BASE_COPIES}
    usage = {copy_id: 0 for copy_id in pool}
    # До какого момента экземпляр занят прошлой бронью. Свободен он только
    # тогда, когда предыдущий прокат уже завершён к моменту новой брони.
    available_after = {copy_id: dt("2000-01-01 00:00") for copy_id in pool}
    # Активные брони уже занимают перечисленные экземпляры с момента booked_at.
    active_block_start = {
        12: dt("2026-12-14 17:05"),
        5: dt("2026-12-18 11:20"),
        8: dt("2026-12-18 11:20"),
        19: dt("2026-12-19 15:40"),
        20: dt("2026-12-19 15:40"),
        48: dt("2026-12-20 10:15"),
    }

    def add_booking(booking_id: int, client_id: int, employee_id: int, booked_at: datetime) -> None:
        bookings.append(
            {
                "booking_id": booking_id,
                "client_id": client_id,
                "employee_id": employee_id,
                "booked_at": booked_at,
            }
        )
        count = 1 + ((booking_id * 7 + booking_id // 3) % 3)
        chosen: list[int] = []
        for j in range(count):
            issued_at = booked_at + timedelta(minutes=15 + j * 4)
            if booking_id == 41 and j == 0:
                # Контрольный случай отчёта о сроках: возврат уже после 21.12.
                due_on = date(2026, 12, 15)
                returned_at = dt("2026-12-22 10:15")
            elif booking_id == 42 and j == 0:
                due_on = date(2026, 12, 19)
                returned_at = dt("2026-12-22 09:40")
            else:
                due_on = issued_at.date() + timedelta(days=4 + (booking_id % 4))
                returned_at = issued_at + timedelta(days=1 + ((booking_id + j) % 5), hours=3 + j)
                # Завершённые прокаты не могут оказаться в будущем относительно контрольной даты.
                returned_at = min(returned_at, dt("2026-12-20 18:00"))

            # Экземпляр можно выбрать, только если он не занят другой бронью
            # в момент оформления и успеет вернуться до начала активной брони.
            candidates = []
            for copy_id in pool:
                if copy_id in chosen or available_after[copy_id] > booked_at:
                    continue
                block_start = active_block_start.get(copy_id)
                if block_start is not None and returned_at > block_start:
                    continue
                candidates.append(copy_id)
            if not candidates:
                raise RuntimeError(f"Нет свободного экземпляра для брони {booking_id}, позиция {j + 1}")
            # Сначала берём реже используемые диски, затем — детерминированный
            # критерий, чтобы разные брони не выбирали один и тот же набор.
            candidates.sort(
                key=lambda cid: (
                    usage[cid],
                    (cid * 37 + booking_id * 13 + j * 11) % 101,
                    cid,
                )
            )
            copy_id = candidates[0]
            chosen.append(copy_id)
            usage[copy_id] += 1
            available_after[copy_id] = returned_at
            items.append(
                {
                    "booking_id": booking_id,
                    "copy_id": copy_id,
                    "daily_price": price_by_copy[copy_id],
                    "issued_at": issued_at,
                    "due_on": due_on,
                    "returned_at": returned_at,
                }
            )

    # 1–5: октябрьские завершённые брони.
    october = [
        (1, 6, 5, "2026-10-06 12:10"),
        (2, 8, 7, "2026-10-13 15:35"),
        (3, 11, 10, "2026-10-18 10:05"),
        (4, 14, 12, "2026-10-24 18:40"),
        (5, 16, 15, "2026-10-28 09:25"),
    ]
    for booking_id, client_id, employee_id, when in october:
        add_booking(booking_id, client_id, employee_id, dt(when))

    # 6–33: ноябрь. Ровно 28 броней; первая — на самой границе месяца.
    add_booking(6, 21, 1, dt("2026-11-01 00:00"))
    november_rest = (
        [1] * 7
        + [2] * 6
        + [3] * 4
        + [4] * 3
        + [5] * 2
        + [6, 7, 8, 9, 10]
    )
    assert len(november_rest) == 27
    rng.shuffle(november_rest)
    # Для наглядного отчёта: только М. Орлова (8) и И. Левин (6) набирают пять броней.
    for i, employee_id in enumerate(november_rest):
        booked_at = dt("2026-11-01 09:15") + timedelta(hours=23 * i, minutes=(i * 7) % 19)
        client_id = 1 + ((employee_id * 5 + i * 3 + 2) % 24)
        add_booking(7 + i, client_id, employee_id, booked_at)

    # 34: ровно начало декабря — не должно попасть в ноябрьский отчёт.
    add_booking(34, 18, 3, dt("2026-12-01 00:00"))
    december_returned = [
        (35, 24, 1, "2026-12-02 11:30"),
        (36, 23, 2, "2026-12-04 16:45"),
        (37, 22, 3, "2026-12-06 10:10"),
        (38, 19, 4, "2026-12-08 13:25"),
        (39, 17, 5, "2026-12-09 17:50"),
        (40, 15, 1, "2026-12-11 12:05"),
        (41, 12, 3, "2026-12-13 14:40"),
        (42, 10, 2, "2026-12-15 09:55"),
    ]
    for booking_id, client_id, employee_id, when in december_returned:
        add_booking(booking_id, client_id, employee_id, dt(when))

    return bookings, items


def build_active() -> tuple[list[dict], list[dict]]:
    """Четыре открытые брони на контрольную дату 21.12.2026."""
    bookings = [
        {"booking_id": 100, "client_id": 13, "employee_id": 2, "booked_at": dt("2026-12-14 17:05")},
        {"booking_id": 101, "client_id": 3, "employee_id": 3, "booked_at": dt("2026-12-18 11:20")},
        {"booking_id": 102, "client_id": 4, "employee_id": 4, "booked_at": dt("2026-12-19 15:40")},
        {"booking_id": 103, "client_id": 5, "employee_id": 1, "booked_at": dt("2026-12-20 10:15")},
    ]
    items = [
        # № 12: на руках, срок возврата уже прошёл (на 21.12 просрочка 4 дня).
        {
            "booking_id": 100,
            "copy_id": 12,
            "daily_price": 180,
            "issued_at": dt("2026-12-14 17:20"),
            "due_on": date(2026, 12, 17),
            "returned_at": None,
        },
        # № 101: один диск уже вернули, второй всё ещё на руках и просрочен.
        {
            "booking_id": 101,
            "copy_id": 5,
            "daily_price": 190,
            "issued_at": dt("2026-12-18 11:50"),
            "due_on": date(2026, 12, 21),
            "returned_at": dt("2026-12-19 16:40"),
        },
        {
            "booking_id": 101,
            "copy_id": 8,
            "daily_price": 190,
            "issued_at": dt("2026-12-18 11:50"),
            "due_on": date(2026, 12, 20),
            "returned_at": None,
        },
        # № 102: диски забронированы, но клиент их ещё не получил.
        {
            "booking_id": 102,
            "copy_id": 19,
            "daily_price": 220,
            "issued_at": None,
            "due_on": None,
            "returned_at": None,
        },
        {
            "booking_id": 102,
            "copy_id": 20,
            "daily_price": 190,
            "issued_at": None,
            "due_on": None,
            "returned_at": None,
        },
        # № 103: № 48 на руках, срок возврата ещё не наступил.
        {
            "booking_id": 103,
            "copy_id": 48,
            "daily_price": 270,
            "issued_at": dt("2026-12-20 10:25"),
            "due_on": date(2026, 12, 23),
            "returned_at": None,
        },
    ]
    return bookings, items


history_bookings, history_items = build_history()
active_bookings, active_items = build_active()

BOOKINGS = sorted(history_bookings + active_bookings, key=lambda b: b["booking_id"])
BOOKING_ITEMS = history_items + active_items

assert len(EMPLOYEES) == 20
assert len(CLIENTS) == 24
assert len(FILMS) == 20
assert len(BASE_COPIES) == 24
assert len(BOOKINGS) == 46
assert len(BOOKING_ITEMS) >= 20
assert len({b["booking_id"] for b in BOOKINGS}) == len(BOOKINGS)
assert len({(i["booking_id"], i["copy_id"]) for i in BOOKING_ITEMS}) == len(BOOKING_ITEMS)

# Проверяем бизнес-правила, которые затем проверит и база.
open_copies: set[int] = set()
for item in BOOKING_ITEMS:
    if item["returned_at"] is None:
        assert item["copy_id"] not in open_copies, item["copy_id"]
        open_copies.add(item["copy_id"])
    if item["issued_at"] is not None:
        assert item["due_on"] is not None
        assert item["due_on"] >= item["issued_at"].date()
    else:
        assert item["due_on"] is None
    if item["returned_at"] is not None:
        assert item["returned_at"] >= item["issued_at"]

# История каждого экземпляра не должна содержать пересекающихся броней:
# новая бронь начинается только после возврата по предыдущей.
booked_at_by_id = {booking["booking_id"]: booking["booked_at"] for booking in BOOKINGS}
occupancy: dict[int, list[tuple[datetime, datetime, int]]] = {}
for item in BOOKING_ITEMS:
    start = booked_at_by_id[item["booking_id"]]
    end = item["returned_at"] or dt("2099-12-31 23:59")
    occupancy.setdefault(item["copy_id"], []).append((start, end, item["booking_id"]))
for copy_id, intervals in occupancy.items():
    intervals.sort(key=lambda row: row[0])
    for previous, current in zip(intervals, intervals[1:]):
        assert previous[1] <= current[0], (
            f"Пересечение броней экземпляра № {copy_id}: "
            f"бронь {previous[2]} занята до {previous[1]}, "
            f"а бронь {current[2]} начинается {current[0]}"
        )


def q(value) -> str:
    if value is None:
        return "NULL"
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, (int, float)):
        return str(value)
    return "'" + str(value).replace("'", "''") + "'"


def q_ts(value: datetime | None) -> str:
    if value is None:
        return "NULL"
    return "TIMESTAMPTZ '" + value.strftime("%Y-%m-%d %H:%M:%S+03") + "'"


def q_date(value: date | None) -> str:
    if value is None:
        return "NULL"
    return "DATE '" + value.isoformat() + "'"


def make_seed_sql() -> str:
    lines: list[str] = []
    a = lines.append
    a("-- «Кадр» — прокат фильмов. Тестовые данные (ДЗ 2).")
    a("-- Все имена, телефоны, адреса и названия фильмов вымышлены.")
    a("-- Запуск: psql -h 127.0.0.1 -U postgres -d film_rental -f sql/seed.sql")
    a("-- Скрипт идемпотентен: очищает таблицы проекта и заполняет их заново.")
    a("")
    a("BEGIN;")
    a("")
    a("TRUNCATE TABLE booking_items, bookings, copies, films, clients, employees RESTART IDENTITY CASCADE;")
    a("")
    a("INSERT INTO employees (display_name, full_name, position, phone, hired_on, is_active) VALUES")
    vals = []
    for i, (display, full, position, hired, active) in enumerate(EMPLOYEES, 1):
        phone = f"+7 (495) 120-01-{i:02d}"
        vals.append(f"  ({q(display)}, {q(full)}, {q(position)}, {q(phone)}, DATE {q(hired)}, {q(active)})")
    a(",\n".join(vals) + ";")
    a("")
    a("INSERT INTO clients (full_name, phone, email, registered_on) VALUES")
    vals = [
        f"  ({q(name)}, {q(phone)}, {q(email)}, DATE {q(reg)})"
        for name, phone, email, reg in CLIENTS
    ]
    a(",\n".join(vals) + ";")
    a("")
    a("INSERT INTO films (title, director, release_year, genre, duration_min, age_rating) VALUES")
    vals = [
        f"  ({q(title)}, {q(director)}, {year}, {q(genre)}, {duration}, {q(age)})"
        for title, director, year, genre, duration, age in FILMS
    ]
    a(",\n".join(vals) + ";")
    a("")
    a("INSERT INTO copies (copy_id, film_id, media_type, rental_price, condition, received_on) VALUES")
    vals = [
        f"  ({copy_id}, {film_id}, {q(media)}, {price:.2f}, {q(condition)}, DATE {q(received)})"
        for copy_id, film_id, media, price, condition, received in BASE_COPIES
    ]
    a(",\n".join(vals) + ";")
    a("")
    a("-- Явные номера броней нужны для воспроизводимых проверок.")
    a("-- Последовательность после загрузки укажет на следующую свободную бронь № 104.")
    a("INSERT INTO bookings (booking_id, client_id, employee_id, booked_at) VALUES")
    vals = [
        f"  ({b['booking_id']}, {b['client_id']}, {b['employee_id']}, {q_ts(b['booked_at'])})"
        for b in BOOKINGS
    ]
    a(",\n".join(vals) + ";")
    a("")
    a("SELECT setval(pg_get_serial_sequence('bookings', 'booking_id'), (SELECT MAX(booking_id) FROM bookings), true);")
    a("")
    a("INSERT INTO booking_items (booking_id, copy_id, daily_price, issued_at, due_on, returned_at) VALUES")
    vals = []
    for item in sorted(BOOKING_ITEMS, key=lambda i: (i["booking_id"], i["copy_id"])):
        vals.append(
            "  ("
            + ", ".join(
                [
                    str(item["booking_id"]),
                    str(item["copy_id"]),
                    f"{item['daily_price']:.2f}",
                    q_ts(item["issued_at"]),
                    q_date(item["due_on"]),
                    q_ts(item["returned_at"]),
                ]
            )
            + ")"
        )
    a(",\n".join(vals) + ";")
    a("")
    a("COMMIT;")
    a("")
    return "\n".join(lines)


def iso_or_none(value: datetime | date | None) -> str | None:
    if value is None:
        return None
    if isinstance(value, datetime):
        return value.isoformat()
    if isinstance(value, date):
        return value.isoformat()
    raise TypeError(type(value))


def make_data_js() -> str:
    data = {
        "employees": [
            {
                "employeeId": i,
                "displayName": display,
                "fullName": full,
                "position": position,
                "phone": f"+7 (495) 120-01-{i:02d}",
                "hiredOn": hired,
                "isActive": active,
            }
            for i, (display, full, position, hired, active) in enumerate(EMPLOYEES, 1)
        ],
        "clients": [
            {
                "clientId": i,
                "fullName": name,
                "phone": phone,
                "email": email,
                "registeredOn": reg,
            }
            for i, (name, phone, email, reg) in enumerate(CLIENTS, 1)
        ],
        "films": [
            {
                "filmId": i,
                "title": title,
                "director": director,
                "releaseYear": year,
                "genre": genre,
                "durationMin": duration,
                "ageRating": age,
            }
            for i, (title, director, year, genre, duration, age) in enumerate(FILMS, 1)
        ],
        "copies": [
            {
                "copyId": copy_id,
                "filmId": film_id,
                "mediaType": media,
                "rentalPrice": price,
                "condition": condition,
                "receivedOn": received,
            }
            for copy_id, film_id, media, price, condition, received in BASE_COPIES + IMPORTED_COPIES
        ],
        "bookings": [
            {
                "bookingId": b["booking_id"],
                "clientId": b["client_id"],
                "employeeId": b["employee_id"],
                "bookedAt": iso_or_none(b["booked_at"]),
            }
            for b in BOOKINGS
        ],
        "bookingItems": [
            {
                "bookingId": item["booking_id"],
                "copyId": item["copy_id"],
                "dailyPrice": item["daily_price"],
                "issuedAt": iso_or_none(item["issued_at"]),
                "dueOn": iso_or_none(item["due_on"]),
                "returnedAt": iso_or_none(item["returned_at"]),
            }
            for item in sorted(BOOKING_ITEMS, key=lambda i: (i["booking_id"], i["copy_id"]))
        ],
    }
    body = json.dumps(data, ensure_ascii=False, indent=2)
    return (
        "/* Сгенерировано tools/generate_data.py. Не редактируйте вручную.\n"
        "   Идентификаторы и связи совпадают с sql/seed.sql; четыре новых экземпляра\n"
        "   (№ 49–52) добавлены из CSV этапа ДЗ 6. */\n"
        "(function (root) {\n"
        "  'use strict';\n"
        "  const INITIAL_DATA = "
        + body.replace("\n", "\n  ")
        + ";\n"
        "  if (typeof module !== 'undefined' && module.exports) {\n"
        "    module.exports = INITIAL_DATA;\n"
        "  } else {\n"
        "    root.RENTAL_DATA = INITIAL_DATA;\n"
        "  }\n"
        "})(typeof globalThis !== 'undefined' ? globalThis : this);\n"
    )


def main() -> None:
    (ROOT / "sql").mkdir(exist_ok=True)
    (ROOT / "js").mkdir(exist_ok=True)
    (ROOT / "sql" / "seed.sql").write_text(make_seed_sql(), encoding="utf-8", newline="\n")
    (ROOT / "js" / "data.js").write_text(make_data_js(), encoding="utf-8", newline="\n")

    # Диагностика для разработчика.
    print("employees:", len(EMPLOYEES))
    print("clients:", len(CLIENTS))
    print("films:", len(FILMS))
    print("copies (seed):", len(BASE_COPIES), "| copies (UI, after CSV):", len(BASE_COPIES) + len(IMPORTED_COPIES))
    print("bookings:", len(BOOKINGS))
    print("booking_items:", len(BOOKING_ITEMS))
    counts: dict[int, int] = {}
    start, end = dt("2026-11-01 00:00"), dt("2026-12-01 00:00")
    for b in BOOKINGS:
        if start <= b["booked_at"] < end:
            counts[b["employee_id"]] = counts.get(b["employee_id"], 0) + 1
    print("november top:", [(EMPLOYEES[k - 1][0], v) for k, v in sorted(counts.items(), key=lambda kv: (-kv[1], kv[0])) if v >= 5])
    statuses = {"free": [], "reserved": [], "on_hand": []}
    open_items = {i["copy_id"]: i for i in BOOKING_ITEMS if i["returned_at"] is None}
    for copy_id, *_ in BASE_COPIES + IMPORTED_COPIES:
        item = open_items.get(copy_id)
        if item is None:
            statuses["free"].append(copy_id)
        elif item["issued_at"] is not None:
            statuses["on_hand"].append(copy_id)
        else:
            statuses["reserved"].append(copy_id)
    print("statuses:", {k: len(v) for k, v in statuses.items()})
    print("on hand:", statuses["on_hand"], "| reserved:", statuses["reserved"])
    print("never booked:", sorted({c[0] for c in BASE_COPIES} - {i["copy_id"] for i in BOOKING_ITEMS}))


if __name__ == "__main__":
    main()
