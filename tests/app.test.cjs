'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const initial = require('../js/data.js');
const app = require('../js/app.js');

const clone = () => app.cloneData(initial);
const NOW = '2026-12-22T10:00:00+03:00';

test('исходные массивы согласованы и дают ожидаемые статусы', () => {
  assert.equal(initial.employees.length, 20);
  assert.equal(initial.clients.length, 24);
  assert.equal(initial.films.length, 20);
  assert.equal(initial.copies.length, 28, '24 экземпляра seed + 4 из CSV');
  assert.equal(initial.bookings.length, 46);
  assert.equal(initial.bookingItems.length, 92);

  assert.deepEqual(app.getCopyStatusCounts(initial), {
    all: 28,
    free: 23,
    reserved: 2,
    on_hand: 3
  });

  const byStatus = (status) => initial.copies
    .filter((copy) => app.getCopyStatus(initial, copy.copyId) === status)
    .map((copy) => copy.copyId)
    .sort((a, b) => a - b);
  assert.deepEqual(byStatus('reserved'), [19, 20]);
  assert.deepEqual(byStatus('on_hand'), [8, 12, 48]);
  assert.equal(app.getCopyStatus(initial, 17), 'free');
  assert.equal(app.getCopyStatus(initial, 22), 'free');
  assert.equal(app.getCopyStatus(initial, 31), 'free');
  assert.equal(app.getCopyStatus(initial, 5), 'free', 'возвращённый диск снова доступен');
  assert.equal(app.getCopyStatus(initial, 6), 'free', 'диск без единой брони свободен');

  // Связи не битые; идентификаторы уникальны.
  const ids = (rows, key) => new Set(rows.map((row) => row[key]));
  const employeeIds = ids(initial.employees, 'employeeId');
  const clientIds = ids(initial.clients, 'clientId');
  const filmIds = ids(initial.films, 'filmId');
  const copyIds = ids(initial.copies, 'copyId');
  const bookingIds = ids(initial.bookings, 'bookingId');
  assert.equal(employeeIds.size, 20);
  assert.equal(clientIds.size, 24);
  assert.equal(filmIds.size, 20);
  assert.equal(copyIds.size, 28);
  assert.equal(bookingIds.size, 46);
  for (const client of initial.clients) {
    assert.match(client.phone, /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/);
  }
  for (const copy of initial.copies) {
    assert.ok(filmIds.has(copy.filmId));
    assert.ok(copy.rentalPrice > 0);
  }
  for (const booking of initial.bookings) {
    assert.ok(clientIds.has(booking.clientId));
    assert.ok(employeeIds.has(booking.employeeId));
    assert.ok(Number.isFinite(Date.parse(booking.bookedAt)));
  }
  // Открытый экземпляр встречается только в одной открытой позиции.
  const openCopyIds = initial.bookingItems
    .filter((item) => item.returnedAt === null)
    .map((item) => item.copyId);
  assert.equal(new Set(openCopyIds).size, openCopyIds.length);
});

test('фильтр: регистр, буква ё, номер, статус и отсутствие совпадений', () => {
  const ids = (options) => app.filterCopies(initial, options).map((copy) => copy.copyId);
  assert.equal(ids({}).length, 28);
  assert.deepEqual(ids({}), ids({}).slice().sort((a, b) => a - b));
  assert.deepEqual(ids({ query: 'ветер' }), [17, 18]);
  assert.deepEqual(ids({ query: '  ВЕТЕР ' }), [17, 18]);
  assert.deepEqual(ids({ query: 'теплый' }), [14], 'ё и е приравниваются');
  assert.deepEqual(ids({ query: 'тёплый' }), [14]);
  assert.deepEqual(ids({ query: '17' }), [17]);
  assert.deepEqual(ids({ query: '№ 22' }), [22]);
  assert.deepEqual(ids({ query: '031' }), [31]);
  assert.deepEqual(ids({ query: 'абракадабра' }), []);
  assert.deepEqual(ids({ query: 'ветер', status: 'reserved' }), []);
  assert.deepEqual(ids({ status: 'reserved' }), [19, 20]);
  assert.deepEqual(ids({ status: 'on_hand' }), [8, 12, 48]);
  assert.equal(ids({ status: 'free' }).length, 23);
  assert.deepEqual(ids({ query: 'ноч', status: 'free' }), [9, 21]);
  assert.deepEqual(ids({ query: 'ноч', status: 'all' }), [9, 21, 48]);
  assert.deepEqual(ids({ query: '  ' }), ids({}));
  assert.deepEqual(ids({ query: '17', status: 'unknown-status' }), [17], 'неизвестный статус = все');
});

