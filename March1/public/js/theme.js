(function () {
  // Save key used in localStorage so theme choice persists across refreshes.
  const STORAGE_KEY = 'march_theme';
  const SPRING_CLASS = 'spring-theme';

  // Updates button text + aria state to match current theme.
  function setButtonLabel(button, enabled) {
    button.textContent = enabled ? 'Default Theme' : 'Spring Theme';
    button.setAttribute('aria-pressed', String(enabled));
  }

  // Applies saved theme as soon as script runs.
  function applySavedTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'spring') {
      document.body.classList.add(SPRING_CLASS);
    }
  }

  // Wires click event for theme toggle button.
  function initThemeToggle() {
    const toggle = document.getElementById('themeToggle');
    if (!toggle) {
      return;
    }

    const enabled = document.body.classList.contains(SPRING_CLASS);
    setButtonLabel(toggle, enabled);

    toggle.addEventListener('click', function () {
      const nowEnabled = document.body.classList.toggle(SPRING_CLASS);
      localStorage.setItem(STORAGE_KEY, nowEnabled ? 'spring' : 'default');
      setButtonLabel(toggle, nowEnabled);
    });
  }

  applySavedTheme();
  window.addEventListener('DOMContentLoaded', initThemeToggle);
})();
