// Shared navigation HTML
const NAV_HTML = `
<aside class="sidebar" id="sidebar">
  <div class="sidebar-logo">
    <div class="logo-icon">🎓</div>
    <div>
      <h1>StudyHub</h1>
      <span>Learning Platform</span>
    </div>
  </div>
  <nav class="sidebar-nav">
    <div class="nav-section-label">Main</div>
    <a href="index.html" class="nav-item">
      <span class="nav-icon">🏠</span> Dashboard
    </a>
    <a href="lessons.html" class="nav-item">
      <span class="nav-icon">📚</span> Lessons
      <span class="nav-badge">12</span>
    </a>
    <a href="quiz.html" class="nav-item">
      <span class="nav-icon">✏️</span> Quizzes
    </a>
    <div class="nav-section-label">Connect</div>
    <a href="tutoring.html" class="nav-item">
      <span class="nav-icon">🎥</span> Live Tutoring
      <span class="nav-badge">Live</span>
    </a>
    <a href="calendar.html" class="nav-item">
      <span class="nav-icon">📅</span> Calendar
    </a>
    <div class="nav-section-label">Resources</div>
    <a href="materials.html" class="nav-item">
      <span class="nav-icon">📁</span> Materials
    </a>
  </nav>
  <div class="sidebar-footer">
    <div class="user-card">
      <div class="avatar">AJ</div>
      <div class="user-info">
        <div class="user-name">Alex Johnson</div>
        <div class="user-role">Student · Grade 10</div>
      </div>
    </div>
  </div>
</aside>

<div id="notif-panel" class="notification-panel">
  <div class="notif-header">
    <span class="font-semibold">Notifications</span>
    <button class="btn btn-sm btn-secondary" onclick="document.getElementById('notif-panel').classList.remove('open')">✕</button>
  </div>
  <div class="notif-item unread">
    <div class="notif-title">📅 New tutoring session scheduled</div>
    <div class="notif-desc">Math session with Prof. Smith — Tomorrow 3 PM</div>
    <div class="notif-time">5 minutes ago</div>
  </div>
  <div class="notif-item unread">
    <div class="notif-title">✏️ Quiz results available</div>
    <div class="notif-desc">You scored 85% on Algebra Basics Quiz</div>
    <div class="notif-time">1 hour ago</div>
  </div>
  <div class="notif-item">
    <div class="notif-title">📁 New material uploaded</div>
    <div class="notif-desc">Physics Chapter 5 notes are now available</div>
    <div class="notif-time">2 hours ago</div>
  </div>
  <div class="notif-item">
    <div class="notif-title">🏆 Achievement unlocked!</div>
    <div class="notif-desc">You completed 5 lessons this week</div>
    <div class="notif-time">Yesterday</div>
  </div>
  <div class="notif-item">
    <div class="notif-title">📚 Lesson reminder</div>
    <div class="notif-desc">Don't forget: Chemistry homework due Friday</div>
    <div class="notif-time">2 days ago</div>
  </div>
</div>
`;

const TOPBAR_HTML = (title) => `
<header class="topbar">
  <div class="topbar-left">
    <button class="hamburger" aria-label="Toggle menu">☰</button>
    <span class="page-title">${title}</span>
  </div>
  <div class="topbar-right">
    <div class="search-box">
      <span>🔍</span>
      <input type="text" placeholder="Search lessons, topics…" aria-label="Search">
    </div>
    <button class="icon-btn" id="theme-toggle" title="Toggle theme" aria-label="Toggle theme">🌙</button>
    <button class="icon-btn" id="notif-btn" title="Notifications" aria-label="Notifications">
      🔔
      <span class="notif-badge"></span>
    </button>
  </div>
</header>
`;

document.addEventListener('DOMContentLoaded', () => {
  // Inject nav into placeholder
  const navPlaceholder = document.getElementById('nav-placeholder');
  if (navPlaceholder) navPlaceholder.innerHTML = NAV_HTML;

  const topbarPlaceholder = document.getElementById('topbar-placeholder');
  if (topbarPlaceholder) {
    const rawTitle = topbarPlaceholder.getAttribute('data-title') || 'StudyHub';
    // Escape the title before embedding in HTML to prevent XSS
    const pageTitle = rawTitle
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
    topbarPlaceholder.innerHTML = TOPBAR_HTML(pageTitle);
  }
});
