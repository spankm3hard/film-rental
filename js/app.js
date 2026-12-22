/* «Кадр» — логика рабочего места приёмщика (ДЗ 8).
 *
 * Файл работает в двух режимах:
 *   1) в браузере — рисует каталог, журнал и отчёт, обрабатывает форму;
 *   2) в Node.js — экспортирует чистые функции для модульных тестов.
 *
 * Данные меняются только в памяти браузера. PostgreSQL не затрагивается.
 * Дополнительно новые брони и позиции сохраняются в localStorage, если он доступен.
 */

(function (global) {
  'use strict';

  const CURRENT_EMPLOYEE_ID = 1;
  const STORAGE_KEY = 'kadr.rental.v1';
  const REPORT_START = '2026-11-01T00:00:00+03:00';
  const REPORT_END = '2026-12-01T00:00:00+03:00';

  const COPY_STATUS_LABELS = Object.freeze({
    free: 'Свободен',
    reserved: 'В брони',
    on_hand: 'На руках'
  });

  const ITEM_STATUS_LABELS = Object.freeze({
    reserved: 'В брони',
    on_hand: 'На руках',
    returned: 'Возвращён'
  });

  /* ------------------------------------------------------------------ */
  /* Чистая модель данных                                                */
  /* ------------------------------------------------------------------ */

  function cloneData(data) {
    return JSON.parse(JSON.stringify(data));
  }

  function getItemStatus(item) {
    if (item.returnedAt !== null && item.returnedAt !== undefined) {
      return 'returned';
    }
    if (item.issuedAt !== null && item.issuedAt !== undefined) {
      return 'on_hand';
    }
    return 'reserved';
  }

  /**
   * Статус экземпляра вычисляется по открытым позициям броней.
   * returnedAt === null означает, что позиция ещё не закрыта.
   * Открытая выданная позиция важнее открытой брони.
   */
  function getCopyStatus(data, copyId) {
    let reserved = false;
    for (const item of data.bookingItems) {
      if (item.copyId !== copyId) {
        continue;
      }
      if (item.returnedAt !== null && item.returnedAt !== undefined) {
        continue;
      }
      if (item.issuedAt !== null && item.issuedAt !== undefined) {
        return 'on_hand';
      }
      reserved = true;
    }
    return reserved ? 'reserved' : 'free';
  }

  function getCopyStatusCounts(data) {
    const counts = { all: data.copies.length, free: 0, reserved: 0, on_hand: 0 };
    for (const copy of data.copies) {
      counts[getCopyStatus(data, copy.copyId)] += 1;
    }
    return counts;
  }

  function normalizeSearch(value) {
    return String(value || '')
      .trim()
      .toLowerCase()
      .replace(/ё/g, 'е');
  }

  /**
   * Поиск по названию фильма или номеру экземпляра + фильтр по статусу.
   * Результат всегда отсортирован по copy_id — как в SQL-запросе каталога.
   */
  function filterCopies(data, options) {
    const settings = options || {};
    const query = String(settings.query || '').trim();
    const term = normalizeSearch(query);
    const numberTerm = query.replace(/[№\s]/g, '');
    const byNumber = term !== '' && /^\d+$/.test(numberTerm);
    const status = ['all', 'free', 'reserved', 'on_hand'].includes(settings.status)
      ? settings.status
      : 'all';
    const filmsById = new Map(data.films.map((film) => [film.filmId, film]));

    return data.copies
      .filter((copy) => {
        if (status !== 'all' && getCopyStatus(data, copy.copyId) !== status) {
          return false;
        }
        if (term === '') {
          return true;
        }
        const film = filmsById.get(copy.filmId);
        const title = normalizeSearch(film ? film.title : '');
        if (title.includes(term)) {
          return true;
        }
        return byNumber && (
          String(copy.copyId).includes(numberTerm)
          || String(copy.copyId) === String(Number(numberTerm))
        );
      })
      .slice()
      .sort((a, b) => a.copyId - b.copyId);
  }

  /**
   * Проверяет все правила до изменения массивов.
   * Возвращает ошибки по полям, ничего не мутируя.
   */
  function validateBooking(data, input) {
    const draft = input || {};
    const errors = { employee: null, client: null, copies: [] };

    const rawEmployeeId = draft.employeeId === undefined
      ? CURRENT_EMPLOYEE_ID
      : draft.employeeId;
    const employeeId = Number(rawEmployeeId);
    const employee = Number.isInteger(employeeId)
      ? data.employees.find((row) => row.employeeId === employeeId)
      : null;
    if (!employee) {
      errors.employee = 'Текущий сотрудник не найден в штате. Обновите страницу.';
    } else if (!employee.isActive) {
      errors.employee = 'Сотрудник неактивен и не может оформлять брони.';
    }

    const rawClient = draft.clientId;
    const clientMissing = rawClient === '' || rawClient === null || rawClient === undefined;
    const clientId = clientMissing ? null : Number(rawClient);
    const client = Number.isInteger(clientId)
      ? data.clients.find((row) => row.clientId === clientId)
      : null;
    if (clientMissing) {
      errors.client = 'Выберите клиента из картотеки.';
    } else if (!client) {
      errors.client = 'Клиент не найден в картотеке. Выберите другого.';
    }

    const rawCopyIds = Array.isArray(draft.copyIds) ? draft.copyIds : [];
    const seen = new Set();
    if (rawCopyIds.length === 0) {
      errors.copies.push('Выберите хотя бы один диск в каталоге.');
    } else {
      for (const rawId of rawCopyIds) {
        const id = Number(rawId);
        if (!Number.isInteger(id) || id <= 0) {
          errors.copies.push('Некорректный номер экземпляра. Уберите его из выбора.');
          continue;
        }
        if (seen.has(id)) {
          errors.copies.push(`Диск № ${id} выбран дважды. Оставьте его в списке один раз.`);
          continue;
        }
        seen.add(id);
        const copyExists = data.copies.some((copy) => copy.copyId === id);
        if (!copyExists) {
          errors.copies.push(`Диск № ${id} не найден в каталоге. Уберите его из списка.`);
          continue;
        }
        const status = getCopyStatus(data, id);
        if (status === 'reserved') {
          errors.copies.push(`Диск № ${id} уже забронирован. Уберите его из списка или выберите другой.`);
        } else if (status === 'on_hand') {
          errors.copies.push(`Диск № ${id} сейчас на руках. Уберите его из списка или выберите другой.`);
        }
      }
    }

    return {
      ok: !errors.employee && !errors.client && errors.copies.length === 0,
      errors,
      normalized: {
        employeeId: employee ? employee.employeeId : null,
        clientId: client ? client.clientId : null,
        copyIds: Array.from(seen).sort((a, b) => a - b)
      }
    };
  }

  /**
   * Создаёт шапку брони и по одной связанной позиции на каждый выбранный диск.
   * При ошибке не меняет data и не расходует номер следующей брони.
   * Вызывающий код передаёт now (Date или строку) — удобно для тестов.
   */
  function createBooking(data, input, now) {
    const check = validateBooking(data, input);
    if (!check.ok) {
      return { ok: false, errors: check.errors };
    }

    const bookedAt = now === undefined ? new Date() : new Date(now);
    if (Number.isNaN(bookedAt.getTime())) {
      return {
        ok: false,
        errors: { employee: null, client: null, copies: [], form: 'Не удалось определить дату оформления.' }
      };
    }

    const nextId = data.bookings.reduce(
      (max, booking) => Math.max(max, Number(booking.bookingId) || 0),
      0
    ) + 1;
    const copiesById = new Map(data.copies.map((copy) => [copy.copyId, copy]));
    const copyIds = check.normalized.copyIds.slice().sort((a, b) => a - b);
    const booking = {
      bookingId: nextId,
      clientId: check.normalized.clientId,
      employeeId: check.normalized.employeeId,
      bookedAt: bookedAt.toISOString()
    };
    const items = copyIds.map((copyId) => ({
      bookingId: nextId,
      copyId,
      dailyPrice: copiesById.get(copyId).rentalPrice,
      issuedAt: null,
      dueOn: null,
      returnedAt: null
    }));

    // Обе операции выполняются только после успешной проверки.
    data.bookings.push(booking);
    data.bookingItems.push(...items);
    return { ok: true, booking, items };
  }

  /**
   * Отчёт 1 из sql/reports.sql: ноябрь 2026, группировка по сотруднику,
   * HAVING COUNT(*) >= 5. Начало периода включается, конец — исключается.
   */
  function getNovemberReport(data) {
    const start = Date.parse(REPORT_START);
    const end = Date.parse(REPORT_END);
    const counts = new Map();
    for (const booking of data.bookings) {
      const moment = Date.parse(booking.bookedAt);
      if (!Number.isFinite(moment) || moment < start || moment >= end) {
        continue;
      }
      counts.set(booking.employeeId, (counts.get(booking.employeeId) || 0) + 1);
    }
    const employeesById = new Map(data.employees.map((row) => [row.employeeId, row]));
    const rows = [];
    for (const [employeeId, count] of counts.entries()) {
      if (count >= 5) {
        const employee = employeesById.get(employeeId);
        rows.push({
          monthStart: '2026-11-01',
          employeeId,
          displayName: employee ? employee.displayName : '—',
          bookingsCount: count
        });
      }
    }
    rows.sort((a, b) => (
      String(a.monthStart).localeCompare(String(b.monthStart))
      || b.bookingsCount - a.bookingsCount
      || a.displayName.localeCompare(b.displayName, 'ru')
    ));
    return rows;
  }

  /** Последние брони для журнала: сортировка по времени, затем по номеру. */
  function getRecentBookings(data, limit) {
    const size = Number.isInteger(limit) && limit > 0 ? limit : 4;
    const clientsById = new Map(data.clients.map((row) => [row.clientId, row]));
    const employeesById = new Map(data.employees.map((row) => [row.employeeId, row]));
    const filmsById = new Map(data.films.map((row) => [row.filmId, row]));
    const copiesById = new Map(data.copies.map((row) => [row.copyId, row]));

    return data.bookings
      .slice()
      .sort((a, b) => (
        Date.parse(b.bookedAt) - Date.parse(a.bookedAt) || b.bookingId - a.bookingId
      ))
      .slice(0, size)
      .map((booking) => {
        const client = clientsById.get(booking.clientId);
        const employee = employeesById.get(booking.employeeId);
        const items = data.bookingItems
          .filter((item) => item.bookingId === booking.bookingId)
          .slice()
          .sort((a, b) => a.copyId - b.copyId)
          .map((item) => {
            const copy = copiesById.get(item.copyId);
            const film = copy ? filmsById.get(copy.filmId) : null;
            return {
              copyId: item.copyId,
              title: film ? film.title : '—',
              status: getItemStatus(item)
            };
          });
        return {
          bookingId: booking.bookingId,
          bookedAt: booking.bookedAt,
          clientName: client ? client.fullName : 'Клиент не найден',
          employeeName: employee ? employee.displayName : '—',
          items
        };
      });
  }

  function pluralize(count, forms) {
    const absolute = Math.abs(Number(count));
    const lastTwo = absolute % 100;
    const lastOne = absolute % 10;
    if (lastTwo > 10 && lastTwo < 20) {
      return forms[2];
    }
    if (lastOne === 1) {
      return forms[0];
    }
    if (lastOne >= 2 && lastOne <= 4) {
      return forms[1];
    }
    return forms[2];
  }

  /**
   * Проверяет снимок из localStorage: исходные записи должны сохраниться,
   * новые — быть корректными бронями на свободные ранее экземпляры.
   */
  function isValidSavedState(base, saved) {
    if (!saved || saved.version !== 1 || !Array.isArray(saved.bookings) || !Array.isArray(saved.bookingItems)) {
      return false;
    }
    if (saved.bookings.length < base.bookings.length || saved.bookingItems.length < base.bookingItems.length) {
      return false;
    }
    for (let i = 0; i < base.bookings.length; i += 1) {
      const original = base.bookings[i];
      const current = saved.bookings[i];
      if (!current || current.bookingId !== original.bookingId || current.bookedAt !== original.bookedAt
        || current.clientId !== original.clientId || current.employeeId !== original.employeeId) {
        return false;
      }
    }
    for (let i = 0; i < base.bookingItems.length; i += 1) {
      const original = base.bookingItems[i];
      const current = saved.bookingItems[i];
      if (!current || current.bookingId !== original.bookingId || current.copyId !== original.copyId
        || current.returnedAt !== original.returnedAt || current.issuedAt !== original.issuedAt) {
        return false;
      }
    }

    const employeeIds = new Set(base.employees.filter((row) => row.isActive).map((row) => row.employeeId));
    const clientIds = new Set(base.clients.map((row) => row.clientId));
    const copyIds = new Set(base.copies.map((row) => row.copyId));
    const bookingIds = new Set(base.bookings.map((row) => row.bookingId));
    const itemKeys = new Set(base.bookingItems.map((row) => `${row.bookingId}:${row.copyId}`));
    const openCopies = new Set(
      base.bookingItems.filter((row) => row.returnedAt === null).map((row) => row.copyId)
    );

    for (const booking of saved.bookings.slice(base.bookings.length)) {
      if (!booking || !Number.isInteger(booking.bookingId) || booking.bookingId <= 0
        || bookingIds.has(booking.bookingId) || !clientIds.has(booking.clientId)
        || !employeeIds.has(booking.employeeId) || !Number.isFinite(Date.parse(booking.bookedAt))) {
        return false;
      }
      bookingIds.add(booking.bookingId);
    }
    for (const item of saved.bookingItems.slice(base.bookingItems.length)) {
      if (!item || !bookingIds.has(item.bookingId) || !copyIds.has(item.copyId)
        || !Number.isFinite(Number(item.dailyPrice)) || Number(item.dailyPrice) <= 0
        || item.issuedAt !== null || item.dueOn !== null || item.returnedAt !== null) {
        return false;
      }
      const key = `${item.bookingId}:${item.copyId}`;
      if (itemKeys.has(key) || openCopies.has(item.copyId)) {
        return false;
      }
      itemKeys.add(key);
      openCopies.add(item.copyId);
    }
    return true;
  }

  const api = {
    CURRENT_EMPLOYEE_ID,
    STORAGE_KEY,
    COPY_STATUS_LABELS,
    ITEM_STATUS_LABELS,
    cloneData,
    getItemStatus,
    getCopyStatus,
    getCopyStatusCounts,
    filterCopies,
    validateBooking,
    createBooking,
    getNovemberReport,
    getRecentBookings,
    pluralize,
    isValidSavedState
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
    return;
  }

  if (typeof document === 'undefined') {
    return;
  }

  /* ------------------------------------------------------------------ */
  /* Браузерный интерфейс                                               */
  /* ------------------------------------------------------------------ */

  function init() {
    const initialData = global.RENTAL_DATA;
    const $ = (id) => document.getElementById(id);

    const dom = {
      todayLabel: $('today-label'),
      statFree: $('stat-free'),
      statReserved: $('stat-reserved'),
      statOnHand: $('stat-on-hand'),
      catalogTotal: $('catalog-total'),
      catalogSearch: $('catalog-search'),
      clearSearch: $('clear-search'),
      resetFilters: $('reset-filters'),
      resultsSummary: $('results-summary'),
      catalogGrid: $('catalog-grid'),
      catalogEmpty: $('catalog-empty'),
      emptyReset: $('empty-reset'),
      filterButtons: Array.from(document.querySelectorAll('.filter-chip')),
      countAll: $('count-all'),
      countFree: $('count-free'),
      countReserved: $('count-reserved'),
      countOnHand: $('count-on-hand'),
      form: $('booking-form'),
      clientSelect: $('client-select'),
      clientDetails: $('client-details'),
      clientError: $('client-error'),
      selectedCount: $('selected-count'),
      selectedCopies: $('selected-copies'),
      copiesError: $('copies-error'),
      feedback: $('form-feedback'),
      submitBooking: $('submit-booking'),
      journalList: $('journal-list'),
      reportList: $('report-list'),
      resetDemo: $('reset-demo')
    };

    if (!initialData) {
      dom.feedback.innerHTML = '<div class="feedback" role="alert"><strong>Не удалось загрузить данные.</strong><span>Проверьте, что рядом с index.html есть файл js/data.js.</span></div>';
      dom.journalList.innerHTML = '<p class="journal-empty">Данные журнала недоступны.</p>';
      dom.reportList.innerHTML = '<p class="report-empty">Данные отчёта недоступны.</p>';
      return;
    }

    let pristine = cloneData(initialData);
    let data = cloneData(initialData);
    let restoredFromStorage = false;
    try {
      const raw = global.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (isValidSavedState(pristine, saved)) {
          data.bookings = saved.bookings;
          data.bookingItems = saved.bookingItems;
          restoredFromStorage = true;
        } else {
          global.localStorage.removeItem(STORAGE_KEY);
        }
      }
    } catch (error) {
      // localStorage может быть недоступен (приватный режим, file://, политика).
      // Основной сценарий от этого не зависит.
    }

    const ui = {
      query: '',
      filter: 'all',
      selected: new Set(),
      lastCreatedId: restoredFromStorage && data.bookings.length > pristine.bookings.length
        ? data.bookings[data.bookings.length - 1].bookingId
        : null
    };

    const filmsById = new Map(data.films.map((film) => [film.filmId, film]));
    const employeesById = new Map(data.employees.map((employee) => [employee.employeeId, employee]));
    const clientsById = new Map(data.clients.map((client) => [client.clientId, client]));
    const copiesById = new Map(data.copies.map((copy) => [copy.copyId, copy]));
    const currentEmployee = employeesById.get(CURRENT_EMPLOYEE_ID);
    if (currentEmployee) {
      $('current-employee').textContent = currentEmployee.displayName;
    }

    const priceFormatter = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });
    const safeNumber = (value) => (Number.isFinite(Number(value)) ? Number(value) : 0);

    function escapeHtml(value) {
      return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function formatNumber(value) {
      return priceFormatter.format(safeNumber(value));
    }

    function formatDateTime(iso) {
      const date = new Date(iso);
      if (Number.isNaN(date.getTime())) {
        return '—';
      }
      const parts = {};
      const formatter = new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23',
        timeZone: 'Europe/Moscow'
      });
      for (const part of formatter.formatToParts(date)) {
        parts[part.type] = part.value;
      }
      return `${parts.day}.${parts.month}.${parts.year}, ${parts.hour}:${parts.minute}`;
    }

    function formatToday(date) {
      try {
        const raw = new Intl.DateTimeFormat('ru-RU', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          timeZone: 'Europe/Moscow'
        }).format(date).replace(' г.', '');
        return raw.charAt(0).toUpperCase() + raw.slice(1);
      } catch (error) {
        return 'сегодня';
      }
    }

    dom.todayLabel.textContent = formatToday(new Date());

    /* ---------------- уведомления и ошибки формы ---------------- */

    function clearFieldErrors(preserveFeedback) {
      dom.clientError.hidden = true;
      dom.clientError.textContent = '';
      dom.clientSelect.removeAttribute('aria-invalid');
      dom.copiesError.hidden = true;
      dom.copiesError.innerHTML = '';
      dom.selectedCopies.removeAttribute('aria-invalid');
      dom.selectedCopies.removeAttribute('aria-errormessage');
      if (!preserveFeedback || !dom.feedback.querySelector('.receipt')) {
        dom.feedback.innerHTML = '';
      }
    }

    function showFailure(errors) {
      if (errors.client) {
        dom.clientError.textContent = errors.client;
        dom.clientError.hidden = false;
        dom.clientSelect.setAttribute('aria-invalid', 'true');
      }
      if (errors.copies && errors.copies.length) {
        dom.copiesError.innerHTML = errors.copies
          .map((message) => `<span>${escapeHtml(message)}</span>`)
          .join('');
        dom.copiesError.hidden = false;
        dom.selectedCopies.setAttribute('aria-invalid', 'true');
        dom.selectedCopies.setAttribute('aria-errormessage', 'copies-error');
      }
      const detail = errors.employee || errors.form || 'Исправьте отмеченные поля. Данные не изменились.';
      dom.feedback.innerHTML = '<div class="feedback feedback--error" role="alert" tabindex="-1"><strong>Бронь не оформлена</strong><span>'
        + escapeHtml(detail) + '</span></div>';

      if (errors.client) {
        dom.clientSelect.focus({ preventScroll: true });
        dom.clientSelect.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else if (errors.copies && errors.copies.length) {
        dom.selectedCopies.focus({ preventScroll: true });
        dom.selectedCopies.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      } else {
        const alert = dom.feedback.querySelector('.feedback');
        if (alert) {
          alert.focus({ preventScroll: true });
          alert.scrollIntoView({ block: 'center', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        }
      }
    }

    function prefersReducedMotion() {
      return typeof global.matchMedia === 'function'
        && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }

    function showSuccess(result) {
      const booking = result.booking;
      const client = clientsById.get(booking.clientId);
      const items = data.bookingItems
        .filter((item) => item.bookingId === booking.bookingId)
        .slice()
        .sort((a, b) => a.copyId - b.copyId);
      const rows = items.map((item) => {
        const copy = copiesById.get(item.copyId);
        const film = copy ? filmsById.get(copy.filmId) : null;
        const status = getItemStatus(item);
        return '<li>'
          + `<span class="receipt__num">№ ${item.copyId}</span>`
          + `<span class="receipt__film">${escapeHtml(film ? film.title : '—')}</span>`
          + `<span class="status-badge status-badge--${status}"><span class="status-badge__dot" aria-hidden="true"></span>${ITEM_STATUS_LABELS[status]}</span>`
          + '</li>';
      }).join('');
      dom.feedback.innerHTML = '<div class="receipt" role="status">'
        + '<div class="receipt__top">'
        + '<span class="receipt__icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5.5 12.5 4.2 4.1L18.8 7.4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
        + `<div><p class="receipt__eyebrow">Готово</p><h3 class="receipt__title" tabindex="-1">Бронь № ${booking.bookingId} оформлена</h3></div>`
        + '</div>'
        + `<p class="receipt__client"><span>Клиент</span><strong>${escapeHtml(client ? client.fullName : '—')}</strong></p>`
        + `<ul class="receipt__items">${rows}</ul>`
        + '<p class="receipt__hint">Экземпляры отмечены в каталоге как «В брони». Отчёт за ноябрь не изменился: бронь оформлена в декабре.</p>'
        + '</div>';
      const title = dom.feedback.querySelector('.receipt__title');
      if (title) {
        title.focus({ preventScroll: true });
        dom.feedback.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    }

    /* ---------------- сохранение необязательного состояния ---------------- */

    function persistState() {
      try {
        global.localStorage.setItem(STORAGE_KEY, JSON.stringify({
          version: 1,
          bookings: data.bookings,
          bookingItems: data.bookingItems
        }));
      } catch (error) {
        // Без localStorage бронь живёт до перезагрузки — это допустимый режим.
      }
    }

    /* ---------------- отрисовка ---------------- */

    function renderStats() {
      const counts = getCopyStatusCounts(data);
      dom.statFree.textContent = String(counts.free);
      dom.statReserved.textContent = String(counts.reserved);
      dom.statOnHand.textContent = String(counts.on_hand);
      dom.catalogTotal.textContent = `${counts.all} ${pluralize(counts.all, ['экземпляр', 'экземпляра', 'экземпляров'])}`;
      dom.countAll.textContent = String(counts.all);
      dom.countFree.textContent = String(counts.free);
      dom.countReserved.textContent = String(counts.reserved);
      dom.countOnHand.textContent = String(counts.on_hand);
    }

    function updateFilterButtons() {
      for (const button of dom.filterButtons) {
        const active = button.dataset.filter === ui.filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', active ? 'true' : 'false');
      }
    }

    function copyCardHtml(copy) {
      const film = filmsById.get(copy.filmId);
      const status = getCopyStatus(data, copy.copyId);
      const selected = ui.selected.has(copy.copyId);
      const title = film ? film.title : 'Без названия';
      const ariaLabel = `Экземпляр № ${copy.copyId}, ${title}, статус: ${COPY_STATUS_LABELS[status]}`;
      const meta = film
        ? `${film.releaseYear} · ${escapeHtml(film.genre)} · ${film.durationMin} мин`
        : 'данные фильма не найдены';
      return `<label class="copy-card${selected ? ' is-selected' : ''}" data-copy-id="${copy.copyId}" data-status="${status}">`
        + `<input class="copy-card__input" type="checkbox" data-copy-id="${copy.copyId}" ${selected ? 'checked' : ''} aria-label="${escapeHtml(ariaLabel)}">`
        + '<span class="copy-card__tick" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m5.5 12.5 4.2 4.1L18.8 7.4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>'
        + '<span class="copy-card__body">'
        + `<span class="copy-card__head"><span class="copy-card__number">№ ${copy.copyId}</span><span class="status-badge status-badge--${status}"><span class="status-badge__dot" aria-hidden="true"></span>${COPY_STATUS_LABELS[status]}</span></span>`
        + `<span class="copy-card__title">${escapeHtml(title)}</span>`
        + `<span class="copy-card__meta">${meta}</span>`
        + `<span class="copy-card__details"><span>${escapeHtml(copy.mediaType)}</span><span aria-hidden="true">·</span><span class="copy-card__price">${escapeHtml(formatNumber(copy.rentalPrice))} ₽ / сутки</span></span>`
        + '</span></label>';
    }

    function renderCatalog(options) {
      const settings = options || {};
      const visible = filterCopies(data, { query: ui.query, status: ui.filter });
      const total = data.copies.length;
      dom.resultsSummary.textContent = `Показано ${visible.length} из ${total}`;
      dom.clearSearch.hidden = ui.query === '';
      dom.resetFilters.hidden = ui.query.trim() === '' && ui.filter === 'all';
      dom.catalogGrid.innerHTML = visible.map(copyCardHtml).join('');
      dom.catalogGrid.hidden = visible.length === 0;
      dom.catalogEmpty.hidden = visible.length !== 0;
      updateFilterButtons();
      if (Number.isInteger(settings.focusCopyId)) {
        const input = dom.catalogGrid.querySelector(`input[data-copy-id="${settings.focusCopyId}"]`);
        if (input) {
          input.focus({ preventScroll: true });
        }
      }
    }

    function renderSelectedCopies() {
      const ids = Array.from(ui.selected).sort((a, b) => a - b);
      dom.selectedCount.textContent = String(ids.length);
      dom.selectedCount.setAttribute('aria-label', `Выбрано дисков: ${ids.length}`);
      if (ids.length === 0) {
        dom.selectedCopies.innerHTML = '<p class="selected-empty">Пока пусто — отметьте диски в каталоге слева.</p>';
        return;
      }
      dom.selectedCopies.innerHTML = '<ul class="selected-list">' + ids.map((id) => {
        const copy = copiesById.get(id);
        const film = copy ? filmsById.get(copy.filmId) : null;
        const title = film ? film.title : 'Без названия';
        return '<li class="selected-chip">'
          + `<span class="selected-chip__num">№ ${id}</span>`
          + `<span class="selected-chip__title">${escapeHtml(title)}</span>`
          + `<button class="chip-remove" type="button" data-remove-copy="${id}" aria-label="Убрать диск № ${id} из брони">`
          + '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 7 10 10M17 7 7 17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
          + '</button></li>';
      }).join('') + '</ul>';
    }

    function renderClientDetails() {
      const client = clientsById.get(Number(dom.clientSelect.value));
      dom.clientSelect.classList.toggle('is-placeholder', !dom.clientSelect.value);
      if (!client) {
        dom.clientDetails.hidden = true;
        dom.clientDetails.textContent = '';
        return;
      }
      dom.clientDetails.textContent = `${client.phone} · ${client.email || 'email не указан'}`;
      dom.clientDetails.hidden = false;
    }

    function renderReport() {
      const rows = getNovemberReport(data);
      if (rows.length === 0) {
        dom.reportList.innerHTML = '<p class="report-empty">За ноябрь 2026 никто из сотрудников не оформил пять и более броней. Проверьте период или порог отбора.</p>';
        return;
      }
      const max = Math.max(...rows.map((row) => row.bookingsCount), 1);
      dom.reportList.innerHTML = '<ol class="report-rows">' + rows.map((row, index) => {
        const width = Math.max(6, Math.round((row.bookingsCount / max) * 100));
        const noun = pluralize(row.bookingsCount, ['бронь', 'брони', 'броней']);
        return `<li class="report-row" data-employee-id="${row.employeeId}">`
          + '<div class="report-row__top">'
          + `<div class="report-row__person"><span class="report-row__rank" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><span class="report-row__name">${escapeHtml(row.displayName)}</span></div>`
          + `<div class="report-row__value"><strong>${row.bookingsCount}</strong><span>${noun}</span></div>`
          + '</div>'
          + `<div class="report-row__track" aria-hidden="true"><span class="report-row__bar" style="--bar-width: ${width}%"></span></div>`
          + '</li>';
      }).join('') + '</ol>';
    }

    function renderJournal() {
      const recent = getRecentBookings(data, 4);
      if (recent.length === 0) {
        dom.journalList.innerHTML = '<p class="journal-empty">Броней пока нет. Оформите первую — она появится здесь.</p>';
        return;
      }
      dom.journalList.innerHTML = recent.map((booking) => {
        const isNew = booking.bookingId === ui.lastCreatedId;
        const items = booking.items.length
          ? '<ul class="journal-copies">' + booking.items.map((item) => (
            '<li class="journal-copy">'
              + `<span class="journal-copy__num">№ ${item.copyId}</span>`
              + `<span class="journal-copy__title">${escapeHtml(item.title)}</span>`
              + `<span class="status-badge status-badge--${item.status}"><span class="status-badge__dot" aria-hidden="true"></span>${ITEM_STATUS_LABELS[item.status]}</span>`
              + '</li>'
          )).join('') + '</ul>'
          : '<p class="journal-empty">Позиции не найдены.</p>';
        return `<article class="journal-item${isNew ? ' is-new' : ''}" data-booking-id="${booking.bookingId}">`
          + '<div class="journal-item__head">'
          + `<div class="journal-item__id-wrap"><p class="journal-item__id">Бронь № ${booking.bookingId}</p>${isNew ? '<span class="journal-item__flag">новая</span>' : ''}</div>`
          + `<time class="journal-item__date" datetime="${escapeHtml(booking.bookedAt)}">${escapeHtml(formatDateTime(booking.bookedAt))}</time>`
          + '</div>'
          + `<div class="journal-item__who"><span class="journal-item__client">${escapeHtml(booking.clientName)}</span><span class="journal-item__employee">оформитель: ${escapeHtml(booking.employeeName)}</span></div>`
          + items
          + '</article>';
      }).join('');
    }

    function renderAll() {
      renderStats();
      renderCatalog();
      renderSelectedCopies();
      renderReport();
      renderJournal();
    }

    /* ---------------- действия ---------------- */

    function resetSearchAndFilter(options) {
      const settings = options || {};
      ui.query = '';
      ui.filter = 'all';
      dom.catalogSearch.value = '';
      renderCatalog();
      if (settings.focus !== false) {
        dom.catalogSearch.focus({ preventScroll: true });
      }
    }

    function resetDemo() {
      data = cloneData(pristine);
      ui.query = '';
      ui.filter = 'all';
      ui.selected.clear();
      ui.lastCreatedId = null;
      try {
        global.localStorage.removeItem(STORAGE_KEY);
      } catch (error) {
        // ignore
      }
      dom.catalogSearch.value = '';
      dom.clientSelect.value = '';
      clearFieldErrors(false);
      renderClientDetails();
      renderAll();
      dom.feedback.innerHTML = '<div class="feedback feedback--info" role="status" tabindex="-1"><strong>Демо-данные восстановлены</strong><span>Вернули 28 экземпляров, исходные брони и ноябрьский отчёт.</span></div>';
    }

    function handleSubmit(event) {
      event.preventDefault();
      clearFieldErrors(false);

      const clientId = dom.clientSelect.value === '' ? null : Number(dom.clientSelect.value);
      const result = createBooking(data, {
        employeeId: CURRENT_EMPLOYEE_ID,
        clientId,
        copyIds: Array.from(ui.selected)
      }, new Date());

      if (!result.ok) {
        showFailure(result.errors);
        return;
      }

      // Успех: форма очищается, массивы уже содержат шапку и все позиции.
      ui.selected.clear();
      ui.lastCreatedId = result.booking.bookingId;
      // После брони показываем полный каталог по статусам, сохраняя поисковый запрос.
      ui.filter = 'all';
      dom.clientSelect.value = '';
      persistState();
      clearFieldErrors(false);
      renderClientDetails();
      renderAll();
      showSuccess(result);
    }

    function populateClients() {
      const sorted = data.clients.slice().sort((a, b) => a.fullName.localeCompare(b.fullName, 'ru'));
      dom.clientSelect.innerHTML = '<option value="">Выберите клиента</option>' + sorted.map((client) => (
        `<option value="${client.clientId}">${escapeHtml(client.fullName)}</option>`
      )).join('');
      dom.clientSelect.value = '';
      dom.clientSelect.classList.add('is-placeholder');
    }

    function bindEvents() {
      dom.catalogSearch.addEventListener('input', () => {
        ui.query = dom.catalogSearch.value;
        renderCatalog();
      });

      dom.clearSearch.addEventListener('click', () => {
        ui.query = '';
        dom.catalogSearch.value = '';
        renderCatalog();
        dom.catalogSearch.focus({ preventScroll: true });
      });

      dom.resetFilters.addEventListener('click', () => resetSearchAndFilter());
      dom.emptyReset.addEventListener('click', () => resetSearchAndFilter());

      for (const button of dom.filterButtons) {
        button.addEventListener('click', () => {
          ui.filter = button.dataset.filter;
          renderCatalog();
        });
      }

      dom.catalogGrid.addEventListener('change', (event) => {
        const input = event.target.closest('input.copy-card__input');
        if (!input) {
          return;
        }
        const copyId = Number(input.dataset.copyId);
        if (input.checked) {
          ui.selected.add(copyId);
        } else {
          ui.selected.delete(copyId);
        }
        clearFieldErrors(true);
        renderSelectedCopies();
        renderCatalog({ focusCopyId: copyId });
      });

      dom.selectedCopies.addEventListener('click', (event) => {
        const button = event.target.closest('[data-remove-copy]');
        if (!button) {
          return;
        }
        const copyId = Number(button.dataset.removeCopy);
        ui.selected.delete(copyId);
        clearFieldErrors(true);
        renderSelectedCopies();
        renderCatalog({ focusCopyId: copyId });
        if (!document.activeElement || document.activeElement === document.body) {
          dom.catalogSearch.focus({ preventScroll: true });
        }
      });

      dom.clientSelect.addEventListener('change', () => {
        clearFieldErrors(true);
        renderClientDetails();
      });

      dom.form.addEventListener('submit', handleSubmit);
      dom.resetDemo.addEventListener('click', resetDemo);
    }

    populateClients();
    renderClientDetails();
    bindEvents();
    renderAll();
    dom.submitBooking.disabled = false;

    // Необязательная точка входа для отладки в консоли браузера.
    global.KadrApp = {
      getState() {
        return cloneData({ bookings: data.bookings, bookingItems: data.bookingItems });
      },
      resetDemo
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})(typeof window !== 'undefined' ? window : globalThis);