test('отчёт за ноябрь: HAVING >= 5 и точные границы периода', () => {
  const rows = app.getNovemberReport(initial);
  assert.deepEqual(rows, [
    { monthStart: '2026-11-01', employeeId: 1, displayName: 'М. Орлова', bookingsCount: 8 },
    { monthStart: '2026-11-01', employeeId: 2, displayName: 'И. Левин', bookingsCount: 6 }
  ]);

  // № 6 — ровно 1 ноября 00:00+03: он входит в ноябрь и даёт Орловой восьмую бронь.
  const withoutStartBoundary = clone();
  withoutStartBoundary.bookings = withoutStartBoundary.bookings.filter((b) => b.bookingId !== 6);
  assert.deepEqual(
    app.getNovemberReport(withoutStartBoundary).map((row) => [row.displayName, row.bookingsCount]),
    [['М. Орлова', 7], ['И. Левин', 6]]
  );

  // № 34 — ровно 1 декабря 00:00+03: он не входит в ноябрь. Если ошибочно
  // сдвинуть его в 30 ноября, у Соколовой станет 5 и появится третья строка.
  const withWrongBoundary = clone();
  withWrongBoundary.bookings.find((b) => b.bookingId === 34).bookedAt = '2026-11-30T23:59:59+03:00';
  assert.deepEqual(
    app.getNovemberReport(withWrongBoundary).map((row) => [row.displayName, row.bookingsCount]),
    [['М. Орлова', 8], ['И. Левин', 6], ['А. Соколова', 5]]
  );

  // Бронь в декабре (как новая операция в интерфейсе) отчёт не меняет.
  const withNewBooking = clone();
  const result = app.createBooking(withNewBooking, {
    employeeId: 1,
    clientId: 1,
    copyIds: [17, 22]
  }, NOW);
  assert.equal(result.ok, true);
  assert.deepEqual(app.getNovemberReport(withNewBooking), rows);
});

test('сценарий А: одна бронь № 104 и две связанные позиции', () => {
  const data = clone();
  const before = JSON.stringify(data);
  const result = app.createBooking(data, {
    employeeId: 1,
    clientId: 1,
    copyIds: [22, 17]
  }, NOW);

  assert.equal(result.ok, true);
  assert.notEqual(JSON.stringify(data), before, 'успешная операция меняет данные');
  assert.equal(result.booking.bookingId, 104);
  assert.equal(result.booking.clientId, 1);
  assert.equal(result.booking.employeeId, 1);
  assert.equal(result.booking.bookedAt, '2026-12-22T07:00:00.000Z');
  assert.equal(data.bookings.length, 47);
  assert.equal(data.bookingItems.length, 94);

  assert.equal(result.items.length, 2);
  assert.deepEqual(result.items.map((item) => item.copyId), [17, 22]);
  for (const item of result.items) {
    assert.equal(item.bookingId, 104);
    assert.equal(item.issuedAt, null);
    assert.equal(item.dueOn, null);
    assert.equal(item.returnedAt, null);
    assert.ok(item.dailyPrice > 0);
  }
  assert.equal(result.items[0].dailyPrice, 240);
  assert.equal(result.items[1].dailyPrice, 250);
  assert.equal(result.items.filter((item) => item.bookingId === 104).length, 2);

  assert.equal(app.getCopyStatus(data, 17), 'reserved');
  assert.equal(app.getCopyStatus(data, 22), 'reserved');
  assert.equal(app.getCopyStatus(data, 31), 'free');
  assert.deepEqual(app.getCopyStatusCounts(data), { all: 28, free: 21, reserved: 4, on_hand: 3 });

  // Каталог после операции: занятые диски находятся и получают статус «В брони».
  assert.equal(app.filterCopies(data, { query: 'ветер', status: 'reserved' })[0].copyId, 17);
  assert.equal(app.filterCopies(data, { query: 'город', status: 'reserved' })[0].copyId, 22);
  assert.deepEqual(app.filterCopies(data, { query: 'ветер', status: 'free' }).map((c) => c.copyId), [18]);
  assert.equal(app.filterCopies(data, {}).length, 28, 'полный список после сброса поиска');

  // Журнал: новая бронь первая, в ней обе позиции.
  const recent = app.getRecentBookings(data, 4);
  assert.equal(recent[0].bookingId, 104);
  assert.equal(recent[0].clientName, 'Анна Белова');
  assert.deepEqual(recent[0].items, [
    { copyId: 17, title: 'Северный ветер', status: 'reserved' },
    { copyId: 22, title: 'Город на воде', status: 'reserved' }
  ]);

  // Следующая успешная бронь получает следующий уникальный номер.
  const next = app.createBooking(data, { employeeId: 1, clientId: 2, copyIds: [31] }, NOW);
  assert.equal(next.ok, true);
  assert.equal(next.booking.bookingId, 105);
  assert.equal(app.getCopyStatus(data, 31), 'reserved');
  assert.equal(data.bookingItems.filter((item) => item.bookingId === 104).length, 2, 'первая бронь не изменилась');
});

