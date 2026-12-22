/* Сгенерировано tools/generate_data.py. Не редактируйте вручную.
   Идентификаторы и связи совпадают с sql/seed.sql; четыре новых экземпляра
   (№ 49–52) добавлены из CSV этапа ДЗ 6. */
(function (root) {
  'use strict';
  const INITIAL_DATA = {
    "employees": [
      {
        "employeeId": 1,
        "displayName": "М. Орлова",
        "fullName": "Мария Орлова",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-01",
        "hiredOn": "2023-03-13",
        "isActive": true
      },
      {
        "employeeId": 2,
        "displayName": "И. Левин",
        "fullName": "Илья Левин",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-02",
        "hiredOn": "2022-09-05",
        "isActive": true
      },
      {
        "employeeId": 3,
        "displayName": "А. Соколова",
        "fullName": "Алёна Соколова",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-03",
        "hiredOn": "2024-02-19",
        "isActive": true
      },
      {
        "employeeId": 4,
        "displayName": "Д. Крылов",
        "fullName": "Денис Крылов",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-04",
        "hiredOn": "2023-06-01",
        "isActive": true
      },
      {
        "employeeId": 5,
        "displayName": "Е. Романова",
        "fullName": "Елена Романова",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-05",
        "hiredOn": "2021-11-08",
        "isActive": true
      },
      {
        "employeeId": 6,
        "displayName": "Н. Гущин",
        "fullName": "Никита Гущин",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-06",
        "hiredOn": "2025-01-20",
        "isActive": true
      },
      {
        "employeeId": 7,
        "displayName": "О. Мельникова",
        "fullName": "Ольга Мельникова",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-07",
        "hiredOn": "2024-04-15",
        "isActive": true
      },
      {
        "employeeId": 8,
        "displayName": "П. Зайцев",
        "fullName": "Павел Зайцев",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-08",
        "hiredOn": "2023-10-02",
        "isActive": true
      },
      {
        "employeeId": 9,
        "displayName": "С. Волкова",
        "fullName": "Светлана Волкова",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-09",
        "hiredOn": "2022-05-30",
        "isActive": true
      },
      {
        "employeeId": 10,
        "displayName": "Т. Громов",
        "fullName": "Тимур Громов",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-10",
        "hiredOn": "2024-08-12",
        "isActive": true
      },
      {
        "employeeId": 11,
        "displayName": "В. Лебедева",
        "fullName": "Виктория Лебедева",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-11",
        "hiredOn": "2025-03-03",
        "isActive": true
      },
      {
        "employeeId": 12,
        "displayName": "Г. Соловьёв",
        "fullName": "Григорий Соловьёв",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-12",
        "hiredOn": "2023-01-23",
        "isActive": true
      },
      {
        "employeeId": 13,
        "displayName": "К. Тихонова",
        "fullName": "Кира Тихонова",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-13",
        "hiredOn": "2024-06-10",
        "isActive": true
      },
      {
        "employeeId": 14,
        "displayName": "Р. Ковалёв",
        "fullName": "Роман Ковалёв",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-14",
        "hiredOn": "2022-12-12",
        "isActive": true
      },
      {
        "employeeId": 15,
        "displayName": "Л. Никитина",
        "fullName": "Лидия Никитина",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-15",
        "hiredOn": "2025-05-26",
        "isActive": true
      },
      {
        "employeeId": 16,
        "displayName": "Ф. Морозов",
        "fullName": "Фёдор Морозов",
        "position": "приёмщик",
        "phone": "+7 (495) 120-01-16",
        "hiredOn": "2023-08-14",
        "isActive": false
      },
      {
        "employeeId": 17,
        "displayName": "Н. Чернова",
        "fullName": "Нина Чернова",
        "position": "администратор",
        "phone": "+7 (495) 120-01-17",
        "hiredOn": "2021-02-01",
        "isActive": true
      },
      {
        "employeeId": 18,
        "displayName": "А. Ветров",
        "fullName": "Антон Ветров",
        "position": "администратор",
        "phone": "+7 (495) 120-01-18",
        "hiredOn": "2022-03-14",
        "isActive": true
      },
      {
        "employeeId": 19,
        "displayName": "Е. Смирнов",
        "fullName": "Евгений Смирнов",
        "position": "управляющий",
        "phone": "+7 (495) 120-01-19",
        "hiredOn": "2019-09-02",
        "isActive": true
      },
      {
        "employeeId": 20,
        "displayName": "И. Круглова",
        "fullName": "Ирина Круглова",
        "position": "управляющий",
        "phone": "+7 (495) 120-01-20",
        "hiredOn": "2020-01-13",
        "isActive": true
      }
    ],
    "clients": [
      {
        "clientId": 1,
        "fullName": "Анна Белова",
        "phone": "+7 (916) 555-01-04",
        "email": "anna.belova@example.com",
        "registeredOn": "2025-02-14"
      },
      {
        "clientId": 2,
        "fullName": "Борис Аверин",
        "phone": "+7 (916) 555-02-18",
        "email": "boris.averin@example.com",
        "registeredOn": "2024-11-03"
      },
      {
        "clientId": 3,
        "fullName": "Вера Крылова",
        "phone": "+7 (916) 555-03-27",
        "email": "vera.krylova@example.com",
        "registeredOn": "2025-05-22"
      },
      {
        "clientId": 4,
        "fullName": "Глеб Сомов",
        "phone": "+7 (916) 555-04-31",
        "email": "gleb.somov@example.com",
        "registeredOn": "2024-08-09"
      },
      {
        "clientId": 5,
        "fullName": "Дарья Лебедева",
        "phone": "+7 (916) 555-05-46",
        "email": null,
        "registeredOn": "2025-09-30"
      },
      {
        "clientId": 6,
        "fullName": "Егор Волков",
        "phone": "+7 (916) 555-06-52",
        "email": "egor.volkov@example.com",
        "registeredOn": "2026-01-12"
      },
      {
        "clientId": 7,
        "fullName": "Жанна Полякова",
        "phone": "+7 (916) 555-07-63",
        "email": "zhanna.polyakova@example.com",
        "registeredOn": "2025-03-08"
      },
      {
        "clientId": 8,
        "fullName": "Зоя Мельник",
        "phone": "+7 (916) 555-08-74",
        "email": null,
        "registeredOn": "2024-12-19"
      },
      {
        "clientId": 9,
        "fullName": "Иван Романов",
        "phone": "+7 (916) 555-09-85",
        "email": "ivan.romanov@example.com",
        "registeredOn": "2025-07-04"
      },
      {
        "clientId": 10,
        "fullName": "Кира Соколова",
        "phone": "+7 (916) 555-10-17",
        "email": "kira.sokolova@example.com",
        "registeredOn": "2026-02-23"
      },
      {
        "clientId": 11,
        "fullName": "Лев Барсуков",
        "phone": "+7 (916) 555-11-28",
        "email": "lev.barsukov@example.com",
        "registeredOn": "2024-06-15"
      },
      {
        "clientId": 12,
        "fullName": "Мария Захарова",
        "phone": "+7 (916) 555-12-39",
        "email": null,
        "registeredOn": "2025-10-01"
      },
      {
        "clientId": 13,
        "fullName": "Никита Орлов",
        "phone": "+7 (916) 555-13-40",
        "email": "nikita.orlov@example.com",
        "registeredOn": "2024-04-26"
      },
      {
        "clientId": 14,
        "fullName": "Ольга Кузнецова",
        "phone": "+7 (916) 555-14-51",
        "email": "olga.kuznetsova@example.com",
        "registeredOn": "2025-01-17"
      },
      {
        "clientId": 15,
        "fullName": "Павел Ершов",
        "phone": "+7 (916) 555-15-62",
        "email": "pavel.ershov@example.com",
        "registeredOn": "2025-06-11"
      },
      {
        "clientId": 16,
        "fullName": "Рита Смирнова",
        "phone": "+7 (916) 555-16-73",
        "email": "rita.smirnova@example.com",
        "registeredOn": "2026-03-05"
      },
      {
        "clientId": 17,
        "fullName": "Сергей Гусев",
        "phone": "+7 (916) 555-17-84",
        "email": null,
        "registeredOn": "2024-09-21"
      },
      {
        "clientId": 18,
        "fullName": "Татьяна Климова",
        "phone": "+7 (916) 555-18-95",
        "email": "tatyana.klimova@example.com",
        "registeredOn": "2025-04-13"
      },
      {
        "clientId": 19,
        "fullName": "Ульяна Веденеева",
        "phone": "+7 (916) 555-19-06",
        "email": "ulyana.vedeneva@example.com",
        "registeredOn": "2025-12-02"
      },
      {
        "clientId": 20,
        "fullName": "Фёдор Максимов",
        "phone": "+7 (916) 555-20-16",
        "email": "fyodor.maksimov@example.com",
        "registeredOn": "2024-07-07"
      },
      {
        "clientId": 21,
        "fullName": "Элина Асланова",
        "phone": "+7 (916) 555-21-27",
        "email": null,
        "registeredOn": "2025-08-18"
      },
      {
        "clientId": 22,
        "fullName": "Юрий Горин",
        "phone": "+7 (916) 555-22-38",
        "email": "yuri.gorin@example.com",
        "registeredOn": "2024-10-29"
      },
      {
        "clientId": 23,
        "fullName": "Яна Фомина",
        "phone": "+7 (916) 555-23-49",
        "email": "yana.fomina@example.com",
        "registeredOn": "2026-04-10"
      },
      {
        "clientId": 24,
        "fullName": "Артём Тихий",
        "phone": "+7 (916) 555-24-50",
        "email": "artem.tikhiy@example.com",
        "registeredOn": "2025-11-24"
      }
    ],
    "films": [
      {
        "filmId": 1,
        "title": "Северный ветер",
        "director": "Марина Ветрова",
        "releaseYear": 2021,
        "genre": "драма",
        "durationMin": 112,
        "ageRating": "12+"
      },
      {
        "filmId": 2,
        "title": "Город на воде",
        "director": "Павел Озёрный",
        "releaseYear": 2019,
        "genre": "детектив",
        "durationMin": 104,
        "ageRating": "16+"
      },
      {
        "filmId": 3,
        "title": "Тихая бухта",
        "director": "Ольга Приморская",
        "releaseYear": 2023,
        "genre": "драма",
        "durationMin": 98,
        "ageRating": "12+"
      },
      {
        "filmId": 4,
        "title": "Ночной рейс",
        "director": "Артём Ковач",
        "releaseYear": 2020,
        "genre": "триллер",
        "durationMin": 116,
        "ageRating": "18+"
      },
      {
        "filmId": 5,
        "title": "Соль и небо",
        "director": "Лидия Крылова",
        "releaseYear": 2018,
        "genre": "приключения",
        "durationMin": 109,
        "ageRating": "12+"
      },
      {
        "filmId": 6,
        "title": "Последний сеанс",
        "director": "Роман Гай",
        "releaseYear": 2022,
        "genre": "драма",
        "durationMin": 101,
        "ageRating": "16+"
      },
      {
        "filmId": 7,
        "title": "Письма из Орлино",
        "director": "Елена Тихая",
        "releaseYear": 2017,
        "genre": "драма",
        "durationMin": 94,
        "ageRating": "12+"
      },
      {
        "filmId": 8,
        "title": "Время стекла",
        "director": "Кирилл Вересов",
        "releaseYear": 2024,
        "genre": "фантастика",
        "durationMin": 121,
        "ageRating": "16+"
      },
      {
        "filmId": 9,
        "title": "Медвежья тропа",
        "director": "Илья Снегин",
        "releaseYear": 2020,
        "genre": "приключения",
        "durationMin": 96,
        "ageRating": "6+"
      },
      {
        "filmId": 10,
        "title": "Комната с видом на сад",
        "director": "Нина Светлова",
        "releaseYear": 2021,
        "genre": "комедия",
        "durationMin": 103,
        "ageRating": "12+"
      },
      {
        "filmId": 11,
        "title": "До полуночи",
        "director": "Алексей Ржевский",
        "releaseYear": 2022,
        "genre": "триллер",
        "durationMin": 108,
        "ageRating": "18+"
      },
      {
        "filmId": 12,
        "title": "Смотритель маяка",
        "director": "Фёдор Макаров",
        "releaseYear": 2016,
        "genre": "драма",
        "durationMin": 115,
        "ageRating": "12+"
      },
      {
        "filmId": 13,
        "title": "Второй дубль",
        "director": "Пётр Ян",
        "releaseYear": 2023,
        "genre": "комедия",
        "durationMin": 99,
        "ageRating": "16+"
      },
      {
        "filmId": 14,
        "title": "Рисунки на асфальте",
        "director": "Юлия Летняя",
        "releaseYear": 2019,
        "genre": "драма",
        "durationMin": 92,
        "ageRating": "12+"
      },
      {
        "filmId": 15,
        "title": "Звёздный почтальон",
        "director": "Андрей Орбит",
        "releaseYear": 2024,
        "genre": "фантастика",
        "durationMin": 124,
        "ageRating": "12+"
      },
      {
        "filmId": 16,
        "title": "Тёплый воскресный день",
        "director": "Мария Ласкова",
        "releaseYear": 2015,
        "genre": "комедия",
        "durationMin": 88,
        "ageRating": "6+"
      },
      {
        "filmId": 17,
        "title": "Дело о красном шарфе",
        "director": "Софья Тайная",
        "releaseYear": 2020,
        "genre": "детектив",
        "durationMin": 106,
        "ageRating": "16+"
      },
      {
        "filmId": 18,
        "title": "Бумажные корабли",
        "director": "Глеб Тихий",
        "releaseYear": 2021,
        "genre": "анимация",
        "durationMin": 84,
        "ageRating": "6+"
      },
      {
        "filmId": 19,
        "title": "Эхо в горах",
        "director": "Тимур Каменский",
        "releaseYear": 2022,
        "genre": "триллер",
        "durationMin": 112,
        "ageRating": "16+"
      },
      {
        "filmId": 20,
        "title": "Полдень на станции",
        "director": "Вера Дальняя",
        "releaseYear": 2018,
        "genre": "драма",
        "durationMin": 100,
        "ageRating": "12+"
      }
    ],
    "copies": [
      {
        "copyId": 17,
        "filmId": 1,
        "mediaType": "Blu-ray",
        "rentalPrice": 240,
        "condition": "отличное",
        "receivedOn": "2024-08-19"
      },
      {
        "copyId": 18,
        "filmId": 1,
        "mediaType": "DVD",
        "rentalPrice": 200,
        "condition": "хорошее",
        "receivedOn": "2024-08-19"
      },
      {
        "copyId": 22,
        "filmId": 2,
        "mediaType": "Blu-ray",
        "rentalPrice": 250,
        "condition": "хорошее",
        "receivedOn": "2024-10-03"
      },
      {
        "copyId": 31,
        "filmId": 3,
        "mediaType": "Blu-ray",
        "rentalPrice": 260,
        "condition": "отличное",
        "receivedOn": "2025-02-11"
      },
      {
        "copyId": 21,
        "filmId": 4,
        "mediaType": "DVD",
        "rentalPrice": 230,
        "condition": "хорошее",
        "receivedOn": "2024-11-07"
      },
      {
        "copyId": 48,
        "filmId": 4,
        "mediaType": "Blu-ray",
        "rentalPrice": 270,
        "condition": "отличное",
        "receivedOn": "2025-01-22"
      },
      {
        "copyId": 1,
        "filmId": 5,
        "mediaType": "DVD",
        "rentalPrice": 200,
        "condition": "хорошее",
        "receivedOn": "2024-05-16"
      },
      {
        "copyId": 2,
        "filmId": 5,
        "mediaType": "DVD",
        "rentalPrice": 190,
        "condition": "удовлетворительное",
        "receivedOn": "2024-05-16"
      },
      {
        "copyId": 3,
        "filmId": 6,
        "mediaType": "DVD",
        "rentalPrice": 210,
        "condition": "хорошее",
        "receivedOn": "2024-09-12"
      },
      {
        "copyId": 4,
        "filmId": 6,
        "mediaType": "Blu-ray",
        "rentalPrice": 240,
        "condition": "отличное",
        "receivedOn": "2024-09-12"
      },
      {
        "copyId": 5,
        "filmId": 7,
        "mediaType": "DVD",
        "rentalPrice": 190,
        "condition": "хорошее",
        "receivedOn": "2024-04-08"
      },
      {
        "copyId": 6,
        "filmId": 8,
        "mediaType": "Blu-ray",
        "rentalPrice": 260,
        "condition": "отличное",
        "receivedOn": "2025-03-18"
      },
      {
        "copyId": 7,
        "filmId": 9,
        "mediaType": "DVD",
        "rentalPrice": 180,
        "condition": "хорошее",
        "receivedOn": "2024-06-21"
      },
      {
        "copyId": 8,
        "filmId": 10,
        "mediaType": "DVD",
        "rentalPrice": 190,
        "condition": "хорошее",
        "receivedOn": "2024-12-04"
      },
      {
        "copyId": 9,
        "filmId": 11,
        "mediaType": "Blu-ray",
        "rentalPrice": 250,
        "condition": "отличное",
        "receivedOn": "2025-04-09"
      },
      {
        "copyId": 10,
        "filmId": 12,
        "mediaType": "DVD",
        "rentalPrice": 200,
        "condition": "хорошее",
        "receivedOn": "2024-07-17"
      },
      {
        "copyId": 11,
        "filmId": 13,
        "mediaType": "DVD",
        "rentalPrice": 200,
        "condition": "хорошее",
        "receivedOn": "2025-05-14"
      },
      {
        "copyId": 12,
        "filmId": 14,
        "mediaType": "DVD",
        "rentalPrice": 180,
        "condition": "хорошее",
        "receivedOn": "2024-10-25"
      },
      {
        "copyId": 13,
        "filmId": 15,
        "mediaType": "DVD",
        "rentalPrice": 230,
        "condition": "хорошее",
        "receivedOn": "2025-01-30"
      },
      {
        "copyId": 14,
        "filmId": 16,
        "mediaType": "DVD",
        "rentalPrice": 170,
        "condition": "удовлетворительное",
        "receivedOn": "2024-03-11"
      },
      {
        "copyId": 15,
        "filmId": 17,
        "mediaType": "DVD",
        "rentalPrice": 220,
        "condition": "хорошее",
        "receivedOn": "2024-11-19"
      },
      {
        "copyId": 16,
        "filmId": 18,
        "mediaType": "DVD",
        "rentalPrice": 160,
        "condition": "хорошее",
        "receivedOn": "2024-08-27"
      },
      {
        "copyId": 19,
        "filmId": 19,
        "mediaType": "DVD",
        "rentalPrice": 220,
        "condition": "хорошее",
        "receivedOn": "2024-12-16"
      },
      {
        "copyId": 20,
        "filmId": 20,
        "mediaType": "DVD",
        "rentalPrice": 190,
        "condition": "хорошее",
        "receivedOn": "2024-09-23"
      },
      {
        "copyId": 49,
        "filmId": 8,
        "mediaType": "Blu-ray",
        "rentalPrice": 280,
        "condition": "отличное",
        "receivedOn": "2026-12-10"
      },
      {
        "copyId": 50,
        "filmId": 15,
        "mediaType": "Blu-ray",
        "rentalPrice": 290,
        "condition": "хорошее",
        "receivedOn": "2026-12-10"
      },
      {
        "copyId": 51,
        "filmId": 3,
        "mediaType": "DVD",
        "rentalPrice": 230,
        "condition": "хорошее",
        "receivedOn": "2026-12-10"
      },
      {
        "copyId": 52,
        "filmId": 18,
        "mediaType": "DVD",
        "rentalPrice": 160,
        "condition": "отличное",
        "receivedOn": "2026-12-10"
      }
    ],
    "bookings": [
      {
        "bookingId": 1,
        "clientId": 6,
        "employeeId": 5,
        "bookedAt": "2026-10-06T12:10:00+03:00"
      },
      {
        "bookingId": 2,
        "clientId": 8,
        "employeeId": 7,
        "bookedAt": "2026-10-13T15:35:00+03:00"
      },
      {
        "bookingId": 3,
        "clientId": 11,
        "employeeId": 10,
        "bookedAt": "2026-10-18T10:05:00+03:00"
      },
      {
        "bookingId": 4,
        "clientId": 14,
        "employeeId": 12,
        "bookedAt": "2026-10-24T18:40:00+03:00"
      },
      {
        "bookingId": 5,
        "clientId": 16,
        "employeeId": 15,
        "bookedAt": "2026-10-28T09:25:00+03:00"
      },
      {
        "bookingId": 6,
        "clientId": 21,
        "employeeId": 1,
        "bookedAt": "2026-11-01T00:00:00+03:00"
      },
      {
        "bookingId": 7,
        "clientId": 13,
        "employeeId": 2,
        "bookedAt": "2026-11-01T09:15:00+03:00"
      },
      {
        "bookingId": 8,
        "clientId": 21,
        "employeeId": 3,
        "bookedAt": "2026-11-02T08:22:00+03:00"
      },
      {
        "bookingId": 9,
        "clientId": 19,
        "employeeId": 2,
        "bookedAt": "2026-11-03T07:29:00+03:00"
      },
      {
        "bookingId": 10,
        "clientId": 17,
        "employeeId": 1,
        "bookedAt": "2026-11-04T06:17:00+03:00"
      },
      {
        "bookingId": 11,
        "clientId": 20,
        "employeeId": 1,
        "bookedAt": "2026-11-05T05:24:00+03:00"
      },
      {
        "bookingId": 12,
        "clientId": 14,
        "employeeId": 4,
        "bookedAt": "2026-11-06T04:31:00+03:00"
      },
      {
        "bookingId": 13,
        "clientId": 2,
        "employeeId": 1,
        "bookedAt": "2026-11-07T03:19:00+03:00"
      },
      {
        "bookingId": 14,
        "clientId": 16,
        "employeeId": 8,
        "bookedAt": "2026-11-08T02:26:00+03:00"
      },
      {
        "bookingId": 15,
        "clientId": 4,
        "employeeId": 5,
        "bookedAt": "2026-11-09T01:33:00+03:00"
      },
      {
        "bookingId": 16,
        "clientId": 11,
        "employeeId": 1,
        "bookedAt": "2026-11-10T00:21:00+03:00"
      },
      {
        "bookingId": 17,
        "clientId": 24,
        "employeeId": 3,
        "bookedAt": "2026-11-10T23:28:00+03:00"
      },
      {
        "bookingId": 18,
        "clientId": 22,
        "employeeId": 2,
        "bookedAt": "2026-11-11T22:16:00+03:00"
      },
      {
        "bookingId": 19,
        "clientId": 6,
        "employeeId": 3,
        "bookedAt": "2026-11-12T21:23:00+03:00"
      },
      {
        "bookingId": 20,
        "clientId": 24,
        "employeeId": 6,
        "bookedAt": "2026-11-13T20:30:00+03:00"
      },
      {
        "bookingId": 21,
        "clientId": 23,
        "employeeId": 10,
        "bookedAt": "2026-11-14T19:18:00+03:00"
      },
      {
        "bookingId": 22,
        "clientId": 11,
        "employeeId": 7,
        "bookedAt": "2026-11-15T18:25:00+03:00"
      },
      {
        "bookingId": 23,
        "clientId": 23,
        "employeeId": 4,
        "bookedAt": "2026-11-16T17:32:00+03:00"
      },
      {
        "bookingId": 24,
        "clientId": 3,
        "employeeId": 9,
        "bookedAt": "2026-11-17T16:20:00+03:00"
      },
      {
        "bookingId": 25,
        "clientId": 14,
        "employeeId": 1,
        "bookedAt": "2026-11-18T15:27:00+03:00"
      },
      {
        "bookingId": 26,
        "clientId": 13,
        "employeeId": 5,
        "bookedAt": "2026-11-19T14:15:00+03:00"
      },
      {
        "bookingId": 27,
        "clientId": 1,
        "employeeId": 2,
        "bookedAt": "2026-11-20T13:22:00+03:00"
      },
      {
        "bookingId": 28,
        "clientId": 23,
        "employeeId": 1,
        "bookedAt": "2026-11-21T12:29:00+03:00"
      },
      {
        "bookingId": 29,
        "clientId": 17,
        "employeeId": 4,
        "bookedAt": "2026-11-22T11:17:00+03:00"
      },
      {
        "bookingId": 30,
        "clientId": 10,
        "employeeId": 2,
        "bookedAt": "2026-11-23T10:24:00+03:00"
      },
      {
        "bookingId": 31,
        "clientId": 13,
        "employeeId": 2,
        "bookedAt": "2026-11-24T09:31:00+03:00"
      },
      {
        "bookingId": 32,
        "clientId": 11,
        "employeeId": 1,
        "bookedAt": "2026-11-25T08:19:00+03:00"
      },
      {
        "bookingId": 33,
        "clientId": 24,
        "employeeId": 3,
        "bookedAt": "2026-11-26T07:26:00+03:00"
      },
      {
        "bookingId": 34,
        "clientId": 18,
        "employeeId": 3,
        "bookedAt": "2026-12-01T00:00:00+03:00"
      },
      {
        "bookingId": 35,
        "clientId": 24,
        "employeeId": 1,
        "bookedAt": "2026-12-02T11:30:00+03:00"
      },
      {
        "bookingId": 36,
        "clientId": 23,
        "employeeId": 2,
        "bookedAt": "2026-12-04T16:45:00+03:00"
      },
      {
        "bookingId": 37,
        "clientId": 22,
        "employeeId": 3,
        "bookedAt": "2026-12-06T10:10:00+03:00"
      },
      {
        "bookingId": 38,
        "clientId": 19,
        "employeeId": 4,
        "bookedAt": "2026-12-08T13:25:00+03:00"
      },
      {
        "bookingId": 39,
        "clientId": 17,
        "employeeId": 5,
        "bookedAt": "2026-12-09T17:50:00+03:00"
      },
      {
        "bookingId": 40,
        "clientId": 15,
        "employeeId": 1,
        "bookedAt": "2026-12-11T12:05:00+03:00"
      },
      {
        "bookingId": 41,
        "clientId": 12,
        "employeeId": 3,
        "bookedAt": "2026-12-13T14:40:00+03:00"
      },
      {
        "bookingId": 42,
        "clientId": 10,
        "employeeId": 2,
        "bookedAt": "2026-12-15T09:55:00+03:00"
      },
      {
        "bookingId": 100,
        "clientId": 13,
        "employeeId": 2,
        "bookedAt": "2026-12-14T17:05:00+03:00"
      },
      {
        "bookingId": 101,
        "clientId": 3,
        "employeeId": 3,
        "bookedAt": "2026-12-18T11:20:00+03:00"
      },
      {
        "bookingId": 102,
        "clientId": 4,
        "employeeId": 4,
        "bookedAt": "2026-12-19T15:40:00+03:00"
      },
      {
        "bookingId": 103,
        "clientId": 5,
        "employeeId": 1,
        "bookedAt": "2026-12-20T10:15:00+03:00"
      }
    ],
    "bookingItems": [
      {
        "bookingId": 1,
        "copyId": 8,
        "dailyPrice": 190,
        "issuedAt": "2026-10-06T12:25:00+03:00",
        "dueOn": "2026-10-11",
        "returnedAt": "2026-10-08T15:25:00+03:00"
      },
      {
        "bookingId": 1,
        "copyId": 13,
        "dailyPrice": 230,
        "issuedAt": "2026-10-06T12:29:00+03:00",
        "dueOn": "2026-10-11",
        "returnedAt": "2026-10-09T16:29:00+03:00"
      },
      {
        "bookingId": 2,
        "copyId": 5,
        "dailyPrice": 190,
        "issuedAt": "2026-10-13T15:50:00+03:00",
        "dueOn": "2026-10-19",
        "returnedAt": "2026-10-16T18:50:00+03:00"
      },
      {
        "bookingId": 2,
        "copyId": 7,
        "dailyPrice": 180,
        "issuedAt": "2026-10-13T15:58:00+03:00",
        "dueOn": "2026-10-19",
        "returnedAt": "2026-10-18T20:58:00+03:00"
      },
      {
        "bookingId": 2,
        "copyId": 10,
        "dailyPrice": 200,
        "issuedAt": "2026-10-13T15:54:00+03:00",
        "dueOn": "2026-10-19",
        "returnedAt": "2026-10-17T19:54:00+03:00"
      },
      {
        "bookingId": 3,
        "copyId": 21,
        "dailyPrice": 230,
        "issuedAt": "2026-10-18T10:20:00+03:00",
        "dueOn": "2026-10-25",
        "returnedAt": "2026-10-22T13:20:00+03:00"
      },
      {
        "bookingId": 3,
        "copyId": 48,
        "dailyPrice": 270,
        "issuedAt": "2026-10-18T10:24:00+03:00",
        "dueOn": "2026-10-25",
        "returnedAt": "2026-10-23T14:24:00+03:00"
      },
      {
        "bookingId": 4,
        "copyId": 12,
        "dailyPrice": 180,
        "issuedAt": "2026-10-24T18:59:00+03:00",
        "dueOn": "2026-10-28",
        "returnedAt": "2026-10-25T22:59:00+03:00"
      },
      {
        "bookingId": 4,
        "copyId": 15,
        "dailyPrice": 220,
        "issuedAt": "2026-10-24T18:55:00+03:00",
        "dueOn": "2026-10-28",
        "returnedAt": "2026-10-29T21:55:00+03:00"
      },
      {
        "bookingId": 4,
        "copyId": 20,
        "dailyPrice": 190,
        "issuedAt": "2026-10-24T19:03:00+03:00",
        "dueOn": "2026-10-28",
        "returnedAt": "2026-10-27T00:03:00+03:00"
      },
      {
        "bookingId": 5,
        "copyId": 31,
        "dailyPrice": 260,
        "issuedAt": "2026-10-28T09:40:00+03:00",
        "dueOn": "2026-11-02",
        "returnedAt": "2026-10-29T12:40:00+03:00"
      },
      {
        "bookingId": 6,
        "copyId": 11,
        "dailyPrice": 200,
        "issuedAt": "2026-11-01T00:23:00+03:00",
        "dueOn": "2026-11-07",
        "returnedAt": "2026-11-05T05:23:00+03:00"
      },
      {
        "bookingId": 6,
        "copyId": 14,
        "dailyPrice": 170,
        "issuedAt": "2026-11-01T00:19:00+03:00",
        "dueOn": "2026-11-07",
        "returnedAt": "2026-11-04T04:19:00+03:00"
      },
      {
        "bookingId": 6,
        "copyId": 17,
        "dailyPrice": 240,
        "issuedAt": "2026-11-01T00:15:00+03:00",
        "dueOn": "2026-11-07",
        "returnedAt": "2026-11-03T03:15:00+03:00"
      },
      {
        "bookingId": 7,
        "copyId": 3,
        "dailyPrice": 210,
        "issuedAt": "2026-11-01T09:30:00+03:00",
        "dueOn": "2026-11-08",
        "returnedAt": "2026-11-04T12:30:00+03:00"
      },
      {
        "bookingId": 8,
        "copyId": 16,
        "dailyPrice": 160,
        "issuedAt": "2026-11-02T08:41:00+03:00",
        "dueOn": "2026-11-06",
        "returnedAt": "2026-11-07T12:41:00+03:00"
      },
      {
        "bookingId": 8,
        "copyId": 22,
        "dailyPrice": 250,
        "issuedAt": "2026-11-02T08:37:00+03:00",
        "dueOn": "2026-11-06",
        "returnedAt": "2026-11-06T11:37:00+03:00"
      },
      {
        "bookingId": 9,
        "copyId": 19,
        "dailyPrice": 220,
        "issuedAt": "2026-11-03T07:44:00+03:00",
        "dueOn": "2026-11-08",
        "returnedAt": "2026-11-08T10:44:00+03:00"
      },
      {
        "bookingId": 10,
        "copyId": 1,
        "dailyPrice": 200,
        "issuedAt": "2026-11-04T06:36:00+03:00",
        "dueOn": "2026-11-10",
        "returnedAt": "2026-11-06T10:36:00+03:00"
      },
      {
        "bookingId": 10,
        "copyId": 2,
        "dailyPrice": 190,
        "issuedAt": "2026-11-04T06:32:00+03:00",
        "dueOn": "2026-11-10",
        "returnedAt": "2026-11-05T09:32:00+03:00"
      },
      {
        "bookingId": 11,
        "copyId": 4,
        "dailyPrice": 240,
        "issuedAt": "2026-11-05T05:43:00+03:00",
        "dueOn": "2026-11-12",
        "returnedAt": "2026-11-08T09:43:00+03:00"
      },
      {
        "bookingId": 11,
        "copyId": 12,
        "dailyPrice": 180,
        "issuedAt": "2026-11-05T05:47:00+03:00",
        "dueOn": "2026-11-12",
        "returnedAt": "2026-11-09T10:47:00+03:00"
      },
      {
        "bookingId": 11,
        "copyId": 18,
        "dailyPrice": 200,
        "issuedAt": "2026-11-05T05:39:00+03:00",
        "dueOn": "2026-11-12",
        "returnedAt": "2026-11-07T08:39:00+03:00"
      },
      {
        "bookingId": 12,
        "copyId": 15,
        "dailyPrice": 220,
        "issuedAt": "2026-11-06T04:46:00+03:00",
        "dueOn": "2026-11-10",
        "returnedAt": "2026-11-09T07:46:00+03:00"
      },
      {
        "bookingId": 12,
        "copyId": 31,
        "dailyPrice": 260,
        "issuedAt": "2026-11-06T04:50:00+03:00",
        "dueOn": "2026-11-10",
        "returnedAt": "2026-11-10T08:50:00+03:00"
      },
      {
        "bookingId": 13,
        "copyId": 14,
        "dailyPrice": 170,
        "issuedAt": "2026-11-07T03:42:00+03:00",
        "dueOn": "2026-11-12",
        "returnedAt": "2026-11-08T08:42:00+03:00"
      },
      {
        "bookingId": 13,
        "copyId": 17,
        "dailyPrice": 240,
        "issuedAt": "2026-11-07T03:38:00+03:00",
        "dueOn": "2026-11-12",
        "returnedAt": "2026-11-12T07:38:00+03:00"
      },
      {
        "bookingId": 13,
        "copyId": 20,
        "dailyPrice": 190,
        "issuedAt": "2026-11-07T03:34:00+03:00",
        "dueOn": "2026-11-12",
        "returnedAt": "2026-11-11T06:34:00+03:00"
      },
      {
        "bookingId": 14,
        "copyId": 1,
        "dailyPrice": 200,
        "issuedAt": "2026-11-08T02:41:00+03:00",
        "dueOn": "2026-11-14",
        "returnedAt": "2026-11-13T05:41:00+03:00"
      },
      {
        "bookingId": 15,
        "copyId": 3,
        "dailyPrice": 210,
        "issuedAt": "2026-11-09T01:48:00+03:00",
        "dueOn": "2026-11-16",
        "returnedAt": "2026-11-10T04:48:00+03:00"
      },
      {
        "bookingId": 15,
        "copyId": 16,
        "dailyPrice": 160,
        "issuedAt": "2026-11-09T01:56:00+03:00",
        "dueOn": "2026-11-16",
        "returnedAt": "2026-11-12T06:56:00+03:00"
      },
      {
        "bookingId": 15,
        "copyId": 19,
        "dailyPrice": 220,
        "issuedAt": "2026-11-09T01:52:00+03:00",
        "dueOn": "2026-11-16",
        "returnedAt": "2026-11-11T05:52:00+03:00"
      },
      {
        "bookingId": 16,
        "copyId": 11,
        "dailyPrice": 200,
        "issuedAt": "2026-11-10T00:36:00+03:00",
        "dueOn": "2026-11-14",
        "returnedAt": "2026-11-12T03:36:00+03:00"
      },
      {
        "bookingId": 17,
        "copyId": 2,
        "dailyPrice": 190,
        "issuedAt": "2026-11-10T23:47:00+03:00",
        "dueOn": "2026-11-15",
        "returnedAt": "2026-11-15T03:47:00+03:00"
      },
      {
        "bookingId": 17,
        "copyId": 5,
        "dailyPrice": 190,
        "issuedAt": "2026-11-10T23:43:00+03:00",
        "dueOn": "2026-11-15",
        "returnedAt": "2026-11-14T02:43:00+03:00"
      },
      {
        "bookingId": 18,
        "copyId": 21,
        "dailyPrice": 230,
        "issuedAt": "2026-11-11T22:31:00+03:00",
        "dueOn": "2026-11-17",
        "returnedAt": "2026-11-16T01:31:00+03:00"
      },
      {
        "bookingId": 19,
        "copyId": 4,
        "dailyPrice": 240,
        "issuedAt": "2026-11-12T21:42:00+03:00",
        "dueOn": "2026-11-19",
        "returnedAt": "2026-11-14T01:42:00+03:00"
      },
      {
        "bookingId": 19,
        "copyId": 7,
        "dailyPrice": 180,
        "issuedAt": "2026-11-12T21:38:00+03:00",
        "dueOn": "2026-11-19",
        "returnedAt": "2026-11-18T00:38:00+03:00"
      },
      {
        "bookingId": 20,
        "copyId": 10,
        "dailyPrice": 200,
        "issuedAt": "2026-11-13T20:53:00+03:00",
        "dueOn": "2026-11-17",
        "returnedAt": "2026-11-17T01:53:00+03:00"
      },
      {
        "bookingId": 20,
        "copyId": 18,
        "dailyPrice": 200,
        "issuedAt": "2026-11-13T20:49:00+03:00",
        "dueOn": "2026-11-17",
        "returnedAt": "2026-11-16T00:49:00+03:00"
      },
      {
        "bookingId": 20,
        "copyId": 48,
        "dailyPrice": 270,
        "issuedAt": "2026-11-13T20:45:00+03:00",
        "dueOn": "2026-11-17",
        "returnedAt": "2026-11-14T23:45:00+03:00"
      },
      {
        "bookingId": 21,
        "copyId": 8,
        "dailyPrice": 190,
        "issuedAt": "2026-11-14T19:37:00+03:00",
        "dueOn": "2026-11-19",
        "returnedAt": "2026-11-17T23:37:00+03:00"
      },
      {
        "bookingId": 21,
        "copyId": 13,
        "dailyPrice": 230,
        "issuedAt": "2026-11-14T19:33:00+03:00",
        "dueOn": "2026-11-19",
        "returnedAt": "2026-11-16T22:33:00+03:00"
      },
      {
        "bookingId": 22,
        "copyId": 3,
        "dailyPrice": 210,
        "issuedAt": "2026-11-15T18:44:00+03:00",
        "dueOn": "2026-11-21",
        "returnedAt": "2026-11-19T22:44:00+03:00"
      },
      {
        "bookingId": 22,
        "copyId": 19,
        "dailyPrice": 220,
        "issuedAt": "2026-11-15T18:48:00+03:00",
        "dueOn": "2026-11-21",
        "returnedAt": "2026-11-20T23:48:00+03:00"
      },
      {
        "bookingId": 22,
        "copyId": 22,
        "dailyPrice": 250,
        "issuedAt": "2026-11-15T18:40:00+03:00",
        "dueOn": "2026-11-21",
        "returnedAt": "2026-11-18T21:40:00+03:00"
      },
      {
        "bookingId": 23,
        "copyId": 14,
        "dailyPrice": 170,
        "issuedAt": "2026-11-16T17:47:00+03:00",
        "dueOn": "2026-11-23",
        "returnedAt": "2026-11-20T20:47:00+03:00"
      },
      {
        "bookingId": 24,
        "copyId": 5,
        "dailyPrice": 190,
        "issuedAt": "2026-11-17T16:39:00+03:00",
        "dueOn": "2026-11-21",
        "returnedAt": "2026-11-18T20:39:00+03:00"
      },
      {
        "bookingId": 24,
        "copyId": 11,
        "dailyPrice": 200,
        "issuedAt": "2026-11-17T16:35:00+03:00",
        "dueOn": "2026-11-21",
        "returnedAt": "2026-11-22T19:35:00+03:00"
      },
      {
        "bookingId": 24,
        "copyId": 21,
        "dailyPrice": 230,
        "issuedAt": "2026-11-17T16:43:00+03:00",
        "dueOn": "2026-11-21",
        "returnedAt": "2026-11-19T21:43:00+03:00"
      },
      {
        "bookingId": 25,
        "copyId": 16,
        "dailyPrice": 160,
        "issuedAt": "2026-11-18T15:42:00+03:00",
        "dueOn": "2026-11-23",
        "returnedAt": "2026-11-19T18:42:00+03:00"
      },
      {
        "bookingId": 26,
        "copyId": 7,
        "dailyPrice": 180,
        "issuedAt": "2026-11-19T14:34:00+03:00",
        "dueOn": "2026-11-25",
        "returnedAt": "2026-11-22T18:34:00+03:00"
      },
      {
        "bookingId": 26,
        "copyId": 10,
        "dailyPrice": 200,
        "issuedAt": "2026-11-19T14:30:00+03:00",
        "dueOn": "2026-11-25",
        "returnedAt": "2026-11-21T17:30:00+03:00"
      },
      {
        "bookingId": 27,
        "copyId": 48,
        "dailyPrice": 270,
        "issuedAt": "2026-11-20T13:37:00+03:00",
        "dueOn": "2026-11-27",
        "returnedAt": "2026-11-23T16:37:00+03:00"
      },
      {
        "bookingId": 28,
        "copyId": 12,
        "dailyPrice": 180,
        "issuedAt": "2026-11-21T12:44:00+03:00",
        "dueOn": "2026-11-25",
        "returnedAt": "2026-11-25T15:44:00+03:00"
      },
      {
        "bookingId": 28,
        "copyId": 20,
        "dailyPrice": 190,
        "issuedAt": "2026-11-21T12:48:00+03:00",
        "dueOn": "2026-11-25",
        "returnedAt": "2026-11-26T16:48:00+03:00"
      },
      {
        "bookingId": 29,
        "copyId": 17,
        "dailyPrice": 240,
        "issuedAt": "2026-11-22T11:36:00+03:00",
        "dueOn": "2026-11-27",
        "returnedAt": "2026-11-23T15:36:00+03:00"
      },
      {
        "bookingId": 29,
        "copyId": 22,
        "dailyPrice": 250,
        "issuedAt": "2026-11-22T11:40:00+03:00",
        "dueOn": "2026-11-27",
        "returnedAt": "2026-11-24T16:40:00+03:00"
      },
      {
        "bookingId": 29,
        "copyId": 31,
        "dailyPrice": 260,
        "issuedAt": "2026-11-22T11:32:00+03:00",
        "dueOn": "2026-11-27",
        "returnedAt": "2026-11-27T14:32:00+03:00"
      },
      {
        "bookingId": 30,
        "copyId": 1,
        "dailyPrice": 200,
        "issuedAt": "2026-11-23T10:39:00+03:00",
        "dueOn": "2026-11-29",
        "returnedAt": "2026-11-24T13:39:00+03:00"
      },
      {
        "bookingId": 30,
        "copyId": 4,
        "dailyPrice": 240,
        "issuedAt": "2026-11-23T10:43:00+03:00",
        "dueOn": "2026-11-29",
        "returnedAt": "2026-11-25T14:43:00+03:00"
      },
      {
        "bookingId": 31,
        "copyId": 8,
        "dailyPrice": 190,
        "issuedAt": "2026-11-24T09:50:00+03:00",
        "dueOn": "2026-12-01",
        "returnedAt": "2026-11-27T13:50:00+03:00"
      },
      {
        "bookingId": 31,
        "copyId": 15,
        "dailyPrice": 220,
        "issuedAt": "2026-11-24T09:46:00+03:00",
        "dueOn": "2026-12-01",
        "returnedAt": "2026-11-26T12:46:00+03:00"
      },
      {
        "bookingId": 31,
        "copyId": 18,
        "dailyPrice": 200,
        "issuedAt": "2026-11-24T09:54:00+03:00",
        "dueOn": "2026-12-01",
        "returnedAt": "2026-11-28T14:54:00+03:00"
      },
      {
        "bookingId": 32,
        "copyId": 2,
        "dailyPrice": 190,
        "issuedAt": "2026-11-25T08:34:00+03:00",
        "dueOn": "2026-11-29",
        "returnedAt": "2026-11-28T11:34:00+03:00"
      },
      {
        "bookingId": 33,
        "copyId": 7,
        "dailyPrice": 180,
        "issuedAt": "2026-11-26T07:49:00+03:00",
        "dueOn": "2026-12-01",
        "returnedAt": "2026-11-27T12:49:00+03:00"
      },
      {
        "bookingId": 33,
        "copyId": 10,
        "dailyPrice": 200,
        "issuedAt": "2026-11-26T07:45:00+03:00",
        "dueOn": "2026-12-01",
        "returnedAt": "2026-12-01T11:45:00+03:00"
      },
      {
        "bookingId": 33,
        "copyId": 13,
        "dailyPrice": 230,
        "issuedAt": "2026-11-26T07:41:00+03:00",
        "dueOn": "2026-12-01",
        "returnedAt": "2026-11-30T10:41:00+03:00"
      },
      {
        "bookingId": 34,
        "copyId": 21,
        "dailyPrice": 230,
        "issuedAt": "2026-12-01T00:15:00+03:00",
        "dueOn": "2026-12-07",
        "returnedAt": "2026-12-06T03:15:00+03:00"
      },
      {
        "bookingId": 35,
        "copyId": 12,
        "dailyPrice": 180,
        "issuedAt": "2026-12-02T11:49:00+03:00",
        "dueOn": "2026-12-09",
        "returnedAt": "2026-12-04T15:49:00+03:00"
      },
      {
        "bookingId": 35,
        "copyId": 15,
        "dailyPrice": 220,
        "issuedAt": "2026-12-02T11:45:00+03:00",
        "dueOn": "2026-12-09",
        "returnedAt": "2026-12-03T14:45:00+03:00"
      },
      {
        "bookingId": 36,
        "copyId": 1,
        "dailyPrice": 200,
        "issuedAt": "2026-12-04T17:00:00+03:00",
        "dueOn": "2026-12-08",
        "returnedAt": "2026-12-06T20:00:00+03:00"
      },
      {
        "bookingId": 37,
        "copyId": 14,
        "dailyPrice": 170,
        "issuedAt": "2026-12-06T10:29:00+03:00",
        "dueOn": "2026-12-11",
        "returnedAt": "2026-12-10T14:29:00+03:00"
      },
      {
        "bookingId": 37,
        "copyId": 20,
        "dailyPrice": 190,
        "issuedAt": "2026-12-06T10:25:00+03:00",
        "dueOn": "2026-12-11",
        "returnedAt": "2026-12-09T13:25:00+03:00"
      },
      {
        "bookingId": 38,
        "copyId": 8,
        "dailyPrice": 190,
        "issuedAt": "2026-12-08T13:48:00+03:00",
        "dueOn": "2026-12-14",
        "returnedAt": "2026-12-09T18:48:00+03:00"
      },
      {
        "bookingId": 38,
        "copyId": 11,
        "dailyPrice": 200,
        "issuedAt": "2026-12-08T13:44:00+03:00",
        "dueOn": "2026-12-14",
        "returnedAt": "2026-12-13T17:44:00+03:00"
      },
      {
        "bookingId": 38,
        "copyId": 17,
        "dailyPrice": 240,
        "issuedAt": "2026-12-08T13:40:00+03:00",
        "dueOn": "2026-12-14",
        "returnedAt": "2026-12-12T16:40:00+03:00"
      },
      {
        "bookingId": 39,
        "copyId": 19,
        "dailyPrice": 220,
        "issuedAt": "2026-12-09T18:09:00+03:00",
        "dueOn": "2026-12-16",
        "returnedAt": "2026-12-10T22:09:00+03:00"
      },
      {
        "bookingId": 39,
        "copyId": 22,
        "dailyPrice": 250,
        "issuedAt": "2026-12-09T18:05:00+03:00",
        "dueOn": "2026-12-16",
        "returnedAt": "2026-12-14T21:05:00+03:00"
      },
      {
        "bookingId": 40,
        "copyId": 2,
        "dailyPrice": 190,
        "issuedAt": "2026-12-11T12:28:00+03:00",
        "dueOn": "2026-12-15",
        "returnedAt": "2026-12-14T17:28:00+03:00"
      },
      {
        "bookingId": 40,
        "copyId": 13,
        "dailyPrice": 230,
        "issuedAt": "2026-12-11T12:24:00+03:00",
        "dueOn": "2026-12-15",
        "returnedAt": "2026-12-13T16:24:00+03:00"
      },
      {
        "bookingId": 40,
        "copyId": 16,
        "dailyPrice": 160,
        "issuedAt": "2026-12-11T12:20:00+03:00",
        "dueOn": "2026-12-15",
        "returnedAt": "2026-12-12T15:20:00+03:00"
      },
      {
        "bookingId": 41,
        "copyId": 3,
        "dailyPrice": 210,
        "issuedAt": "2026-12-13T14:55:00+03:00",
        "dueOn": "2026-12-15",
        "returnedAt": "2026-12-22T10:15:00+03:00"
      },
      {
        "bookingId": 42,
        "copyId": 4,
        "dailyPrice": 240,
        "issuedAt": "2026-12-15T10:18:00+03:00",
        "dueOn": "2026-12-21",
        "returnedAt": "2026-12-20T15:18:00+03:00"
      },
      {
        "bookingId": 42,
        "copyId": 18,
        "dailyPrice": 200,
        "issuedAt": "2026-12-15T10:10:00+03:00",
        "dueOn": "2026-12-19",
        "returnedAt": "2026-12-22T09:40:00+03:00"
      },
      {
        "bookingId": 42,
        "copyId": 48,
        "dailyPrice": 270,
        "issuedAt": "2026-12-15T10:14:00+03:00",
        "dueOn": "2026-12-21",
        "returnedAt": "2026-12-19T14:14:00+03:00"
      },
      {
        "bookingId": 100,
        "copyId": 12,
        "dailyPrice": 180,
        "issuedAt": "2026-12-14T17:20:00+03:00",
        "dueOn": "2026-12-17",
        "returnedAt": null
      },
      {
        "bookingId": 101,
        "copyId": 5,
        "dailyPrice": 190,
        "issuedAt": "2026-12-18T11:50:00+03:00",
        "dueOn": "2026-12-21",
        "returnedAt": "2026-12-19T16:40:00+03:00"
      },
      {
        "bookingId": 101,
        "copyId": 8,
        "dailyPrice": 190,
        "issuedAt": "2026-12-18T11:50:00+03:00",
        "dueOn": "2026-12-20",
        "returnedAt": null
      },
      {
        "bookingId": 102,
        "copyId": 19,
        "dailyPrice": 220,
        "issuedAt": null,
        "dueOn": null,
        "returnedAt": null
      },
      {
        "bookingId": 102,
        "copyId": 20,
        "dailyPrice": 190,
        "issuedAt": null,
        "dueOn": null,
        "returnedAt": null
      },
      {
        "bookingId": 103,
        "copyId": 48,
        "dailyPrice": 270,
        "issuedAt": "2026-12-20T10:25:00+03:00",
        "dueOn": "2026-12-23",
        "returnedAt": null
      }
    ]
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = INITIAL_DATA;
  } else {
    root.RENTAL_DATA = INITIAL_DATA;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this);
