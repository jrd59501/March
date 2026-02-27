(function () {
  // Returns today's date at 00:00, so day differences are accurate.
  function getTodayStart() {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }

  // Finds the next occurrence of a month/day (this year or next year).
  function getNextOccurrence(monthIndex, day) {
    const today = getTodayStart();
    let target = new Date(today.getFullYear(), monthIndex, day);

    if (target < today) {
      target = new Date(today.getFullYear() + 1, monthIndex, day);
    }

    return target;
  }

  // Converts target date into readable countdown text.
  function formatCountdown(targetDate) {
    const today = getTodayStart();
    const msPerDay = 24 * 60 * 60 * 1000;
    const diffDays = Math.round((targetDate - today) / msPerDay);

    if (diffDays === 0) {
      return 'Today';
    }

    if (diffDays === 1) {
      return '1 day';
    }

    return diffDays + ' days';
  }

  // Updates the "Countdown to March 1" label.
  function updateMarchStartCountdown() {
    const el = document.getElementById('marchStartCountdown');
    if (!el) {
      return;
    }

    const today = getTodayStart();
    // Hide this callout during March itself.
    if (today.getMonth() === 2) {
      const callout = el.closest('.countdown-callout');
      if (callout) {
        callout.style.display = 'none';
      }
      return;
    }

    const target = getNextOccurrence(2, 1);
    el.textContent = formatCountdown(target);
  }

  // Updates countdown pill for each holiday row.
  function updateHolidayCountdowns() {
    const nodes = document.querySelectorAll('[data-holiday-day]');

    nodes.forEach(function (node) {
      const day = Number(node.getAttribute('data-holiday-day'));
      if (!day || Number.isNaN(day)) {
        node.textContent = '-';
        return;
      }

      const target = getNextOccurrence(2, day);
      node.textContent = formatCountdown(target);
    });
  }

  function init() {
    updateMarchStartCountdown();
    updateHolidayCountdowns();
    initHolidaySorting();
  }

  // Adds client-side sorting for the holiday table.
  function initHolidaySorting() {
    const table = document.getElementById('holidayTable');
    if (!table) {
      return;
    }

    const tbody = table.querySelector('tbody');
    const sortButtons = document.querySelectorAll('.sort-btn');

    function sortRows(mode) {
      const rows = Array.from(tbody.querySelectorAll('tr'));
      rows.sort(function (a, b) {
        const dayA = Number(a.getAttribute('data-day'));
        const dayB = Number(b.getAttribute('data-day'));
        const nameA = a.getAttribute('data-name') || '';
        const nameB = b.getAttribute('data-name') || '';

        if (mode === 'date-asc') return dayA - dayB;
        if (mode === 'date-desc') return dayB - dayA;
        if (mode === 'name-asc') return nameA.localeCompare(nameB);
        if (mode === 'name-desc') return nameB.localeCompare(nameA);
        return 0;
      });

      rows.forEach(function (row) {
        tbody.appendChild(row);
      });
    }

    sortButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const mode = button.getAttribute('data-sort');
        sortRows(mode);

        sortButtons.forEach(function (btn) {
          btn.classList.remove('is-active');
        });
        button.classList.add('is-active');
      });
    });
  }

  window.addEventListener('DOMContentLoaded', init);
})();