test('сценарий Б: занятый № 17 отклоняет всю бронь, № 31 остаётся свободным', () => {
  const data = clone();
  const first = app.createBooking(data, { employeeId: 1, clientId: 1, copyIds: [17, 22] }, NOW);
  assert.equal(first.ok, true);
  const snapshot = JSON.stringify(data);

  const rejected = app.createBooking(data, {
    employeeId: 1,
    clientId: 2,
    copyIds: [31, 17]
  }, NOW);
  assert.equal(rejected.ok, false);
  assert.equal(rejected.booking, undefined);
  assert.deepEqual(rejected.errors.copies, [
    'Диск № 17 уже забронирован. Уберите его из списка или выберите другой.'
  ]);
  assert.equal(rejected.errors.client, null);
  assert.equal(rejected.errors.employee, null);
  assert.equal(JSON.stringify(data), snapshot, 'после отказа ни один массив не изменился');
  assert.equal(app.getCopyStatus(data, 31), 'free');
  assert.equal(app.getCopyStatus(data, 17), 'reserved');
  assert.equal(data.bookings.length, 47);
  assert.equal(data.bookingItems.length, 94);
  assert.equal(data.bookings.some((booking) => booking.bookingId === 105), false, 'номер 105 не занят отказом');
  assert.deepEqual(
    data.bookingItems.filter((item) => item.bookingId === 104).map((item) => item.copyId),
    [17, 22],
    'первая бронь не изменилась'
  );

  // Стоит убрать № 17 — та же форма с № 31 проходит и получает № 105.
  const fixed = app.createBooking(data, { employeeId: 1, clientId: 2, copyIds: [31] }, NOW);
  assert.equal(fixed.ok, true);
  assert.equal(fixed.booking.bookingId, 105);
  assert.equal(app.getCopyStatus(data, 31), 'reserved');
});

test('обязательные поля, неизвестные записи и остальные нарушения не меняют данные', () => {
  const cases = [
    {
      name: 'пустой клиент',
      input: { employeeId: 1, clientId: null, copyIds: [31] },
      field: 'client',
      expected: 'Выберите клиента из картотеки.'
    },
    {
      name: 'несуществующий клиент',
      input: { employeeId: 1, clientId: 999, copyIds: [31] },
      field: 'client',
      expected: 'Клиент не найден в картотеке. Выберите другого.'
    },
    {
      name: 'не выбран ни один диск',
      input: { employeeId: 1, clientId: 1, copyIds: [] },
      field: 'copies',
      expected: 'Выберите хотя бы один диск в каталоге.'
    },
    {
      name: 'несуществующий диск вместе со свободным',
      input: { employeeId: 1, clientId: 1, copyIds: [31, 999999] },
      field: 'copies',
      expected: 'Диск № 999999 не найден в каталоге. Уберите его из списка.'
    },
    {
      name: 'повтор номера',
      input: { employeeId: 1, clientId: 1, copyIds: [31, 31] },
      field: 'copies',
      expected: 'Диск № 31 выбран дважды. Оставьте его в списке один раз.'
    },
    {
      name: 'диск уже на руках',
      input: { employeeId: 1, clientId: 1, copyIds: [8] },
      field: 'copies',
      expected: 'Диск № 8 сейчас на руках. Уберите его из списка или выберите другой.'
    },
    {
      name: 'диск уже в брони',
      input: { employeeId: 1, clientId: 1, copyIds: [19] },
      field: 'copies',
      expected: 'Диск № 19 уже забронирован. Уберите его из списка или выберите другой.'
    },
    {
      name: 'некорректный номер',
      input: { employeeId: 1, clientId: 1, copyIds: ['abc'] },
      field: 'copies',
      expected: 'Некорректный номер экземпляра. Уберите его из выбора.'
    },
    {
      name: 'неизвестный сотрудник',
      input: { employeeId: 999, clientId: 1, copyIds: [31] },
      field: 'employee',
      expected: 'Текущий сотрудник не найден в штате. Обновите страницу.'
    },
    {
      name: 'неактивный сотрудник',
      input: { employeeId: 16, clientId: 1, copyIds: [31] },
      field: 'employee',
      expected: 'Сотрудник неактивен и не может оформлять брони.'
    }
  ];

  for (const example of cases) {
    const data = clone();
    const snapshot = JSON.stringify(data);
    const result = app.createBooking(data, example.input, NOW);
    assert.equal(result.ok, false, example.name);
    if (example.field === 'copies') {
      assert.ok(result.errors.copies.includes(example.expected), `${example.name}: ${result.errors.copies}`);
    } else {
      assert.equal(result.errors[example.field], example.expected, example.name);
    }
    assert.equal(JSON.stringify(data), snapshot, `${example.name}: данные должны остаться прежними`);
    assert.equal(data.bookings.length, 46);
    assert.equal(data.bookingItems.length, 92);
    assert.equal(app.getCopyStatus(data, 31), 'free');
  }
});

