// ===== Calendar State =====
let currentYear = new Date().getFullYear();
let currentMonth = new Date().getMonth();

const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];
const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

// Event data keyed by "YYYY-MM-DD"
const CALENDAR_EVENTS = {
  [`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}-${String(new Date().getDate()).padStart(2,'0')}`]: [
    { title: 'Math Tutoring', type: 'purple', time: '3:00 PM' },
  ],
  [`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}-${String(new Date().getDate()+1).padStart(2,'0')}`]: [
    { title: 'Algebra Quiz', type: 'amber', time: 'Due 11:59 PM' },
  ],
  [`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}-05`]: [
    { title: 'Chemistry Lab', type: 'cyan', time: '2:00 PM' },
  ],
  [`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}-08`]: [
    { title: 'Group Study', type: 'green', time: '5:00 PM' },
    { title: 'Physics Quiz', type: 'amber', time: 'Due 11:59 PM' },
  ],
  [`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}-12`]: [
    { title: 'English Essay Due', type: 'amber', time: 'Due 11:59 PM' },
    { title: 'Tutoring — Prof. Lee', type: 'purple', time: '4:00 PM' },
  ],
  [`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}-15`]: [
    { title: 'Mid-term Review', type: 'purple', time: '1:00 PM' },
  ],
  [`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}-18`]: [
    { title: 'History Test', type: 'amber', time: '10:00 AM' },
  ],
  [`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}-22`]: [
    { title: 'Science Fair', type: 'green', time: '9:00 AM' },
  ],
  [`${new Date().getFullYear()}-${String(new Date().getMonth()+1).padStart(2,'0')}-25`]: [
    { title: 'Parent-Teacher Conference', type: 'cyan', time: '3:00 PM' },
  ],
};

function pad(n) { return String(n).padStart(2, '0'); }

function getDateKey(year, month, day) {
  return `${year}-${pad(month + 1)}-${pad(day)}`;
}

function renderCalendar() {
  const year = currentYear;
  const month = currentMonth;

  document.getElementById('cal-month-label').textContent = `${MONTH_NAMES[month]} ${year}`;

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const todayKey = getDateKey(today.getFullYear(), today.getMonth(), today.getDate());

  // Day headers
  const grid = document.getElementById('cal-grid');
  grid.innerHTML = DAY_NAMES.map(d => `<div class="cal-header">${d}</div>`).join('');

  // Blank cells before first day
  for (let i = 0; i < firstDay; i++) {
    const prevDays = new Date(year, month, 0).getDate();
    const dayNum = prevDays - firstDay + i + 1;
    grid.innerHTML += `<div class="cal-day other-month"><span class="day-num">${dayNum}</span></div>`;
  }

  // Days
  for (let d = 1; d <= daysInMonth; d++) {
    const key = getDateKey(year, month, d);
    const events = CALENDAR_EVENTS[key] || [];
    const isToday = key === todayKey;

    const eventsHtml = events.slice(0, 2).map(e =>
      `<span class="cal-event ${e.type}">${e.title}</span>`
    ).join('');

    grid.innerHTML += `
      <div class="cal-day ${isToday ? 'today' : ''}" onclick="selectDay('${key}', ${d})" data-date="${key}">
        <span class="day-num">${d}</span>
        ${eventsHtml}
        ${events.length > 2 ? `<span style="font-size:10px;color:var(--text-muted);">+${events.length - 2} more</span>` : ''}
      </div>
    `;
  }

  // Fill remaining cells
  const totalCells = firstDay + daysInMonth;
  const remaining = totalCells % 7 === 0 ? 0 : 7 - (totalCells % 7);
  for (let i = 1; i <= remaining; i++) {
    grid.innerHTML += `<div class="cal-day other-month"><span class="day-num">${i}</span></div>`;
  }

  renderUpcomingEvents();
}

function prevMonth() {
  currentMonth--;
  if (currentMonth < 0) { currentMonth = 11; currentYear--; }
  renderCalendar();
}

function nextMonth() {
  currentMonth++;
  if (currentMonth > 11) { currentMonth = 0; currentYear++; }
  renderCalendar();
}

function selectDay(key, day) {
  // Highlight selected
  document.querySelectorAll('.cal-day').forEach(el => el.style.background = '');
  const cell = document.querySelector(`[data-date="${key}"]`);
  if (cell) cell.style.background = 'rgba(79,70,229,.1)';

  // Show events in panel
  const events = CALENDAR_EVENTS[key] || [];
  const panel = document.getElementById('day-events-panel');
  const title = document.getElementById('day-events-title');
  title.textContent = `📅 ${MONTH_NAMES[currentMonth]} ${day}, ${currentYear}`;

  if (events.length === 0) {
    panel.innerHTML = '<p style="color:var(--text-muted);font-size:13px;text-align:center;padding:20px 0;">No events on this day</p>';
  } else {
    panel.innerHTML = events.map(e => `
      <div class="event-item">
        <div class="event-dot ${e.type}"></div>
        <div class="event-info">
          <div class="event-title">${e.title}</div>
          <div class="event-time">${e.time}</div>
        </div>
        <button class="btn btn-secondary btn-sm" onclick="editEvent()">Edit</button>
      </div>
    `).join('');
  }
}

function editEvent() {
  showToast('Event editing coming soon!', 'info');
}

function renderUpcomingEvents() {
  const list = document.getElementById('upcoming-list');
  if (!list) return;

  const today = new Date();
  const upcoming = [];

  // Get next 14 days of events
  for (let i = 0; i <= 14; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    const key = getDateKey(d.getFullYear(), d.getMonth(), d.getDate());
    const events = CALENDAR_EVENTS[key] || [];
    events.forEach(e => {
      upcoming.push({ date: d, key, event: e, dayOffset: i });
    });
  }

  upcoming.sort((a, b) => a.date - b.date);

  if (upcoming.length === 0) {
    list.innerHTML = '<p style="color:var(--text-muted);font-size:13px;">No upcoming events</p>';
    return;
  }

  list.innerHTML = upcoming.slice(0, 6).map(item => {
    const label = item.dayOffset === 0 ? 'Today' : item.dayOffset === 1 ? 'Tomorrow'
      : `${MONTH_NAMES[item.date.getMonth()].slice(0,3)} ${item.date.getDate()}`;
    return `
      <div class="event-item">
        <div class="event-dot ${item.event.type}"></div>
        <div class="event-info">
          <div class="event-title">${item.event.title}</div>
          <div class="event-time">${label} · ${item.event.time}</div>
        </div>
      </div>
    `;
  }).join('');
}

function showAddEventModal() {
  document.getElementById('add-event-modal').style.display = 'flex';
}

function closeAddEvent() {
  document.getElementById('add-event-modal').style.display = 'none';
}

function saveNewEvent() {
  const title = document.getElementById('new-event-title').value.trim();
  const date = document.getElementById('new-event-date').value;
  const time = document.getElementById('new-event-time').value;
  const type = document.getElementById('new-event-type').value;

  if (!title || !date) {
    showToast('Please fill in title and date', 'warning');
    return;
  }

  if (!CALENDAR_EVENTS[date]) CALENDAR_EVENTS[date] = [];
  CALENDAR_EVENTS[date].push({ title, time: time || 'All Day', type });

  closeAddEvent();
  renderCalendar();
  showToast('📅 Event added successfully!', 'success');
}
