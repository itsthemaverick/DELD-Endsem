// Common navigation, theme toggle, accordion, waveform renderer, and progress tracker

(function () {
  // 1. Theme Persistence
  const savedTheme = localStorage.getItem('dld_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);

  window.toggleTheme = function () {
    const cur = document.documentElement.getAttribute('data-theme');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('dld_theme', next);
    const btn = document.getElementById('themeBtn');
    if (btn) btn.textContent = next === 'dark' ? 'Light Mode' : 'Dark Mode';
  };

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('themeBtn');
    if (btn) {
      btn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? 'Light Mode' : 'Dark Mode';
    }

    // 2. Exam Question Accordions
    document.querySelectorAll('.qa-q').forEach(qBtn => {
      qBtn.addEventListener('click', () => {
        qBtn.parentElement.classList.toggle('open');
      });
    });

    // 3. Syllabus Progress Tracker (Index page - supports single or multi-unit stores)
    const checks = document.querySelectorAll('.syllabus-check');
    if (checks.length) {
      const stores = {};
      const getStore = (key) => {
        if (!stores[key]) {
          try {
            stores[key] = JSON.parse(localStorage.getItem(key) || '{}');
          } catch (_) {
            stores[key] = {};
          }
        }
        return stores[key];
      };

      const updateBar = () => {
        let done = 0;
        const perStore = {};
        checks.forEach(cb => {
          const storeKey = cb.dataset.store || 'dld_progress';
          if (!perStore[storeKey]) perStore[storeKey] = { done: 0, total: 0 };
          perStore[storeKey].total++;
          const item = cb.closest('.check-item');
          if (cb.checked) {
            done++;
            perStore[storeKey].done++;
            if (item) item.classList.add('done');
          } else if (item) {
            item.classList.remove('done');
          }
        });
        const pct = Math.round((done / checks.length) * 100);
        const bar = document.getElementById('progressFill');
        const txt = document.getElementById('progressText');
        if (bar) bar.style.width = pct + '%';
        if (txt) txt.textContent = `${done} / ${checks.length} topics revised (${pct}%)`;

        Object.keys(perStore).forEach(storeKey => {
          const { done: uDone, total: uTotal } = perStore[storeKey];
          const uPct = uTotal ? Math.round((uDone / uTotal) * 100) : 0;
          document.querySelectorAll(`[data-unit-progress="${storeKey}"]`).forEach(el => {
            el.textContent = `${uDone} / ${uTotal} revised (${uPct}%)`;
          });
          document.querySelectorAll(`[data-unit-bar="${storeKey}"]`).forEach(el => {
            el.style.width = uPct + '%';
          });
        });
      };

      checks.forEach(cb => {
        const storeKey = cb.dataset.store || 'dld_progress';
        const saved = getStore(storeKey);
        if (saved[cb.dataset.id]) cb.checked = true;
        cb.addEventListener('change', () => {
          const storeObj = getStore(storeKey);
          storeObj[cb.dataset.id] = cb.checked;
          localStorage.setItem(storeKey, JSON.stringify(storeObj));
          updateBar();
        });
      });
      updateBar();
    }
  });

  // 4. Shared Digital Timing Diagram Renderer on HTML5 Canvas
  window.drawTimingDiagram = function (canvasId, signals) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);

    // Background
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, W, H);

    const leftPad = 68;
    const rightPad = 18;
    const topPad = 14;
    const rows = signals.length;
    const rowH = (H - topPad * 2) / rows;
    const maxPts = Math.max(8, ...signals.map(s => s.data.length));
    const stepW = (W - leftPad - rightPad) / maxPts;

    // Vertical clock grid lines
    ctx.strokeStyle = 'rgba(148,163,184,0.16)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= maxPts; i++) {
      const x = leftPad + i * stepW;
      ctx.beginPath();
      ctx.moveTo(x, topPad);
      ctx.lineTo(x, H - topPad);
      ctx.stroke();
    }

    signals.forEach((sig, rIdx) => {
      const yMid = topPad + rIdx * rowH + rowH / 2;
      const yHigh = yMid - rowH * 0.30;
      const yLow = yMid + rowH * 0.30;

      // Signal Label
      ctx.fillStyle = '#e2e8f0';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(sig.label, leftPad - 10, yMid + 4);

      // Draw waveform
      ctx.strokeStyle = sig.color || '#38bdf8';
      ctx.lineWidth = 2.4;
      ctx.beginPath();

      if (sig.isClock) {
        for (let i = 0; i < sig.data.length; i++) {
          const x0 = leftPad + i * stepW;
          const xMid = x0 + stepW * 0.5;
          const x1 = x0 + stepW;
          if (i === 0) ctx.moveTo(x0, yLow);
          ctx.lineTo(x0, yHigh);
          ctx.lineTo(xMid, yHigh);
          ctx.lineTo(xMid, yLow);
          ctx.lineTo(x1, yLow);
        }
      } else {
        for (let i = 0; i < sig.data.length; i++) {
          const val = sig.data[i];
          const x0 = leftPad + i * stepW;
          const x1 = x0 + stepW;
          const y = val === 1 ? yHigh : yLow;
          if (i === 0) {
            ctx.moveTo(x0, y);
          } else {
            const prevY = sig.data[i - 1] === 1 ? yHigh : yLow;
            if (prevY !== y) ctx.lineTo(x0, y);
          }
          ctx.lineTo(x1, y);
        }
      }
      ctx.stroke();
    });
  };
})();