test('несколько нарушений перечисляются сразу; пустой клиент и занятый диск вместе', () => {
  const data = clone();
  const snapshot = JSON.stringify(data);
  const result = app.createBooking(data, {
    employeeId: 1,
    clientId: '',
    copyIds: [19, 8, 31, 19]
  }, NOW);
  assert.equal(result.ok, false);
  assert.equal(result.errors.client, 'Выберите клиента из картотеки.');
  assert.equal(result.errors.copies.length, 3);
  assert.ok(result.errors.copies.some((message) => message.includes('№ 8')));
  assert.ok(result.errors.copies.some((message) => message.includes('№ 19 уже забронирован')));
  assert.ok(result.errors.copies.some((message) => message.includes('выбран дважды')));
  assert.equal(JSON.stringify(data), snapshot);
});

test('снимок localStorage: корректный принимается, повреждённый отклоняется', () => {
  const data = clone();
  const first = app.createBooking(data, { employeeId: 1, clientId: 1, copyIds: [17, 22] }, NOW);
  assert.equal(first.ok, true);
  const saved = {
    version: 1,
    bookings: app.cloneData(data.bookings),
    bookingItems: app.cloneData(data.bookingItems)
  };
  assert.equal(app.isValidSavedState(initial, saved), true);
  assert.equal(app.isValidSavedState(initial, { ...saved, version: 2 }), false);
  assert.equal(app.isValidSavedState(initial, { ...saved, bookings: saved.bookings.slice(0, -1) }), false);

  const duplicateOpen = app.cloneData(saved);
  duplicateOpen.bookingItems.push({
    bookingId: 104,
    copyId: 17,
    dailyPrice: 240,
    issuedAt: null,
    dueOn: null,
    returnedAt: null
  });
  assert.equal(app.isValidSavedState(initial, duplicateOpen), false, 'дубль открытого экземпляра');

  const changedOriginal = app.cloneData(saved);
  changedOriginal.bookingItems[0].returnedAt = null;
  assert.equal(app.isValidSavedState(initial, changedOriginal), false, 'исходные записи нельзя подменять');

  const badReference = app.cloneData(saved);
  badReference.bookings[badReference.bookings.length - 1].clientId = 777;
  assert.equal(app.isValidSavedState(initial, badReference), false);
});

test('склонение числительных и выборка последних броней', () => {
  assert.equal(app.pluralize(1, ['экземпляр', 'экземпляра', 'экземпляров']), 'экземпляр');
  assert.equal(app.pluralize(2, ['экземпляр', 'экземпляра', 'экземпляров']), 'экземпляра');
  assert.equal(app.pluralize(5, ['экземпляр', 'экземпляра', 'экземпляров']), 'экземпляров');
  assert.equal(app.pluralize(11, ['экземпляр', 'экземпляра', 'экземпляров']), 'экземпляров');
  assert.equal(app.pluralize(21, ['экземпляр', 'экземпляра', 'экземпляров']), 'экземпляр');
  assert.equal(app.pluralize(28, ['экземпляр', 'экземпляра', 'экземпляров']), 'экземпляров');

  const recent = app.getRecentBookings(initial, 4);
  assert.equal(recent.length, 4);
  assert.deepEqual(recent.map((row) => row.bookingId), [103, 102, 101, 42]);
  for (let i = 1; i < recent.length; i += 1) {
    assert.ok(Date.parse(recent[i - 1].bookedAt) >= Date.parse(recent[i].bookedAt));
  }
  const first = recent.find((row) => row.bookingId === 103);
  assert.equal(first.clientName, 'Дарья Лебедева');
  assert.equal(first.employeeName, 'М. Орлова');
  assert.deepEqual(first.items, [{ copyId: 48, title: 'Ночной рейс', status: 'on_hand' }]);
});
