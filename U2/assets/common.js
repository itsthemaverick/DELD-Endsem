// Common navigation, theme toggle, accordion, and revision tracker for Unit II
(function () {
  const savedTheme = localStorage.getItem('dld_u2_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  window.toggleTheme = function () {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('dld_u2_theme', next);
    const btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = next === 'dark' ? 'Light Mode' : 'Dark Mode';
  };

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? 'Light Mode' : 'Dark Mode';

    document.querySelectorAll('.qa-q').forEach(qBtn => {
      qBtn.addEventListener('click', () => qBtn.parentElement.classList.toggle('open'));
    });

    const checks = document.querySelectorAll('.syllabus-check');
    if (checks.length) {
      const saved = JSON.parse(localStorage.getItem('dld_u2_progress') || '{}');
      const updateBar = () => {
        let done = 0;
        checks.forEach(cb => {
          const item = cb.closest('.check-item');
          if (cb.checked) { done++; item.classList.add('done'); }
          else { item.classList.remove('done'); }
        });
        const pct = Math.round((done / checks.length) * 100);
        const bar = document.getElementById('progressFill');
        const txt = document.getElementById('progressText');
        if (bar) bar.style.width = pct + '%';
        if (txt) txt.textContent = `${done} / ${checks.length} topics revised (${pct}%)`;
      };
      checks.forEach(cb => {
        if (saved[cb.dataset.id]) cb.checked = true;
        cb.addEventListener('change', () => {
          saved[cb.dataset.id] = cb.checked;
          localStorage.setItem('dld_u2_progress', JSON.stringify(saved));
          updateBar();
        });
      });
      updateBar();
    }
  });
})();
